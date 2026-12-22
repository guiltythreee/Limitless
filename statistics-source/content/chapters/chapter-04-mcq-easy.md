# Statistics · Chapter 4 — Easy MCQs (100)

**Point Estimation: Bias, Variance, MSE and Consistency · Limitless Statistics Archive**

Levels L1–L2: definitions, one-step computations and the basic ideas of the chapter.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### E001 · L1 · Estimator versus estimate · Theory §4.1

What is the difference between an estimator and an estimate?

- A. An estimator is the true parameter; an estimate is the sample mean.
- B. An estimator and an estimate are really the same thing in practice.
- C. An estimator is a random rule; an estimate is one realised value.
- D. An estimate is a rule; an estimator is its value for one sample.

**Answer: C**

**Why C is correct.** Before the data arrive the estimator is random; once observed, it gives one number, the estimate.

**Why the others are wrong.**
- **A. An estimator is the true parameter; an estimate is the sample mean.:** The parameter is the unknown target, not an estimator.
- **B. An estimator and an estimate are really the same thing in practice.:** One is random before sampling; the other is a fixed number afterwards.
- **D. An estimate is a rule; an estimator is its value for one sample.:** The roles are reversed.

### E002 · L1 · Parameter or statistic · Theory §4.1

In estimation, which of the following is fixed but unknown?

- A. the standard error of the sample
- B. the estimator θ̂
- C. the sample mean X̄
- D. the parameter θ

**Answer: D**

**Why D is correct.** A parameter is a fixed feature of the population, which we try to learn from the data.

**Why the others are wrong.**
- **A. the standard error of the sample:** The standard error describes the estimator's variation.
- **B. the estimator θ̂:** θ̂ is a function of the random sample, so it varies from sample to sample.
- **C. the sample mean X̄:** X̄ changes with each random sample.

### E003 · L1 · Many estimators · Theory §4.1

To estimate the centre of a symmetric population, which of these is a valid estimator?

- A. only the sample mean of the data
- B. only the median of the sample
- C. none, because the centre is unknown
- D. any of the mean, median or trimmed mean

**Answer: D**

**Why D is correct.** Many functions of the data can estimate the same parameter; the criteria of this chapter decide which is best.

**Why the others are wrong.**
- **A. only the sample mean of the data:** Several statistics can estimate the centre; they differ in quality, not validity.
- **B. only the median of the sample:** The median is one valid choice among several.
- **C. none, because the centre is unknown:** An estimator is a function of the data, so it does not require knowing the centre.

### E004 · L1 · An estimate · Theory §4.1

A sample is 2, 4, 6. What is the estimate of the population mean given by the sample mean?

- A. 6
- B. 12
- C. 3
- D. 4

**Answer: D**

**Why D is correct.** x̄ = (2 + 4 + 6)/3 = 4.

**Why the others are wrong.**
- **A. 6:** That is the largest value.
- **B. 12:** That is the sum of the observations, not the mean.
- **C. 3:** That is the sum 12 divided by 4, not by n = 3.

### E005 · L1 · Random before sampling · Theory §4.1

Why is an estimator θ̂ a random variable?

- A. Because it is computed from a random sample.
- B. Because it is always biased.
- C. Because the parameter θ is random.
- D. Because it is computed from the population.

**Answer: A**

**Why A is correct.** A different sample gives a different value of θ̂, so it has a sampling distribution.

**Why the others are wrong.**
- **B. Because it is always biased.:** Estimators can be unbiased and still random.
- **C. Because the parameter θ is random.:** In this framework θ is fixed and unknown.
- **D. Because it is computed from the population.:** It is computed from the sample, not from the whole population.

### E006 · L1 · Bias definition · Theory §4.2

How is the bias of an estimator θ̂ defined?

- A. θ̂ − θ
- B. E[θ̂] − θ
- C. Var(θ̂)
- D. E[(θ̂ − θ)²]

**Answer: B**

**Why B is correct.** Bias is the average error over repeated samples: E[θ̂] − θ.

**Why the others are wrong.**
- **A. θ̂ − θ:** That is the error in one sample, not the bias.
- **C. Var(θ̂):** That is the variance, not the bias.
- **D. E[(θ̂ − θ)²]:** That is the mean squared error.

### E007 · L1 · Unbiased · Theory §4.2

An estimator is unbiased if what holds?

- A. E[θ̂] = θ for every possible value of θ
- B. θ̂ = θ exactly in every single sample
- C. Var(θ̂) = 0 for every sample size
- D. θ̂ converges to θ as n grows

**Answer: A**

**Why A is correct.** On average over repeated samples the estimator hits the target.

**Why the others are wrong.**
- **B. θ̂ = θ exactly in every single sample:** Unbiased does not mean error-free in each sample.
- **C. Var(θ̂) = 0 for every sample size:** An unbiased estimator can have a large variance.
- **D. θ̂ converges to θ as n grows:** Consistency is a different property.

### E008 · L1 · Sample mean · Theory §4.2

Is the sample mean X̄ biased or unbiased for μ?

- A. unbiased
- B. biased upward
- C. biased downward
- D. biased, unless the data are normal

**Answer: A**

**Why A is correct.** E[X̄] = (1/n)ΣE[Xᵢ] = μ for any iid sample with a finite mean.

**Why the others are wrong.**
- **B. biased upward:** E[X̄] = μ exactly.
- **C. biased downward:** E[X̄] = μ exactly.
- **D. biased, unless the data are normal:** Unbiasedness of X̄ needs no normality.

### E009 · L1 · Sample variance · Theory §4.2

Which divisor makes the sample variance an unbiased estimator of σ²?

- A. n
- B. n − 1
- C. n − 2
- D. n + 1

**Answer: B**

**Why B is correct.** E[SS] = (n − 1)σ², so SS/(n − 1) has expectation σ².

**Why the others are wrong.**
- **A. n:** That gives a biased estimator with bias −σ²/n.
- **C. n − 2:** That would over-correct and bias the estimate upward.
- **D. n + 1:** That gives a more biased estimator (though with smaller MSE for normal data).

### E010 · L2 · Bias of SS/n · Theory §4.2

For n = 10 and σ² = 20, what is the bias of SS/n as an estimator of σ²?

- A. −2
- B. −20
- C. +2
- D. 0

**Answer: A**

**Why A is correct.** E[SS/n] = (n − 1)σ²/n = 18, so the bias is 18 − 20 = −2.

**Why the others are wrong.**
- **B. −20:** That is the whole variance, not the bias.
- **C. +2:** SS/n underestimates σ², so the bias is negative.
- **D. 0:** Dividing by n gives a biased estimator.

### E011 · L1 · Sample proportion · Theory §4.2

X ~ Binomial(n, p). Is p̂ = X/n biased or unbiased for p?

- A. biased downward
- B. unbiased
- C. biased, with bias p(1 − p)/n
- D. biased upward

**Answer: B**

**Why B is correct.** E[p̂] = E[X]/n = p.

**Why the others are wrong.**
- **A. biased downward:** E[X/n] = p exactly.
- **C. biased, with bias p(1 − p)/n:** That is the variance of p̂, not a bias.
- **D. biased upward:** E[X/n] = np/n = p.

### E012 · L2 · Maximum of uniforms · Theory §4.2

X₁, …, Xₙ are iid Uniform(0, θ). What is the bias of the sample maximum M?

- A. 0
- B. −θ/n
- C. +θ/(n + 1)
- D. −θ/(n + 1)

**Answer: D**

**Why D is correct.** E[M] = nθ/(n + 1), so the bias is nθ/(n + 1) − θ = −θ/(n + 1).

**Why the others are wrong.**
- **A. 0:** E[M] = nθ/(n + 1) is below θ.
- **B. −θ/n:** The bias is θ/(n + 1), not θ/n.
- **C. +θ/(n + 1):** M can never exceed θ, so it underestimates and the bias is negative.

### E013 · L2 · Numeric bias · Theory §4.2

An estimator of θ = 10 has expectation 8. What is its bias?

- A. 8
- B. −2
- C. 0.8
- D. +2

**Answer: B**

**Why B is correct.** Bias = E[θ̂] − θ = 8 − 10 = −2.

**Why the others are wrong.**
- **A. 8:** That is the expectation, not the bias.
- **C. 0.8:** That is the ratio, not the difference.
- **D. +2:** The sign is negative because the expectation is below θ.

