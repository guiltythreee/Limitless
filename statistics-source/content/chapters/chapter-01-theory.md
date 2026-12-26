# Statistics · Chapter 1 — Descriptive Statistics and Heavy Tails

**Limitless Statistics Archive · Part I: Foundations (how data behaves)**

Chapter 1 builds the vocabulary of the whole course from the bottom up. Every later chapter (estimation, testing, regression, time series, risk) is built on the handful of summaries defined here: where the data sits, how spread out it is, what shape it has, how two variables move together, and how a summary can mislead you.

**How to read this chapter.** Read §1.1 to §1.12 in order. Each section ends with a **Quant lens** box showing where the idea shows up in finance. Every problem and every MCQ solution in this chapter names the section you should re-read (for example "Theory §1.3").

**Conventions used throughout.**
- Data: x₁, x₂, …, xₙ (n numbers).
- Sample mean: x̄. Sample variance: s² (divide by n−1). Population variance: σ² (divide by N).
- "Quartile" always means the **linear-interpolation convention** of §1.4 unless a problem says otherwise.
- "Kurtosis" in the formulas means the raw fourth standardised moment; **excess kurtosis** subtracts 3.

---

## 1.1 Data, populations and samples

**Types of data.** Before computing anything, ask what kind of numbers you have, because the type decides which summaries make sense.

| Type | What it means | Example | Sensible summaries |
|---|---|---|---|
| Nominal | Labels, no order | sector: tech, energy, banks | counts, mode |
| Ordinal | Ordered labels, gaps not meaningful | credit rating AAA > AA > A | median, quantiles |
| Interval | Ordered, gaps meaningful, zero arbitrary | temperature in °C | mean, sd |
| Ratio | Interval plus a true zero | price, volume, return amount | mean, sd, ratios, geometric mean |

Data can also be **discrete** (counts: number of trades) or **continuous** (measured: a price or a time).

**Population versus sample.** The **population** is everything you want to know about; the **sample** is the part you actually observed. A number that describes the population is a **parameter** (μ, σ²). A number computed from the sample is a **statistic** (x̄, s²). Statistics is the art of using statistics to learn about parameters.

> **Analogy.** Tasting a spoonful of soup. The pot is the population, the spoonful is the sample, the saltiness of the spoonful is a statistic, and the saltiness of the whole pot is the parameter. If you did not stir the pot, the spoonful lies to you. That is the whole subject of §1.11.

**Quant lens.** The returns you downloaded are one sample from a process that keeps running. The "population" is the process itself, including the days that have not happened yet. A backtest is a statistic, not a parameter.

---

## 1.2 Measures of location: where is the data?

**Mean.** x̄ = (x₁ + … + xₙ) / n.

**Median.** Sort the data. If n is odd it is the middle value. If n is even it is the average of the two middle values.

**Mode.** The most frequent value (a data set can have several, or none worth naming).

**Weighted mean.** If value xᵢ carries weight wᵢ ≥ 0 with Σwᵢ = 1, then the weighted mean is Σ wᵢxᵢ. A course grade and a portfolio return are both weighted means. If the weights do not add to 1, divide by Σwᵢ.

**Trimmed mean.** Drop the smallest and largest α fraction of the data, then average the rest.

### Three facts that explain almost everything

**Fact 1 (balance point).** Σ(xᵢ − x̄) = 0. The mean is the point where the deviations on the left exactly cancel the deviations on the right, like the pivot of a seesaw. *Proof:* Σxᵢ − n x̄ = n x̄ − n x̄ = 0.

**Fact 2 (the mean and the median are both "best" centres, for different definitions of best).**
- The mean minimises the **sum of squared** deviations: f(c) = Σ(xᵢ − c)² is smallest at c = x̄. (Differentiate: f′(c) = −2Σ(xᵢ − c) = 0 gives c = x̄.)
- The median minimises the **sum of absolute** deviations: g(c) = Σ|xᵢ − c|. If n = 2m + 1, the unique minimiser is the middle order statistic x₍ₘ₊₁₎. If n = 2m, every c in the interval [x₍ₘ₎, x₍ₘ₊₁₎] minimises g; the conventional sample median (the average of the two middle values) is one such minimiser. To see why, moving c right decreases the distances to observations on its right and increases those on its left; the balance changes sign at the middle order statistic, or across the whole middle interval when n is even.

