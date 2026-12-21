# Statistics · Chapter 3 — Easy MCQs (100)

**Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions · Limitless Statistics Archive**

Levels L1–L2: definitions, one-step computations and the basic ideas of the chapter.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### E001 · L1 · Sampling distribution · Theory §3.1

What is the sampling distribution of a statistic?

- A. the distribution of its values over repeated random samples
- B. the distribution of the values within one sample
- C. the histogram of the largest sample ever drawn
- D. the distribution of the population parameter

**Answer: A**

**Why A is correct.** Each new random sample gives a new value of the statistic; the pattern of those values is its sampling distribution.

**Why the others are wrong.**
- **B. the distribution of the values within one sample:** That describes the sample data themselves, not the statistic's variation across samples.
- **C. the histogram of the largest sample ever drawn:** The sampling distribution concerns all samples of a given size, not the biggest one.
- **D. the distribution of the population parameter:** A parameter is a fixed number and has no distribution of its own.

### E002 · L1 · Statistic or parameter · Theory §3.1

Which of these is a statistic?

- A. the true probability of success p
- B. the sample mean x̄
- C. the population mean μ
- D. the population variance σ²

**Answer: B**

**Why B is correct.** A statistic is computed from the sample; x̄ varies from sample to sample, whereas μ, σ² and p do not.

**Why the others are wrong.**
- **A. the true probability of success p:** p is a parameter of the population.
- **C. the population mean μ:** μ is a fixed, unknown parameter.
- **D. the population variance σ²:** σ² is a fixed, unknown parameter.

### E003 · L1 · Standard error · Theory §3.1

The standard error of the sample mean is best described as what?

- A. the difference between x̄ and μ in one sample
- B. the standard deviation of X̄ across repeated samples
- C. the standard deviation of the data in one sample
- D. the variance of the population

**Answer: B**

**Why B is correct.** SE(X̄) measures how much x̄ varies from sample to sample; for iid data it equals σ/√n.

**Why the others are wrong.**
- **A. the difference between x̄ and μ in one sample:** That is the error in one sample, not the standard error.
- **C. the standard deviation of the data in one sample:** That is s, which describes the spread of individual observations.
- **D. the variance of the population:** That is σ²; the standard error describes the statistic.

### E004 · L1 · Why samples differ · Theory §3.1

Two random samples of the same size are drawn from one population. Their sample means will usually be what?

- A. different, only if the population is not normal
- B. identical, because both estimate the same μ
- C. different, because each sample is random
- D. identical, because the sample size is the same

**Answer: C**

**Why C is correct.** A statistic is a random variable: it changes with each random sample.

**Why the others are wrong.**
- **A. different, only if the population is not normal:** Even for normal populations, two samples give different means.
- **B. identical, because both estimate the same μ:** Both estimate μ, but random variation makes them differ.
- **D. identical, because the sample size is the same:** The same size does not produce the same values.

### E005 · L1 · Data spread versus mean spread · Theory §3.1

The standard deviation of the data is σ = 10. Which statement about the sample mean of n = 25 observations is correct?

- A. Its standard error is much larger, 250.
- B. Its standard error is also equal to 10.
- C. Its standard error is smaller still, 0.4.
- D. Its standard error is smaller, namely 2.

**Answer: D**

**Why D is correct.** SE = σ/√n = 10/5 = 2.

**Why the others are wrong.**
- **A. Its standard error is much larger, 250.:** That multiplies instead of dividing.
- **B. Its standard error is also equal to 10.:** Averaging reduces variability, so the SE is smaller than σ.
- **C. Its standard error is smaller still, 0.4.:** That is 10/25, dividing by n instead of √n.

### E006 · L1 · What a sample represents · Theory §3.1

In statistical inference, why must the sample be random?

- A. so that the sample can be small
- B. so that no standard error is needed
- C. so that statistics have a well-defined sampling distribution
- D. so that the sample mean equals the population mean exactly

**Answer: C**

**Why C is correct.** Random sampling is what lets us compute how far a statistic is likely to be from the truth.

**Why the others are wrong.**
- **A. so that the sample can be small:** Randomness does not substitute for sample size.
- **B. so that no standard error is needed:** Random sampling is what makes the standard error meaningful.
- **D. so that the sample mean equals the population mean exactly:** Randomness does not make x̄ equal to μ; it makes the error predictable.

### E007 · L1 · Mean of X̄ · Theory §3.2

X₁, …, Xₙ are iid with mean μ. What is E[X̄]?

- A. σ
- B. μ/n
- C. μ
- D. nμ

**Answer: C**

**Why C is correct.** E[X̄] = (1/n)ΣE[Xᵢ] = μ: the sample mean is unbiased.

**Why the others are wrong.**
- **A. σ:** σ is the standard deviation, not the mean.
- **B. μ/n:** The expected value of the average is not divided by n.
- **D. nμ:** That is the expectation of the sum, not the average.

### E008 · L1 · Variance of X̄ · Theory §3.2

The data have variance σ² = 36 and the sample size is n = 9. What is Var(X̄)?

- A. 0.25
- B. 36
- C. 4
- D. 2

**Answer: C**

**Why C is correct.** Var(X̄) = σ²/n = 36/9 = 4.

**Why the others are wrong.**
- **A. 0.25:** That divides by n twice or uses the wrong order of operations.
- **B. 36:** That is the variance of a single observation.
- **D. 2:** That is the standard error, not the variance.

### E009 · L1 · Standard error · Theory §3.2

σ = 10 and n = 25. What is the standard error of X̄?

- A. 50
- B. 2
- C. 0.4
- D. 4

**Answer: B**

**Why B is correct.** SE = σ/√n = 10/5 = 2.

**Why the others are wrong.**
- **A. 50:** That is 10 × 5, which has no basis.
- **C. 0.4:** That is σ/n, dividing by n rather than √n.
- **D. 4:** That is the variance 100/25, not its square root.

### E010 · L1 · Quadrupling the sample · Theory §3.2

The sample size is multiplied by 4. What happens to the standard error of the mean?

- A. It is halved.
- B. It is divided by 4.
- C. It does not change.
- D. It is doubled.

**Answer: A**

**Why A is correct.** SE = σ/√n; replacing n by 4n gives σ/(2√n), half the original.

**Why the others are wrong.**
- **B. It is divided by 4.:** SE shrinks like 1/√n, so 4 times the data halves it.
- **C. It does not change.:** The standard error depends on n.
- **D. It is doubled.:** More data lowers the standard error.

### E011 · L2 · Sample size from precision · Theory §3.2

σ = 5. What sample size makes the standard error of the mean equal to 1?

- A. 5
- B. 25
- C. 125
- D. 10

**Answer: B**

**Why B is correct.** σ/√n = 1 means n = σ² = 25.

**Why the others are wrong.**
- **A. 5:** That gives SE = 5/√5 = 2.24, not 1.
- **C. 125:** That is 5³; the required n is (σ/SE)² = 25.
- **D. 10:** That gives SE = 5/√10 = 1.58, not 1.

### E012 · L1 · Normal population · Theory §3.2

The population is N(μ, σ²). What is the exact distribution of X̄ for a sample of size n?

- A. N(μ, σ²/n)
- B. N(μ/n, σ²/n)
- C. N(μ, σ²)
- D. t with n − 1 degrees of freedom

**Answer: A**

**Why A is correct.** A sum of independent normals is normal, so X̄ ~ N(μ, σ²/n) exactly.

**Why the others are wrong.**
- **B. N(μ/n, σ²/n):** The mean of the average is still μ.
- **C. N(μ, σ²):** Averaging reduces the variance by the factor n.
- **D. t with n − 1 degrees of freedom:** The t appears only after replacing σ with s.

### E013 · L2 · Standardising the mean · Theory §3.2

μ = 100, σ = 15 and n = 9. A sample mean of 105 corresponds to what z-score?

- A. 0.2
- B. 5
- C. 1
- D. 0.33

**Answer: C**

**Why C is correct.** SE = 15/3 = 5, so z = (105 − 100)/5 = 1.

**Why the others are wrong.**
- **A. 0.2:** That uses 15/√9 = 5 inverted.
- **B. 5:** That is the raw difference, not divided by the standard error.
- **D. 0.33:** That is the z-score of a single observation, 5/15.

### E014 · L1 · Unbiased · Theory §3.2