### E014 · L1 · Bias of s · Theory §4.2

The sample standard deviation s, as an estimator of σ for normal data, is what?

- A. unbiased only for n > 30
- B. unbiased
- C. biased upward
- D. biased downward

**Answer: D**

**Why D is correct.** By Jensen's inequality, E[s] < √E[s²] = σ.

**Why the others are wrong.**
- **A. unbiased only for n > 30:** It is biased for every finite n, though less so for large n.
- **B. unbiased:** s² is unbiased for σ², but s is not unbiased for σ.
- **C. biased upward:** The concave square root lowers the expectation.

### E015 · L1 · Unbiased is not close · Theory §4.2

Which statement about an unbiased estimator is correct?

- A. It always has the smallest possible variance.
- B. It is always consistent as n grows.
- C. It can still be far from θ in a typical sample.
- D. It is always very close to θ in every sample.

**Answer: C**

**Why C is correct.** Unbiasedness only says the errors average to zero; their size is described by the variance.

**Why the others are wrong.**
- **A. It always has the smallest possible variance.:** Unbiased estimators can have large variances.
- **B. It is always consistent as n grows.:** X₁ is unbiased for μ but not consistent.
- **D. It is always very close to θ in every sample.:** Unbiasedness says nothing about the spread.

### E016 · L2 · A shifted estimator · Theory §4.2

T = X̄ + 2 is used to estimate μ. What is the bias of T?

- A. −2
- B. 2
- C. 0
- D. σ²/n

**Answer: B**

**Why B is correct.** E[T] = μ + 2, so the bias is +2.

**Why the others are wrong.**
- **A. −2:** The expectation is μ + 2, so the bias is positive.
- **C. 0:** Adding 2 shifts the expectation from μ to μ + 2.
- **D. σ²/n:** That is the variance of X̄.

### E017 · L1 · MSE definition · Theory §4.3

How is the mean squared error of θ̂ defined?

- A. E[(θ̂ − θ)²]
- B. E[θ̂ − θ]
- C. √E[(θ̂ − θ)²]
- D. E[(θ̂ − E θ̂)²]

**Answer: A**

**Why A is correct.** MSE is the average squared distance from the truth.

**Why the others are wrong.**
- **B. E[θ̂ − θ]:** That is the bias.
- **C. √E[(θ̂ − θ)²]:** That is the root mean squared error.
- **D. E[(θ̂ − E θ̂)²]:** That is the variance.

### E018 · L1 · MSE decomposition · Theory §4.3

Which identity holds for the MSE of an estimator?

- A. MSE = variance × bias²
- B. MSE = variance + bias²
- C. MSE = variance − bias²
- D. MSE = variance + bias

**Answer: B**

**Why B is correct.** E[(θ̂ − θ)²] = Var(θ̂) + (E θ̂ − θ)².

**Why the others are wrong.**
- **A. MSE = variance × bias²:** The two components add.
- **C. MSE = variance − bias²:** Both parts add to the error; they do not subtract.
- **D. MSE = variance + bias:** The bias must be squared.

### E019 · L2 · Numeric MSE · Theory §4.3

An estimator has variance 4 and bias 3. What is its MSE?

- A. 12
- B. 13
- C. 7
- D. 5

**Answer: B**

**Why B is correct.** MSE = 4 + 3² = 13.

**Why the others are wrong.**
- **A. 12:** That multiplies variance by bias.
- **C. 7:** That adds the bias without squaring it.
- **D. 5:** That is 4 + 1, which has no basis in the bias of 3.

### E020 · L1 · RMSE · Theory §4.3

An estimator has MSE 25. What is its root mean squared error?

- A. 25
- B. 625
- C. 5
- D. 12.5

**Answer: C**

**Why C is correct.** RMSE = √25 = 5, in the same units as θ.

**Why the others are wrong.**
- **A. 25:** That is the MSE itself.
- **B. 625:** That squares the MSE instead of taking its root.
- **D. 12.5:** That halves the MSE.

### E021 · L1 · MSE of an unbiased estimator · Theory §4.3

For an unbiased estimator, how does the MSE relate to the variance?

- A. MSE is larger than the variance.
- B. MSE is zero.
- C. They are equal.
- D. MSE is the square root of the variance.

**Answer: C**

**Why C is correct.** MSE = Var + 0² = Var.

**Why the others are wrong.**
- **A. MSE is larger than the variance.:** With zero bias the bias² term vanishes.
- **B. MSE is zero.:** MSE is zero only if the estimator is exactly θ every time.
- **D. MSE is the square root of the variance.:** That is the standard error.

### E022 · L2 · Choose by MSE · Theory §4.3

Estimator A is unbiased with variance 9. Estimator B has bias 1 and variance 4. Which has the smaller MSE?

- A. B, with MSE 5 against 9
- B. A, because it is unbiased
- C. B, with MSE 4 against 9
- D. They are equal

**Answer: A**

**Why A is correct.** MSE(A) = 9 and MSE(B) = 4 + 1² = 5.

**Why the others are wrong.**
- **B. A, because it is unbiased:** MSE also counts the variance; B's MSE is 4 + 1 = 5 < 9.
- **C. B, with MSE 4 against 9:** B's MSE includes its squared bias: 4 + 1 = 5.
- **D. They are equal:** The MSEs are 9 and 5.

### E023 · L1 · Standard error · Theory §4.3

What is the standard error of an estimator?

- A. the standard deviation of the data in the sample
- B. the mean squared error of the estimator
- C. the sd of the estimator over repeated samples
- D. the average error of the estimator in repeated use

**Answer: C**

**Why C is correct.** SE(θ̂) = √Var(θ̂).

**Why the others are wrong.**
- **A. the standard deviation of the data in the sample:** That is σ or s, describing individual observations.
- **B. the mean squared error of the estimator:** That combines bias and variance, and has squared units.
- **D. the average error of the estimator in repeated use:** The bias is the average error, not the spread.

### E024 · L2 · SE of the mean · Theory §4.3

σ = 6 and n = 9. What is the standard error of X̄?

- A. 6
- B. 2
- C. 4
- D. 0.67

**Answer: B**

**Why B is correct.** SE = σ/√n = 6/3 = 2.

**Why the others are wrong.**
- **A. 6:** That is the standard deviation of one observation.
- **C. 4:** That is the variance 36/9, not its square root.
- **D. 0.67:** That divides σ by n instead of √n.

### E025 · L1 · Estimated SE · Theory §4.3

Why is the estimated standard error of X̄ written s/√n rather than σ/√n?

- A. Because σ/√n is a biased standard error.
- B. Because σ is unknown, so s replaces it.
- C. Because s is always larger than σ.
- D. Because s/√n is the exact standard error.

**Answer: B**

**Why B is correct.** The standard error formula contains the unknown σ, so the plug-in estimate s is used.

**Why the others are wrong.**
- **A. Because σ/√n is a biased standard error.:** σ/√n is the exact standard error when σ is known.
- **C. Because s is always larger than σ.:** s is an estimate that can be above or below σ.
- **D. Because s/√n is the exact standard error.:** It is an estimate, itself subject to error.

### E026 · L2 · Bias–variance trade-off · Theory §4.3

What is the bias–variance trade-off?

- A. Bias and variance always move together.
- B. Reducing the bias always increases the MSE.
- C. Allowing some bias can reduce the variance enough to lower the MSE.
- D. Unbiased estimators have the smallest possible variance.

**Answer: C**

**Why C is correct.** MSE = Var + Bias², so a small bias can be worth a large drop in variance.

**Why the others are wrong.**
- **A. Bias and variance always move together.:** They can move in opposite directions.
- **B. Reducing the bias always increases the MSE.:** Reducing bias can lower MSE when variance does not rise much.
- **D. Unbiased estimators have the smallest possible variance.:** Biased estimators can have smaller variance and smaller MSE.

### E027 · L2 · Scaling variance · Theory §4.3

An unbiased estimator has variance 10. What is the variance of half the estimator?

- A. 2.5
- B. 10
- C. 5
- D. 0.5

**Answer: A**

**Why A is correct.** Var(0.5T) = 0.25 × 10 = 2.5.