**Fact 3 (linearity).** If yᵢ = a·xᵢ + b, then ȳ = a·x̄ + b and median(y) = a·median(x) + b for a > 0. Changing units changes the mean exactly the way it changes each value.

### Outliers and skew

The mean uses the *size* of every value, so one huge value drags it. The median uses only the *order*, so it ignores how far the largest value is. For data with a long right tail (such as incomes or loss sizes) we usually see **mean > median**; with a long left tail, **mean < median**. This is a tendency, not a theorem (§1.5).

**Worked example.** Data: 4, 7, 5, 6, 5, 48, 9. The sum is 84, so x̄ = 12. Sorted: 4, 5, 5, 6, 7, 9, 48, so the median is 6 and the mode is 5. The single value 48 pulls the mean to twice the median. Replace 48 by 480: the median is still 6, the mean becomes 516/7 ≈ 73.7.

**Quant lens.** "Average loss" is dominated by rare disasters, while the "typical day" is the median. Risk reports quote both, for exactly this reason.

---

## 1.3 Measures of spread: how far from the centre?

**Range** = max − min. Simple, but it depends on only two values.

**Deviations.** dᵢ = xᵢ − x̄. They sum to zero (Fact 1), so averaging them tells us nothing. We need to stop the plus and minus signs from cancelling. Two honest ways: square them, or take absolute values.

**Variance and standard deviation.**
- Population (you have all N values): σ² = (1/N) Σ(xᵢ − μ)².
- Sample (you have n values from a bigger population): **s² = (1/(n−1)) Σ(xᵢ − x̄)²**.
- Standard deviation: s = √s². It is in the same units as the data; the variance is in squared units.

**Computational form.** Σ(xᵢ − x̄)² = Σxᵢ² − n x̄². This is convenient by hand, but it can be numerically dangerous on a computer (§1.7).

**Why divide by n−1? (bottom-up explanation).**
1. The true spread is measured from the true centre μ. We do not know μ, so we measure from x̄.
2. But x̄ is *chosen from this very sample* to sit in the middle of it. Fact 2 says x̄ makes Σ(xᵢ − c)² as small as possible. So the data are always, on average, a little closer to x̄ than to the real μ, and dividing by n would under-estimate the true variance.
3. The deviations d₁, …, dₙ also satisfy one built-in constraint, Σdᵢ = 0, so only n−1 of them carry independent information ("n−1 degrees of freedom").
4. Dividing by n−1 exactly repairs the shortfall: E[s²] = σ² (proved in problem B02). This is **Bessel's correction**.

> For huge samples n and n−1 barely differ. For n = 5 the difference is 25%.

**Effect of changing the data.** If yᵢ = a·xᵢ + b, then Var(y) = a² Var(x) and sd(y) = |a| sd(x). Shifting by b changes nothing about spread; scaling by a scales sd by |a|.

**Median absolute deviation (MAD).** MAD = median of |xᵢ − median(x)|. It is the robust cousin of the standard deviation (§1.10).

**Coefficient of variation.** CV = s / x̄ (for positive data). It expresses spread relative to size, so a spread of 2 on a mean of 10 and a spread of 20 on a mean of 100 are comparable.

**Quant lens.** The standard deviation of returns is called **volatility**. It is the most-quoted risk number in finance.

---

## 1.4 Quantiles, percentiles and the box plot

**Idea.** The p-quantile is a value with a fraction p of the data at or below it. The median is the 0.5-quantile. Quartiles are the 0.25, 0.5 and 0.75 quantiles (Q1, Q2, Q3). Percentiles use the scale 0 to 100.

**The convention problem.** With a finite sample there is no unique answer: Q1 of 8 numbers lies "between" values, and software packages disagree. This chapter's default is **linear interpolation**:

1. Sort the data: x₍₁₎ ≤ … ≤ x₍ₙ₎.
2. The p-quantile sits at position h = 1 + p(n−1).
3. If h is not a whole number, interpolate between the neighbouring sorted values: x₍⌊h⌋₎ + (h − ⌊h⌋)(x₍⌊h⌋+1₎ − x₍⌊h⌋₎).