What does it mean that X̄ is an unbiased estimator of μ?

- A. its average over repeated samples equals μ
- B. it is always closer to μ than any other statistic
- C. its variance is zero
- D. it equals μ in every sample

**Answer: A**

**Why A is correct.** E[X̄] = μ: there is no systematic tendency to over- or under-shoot.

**Why the others are wrong.**
- **B. it is always closer to μ than any other statistic:** Unbiasedness is about the centre, not about being the closest.
- **C. its variance is zero:** It still varies from sample to sample.
- **D. it equals μ in every sample:** Unbiased does not mean error-free in each sample.

### E015 · L1 · One standard error · Theory §3.2

For a normal sample mean, about what probability lies within 1 standard error of μ?

- A. 99.7%
- B. 95%
- C. 68%
- D. 50%

**Answer: C**

**Why C is correct.** X̄ is normal with sd equal to the SE, so P(|X̄ − μ| < SE) = 0.683.

**Why the others are wrong.**
- **A. 99.7%:** That is for 3 standard errors.
- **B. 95%:** That is for 2 standard errors.
- **D. 50%:** That is the probability on each side of the mean.

### E016 · L1 · Doubling n · Theory §3.2

Why is doubling the sample size not enough to halve the standard error?

- A. Because the standard error shrinks like 1/n.
- B. Because standard errors cannot be reduced.
- C. Because the standard error shrinks like 1/√n.
- D. Because the data's own variance doubles.

**Answer: C**

**Why C is correct.** Doubling n divides the SE by √2 ≈ 1.41; to halve it you need four times the data.

**Why the others are wrong.**
- **A. Because the standard error shrinks like 1/n.:** That would halve it; the actual rate is 1/√n.
- **B. Because standard errors cannot be reduced.:** They can, but only as fast as 1/√n.
- **D. Because the data's own variance doubles.:** The population variance does not change with the sample size.

### E017 · L2 · Correlated observations · Theory §3.2

How does positive correlation among the observations change Var(X̄) compared with σ²/n?

- A. It makes Var(X̄) negative.
- B. It makes Var(X̄) smaller than σ²/n.
- C. It leaves Var(X̄) equal to σ²/n.
- D. It makes Var(X̄) larger than σ²/n.

**Answer: D**

**Why D is correct.** Var(X̄) = σ²[1/n + (n − 1)ρ/n], which exceeds σ²/n for ρ > 0.

**Why the others are wrong.**
- **A. It makes Var(X̄) negative.:** A variance cannot be negative.
- **B. It makes Var(X̄) smaller than σ²/n.:** Positive correlation means the observations repeat information, which keeps the variance up.
- **C. It leaves Var(X̄) equal to σ²/n.:** σ²/n requires independence or zero correlation.

### E018 · L1 · Variance of the sum · Theory §3.2

X₁, …, Xₙ are iid with variance σ². What is the variance of the sum X₁ + … + Xₙ?

- A. σ²
- B. nσ²
- C. n²σ²
- D. σ²/n

**Answer: B**

**Why B is correct.** Independent variances add: nσ².

**Why the others are wrong.**
- **A. σ²:** That is the variance of a single observation.
- **C. n²σ²:** The variances of independent variables add; they do not scale by n².
- **D. σ²/n:** That is the variance of the average.

### E019 · L1 · Sample of one · Theory §3.2

For a sample of size n = 1, what is the standard error of X̄?

- A. 0
- B. 1
- C. σ²
- D. σ

**Answer: D**

**Why D is correct.** σ/√1 = σ: the average of one observation is the observation itself.

**Why the others are wrong.**
- **A. 0:** With a single observation the mean is that observation, with its full spread.
- **B. 1:** The standard error is σ, not 1.
- **C. σ²:** That is the variance, not the standard error.

### E020 · L1 · Weak LLN · Theory §3.3

What does the weak law of large numbers state?

- A. The distribution of X̄ₙ spreads out until it is uniform.
- B. The sum X₁ + … + Xₙ converges to nμ as n grows large.
- C. X̄ₙ becomes exactly equal to μ for large n.
- D. For any ε > 0, P(|X̄ₙ − μ| > ε) tends to 0 as n grows.

**Answer: D**

**Why D is correct.** X̄ₙ converges in probability to μ: the chance of a deviation larger than ε vanishes.

**Why the others are wrong.**
- **A. The distribution of X̄ₙ spreads out until it is uniform.:** It concentrates at μ, not spreads evenly.
- **B. The sum X₁ + … + Xₙ converges to nμ as n grows large.:** The sum drifts by about σ√n; only the average settles.
- **C. X̄ₙ becomes exactly equal to μ for large n.:** It gets close in probability, but never exactly equal in general.

### E021 · L1 · LLN assumption · Theory §3.3

For the LLN to hold in the standard form, what must exist?

- A. a finite fourth moment
- B. equal observations
- C. a normal distribution
- D. a finite mean μ

**Answer: D**

**Why D is correct.** Kolmogorov's strong LLN needs only E|X| < ∞; the Cauchy has no mean, so it fails.

**Why the others are wrong.**
- **A. a finite fourth moment:** That helps for some results but is not needed for the LLN.
- **B. equal observations:** The observations vary; the LLN is about their average.
- **C. a normal distribution:** Normality is not required.

### E022 · L2 · Chebyshev bound · Theory §3.3

p̂ is a proportion from n = 100 fair coin tosses (Var = 0.0025). Chebyshev bounds P(|p̂ − 0.5| ≥ 0.1) by what?

- A. 0.25
- B. 0.05
- C. 0.0025
- D. 0.025

**Answer: A**

**Why A is correct.** P ≤ Var/ε² = 0.0025/0.01 = 0.25.

**Why the others are wrong.**
- **B. 0.05:** That has no basis in the calculation.
- **C. 0.0025:** That is the variance itself, not the bound.
- **D. 0.025:** That is Var/ε with the square missing; the bound is Var/ε².

### E023 · L1 · Consistency · Theory §3.3

An estimator is consistent if it does what?

- A. converges in probability to the parameter
- B. has zero variance for every sample size n
- C. equals the parameter exactly in every single sample
- D. is always unbiased for every finite n

**Answer: A**

**Why A is correct.** Consistency means the estimate gets arbitrarily close to the truth with high probability as n increases.

**Why the others are wrong.**
- **B. has zero variance for every sample size n:** Variance is positive for any finite n; it only shrinks.
- **C. equals the parameter exactly in every single sample:** Consistency is a limiting property, not an exact one.
- **D. is always unbiased for every finite n:** Consistent estimators can be biased for finite n.

### E024 · L2 · Cauchy average · Theory §3.3

X₁, …, X₁₀₀ are iid standard Cauchy. What is the distribution of X̄?

- A. standard Cauchy, the same as one observation
- B. degenerate, concentrated at the value 0
- C. Cauchy with the scale reduced to 0.01
- D. normal with standard deviation 0.1 by the CLT

**Answer: A**

**Why A is correct.** The characteristic function of X̄ is e^(−|t|) for every n, so averaging gains nothing.

**Why the others are wrong.**
- **B. degenerate, concentrated at the value 0:** There is no mean for the average to converge to.
- **C. Cauchy with the scale reduced to 0.01:** The spread does not shrink with averaging for the Cauchy.
- **D. normal with standard deviation 0.1 by the CLT:** The CLT does not apply without a finite variance.

### E025 · L2 · Sums versus averages · Theory §3.3

Why does the average X̄ₙ settle down while the sum Sₙ does not?

- A. Both have the same standard deviation, namely σ/√n.
- B. Sₙ has sd σ/√n, which shrinks, while X̄ₙ has σ√n, which grows.
- C. Sₙ has sd σ√n, which grows, while X̄ₙ has σ/√n, which shrinks.
- D. Sₙ has no variance, so it cannot settle.

**Answer: C**

**Why C is correct.** Dividing the sum by n turns a growing spread σ√n into a shrinking spread σ/√n.

**Why the others are wrong.**
- **A. Both have the same standard deviation, namely σ/√n.:** They differ by the factor n.
- **B. Sₙ has sd σ/√n, which shrinks, while X̄ₙ has σ√n, which grows.:** That is the standard deviation of the average.
- **D. Sₙ has no variance, so it cannot settle.:** Its variance is nσ²; it is finite.

