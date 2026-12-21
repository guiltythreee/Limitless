# Statistics · Chapter 1 — Long Problems (54)

**Descriptive Statistics and Heavy Tails · Limitless Statistics Archive**

Three tiers, 18 problems each:
- **Tier A (warm-up, classics):** one idea, a few steps. Difficulty L2–L3.
- **Tier B (core):** proofs, multi-step work, the famous paradoxes. Difficulty L3–L4.
- **Tier C (challenge):** derivations, sharp bounds and quant applications. Difficulty L4–L5.

**How to use the hint ladder.** Attempt the problem first. If stuck, open *Hint 1* only, try again, then *Hint 2*, then *Hint 3*. The full solution, with the theory section to re-read, is in `chapter-01-problem-solutions.md`. Every numerical answer in the solutions was checked by code.

**Conventions.** Quartiles use linear interpolation (Theory §1.4) unless stated. "Sample variance" divides by n−1. Standard deviations are sample standard deviations unless a problem says "population".

---

## Tier A — Warm-up and classics

### STAT1-A01 · Location and outliers · L2 · Theory §1.2
Monthly sales (thousand units) in seven months: 4, 7, 5, 6, 5, 48, 9.
(a) Find the mean, median and mode.
(b) The value 48 turns out to be 480 (a typing slip). Which of the three summaries change, and to what?
(c) Which summary would you report as the "typical month", and why?

- *Hint 1:* Sort the data before looking for the median and mode.
- *Hint 2:* The mean uses the size of every value; the median uses only their order.
- *Hint 3:* For (b), only one of the three summaries uses the actual size of the largest value.

### STAT1-A02 · Sample versus population variance · L2 · Theory §1.3
(a) For the sample 3, 7, 7, 19, find the sample variance and standard deviation.
(b) For the eight values 2, 4, 4, 4, 5, 5, 7, 9, compute the variance first treating them as the whole population (divide by N), then as a sample (divide by n−1). Explain in words why the second answer is larger.

- *Hint 1:* Find the mean first, then list the deviations xᵢ − x̄ and square them.
- *Hint 2:* Both versions use the same sum of squared deviations; only the divisor differs.
- *Hint 3:* Think about which divisor is smaller, and why the sample's own mean makes deviations look too small.

### STAT1-A03 · Changing units · L2 · Theory §1.2–1.3
Daily temperatures at a site have mean 20 °C and standard deviation 4 °C.
(a) Using F = 1.8C + 32, find the mean and the standard deviation in °F.
(b) A reading of 28 °C is how many standard deviations above the mean? Compute this in °C and again in °F. What do you notice?

- *Hint 1:* A shift changes the mean but not the spread. A multiplication changes both.
- *Hint 2:* In °F the reading is 1.8 × 28 + 32.
- *Hint 3:* z-scores are about "how many sds", so units should cancel.

### STAT1-A04 · Quartiles and outlier fences · L3 · Theory §1.4
Data (n = 10): 2, 4, 4, 5, 7, 8, 9, 10, 11, 31.
(a) Find Q1, the median and Q3 with the linear-interpolation convention.
(b) Find the IQR and Tukey's fences. Which values are flagged as potential outliers?
(c) State the five-number summary.

- *Hint 1:* The position of the p-quantile is h = 1 + p(n − 1).
- *Hint 2:* For Q1, h = 3.25, so go a quarter of the way from the 3rd to the 4th sorted value.
- *Hint 3:* Fences are Q1 − 1.5·IQR and Q3 + 1.5·IQR.

### STAT1-A05 · Weighted mean · L2 · Theory §1.2
A course grade is 20% assignments, 30% midterm and 50% final exam. A student scores 78, 85 and 90.
(a) Find the overall grade. Compare it with the plain average of the three scores.
(b) With the first two scores fixed at 78 and 85, what final-exam score is needed for an overall grade of 88?

- *Hint 1:* Weights must add to 1; multiply each score by its weight.
- *Hint 2:* The plain average gives each score equal importance, which is not the rule here.
- *Hint 3:* For (b), write the overall grade as 0.2·78 + 0.3·85 + 0.5·F and solve.

### STAT1-A06 · Average speed · L3 · Theory §1.8
(a) A car drives a route at 60 km/h and returns along the same route at 40 km/h. What is the average speed for the round trip?
(b) A three-leg journey with equal leg lengths is driven at 30, 60 and 90 km/h. What is the average speed?
(c) Why is the arithmetic mean the wrong tool here?

- *Hint 1:* Average speed = total distance ÷ total time.
- *Hint 2:* Call the one-way distance d and write each leg's time as d/speed.
- *Hint 3:* The result has the form n / Σ(1/vᵢ).

