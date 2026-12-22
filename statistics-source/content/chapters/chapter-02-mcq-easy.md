# Statistics · Chapter 2 — Easy MCQs (100)

**Random Variables: Expectation, Variance, Covariance and MGFs · Limitless Statistics Archive**

Levels L1–L2: definitions, one-step computations and the basic ideas of the chapter.

Every question has exactly one correct option. Each solution names the theory section to re-read, explains why the right option is right, and explains why **every** other option is wrong. Second parameters of a normal distribution are variances unless the question says otherwise. Answer positions are shuffled and balanced across the bank; every computed answer was checked by code.

---

### E001 · L1 · pmf · Theory §2.1

A random variable takes the values 1, 2, 3, 4 with probabilities 0.2, 0.5, p and 0.1. What is p?

- A. 0.1
- B. 0.2
- C. 0.8
- D. 0.3

**Answer: B**

**Why B is correct.** A pmf sums to 1, so p = 1 − (0.2 + 0.5 + 0.1) = 0.2.

**Why the others are wrong.**
- **A. 0.1:** The probabilities must add to 1; 0.2 + 0.5 + 0.1 = 0.8 leaves 0.2, not 0.1.
- **C. 0.8:** That is the sum of the other three probabilities, not the missing one.
- **D. 0.3:** That would make the total 1.1, which is impossible.

### E002 · L1 · Continuous variables · Theory §2.1

For a continuous random variable X with a density, what is P(X = 3)?

- A. 1/3
- B. 1
- C. the value of the density at 3
- D. 0

**Answer: D**

**Why D is correct.** Probability is the area under the density, and a single point has zero width, so P(X = 3) = 0.

**Why the others are wrong.**
- **A. 1/3:** There is no basis for this; a single point has no area.
- **B. 1:** The whole probability 1 is spread over an interval, not placed on one point.
- **C. the value of the density at 3:** A density value is not a probability; probabilities are areas under the density.

### E003 · L1 · CDF · Theory §2.1

Which statement about a CDF F(x) = P(X ≤ x) is always true?

- A. It is non-decreasing and rises from 0 to 1.
- B. It is always equal to the density function.
- C. It can exceed 1 for very large values of x.
- D. It decreases once x passes the median.

**Answer: A**

**Why A is correct.** F counts accumulated probability, so it can only increase, from 0 on the far left to 1 on the far right.

**Why the others are wrong.**
- **B. It is always equal to the density function.:** The density is the derivative of the CDF, not the CDF itself.
- **C. It can exceed 1 for very large values of x.:** As a probability, it never exceeds 1.
- **D. It decreases once x passes the median.:** A CDF can only increase or stay flat; it never decreases.

### E004 · L1 · Interval probability · Theory §2.1

How can P(a < X ≤ b) be written using the CDF F?

- A. F(b) − F(a)
- B. F(a) − F(b)
- C. F(b) / F(a)
- D. F(b) + F(a)

**Answer: A**

**Why A is correct.** F(b) is the probability up to b and F(a) the probability up to a; subtracting leaves the part in (a, b].

**Why the others are wrong.**
- **B. F(a) − F(b):** That is negative (since F(b) ≥ F(a)), so it cannot be a probability.
- **C. F(b) / F(a):** Probabilities of intervals are differences of cumulative probabilities, not ratios.
- **D. F(b) + F(a):** Adding the two cumulative probabilities double counts the part below a.

### E005 · L1 · Median · Theory §2.1

For a continuous distribution, the median is the value m with which property?

- A. m = E[X]
- B. F(m) = 1
- C. F(m) = 0.5
- D. the density f(m) is largest

**Answer: C**

**Why C is correct.** The median is the 0.5-quantile: half of the probability lies below it.

**Why the others are wrong.**
- **A. m = E[X]:** The mean equals the median only for symmetric distributions.
- **B. F(m) = 1:** That would be the upper end of the range of the distribution.
- **D. the density f(m) is largest:** That is the mode, the peak of the density.

### E006 · L1 · Discrete or continuous · Theory §2.1

Which of these is naturally a discrete random variable?

- A. the price of a stock at the close
- B. the number of trades executed in one day
- C. the exact time until the next trade
- D. the exact return of a fund over a year

**Answer: B**

**Why B is correct.** A count of trades takes the values 0, 1, 2, …, so it is discrete.

**Why the others are wrong.**
- **A. the price of a stock at the close:** Prices are usually modelled as continuous quantities.
- **C. the exact time until the next trade:** Time is measured on a continuum, so it is continuous.
- **D. the exact return of a fund over a year:** Returns are modelled as continuous real numbers.

### E007 · L1 · Expected value · Theory §2.2

X equals 0 with probability 0.5, 4 with probability 0.3 and 10 with probability 0.2. What is E[X]?

- A. 4
- B. 4.67
- C. 14
- D. 3.2

**Answer: D**

**Why D is correct.** E[X] = 0(0.5) + 4(0.3) + 10(0.2) = 1.2 + 2 = 3.2.

**Why the others are wrong.**
- **A. 4:** That is just the middle value, which has nothing to do with the weights.
- **B. 4.67:** That is the unweighted average of 0, 4 and 10, ignoring the probabilities.
- **C. 14:** That is the sum of the values, not the probability-weighted average.

### E008 · L1 · Linearity · Theory §2.2

E[X] = 4. What is E[3X + 2]?

- A. 38
- B. 12
- C. 6
- D. 14

**Answer: D**

**Why D is correct.** E[3X + 2] = 3E[X] + 2 = 3 × 4 + 2 = 14.

**Why the others are wrong.**
- **A. 38:** That squares the factor and shifts, which is not linearity.
- **B. 12:** That forgets to add the constant 2.
- **C. 6:** That adds 2 to 4 without multiplying by 3 first.

### E009 · L1 · Sum of expectations · Theory §2.2

E[X] = 3 and E[Y] = 5, and X and Y are dependent. What is E[X + Y]?

- A. It cannot be found without independence.
- B. 15
- C. 8
- D. 2

**Answer: C**

**Why C is correct.** Linearity requires no independence: E[X + Y] = E[X] + E[Y] = 8.

**Why the others are wrong.**
- **A. It cannot be found without independence.:** Linearity of expectation holds with or without independence.
- **B. 15:** That multiplies the expectations, which is not the rule for a sum.
- **D. 2:** That subtracts the expectations instead of adding them.

### E010 · L1 · Indicator · Theory §2.2

For an event A with probability 0.3, what is E[1_A]?

- A. 0.3
- B. 0.7
- C. 1
- D. 0.09

**Answer: A**

**Why A is correct.** 1_A is 1 with probability P(A) and 0 otherwise, so its expectation is P(A) = 0.3.

**Why the others are wrong.**
- **B. 0.7:** That is the probability that A does not occur.
- **C. 1:** The indicator is 1 only when A occurs, so its average is the probability of A.
- **D. 0.09:** That squares the probability, which is not the expectation of an indicator.

### E011 · L2 · Product rule · Theory §2.2

When is E[XY] = E[X]E[Y] guaranteed to hold?

- A. always
- B. when X and Y have the same mean
- C. when X and Y have the same variance
- D. when X and Y are independent

**Answer: D**

**Why D is correct.** Independence makes the covariance zero, which is exactly E[XY] = E[X]E[Y].

**Why the others are wrong.**
- **A. always:** For dependent variables the covariance term makes E[XY] differ from E[X]E[Y].
- **B. when X and Y have the same mean:** Equal means are not enough; the covariance must vanish.
- **C. when X and Y have the same variance:** Variances play no role in this identity.

### E012 · L1 · Coin flips · Theory §2.2

A fair coin is flipped 10 times. What is the expected number of heads?

- A. 5
- B. 2.5
- C. 10
- D. 0.5

**Answer: A**

**Why A is correct.** Each flip contributes an indicator with mean ½, so E = 10 × ½ = 5.

**Why the others are wrong.**
- **B. 2.5:** That is a quarter of the flips, not half.
- **C. 10:** That is the number of flips, not the expected number of heads.
- **D. 0.5:** That is the probability of a head on one flip.