### E026 · L1 · Sample proportion · Theory §3.3

As n grows, what does the sample proportion p̂ of heads in fair coin tosses approach?

- A. exactly 0.5 after enough tosses
- B. the number of tosses
- C. 0.5, in probability
- D. 0, because heads become rarer

**Answer: C**

**Why C is correct.** By the LLN, p̂ →ᵖ p = 0.5.

**Why the others are wrong.**
- **A. exactly 0.5 after enough tosses:** It gets close in probability but need not hit exactly 0.5.
- **B. the number of tosses:** A proportion stays between 0 and 1.
- **D. 0, because heads become rarer:** Heads remain half of all tosses in the long run.

### E027 · L1 · Strong LLN · Theory §3.3

How does the strong LLN differ from the weak LLN?

- A. It says X̄ₙ → μ with probability 1.
- B. It says X̄ₙ equals μ for every n.
- C. It applies only to normal data.
- D. It requires an infinite variance.

**Answer: A**

**Why A is correct.** The strong law is about almost sure convergence of the whole sequence, a stronger statement than convergence in probability.

**Why the others are wrong.**
- **B. It says X̄ₙ equals μ for every n.:** Neither law gives equality at any finite n.
- **C. It applies only to normal data.:** Neither law needs normality.
- **D. It requires an infinite variance.:** A finite mean is enough; infinite variance is not needed.

### E028 · L2 · Sample size from Chebyshev · Theory §3.3

σ² = 4. Chebyshev guarantees P(|X̄ − μ| > 0.5) ≤ 0.1 when n is at least what?

- A. 160
- B. 80
- C. 1600
- D. 16

**Answer: A**

**Why A is correct.** n ≥ σ²/(ε²δ) = 4/(0.25 × 0.1) = 160.

**Why the others are wrong.**
- **B. 80:** That halves the required value.
- **C. 1600:** That is 10 times too large.
- **D. 16:** That divides by 0.5 instead of 0.5² and by 0.1 incorrectly.

### E029 · L1 · CLT statement · Theory §3.4

What does the central limit theorem say about X̄ for large n?

- A. It equals the population mean exactly for large n.
- B. It keeps the same shape as the population itself.
- C. It is approximately normal for any shape (finite variance).
- D. It is exactly normal for every sample size n.

**Answer: C**

**Why C is correct.** (X̄ − μ)/(σ/√n) is approximately N(0, 1) for large n, given a finite variance.

**Why the others are wrong.**
- **A. It equals the population mean exactly for large n.:** That is the LLN; the CLT describes the shape of the fluctuations.
- **B. It keeps the same shape as the population itself.:** The CLT says the shape becomes normal.
- **D. It is exactly normal for every sample size n.:** Exact normality holds only for normal populations.

### E030 · L1 · CLT condition · Theory §3.4

For which kind of data does the central limit theorem fail?

- A. data that are strongly skewed to one side
- B. data from an exponential distribution or similar
- C. data that are discrete, like coin tosses
- D. data with infinite variance, such as the Cauchy

**Answer: D**

**Why D is correct.** The classical CLT requires a finite variance.

**Why the others are wrong.**
- **A. data that are strongly skewed to one side:** Skewed data slow convergence but the CLT still holds.
- **B. data from an exponential distribution or similar:** The exponential has a finite variance, so the CLT applies.
- **C. data that are discrete, like coin tosses:** Discrete data (like coin tosses) satisfy the CLT.

### E031 · L2 · Binomial approximation · Theory §3.4

X ~ Binomial(100, 0.5). What normal approximation is used?

- A. N(50, 25)
- B. N(100, 50)
- C. N(50, 5)
- D. N(0.5, 0.25)

**Answer: A**

**Why A is correct.** Mean np = 50 and variance np(1 − p) = 25.

**Why the others are wrong.**
- **B. N(100, 50):** That has no basis in np and np(1 − p).
- **C. N(50, 5):** 5 is the standard deviation; the second parameter here is the variance 25.
- **D. N(0.5, 0.25):** That is the distribution of the proportion for n = 1.

### E032 · L1 · Continuity correction · Theory §3.4

To approximate P(X ≤ 35) for an integer-valued X by a normal distribution, which limit is used?

- A. 36
- B. 34.5
- C. 35.5
- D. 35

**Answer: C**

**Why C is correct.** A whole number k occupies the interval (k − ½, k + ½), so P(X ≤ 35) uses 35.5.

**Why the others are wrong.**
- **A. 36:** That would approximate P(X ≤ 35.5 + 0.5), overshooting.
- **B. 34.5:** That would approximate P(X ≤ 34).
- **D. 35:** That ignores the continuity correction.

### E033 · L1 · Poisson approximation · Theory §3.4

For large λ, a Poisson(λ) variable is approximately what?

- A. N(λ, 1)
- B. N(0, λ)
- C. N(λ, λ)
- D. N(λ², λ)

**Answer: C**

**Why C is correct.** A Poisson(λ) has mean and variance λ, and approaches a normal as λ grows.

**Why the others are wrong.**
- **A. N(λ, 1):** The variance of a Poisson equals λ, not 1.
- **B. N(0, λ):** The mean is λ, not 0.
- **D. N(λ², λ):** The mean is λ, not λ².

### E034 · L2 · Standard error of a proportion · Theory §3.4

p = 0.5 and n = 100. What is the standard error of p̂?

- A. 0.005
- B. 0.25
- C. 0.05
- D. 0.5

**Answer: C**

**Why C is correct.** SE = √(0.25/100) = 0.05.

**Why the others are wrong.**
- **A. 0.005:** That divides by n instead of √n.
- **B. 0.25:** That is p(1 − p), not the standard error.
- **D. 0.5:** That is p, not the standard error.

### E035 · L1 · Rule of thumb · Theory §3.4

What does the rule of thumb 'n ≥ 30' refer to?

- A. a rough sample size where the CLT is often adequate
- B. a sample size that guarantees exact normality
- C. a sample size above which the variance is zero
- D. the minimum sample size for the data to be random

**Answer: A**

**Why A is correct.** For moderately skewed data, n around 30 often gives a usable normal approximation; heavily skewed data need more.

**Why the others are wrong.**
- **B. a sample size that guarantees exact normality:** The CLT gives an approximation, never exact normality for non-normal data.
- **C. a sample size above which the variance is zero:** The variance of X̄ shrinks but never reaches zero.
- **D. the minimum sample size for the data to be random:** Randomness has nothing to do with the number 30.

### E036 · L2 · Sum of dice · Theory §3.4

100 fair dice are rolled. What are the mean and standard deviation (approximately) of the total?

- A. mean 3.5, sd 1.7
- B. mean 350, sd 17.1
- C. mean 350, sd 291.7
- D. mean 350, sd 1.71

**Answer: B**

**Why B is correct.** Mean 100 × 3.5 = 350; variance 100 × 35/12 = 291.7; sd = 17.1.

**Why the others are wrong.**
- **A. mean 3.5, sd 1.7:** Those are the values for one die.
- **C. mean 350, sd 291.7:** 291.7 is the variance, not the standard deviation.
- **D. mean 350, sd 1.71:** That divides the standard deviation by 10 instead of multiplying the single-die sd by 10.

### E037 · L2 · Binomial condition · Theory §3.4

For which of these binomials is the normal approximation poorest?

- A. Binomial(200, 0.3)
- B. Binomial(400, 0.5)
- C. Binomial(20, 0.05)
- D. Binomial(100, 0.5)

**Answer: C**

**Why C is correct.** Here np = 1 is far below 10, so the distribution is very skewed and a normal fits badly.

**Why the others are wrong.**
- **A. Binomial(200, 0.3):** np = 60 and n(1 − p) = 140 are both large.
- **B. Binomial(400, 0.5):** np = n(1 − p) = 200, an excellent case.
- **D. Binomial(100, 0.5):** Both np = 50 and n(1 − p) = 50 are large, so the approximation is good.

### E038 · L2 · Skewness of X̄ · Theory §3.4

A population has skewness γ. How does the skewness of X̄ depend on n?

- A. It stays equal to γ for all n.
- B. It equals γ√n, growing with n.
- C. It is always 0 for n ≥ 2.
- D. It equals γ/√n, shrinking as n grows.

**Answer: D**

**Why D is correct.** The skewness of the sample mean is γ/√n: skewed data converge to normality slowly.