### STAT1-A07 · Up 50%, down 50% · L2 · Theory §1.8, §1.12
A fund gains 50% in year 1 and loses 50% in year 2.
(a) What is 100 worth after two years?
(b) What constant yearly growth factor gives the same result (the geometric mean)? Express it as a yearly percentage change.
(c) The arithmetic mean of +50% and −50% is 0%. Why is it misleading?

- *Hint 1:* Growth factors are 1.5 and 0.5, and they multiply.
- *Hint 2:* A constant factor g over two years gives g².
- *Hint 3:* Compare g with 1 to read the percentage.

### STAT1-A08 · What the mean and median minimise · L3 · Theory §1.2
Data: 1, 2, 6.
(a) Evaluate f(c) = Σ(xᵢ − c)² for c = 2, 3, 4.
(b) Evaluate g(c) = Σ|xᵢ − c| for c = 2, 3.
(c) Differentiate f to show which c minimises it.

- *Hint 1:* Just substitute the numbers; the mean is 3 and the median is 2.
- *Hint 2:* f′(c) = −2Σ(xᵢ − c).
- *Hint 3:* Set the derivative to zero and solve for c.

### STAT1-A09 · Linear changes of data · L2 · Theory §1.2–1.4
Data x: 2, 4, 6, 8, 10. Define y = 3x − 5.
(a) For x find the mean, sample standard deviation, IQR and MAD.
(b) For y find the same four quantities, using the linear-change rules, and confirm one directly.
(c) State the rule for each of the four.

- *Hint 1:* The mean of x is 6; the deviations are −4, −2, 0, 2, 4.
- *Hint 2:* A shift moves location summaries but not spread summaries.
- *Hint 3:* A scale factor of 3 multiplies every spread summary by |3|.

### STAT1-A10 · Combining class means · L2 · Theory §1.7
Class A has 40 students with mean mark 70; class B has 60 students with mean mark 80.
(a) What is the mean mark of all 100 students?
(b) Why is 75 wrong?
(c) What mean mark in class B would make the combined mean exactly 75?

- *Hint 1:* Total marks = size × mean for each class.
- *Hint 2:* Divide the grand total by 100.
- *Hint 3:* For (c), set (40·70 + 60·m)/100 = 75.

### STAT1-A11 · Computing a correlation · L3 · Theory §1.6
Five (x, y) pairs: (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).
(a) Find x̄, ȳ, the sample covariance, s_x, s_y and the correlation r.
(b) Give r² and interpret it.

- *Hint 1:* Make a table with xᵢ − x̄, yᵢ − ȳ and their products.
- *Hint 2:* Σ(xᵢ − x̄)² = 10 and Σ(yᵢ − ȳ)² = 6 here.
- *Hint 3:* r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √(Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)²), the n−1 cancels.

### STAT1-A12 · Reading skew · L3 · Theory §1.5
Data: 1, 2, 2, 3, 3, 3, 4, 10.
(a) Find mean, median and mode.
(b) Compute the skewness g₁ = m₃ / m₂^(3/2), where m_k uses divisor n.
(c) What does the sign of g₁ say, and is it consistent with (a)?

- *Hint 1:* The mean is 3.5.
- *Hint 2:* Cube the deviations (keep their signs!) and average.
- *Hint 3:* m₂ = 6.75 and m₃ = 31.5.

### STAT1-A13 · Chebyshev in use · L3 · Theory §1.5
A data set has mean 50 and standard deviation 5. Nothing is known about its shape.
(a) At least what fraction of the data lies between 40 and 60?
(b) At most what fraction lies outside (35, 65)?
(c) If the data were normal, what fraction would lie in (40, 60)? Compare with (a).

- *Hint 1:* Express 10 and 15 as multiples of the sd.
- *Hint 2:* The guarantee is 1 − 1/k² inside, or at most 1/k² outside.
- *Hint 3:* For (c), the interval is mean ± 2 sd.

### STAT1-A14 · The empirical CDF · L2 · Theory §1.9
Data: 3, 1, 4, 1, 5.
(a) Write Fₙ(t) as a table for t = 0, 1, 2, 3, 4, 5.
(b) Find Fₙ(2.5).
(c) Read off the sample median from the staircase.

- *Hint 1:* Sort: 1, 1, 3, 4, 5; each point carries probability 1/5.
- *Hint 2:* The repeated value 1 makes a jump of 2/5.
- *Hint 3:* The median is where the staircase first reaches 0.5.