### E013 · L2 · LOTUS · Theory §2.2

X takes the values 1, 2, 3 with probabilities 0.5, 0.3, 0.2. What is E[X²]?

- A. 2.89
- B. 3.5
- C. 14
- D. 1.7

**Answer: B**

**Why B is correct.** E[X²] = 1(0.5) + 4(0.3) + 9(0.2) = 0.5 + 1.2 + 1.8 = 3.5.

**Why the others are wrong.**
- **A. 2.89:** That is (E[X])², which is not the same as E[X²].
- **C. 14:** That is 1 + 4 + 9, the sum of squares without weights.
- **D. 1.7:** That is E[X], not E[X²].

### E014 · L1 · Fair die · Theory §2.2

What is the expected value of one roll of a fair six-sided die?

- A. 21
- B. 3.5
- C. 3
- D. 6

**Answer: B**

**Why B is correct.** E = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5.

**Why the others are wrong.**
- **A. 21:** That is the sum of the faces, not the average.
- **C. 3:** That is not the average of 1 to 6, which is (1 + 6)/2.
- **D. 6:** That is the maximum, not the average.

### E015 · L1 · Centred expectation · Theory §2.2

For any random variable X with mean μ, what is E[X − μ]?

- A. Var(X)
- B. σ
- C. 0
- D. μ

**Answer: C**

**Why C is correct.** E[X − μ] = E[X] − μ = μ − μ = 0.

**Why the others are wrong.**
- **A. Var(X):** The variance is E[(X − μ)²], with the square.
- **B. σ:** The standard deviation involves squares and a square root.
- **D. μ:** E[X − μ] = E[X] − μ = 0, not μ.

### E016 · L2 · Fixed points · Theory §2.2

Seven people each take a hat at random from a pile of their seven hats. What is the expected number who get their own hat?

- A. 1
- B. 7
- C. 1/7
- D. 0

**Answer: A**

**Why A is correct.** Each person matches with probability 1/7, and 7 × 1/7 = 1 by linearity.

**Why the others are wrong.**
- **B. 7:** That would be everyone getting their own hat.
- **C. 1/7:** That is the probability for one person, not the expected count over all seven.
- **D. 0:** The expected count is positive, since each person has a 1/7 chance.

### E017 · L2 · Jensen · Theory §2.2

g is a convex function. What does Jensen's inequality say?

- A. E[g(X)] = E[X]g(1)
- B. E[g(X)] = g(E[X])
- C. E[g(X)] ≤ g(E[X])
- D. E[g(X)] ≥ g(E[X])

**Answer: D**

**Why D is correct.** For convex g, the average of g is at least g of the average; for example E[X²] ≥ (E[X])².

**Why the others are wrong.**
- **A. E[g(X)] = E[X]g(1):** That is not a valid identity.
- **B. E[g(X)] = g(E[X]):** This holds only for linear g (or constant X).
- **C. E[g(X)] ≤ g(E[X]):** That is the inequality for a concave g.

### E018 · L2 · Geometric mean via tail sum · Theory §2.2

A Geometric(0.5) variable counts trials until the first success (support 1, 2, …). What is its mean?

- A. 1
- B. 2
- C. 4
- D. 0.5

**Answer: B**

**Why B is correct.** E[X] = 1/p = 2. (Tail sum: Σ P(X ≥ k) = 1 + ½ + ¼ + … = 2.)

**Why the others are wrong.**
- **A. 1:** That would require success on the very first trial every time.
- **C. 4:** That is 1/p², not 1/p.
- **D. 0.5:** That is the success probability, not the mean number of trials.

### E019 · L1 · Variance scaling · Theory §2.3

Var(X) = 3. What is Var(2X)?

- A. 6
- B. 3
- C. 12
- D. 9

**Answer: C**

**Why C is correct.** Var(aX) = a²Var(X) = 4 × 3 = 12.

**Why the others are wrong.**
- **A. 6:** That multiplies the variance by 2; variance scales with the square of the factor.
- **B. 3:** Scaling the variable changes its spread.
- **D. 9:** That squares the variance instead of the factor.

### E020 · L1 · Variance and shifts · Theory §2.3

Var(X) = 3. What is Var(X + 5)?

- A. 3
- B. 28
- C. 15
- D. 8

**Answer: A**

**Why A is correct.** Adding a constant leaves all distances from the mean unchanged, so the variance is unchanged.

**Why the others are wrong.**
- **B. 28:** That adds 25 (5²) to the variance; shifts do not enter the variance.
- **C. 15:** That multiplies by 5, which is not what a shift does.
- **D. 8:** That adds 5 to the variance; a shift moves the centre, not the spread.

### E021 · L2 · Variance formula · Theory §2.3

E[X²] = 13 and E[X] = 3. What is Var(X)?

- A. 16
- B. 4
- C. 13
- D. 10

**Answer: B**

**Why B is correct.** Var(X) = E[X²] − (E[X])² = 13 − 9 = 4.

**Why the others are wrong.**
- **A. 16:** That adds the square of the mean instead of subtracting it.
- **C. 13:** That is E[X²], the second moment, not the variance.
- **D. 10:** That is E[X²] − E[X], missing the square on the mean.

### E022 · L1 · Standard deviation · Theory §2.3

A random variable has variance 25. What is its standard deviation?

- A. 25
- B. 5
- C. 625
- D. 12.5

**Answer: B**

**Why B is correct.** sd = √Var = √25 = 5.

**Why the others are wrong.**
- **A. 25:** That is the variance itself.
- **C. 625:** That squares the variance instead of taking its root.
- **D. 12.5:** That halves the variance.

### E023 · L1 · Independent sum · Theory §2.3

X and Y are independent with Var(X) = 4 and Var(Y) = 5. What is Var(X + Y)?

- A. 9
- B. 81
- C. 20
- D. 1

**Answer: A**

**Why A is correct.** For independent variables, the variances add: 4 + 5 = 9.

**Why the others are wrong.**
- **B. 81:** That squares the sum of the variances.
- **C. 20:** That multiplies the variances, which is not a rule.
- **D. 1:** That subtracts them.

### E024 · L2 · Independent difference · Theory §2.3

X and Y are independent with Var(X) = 4 and Var(Y) = 5. What is Var(X − Y)?

- A. 9
- B. 20
- C. 1
- D. −1

**Answer: A**

**Why A is correct.** Var(X − Y) = Var(X) + Var(−Y) = Var(X) + Var(Y) = 9 when X and Y are independent.

**Why the others are wrong.**
- **B. 20:** That multiplies the variances, which is not a rule.
- **C. 1:** That subtracts the variances; variability adds even in a difference.
- **D. −1:** A variance cannot be negative.

### E025 · L1 · Constant · Theory §2.3

What is the variance of a constant c?

- A. 1
- B. c²
- C. c
- D. 0

**Answer: D**

**Why D is correct.** A constant equals its mean always, so every deviation is 0.

**Why the others are wrong.**
- **A. 1:** The variance of a constant does not depend on its value and is not 1.
- **B. c²:** The square of the constant appears in E[c²] but cancels in the variance.
- **C. c:** A constant has no spread, so its variance is 0 whatever the value of c.

### E026 · L2 · Variance of an average · Theory §2.3

25 independent observations each have standard deviation 10. What is the standard deviation of their average?

- A. 50
- B. 0.4
- C. 2
- D. 10

**Answer: C**

**Why C is correct.** Var(X̄) = σ²/n = 100/25 = 4, so sd = 2.

**Why the others are wrong.**
- **A. 50:** That multiplies by 5, which would enlarge the spread.
- **B. 0.4:** That divides by 25 instead of √25.
- **D. 10:** That is the sd of a single observation; averaging reduces it.

### E027 · L2 · Combination of independents · Theory §2.3

X and Y are independent with Var(X) = 1 and Var(Y) = 4. What is Var(3X − 2Y)?

- A. 5
- B. 13
- C. 25
- D. −5