**Why the others are wrong.**
- **A. It stays equal to γ for all n.:** Averaging reduces skewness.
- **B. It equals γ√n, growing with n.:** The skewness decreases, not increases.
- **C. It is always 0 for n ≥ 2.:** It reaches 0 only in the limit, not at n = 2.

### E039 · L2 · Two standard errors · Theory §3.4

By the CLT, what is approximately P(X̄ > μ + 2 SE)?

- A. 0.05
- B. 0.0228
- C. 0.1587
- D. 0.0455

**Answer: B**

**Why B is correct.** P(Z > 2) = 0.0228.

**Why the others are wrong.**
- **A. 0.05:** That corresponds to about 1.645 SE.
- **C. 0.1587:** That is the probability beyond 1 SE.
- **D. 0.0455:** That is the two-sided probability beyond ±2 SE.

### E040 · L1 · Standardised mean · Theory §3.4

Which expression is approximately N(0, 1) for large n by the CLT?

- A. (X̄ − μ)/(σ/√n)
- B. (X̄ − μ)·√n
- C. X̄ − μ
- D. (X̄ − μ)/σ

**Answer: A**

**Why A is correct.** Dividing the centred mean by its standard error gives a quantity with mean 0 and variance 1.

**Why the others are wrong.**
- **B. (X̄ − μ)·√n:** This has standard deviation σ, not 1.
- **C. X̄ − μ:** This has standard deviation σ/√n, not 1.
- **D. (X̄ − μ)/σ:** This divides by the sd of one observation, not the standard error.

### E041 · L2 · Poll margin · Theory §3.4

A poll has n = 400 and p̂ = 0.5. What is the approximate 95% margin of error?

- A. 0.098
- B. 0.025
- C. 0.5
- D. 0.049

**Answer: D**

**Why D is correct.** SE = √(0.25/400) = 0.025, and 1.96 × 0.025 = 0.049.

**Why the others are wrong.**
- **A. 0.098:** That doubles the correct margin.
- **B. 0.025:** That is 1.96 × 0.0125, using the wrong standard error.
- **C. 0.5:** That is p̂ itself.

### E042 · L2 · Largest standard error · Theory §3.4

For a sample proportion with fixed n, at which p is the standard error largest?

- A. p = 0
- B. p = 0.1
- C. p = 1
- D. p = 0.5

**Answer: D**

**Why D is correct.** p(1 − p) is maximised at p = 1/2, which is why 0.5 is the worst case in sample-size calculations.

**Why the others are wrong.**
- **A. p = 0:** At p = 0 there is no variability.
- **B. p = 0.1:** p(1 − p) = 0.09 here, smaller than at p = 0.5.
- **C. p = 1:** At p = 1 every observation is a success, so there is no variability.

### E043 · L1 · Unbiased variance · Theory §3.5

What is E[s²] for an iid sample with variance σ²?

- A. σ²/n
- B. σ²(n − 1)/n
- C. σ
- D. σ²

**Answer: D**

**Why D is correct.** Dividing by n − 1 exactly corrects the shortfall, so E[s²] = σ².

**Why the others are wrong.**
- **A. σ²/n:** That is the variance of the sample mean.
- **B. σ²(n − 1)/n:** That is the expectation of the version that divides by n.
- **C. σ:** That is the standard deviation, not the variance.

### E044 · L1 · Chi-square link · Theory §3.5

For a normal sample of size n, what is the distribution of (n − 1)s²/σ²?

- A. t with n − 1 degrees of freedom
- B. chi-square with n degrees of freedom
- C. chi-square with n − 1 degrees of freedom
- D. standard normal

**Answer: C**

**Why C is correct.** The standardised sum of squared deviations from X̄ follows a chi-square with n − 1 degrees of freedom.

**Why the others are wrong.**
- **A. t with n − 1 degrees of freedom:** The t involves a ratio with a normal numerator.
- **B. chi-square with n degrees of freedom:** One degree of freedom is lost by estimating the mean with X̄.
- **D. standard normal:** A sum of squares cannot be normal; it is positive.

### E045 · L2 · Independence · Theory §3.5

For a normal sample, what is the relationship between X̄ and s²?

- A. They are equal.
- B. They are independent.
- C. They are negatively correlated.
- D. They are perfectly correlated.

**Answer: B**

**Why B is correct.** Independence of X̄ and s² is special to the normal distribution and underlies the t distribution.

**Why the others are wrong.**
- **A. They are equal.:** One estimates a mean and the other a variance.
- **C. They are negatively correlated.:** They are independent, hence uncorrelated.
- **D. They are perfectly correlated.:** A large mean does not imply a large variance in a normal sample.

### E046 · L2 · Variance of s² · Theory §3.5

For a normal sample with n = 11 and σ² = 5, what is Var(s²)?

- A. 5
- B. 0.5
- C. 2.5
- D. 50

**Answer: A**

**Why A is correct.** Var(s²) = 2σ⁴/(n − 1) = 2 × 25/10 = 5.

**Why the others are wrong.**
- **B. 0.5:** That is 2σ⁴/(n − 1) with σ⁴ replaced by σ².
- **C. 2.5:** That is σ²/2, with no basis in the formula.
- **D. 50:** That is 2σ⁴, forgetting the division by n − 1.

### E047 · L2 · Bias of s · Theory §3.5

How does the sample standard deviation s relate to σ on average?

- A. E[s] = σ² for normal data.
- B. E[s] < σ, because the square root is concave.
- C. E[s] > σ, because squaring inflates deviations.
- D. E[s] = σ exactly.

**Answer: B**

**Why B is correct.** By Jensen's inequality E[√(s²)] < √E[s²] = σ.

**Why the others are wrong.**
- **A. E[s] = σ² for normal data.:** σ and σ² differ in units and value.
- **C. E[s] > σ, because squaring inflates deviations.:** The square root of s² lowers the average by Jensen.
- **D. E[s] = σ exactly.:** s² is unbiased for σ², so s cannot also be unbiased for σ.

### E048 · L1 · Degrees of freedom · Theory §3.5

A normal sample has n = 8 observations. How many degrees of freedom does s² have?

- A. 8
- B. 7
- C. 9
- D. 6

**Answer: B**

**Why B is correct.** The deviations from X̄ sum to zero, leaving n − 1 = 7 free ones.

**Why the others are wrong.**
- **A. 8:** One degree of freedom is lost by estimating the mean.
- **C. 9:** Degrees of freedom do not exceed the number of observations.
- **D. 6:** Only one degree is lost, not two.

### E049 · L2 · Variance of one point · Theory §3.5

What can be said about the sample variance of a single observation (n = 1)?

- A. It equals 1 whatever the observation is.
- B. It equals 0, a proper estimate of σ².
- C. It equals the value of the observation.
- D. It is undefined: the divisor n − 1 is zero.

**Answer: D**

**Why D is correct.** With n = 1 there are no degrees of freedom left to estimate the spread.

**Why the others are wrong.**
- **A. It equals 1 whatever the observation is.:** There is no reason for it to equal 1.
- **B. It equals 0, a proper estimate of σ².:** The formula is 0/0, not a valid estimate.
- **C. It equals the value of the observation.:** A single value has no spread to measure.

### E050 · L2 · Fat tails and s² · Theory §3.5

How do heavy tails (large kurtosis) affect the variability of s²?

- A. They make s² noisier than normal theory suggests.
- B. They make s² an unbiased estimator of σ².
- C. They have no effect at all on Var(s²).
- D. They make s² less variable than for normal data.

**Answer: A**

**Why A is correct.** Var(s²) = σ⁴[2/(n − 1) + (κ − 3)/n], which increases with kurtosis.

**Why the others are wrong.**
- **B. They make s² an unbiased estimator of σ².:** s² is unbiased in any case; the issue is its variance.
- **C. They have no effect at all on Var(s²).:** Var(s²) includes the term (κ − 3)/n.
- **D. They make s² less variable than for normal data.:** Extreme observations make the sample variance jump more.

### E051 · L1 · Chi-square definition · Theory §3.6

How is a chi-square variable with k degrees of freedom defined?

- A. as the square root of k standard normals
- B. as the sum of k independent standard normals
- C. as the average of k squared exponentials
- D. as the sum of k squared independent standard normals

**Answer: D**