**Why the others are wrong.**
- **B. 10:** Scaling changes the variance.
- **C. 5:** Variance scales with the square of the factor.
- **D. 0.5:** That is the factor itself.

### E028 · L2 · A shifted estimator's MSE · Theory §4.3

X̄ has variance 1. What is the MSE of the estimator X̄ + 2 of μ?

- A. 4
- B. 1
- C. 5
- D. 3

**Answer: C**

**Why C is correct.** MSE = Var + bias² = 1 + 4 = 5.

**Why the others are wrong.**
- **A. 4:** That is the squared bias alone.
- **B. 1:** That ignores the bias of 2.
- **D. 3:** That adds the bias without squaring it.

### E029 · L2 · A biased estimator's MSE · Theory §4.3

An estimator has bias −1 and variance 3. What is its MSE?

- A. −1
- B. 3
- C. 4
- D. 2

**Answer: C**

**Why C is correct.** MSE = 3 + (−1)² = 4.

**Why the others are wrong.**
- **A. −1:** An MSE cannot be negative.
- **B. 3:** That is the variance alone.
- **D. 2:** That subtracts the squared bias from the variance.

### E030 · L2 · Optimal divisor · Theory §4.3

For normal data, which divisor c in SS/c gives the smallest MSE for estimating σ²?

- A. n + 2
- B. n
- C. n − 1
- D. n + 1

**Answer: D**

**Why D is correct.** MSE(SS/c) is minimised at c = n + 1, giving 2σ⁴/(n + 1).

**Why the others are wrong.**
- **A. n + 2:** The MSE rises again beyond n + 1.
- **B. n:** That is the maximum likelihood divisor; its MSE is higher than that of n + 1.
- **C. n − 1:** That makes the estimator unbiased but not MSE-optimal.

### E031 · L1 · Units of MSE · Theory §4.3

If θ is measured in metres, in what units is the MSE of an estimator of θ?

- A. metres
- B. metres per sample
- C. square metres
- D. no units

**Answer: C**

**Why C is correct.** MSE is an average of squared errors, so it has squared units.

**Why the others are wrong.**
- **A. metres:** That is the unit of the root mean squared error.
- **B. metres per sample:** Dividing by the sample count does not change the units.
- **D. no units:** A squared error carries squared units.

### E032 · L2 · RMSE units · Theory §4.3

Why is the root mean squared error often reported instead of the MSE?

- A. It is always an integer.
- B. It removes the variance.
- C. It has the same units as the parameter.
- D. It is always smaller than the bias.

**Answer: C**

**Why C is correct.** RMSE = √MSE is on the scale of θ, so it is easier to interpret.

**Why the others are wrong.**
- **A. It is always an integer.:** There is no such property.
- **B. It removes the variance.:** RMSE contains the variance as well as the bias.
- **D. It is always smaller than the bias.:** RMSE includes both bias and spread, so it is at least |bias|.

### E033 · L2 · MSE ordering · Theory §4.3

Two estimators have MSE 4 and 6. What can be concluded?

- A. Both estimators have the same variance.
- B. The first has smaller squared error on average.
- C. The first is unbiased and the second is not.
- D. The second is unbiased and the first is not.

**Answer: B**

**Why B is correct.** A smaller MSE means a smaller average squared error from the truth.

**Why the others are wrong.**
- **A. Both estimators have the same variance.:** Different MSEs do not say anything about equality of variances.
- **C. The first is unbiased and the second is not.:** MSE alone does not reveal whether bias is zero.
- **D. The second is unbiased and the first is not.:** A larger MSE does not imply unbiasedness.

### E034 · L1 · Consistency · Theory §4.4

An estimator θ̂ₙ is consistent if what holds?

- A. θ̂ₙ is exactly equal to θ for large n
- B. θ̂ₙ converges in probability to θ as n → ∞
- C. Var(θ̂ₙ) stays constant as n grows
- D. E[θ̂ₙ] = θ for every sample size n

**Answer: B**

**Why B is correct.** For any ε > 0, P(|θ̂ₙ − θ| > ε) → 0.

**Why the others are wrong.**
- **A. θ̂ₙ is exactly equal to θ for large n:** It gets close in probability but need not equal θ.
- **C. Var(θ̂ₙ) stays constant as n grows:** A consistent estimator's spread typically shrinks.
- **D. E[θ̂ₙ] = θ for every sample size n:** That is unbiasedness.

### E035 · L1 · X̄ consistent · Theory §4.4

Is the sample mean a consistent estimator of μ?

- A. No, because it is random.
- B. Yes, by the law of large numbers.
- C. Only if the data are normal.
- D. Only if n is small.

**Answer: B**

**Why B is correct.** X̄ →ᵖ μ, as shown by Chebyshev since Var(X̄) = σ²/n → 0.

**Why the others are wrong.**
- **A. No, because it is random.:** Randomness does not prevent convergence in probability.
- **C. Only if the data are normal.:** The weak LLN needs only a finite mean (or variance).
- **D. Only if n is small.:** Consistency is a property as n grows.

### E036 · L2 · A sufficient condition · Theory §4.4

Which condition guarantees that an estimator is consistent?

- A. its MSE tends to 0
- B. its bias is zero
- C. it uses all the data
- D. its variance is positive

**Answer: A**

**Why A is correct.** P(|θ̂ − θ| > ε) ≤ MSE/ε², so MSE → 0 forces consistency.

**Why the others are wrong.**
- **B. its bias is zero:** An unbiased estimator like X₁ is not consistent.
- **C. it uses all the data:** Using all the data is not sufficient by itself.
- **D. its variance is positive:** Positive variance says nothing about convergence.

### E037 · L2 · Unbiased but not consistent · Theory §4.4

Why is T = X₁ (just the first observation) not a consistent estimator of μ?

- A. Because X₁ is not a random variable.
- B. Because it is a biased estimator.
- C. Because it uses only one observation.
- D. Its variance σ² does not shrink as n grows.

**Answer: D**

**Why D is correct.** The error of X₁ has the same distribution for every n, so P(|X₁ − μ| > ε) does not tend to 0.

**Why the others are wrong.**
- **A. Because X₁ is not a random variable.:** X₁ is random.
- **B. Because it is a biased estimator.:** T is unbiased.
- **C. Because it uses only one observation.:** Using one observation is allowed; the problem is that it ignores the rest.

### E038 · L2 · Bias and variance to zero · Theory §4.4

If Bias(θ̂ₙ) → 0 and Var(θ̂ₙ) → 0, what follows?

- A. θ̂ₙ equals θ
- B. θ̂ₙ is consistent
- C. θ̂ₙ has the smallest possible variance
- D. θ̂ₙ is unbiased for every n

**Answer: B**

**Why B is correct.** MSE = Var + Bias² → 0, which gives convergence in probability.

**Why the others are wrong.**
- **A. θ̂ₙ equals θ:** It converges to θ but need not equal it.
- **C. θ̂ₙ has the smallest possible variance:** That is efficiency, a different property.
- **D. θ̂ₙ is unbiased for every n:** The bias vanishes only in the limit.

### E039 · L1 · Sample variance consistent · Theory §4.4

Is the sample variance s² consistent for σ²?

- A. No, because it is unbiased only for normal data.
- B. No, because it uses a divisor n − 1.
- C. Only for n above 100.
- D. Yes, it converges in probability to σ².

**Answer: D**

**Why D is correct.** By the LLN applied to ΣXᵢ² and X̄, s² →ᵖ σ².

**Why the others are wrong.**
- **A. No, because it is unbiased only for normal data.:** s² is unbiased for σ² in general.
- **B. No, because it uses a divisor n − 1.:** Dividing by n − 1 is irrelevant for the limit.
- **C. Only for n above 100.:** Consistency is about n → ∞, not a specific threshold.

### E040 · L1 · Proportion consistent · Theory §4.4

As n grows, what does the sample proportion p̂ do?

- A. It diverges as n grows.
- B. It converges to 1/2 in all cases.
- C. It becomes exactly equal to p.
- D. It converges in probability to p.

**Answer: D**

**Why D is correct.** p̂ is a sample mean of indicators, so the LLN applies.

**Why the others are wrong.**
- **A. It diverges as n grows.:** Var(p̂) = p(1 − p)/n → 0.
- **B. It converges to 1/2 in all cases.:** It converges to the true p, whatever it is.
- **C. It becomes exactly equal to p.:** It gets close in probability but not exactly equal.