### STAT1-A15 · Comparing risk · L3 · Theory §1.3, §1.12
Asset A has annual mean return 8% and volatility 12%. Asset B has mean 5% and volatility 6%. The risk-free rate is 2%.
(a) Compute the coefficient of variation of each.
(b) Compute the Sharpe ratio (mean excess return ÷ volatility) of each.
(c) Which asset is better by each measure? Explain why the two measures can disagree.

- *Hint 1:* CV = sd / mean.
- *Hint 2:* Subtract the risk-free rate before dividing for the Sharpe ratio.
- *Hint 3:* CV ignores the risk-free rate; Sharpe uses the *excess* return.

### STAT1-A16 · Simple versus log returns · L3 · Theory §1.12
A price moves 100 → 110 → 99 → 108.9.
(a) Compute the three simple returns and the three log returns.
(b) Show that the log returns sum to ln(108.9/100).
(c) Compute the mean simple return and check what (1 + mean)³ gives. Why does it not equal 1.089?

- *Hint 1:* Simple return = P_t/P_{t−1} − 1; log return = ln(P_t/P_{t−1}).
- *Hint 2:* Logs turn products into sums.
- *Hint 3:* Compounding a mean uses the same number each period, but the true path did not.

### STAT1-A17 · Comparing across scales · L3 · Theory §1.4
Alice scored 82 on an exam with mean 70 and sd 8. Bob scored 75 on an exam with mean 60 and sd 5.
(a) Compute both z-scores.
(b) If both exams are roughly normal, what percentile does each score correspond to?
(c) Who did better, relative to their class?

- *Hint 1:* z = (x − mean)/sd.
- *Hint 2:* Use the normal CDF Φ(z) for the percentile.
- *Hint 3:* Φ(1.5) ≈ 0.933 and Φ(3) ≈ 0.9987.

### STAT1-A18 · Grouped data · L3 · Theory §1.2–1.3
A frequency table of 50 observations: value 0 occurs 5 times, 1 occurs 12 times, 2 occurs 18 times, 3 occurs 10 times and 4 occurs 5 times.
(a) Find the mean.
(b) Find the population variance using Σfx²/n − mean².
(c) Convert to the sample variance and sample standard deviation.

- *Hint 1:* Σf x = 0·5 + 1·12 + 2·18 + 3·10 + 4·5.
- *Hint 2:* Σf x² uses the squared values times the frequencies.
- *Hint 3:* Sample variance = population variance × n/(n − 1).

---

## Tier B — Core

### STAT1-B01 · Two identities and a shortcut · L3 · Theory §1.2–1.3
(a) Prove Σ(xᵢ − x̄) = 0 and Σ(xᵢ − x̄)² = Σxᵢ² − n x̄².
(b) Use the fact that variance does not change under a shift to compute the sample mean and variance of 101, 103, 107, 109 by subtracting 100 first.

- *Hint 1:* Expand the square (xᵢ − x̄)² = xᵢ² − 2x̄xᵢ + x̄².
- *Hint 2:* Σxᵢ = n x̄.
- *Hint 3:* After subtracting 100 you are working with 1, 3, 7, 9.

### STAT1-B02 · Why divide by n − 1 · L4 · Theory §1.3
(a) The population is {1, 2, 3}, each value equally likely. Compute σ². Then list all 9 samples of size 2 drawn *with replacement* and compute for each the variance with divisor n−1 and with divisor n. Average each over the nine samples.
(b) Prove in general that for independent draws with mean μ and variance σ², E[s²] = σ².

- *Hint 1:* For a sample of two values the divisor n−1 is just 1.
- *Hint 2:* Use Σ(Xᵢ − X̄)² = Σ(Xᵢ − μ)² − n(X̄ − μ)².
- *Hint 3:* Take expectations: E(Xᵢ − μ)² = σ² and E(X̄ − μ)² = σ²/n.

### STAT1-B03 · The median minimises absolute error · L4 · Theory §1.2
(a) For data x₁ ≤ … ≤ xₙ with n odd, prove g(c) = Σ|xᵢ − c| is minimised at the median.
(b) For the data 1, 2, 6, 10, 100, evaluate g at c = 5, 6, 7 and at the mean.
(c) Five houses sit on a street at positions 1, 2, 6, 10 and 100 km. Where should a shop be built to minimise the total distance to all houses?

- *Hint 1:* Consider moving c a tiny amount to the right; how does each |xᵢ − c| change?
- *Hint 2:* Points to the left of c get farther, points to the right get closer.
- *Hint 3:* g keeps decreasing as long as more points lie to the right of c than to its left.