(This is the default of NumPy, R "type 7" and Excel's QUARTILE.INC.) Other conventions, such as Tukey's hinges (median of each half) or R "type 6", can give different quartiles. Problem C09 shows how this can change which points are called outliers. In an exam, always state the convention.

**Interquartile range and the box plot.** IQR = Q3 − Q1. Tukey's **fences** are Q1 − 1.5·IQR and Q3 + 1.5·IQR. A point outside the fences is flagged as a **potential outlier** (flagged, not automatically wrong). A **five-number summary** is (min, Q1, median, Q3, max).

**z-score.** z = (x − x̄)/s says "how many standard deviations above the mean". It lets you compare values from different scales: an 82 on a hard exam can be better than a 90 on an easy one. If you standardise a whole data set, the new data has mean 0 and sd 1.

**Percentile rank.** The percentile rank of a value is the percentage of the data at or below it.

**Quant lens.** **Value at Risk** (VaR) at 99% is simply a quantile of the loss distribution: the loss exceeded on only 1% of days.

---

## 1.5 Shape: skewness, kurtosis and Chebyshev

**Standardised moments.** Let m_k = (1/n) Σ(xᵢ − x̄)^k be the k-th central moment. Then:
- **Skewness** g₁ = m₃ / m₂^(3/2). Positive: long right tail. Negative: long left tail. Zero for symmetric data.
- **Kurtosis** = m₄ / m₂². **Excess kurtosis** g₂ = kurtosis − 3.

> A normal distribution has skewness 0 and kurtosis 3 (excess 0). **Positive excess kurtosis** means the fourth central moment, after standardising by the variance squared, is greater than the normal value. It signals greater weight in large deviations in this fourth-moment sense, but it does **not** by itself guarantee both a sharper central peak and heavier asymptotic tails. Those are separate features of a distribution and should be checked from its density or tail probabilities. Financial-return samples often show positive excess kurtosis, but finite-sample estimates are sensitive to extreme observations.

For a concrete warning, let X take values 0, √10 and −√10 with probabilities 0.9, 0.05 and 0.05. Then E[X] = 0, Var(X) = 1 and E[X⁴] = 10, so its kurtosis is 10 and its excess kurtosis is 7. Yet X is bounded: it has no observations beyond ±√10. This shows why a fourth-moment summary alone cannot establish asymptotic tail behaviour or the shape of the central peak.

Skewness and kurtosis are dominated by the largest deviations (cubed and raised to the fourth power), so one extreme point can move them a lot.

**Chebyshev's inequality (for any distribution).** For any k > 1, **at most 1/k² of the data lies k or more standard deviations from the mean**; equivalently at least 1 − 1/k² lies within kσ. So at least 75% lies within 2σ and at least 88.9% within 3σ, whatever the shape. It is a *guarantee*, so it is loose: a normal distribution has 95.4% within 2σ and 99.7% within 3σ (the **empirical rule**).

**Mean versus median as a skew hint.** For a unimodal distribution the order is often mean > median > mode under right skew. It is a rule of thumb: counter-examples exist.

**Quant lens.** Chebyshev is the honest answer to "what if returns are not normal": the guarantee still holds, only weaker.

---

## 1.6 Two variables: covariance and correlation

**Covariance.** For pairs (xᵢ, yᵢ): s_xy = (1/(n−1)) Σ(xᵢ − x̄)(yᵢ − ȳ). It is positive when x and y tend to be above their means together, negative when one is above while the other is below.

**Correlation.** r = s_xy / (s_x s_y). It is covariance without units.

**Properties.**
1. −1 ≤ r ≤ 1 (Cauchy–Schwarz).
2. r = ±1 exactly when the points lie on a straight line.
3. r is unchanged by x → a x + b, y → c y + d when a, c have the same sign (it flips sign if exactly one is negative). Units do not matter.
4. r² is the fraction of the variance of y "explained" by a straight-line fit on x (Chapter 14).
5. **Variance of a combination:** Var(aX + bY) = a² Var(X) + b² Var(Y) + 2ab Cov(X, Y). This is the formula behind portfolio risk.

**Three warnings.**
- **Zero correlation does not mean independence.** Correlation sees only *straight-line* association. If X is symmetric about 0 and Y = X², then Cov(X, Y) = 0 even though Y is a function of X (problem B11).
- **Correlation does not mean causation.** A third variable can drive both.
- **A single number hides the picture.** **Anscombe's quartet** is four data sets with the same means, variances, correlation (≈ 0.816) and regression line, yet they look completely different when plotted: a clean line, a curve, a line with one outlier, and a vertical stack with one lever point (problem B06). Always plot your data.

**Quant lens.** Diversification works because correlations between assets are below 1. The same formula in point 5 shows why correlations rise in a crisis and the benefit disappears.

---

## 1.7 Combining and updating summaries

**Pooling groups.** Suppose group g has nᵍ points, mean x̄ᵍ and (population) variance σᵍ². The total count is N = Σnᵍ.
- **Pooled mean:** x̄ = Σ nᵍ x̄ᵍ / N. (A *weighted* mean. The simple average of the group means is wrong unless the groups have equal sizes.)
- **Law of total variance:**

  **Total variance = average within-group variance + variance of the group means**
  σ² = Σ (nᵍ/N) σᵍ² + Σ (nᵍ/N)(x̄ᵍ − x̄)².

  The first term is *within* spread, the second is *between* spread. Two groups with small spreads can still produce a large total spread if their means are far apart (problems B04, C04).

**Simpson's paradox.** A trend that appears in every subgroup can **reverse** when the groups are combined, because the subgroups have different sizes. Whenever a comparison is made after pooling, ask: "do the groups differ in how often they were assigned?" (problems B07, C11).

**Running mean and variance (Welford's method).** To process a data stream without storing it, keep three numbers: the count n, the mean x̄ₙ and M₂ = Σ(xᵢ − x̄ₙ)². When a new value x arrives:
- n ← n + 1
- δ = x − x̄ (using the old mean)
- x̄ ← x̄ + δ/n
- M₂ ← M₂ + δ·(x − x̄) (using the *new* mean)

Then s² = M₂/(n−1) (problem B05).

**Numerical warning.** The shortcut Σx² − n x̄² subtracts two huge, almost equal numbers when the data have a big mean and a tiny spread; the result can lose all its precision or even come out negative (problem C05). Welford's update, or subtracting a constant from all the data first (variance does not change under a shift), avoids this.

---

## 1.8 Beyond the arithmetic mean

**Geometric mean.** For positive values: GM = (x₁x₂⋯xₙ)^(1/n). It is the right average for **growth factors**: if an investment grows by factors g₁, …, g_T, the *constant* growth factor with the same final result is the geometric mean of the gᵢ.

**Harmonic mean.** HM = n / (1/x₁ + … + 1/xₙ). It is the right average for **rates measured over equal distances or equal amounts**: average speed over a round trip, or the average price/earnings ratio of equal money invested in several stocks (because earnings yields 1/PE are what average).

**Ordering (HM ≤ GM ≤ AM).** For positive numbers, HM ≤ GM ≤ AM, with equality only if all values are equal. For two numbers a, b: AM − GM = (√a − √b)²/2 ≥ 0 (problem B15).

**Which mean?** Add things → arithmetic. Multiply growth → geometric. Rates over equal distances → harmonic.

**Ratio of means ≠ mean of ratios.** The overall defect rate of two factories is the total defects over the total output, not the average of their two rates unless their outputs are equal (problem B18).

---

## 1.9 The empirical CDF

**Definition.** The empirical cumulative distribution function is Fₙ(t) = (number of xᵢ ≤ t) / n. It is a staircase that starts at 0, jumps by 1/n at each data point (by k/n at a value repeated k times) and ends at 1.

**Reading it.** Fₙ(t) answers "what fraction of the data is at or below t?" (percentile rank). Reading it backwards gives quantiles: the median is where the staircase first reaches 0.5.

**It estimates the true CDF F.** If the data are independent draws from F, then for each fixed t: E[Fₙ(t)] = F(t) and Var(Fₙ(t)) = F(t)(1 − F(t))/n, since n·Fₙ(t) counts successes in n trials. Two stronger facts:
- **Glivenko–Cantelli:** the largest gap sup |Fₙ − F| tends to 0 as n grows.
- **Dvoretzky–Kiefer–Wolfowitz (DKW):** P( sup|Fₙ − F| > ε ) ≤ 2e^(−2nε²) for every n.

DKW lets you say how large a sample must be before the whole empirical curve is within ε of the truth (problem C18).

---

## 1.10 Robust statistics

**Idea.** A statistic is **robust** if a few bad data points cannot ruin it. The **breakdown point** is the smallest fraction of the data you can replace by arbitrary values before the statistic can be made arbitrarily wrong.

| Statistic | Breakdown point |
|---|---|
| Mean | 0 (one bad point is enough) |
| Standard deviation | 0 |
| α-trimmed mean | α |
| Median | 50% |
| MAD | 50% |
| IQR | 25% |

**Winsorising.** Instead of dropping the extreme α fraction, replace it by the nearest kept value.

**Scaled MAD.** For normally distributed data, MAD ≈ 0.6745 σ (because the 75th percentile of the standard normal is 0.6745). So **σ̂ = 1.4826 × MAD** is a robust estimate of σ (problem C16).

**When to use which.** Clean, roughly bell-shaped data: mean and sd are efficient. Data with outliers or heavy tails: median and MAD. A big gap between the two answers is itself a warning sign.

**Quant lens.** Bad ticks, fat-finger trades and crash days are why practitioners winsorise returns before estimating volatility.

---

## 1.11 When the sample lies: bias

**Survivorship bias.** If only the survivors are observed, the sample is not representative. During World War II, damage on returning bombers was concentrated on the wings and fuselage. Abraham Wald's insight: those were the places a plane could be hit and still return, so the *missing* planes were the ones hit in the engines. The right place to add armour is where the survivors are **not** hit (problem B08).

**Size-biased sampling (three famous paradoxes with one cause).** If an item is sampled with probability proportional to its size X, the average size you see is
 **E[X²] / E[X] ≥ E[X]**,
because E[X²] − (E[X])² = Var(X) ≥ 0. The sampled average equals the true average only when there is no variation at all. Examples:
- **Class-size paradox.** A university's *average class size* is small, but the *average class size experienced by students* is larger, because big classes contain more students (problems B09, C13).
- **Friendship paradox.** Your friends have, on average, more friends than you do, because people with many friends appear in more friend lists (problem B10).
- **Inspection paradox.** If you arrive at a random time, you are more likely to land in a long gap between buses, so the gap you see is longer than the typical gap, and the average wait is more than half the average gap (problem C12).

**Quant lens.** A fund database that deletes funds that closed makes past performance look better than it was. Backtests that only use stocks that exist today have the same flaw.

---

## 1.12 Returns, volatility and heavy tails (quant lens)

**Simple return.** From price Pₜ₋₁ to Pₜ: Rₜ = Pₜ/Pₜ₋₁ − 1.

**Log return.** rₜ = ln(Pₜ/Pₜ₋₁). Facts:
- **Log returns add over time:** r₁ + r₂ + … + r_T = ln(P_T/P₀). Simple returns multiply: (1 + R₁)(1 + R₂)⋯ = P_T/P₀.
- For small returns, r ≈ R (since ln(1 + R) ≈ R − R²/2).
- A +10% followed by −10% is **not** back to start: 1.1 × 0.9 = 0.99.

**Volatility drag.** The arithmetic mean of simple returns overstates the actual growth rate. For a long run of returns with mean μ and variance σ², the geometric (actual compound) growth rate is approximately **μ − σ²/2** (problems B17, C14). Risk costs you growth.

**Annualising (the √t rule).** If daily log returns are uncorrelated with the same variance σ_d², the variance of the sum of T days is Tσ_d². So
 **volatility over T days = σ_d √T**, and annual volatility ≈ σ_d √252 (252 trading days).
The mean scales with T, the volatility with √T. If returns are autocorrelated, the rule breaks (problem C15).

**Sharpe ratio (first look).** (mean excess return)/(volatility), annualised by multiplying the daily ratio by √252 (problems A15, B16).

**Heavy tails.** Real returns have **excess kurtosis > 0** and occasional moves of 5 or more standard deviations that a normal model calls "once in a million years". Two consequences:
- The **sample standard deviation is an unreliable measure of spread** when tails are heavy, because it is dominated by a few huge observations.
- In the extreme case of the **Cauchy distribution**, the mean *does not exist*. The average of n independent Cauchy values is itself exactly Cauchy, with the same spread, so more data never helps (problem C08).

The lognormal distribution, the usual model for prices, is skewed and heavy-tailed even when the log returns are perfectly normal (problem C07).

---

## Formula sheet (Chapter 1)

| Quantity | Formula |
|---|---|
| Sample mean | x̄ = Σxᵢ / n |
| Sample variance | s² = Σ(xᵢ − x̄)² / (n−1) = (Σxᵢ² − n x̄²)/(n−1) |
| Population variance | σ² = Σ(xᵢ − μ)² / N |
| Linear change y = a x + b | ȳ = a x̄ + b, s_y = \|a\| s_x |
| z-score | z = (x − x̄)/s |
| Quantile position (linear) | h = 1 + p(n−1) |
| IQR, fences | Q3 − Q1; Q1 − 1.5 IQR, Q3 + 1.5 IQR |
| Skewness, kurtosis | m₃/m₂^(3/2), m₄/m₂² (excess = −3) |
| Chebyshev | P(\|X − μ\| ≥ kσ) ≤ 1/k² |
| Covariance, correlation | s_xy = Σ(xᵢ−x̄)(yᵢ−ȳ)/(n−1), r = s_xy/(s_x s_y) |
| Var(aX + bY) | a²Var X + b²Var Y + 2ab Cov(X,Y) |
| Pooled mean | Σ nᵍ x̄ᵍ / N |
| Total variance | within-average + between-variance |
| Welford update | δ = x − x̄; x̄ ← x̄ + δ/n; M₂ ← M₂ + δ(x − x̄_new) |
| GM, HM | (Πxᵢ)^(1/n), n / Σ(1/xᵢ); HM ≤ GM ≤ AM |
| Fₙ(t) moments | E = F(t), Var = F(1−F)/n |
| DKW | P(sup\|Fₙ − F\| > ε) ≤ 2e^(−2nε²) |
| Scaled MAD | σ̂ = 1.4826 · MAD |
| Size-biased mean | E[X²]/E[X] |
| Log return, drag | r = ln(Pₜ/Pₜ₋₁); g ≈ μ − σ²/2 |
| Volatility scaling | σ_T = σ_d √T (uncorrelated returns) |

## Tool choice: which summary should I use?

| Situation | Use | Why |
|---|---|---|
| Clean, symmetric data | mean and standard deviation | most efficient |
| Skewed or outlier-prone data | median and IQR (or MAD) | not dragged by the tail |
| Growth factors or compounded returns | geometric mean, log returns | they multiply |
| Rates over equal distances / equal amounts | harmonic mean | rates are inverses |
| Comparing different scales | z-scores or CV | removes units |
| Comparing groups of different size | weighted (pooled) mean | sizes matter |
| Two variables | scatter plot first, then correlation | r hides shape |
| Streaming data | Welford update | one pass, stable |
| Heavy tails suspected | quantiles, robust scale, kurtosis | sd is unreliable |

## Common traps

1. Dividing by n when the problem is about a sample (use n−1), or by n−1 when you hold the whole population.
2. Averaging group means without weights.
3. Averaging percentages or rates instead of pooling the counts.
4. Averaging returns arithmetically over many periods and calling it growth.
5. Believing r = 0 means no relationship.
6. Using "the" quartile without stating the convention.
7. Taking the standard deviation of daily returns and multiplying by 252 instead of √252.
8. Treating a flagged outlier as an error. Flagging is a question, not an answer.
9. Trusting a sample that was filtered by survival or size.
10. Forgetting that the mean and the standard deviation can fail to exist or be unstable for heavy-tailed data.

## Problem map

| Section | Long problems | Practice tier |
|---|---|---|
| 1.2 Location | A01, A05, A08, A09, A10, B03 | A, B |
| 1.3 Spread | A02, A03, A15, A18, B01, B02, C03 | A, B, C |
| 1.4 Quantiles | A04, A17, C09 | A, C |
| 1.5 Shape | A12, A13, B13, C01, C02, C17 | A, B, C |
| 1.6 Two variables | A11, B06, B11, B12, C06, C10 | A, B, C |
| 1.7 Combining | B04, B05, B07, C04, C05, C11 | B, C |
| 1.8 Other means | A06, A07, B15, B18 | A, B |
| 1.9 ECDF | A14, C18 | A, C |
| 1.10 Robust | B14, C16 | B, C |
| 1.11 Bias | B08, B09, B10, C12, C13 | B, C |
| 1.12 Returns and tails | A16, B16, B17, C07, C08, C14, C15 | A, B, C |