**Answer: C**

**Why C is correct.** Var(3X − 2Y) = 9(1) + 4(4) = 9 + 16 = 25.

**Why the others are wrong.**
- **A. 5:** That is 3(1) − 2(4) with signs and factors ignored.
- **B. 13:** That adds 3(1) + 2(4) without squaring the coefficients.
- **D. −5:** A variance cannot be negative.

### E028 · L1 · Standardised variable · Theory §2.3

Z = (X − μ)/σ. What are the mean and variance of Z?

- A. mean 0 and variance 1
- B. mean 0 and variance σ
- C. mean 1 and variance 0
- D. mean μ and variance σ²

**Answer: A**

**Why A is correct.** Subtracting μ centres at 0 and dividing by σ rescales the variance to 1.

**Why the others are wrong.**
- **B. mean 0 and variance σ:** Dividing by σ makes the variance exactly 1.
- **C. mean 1 and variance 0:** The roles are swapped.
- **D. mean μ and variance σ²:** That is the original variable, not the standardised one.

### E029 · L1 · Sign of the variance · Theory §2.3

Which statement about the variance of a random variable is always true?

- A. It is never negative.
- B. It is always at least 1.
- C. It is always equal to the mean.
- D. It is always at most 1.

**Answer: A**

**Why A is correct.** Var(X) is an average of squares, so it is at least 0.

**Why the others are wrong.**
- **B. It is always at least 1.:** A variable with small spread has variance below 1.
- **C. It is always equal to the mean.:** That is true only for special cases such as the Poisson.
- **D. It is always at most 1.:** Variance can be as large as you like.

### E030 · L1 · Bernoulli mean · Theory §2.4

X is Bernoulli with success probability p = 0.3. What is E[X]?

- A. 0.7
- B. 3
- C. 0.3
- D. 0.21

**Answer: C**

**Why C is correct.** A Bernoulli equals 1 with probability p, so its mean is p.

**Why the others are wrong.**
- **A. 0.7:** That is the failure probability.
- **B. 3:** That is 1/p rounded, which has no meaning here.
- **D. 0.21:** That is the variance, p(1 − p).

### E031 · L1 · Bernoulli variance · Theory §2.4

X is Bernoulli with p = 0.2. What is Var(X)?

- A. 0.16
- B. 0.8
- C. 0.2
- D. 0.04

**Answer: A**

**Why A is correct.** Var = p(1 − p) = 0.2 × 0.8 = 0.16.

**Why the others are wrong.**
- **B. 0.8:** That is the failure probability.
- **C. 0.2:** That is the mean, not the variance.
- **D. 0.04:** That is p², not p(1 − p).

### E032 · L1 · Binomial mean · Theory §2.4

X is Binomial(10, 0.5). What is its mean?

- A. 10
- B. 2.5
- C. 5
- D. 0.5

**Answer: C**

**Why C is correct.** E[X] = np = 10 × 0.5 = 5.

**Why the others are wrong.**
- **A. 10:** That is the number of trials.
- **B. 2.5:** That is the variance, np(1 − p).
- **D. 0.5:** That is the success probability.

### E033 · L2 · Binomial variance · Theory §2.4

X is Binomial(12, 0.25). What is its variance?

- A. 0.75
- B. 9
- C. 2.25
- D. 3

**Answer: C**

**Why C is correct.** Var = np(1 − p) = 12 × 0.25 × 0.75 = 2.25.

**Why the others are wrong.**
- **A. 0.75:** That is 1 − p, a failure probability, not a variance.
- **B. 9:** That is 12 × 0.75, the expected number of failures, not the variance.
- **D. 3:** That is the mean np, not the variance.

### E034 · L1 · Poisson moments · Theory §2.4

X is Poisson(λ). Which statement is correct?

- A. The variance is always twice the mean.
- B. The mean is λ and the variance is λ².
- C. The mean is λ² and the variance is λ.
- D. The mean and the variance both equal λ.

**Answer: D**

**Why D is correct.** A Poisson(λ) has E[X] = Var(X) = λ.

**Why the others are wrong.**
- **A. The variance is always twice the mean.:** For a Poisson they are equal.
- **B. The mean is λ and the variance is λ².:** For a Poisson both are λ.
- **C. The mean is λ² and the variance is λ.:** The mean is λ.

### E035 · L2 · Poisson probability · Theory §2.4

X ~ Poisson(3). What is P(X = 0)?

- A. 0.3333
- B. 0.0498
- C. 0.1494
- D. 0.9502

**Answer: B**

**Why B is correct.** P(X = 0) = e⁻³ ≈ 0.0498.

**Why the others are wrong.**
- **A. 0.3333:** That is 1/3, which has no basis here.
- **C. 0.1494:** That is P(X = 1) = 3e⁻³.
- **D. 0.9502:** That is P(X ≥ 1), the complement.

### E036 · L1 · Geometric mean · Theory §2.4

How many fair-die rolls are expected until the first 6 (counting the roll that shows the 6)?

- A. 6
- B. 5
- C. 36
- D. 1/6

**Answer: A**

**Why A is correct.** For a geometric variable E[X] = 1/p = 6.

**Why the others are wrong.**
- **B. 5:** That is the expected number of failures before the first success, not including it.
- **C. 36:** That is 1/p², not 1/p.
- **D. 1/6:** That is the success probability per roll.

### E037 · L2 · Memorylessness · Theory §2.4

A die has not shown a 6 in 10 rolls. What is the probability that the next roll shows a 6?

- A. less than 1/6, because 6 is unlucky
- B. more than 1/6, because a 6 is due
- C. 1/6
- D. 1/60

**Answer: C**

**Why C is correct.** Rolls are independent, and the geometric distribution is memoryless, so the chance is 1/6 every time.

**Why the others are wrong.**
- **A. less than 1/6, because 6 is unlucky:** Past failures do not change the next roll.
- **B. more than 1/6, because a 6 is due:** The die has no memory; this is the gambler's fallacy.
- **D. 1/60:** There is no basis for dividing by the number of past rolls.

### E038 · L1 · Uniform mean · Theory §2.4

X is Uniform(2, 8). What is E[X]?

- A. 5
- B. 6
- C. 3
- D. 4

**Answer: A**

**Why A is correct.** The mean of a uniform distribution is the midpoint (2 + 8)/2 = 5.

**Why the others are wrong.**
- **B. 6:** That is the length of the interval, not the midpoint.
- **C. 3:** That is the variance (8 − 2)²/12 = 3.
- **D. 4:** That is not the midpoint of 2 and 8.

### E039 · L2 · Uniform variance · Theory §2.4

X is Uniform(0, 6). What is Var(X)?

- A. 0.5
- B. 3
- C. 6
- D. 36

**Answer: B**

**Why B is correct.** Var = (b − a)²/12 = 36/12 = 3.

**Why the others are wrong.**
- **A. 0.5:** That is 6/12, using b − a instead of its square.
- **C. 6:** That is the length of the interval b − a.
- **D. 36:** That is (b − a)² without dividing by 12.

### E040 · L1 · Uniform probability · Theory §2.4

X is Uniform(0, 4). What is P(1 < X < 3)?

- A. 0.75
- B. 2
- C. 0.25
- D. 0.5

**Answer: D**

**Why D is correct.** The interval has length 2 out of 4, so the probability is 2/4 = 0.5.

**Why the others are wrong.**
- **A. 0.75:** That is the probability of an interval of length 3.
- **B. 2:** A probability cannot exceed 1.
- **C. 0.25:** That is the probability of an interval of length 1.

### E041 · L1 · Exponential mean · Theory §2.4

X is Exponential with rate λ = 0.25. What is E[X]?

- A. 0.0625
- B. 4
- C. 16
- D. 0.25

**Answer: B**

**Why B is correct.** E[X] = 1/λ = 4.

**Why the others are wrong.**
- **A. 0.0625:** That is the rate squared.
- **C. 16:** That is the variance 1/λ², not the mean.
- **D. 0.25:** That is the rate, not the mean.