### E041 · L2 · Biased but consistent · Theory §4.4

SS/n is biased for σ². Is it consistent?

- A. Yes, but only when the data are normal.
- B. No, because it divides by n and not n − 1.
- C. Yes: its bias −σ²/n and its variance both tend to 0.
- D. No, because it is a biased estimator.

**Answer: C**

**Why C is correct.** The bias vanishes like 1/n and the variance like 1/n.

**Why the others are wrong.**
- **A. Yes, but only when the data are normal.:** Consistency holds without normality (given finite fourth moments).
- **B. No, because it divides by n and not n − 1.:** The divisor n vs n − 1 does not affect consistency.
- **D. No, because it is a biased estimator.:** A biased estimator can be consistent.

### E042 · L2 · Chebyshev link · Theory §4.4

How is the MSE linked to P(|θ̂ − θ| > ε)?

- A. P(|θ̂ − θ| > ε) ≤ √MSE/ε
- B. P(|θ̂ − θ| > ε) ≥ MSE/ε²
- C. P(|θ̂ − θ| > ε) ≤ MSE/ε²
- D. P(|θ̂ − θ| > ε) = MSE

**Answer: C**

**Why C is correct.** Markov's inequality applied to (θ̂ − θ)² gives this bound.

**Why the others are wrong.**
- **A. P(|θ̂ − θ| > ε) ≤ √MSE/ε:** That is not the Markov-based bound; the correct one uses MSE/ε².
- **B. P(|θ̂ − θ| > ε) ≥ MSE/ε²:** The inequality goes the other way: MSE gives an upper bound.
- **D. P(|θ̂ − θ| > ε) = MSE:** There is no such equality.

### E043 · L1 · Why consistency · Theory §4.4

Why is consistency a desirable property of an estimator?

- A. Because it minimises the variance for every sample size n.
- B. Because it guarantees zero bias for every sample size n.
- C. Because more data bring the estimate close to the truth.
- D. Because the estimator is exact for any sample size.

**Answer: C**

**Why C is correct.** Consistency means the estimate stops being misleading as the sample grows.

**Why the others are wrong.**
- **A. Because it minimises the variance for every sample size n.:** That would be efficiency, not consistency.
- **B. Because it guarantees zero bias for every sample size n.:** Consistent estimators can be biased in finite samples.
- **D. Because the estimator is exact for any sample size.:** Consistency is a limiting property.

### E044 · L2 · Weak LLN · Theory §4.4

Which result states that X̄ₙ →ᵖ μ?

- A. the central limit theorem
- B. the weak law of large numbers
- C. the Cramér–Rao bound
- D. Jensen's inequality

**Answer: B**

**Why B is correct.** The weak LLN says the sample mean converges in probability to the population mean.

**Why the others are wrong.**
- **A. the central limit theorem:** The CLT describes the shape of the fluctuations of X̄.
- **C. the Cramér–Rao bound:** That is a bound on the variance of unbiased estimators.
- **D. Jensen's inequality:** Jensen compares E[g(X)] with g(E[X]).

### E045 · L2 · Unbiased versus consistent · Theory §4.4

Which statement about unbiasedness and consistency is correct?

- A. Consistent implies unbiased.
- B. They are the same property.
- C. Neither implies the other.
- D. Unbiased implies consistent.

**Answer: C**

**Why C is correct.** X₁ is unbiased but inconsistent, while SS/n is biased but consistent.

**Why the others are wrong.**
- **A. Consistent implies unbiased.:** SS/n is consistent but biased.
- **B. They are the same property.:** One is about the average, the other about the limit.
- **D. Unbiased implies consistent.:** X₁ is unbiased but not consistent.

### E046 · L1 · Relative efficiency · Theory §4.5

How is the efficiency of unbiased estimator θ̂₁ relative to unbiased θ̂₂ defined?

- A. Var(θ̂₁) − Var(θ̂₂)
- B. Var(θ̂₁)/Var(θ̂₂)
- C. Var(θ̂₂)/Var(θ̂₁)
- D. MSE(θ̂₁) × MSE(θ̂₂)

**Answer: C**

**Why C is correct.** A value below 1 means θ̂₁ is noisier than θ̂₂, so it needs more data for the same precision.

**Why the others are wrong.**
- **A. Var(θ̂₁) − Var(θ̂₂):** Efficiency is a ratio, not a difference.
- **B. Var(θ̂₁)/Var(θ̂₂):** That is the reciprocal: it would say how much more variable θ̂₁ is.
- **D. MSE(θ̂₁) × MSE(θ̂₂):** A product has no interpretation as efficiency.

### E047 · L1 · Median efficiency · Theory §4.5

For normal data, what is the efficiency of the median relative to the mean?

- A. about 1.57
- B. about 0.25
- C. exactly 1
- D. about 0.64

**Answer: D**

**Why D is correct.** Var(median) ≈ (π/2)σ²/n versus σ²/n for the mean, an efficiency of 2/π.

**Why the others are wrong.**
- **A. about 1.57:** That is π/2, the ratio in the other direction.
- **B. about 0.25:** The efficiency is 2/π ≈ 0.64.
- **C. exactly 1:** The mean is more efficient for normal data.

### E048 · L1 · Efficient means · Theory §4.5

Among unbiased estimators, which is called the most efficient?

- A. the one that uses the most data
- B. the one with the smallest variance
- C. the one that is computed fastest
- D. the one with the largest bias

**Answer: B**

**Why B is correct.** Efficiency compares variances of unbiased estimators.

**Why the others are wrong.**
- **A. the one that uses the most data:** Using more data is not the definition; variance is.
- **C. the one that is computed fastest:** Computation time has nothing to do with statistical efficiency.
- **D. the one with the largest bias:** Unbiased estimators have zero bias.

### E049 · L2 · Inverse-variance weight · Theory §4.5

Two independent unbiased estimators have variances 1 and 4. What weight on the first minimises the variance of the combination?

- A. 0.2
- B. 0.8
- C. 0.5
- D. 1.0

**Answer: B**

**Why B is correct.** w* = v₂/(v₁ + v₂) = 4/5 = 0.8.

**Why the others are wrong.**
- **A. 0.2:** That is the weight on the second (less precise) estimator.
- **C. 0.5:** Equal weights are optimal only when the variances are equal.
- **D. 1.0:** Using only the first would waste the information in the second.

### E050 · L2 · Combined variance · Theory §4.5

Two independent unbiased estimators have variances 1 and 4. What is the minimum variance of their weighted combination?

- A. 5.0
- B. 1.25
- C. 1.0
- D. 0.8

**Answer: D**

**Why D is correct.** Var_min = v₁v₂/(v₁ + v₂) = 4/5 = 0.8, below both variances.

**Why the others are wrong.**
- **A. 5.0:** That adds the variances, which would apply to a sum, not a combination.
- **B. 1.25:** That is the variance of the equal-weight average, (1 + 4)/4, not the optimum.
- **C. 1.0:** That is the smaller variance alone; the combination is better still.

### E051 · L2 · Same variance · Theory §4.5

Two independent unbiased estimators each have variance v. What is the variance of their average?

- A. 2v
- B. v/4
- C. v
- D. v/2

**Answer: D**

**Why D is correct.** Var((θ̂₁ + θ̂₂)/2) = (v + v)/4 = v/2.

**Why the others are wrong.**
- **A. 2v:** That would be the variance of their sum.
- **B. v/4:** That would require four estimators.
- **C. v:** Averaging two independent estimates reduces the variance.

### E052 · L2 · Pooling means · Theory §4.5

Sample 1 has n₁ = 10 and mean 12; sample 2 has n₂ = 30 and mean 8 (same population mean). What is the minimum-variance combination?

- A. 9
- B. 10
- C. 8
- D. 12

**Answer: A**

**Why A is correct.** Weights are proportional to the sample sizes: (10 × 12 + 30 × 8)/40 = 360/40 = 9.

**Why the others are wrong.**
- **B. 10:** That is the unweighted average of 12 and 8.
- **C. 8:** That is the mean of the larger sample only.
- **D. 12:** That is the mean of the smaller sample only.

### E053 · L2 · Efficiency interpretation · Theory §4.5