### STAT1-B04 · Pooling two groups · L3 · Theory §1.7
Group A: 2, 4, 6. Group B: 10, 12, 14, 16, 18.
(a) Compute the mean and population variance of the combined eight values directly.
(b) Compute the same two quantities using only the group sizes, means and variances (within plus between).
(c) Which part of the total variance comes from the groups being far apart?

- *Hint 1:* Group A has mean 4 and variance 8/3; group B has mean 14 and variance 8.
- *Hint 2:* Within = weighted average of group variances.
- *Hint 3:* Between = weighted average of (group mean − overall mean)².

### STAT1-B05 · Running mean and variance · L4 · Theory §1.7
A stream delivers 4, 7, 13, 16 one at a time.
(a) Apply the Welford update at each step, recording n, mean and M₂.
(b) Check s² against a direct computation.
(c) Why does this method need only three stored numbers?

- *Hint 1:* δ = x − (old mean); new mean = old mean + δ/n.
- *Hint 2:* M₂ increases by δ × (x − new mean).
- *Hint 3:* s² = M₂/(n − 1) at the end.

### STAT1-B06 · Anscombe's quartet · L4 · Theory §1.6
Four data sets, each with 11 points (x, y).

| i | x (I–III) | y I | y II | y III | x IV | y IV |
|---|---|---|---|---|---|---|
| 1 | 10 | 8.04 | 9.14 | 7.46 | 8 | 6.58 |
| 2 | 8 | 6.95 | 8.14 | 6.77 | 8 | 5.76 |
| 3 | 13 | 7.58 | 8.74 | 12.74 | 8 | 7.71 |
| 4 | 9 | 8.81 | 8.77 | 7.11 | 8 | 8.84 |
| 5 | 11 | 8.33 | 9.26 | 7.81 | 8 | 8.47 |
| 6 | 14 | 9.96 | 8.10 | 8.84 | 8 | 7.04 |
| 7 | 6 | 7.24 | 6.13 | 6.08 | 8 | 5.25 |
| 8 | 4 | 4.26 | 3.10 | 5.39 | 19 | 12.50 |
| 9 | 12 | 10.84 | 9.13 | 8.15 | 8 | 5.56 |
| 10 | 7 | 4.82 | 7.26 | 6.42 | 8 | 7.91 |
| 11 | 5 | 5.68 | 4.74 | 5.73 | 8 | 6.89 |

(a) For each set compute the mean of x and y, the sample variances, the correlation, and the least-squares line y = a + bx.
(b) Describe what a scatter plot of each would look like, using the data.
(c) Which numerical summary, if any, would have exposed the differences?

- *Hint 1:* Use a calculator or code; the numbers agree to two or three decimals.
- *Hint 2:* In set IV, ten of the eleven x-values are identical.
- *Hint 3:* Look at residuals, or just plot.

### STAT1-B07 · Simpson's paradox: kidney stones · L4 · Theory §1.7
Success counts of two treatments for kidney stones, split by stone size.

| | Treatment A | Treatment B |
|---|---|---|
| Small stones | 81 / 87 | 234 / 270 |
| Large stones | 192 / 263 | 55 / 80 |
| Overall | 273 / 350 | 289 / 350 |

(a) Compute the success rate of each treatment within each size and overall.
(b) Which treatment looks better in each group? Which looks better overall?
(c) Explain the reversal using the group sizes.
(d) Which treatment would you choose for a patient with a large stone, and why?

- *Hint 1:* Rates are successes ÷ patients.
- *Hint 2:* Compare how many *large-stone* cases each treatment received.
- *Hint 3:* Overall rate = weighted average of group rates with weights equal to each treatment's own group sizes.

### STAT1-B08 · Survivorship bias: the bomber problem · L4 · Theory §1.11
Each bomber is hit exactly once, in one of four places chosen with equal probability: engine, fuselage, wings, tail. A hit in the engine is fatal with probability 0.8, in the fuselage 0.2, in the wings 0.1 and in the tail 0.2. Only planes that survive come back and are inspected.
(a) Among returning planes, what proportion shows a hit at each location?
(b) What fraction of all planes returns?
(c) Where should armour be added, and why does the returning-plane picture suggest otherwise?

- *Hint 1:* Survival probability at a location is 1 − fatality probability.
- *Hint 2:* P(location | returned) ∝ P(location) × P(survive | location).
- *Hint 3:* Compare the observed picture with the true 25% each.

### STAT1-B09 · The class-size paradox · L3 · Theory §1.11
A department runs 10 classes: five of size 10, three of size 30 and two of size 100.
(a) What is the average class size over classes?
(b) What is the average class size as experienced by a randomly chosen student?
(c) Explain why they differ.