### E042 · L2 · Exponential tail · Theory §2.4

X is Exponential with rate 1. What is P(X > 2)?

- A. 0.5
- B. 0.1353
- C. 0.8647
- D. 0.3679

**Answer: B**

**Why B is correct.** P(X > x) = e^(−λx), so P(X > 2) = e⁻² ≈ 0.1353.

**Why the others are wrong.**
- **A. 0.5:** That has no basis for an exponential with rate 1.
- **C. 0.8647:** That is P(X ≤ 2), the complement.
- **D. 0.3679:** That is P(X > 1).

### E043 · L2 · Exponential memorylessness · Theory §2.4

X is exponential and you have already waited 5 minutes. How is the remaining wait distributed?

- A. longer, since the wait is clearly long
- B. uniformly distributed over the next 5 minutes
- C. like the original wait, with the same distribution
- D. shorter, since you have waited already

**Answer: C**

**Why C is correct.** P(X > s + t | X > s) = P(X > t): the remaining wait has the original distribution.

**Why the others are wrong.**
- **A. longer, since the wait is clearly long:** The remaining wait is not lengthened either.
- **B. uniformly distributed over the next 5 minutes:** The remaining wait is exponential, not uniform.
- **D. shorter, since you have waited already:** The exponential has no memory; waiting does not make arrivals more likely.

### E044 · L1 · Normal 95% · Theory §2.4

For a standard normal Z, which probability is closest to P(−1.96 < Z < 1.96)?

- A. 0.68
- B. 0.99
- C. 0.50
- D. 0.95

**Answer: D**

**Why D is correct.** The 97.5th percentile of the standard normal is 1.96, so the central probability is 0.95.

**Why the others are wrong.**
- **A. 0.68:** That is the probability within ±1.
- **B. 0.99:** That requires about ±2.58.
- **C. 0.50:** That is the probability within about ±0.67.

### E045 · L1 · Standardising · Theory §2.4

X ~ N(50, 100). What is the z-score of x = 70?

- A. 0.2
- B. 2
- C. 7
- D. 20

**Answer: B**

**Why B is correct.** The sd is √100 = 10, so z = (70 − 50)/10 = 2.

**Why the others are wrong.**
- **A. 0.2:** That divides by the variance 100 instead of the sd 10.
- **C. 7:** That divides by 10 but uses a different numerator.
- **D. 20:** That is the raw deviation, not divided by the standard deviation.

### E046 · L2 · Sum of normals · Theory §2.4

X ~ N(1, 4) and Y ~ N(2, 5) are independent (second parameters are variances). What is X + Y?

- A. N(3, 9)
- B. N(2, 9)
- C. N(3, 20)
- D. N(3, 3)

**Answer: A**

**Why A is correct.** For independent normals, means add and variances add: N(1 + 2, 4 + 5) = N(3, 9).

**Why the others are wrong.**
- **B. N(2, 9):** The means add, so the mean is 3.
- **C. N(3, 20):** That multiplies the variances instead of adding them.
- **D. N(3, 3):** That gives a variance of 3, but the variances add to 4 + 5 = 9.

### E047 · L1 · Three sigma · Theory §2.4

For a normal distribution, about what fraction lies within 3 standard deviations of the mean?

- A. 99.7%
- B. 50%
- C. 95%
- D. 68%

**Answer: A**

**Why A is correct.** The empirical rule: 68%, 95% and 99.7% for 1, 2 and 3 standard deviations.

**Why the others are wrong.**
- **B. 50%:** That is the fraction on one side of the mean.
- **C. 95%:** That is the fraction within 2 sd.
- **D. 68%:** That is the fraction within 1 sd.

### E048 · L2 · Lognormal · Theory §2.4

S = e^Z where Z is normal. How do the mean and the median of S compare?

- A. The mean is smaller than the median.
- B. They are equal.
- C. The mean is larger than the median.
- D. The mean does not exist.

**Answer: C**

**Why C is correct.** E[S] = e^(μ + σ²/2) while the median is e^μ; the factor e^(σ²/2) > 1 is a Jensen gap.

**Why the others are wrong.**
- **A. The mean is smaller than the median.:** The lognormal is right-skewed, so its mean lies above its median.
- **B. They are equal.:** Equality would need a symmetric distribution, which the lognormal is not.
- **D. The mean does not exist.:** The lognormal mean exists and equals e^(μ + σ²/2).

### E049 · L1 · Cauchy · Theory §2.4

What is special about the Cauchy distribution?

- A. Its mean is 0 and its variance is 1.
- B. It has a mean but no variance.
- C. It has no mean and no variance.
- D. Its mean is 1 and its variance is 1.

**Answer: C**

**Why C is correct.** The tails are so heavy that the integral defining the mean diverges.

**Why the others are wrong.**
- **A. Its mean is 0 and its variance is 1.:** That describes the standard normal.
- **B. It has a mean but no variance.:** Even the mean fails to exist, because ∫|x|f(x)dx diverges.
- **D. Its mean is 1 and its variance is 1.:** The Cauchy has no finite moments of this kind.

### E050 · L1 · Choosing a distribution · Theory §2.4

Independent events occur at a constant average rate. Which distribution models the waiting time between consecutive events?

- A. binomial
- B. uniform
- C. exponential
- D. Poisson

**Answer: C**

**Why C is correct.** Waiting times between events of a Poisson process are exponential.

**Why the others are wrong.**
- **A. binomial:** The binomial counts successes in a fixed number of trials.
- **B. uniform:** A uniform distribution has no constant-rate structure.
- **D. Poisson:** The Poisson counts events in a fixed interval; it does not model the gap.

### E051 · L1 · Choosing a distribution (counts) · Theory §2.4

Which distribution models the number of such events in a fixed time interval?

- A. normal
- B. geometric
- C. exponential
- D. Poisson

**Answer: D**

**Why D is correct.** Counts of independent events at a constant rate are Poisson.

**Why the others are wrong.**
- **A. normal:** A count is a non-negative integer, so a discrete model is needed.
- **B. geometric:** That counts trials until the first success.
- **C. exponential:** That models the waiting time, not a count.

### E052 · L1 · Binomial as a sum · Theory §2.4

A Binomial(n, p) variable can be written as what?

- A. the average of n Poisson variables
- B. the sum of n independent Bernoulli(p) variables
- C. the product of n Bernoulli(p) variables
- D. the maximum of n uniform variables

**Answer: B**

**Why B is correct.** Counting successes in n independent trials is adding up n indicators.

**Why the others are wrong.**
- **A. the average of n Poisson variables:** A binomial is a count of successes in n trials, not an average of Poissons.
- **C. the product of n Bernoulli(p) variables:** A product would be 1 only if all trials succeeded.
- **D. the maximum of n uniform variables:** That has nothing to do with success counts.

### E053 · L2 · Sum of Poissons · Theory §2.4

X ~ Poisson(2) and Y ~ Poisson(3) are independent. What is the distribution of X + Y?

- A. Poisson(2.5)
- B. Poisson(5)
- C. Poisson(6)
- D. normal with mean 5

**Answer: B**

**Why B is correct.** Independent Poissons add their rates: Poisson(2 + 3) = Poisson(5).

**Why the others are wrong.**
- **A. Poisson(2.5):** That averages the parameters.
- **C. Poisson(6):** That multiplies the parameters instead of adding them.
- **D. normal with mean 5:** The sum is discrete, so it is a Poisson, not a normal.

### E054 · L2 · Exponential spread · Theory §2.4

X is exponential with rate 0.5. What is its standard deviation?

- A. 0.5
- B. 4
- C. 1.41
- D. 2

**Answer: D**

**Why D is correct.** For an exponential the sd equals the mean: 1/λ = 2.

**Why the others are wrong.**
- **A. 0.5:** That is the rate.
- **B. 4:** That is the variance 1/λ² = 4, not the standard deviation.
- **C. 1.41:** That is √2, which has no basis here.

### E055 · L1 · Normal spread · Theory §2.4

Compare N(0, 1) and N(0, 9) (second parameter is the variance). Which statement is true?