An estimator has efficiency 0.5 relative to a benchmark. What does that mean?

- A. It needs about twice as much data as the benchmark.
- B. It is biased by 50% relative to the benchmark.
- C. It is half as likely to be an unbiased estimator.
- D. It needs only half as much data as the benchmark.

**Answer: A**

**Why A is correct.** Variance falls like 1/n, so halving the efficiency doubles the required n.

**Why the others are wrong.**
- **B. It is biased by 50% relative to the benchmark.:** Efficiency compares variances, not biases.
- **C. It is half as likely to be an unbiased estimator.:** Efficiency says nothing about the probability of unbiasedness.
- **D. It needs only half as much data as the benchmark.:** Lower efficiency means more data is needed.

### E054 · L2 · Method of moments for the uniform · Theory §4.5

For Uniform(0, θ), how does 2X̄ compare with the unbiased max-based estimator?

- A. It is biased and more efficient.
- B. It is identical.
- C. It is unbiased but far less efficient.
- D. It is more efficient for large n.

**Answer: C**

**Why C is correct.** Var(2X̄) = θ²/(3n) versus θ²/(n(n + 2)) for the max-based estimator.

**Why the others are wrong.**
- **A. It is biased and more efficient.:** 2X̄ is unbiased, and its variance θ²/(3n) is larger.
- **B. It is identical.:** The two have different variances.
- **D. It is more efficient for large n.:** Its variance falls like 1/n, while the max-based one falls like 1/n²; the gap grows with n.

### E055 · L1 · Precisions add · Theory §4.5

When two independent unbiased estimators are combined optimally, how does the precision (1/variance) of the combination relate to theirs?

- A. It equals the average of the precisions.
- B. It equals the product of the precisions.
- C. It equals the larger precision.
- D. It equals the sum of the two precisions.

**Answer: D**

**Why D is correct.** 1/Var_min = 1/v₁ + 1/v₂.

**Why the others are wrong.**
- **A. It equals the average of the precisions.:** Precisions add, not average.
- **B. It equals the product of the precisions.:** Precisions add.
- **C. It equals the larger precision.:** Combining adds information; it is larger than either alone.

### E056 · L1 · Weight the better estimator · Theory §4.5

When combining two independent unbiased estimates of different precision, how should the weights be chosen?

- A. Weights do not matter if both are unbiased.
- B. Equal weights are always best.
- C. The less precise estimate should get the larger weight.
- D. The more precise estimate should get the larger weight.

**Answer: D**

**Why D is correct.** Weights proportional to 1/variance minimise the combined variance.

**Why the others are wrong.**
- **A. Weights do not matter if both are unbiased.:** Both are unbiased for any weights summing to 1, but their variances differ.
- **B. Equal weights are always best.:** Equal weights are optimal only for equal variances.
- **C. The less precise estimate should get the larger weight.:** That increases the variance of the combination.

### E057 · L2 · A single combination · Theory §4.5

Why is a pooled variance estimator weighted by degrees of freedom?

- A. Because small samples are the only unbiased ones.
- B. Because larger samples have larger variance estimates.
- C. Because each variance's precision is proportional to its df.
- D. Because degrees of freedom simply equal the sample size n.

**Answer: C**

**Why C is correct.** Var(sᵢ²) = 2σ⁴/(nᵢ − 1), so inverse-variance weights are proportional to nᵢ − 1.

**Why the others are wrong.**
- **A. Because small samples are the only unbiased ones.:** Both are unbiased; the issue is precision.
- **B. Because larger samples have larger variance estimates.:** Larger samples give more precise variance estimates.
- **D. Because degrees of freedom simply equal the sample size n.:** They equal the sample size minus one, but that is not the reason for weighting.

### E058 · L2 · Variance of s² · Theory §4.6

For a normal sample, what is Var(s²)?

- A. 2σ⁴/(n − 1)
- B. σ²/n
- C. 2σ²/(n − 1)
- D. σ⁴/(n − 1)

**Answer: A**

**Why A is correct.** (n − 1)s²/σ² ~ χ²_{n−1} has variance 2(n − 1), so Var(s²) = 2σ⁴/(n − 1).

**Why the others are wrong.**
- **B. σ²/n:** That is the variance of the mean.
- **C. 2σ²/(n − 1):** The variance of s² involves σ⁴, not σ².
- **D. σ⁴/(n − 1):** The factor 2 comes from the chi-square variance.

### E059 · L2 · Unbiased uniform estimator · Theory §4.6

For Uniform(0, θ), which estimator based on the maximum M is unbiased?

- A. M/n
- B. (n + 1)M/n
- C. nM/(n + 1)
- D. M

**Answer: B**

**Why B is correct.** E[M] = nθ/(n + 1), so (n + 1)M/n has expectation θ.

**Why the others are wrong.**
- **A. M/n:** That has no relation to unbiasedness.
- **C. nM/(n + 1):** That shrinks M further and is biased low.
- **D. M:** M is biased low by θ/(n + 1).

### E060 · L2 · Shrunk proportion · Theory §4.6

The estimator (X + 1)/(n + 2) of a proportion is pulled toward which value?

- A. 1
- B. 0
- C. p
- D. 1/2

**Answer: D**

**Why D is correct.** If X = 0 the estimate is 1/(n + 2) > 0, and if X = n it is (n + 1)/(n + 2) < 1: both are pulled toward ½.

**Why the others are wrong.**
- **A. 1:** It shrinks toward the middle, not toward 1.
- **B. 0:** Adding 1 to both numerator and a 2 to the denominator pulls toward ½.
- **C. p:** It cannot shrink toward the unknown p.

### E061 · L2 · Poisson mean · Theory §4.6

X₁, …, X₃₀ are iid Poisson(4) and λ̂ = X̄. What is Var(λ̂)?

- A. 0.365
- B. 4
- C. 0.5
- D. 0.133

**Answer: D**

**Why D is correct.** Var(X̄) = λ/n = 4/30 = 0.133.

**Why the others are wrong.**
- **A. 0.365:** That is the standard error, not the variance.
- **B. 4:** That is the variance of one observation.
- **C. 0.5:** That is not λ/n.

### E062 · L2 · 1/X̄ for the exponential rate · Theory §4.6

X₁, …, Xₙ are iid exponential with rate λ. How is 1/X̄ as an estimator of λ?

- A. biased downward
- B. biased upward
- C. unbiased
- D. not consistent

**Answer: B**

**Why B is correct.** E[1/X̄] = nλ/(n − 1) exceeds λ.

**Why the others are wrong.**
- **A. biased downward:** 1/x is convex, so Jensen gives a positive bias.
- **C. unbiased:** E[1/X̄] = nλ/(n − 1) > λ.
- **D. not consistent:** It is consistent; the bias vanishes as n grows.

### E063 · L2 · Unbiased exponential rate · Theory §4.6

Which estimator is unbiased for the exponential rate λ?

- A. (n − 1)/ΣXᵢ
- B. 1/ΣXᵢ
- C. ΣXᵢ/n
- D. n/ΣXᵢ

**Answer: A**

**Why A is correct.** E[1/ΣXᵢ] = λ/(n − 1), so (n − 1)/ΣXᵢ has expectation λ.

**Why the others are wrong.**
- **B. 1/ΣXᵢ:** That is far too small; it is off by a factor n − 1.
- **C. ΣXᵢ/n:** That estimates the mean 1/λ, not the rate λ.
- **D. n/ΣXᵢ:** That is 1/X̄, which is biased upward.

### E064 · L2 · Best divisor · Theory §4.6

For normal data and n = 10, which of SS/9, SS/10, SS/11 has the smallest MSE?

- A. They have equal MSE.
- B. SS/10
- C. SS/11
- D. SS/9

**Answer: C**

**Why C is correct.** MSE/σ⁴ = 2/9 = 0.222, 0.190 and 2/11 = 0.182 respectively.

**Why the others are wrong.**
- **A. They have equal MSE.:** The MSEs are 0.222σ⁴, 0.190σ⁴ and 0.182σ⁴.
- **B. SS/10:** Its MSE lies between the other two.
- **D. SS/9:** That is the unbiased version but its MSE is largest of the three.

### E065 · L2 · Sign of the bias of SS/(n + 1) · Theory §4.6