**Why D is correct.** χ²_k = Z₁² + … + Z_k² for iid standard normals.

**Why the others are wrong.**
- **A. as the square root of k standard normals:** A chi-square has no square roots; it sums squares.
- **B. as the sum of k independent standard normals:** That is normal, not chi-square.
- **C. as the average of k squared exponentials:** That is not the definition.

### E052 · L1 · Chi-square mean · Theory §3.6

What is the mean of a chi-square variable with k degrees of freedom?

- A. k/2
- B. k
- C. k²
- D. 2k

**Answer: B**

**Why B is correct.** Each squared standard normal has mean 1, so the sum has mean k.

**Why the others are wrong.**
- **A. k/2:** That has no basis.
- **C. k²:** The mean grows linearly in k.
- **D. 2k:** That is the variance.

### E053 · L1 · Chi-square variance · Theory §3.6

What is the variance of a chi-square variable with k degrees of freedom?

- A. k
- B. 2k
- C. √(2k)
- D. k²

**Answer: B**

**Why B is correct.** Each Z² has variance 2, so the sum of k independent ones has variance 2k.

**Why the others are wrong.**
- **A. k:** That is the mean.
- **C. √(2k):** That is the standard deviation.
- **D. k²:** The variance grows linearly, not quadratically.

### E054 · L2 · Additivity · Theory §3.6

V₁ ~ χ²₃ and V₂ ~ χ²₅ are independent. What is V₁ + V₂?

- A. χ²₈
- B. χ²₁₅
- C. normal with mean 8
- D. χ²₄

**Answer: A**

**Why A is correct.** Independent chi-squares add their degrees of freedom: 3 + 5 = 8.

**Why the others are wrong.**
- **B. χ²₁₅:** Degrees of freedom add; they do not multiply.
- **C. normal with mean 8:** A sum of chi-squares is a chi-square, not a normal, for small df.
- **D. χ²₄:** That averages the degrees of freedom.

### E055 · L1 · Squared normal · Theory §3.6

Z is standard normal. What is the distribution of Z²?

- A. χ² with 2 degrees of freedom
- B. exponential with mean 1
- C. χ² with 1 degree of freedom
- D. standard normal

**Answer: C**

**Why C is correct.** By definition, Z² ~ χ²₁.

**Why the others are wrong.**
- **A. χ² with 2 degrees of freedom:** One normal gives one degree of freedom.
- **B. exponential with mean 1:** A squared normal is not exponential.
- **D. standard normal:** A square is never negative, so it is not normal.

### E056 · L1 · Shape · Theory §3.6

Which description fits the chi-square distribution?

- A. positive and right-skewed
- B. negative and left-skewed
- C. uniform on (0, 1)
- D. symmetric about 0

**Answer: A**

**Why A is correct.** Sums of squares are non-negative, and the distribution has a long right tail.

**Why the others are wrong.**
- **B. negative and left-skewed:** It is a sum of squares, so it is never negative.
- **C. uniform on (0, 1):** That is a different distribution.
- **D. symmetric about 0:** It takes only positive values.

### E057 · L2 · Critical value · Theory §3.6

What is the upper 5% critical value of χ²₁?

- A. 1.96
- B. 3.841
- C. 5.991
- D. 1.645

**Answer: B**

**Why B is correct.** P(χ²₁ > 3.841) = P(|Z| > 1.96) = 0.05, so the critical value is 1.96² = 3.841.

**Why the others are wrong.**
- **A. 1.96:** That is the normal critical value, whose square is 3.841.
- **C. 5.991:** That is the critical value for 2 degrees of freedom.
- **D. 1.645:** That is the one-sided 5% normal value.

### E058 · L2 · Chi-square spread · Theory §3.6

V ~ χ²₁₀. What is its standard deviation?

- A. 20
- B. 3.16
- C. 4.47
- D. 10

**Answer: C**

**Why C is correct.** Var = 2 × 10 = 20, so sd = √20 ≈ 4.47.

**Why the others are wrong.**
- **A. 20:** That is the variance 2k.
- **B. 3.16:** That is √10, not √20.
- **D. 10:** That is the mean.

### E059 · L2 · Use of chi-square · Theory §3.6

For which question is the chi-square distribution used?

- A. inference about the mean of a normal population with known σ
- B. comparing two means with known variances
- C. finding the median of a sample
- D. inference about the variance of a normal population

**Answer: D**

**Why D is correct.** (n − 1)s²/σ² ~ χ²_{n−1} gives intervals and tests for σ².

**Why the others are wrong.**
- **A. inference about the mean of a normal population with known σ:** That uses the standard normal distribution.
- **B. comparing two means with known variances:** That also uses the normal distribution.
- **C. finding the median of a sample:** The chi-square is not used for medians.

### E060 · L2 · Large k · Theory §3.6

What happens to the shape of χ²_k as k grows?

- A. It concentrates near 0 as k grows.
- B. It becomes more and more strongly skewed.
- C. It becomes uniform over a fixed interval.
- D. It becomes more symmetric and approximately normal.

**Answer: D**

**Why D is correct.** By the CLT, a sum of many independent squared normals is approximately normal.

**Why the others are wrong.**
- **A. It concentrates near 0 as k grows.:** The mean k grows with k.
- **B. It becomes more and more strongly skewed.:** The skewness is √(8/k), which decreases.
- **C. It becomes uniform over a fixed interval.:** It does not become uniform.

### E061 · L2 · t definition · Theory §3.7

How is a t variable with k degrees of freedom defined?

- A. T = Z² + V, with V ~ χ²_k independent
- B. T = Z/√(V/k), with Z normal and V ~ χ²_k independent
- C. T = Z·√(V/k), with Z normal and V ~ χ²_k independent
- D. T = V/Z, with V ~ χ²_k and Z normal independent

**Answer: B**

**Why B is correct.** A normal divided by the root of an independent chi-square over its df is Student's t.

**Why the others are wrong.**
- **A. T = Z² + V, with V ~ χ²_k independent:** That is a sum of chi-squares, not a t variable.
- **C. T = Z·√(V/k), with Z normal and V ~ χ²_k independent:** The ratio must divide by √(V/k), not multiply.
- **D. T = V/Z, with V ~ χ²_k and Z normal independent:** That does not give a symmetric bell-shaped distribution.

### E062 · L1 · t degrees of freedom · Theory §3.7

A one-sample t statistic is computed from n = 20 observations. How many degrees of freedom?

- A. 21
- B. 19
- C. 18
- D. 20

**Answer: B**

**Why B is correct.** df = n − 1 = 19.

**Why the others are wrong.**
- **A. 21:** Degrees of freedom do not exceed n.
- **C. 18:** Only one is lost in the one-sample case.
- **D. 20:** One degree is lost by estimating the mean.

### E063 · L1 · t tails · Theory §3.7

How do the tails of a t distribution compare with those of the standard normal?

- A. They are heavier.
- B. They vanish after 2 standard deviations.
- C. They are identical.
- D. They are lighter.

**Answer: A**

**Why A is correct.** Estimating σ by s adds uncertainty, which fattens the tails.

**Why the others are wrong.**
- **B. They vanish after 2 standard deviations.:** The tails continue and are heavier than the normal's.
- **C. They are identical.:** They agree only in the limit of infinite degrees of freedom.
- **D. They are lighter.:** The t puts more probability in the tails.

### E064 · L1 · Large degrees of freedom · Theory §3.7

What happens to the t distribution as the degrees of freedom increase?

- A. It approaches a chi-square distribution.
- B. It approaches the Cauchy distribution.
- C. It becomes more and more skewed.
- D. It approaches the standard normal.

**Answer: D**

**Why D is correct.** As s becomes a better estimate of σ, the t converges to N(0, 1).

**Why the others are wrong.**
- **A. It approaches a chi-square distribution.:** A t is symmetric; a chi-square is skewed.
- **B. It approaches the Cauchy distribution.:** The Cauchy is t with 1 degree of freedom.
- **C. It becomes more and more skewed.:** It stays symmetric about 0.

### E065 · L1 · z critical value · Theory §3.7

What is the two-sided 95% critical value of the standard normal?

- A. 1.28
- B. 1.96
- C. 2.576
- D. 1.645

**Answer: B**

**Why B is correct.** P(|Z| > 1.96) = 0.05.