- A. They are identical because both are centred at 0.
- B. N(0, 9) is more spread out, with standard deviation 3.
- C. N(0, 9) is more spread out, with standard deviation 9.
- D. N(0, 9) has a larger mean.

**Answer: B**

**Why B is correct.** The standard deviation is the square root of the variance, so N(0, 9) has sd 3, three times as wide.

**Why the others are wrong.**
- **A. They are identical because both are centred at 0.:** The spreads differ even though the centres agree.
- **C. N(0, 9) is more spread out, with standard deviation 9.:** The standard deviation is √9 = 3.
- **D. N(0, 9) has a larger mean.:** Both have mean 0.

### E056 · L2 · Minimum of exponentials · Theory §2.4

X ~ Exp(1) and Y ~ Exp(3) are independent. What is the distribution of min(X, Y)?

- A. Exponential with rate 3/4
- B. Exponential with rate 3
- C. Exponential with rate 1
- D. Exponential with rate 4

**Answer: D**

**Why D is correct.** P(min > t) = e^(−t)e^(−3t) = e^(−4t).

**Why the others are wrong.**
- **A. Exponential with rate 3/4:** Rates add; they are not combined as a ratio.
- **B. Exponential with rate 3:** The rates of competing clocks add.
- **C. Exponential with rate 1:** The faster clock makes the minimum quicker than either alone.

### E057 · L1 · Normal symmetry · Theory §2.4

For a standard normal Z, how does P(Z < −1) compare with P(Z > 1)?

- A. Together they add up to exactly 0.5.
- B. The left-tail probability P(Z < −1) is larger.
- C. They are equal, about 0.159 each.
- D. The right-tail probability P(Z > 1) is larger.

**Answer: C**

**Why C is correct.** The standard normal density is symmetric, so both tails equal 1 − Φ(1) ≈ 0.1587.

**Why the others are wrong.**
- **A. Together they add up to exactly 0.5.:** They add to about 0.317; each is 0.159.
- **B. The left-tail probability P(Z < −1) is larger.:** The density is symmetric about 0, so the two tails are mirror images.
- **D. The right-tail probability P(Z > 1) is larger.:** The two tails have the same area.

### E058 · L1 · Cov(X, X) · Theory §2.5

What is Cov(X, X)?

- A. 1
- B. 0
- C. E[X]
- D. Var(X)

**Answer: D**

**Why D is correct.** Cov(X, X) = E[(X − μ)²] = Var(X).

**Why the others are wrong.**
- **A. 1:** The covariance is not normalised; that would be the correlation.
- **B. 0:** A variable is perfectly related to itself, so the covariance is not zero.
- **C. E[X]:** The covariance involves squared deviations, not the mean.

### E059 · L1 · Independence and covariance · Theory §2.5

X and Y are independent. What is Cov(X, Y)?

- A. Var(X)
- B. 1
- C. 0
- D. E[X]E[Y]

**Answer: C**

**Why C is correct.** Independence gives E[XY] = E[X]E[Y], so Cov = 0.

**Why the others are wrong.**
- **A. Var(X):** That is Cov(X, X), not Cov(X, Y).
- **B. 1:** Independent variables show no linear co-movement.
- **D. E[X]E[Y]:** That is the product of the means; Cov subtracts it from E[XY].

### E060 · L2 · Uncorrelated but dependent · Theory §2.5

X is symmetric about 0 and Y = X². Which statement is correct?

- A. X and Y are independent because Cov = 0.
- B. Cov(X, Y) = 0 but Y is a function of X.
- C. Cov(X, Y) > 0 because Y grows with |X|.
- D. Cov(X, Y) is undefined.

**Answer: B**

**Why B is correct.** Cov = E[X³] − E[X]E[X²] = 0 by symmetry, though Y is fully determined by X.

**Why the others are wrong.**
- **A. X and Y are independent because Cov = 0.:** Zero covariance does not imply independence.
- **C. Cov(X, Y) > 0 because Y grows with |X|.:** Positive and negative values of X cancel in the covariance.
- **D. Cov(X, Y) is undefined.:** It exists and equals E[X³] = 0.

### E061 · L1 · Correlation range · Theory §2.5

Which interval contains every possible correlation between two random variables?

- A. from −1 to 1
- B. from −∞ to ∞
- C. from −2 to 2
- D. from 0 to 1

**Answer: A**

**Why A is correct.** |Cov(X, Y)| ≤ σ_Xσ_Y gives −1 ≤ ρ ≤ 1.

**Why the others are wrong.**
- **B. from −∞ to ∞:** Correlation is normalised, so it cannot be unbounded.
- **C. from −2 to 2:** The Cauchy–Schwarz inequality caps |ρ| at 1.
- **D. from 0 to 1:** Variables can move in opposite directions, giving negative correlations.

### E062 · L2 · Scaling covariance · Theory §2.5

Cov(X, Y) = 1.5. What is Cov(2X, 3Y)?

- A. 4.5
- B. 5
- C. 1.5
- D. 9

**Answer: D**

**Why D is correct.** Cov(aX, bY) = ab Cov(X, Y) = 6 × 1.5 = 9.

**Why the others are wrong.**
- **A. 4.5:** That multiplies by 3 only.
- **B. 5:** That adds 2 and 3 instead of multiplying them.
- **C. 1.5:** Scaling the variables scales the covariance.

### E063 · L1 · Perfect positive line · Theory §2.5

Y = 2X + 1 exactly. What is the correlation between X and Y?

- A. 2
- B. 0.5
- C. −1
- D. 1

**Answer: D**

**Why D is correct.** An exact increasing linear relation gives ρ = +1.

**Why the others are wrong.**
- **A. 2:** Correlation cannot exceed 1.
- **B. 0.5:** The correlation of an exact positive line is 1, regardless of the slope.
- **C. −1:** The line slopes upward, so the correlation is positive.

### E064 · L1 · Perfect negative line · Theory §2.5

Y = −3X + 4 exactly. What is the correlation between X and Y?

- A. −3
- B. 1
- C. −1/3
- D. −1

**Answer: D**

**Why D is correct.** An exact decreasing linear relation gives ρ = −1.

**Why the others are wrong.**
- **A. −3:** Correlation cannot be below −1.
- **B. 1:** The line slopes downward, so the correlation is negative.
- **C. −1/3:** The size of the slope does not matter for an exact line.

### E065 · L2 · Marginal from a table · Theory §2.5

A joint pmf has P(0, 0) = 0.3, P(0, 1) = 0.2, P(1, 0) = 0.1 and P(1, 1) = 0.4. What is P(X = 1)?

- A. 0.1
- B. 0.4
- C. 0.6
- D. 0.5

**Answer: D**

**Why D is correct.** P(X = 1) = P(1, 0) + P(1, 1) = 0.1 + 0.4 = 0.5.

**Why the others are wrong.**
- **A. 0.1:** That is only P(X = 1, Y = 0).
- **B. 0.4:** That is only P(X = 1, Y = 1).
- **C. 0.6:** That is P(Y = 1), a different marginal.

### E066 · L2 · Checking independence · Theory §2.5

A joint pmf has P(0, 0) = 0.4, P(0, 1) = 0.1, P(1, 0) = 0.1 and P(1, 1) = 0.4. Are X and Y independent?

- A. Yes, because the four probabilities add up to 1.
- B. Yes, because the table is symmetric about its diagonal.
- C. No, because P(1, 0) is smaller than P(1, 1).
- D. No: P(0, 0) = 0.4, not 0.5 × 0.5 = 0.25.

**Answer: D**

**Why D is correct.** Both marginals are 0.5, so independence would need every cell to be 0.25; it is not.

**Why the others are wrong.**
- **A. Yes, because the four probabilities add up to 1.:** Every pmf adds to 1.
- **B. Yes, because the table is symmetric about its diagonal.:** Symmetry of the table does not give independence.
- **C. No, because P(1, 0) is smaller than P(1, 1).:** That comparison does not test independence; the product rule does.