SS/(n + 1) has a bias of −2σ²/(n + 1) for normal data. What does the negative sign mean?

- A. It underestimates σ² on average.
- B. It is inconsistent.
- C. It overestimates σ² on average.
- D. It has a negative variance.

**Answer: A**

**Why A is correct.** E[SS/(n + 1)] = (n − 1)σ²/(n + 1) < σ².

**Why the others are wrong.**
- **B. It is inconsistent.:** The bias tends to 0, so it is consistent.
- **C. It overestimates σ² on average.:** A negative bias means the expectation is below σ².
- **D. It has a negative variance.:** The sign refers to the bias, not the variance.

### E066 · L2 · Known mean · Theory §4.6

Why is (1/n)Σ(Xᵢ − μ)² unbiased for σ² when μ is known?

- A. Because it divides by n − 1 instead of by n as usual.
- B. Because X̄ is an unbiased estimator of the mean μ.
- C. Because σ² is known in advance for this problem case.
- D. Because deviations are from the true mean, so no df is lost.

**Answer: D**

**Why D is correct.** E[(Xᵢ − μ)²] = σ² exactly, so the average of n of them is unbiased.

**Why the others are wrong.**
- **A. Because it divides by n − 1 instead of by n as usual.:** It divides by n, which is correct when μ is known.
- **B. Because X̄ is an unbiased estimator of the mean μ.:** X̄ does not appear in the formula.
- **C. Because σ² is known in advance for this problem case.:** σ² is the unknown target here.

### E067 · L1 · Plug-in principle · Theory §4.7

To estimate g(θ), what does the plug-in principle suggest?

- A. use E[g(θ)]
- B. use g(θ̂)
- C. use θ̂ instead of g(θ)
- D. use g(θ̂) only if g is linear

**Answer: B**

**Why B is correct.** Substituting the estimate gives a consistent estimator of g(θ) for continuous g.

**Why the others are wrong.**
- **A. use E[g(θ)]:** θ is a fixed constant; the plug-in replaces it by an estimate.
- **C. use θ̂ instead of g(θ):** That estimates θ, not g(θ).
- **D. use g(θ̂) only if g is linear:** Plug-in is used for any g, though unbiasedness holds only for linear g.

### E068 · L2 · Convex functions · Theory §4.7

g is convex. What is the bias of g(θ̂) for g(θ) when θ̂ is unbiased?

- A. positive (unless degenerate)
- B. equal to the variance of θ̂
- C. zero for every function g
- D. negative (an underestimate)

**Answer: A**

**Why A is correct.** E[g(θ̂)] ≥ g(θ), so the plug-in is biased upward.

**Why the others are wrong.**
- **B. equal to the variance of θ̂:** The bias depends on the curvature of g, not simply the variance.
- **C. zero for every function g:** Unbiasedness is lost for non-linear g.
- **D. negative (an underestimate):** Jensen's inequality gives E[g(θ̂)] ≥ g(E θ̂) for convex g.

### E069 · L2 · Bias of X̄² · Theory §4.7

What is E[X̄²] in terms of μ, σ² and n?

- A. μ² + σ²/n
- B. μ² + σ²
- C. μ²
- D. μ² − σ²/n

**Answer: A**

**Why A is correct.** E[X̄²] = Var(X̄) + (E X̄)² = σ²/n + μ².

**Why the others are wrong.**
- **B. μ² + σ²:** The variance of X̄ is σ²/n, not σ².
- **C. μ²:** That would require Var(X̄) = 0.
- **D. μ² − σ²/n:** The variance term adds, not subtracts.

### E070 · L2 · Unbiased estimate of μ² · Theory §4.7

Which estimator is unbiased for μ²?

- A. X̄²
- B. X̄² + s²/n
- C. X̄² − s²/n
- D. (X̄ − s)²

**Answer: C**

**Why C is correct.** E[X̄² − s²/n] = μ² + σ²/n − σ²/n = μ².

**Why the others are wrong.**
- **A. X̄²:** X̄² has bias σ²/n.
- **B. X̄² + s²/n:** That doubles the bias instead of cancelling it.
- **D. (X̄ − s)²:** That has no relation to unbiasedness.

### E071 · L2 · Sharpe ratio bias · Theory §4.7

For a short normal sample, how does the estimated Sharpe ratio X̄/s compare with the true value on average?

- A. It is unbiased.
- B. It is biased upward.
- C. It is biased downward.
- D. It is always negative.

**Answer: B**

**Why B is correct.** E[X̄/s] = μE[1/s] > μ/σ, by Jensen's inequality.

**Why the others are wrong.**
- **A. It is unbiased.:** E[1/s] exceeds 1/σ, so the estimate overshoots.
- **C. It is biased downward.:** Jensen applied to 1/s gives an upward bias.
- **D. It is always negative.:** It has the sign of μ in expectation.

### E072 · L2 · Correlation bias · Theory §4.7

For small n and a strong positive true correlation, the sample correlation r is on average what?

- A. slightly above the true correlation
- B. exactly equal to the true correlation
- C. always equal to 1
- D. slightly below the true correlation

**Answer: D**

**Why D is correct.** E[r] ≈ ρ[1 − (1 − ρ²)/(2n)] < ρ for ρ > 0.

**Why the others are wrong.**
- **A. slightly above the true correlation:** r is bounded by 1 and skewed, so it underestimates on average.
- **B. exactly equal to the true correlation:** r is slightly biased for finite n.
- **C. always equal to 1:** It equals 1 only for perfect linear data.

### E073 · L2 · Concave transformation · Theory §4.7

g is concave and θ̂ is unbiased for θ. What does Jensen's inequality say about E[g(θ̂)]?

- A. E[g(θ̂)] ≤ g(θ)
- B. E[g(θ̂)] = g(θ)
- C. E[g(θ̂)] ≥ g(θ)
- D. E[g(θ̂)] = 0

**Answer: A**

**Why A is correct.** Concavity reverses the inequality: the plug-in under-estimates.

**Why the others are wrong.**
- **B. E[g(θ̂)] = g(θ):** Equality holds only for linear g.
- **C. E[g(θ̂)] ≥ g(θ):** That is for convex g.
- **D. E[g(θ̂)] = 0:** There is no basis for that.

### E074 · L2 · Delta method preview · Theory §4.7

For smooth g, what is the approximate variance of g(θ̂)?

- A. g(θ) Var(θ̂)
- B. Var(θ̂)/g′(θ)
- C. g′(θ) Var(θ̂)
- D. g′(θ)² Var(θ̂)

**Answer: D**

**Why D is correct.** A first-order expansion g(θ̂) ≈ g(θ) + g′(θ)(θ̂ − θ) gives this variance.

**Why the others are wrong.**
- **A. g(θ) Var(θ̂):** The slope, not the value, scales the variance.
- **B. Var(θ̂)/g′(θ):** Dividing by the slope has no basis.
- **C. g′(θ) Var(θ̂):** The derivative must be squared in a variance.

### E075 · L1 · Unbiased fix · Theory §4.7

In the Poisson model, which estimator is exactly unbiased for e^(−λ)?

- A. (1 − 1/n)^(ΣXᵢ)
- B. e^(−X̄)
- C. 1 − X̄
- D. 1/X̄

**Answer: A**

**Why A is correct.** E[(1 − 1/n)^T] = exp(nλ((1 − 1/n) − 1)) = e^(−λ) for T ~ Poisson(nλ).

**Why the others are wrong.**
- **B. e^(−X̄):** That is biased upward (e^(−x) is convex).
- **C. 1 − X̄:** That can be negative and is not unbiased for e^(−λ).
- **D. 1/X̄:** That has no connection to e^(−λ).

### E076 · L2 · Square root of variance · Theory §4.7

s² is unbiased for σ². What does Jensen's inequality imply about s as an estimator of σ?

- A. E[s] is undefined for small samples
- B. E[s] ≥ σ, since the root inflates deviations
- C. E[s] = σ exactly for every n
- D. E[s] ≤ σ, since the square root is concave.

**Answer: D**

**Why D is correct.** E[√(s²)] < √E[s²] = σ.

**Why the others are wrong.**
- **A. E[s] is undefined for small samples:** E[s] exists and is below σ.
- **B. E[s] ≥ σ, since the root inflates deviations:** The concave square root gives an expectation below the root of the expectation.
- **C. E[s] = σ exactly for every n:** s is biased for σ.