**Why the others are wrong.**
- **A. 1.28:** That is the one-sided 90% value.
- **C. 2.576:** That is the two-sided 99% value.
- **D. 1.645:** That is the one-sided 95% value.

### E066 · L2 · A t statistic · Theory §3.7

A sample has n = 9, x̄ = 12 and s = 6. What is the t statistic for H₀: μ = 10?

- A. 0.33
- B. 2
- C. 3
- D. 1

**Answer: D**

**Why D is correct.** SE = 6/3 = 2, so t = (12 − 10)/2 = 1.

**Why the others are wrong.**
- **A. 0.33:** That divides by s instead of the standard error s/√n.
- **B. 2:** That is the raw difference x̄ − μ₀, not divided by SE = 2.
- **C. 3:** That multiplies by √n twice.

### E067 · L1 · Why a t · Theory §3.7

Why is the t distribution used instead of the normal for the mean of a small normal sample?

- A. Because the sample is not random in practice.
- B. Because the sample mean is a biased estimator.
- C. Because σ is unknown and is estimated by s.
- D. Because the data are not exactly normal.

**Answer: C**

**Why C is correct.** Replacing σ by the random s adds variability, which the t accounts for.

**Why the others are wrong.**
- **A. Because the sample is not random in practice.:** The t assumes a random sample.
- **B. Because the sample mean is a biased estimator.:** X̄ is unbiased regardless.
- **D. Because the data are not exactly normal.:** The t distribution is exact for normal data.

### E068 · L2 · t with one df · Theory §3.7

Which well-known distribution is a t with 1 degree of freedom?

- A. the Cauchy
- B. the uniform
- C. the exponential
- D. the standard normal

**Answer: A**

**Why A is correct.** t₁ = Z/|Z′|, the ratio of two independent normals.

**Why the others are wrong.**
- **B. the uniform:** A uniform has bounded support.
- **C. the exponential:** A t is symmetric about 0; an exponential is not.
- **D. the standard normal:** That is the limit of the t as df → ∞.

### E069 · L2 · t variance · Theory §3.7

How does the variance of a t_k variable (k > 2) compare with 1?

- A. It equals k, the mean of a chi-square.
- B. It equals 1 for every number of df k.
- C. It exceeds 1: it equals k/(k − 2).
- D. It is less than 1, since tails are lighter.

**Answer: C**

**Why C is correct.** Var(T) = k/(k − 2) > 1 and approaches 1 as k grows.

**Why the others are wrong.**
- **A. It equals k, the mean of a chi-square.:** That is the mean of a chi-square.
- **B. It equals 1 for every number of df k.:** That is the variance of the standard normal, the limit as k → ∞.
- **D. It is less than 1, since tails are lighter.:** The t is more spread out than the normal.

### E070 · L2 · Comparing critical values · Theory §3.7

Which two-sided 95% critical value is larger?

- A. They are equal.
- B. t with 5 df (2.571), compared with t with 30 df (2.042)
- C. Both equal 1.96.
- D. t with 30 df (2.042), compared with t with 5 df (2.571)

**Answer: B**

**Why B is correct.** Less data (fewer df) means more uncertainty about σ and so a wider critical value.

**Why the others are wrong.**
- **A. They are equal.:** The critical value decreases as the degrees of freedom grow.
- **C. Both equal 1.96.:** The t critical values exceed 1.96 for any finite df.
- **D. t with 30 df (2.042), compared with t with 5 df (2.571):** Fewer degrees of freedom give a larger critical value, not a smaller one.

### E071 · L2 · Pooled degrees of freedom · Theory §3.9

Two independent normal samples of sizes n₁ and n₂ are compared with a pooled t test. What are the degrees of freedom?

- A. n₁ + n₂ − 1
- B. n₁ + n₂ − 2
- C. n₁ + n₂
- D. min(n₁, n₂) − 1

**Answer: B**

**Why B is correct.** Pooling combines (n₁ − 1) + (n₂ − 1) = n₁ + n₂ − 2 degrees of freedom.

**Why the others are wrong.**
- **A. n₁ + n₂ − 1:** Two means are estimated, so two degrees of freedom are lost.
- **C. n₁ + n₂:** Degrees of freedom are lost by estimating the two means.
- **D. min(n₁, n₂) − 1:** That is a conservative bound, not the pooled count.

### E072 · L2 · F definition · Theory §3.8

How is an F variable with (d₁, d₂) degrees of freedom defined?

- A. the difference U − V of two independent chi-squares
- B. the sum of two independent t variables
- C. the product U·V of two independent chi-squares
- D. the ratio (U/d₁)/(V/d₂) of independent chi-squares

**Answer: D**

**Why D is correct.** An F compares two independent variance-like quantities, each divided by its degrees of freedom.

**Why the others are wrong.**
- **A. the difference U − V of two independent chi-squares:** A difference can be negative; an F is positive.
- **B. the sum of two independent t variables:** That is not an F variable.
- **C. the product U·V of two independent chi-squares:** A product is not an F variable.

### E073 · L2 · Variance ratio df · Theory §3.8

Two independent normal samples have sizes 11 and 9. If σ₁² = σ₂², what is the distribution of s₁²/s₂²?

- A. t with 18 degrees of freedom
- B. F(8, 10)
- C. F(11, 9)
- D. F(10, 8)

**Answer: D**

**Why D is correct.** s₁²/s₂² ~ F(n₁ − 1, n₂ − 1) = F(10, 8).

**Why the others are wrong.**
- **A. t with 18 degrees of freedom:** A ratio of variances follows an F, not a t.
- **B. F(8, 10):** The numerator degrees of freedom belong to the numerator sample.
- **C. F(11, 9):** Each degree of freedom is n − 1, not n.

### E074 · L1 · F is positive · Theory §3.8

Which statement about an F variable is true?

- A. It is symmetric about 0.
- B. It can be negative.
- C. It takes only positive values.
- D. Its mean is always 0.

**Answer: C**

**Why C is correct.** A ratio of chi-square quantities is always positive.

**Why the others are wrong.**
- **A. It is symmetric about 0.:** An F variable is positive and right-skewed.
- **B. It can be negative.:** Both numerator and denominator are positive.
- **D. Its mean is always 0.:** Its mean is positive, d₂/(d₂ − 2).

### E075 · L2 · t squared · Theory §3.8

If T ~ t_k, what is the distribution of T²?

- A. F(k, 1)
- B. t with 2k degrees of freedom
- C. χ²_k
- D. F(1, k)

**Answer: D**

**Why D is correct.** T² = Z²/(V/k) = (χ²₁/1)/(χ²_k/k), which is F(1, k).

**Why the others are wrong.**
- **A. F(k, 1):** The numerator has one degree of freedom (Z²).
- **B. t with 2k degrees of freedom:** Squaring a symmetric variable does not give a t.
- **C. χ²_k:** T² involves a ratio, not just a sum of squares.

### E076 · L2 · Reciprocal of an F · Theory §3.8

F ~ F(5, 10). What is the distribution of 1/F?

- A. F(5, 10)
- B. F(1/5, 1/10)
- C. t with 5 degrees of freedom
- D. F(10, 5)

**Answer: D**

**Why D is correct.** 1/F = (V/d₂)/(U/d₁), so the degrees of freedom swap.

**Why the others are wrong.**
- **A. F(5, 10):** Taking the reciprocal swaps numerator and denominator.
- **B. F(1/5, 1/10):** Degrees of freedom are not inverted.
- **C. t with 5 degrees of freedom:** The reciprocal of an F is an F.

### E077 · L2 · Mean of an F · Theory §3.8

F ~ F(d₁, 12). What is E[F]?

- A. 1.0
- B. 0.83
- C. 12
- D. 1.2

**Answer: D**

**Why D is correct.** E[F] = d₂/(d₂ − 2) = 12/10 = 1.2.

**Why the others are wrong.**
- **A. 1.0:** The mean exceeds 1 because E[1/V] ≥ 1/E[V].
- **B. 0.83:** That is (d₂ − 2)/d₂, the reciprocal.
- **C. 12:** That is d₂ itself.

### E078 · L1 · Use of the F test · Theory §3.8

What is a common use of the F distribution in this chapter?

- A. finding the sample median of a data set
- B. estimating the mean of a single normal population
- C. comparing the variances of two normal populations
- D. approximating a binomial distribution

**Answer: C**