- *Hint 1:* For (b) a class of size s contributes s students, each of whom "sees" size s.
- *Hint 2:* The student-weighted average is Σs² / Σs.
- *Hint 3:* Large classes contain more students.

### STAT1-B10 · The friendship paradox · L4 · Theory §1.11
Five people: one hub who is a friend of all four others, who are not friends with each other.
(a) What are the degrees (numbers of friends), and the mean degree of a random person?
(b) Pick a random friendship (an edge), then one of its two people at random. What is the mean degree of that person?
(c) Prove in general that Σd²/Σd ≥ Σd/n.

- *Hint 1:* Degrees are 4, 1, 1, 1, 1.
- *Hint 2:* A person with degree d appears as an endpoint of d edges.
- *Hint 3:* (c) is the statement that a variance cannot be negative.

### STAT1-B11 · Zero correlation without independence · L3 · Theory §1.6
X takes the values −2, −1, 0, 1, 2 with probability 1/5 each. Let Y = X².
(a) Compute Cov(X, Y) and the correlation.
(b) Show that X and Y are not independent.
(c) What kind of association does correlation measure?

- *Hint 1:* Cov(X, Y) = E[XY] − E[X]E[Y], with XY = X³.
- *Hint 2:* E[X] = 0 and E[X³] = 0 by symmetry.
- *Hint 3:* Compare P(Y = 4 | X = 2) with P(Y = 4).

### STAT1-B12 · A two-asset portfolio · L4 · Theory §1.6
Two assets have return standard deviations σ_X = 0.20 and σ_Y = 0.30 and correlation ρ = 0.5.
(a) Find the variance and sd of the equal-weight portfolio.
(b) Find the weight w on X that minimises portfolio variance, and the minimum variance and sd.
(c) Compare with the case ρ = 1.

- *Hint 1:* Var(wX + (1 − w)Y) = w²σ_X² + (1 − w)²σ_Y² + 2w(1 − w)ρσ_Xσ_Y.
- *Hint 2:* Differentiate with respect to w.
- *Hint 3:* w* = (σ_Y² − ρσ_Xσ_Y) / (σ_X² + σ_Y² − 2ρσ_Xσ_Y).

### STAT1-B13 · Skewness and kurtosis from data · L3 · Theory §1.5
Data: 2, 3, 3, 4, 4, 4, 5, 5, 6, 15.
(a) Compute the mean and central moments m₂, m₃, m₄ (divisor n).
(b) Compute skewness and excess kurtosis.
(c) Recompute the two shape measures after deleting the 15 and compare.

- *Hint 1:* The mean is 5.1.
- *Hint 2:* Skewness = m₃ / m₂^(3/2); kurtosis = m₄ / m₂².
- *Hint 3:* Without the 15 the data are exactly symmetric about 4.

### STAT1-B14 · Robust location and scale · L3 · Theory §1.10
Data: 1, 2, 3, 4, 5, 6, 7, 8, 9, 100.
(a) Find the mean, median, 10%-trimmed mean and 10%-winsorised mean.
(b) Find the MAD and the scaled MAD (× 1.4826), and compare with the sample sd.
(c) Which statistics resist the outlier?

- *Hint 1:* 10% of ten points is one point at each end.
- *Hint 2:* Winsorising replaces the extremes with the nearest kept values (1 → 2 and 100 → 9).
- *Hint 3:* MAD uses the median of |xᵢ − median|.

### STAT1-B15 · Harmonic ≤ geometric ≤ arithmetic · L4 · Theory §1.8
(a) For positive a and b, prove (a + b)/2 ≥ √(ab) ≥ 2ab/(a + b).
(b) Compute all three means of 2 and 8.
(c) A fund invests equal money in three stocks with P/E ratios 10, 20 and 40. What is the P/E of the whole portfolio? Why is it not 23.33?

- *Hint 1:* AM − GM = (√a − √b)²/2.
- *Hint 2:* HM = GM²/AM.
- *Hint 3:* Earnings per unit of money invested is 1/PE, and that is what averages.

### STAT1-B16 · Annualising · L3 · Theory §1.12
Daily excess returns have mean 0.05% and standard deviation 1.2%. Assume 252 trading days and uncorrelated returns.
(a) Annualised mean and volatility.
(b) Daily and annualised Sharpe ratio.
(c) Volatility over a 5-day week.
(d) Why is annual volatility daily × √252 and not × 252?

- *Hint 1:* Means add over days; variances add (when uncorrelated).
- *Hint 2:* Annual variance = 252 × daily variance.
- *Hint 3:* The Sharpe ratio gets multiplied by √252 for the same reason as volatility.