### E077 · L1 · Shrinkage · Theory §4.8

What does shrinkage do to an estimator?

- A. It makes the estimator permanently inconsistent in all cases.
- B. It removes all of the bias in the estimator.
- C. It increases the variance of the estimator.
- D. It pulls the estimate toward a target: more bias, less variance.

**Answer: D**

**Why D is correct.** Shrinkage trades a little bias for a larger reduction in variance.

**Why the others are wrong.**
- **A. It makes the estimator permanently inconsistent in all cases.:** Properly designed shrinkage keeps consistency.
- **B. It removes all of the bias in the estimator.:** Shrinkage typically adds bias.
- **C. It increases the variance of the estimator.:** The point of shrinkage is to reduce the variance.

### E078 · L2 · Shrinkage factor · Theory §4.8

An unbiased estimator has variance 10. What is the variance of 0.5 times it?

- A. 20
- B. 5
- C. 2.5
- D. 10

**Answer: C**

**Why C is correct.** 0.5² × 10 = 2.5.

**Why the others are wrong.**
- **A. 20:** Shrinking cannot increase the variance.
- **B. 5:** Variance scales with the square of the factor.
- **D. 10:** Scaling changes the variance.

### E079 · L2 · Optimal shrinkage factor · Theory §4.8

For an unbiased X̄ with variance v and true mean μ, the MSE-optimal multiple cX̄ has which property?

- A. c is less than 1
- B. c equals 1 for every μ
- C. c is negative
- D. c is greater than 1

**Answer: A**

**Why A is correct.** c* = μ²/(μ² + v) < 1 whenever v > 0.

**Why the others are wrong.**
- **B. c equals 1 for every μ:** c = 1 is optimal only when v = 0.
- **C. c is negative:** c* = μ²/(μ² + v) is between 0 and 1.
- **D. c is greater than 1:** Inflating the estimate raises both bias and variance.

### E080 · L2 · James–Stein · Theory §4.8

For how many means, estimated together, does the James–Stein estimator beat the raw estimates in total MSE?

- A. three or more
- B. only an even number
- C. exactly two
- D. one

**Answer: A**

**Why A is correct.** Stein showed X is inadmissible for p ≥ 3.

**Why the others are wrong.**
- **B. only an even number:** Parity does not matter.
- **C. exactly two:** The improvement starts at three parameters.
- **D. one:** For a single mean the raw estimator X cannot be beaten uniformly in this way.

### E081 · L2 · When shrinkage helps most · Theory §4.8

Shrinkage toward a target helps most when what holds?

- A. the truth is near the target and the data are noisy
- B. the true parameter is far from the target value
- C. the sample is extremely large indeed
- D. the data are essentially noise-free

**Answer: A**

**Why A is correct.** The gain from reduced variance is largest when the data are noisy and the added bias is small.

**Why the others are wrong.**
- **B. the true parameter is far from the target value:** Then the bias dominates and shrinkage can hurt.
- **C. the sample is extremely large indeed:** With large n the variance is already small.
- **D. the data are essentially noise-free:** With no noise, there is nothing to reduce.

### E082 · L2 · Sample covariance · Theory §4.8

N assets are observed over T < N periods. What is true of the sample covariance matrix?

- A. It has negative variances.
- B. It is always invertible.
- C. It is singular (not invertible).
- D. It is an exact estimate.

**Answer: C**

**Why C is correct.** A sample covariance matrix has rank at most T − 1.

**Why the others are wrong.**
- **A. It has negative variances.:** Sample variances are non-negative.
- **B. It is always invertible.:** Its rank is at most T − 1 < N.
- **D. It is an exact estimate.:** It is very noisy.

### E083 · L1 · Shrinkage targets · Theory §4.8

Which is a typical target for shrinking a sample covariance matrix?

- A. a matrix of zeros for every entry
- B. the largest observation in the data set
- C. a matrix of randomly generated numbers
- D. a structured matrix, e.g. a one-factor model

**Answer: D**

**Why D is correct.** Structured targets reduce estimation noise while keeping the matrix well conditioned.

**Why the others are wrong.**
- **A. a matrix of zeros for every entry:** That would shrink every variance to zero.
- **B. the largest observation in the data set:** That is not a covariance structure.
- **C. a matrix of randomly generated numbers:** A target must carry sensible structure.

### E084 · L2 · Stein's paradox · Theory §4.8

What is surprising about Stein's paradox?

- A. Joint estimation of unrelated means beats separate estimation.
- B. Shrinkage never works in any practical application.
- C. The sample mean turns out to be a biased estimator of μ.
- D. The sample mean turns out to be an inconsistent estimator.

**Answer: A**

**Why A is correct.** The James–Stein estimator has smaller total MSE for every θ when p ≥ 3.

**Why the others are wrong.**
- **B. Shrinkage never works in any practical application.:** Shrinkage works, which is the surprise.
- **C. The sample mean turns out to be a biased estimator of μ.:** It is unbiased; the surprise is about joint risk.
- **D. The sample mean turns out to be an inconsistent estimator.:** It is consistent.

### E085 · L2 · Contamination · Theory §4.9

In data from a normal distribution contaminated with occasional large outliers, which estimator of the centre is often more efficient?

- A. the sample maximum
- B. the sample variance
- C. the median
- D. the sample mean

**Answer: C**

**Why C is correct.** Outliers raise the variance of the mean far more than that of the median.

**Why the others are wrong.**
- **A. the sample maximum:** The maximum is not a good estimator of the centre.
- **B. the sample variance:** That estimates spread, not the centre.
- **D. the sample mean:** Outliers inflate the mean's variance.

### E086 · L1 · Trimmed mean · Theory §4.9

What does a trimmed mean do?

- A. It discards a fixed fraction of extremes, then averages.
- B. It averages only the most extreme values of the data.
- C. It replaces every value in the sample by the median.
- D. It doubles the extreme values to emphasise them.

**Answer: A**

**Why A is correct.** Trimming removes the tail values that dominate the mean.

**Why the others are wrong.**
- **B. It averages only the most extreme values of the data.:** It discards them.
- **C. It replaces every value in the sample by the median.:** That is a different statistic.
- **D. It doubles the extreme values to emphasise them.:** That would worsen outliers.

### E087 · L2 · Midrange · Theory §4.9

For data from a uniform distribution on (μ − a, μ + a), which is more efficient for μ?

- A. the sample mean
- B. the sample median
- C. They are equally efficient.
- D. the midrange (min + max)/2

**Answer: D**

**Why D is correct.** Bounded data carry their information in the extremes.

**Why the others are wrong.**
- **A. the sample mean:** The midrange's variance falls like 1/n², much faster.
- **B. the sample median:** The midrange is far more efficient for bounded uniform data.
- **C. They are equally efficient.:** Their variances are very different for large n.

### E088 · L1 · Efficiency depends on the population · Theory §4.9

Which statement is correct?

- A. The midrange is the best estimator in every situation.
- B. The best estimator depends on the data's distribution.
- C. The sample mean is the best in every situation.
- D. The median is the best estimator in every situation.

**Answer: B**

**Why B is correct.** Efficiency comparisons are population-specific.

**Why the others are wrong.**
- **A. The midrange is the best estimator in every situation.:** It is best only for bounded uniform-like data.
- **C. The sample mean is the best in every situation.:** It is best for normal data only.
- **D. The median is the best estimator in every situation.:** It is better only for heavy tails.

### E089 · L1 · Mean for normal data · Theory §4.9

For normal data, which estimator of the centre is most efficient?

- A. the sample median
- B. the midrange
- C. the sample mean
- D. the 10% trimmed mean

**Answer: C**

**Why C is correct.** The sample mean attains the smallest variance for normal data.

**Why the others are wrong.**
- **A. the sample median:** The median has efficiency about 0.64.
- **B. the midrange:** The midrange is poor for normal data.
- **D. the 10% trimmed mean:** It has efficiency about 0.94.

### E090 · L2 · Conditioning · Theory §4.10

What does conditioning an unbiased estimator on a sufficient statistic do?

- A. It makes the estimator biased in general.
- B. It makes the estimator inconsistent in the limit.
- C. It increases the variance of the estimator.
- D. It stays unbiased and its variance does not increase.