**Why C is correct.** The ratio of sample variances follows an F distribution under equal population variances.

**Why the others are wrong.**
- **A. finding the sample median of a data set:** The F is not used for medians.
- **B. estimating the mean of a single normal population:** That uses the t or normal distribution.
- **D. approximating a binomial distribution:** That uses the normal distribution.

### E079 · L2 · Equal variances · Theory §3.8

If two normal populations have equal variances, what value does s₁²/s₂² tend to be near?

- A. 1
- B. 2
- C. 0
- D. the sample sizes

**Answer: A**

**Why A is correct.** With equal variances both estimates are unbiased for the same σ², so their ratio is near 1 (its mean is slightly above 1).

**Why the others are wrong.**
- **B. 2:** There is no reason for the ratio to double.
- **C. 0:** A variance ratio cannot be 0.
- **D. the sample sizes:** The ratio is unit-free and not tied to the sample sizes.

### E080 · L2 · Variance of a difference · Theory §3.9

Independent samples have σ₁² = 4, n₁ = 16 and σ₂² = 9, n₂ = 9. What is Var(X̄₁ − X̄₂)?

- A. 5
- B. 0.75
- C. 13
- D. 1.25

**Answer: D**

**Why D is correct.** Var(X̄₁ − X̄₂) = 4/16 + 9/9 = 0.25 + 1 = 1.25.

**Why the others are wrong.**
- **A. 5:** That has no basis in the formula.
- **B. 0.75:** That subtracts the variances; they add for independent means.
- **C. 13:** That adds σ₁² and σ₂² without dividing by the sample sizes.

### E081 · L1 · Standard error of a difference · Theory §3.9

The variances of two independent sample means are 0.25 and 1. What is the standard error of their difference?

- A. 1.25
- B. √1.25 ≈ 1.12
- C. √0.75 ≈ 0.87
- D. 1.0

**Answer: B**

**Why B is correct.** SE = √(0.25 + 1) ≈ 1.118.

**Why the others are wrong.**
- **A. 1.25:** That is the variance, not the standard error.
- **C. √0.75 ≈ 0.87:** Variances add; they are not subtracted.
- **D. 1.0:** That is only one of the two standard deviations.

### E082 · L2 · Pooled variance · Theory §3.9

Sample 1 has n = 5 and s² = 4; sample 2 has n = 7 and s² = 6. What is the pooled variance?

- A. 5.1
- B. 5.0
- C. 5.2
- D. 10

**Answer: C**

**Why C is correct.** sₚ² = (4 × 4 + 6 × 6)/(4 + 6) = 52/10 = 5.2.

**Why the others are wrong.**
- **A. 5.1:** That weights by n rather than by n − 1.
- **B. 5.0:** That is the simple average of 4 and 6.
- **D. 10:** That is the sum of the variances.

### E083 · L2 · Median efficiency · Theory §3.9

For normal data, how efficient is the sample median relative to the sample mean?

- A. about 25%
- B. about 64%
- C. about 157%
- D. about 100%

**Answer: B**

**Why B is correct.** Var(median) ≈ (π/2)σ²/n versus σ²/n for the mean, an efficiency of 2/π.

**Why the others are wrong.**
- **A. about 25%:** The efficiency is 2/π ≈ 0.64.
- **C. about 157%:** That is the ratio in the other direction (π/2).
- **D. about 100%:** The mean is the more efficient estimator for normal data.

### E084 · L1 · Fisher z · Theory §3.9

Why is Fisher's z-transformation applied to a sample correlation?

- A. It makes the distribution roughly normal with a simple variance.
- B. It makes the sample correlation larger in size and more significant.
- C. It removes the need to collect a sample for the analysis at all.
- D. It makes the correlation exactly equal to 1 for every data set.

**Answer: A**

**Why A is correct.** atanh(r) is approximately normal with standard error 1/√(n − 3).

**Why the others are wrong.**
- **B. It makes the sample correlation larger in size and more significant.:** The transformation changes the scale, not the strength.
- **C. It removes the need to collect a sample for the analysis at all.:** It is applied to sample data.
- **D. It makes the correlation exactly equal to 1 for every data set.:** It does not alter the underlying association.

### E085 · L1 · Median robustness · Theory §3.9

What is the main advantage of the sample median over the sample mean?

- A. It uses all values' magnitudes.
- B. It has a smaller standard error for normal data.
- C. It is always unbiased.
- D. It is resistant to outliers.

**Answer: D**

**Why D is correct.** The median ignores how extreme the extreme values are.

**Why the others are wrong.**
- **A. It uses all values' magnitudes.:** The median uses only order, which is why it is resistant.
- **B. It has a smaller standard error for normal data.:** The mean has the smaller standard error for normal data.
- **C. It is always unbiased.:** Unbiasedness is not its distinguishing feature.

### E086 · L2 · Maximum of uniforms · Theory §3.9

X₁, …, Xₙ are iid Uniform(0, θ). How does the sample maximum behave as an estimator of θ?

- A. It is biased downward, with mean nθ/(n + 1).
- B. It is biased upward, with mean above θ.
- C. It is unbiased for θ for every sample size n.
- D. It has mean θ/2, the mean of one draw.

**Answer: A**

**Why A is correct.** E[max] = nθ/(n + 1) < θ.

**Why the others are wrong.**
- **B. It is biased upward, with mean above θ.:** It cannot exceed θ.
- **C. It is unbiased for θ for every sample size n.:** The maximum is always below θ, so it underestimates on average.
- **D. It has mean θ/2, the mean of one draw.:** That is the mean of one observation.

### E087 · L1 · Simulation idea · Theory §3.10

How can you study the sampling distribution of a statistic with no formula?

- A. Draw many samples and compute the statistic each time.
- B. It cannot be studied without a formula.
- C. Compute it once from one sample and treat it as exact.
- D. Replace the statistic with the sample mean instead.

**Answer: A**

**Why A is correct.** The histogram of the statistic across many simulated samples approximates its sampling distribution.

**Why the others are wrong.**
- **B. It cannot be studied without a formula.:** Simulation works for any statistic.
- **C. Compute it once from one sample and treat it as exact.:** One value does not reveal the distribution.
- **D. Replace the statistic with the sample mean instead.:** A different statistic has a different distribution.

### E088 · L2 · Welch degrees of freedom · Theory §3.9

How do Welch's degrees of freedom compare with those of the pooled test?

- A. They are always larger than n₁ + n₂ − 2.
- B. They are always exactly n₁ + n₂.
- C. They are always 1.
- D. They are smaller than or equal to n₁ + n₂ − 2.

**Answer: D**

**Why D is correct.** Welch–Satterthwaite df lies between min(n₁, n₂) − 1 and n₁ + n₂ − 2.

**Why the others are wrong.**
- **A. They are always larger than n₁ + n₂ − 2.:** Welch's df is at most the pooled df.
- **B. They are always exactly n₁ + n₂.:** They depend on the sample variances and sizes.
- **C. They are always 1.:** They are usually between min(n) − 1 and n₁ + n₂ − 2.

### E089 · L2 · Difference of normal means · Theory §3.9

Two independent samples come from normal populations. What is the distribution of X̄₁ − X̄₂?

- A. normal, with mean μ₁ − μ₂ and variance σ₁²/n₁ + σ₂²/n₂
- B. chi-square
- C. normal, with mean μ₁ − μ₂ and variance σ₁²/n₁ − σ₂²/n₂
- D. t with n₁ + n₂ degrees of freedom

**Answer: A**

**Why A is correct.** Each mean is normal and independent, so the difference is normal and the variances add.

**Why the others are wrong.**
- **B. chi-square:** A difference of means can be negative; a chi-square cannot.
- **C. normal, with mean μ₁ − μ₂ and variance σ₁²/n₁ − σ₂²/n₂:** Variances add even for a difference.
- **D. t with n₁ + n₂ degrees of freedom:** With known variances the difference is exactly normal.

### E090 · L2 · Monte Carlo precision · Theory §3.10

To reduce the Monte Carlo standard error of an average by a factor of 10, how many more draws are needed?

- A. the same number
- B. 100 times as many
- C. 1000 times as many
- D. 10 times as many

**Answer: B**

**Why B is correct.** SE = σ_g/√n, so a tenfold smaller SE needs 100 times as many draws.