### STAT1-B17 · Volatility drag · L4 · Theory §1.12
Prices over five days: 100, 102, 99, 103, 101.
(a) Compute the four simple returns and four log returns.
(b) Show that the log returns sum to ln(101/100).
(c) Compare the arithmetic mean of the simple returns with the geometric mean daily growth, and with the mean log return.
(d) Compare the gap with half the variance of the simple returns.

- *Hint 1:* Geometric mean growth per day = (101/100)^(1/4) − 1.
- *Hint 2:* The mean log return is ln(101/100)/4.
- *Hint 3:* The gap between arithmetic and geometric is roughly σ²/2.

### STAT1-B18 · Mean of rates versus pooled rate · L3 · Theory §1.8
Branch A had 4 defective items out of 20; branch B had 30 out of 100.
(a) Find the two defect rates.
(b) Find the average of the two rates, and the overall defect rate.
(c) Write the overall rate as a weighted average of the branch rates and identify the weights.
(d) When would the two answers agree?

- *Hint 1:* Overall rate = total defects ÷ total items.
- *Hint 2:* Each branch rate is weighted by that branch's size.
- *Hint 3:* The averages agree exactly when the branch sizes are equal.

---

## Tier C — Challenge

### STAT1-C01 · The mean is within one sd of the median · L5 · Theory §1.2–1.5
(a) Prove that for any data set, |mean − median| ≤ population standard deviation.
(b) Verify numerically for 1, 2, 6, 10, 100.

- *Hint 1:* Write mean − m = (1/n)Σ(xᵢ − m), then use |Σ| ≤ Σ|·|.
- *Hint 2:* Use the fact that the median minimises mean absolute deviation, so E|X − m| ≤ E|X − μ|.
- *Hint 3:* Then use E|X − μ| ≤ √E(X − μ)² (Jensen or Cauchy–Schwarz).

### STAT1-C02 · Chebyshev: proof and sharpness · L5 · Theory §1.5
(a) Prove Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k².
(b) For k = 2, construct a distribution for which the bound holds with equality, so that no better universal bound exists.

- *Hint 1:* Start from σ² = E(X − μ)² ≥ E[(X − μ)² · 1{|X − μ| ≥ kσ}].
- *Hint 2:* On the event, (X − μ)² ≥ k²σ².
- *Hint 3:* To get equality, put all the probability on 0 and ±kσ.

### STAT1-C03 · Properties of the sample mean · L5 · Theory §1.3, §1.7
Let X₁, …, Xₙ be independent with mean μ and variance σ².
(a) Prove Var(X̄) = σ²/n.
(b) Prove Cov(X̄, Xᵢ − X̄) = 0.
(c) Prove E[Σ(Xᵢ − X̄)²] = (n − 1)σ², and say what it implies for s².

- *Hint 1:* Variance of a sum of independent terms is the sum of variances.
- *Hint 2:* For (b), expand Cov(X̄, Xᵢ) − Var(X̄); Cov(X̄, Xᵢ) = σ²/n.
- *Hint 3:* For (c), use Σ(Xᵢ − X̄)² = Σ(Xᵢ − μ)² − n(X̄ − μ)².

### STAT1-C04 · The law of total variance · L5 · Theory §1.7
(a) Prove that for G groups of sizes nᵍ with means x̄ᵍ and population variances σᵍ², the total population variance is the within-group average plus the between-group variance.
(b) Three groups have sizes 10, 30, 60, means 50, 60, 70 and variances 100, 64, 144. Find the combined mean, variance and sd.

- *Hint 1:* Write xᵢ − x̄ = (xᵢ − x̄ᵍ) + (x̄ᵍ − x̄) inside each group.
- *Hint 2:* The cross term vanishes because deviations from a group's own mean sum to zero.
- *Hint 3:* Within = Σ(nᵍ/N)σᵍ²; between = Σ(nᵍ/N)(x̄ᵍ − x̄)².

### STAT1-C05 · When the shortcut formula fails · L5 · Theory §1.7
The data are 10⁹ + 4, 10⁹ + 7, 10⁹ + 13, 10⁹ + 16.
(a) Compute the exact sample variance by shifting.
(b) A program using (Σx² − n x̄²)/(n − 1) in standard 64-bit floating point returns −170.67. Explain why a negative variance is possible at all, and what went wrong.
(c) Redo the calculation with Welford's update, working with the shifted values.

- *Hint 1:* Variance is shift-invariant: subtract 10⁹ first.
- *Hint 2:* 64-bit floats keep about 16 significant digits; Σx² is about 4 × 10¹⁸.
- *Hint 3:* Subtracting two nearly equal huge numbers leaves only rounding noise.