**Answer: D**

**Why D is correct.** Rao–Blackwell: E[T | S] is unbiased with variance at most Var(T).

**Why the others are wrong.**
- **A. It makes the estimator biased in general.:** E[E[T | S]] = E[T], so the bias is unchanged.
- **B. It makes the estimator inconsistent in the limit.:** Conditioning does not destroy consistency.
- **C. It increases the variance of the estimator.:** By the law of total variance, conditioning cannot increase the variance.

### E091 · L2 · A Rao–Blackwell example · Theory §4.10

T = X₁ is unbiased for μ. What is E[X₁ | X̄] for iid normal data?

- A. X₁
- B. μ
- C. 0
- D. X̄

**Answer: D**

**Why D is correct.** By symmetry E[X₁ | X̄] = X̄, which has variance σ²/n instead of σ².

**Why the others are wrong.**
- **A. X₁:** Conditioning on X̄ averages out the noise in X₁.
- **B. μ:** μ is unknown and cannot be an estimator.
- **C. 0:** The conditional expectation is X̄, not 0.

### E092 · L2 · SE of a mean return · Theory §4.11

Monthly returns have sd 4% and n = 60. What is the standard error of the average monthly return?

- A. 0.07%
- B. 4%
- C. 0.52%
- D. 2%

**Answer: C**

**Why C is correct.** SE = 4%/√60 = 0.516%.

**Why the others are wrong.**
- **A. 0.07%:** That divides by 60 instead of √60.
- **B. 4%:** That is the standard deviation of one month.
- **D. 2%:** That is not given by σ/√n.

### E093 · L2 · Years of data · Theory §4.11

Annual volatility is 15%. About how many years of data pin the annual mean to a standard error of 3%?

- A. 25
- B. 50
- C. 225
- D. 5

**Answer: A**

**Why A is correct.** n = (σ/SE)² = (15/3)² = 25.

**Why the others are wrong.**
- **B. 50:** That gives an SE of about 2.1%.
- **C. 225:** That is σ² and has no basis.
- **D. 5:** That gives an SE of about 6.7%.

### E094 · L1 · Winner's curse · Theory §4.11

Why is the best-looking of many estimated Sharpe ratios biased upward?

- A. Because selecting the maximum picks up the largest noise.
- B. Because volatility is known exactly in advance.
- C. Because Sharpe ratios are always positive numbers.
- D. Because the sample mean is a biased estimator.

**Answer: A**

**Why A is correct.** The maximum of many noisy estimates overstates the true value of the selected asset.

**Why the others are wrong.**
- **B. Because volatility is known exactly in advance.:** Volatility is estimated, and the selection is the cause.
- **C. Because Sharpe ratios are always positive numbers.:** The effect arises from selection, not from sign.
- **D. Because the sample mean is a biased estimator.:** X̄ is unbiased; the selection creates the bias.

### E095 · L2 · EWMA window · Theory §4.11

An exponentially weighted mean with decay λ = 0.94 is as noisy as an equal-weighted mean of about how many observations?

- A. 6
- B. 32
- C. 100
- D. 16

**Answer: B**

**Why B is correct.** n_eff = (1 + λ)/(1 − λ) = 1.94/0.06 = 32.3.

**Why the others are wrong.**
- **A. 6:** That is 1/(1 − λ), a rough guide, not (1 + λ)/(1 − λ).
- **C. 100:** That would require a decay near 0.98.
- **D. 16:** That is half the correct value.

### E096 · L2 · Choosing a window · Theory §4.11

If the true mean drifts over time, how does the choice of estimation window involve a bias–variance trade-off?

- A. Long windows add variance, while short windows add bias.
- B. Long windows add bias from the drift; short windows add variance.
- C. The window length does not affect the variance at all.
- D. The window length does not affect the bias at all.

**Answer: B**

**Why B is correct.** Averaging n observations gives variance σ²/n but a drift bias that grows with n.

**Why the others are wrong.**
- **A. Long windows add variance, while short windows add bias.:** The reverse: long windows are stale, short windows are noisy.
- **C. The window length does not affect the variance at all.:** Variance falls like 1/n with the window length.
- **D. The window length does not affect the bias at all.:** A long window averages old, different means.

### E097 · L2 · Efficiency in numbers · Theory §4.5

Unbiased estimator A has variance 2 and unbiased estimator B has variance 8. What is the efficiency of B relative to A?

- A. 4
- B. 0.25
- C. 6
- D. 0.5

**Answer: B**

**Why B is correct.** Efficiency of B relative to A = Var(A)/Var(B) = 2/8 = 0.25.

**Why the others are wrong.**
- **A. 4:** That is the efficiency of A relative to B.
- **C. 6:** That is the difference of the variances, not their ratio.
- **D. 0.5:** That has no basis in the ratio 2/8.

### E098 · L1 · Quadrupling the data · Theory §4.3

The sample size is raised from 100 to 400. What happens to the standard error of X̄?

- A. It is divided by 4.
- B. It is halved.
- C. It is doubled.
- D. It is unchanged.

**Answer: B**

**Why B is correct.** SE = σ/√n; √400 = 2√100, so the SE halves.

**Why the others are wrong.**
- **A. It is divided by 4.:** SE shrinks like 1/√n, so four times the data halves it.
- **C. It is doubled.:** More data lowers the standard error.
- **D. It is unchanged.:** SE depends on n.

### E099 · L2 · The James–Stein factor · Theory §4.8

The James–Stein estimator multiplies X by 1 − (p − 2)/‖X‖². Typically this factor is what?

- A. exactly 1, so nothing changes
- B. negative for every p
- C. less than 1, so the estimate is shrunk toward 0
- D. greater than 1, so the estimate is inflated

**Answer: C**

**Why C is correct.** The factor is below 1, which shrinks every coordinate toward the origin.

**Why the others are wrong.**
- **A. exactly 1, so nothing changes:** Unless ‖X‖² is infinite, the factor is below 1.
- **B. negative for every p:** It is negative only if ‖X‖² < p − 2, which is rare for moderate θ.
- **D. greater than 1, so the estimate is inflated:** The subtracted term is positive, so the factor is below 1.

### E100 · L2 · A mixed MSE · Theory §4.3

An estimator has variance 1 and bias 0.5. What is its MSE?

- A. 1.25
- B. 1.5
- C. 0.5
- D. 1.0

**Answer: A**

**Why A is correct.** MSE = 1 + 0.5² = 1.25.

**Why the others are wrong.**
- **B. 1.5:** That adds the bias without squaring it.
- **C. 0.5:** That is the bias alone.
- **D. 1.0:** That ignores the bias.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| E001 | C | E002 | D | E003 | D | E004 | D | E005 | A |
| E006 | B | E007 | A | E008 | A | E009 | B | E010 | A |
| E011 | B | E012 | D | E013 | B | E014 | D | E015 | C |
| E016 | B | E017 | A | E018 | B | E019 | B | E020 | C |
| E021 | C | E022 | A | E023 | C | E024 | B | E025 | B |
| E026 | C | E027 | A | E028 | C | E029 | C | E030 | D |
| E031 | C | E032 | C | E033 | B | E034 | B | E035 | B |
| E036 | A | E037 | D | E038 | B | E039 | D | E040 | D |
| E041 | C | E042 | C | E043 | C | E044 | B | E045 | C |
| E046 | C | E047 | D | E048 | B | E049 | B | E050 | D |
| E051 | D | E052 | A | E053 | A | E054 | C | E055 | D |
| E056 | D | E057 | C | E058 | A | E059 | B | E060 | D |
| E061 | D | E062 | B | E063 | A | E064 | C | E065 | A |
| E066 | D | E067 | B | E068 | A | E069 | A | E070 | C |
| E071 | B | E072 | D | E073 | A | E074 | D | E075 | A |
| E076 | D | E077 | D | E078 | C | E079 | A | E080 | A |
| E081 | A | E082 | C | E083 | D | E084 | A | E085 | C |
| E086 | A | E087 | D | E088 | B | E089 | C | E090 | D |
| E091 | D | E092 | C | E093 | A | E094 | A | E095 | B |
| E096 | B | E097 | B | E098 | B | E099 | C | E100 | A |

*Answer-position balance: {'A': 25, 'B': 25, 'C': 25, 'D': 25}.*