**Why the others are wrong.**
- **A. the same number:** The error depends on the number of draws.
- **C. 1000 times as many:** That would reduce SE by about 31 times.
- **D. 10 times as many:** SE shrinks like 1/√n, so 10 times the data gives only a √10 improvement.

### E091 · L2 · Standard error of an average return · Theory §3.11

Daily returns have sd 1% and are uncorrelated. What is the standard error of the average over 100 days?

- A. 0.1%
- B. 10%
- C. 1%
- D. 0.01%

**Answer: A**

**Why A is correct.** SE = 1%/√100 = 0.1%.

**Why the others are wrong.**
- **B. 10%:** That multiplies by √100 instead of dividing.
- **C. 1%:** That is the standard deviation of a single day.
- **D. 0.01%:** That divides by 100 instead of √100.

### E092 · L2 · Sharpe significance · Theory §3.11

An annualised Sharpe ratio is 1. About how many years of data give a t-statistic of 2?

- A. 1
- B. 4
- C. 2
- D. 16

**Answer: B**

**Why B is correct.** t ≈ SR × √T, so 2 = 1 × √T gives T = 4.

**Why the others are wrong.**
- **A. 1:** After one year t equals the Sharpe ratio, 1, not 2.
- **C. 2:** That would be t = √2 = 1.41 only.
- **D. 16:** That corresponds to a Sharpe ratio of 0.5.

### E093 · L1 · Multiple testing · Theory §3.11

Why can the best of many backtested strategies look significant even if none has any edge?

- A. Because every one of the strategies has a true edge.
- B. Because the maximum of many random t-statistics is large by chance.
- C. Because t-statistics are always large in any backtest.
- D. Because the return data are not random at all.

**Answer: B**

**Why B is correct.** With many tries, some t-statistics will exceed any fixed threshold by luck alone.

**Why the others are wrong.**
- **A. Because every one of the strategies has a true edge.:** The premise is that none has one.
- **C. Because t-statistics are always large in any backtest.:** Under no edge they are centred at 0.
- **D. Because the return data are not random at all.:** The issue is selection, not randomness of the data.

### E094 · L2 · Heavy tails and s² · Theory §3.11

For heavy-tailed returns, what happens to chi-square confidence intervals for σ?

- A. They become too wide.
- B. They tend to under-cover.
- C. They become exact.
- D. They are unaffected by the data's distribution.

**Answer: B**

**Why B is correct.** The chi-square law assumes normal data; fat tails inflate Var(s²) beyond what the interval allows for.

**Why the others are wrong.**
- **A. They become too wide.:** Heavy tails make s² more variable than assumed, so the intervals are too narrow.
- **C. They become exact.:** The chi-square result is exact only for normal data.
- **D. They are unaffected by the data's distribution.:** The result relies on normality.

### E095 · L2 · Effective sample size · Theory §3.11

Daily returns have positive autocorrelation. How does this affect the information in n observations about the mean?

- A. The effective sample size equals n.
- B. The mean can no longer be estimated.
- C. The effective sample size is larger than n.
- D. The effective sample size is smaller than n.

**Answer: D**

**Why D is correct.** Var(X̄) exceeds σ²/n, so n correlated observations behave like fewer independent ones.

**Why the others are wrong.**
- **A. The effective sample size equals n.:** That holds only for independent observations.
- **B. The mean can no longer be estimated.:** It can be estimated, with a larger standard error.
- **C. The effective sample size is larger than n.:** Correlation means observations partly repeat each other.

### E096 · L2 · A strategy t-statistic · Theory §3.11

A strategy has n = 36 monthly returns with mean 1% and sd 3%. What is its t-statistic?

- A. 0.33
- B. 1
- C. 2
- D. 12

**Answer: C**

**Why C is correct.** SE = 3%/6 = 0.5%, so t = 1%/0.5% = 2.

**Why the others are wrong.**
- **A. 0.33:** That is mean/sd, ignoring the square root of n.
- **B. 1:** That is the mean in percent, not a t-statistic.
- **D. 12:** That multiplies by n instead of √n.

### E097 · L2 · Uncertainty of a volatility estimate · Theory §3.11

A volatility is estimated from n = 51 returns (normal data). What is the approximate relative standard error of s?

- A. 1%
- B. 100%
- C. 10%
- D. 50%

**Answer: C**

**Why C is correct.** 1/√(2(n − 1)) = 1/√100 = 0.10.

**Why the others are wrong.**
- **A. 1%:** That is 1/√(2(n − 1)) off by a factor of 10.
- **B. 100%:** That would mean the estimate is useless.
- **D. 50%:** That is far too large.

### E098 · L1 · Volatility from few observations · Theory §3.11

What is the main message of the standard error of a volatility estimate from few observations?

- A. It is always negligible, even for short histories.
- B. It does not depend on the sample size at all.
- C. It can be large, so short-history volatilities are uncertain.
- D. It is exactly zero when σ is known.

**Answer: C**

**Why C is correct.** The relative SE of s is about 1/√(2(n − 1)), large when n is small.

**Why the others are wrong.**
- **A. It is always negligible, even for short histories.:** With few observations it is substantial.
- **B. It does not depend on the sample size at all.:** It decreases like 1/√(2(n − 1)).
- **D. It is exactly zero when σ is known.:** A sample statistic always has some variability.

### E099 · L2 · Standard error of a proportion · Theory §3.4

In a sample of n = 100, p̂ = 0.2. What is the estimated standard error of p̂?

- A. 0.04
- B. 0.004
- C. 0.16
- D. 0.2

**Answer: A**

**Why A is correct.** SE = √(0.2 × 0.8/100) = √0.0016 = 0.04.

**Why the others are wrong.**
- **B. 0.004:** That divides by n instead of √n.
- **C. 0.16:** That is p̂(1 − p̂), not divided by n and square-rooted.
- **D. 0.2:** That is p̂ itself, not its standard error.

### E100 · L1 · Estimator and estimate · Theory §3.1

What is the difference between an estimator and an estimate?

- A. The estimator is the observed value; the estimate is the random variable.
- B. The estimator is the random variable X̄; the estimate is its observed value x̄.
- C. They are the same thing for large samples.
- D. The estimator is a parameter; the estimate is a statistic.

**Answer: B**

**Why B is correct.** Before sampling, X̄ is random (the estimator); after sampling we hold one number x̄ (the estimate).

**Why the others are wrong.**
- **A. The estimator is the observed value; the estimate is the random variable.:** The roles are reversed.
- **C. They are the same thing for large samples.:** The distinction between a random variable and its realised value never disappears.
- **D. The estimator is a parameter; the estimate is a statistic.:** Both the estimator and the estimate are computed from the sample, not parameters.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| E001 | A | E002 | B | E003 | B | E004 | C | E005 | D |
| E006 | C | E007 | C | E008 | C | E009 | B | E010 | A |
| E011 | B | E012 | A | E013 | C | E014 | A | E015 | C |
| E016 | C | E017 | D | E018 | B | E019 | D | E020 | D |
| E021 | D | E022 | A | E023 | A | E024 | A | E025 | C |
| E026 | C | E027 | A | E028 | A | E029 | C | E030 | D |
| E031 | A | E032 | C | E033 | C | E034 | C | E035 | A |
| E036 | B | E037 | C | E038 | D | E039 | B | E040 | A |
| E041 | D | E042 | D | E043 | D | E044 | C | E045 | B |
| E046 | A | E047 | B | E048 | B | E049 | D | E050 | A |
| E051 | D | E052 | B | E053 | B | E054 | A | E055 | C |
| E056 | A | E057 | B | E058 | C | E059 | D | E060 | D |
| E061 | B | E062 | B | E063 | A | E064 | D | E065 | B |
| E066 | D | E067 | C | E068 | A | E069 | C | E070 | B |
| E071 | B | E072 | D | E073 | D | E074 | C | E075 | D |
| E076 | D | E077 | D | E078 | C | E079 | A | E080 | D |
| E081 | B | E082 | C | E083 | B | E084 | A | E085 | D |
| E086 | A | E087 | A | E088 | D | E089 | A | E090 | B |
| E091 | A | E092 | B | E093 | B | E094 | B | E095 | D |
| E096 | C | E097 | C | E098 | C | E099 | A | E100 | B |

*Answer-position balance: {'A': 25, 'B': 25, 'C': 25, 'D': 25}.*