### STAT1-C06 · Equicorrelated averages and diversification · L5 · Theory §1.6
n variables each have variance σ² and every pair has correlation ρ.
(a) Show Var(X̄) = σ²[1/n + (n − 1)ρ/n].
(b) Find the limit as n → ∞ and interpret.
(c) Prove ρ ≥ −1/(n − 1).
(d) Evaluate for n = 10, σ = 0.2, ρ = 0.3.

- *Hint 1:* Var(ΣXᵢ) has n variance terms and n(n − 1) covariance terms.
- *Hint 2:* A variance cannot be negative.
- *Hint 3:* Set Var(ΣXᵢ) ≥ 0 and solve for ρ.

### STAT1-C07 · Lognormal skewness and kurtosis · L5 · Theory §1.12
Let S = e^Z where Z ~ N(0, σ²). Use E[S^k] = e^{k²σ²/2}.
(a) Find the mean and variance of S.
(b) Derive the skewness (e^{σ²} + 2)√(e^{σ²} − 1).
(c) Evaluate skewness and excess kurtosis for σ = 0.5. The excess kurtosis formula is e^{4σ²} + 2e^{3σ²} + 3e^{2σ²} − 6.

- *Hint 1:* Let w = e^{σ²}. Then E[S] = w^{1/2}, E[S²] = w², E[S³] = w^{9/2}.
- *Hint 2:* Third central moment = E[S³] − 3E[S]E[S²] + 2E[S]³.
- *Hint 3:* Skewness = third central moment ÷ (variance)^{3/2}.

### STAT1-C08 · The average that never settles: Cauchy · L5 · Theory §1.12
A standard Cauchy variable has density 1/(π(1 + x²)) and characteristic function φ(t) = e^{−|t|}.
(a) Show that its mean does not exist.
(b) Show that the mean of n independent Cauchy variables is again standard Cauchy.
(c) Contrast with the normal case and say what to use instead of the mean to estimate the centre.

- *Hint 1:* ∫|x| f(x) dx must be finite for the mean to exist.
- *Hint 2:* The characteristic function of a sum of independent variables is the product of their characteristic functions.
- *Hint 3:* The characteristic function of X/n at t is φ(t/n).

### STAT1-C09 · Quartile conventions change the verdict · L4 · Theory §1.4
Data (n = 10): 2, 3, 4, 5, 6, 7, 8, 9, 10, 17.
(a) Find Q1, Q3 and the Tukey fences under (i) linear interpolation, (ii) the (n + 1)p convention (position h = (n + 1)p, interpolating), and (iii) Tukey's hinges (the medians of the lower and upper halves).
(b) For which conventions is 17 flagged as a potential outlier?
(c) What should you conclude about outlier rules?

- *Hint 1:* Convention (ii) puts Q1 at position 2.75 and Q3 at position 8.25.
- *Hint 2:* Hinges: the lower half is 2–6 (median 4) and the upper half is 7–17 (median 9).
- *Hint 3:* Compute fences for each, then compare 17 with the upper fence.

### STAT1-C10 · The minimum-variance mix · L5 · Theory §1.6
Two assets have σ_X = 0.20, σ_Y = 0.30.
(a) Derive the weight w* on X that minimises Var(wX + (1 − w)Y).
(b) Evaluate w*, the minimum variance and sd for ρ = −0.5, 0, 0.5.
(c) Show that w* > 1 exactly when ρ > σ_X/σ_Y, and interpret.

- *Hint 1:* Differentiate the variance with respect to w and set to zero.
- *Hint 2:* The denominator σ_X² + σ_Y² − 2ρσ_Xσ_Y is Var(X − Y) and is positive.
- *Hint 3:* w* > 1 ⇔ σ_Y² − ρσ_Xσ_Y > σ_X² + σ_Y² − 2ρσ_Xσ_Y.

### STAT1-C11 · Build your own Simpson reversal · L5 · Theory §1.7
(a) Treatment A has 9/10 successes in easy cases and 30/100 in hard cases; treatment B has 80/100 in easy and 2/10 in hard. Show that A beats B in each group yet loses overall.
(b) Prove that if both treatments had identical group sizes, no reversal can occur.
(c) State in words the condition needed for a reversal.

- *Hint 1:* Overall = weighted average of the group rates.
- *Hint 2:* A is mostly applied to the hard group, B mostly to the easy one.
- *Hint 3:* With identical weights, a larger rate in every group means a larger weighted average.