### E067 · L2 · Covariance formula · Theory §2.5

E[XY] = 7, E[X] = 2 and E[Y] = 3. What is Cov(X, Y)?

- A. 6
- B. 13
- C. 1
- D. 7

**Answer: C**

**Why C is correct.** Cov = E[XY] − E[X]E[Y] = 7 − 6 = 1.

**Why the others are wrong.**
- **A. 6:** That is E[X]E[Y], the product of the means.
- **B. 13:** That adds E[XY] and the product of means.
- **D. 7:** That is E[XY], with nothing subtracted.

### E068 · L2 · Variance of a sum · Theory §2.5

Var(X) = 4, Var(Y) = 9 and Cov(X, Y) = 1. What is Var(X + Y)?

- A. 13
- B. 14
- C. 16
- D. 15

**Answer: D**

**Why D is correct.** Var(X + Y) = 4 + 9 + 2(1) = 15.

**Why the others are wrong.**
- **A. 13:** That ignores the covariance term.
- **B. 14:** That adds only one copy of the covariance; the formula has 2 Cov.
- **C. 16:** That would require Cov(X, Y) = 1.5.

### E069 · L2 · Computing a correlation · Theory §2.5

Cov(X, Y) = 3, sd(X) = 2 and sd(Y) = 3. What is the correlation?

- A. 0.25
- B. 1
- C. 0.5
- D. 2

**Answer: C**

**Why C is correct.** ρ = Cov/(σ_Xσ_Y) = 3/6 = 0.5.

**Why the others are wrong.**
- **A. 0.25:** That divides by 12 instead of by σ_Xσ_Y = 6.
- **B. 1:** The correlation is 3/(2 × 3) = 0.5, not 1.
- **D. 2:** A correlation cannot exceed 1.

### E070 · L2 · Variance of a difference · Theory §2.5

Var(X) = 4, Var(Y) = 9 and Cov(X, Y) = 3. What is Var(X − Y)?

- A. −5
- B. 19
- C. 13
- D. 7

**Answer: D**

**Why D is correct.** Var(X − Y) = 4 + 9 − 2(3) = 7.

**Why the others are wrong.**
- **A. −5:** A variance cannot be negative.
- **B. 19:** That has the covariance term with the wrong sign.
- **C. 13:** That ignores the covariance, valid only for uncorrelated variables.

### E071 · L2 · Conditional expectation · Theory §2.6

What kind of object is E[Y | X] before X is observed?

- A. a random variable that does not depend on X
- B. a random variable that depends on X
- C. a probability between 0 and 1
- D. a fixed number equal to E[Y]

**Answer: B**

**Why B is correct.** E[Y | X] takes the value E[Y | X = x] when X = x, so it is a function of X.

**Why the others are wrong.**
- **A. a random variable that does not depend on X:** By definition it is a function of X.
- **C. a probability between 0 and 1:** It is a conditional mean, not a probability.
- **D. a fixed number equal to E[Y]:** It changes with the value of X.

### E072 · L1 · Tower property · Theory §2.6

What does the tower property (law of total expectation) say?

- A. E[Y | X] = E[X | Y]
- B. E[Y] = Var(E[Y | X])
- C. E[Y] = E[E[Y | X]]
- D. E[Y] = E[Y | X]

**Answer: C**

**Why C is correct.** Averaging the conditional means over X recovers the overall mean.

**Why the others are wrong.**
- **A. E[Y | X] = E[X | Y]:** The two conditional means are different in general.
- **B. E[Y] = Var(E[Y | X]):** A variance is not an expectation.
- **D. E[Y] = E[Y | X]:** The right side is random while the left side is a number.

### E073 · L2 · Total variance · Theory §2.6

Which two parts make up Var(Y) in the law of total variance?

- A. E[Var(Y | X)] and Var(E[Y | X])
- B. E[Var(Y)] and Var(E[Y]) with no conditioning on X
- C. Var(Y | X) and E[Y | X] added together
- D. Var(X) and Var(Y) of the two variables

**Answer: A**

**Why A is correct.** Total spread = average spread inside the groups plus spread of the group means.

**Why the others are wrong.**
- **B. E[Var(Y)] and Var(E[Y]) with no conditioning on X:** These do not condition on X.
- **C. Var(Y | X) and E[Y | X] added together:** One is a variance and the other a mean; they cannot add to a variance.
- **D. Var(X) and Var(Y) of the two variables:** These are marginal variances and do not decompose Var(Y).

### E074 · L2 · Best predictor · Theory §2.6

Which function h(X) minimises the mean squared prediction error E[(Y − h(X))²]?

- A. h(X) = E[Y | X]
- B. h(X) = X
- C. h(X) = E[X | Y]
- D. h(X) = the median of Y

**Answer: A**

**Why A is correct.** The conditional mean is the best mean-square predictor of Y given X.

**Why the others are wrong.**
- **B. h(X) = X:** Predicting Y by X is optimal only in special cases.
- **C. h(X) = E[X | Y]:** That predicts X from Y, not Y from X.
- **D. h(X) = the median of Y:** That ignores X and minimises absolute error.

### E075 · L2 · Random sum · Theory §2.6

N has mean 4 and each Xᵢ has mean 5, independent of N. What is E[X₁ + … + X_N]?

- A. 20
- B. 4
- C. 9
- D. 5

**Answer: A**

**Why A is correct.** E[S] = E[N]E[X] = 4 × 5 = 20.

**Why the others are wrong.**
- **B. 4:** That is E[N] only.
- **C. 9:** That adds the means instead of multiplying.
- **D. 5:** That is E[X] only.

### E076 · L2 · Conditional mean from a table · Theory §2.6

The joint pmf is P(0, 0) = 0.3, P(0, 1) = 0.2, P(1, 0) = 0.1, P(1, 1) = 0.4. What is E[Y | X = 0]?

- A. 0.2
- B. 0.6
- C. 0.5
- D. 0.4

**Answer: D**

**Why D is correct.** P(Y = 1 | X = 0) = 0.2/0.5 = 0.4, so E[Y | X = 0] = 0.4.

**Why the others are wrong.**
- **A. 0.2:** That is the joint probability P(0, 1), not divided by P(X = 0).
- **B. 0.6:** That is the unconditional E[Y].
- **C. 0.5:** That is P(X = 0), not E[Y | X = 0].

### E077 · L1 · Normal shape · Theory §2.7

What are the skewness and the kurtosis of a normal distribution?

- A. skewness 0 and kurtosis 0
- B. skewness 0 and kurtosis 3
- C. skewness 3 and kurtosis 0
- D. skewness 1 and kurtosis 3

**Answer: B**

**Why B is correct.** The normal is symmetric (skewness 0) with kurtosis 3 (excess 0).

**Why the others are wrong.**
- **A. skewness 0 and kurtosis 0:** The excess kurtosis is 0; the kurtosis itself is 3.
- **C. skewness 3 and kurtosis 0:** The two are swapped.
- **D. skewness 1 and kurtosis 3:** A normal is symmetric, so its skewness is 0.

### E078 · L1 · Exponential skewness · Theory §2.7

What is the skewness of an exponential distribution?

- A. 0
- B. 9
- C. 2
- D. −2

**Answer: C**

**Why C is correct.** Every exponential has skewness 2 and kurtosis 9, whatever the rate.

**Why the others are wrong.**
- **A. 0:** The exponential has a long right tail, so it is not symmetric.
- **B. 9:** That is its kurtosis, not its skewness.
- **D. −2:** The tail points to the right, so the skewness is positive.

### E079 · L1 · Skewness definition · Theory §2.7

Skewness is defined as which quantity?

- A. E[(X − μ)²]/σ²
- B. E[(X − μ)³]/σ³
- C. E[X³]
- D. E[(X − μ)⁴]/σ⁴

**Answer: B**

**Why B is correct.** The third central moment divided by σ³ measures asymmetry.

**Why the others are wrong.**
- **A. E[(X − μ)²]/σ²:** That equals 1 for every distribution.
- **C. E[X³]:** The skewness uses central moments and is standardised.
- **D. E[(X − μ)⁴]/σ⁴:** That is the kurtosis.