### STAT1-C12 · The inspection paradox · L5 · Theory §1.11
Bus gaps are 5 minutes or 15 minutes, each with probability ½, independently. You arrive at a random moment.
(a) Find the mean gap, and the probability that you land in a 15-minute gap.
(b) Find the expected wait, E[G²]/(2E[G]), and compare it with the naive "half the mean gap".
(c) Check that for exponentially distributed gaps (mean 1/λ) the expected wait equals the mean gap.

- *Hint 1:* Long gaps cover more of the time axis.
- *Hint 2:* P(long) = (15 × ½) / E[G].
- *Hint 3:* For the exponential, E[G] = 1/λ and E[G²] = 2/λ².

### STAT1-C13 · Size-biased averages in general · L5 · Theory §1.11
(a) Prove E[X²]/E[X] ≥ E[X] for positive X, with equality iff X is constant.
(b) Show that E[X²]/E[X] = E[X](1 + CV²), where CV = sd/mean.
(c) Check the formula against the class-size problem (B09).

- *Hint 1:* E[X²] − (E[X])² = Var(X).
- *Hint 2:* Divide by E[X] and rearrange.
- *Hint 3:* In B09 the mean is 34 and the variance is 1164.

### STAT1-C14 · Where the volatility drag comes from · L5 · Theory §1.12
Returns alternate between +20% and −10%.
(a) Find the arithmetic mean return and the exact geometric mean return.
(b) Derive g ≈ μ − σ²/2 using ln(1 + R) ≈ R − R²/2.
(c) Compare the approximation with (a), then evaluate it for μ = 8%, σ = 20%.

- *Hint 1:* Geometric mean = √(1.2 × 0.9) − 1.
- *Hint 2:* The long-run growth factor is exp(mean of ln(1 + R)). Expand ln(1 + R) about R = μ to second order: ln(1 + μ) + (R − μ)/(1 + μ) − (R − μ)²/(2(1 + μ)²), then average.
- *Hint 3:* σ² here is the (population) variance of the two returns, about 0.0225.

### STAT1-C15 · When √T scaling fails · L5 · Theory §1.12
Daily returns have variance σ², first-order autocorrelation ρ, and no correlation beyond lag 1.
(a) Show Var(r₁ + r₂) = 2σ²(1 + ρ).
(b) Show the T-day variance is σ²[T + 2(T − 1)ρ].
(c) For T = 252 and ρ = 0.1 and ρ = −0.1, find the T-day volatility as a multiple of σ, and the error made by the plain √252 rule.

- *Hint 1:* Var(a + b) = Var(a) + Var(b) + 2Cov(a, b).
- *Hint 2:* There are T − 1 adjacent pairs.
- *Hint 3:* Compare √(T + 2(T − 1)ρ) with √T.

### STAT1-C16 · Robust scale estimation · L4 · Theory §1.10
(a) Show that for normal data MAD = σ Φ⁻¹(0.75) ≈ 0.6745σ, and hence that 1.4826 × MAD estimates σ.
(b) Data: 10, 11, 9, 10, 12, 11, 10, 9, 11, 500. Compute the median, MAD, scaled MAD, the mean and sd.
(c) Repeat after removing 500.
(d) How many of the ten points can be replaced by arbitrarily large values before the median breaks down?

- *Hint 1:* P(|Z| ≤ m) = 0.5 means Φ(m) = 0.75.
- *Hint 2:* The median of the ten values is the average of the 5th and 6th sorted values.
- *Hint 3:* For (d), check when the 5th and 6th sorted values stop being "good".

### STAT1-C17 · A bound linking skewness and kurtosis · L5 · Theory §1.5
(a) Prove that kurtosis ≥ 1 + skewness².
(b) Show equality for a Bernoulli(p) variable, and evaluate for p = 0.2.
(c) What does the inequality imply for heavily skewed data?

- *Hint 1:* Let Z be standardised, with E[Z] = 0 and Var(Z) = 1.
- *Hint 2:* Apply Cauchy–Schwarz to Cov(Z, Z²).
- *Hint 3:* Cov(Z, Z²) = E[Z³] and Var(Z²) = E[Z⁴] − 1.

### STAT1-C18 · How well does the empirical CDF behave? · L4 · Theory §1.9
(a) For n = 100 draws and a point t with F(t) = 0.3, find the mean and sd of Fₙ(t), and use a normal approximation for P(Fₙ(t) ≤ 0.2).
(b) How large must n be so that, with probability at least 95%, the whole curve Fₙ lies within 0.05 of F? Use DKW.
(c) Repeat for ε = 0.01.

- *Hint 1:* nFₙ(t) is Binomial(n, F(t)).
- *Hint 2:* Set 2e^{−2nε²} ≤ 0.05.
- *Hint 3:* n ≥ ln(40) / (2ε²).