### E080 · L2 · Existence of moments · Theory §2.7

What can happen with moments of a heavy-tailed distribution?

- A. The variance is always zero for heavy tails.
- B. All moments always exist and are finite.
- C. Some moments, even the mean, may be infinite or missing.
- D. Only the odd-order moments can ever fail to exist.

**Answer: C**

**Why C is correct.** The tail decay rate decides which moments are finite.

**Why the others are wrong.**
- **A. The variance is always zero for heavy tails.:** A heavy tail makes the variance large or infinite, not zero.
- **B. All moments always exist and are finite.:** The Cauchy has no mean at all.
- **D. Only the odd-order moments can ever fail to exist.:** Even moments (such as the variance) can also be infinite.

### E081 · L1 · MGF at zero · Theory §2.8

What is M_X(0) = E[e^(0·X)] for any random variable X?

- A. 1
- B. E[X]
- C. Var(X)
- D. 0

**Answer: A**

**Why A is correct.** e^(0·X) = 1, so M_X(0) = 1 for every X.

**Why the others are wrong.**
- **B. E[X]:** That is the derivative M′(0), not the value M(0).
- **C. Var(X):** The value at 0 is always 1.
- **D. 0:** e⁰ = 1, so the expectation is 1.

### E082 · L1 · Mean from an MGF · Theory §2.8

How do you obtain E[X] from the MGF M(t)?

- A. simply evaluate M at t = 0
- B. integrate M over all values of t
- C. differentiate once and set t = 0
- D. evaluate M at t = 1 and take logs

**Answer: C**

**Why C is correct.** E[X] = M′(0), E[X²] = M″(0), and so on.

**Why the others are wrong.**
- **A. simply evaluate M at t = 0:** That always gives 1.
- **B. integrate M over all values of t:** Integration does not produce the moments.
- **D. evaluate M at t = 1 and take logs:** That gives E[e^X], not the mean.

### E083 · L1 · MGF of a sum · Theory §2.8

X and Y are independent. How is the MGF of X + Y related to the individual MGFs?

- A. M_{X+Y}(t) = M_X(t) − M_Y(t)
- B. M_{X+Y}(t) = M_X(M_Y(t))
- C. M_{X+Y}(t) = M_X(t)M_Y(t)
- D. M_{X+Y}(t) = M_X(t) + M_Y(t)

**Answer: C**

**Why C is correct.** E[e^(t(X+Y))] = E[e^(tX)]E[e^(tY)] by independence.

**Why the others are wrong.**
- **A. M_{X+Y}(t) = M_X(t) − M_Y(t):** Subtracting has no role here.
- **B. M_{X+Y}(t) = M_X(M_Y(t)):** Composition is not the rule.
- **D. M_{X+Y}(t) = M_X(t) + M_Y(t):** Sums of variables give products of MGFs.

### E084 · L2 · Bernoulli MGF · Theory §2.8

What is the MGF of a Bernoulli(p) variable?

- A. p + (1 − p)e^t
- B. (1 − p)e^t
- C. pe^t
- D. 1 − p + pe^t

**Answer: D**

**Why D is correct.** E[e^(tX)] = (1 − p)e⁰ + p e^t = 1 − p + pe^t.

**Why the others are wrong.**
- **A. p + (1 − p)e^t:** That swaps the roles: e^t goes with the value 1, which has probability p.
- **B. (1 − p)e^t:** That leaves out the term for the value 1 and misplaces the factor.
- **C. pe^t:** That leaves out the term for the value 0.

### E085 · L2 · Recognising a Poisson · Theory §2.8

A variable has MGF exp(4(e^t − 1)). What is its distribution?

- A. Normal with mean 4
- B. Poisson(4)
- C. Exponential with rate 4
- D. Binomial(4, 1/2)

**Answer: B**

**Why B is correct.** exp(λ(e^t − 1)) is the Poisson MGF, with λ = 4 here.

**Why the others are wrong.**
- **A. Normal with mean 4:** A normal MGF has a quadratic exponent in t.
- **C. Exponential with rate 4:** An exponential MGF is 4/(4 − t).
- **D. Binomial(4, 1/2):** A binomial MGF is a power of (1 − p + pe^t).

### E086 · L2 · Recognising a normal · Theory §2.8

A variable has MGF exp(2t + 3t²). What are its mean and variance?

- A. mean 2 and variance 6
- B. mean 2 and variance 9
- C. mean 2 and variance 3
- D. mean 3 and variance 2

**Answer: A**

**Why A is correct.** Matching exp(μt + σ²t²/2): μ = 2 and σ²/2 = 3, so σ² = 6.

**Why the others are wrong.**
- **B. mean 2 and variance 9:** That squares 3, which is not the rule.
- **C. mean 2 and variance 3:** The exponent is σ²t²/2, so 3t² corresponds to σ² = 6.
- **D. mean 3 and variance 2:** The linear coefficient is the mean (2).

### E087 · L1 · Uniqueness · Theory §2.8

Two random variables have the same MGF on an interval around 0. What follows?

- A. They are independent.
- B. They have the same mean but possibly different variances.
- C. They have the same distribution.
- D. They are equal as random variables on every outcome.

**Answer: C**

**Why C is correct.** An MGF that exists near 0 determines the distribution uniquely.

**Why the others are wrong.**
- **A. They are independent.:** Equal MGFs say nothing about independence.
- **B. They have the same mean but possibly different variances.:** The whole distribution matches, so all moments do.
- **D. They are equal as random variables on every outcome.:** They share a distribution but may differ outcome by outcome.

### E088 · L2 · Scaling and MGFs · Theory §2.8

What is the MGF of aX in terms of M_X?

- A. a M_X(t)
- B. M_X(t/a)
- C. M_X(t)^a
- D. M_X(at)

**Answer: D**

**Why D is correct.** E[e^(t(aX))] = E[e^((at)X)] = M_X(at).

**Why the others are wrong.**
- **A. a M_X(t):** The scale factor enters the argument, not as a multiplier.
- **B. M_X(t/a):** E[e^(t·aX)] = M_X(at), not M_X(t/a).
- **C. M_X(t)^a:** That would be the MGF of a sum of a copies, not a scaled variable.

### E089 · L1 · No MGF · Theory §2.8

Which of these distributions has no moment generating function on any interval around 0?

- A. the Cauchy distribution
- B. the Poisson distribution
- C. the Bernoulli distribution
- D. the normal distribution

**Answer: A**

**Why A is correct.** The Cauchy tail is too heavy for E[e^(tX)] to be finite for any t ≠ 0.

**Why the others are wrong.**
- **B. the Poisson distribution:** The Poisson MGF exists for all t.
- **C. the Bernoulli distribution:** A bounded variable has an MGF for all t.
- **D. the normal distribution:** The normal MGF exp(μt + σ²t²/2) exists for all t.

### E090 · L2 · Where the exponential MGF exists · Theory §2.8

The MGF of an exponential with rate λ is λ/(λ − t). For which t is it valid?

- A. only t = 0
- B. t > λ
- C. all real t
- D. t < λ

**Answer: D**

**Why D is correct.** E[e^(tX)] = ∫ e^(tx)λe^(−λx) dx is finite only when t < λ.

**Why the others are wrong.**
- **A. only t = 0:** It exists on the whole interval t < λ, which includes values around 0.
- **B. t > λ:** For t > λ the integral diverges.
- **C. all real t:** The expression blows up as t approaches λ and is infinite beyond it.

### E091 · L1 · Markov's condition · Theory §2.9

Markov's inequality P(X ≥ a) ≤ E[X]/a requires what assumption?

- A. X is symmetric.
- B. X is non-negative.
- C. X has finite variance.
- D. X is normal.

**Answer: B**

**Why B is correct.** The proof uses a · 1{X ≥ a} ≤ X, which needs X ≥ 0.

**Why the others are wrong.**
- **A. X is symmetric.:** Symmetry is not required.
- **C. X has finite variance.:** Only the mean is needed.
- **D. X is normal.:** Markov holds for any non-negative distribution.

### E092 · L1 · Chebyshev for two sigma · Theory §2.9

What does Chebyshev's inequality guarantee for P(|X − μ| ≥ 2σ)?

- A. at most 1/4
- B. exactly 0.05
- C. at most 1/2
- D. at most 1/16

**Answer: A**

**Why A is correct.** P(|X − μ| ≥ kσ) ≤ 1/k² gives 1/4 for k = 2.

**Why the others are wrong.**
- **B. exactly 0.05:** Chebyshev gives an upper bound, not an exact value.
- **C. at most 1/2:** That is the bound for k = √2.
- **D. at most 1/16:** That would be 1/k⁴.

### E093 · L2 · Markov numeric · Theory §2.9

X ≥ 0 has mean 10. What does Markov say about P(X ≥ 50)?

- A. at most 0.5
- B. exactly 0.2
- C. at most 5
- D. at most 0.2

**Answer: D**

**Why D is correct.** P(X ≥ 50) ≤ 10/50 = 0.2.

**Why the others are wrong.**
- **A. at most 0.5:** That would be E[X]/20.
- **B. exactly 0.2:** Markov gives only an upper bound.
- **C. at most 5:** A probability cannot exceed 1; the bound is 10/50.

### E094 · L2 · Jensen with the log · Theory §2.9

ln is concave. What does Jensen's inequality give for a positive random variable X?

- A. E[ln X] = E[X] − 1
- B. E[ln X] ≤ ln E[X]
- C. E[ln X] = ln E[X]
- D. E[ln X] ≥ ln E[X]

**Answer: B**

**Why B is correct.** For a concave function the average of the function is at most the function of the average.

**Why the others are wrong.**
- **A. E[ln X] = E[X] − 1:** That is not a valid identity.
- **C. E[ln X] = ln E[X]:** Equality holds only when X is constant.
- **D. E[ln X] ≥ ln E[X]:** That is the inequality for a convex function.

### E095 · L2 · Chernoff versus Chebyshev · Theory §2.9

For a light-tailed variable, how does a Chernoff bound typically compare with Chebyshev's bound far out in the tail?

- A. Chernoff decays exponentially; Chebyshev only polynomially.
- B. They are identical in the far tail.
- C. Chernoff always requires a symmetric distribution.
- D. Chebyshev is much tighter for such variables.

**Answer: A**

**Why A is correct.** Using the MGF captures exponentially fast tail decay, which Chebyshev's second-moment bound cannot.

**Why the others are wrong.**
- **B. They are identical in the far tail.:** Chebyshev decays only like 1/k², Chernoff exponentially.
- **C. Chernoff always requires a symmetric distribution.:** Chernoff needs only a finite MGF, not symmetry.
- **D. Chebyshev is much tighter for such variables.:** Chernoff uses the whole MGF, so it is far tighter for light tails.

### E096 · L2 · Inverse transform · Theory §2.10

U is Uniform(0, 1) and F is a continuous, strictly increasing CDF. What is the distribution of F⁻¹(U)?

- A. Uniform(0, 1)
- B. It has CDF F.
- C. It cannot be determined.
- D. Normal with mean 0

**Answer: B**

**Why B is correct.** The inverse-CDF method turns uniform numbers into draws from F.

**Why the others are wrong.**
- **A. Uniform(0, 1):** That is the distribution of U itself, and of F(X) for X with CDF F.
- **C. It cannot be determined.:** P(F⁻¹(U) ≤ x) = P(U ≤ F(x)) = F(x).
- **D. Normal with mean 0:** It has the distribution F, whatever F is.

### E097 · L2 · Simulating an exponential · Theory §2.10

U is Uniform(0, 1). Which transformation gives an Exponential(λ) variable?

- A. λU
- B. ln(U)/λ
- C. −ln(U)/λ
- D. e^(−λU)

**Answer: C**

**Why C is correct.** P(−ln(U)/λ > y) = P(U < e^(−λy)) = e^(−λy).

**Why the others are wrong.**
- **A. λU:** That is uniform on (0, λ), not exponential.
- **B. ln(U)/λ:** That is negative; an exponential is positive.
- **D. e^(−λU):** That is a function on (e^(−λ), 1), not an exponential.

### E098 · L2 · Maximum of uniforms · Theory §2.10

U₁, U₂, U₃ are iid Uniform(0, 1). What is the expected maximum?

- A. 0.75
- B. 0.67
- C. 0.25
- D. 0.5

**Answer: A**

**Why A is correct.** E[max] = n/(n + 1) = 3/4.

**Why the others are wrong.**
- **B. 0.67:** That is 2/3, not n/(n + 1) = 3/4.
- **C. 0.25:** That is the expected minimum, 1/(n + 1).
- **D. 0.5:** That is the mean of a single uniform.

### E099 · L1 · Lognormal · Theory §2.10

If Z is normal, what is the distribution of e^Z called?

- A. Cauchy
- B. lognormal
- C. Poisson
- D. exponential

**Answer: B**

**Why B is correct.** A variable whose logarithm is normal is lognormal.

**Why the others are wrong.**
- **A. Cauchy:** A Cauchy is the ratio of two normals.
- **C. Poisson:** A Poisson is a discrete count distribution.
- **D. exponential:** An exponential is a different distribution with density λe^(−λx).

### E100 · L2 · Linear map of a normal · Theory §2.10

X ~ N(2, 9) (second parameter is the variance). What is the distribution of Y = −X + 1?

- A. N(−1, 3)
- B. N(−1, 9)
- C. N(3, 9)
- D. N(−1, −9)

**Answer: B**

**Why B is correct.** E[Y] = −2 + 1 = −1 and Var(Y) = (−1)² × 9 = 9, and a linear map of a normal is normal.

**Why the others are wrong.**
- **A. N(−1, 3):** That uses the standard deviation 3 where the variance 9 is needed.
- **C. N(3, 9):** The mean of Y is −2 + 1 = −1; a shift of +1 is applied after the sign flip.
- **D. N(−1, −9):** A variance cannot be negative; Var(−X) = (−1)²Var(X) = 9.

---

## Answer key

| ID | Ans | ID | Ans | ID | Ans | ID | Ans | ID | Ans |
|---|---|---|---|---|---|---|---|---|---|
| E001 | B | E002 | D | E003 | A | E004 | A | E005 | C |
| E006 | B | E007 | D | E008 | D | E009 | C | E010 | A |
| E011 | D | E012 | A | E013 | B | E014 | B | E015 | C |
| E016 | A | E017 | D | E018 | B | E019 | C | E020 | A |
| E021 | B | E022 | B | E023 | A | E024 | A | E025 | D |
| E026 | C | E027 | C | E028 | A | E029 | A | E030 | C |
| E031 | A | E032 | C | E033 | C | E034 | D | E035 | B |
| E036 | A | E037 | C | E038 | A | E039 | B | E040 | D |
| E041 | B | E042 | B | E043 | C | E044 | D | E045 | B |
| E046 | A | E047 | A | E048 | C | E049 | C | E050 | C |
| E051 | D | E052 | B | E053 | B | E054 | D | E055 | B |
| E056 | D | E057 | C | E058 | D | E059 | C | E060 | B |
| E061 | A | E062 | D | E063 | D | E064 | D | E065 | D |
| E066 | D | E067 | C | E068 | D | E069 | C | E070 | D |
| E071 | B | E072 | C | E073 | A | E074 | A | E075 | A |
| E076 | D | E077 | B | E078 | C | E079 | B | E080 | C |
| E081 | A | E082 | C | E083 | C | E084 | D | E085 | B |
| E086 | A | E087 | C | E088 | D | E089 | A | E090 | D |
| E091 | B | E092 | A | E093 | D | E094 | B | E095 | A |
| E096 | B | E097 | C | E098 | A | E099 | B | E100 | B |

*Answer-position balance: {'A': 25, 'B': 25, 'C': 25, 'D': 25}.*
