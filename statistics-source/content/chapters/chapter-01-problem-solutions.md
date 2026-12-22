# Statistics · Chapter 1 — Solutions to the Long Problems

**Descriptive Statistics and Heavy Tails · Limitless Statistics Archive**

Every numerical answer below was checked by code. Each solution names the theory section to re-read. Quartiles use linear interpolation (Theory §1.4) unless stated; sample variances divide by n−1.

---

## Tier A — Warm-up and classics

### STAT1-A01 · Location and outliers
*Re-read: Theory §1.2.*

**(a)** The sum is 4 + 7 + 5 + 6 + 5 + 48 + 9 = 84, so the **mean is 84/7 = 12**. Sorted, the data are 4, 5, 5, 6, 7, 9, 48, so the **median is the 4th value, 6**. The value 5 appears twice and nothing else repeats, so the **mode is 5**.

**(b)** Replacing 48 by 480 changes the sum to 516, so the **mean becomes 516/7 ≈ 73.7**. The sorted list is 4, 5, 5, 6, 7, 9, 480, so the **median is still 6** and the **mode is still 5**. Only the mean moved, because only the mean uses the size of the largest value.

**(c)** The median (6) describes the typical month. The mean (12, or 73.7 after the slip) is dominated by one unusual month. If you must report the mean, report it together with the median and say why they differ.

---

### STAT1-A02 · Sample versus population variance
*Re-read: Theory §1.3.*

**(a)** The mean is (3 + 7 + 7 + 19)/4 = 9. The deviations are −6, −2, −2, 10, with squares 36, 4, 4, 100, which add to 144. The sample variance is **144/3 = 48** and the sample sd is **√48 ≈ 6.93**.

**(b)** The mean is 40/8 = 5. The deviations are −3, −1, −1, −1, 0, 0, 2, 4, with squares 9, 1, 1, 1, 0, 0, 4, 16, which add to 32.
- Population variance: 32/8 = **4** (so σ = 2).
- Sample variance: 32/7 ≈ **4.571** (so s ≈ 2.138).

The sample version is larger only because its divisor is smaller. In words: the sample mean x̄ was chosen to fit *these* data, so the deviations from x̄ are a little smaller than the deviations from the true, unknown mean. Dividing by n−1 instead of n scales the answer up by n/(n−1) to cancel that shrinkage (see B02 for the proof).

---

### STAT1-A03 · Changing units
*Re-read: Theory §1.2, §1.3, §1.4.*

**(a)** F = 1.8C + 32 is a scale-and-shift. The mean follows the same rule: 1.8 × 20 + 32 = **68 °F**. The shift of 32 does not affect spread; the factor 1.8 scales it: sd = 1.8 × 4 = **7.2 °F**.

**(b)** In °C: z = (28 − 20)/4 = **2**. In °F: the reading is 1.8 × 28 + 32 = 82.4 °F, so z = (82.4 − 68)/7.2 = 14.4/7.2 = **2**. The z-score is identical. That is the point of standardising: it removes units, so the same z-score means the same thing whatever scale the data came in.

---

### STAT1-A04 · Quartiles and outlier fences
*Re-read: Theory §1.4.*

**(a)** With n = 10, the p-quantile is at position h = 1 + 9p.
- Q1: h = 3.25. The 3rd and 4th values are 4 and 5, so Q1 = 4 + 0.25 × 1 = **4.25**.
- Median: h = 5.5. The 5th and 6th values are 7 and 8, so the median is **7.5**.
- Q3: h = 7.75. The 7th and 8th values are 9 and 10, so Q3 = 9 + 0.75 × 1 = **9.75**.

**(b)** IQR = 9.75 − 4.25 = **5.5**. Fences: lower = 4.25 − 1.5 × 5.5 = **−4**, upper = 9.75 + 8.25 = **18**. The value **31** is above 18, so it is flagged as a potential outlier. No value is below −4.

**(c)** Five-number summary: **(2, 4.25, 7.5, 9.75, 31)**.

---

### STAT1-A05 · Weighted mean
*Re-read: Theory §1.2.*

**(a)** 0.2 × 78 + 0.3 × 85 + 0.5 × 90 = 15.6 + 25.5 + 45 = **86.1**. The plain average is (78 + 85 + 90)/3 = 84.33. The weighted grade is higher because the highest score carries the most weight.

**(b)** The first two components contribute 15.6 + 25.5 = 41.1. We need 41.1 + 0.5F = 88, so 0.5F = 46.9 and **F = 93.8**.

---

### STAT1-A06 · Average speed
*Re-read: Theory §1.8.*

**(a)** Let the one-way distance be d. The time is d/60 + d/40 = d(2 + 3)/120 = d/24. The total distance is 2d, so the average speed is 2d ÷ (d/24) = **48 km/h**. This is the harmonic mean of 60 and 40: 2/(1/60 + 1/40) = 48.

**(b)** Each leg has distance d, so the time is d(1/30 + 1/60 + 1/90) = d(6 + 3 + 2)/180 = 11d/180. The distance is 3d, so the average speed is 3d × 180/(11d) = 540/11 ≈ **49.09 km/h**.

**(c)** The arithmetic mean would give 50 in (a) and 60 in (b). It fails because you spend *more time* at the slow speed, so slow legs deserve more weight in a time-based average. Speed is distance per time; when the distances are equal, it is the *time per distance* (the reciprocal of speed) that averages, which gives the harmonic mean.

---

### STAT1-A07 · Up 50%, down 50%
*Re-read: Theory §1.8, §1.12.*

**(a)** 100 × 1.5 × 0.5 = **75**. After a gain and an equal-sized loss the fund is down 25%.

**(b)** Find g with g² = 0.75: g = √0.75 ≈ 0.866, a change of **−13.4% per year**. Check: 0.866² = 0.75.

**(c)** The arithmetic mean (+50% − 50%)/2 = 0% suggests you broke even. Growth compounds by multiplication, so the correct average is the geometric mean. The loss of 50% is applied to a larger base than the gain of 50% was.

---

### STAT1-A08 · What the mean and median minimise
*Re-read: Theory §1.2 (Fact 2).*

**(a)** f(c) = Σ(xᵢ − c)²:
- f(2) = 1 + 0 + 16 = 17
- f(3) = 4 + 1 + 9 = **14** (smallest)
- f(4) = 9 + 4 + 4 = 17

**(b)** g(c) = Σ|xᵢ − c|:
- g(2) = 1 + 0 + 4 = **5** (smaller)
- g(3) = 2 + 1 + 3 = 6

**(c)** f′(c) = −2Σ(xᵢ − c) = 0 gives Σxᵢ = n c, so c = x̄ = 3. The second derivative is 2n > 0, so this is a minimum. So the **mean minimises squared error (here at c = 3)** and the **median minimises absolute error (here at c = 2)**. The two "centres" answer two different questions.

---

### STAT1-A09 · Linear changes of data
*Re-read: Theory §1.2, §1.3, §1.4.*

**(a)** For x = 2, 4, 6, 8, 10: mean = 6; deviations −4, −2, 0, 2, 4 with squares 16, 4, 0, 4, 16 add to 40, so s² = 40/4 = 10 and **s = 3.162**. With n = 5, Q1 is at h = 2 (value 4) and Q3 at h = 4 (value 8), so **IQR = 4**. The absolute deviations from the median 6 are 4, 2, 0, 2, 4; sorted 0, 2, 2, 4, 4, so **MAD = 2**.

**(b)** For y = 3x − 5:
- mean = 3 × 6 − 5 = **13**
- sd = 3 × 3.162 = **9.487** (s² = 9 × 10 = 90)
- IQR = 3 × 4 = **12**
- MAD = 3 × 2 = **6**

Direct check: y = 1, 7, 13, 19, 25 has mean 13, squared deviations 144 + 36 + 0 + 36 + 144 = 360, so s² = 360/4 = 90. ✓

**(c)** For y = a x + b: **mean → a·mean + b; sd, IQR and MAD → |a| × (their old value)**. The shift b never affects any spread measure.

---

### STAT1-A10 · Combining class means
*Re-read: Theory §1.7.*

**(a)** Total marks: 40 × 70 + 60 × 80 = 2800 + 4800 = 7600. Mean = 7600/100 = **76**.

**(b)** 75 is the simple average of the two class means, which treats the classes as equally important. But class B has more students, so its higher mean should count more.

**(c)** We need (2800 + 60m)/100 = 75, so 60m = 4700 and **m = 78.33**.

---

### STAT1-A11 · Computing a correlation
*Re-read: Theory §1.6.*

**(a)** x̄ = 3 and ȳ = 4.

| x − x̄ | y − ȳ | product |
|---|---|---|
| −2 | −2 | 4 |
| −1 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 2 | 1 | 2 |

Σ(x − x̄)(y − ȳ) = 6, so the sample covariance is 6/4 = **1.5**. Σ(x − x̄)² = 10, so s_x² = 2.5 and s_x = 1.581. Σ(y − ȳ)² = 4 + 0 + 1 + 0 + 1 = 6, so s_y² = 1.5 and s_y = 1.225. Then **r = 1.5/(1.581 × 1.225) = 0.7746**. (Equivalently, 6/√(10 × 6) = 0.7746.)

**(b)** r² = **0.60**. About 60% of the variation in y is linearly associated with x; the remaining 40% is not captured by a straight line.

---

### STAT1-A12 · Reading skew
*Re-read: Theory §1.5.*

**(a)** The mean is 28/8 = **3.5**. Sorted: 1, 2, 2, 3, 3, 3, 4, 10, so the median is the average of the 4th and 5th values (3 and 3) = **3**, and the mode is **3**.

**(b)** Deviations from 3.5: −2.5, −1.5, −1.5, −0.5, −0.5, −0.5, 0.5, 6.5.
- Squares sum to 6.25 + 2.25 + 2.25 + 0.25 + 0.25 + 0.25 + 0.25 + 42.25 = 54, so m₂ = 54/8 = 6.75.
- Cubes sum to −15.625 − 3.375 − 3.375 − 0.125 × 3 + 0.125 + 274.625 = 252, so m₃ = 252/8 = 31.5.
- g₁ = 31.5 / 6.75^1.5 = 31.5 / 17.537 = **1.796**.

**(c)** The positive sign means a long right tail, driven by the value 10. This agrees with (a): mean (3.5) > median (3).

---

### STAT1-A13 · Chebyshev in use
*Re-read: Theory §1.5.*

**(a)** 40 and 60 are 10 away from the mean, which is 2 standard deviations. Chebyshev says at least 1 − 1/2² = **75%** lies within 2 sd, i.e. between 40 and 60.

**(b)** 35 and 65 are 15 away, which is 3 sd. At most 1/3² = **1/9 ≈ 11.1%** lies outside (35, 65).

**(c)** For a normal distribution, P(|Z| < 2) = **95.4%**. The Chebyshev guarantee of 75% is much weaker, because it must work for *every* distribution, including very odd ones. (C02 shows a distribution that attains it.)

---

### STAT1-A14 · The empirical CDF
*Re-read: Theory §1.9.*

**(a)** Sorted data: 1, 1, 3, 4, 5. Each point carries 1/5.

| t | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| F₅(t) | 0 | 0.4 | 0.4 | 0.6 | 0.8 | 1 |

At t = 1 the staircase jumps by 2/5 because the value 1 occurs twice.

**(b)** F₅(2.5): the values at or below 2.5 are the two 1s, so **0.4**.

**(c)** The staircase first reaches at least 0.5 at t = 3 (it jumps from 0.4 to 0.6), so the **median is 3**, which matches the middle value of the sorted data.

---

### STAT1-A15 · Comparing risk
*Re-read: Theory §1.3, §1.12.*

**(a)** CV_A = 12/8 = **1.5**; CV_B = 6/5 = **1.2**.

**(b)** Sharpe_A = (8 − 2)/12 = **0.5**; Sharpe_B = (5 − 2)/6 = **0.5**.

**(c)** By CV, B has less risk per unit of return, so it looks better. By Sharpe ratio the two are identical. They disagree because CV compares risk with the *total* return, while the Sharpe ratio compares risk with the return *above* what cash pays. A risk-free asset has a positive CV but a Sharpe ratio of zero, which shows that Sharpe is the more meaningful measure for investments, and that CV can mislead when the mean is close to the risk-free rate.

---

### STAT1-A16 · Simple versus log returns
*Re-read: Theory §1.12.*

**(a)** Simple returns: 110/100 − 1 = **+10%**; 99/110 − 1 = **−10%**; 108.9/99 − 1 = **+10%**.
Log returns: ln 1.1 = **0.09531**; ln 0.9 = **−0.10536**; ln 1.1 = **0.09531**.

**(b)** The sum is 0.09531 − 0.10536 + 0.09531 = 0.08526, and ln(108.9/100) = ln 1.089 = 0.08526. ✓ Log returns add because logs turn products into sums: Σln(Pₜ/Pₜ₋₁) = ln(P₃/P₀).

**(c)** The mean simple return is (0.10 − 0.10 + 0.10)/3 = 3.33%. But 1.0333³ = 1.1034, not 1.089. Compounding the *arithmetic* mean does not reproduce the actual path, because returns are uneven. The true constant growth rate is the geometric mean 1.089^(1/3) − 1 = **2.88%**. The gap is the "volatility drag" of §1.12.

---

### STAT1-A17 · Comparing across scales
*Re-read: Theory §1.4.*

**(a)** z_Alice = (82 − 70)/8 = **1.5**; z_Bob = (75 − 60)/5 = **3.0**.

**(b)** Φ(1.5) ≈ **0.933** (93.3rd percentile); Φ(3) ≈ **0.9987** (99.87th percentile).

**(c)** **Bob did better relative to his class.** His raw score is lower, but it sits 3 standard deviations above his class mean, while Alice sits 1.5. Raw scores are not comparable across different exams; z-scores are.

---

### STAT1-A18 · Grouped data
*Re-read: Theory §1.2–1.3.*

**(a)** Σf x = 0 × 5 + 1 × 12 + 2 × 18 + 3 × 10 + 4 × 5 = 0 + 12 + 36 + 30 + 20 = 98. Mean = 98/50 = **1.96**.

**(b)** Σf x² = 0 + 12 + 72 + 90 + 80 = 254. So 254/50 = 5.08 and the population variance is 5.08 − 1.96² = 5.08 − 3.8416 = **1.2384**.

**(c)** Sample variance = 1.2384 × 50/49 = **1.2637**, and the sample sd is **1.124**.


---

## Tier B — Core

### STAT1-B01 · Two identities and a shortcut
*Re-read: Theory §1.2, §1.3, §1.7.*

**(a)** First identity: Σ(xᵢ − x̄) = Σxᵢ − n x̄ = n x̄ − n x̄ = 0.

Second identity: expand each square.
Σ(xᵢ − x̄)² = Σxᵢ² − 2x̄ Σxᵢ + n x̄² = Σxᵢ² − 2n x̄² + n x̄² = **Σxᵢ² − n x̄²**.

**(b)** Subtracting 100 gives 1, 3, 7, 9, with mean 5. The squared deviations are 16, 4, 4, 16, which add to 40, so s² = 40/3 ≈ **13.33**. Since subtracting a constant does not change any deviation, the original data have the same variance 13.33, and their mean is 100 + 5 = **105**. (Shifting before computing is also the trick that avoids the numerical problem of C05.)

---

### STAT1-B02 · Why divide by n − 1
*Re-read: Theory §1.3.*

**(a)** The population {1, 2, 3} has mean 2, so σ² = (1 + 0 + 1)/3 = **2/3**.

For a sample (a, b) of size 2, the mean is (a + b)/2 and the sum of squared deviations is (a − b)²/2. So the variance with divisor n − 1 = 1 is **(a − b)²/2** and with divisor n = 2 it is **(a − b)²/4**.

| sample (a, b) | (a − b)² | divisor n−1: (a−b)²/2 | divisor n: (a−b)²/4 |
|---|---|---|---|
| (1,1), (2,2), (3,3) | 0 | 0 | 0 |
| (1,2), (2,1), (2,3), (3,2) | 1 | 0.5 | 0.25 |
| (1,3), (3,1) | 4 | 2 | 1 |

Averaging over the nine equally likely samples: the mean of (a − b)² is (0×3 + 1×4 + 4×2)/9 = 12/9 = 4/3.
- Divisor n − 1: average = (4/3)/2 = **2/3 = σ²** ✓ (unbiased).
- Divisor n: average = (4/3)/4 = **1/3 = σ²/2**, which is σ²(n − 1)/n, too small by the factor (n − 1)/n.

**(b)** Write Xᵢ − X̄ = (Xᵢ − μ) − (X̄ − μ) and square it. Summing over i,
Σ(Xᵢ − X̄)² = Σ(Xᵢ − μ)² − 2(X̄ − μ)Σ(Xᵢ − μ) + n(X̄ − μ)².
Since Σ(Xᵢ − μ) = n(X̄ − μ), the last two terms combine to −n(X̄ − μ)². So
 Σ(Xᵢ − X̄)² = Σ(Xᵢ − μ)² − n(X̄ − μ)².
Take expectations. Each E(Xᵢ − μ)² = σ², and E(X̄ − μ)² = Var(X̄) = σ²/n. So
 E Σ(Xᵢ − X̄)² = nσ² − n·σ²/n = (n − 1)σ².
Dividing by n − 1 gives **E[s²] = σ²**. The missing "−σ²" is the price of measuring from X̄ instead of from μ.

---

### STAT1-B03 · The median minimises absolute error
*Re-read: Theory §1.2.*

**(a)** Let g(c) = Σ|xᵢ − c|. Between two consecutive data points, each term |xᵢ − c| is a straight line in c: with slope **−1** if xᵢ > c (it shrinks as c moves right) and slope **+1** if xᵢ < c. So the slope of g at such c is (number of points left of c) − (number of points right of c).

- If c is below the median, fewer than half the points lie to its left, so the slope is negative: g is still falling.
- If c is above the median, more than half lie to its left, so the slope is positive: g is rising.

So g falls and then rises, with its minimum at the median (the middle value when n is odd).

**(b)** For 1, 2, 6, 10, 100:
- g(5) = 4 + 3 + 1 + 5 + 95 = 108
- g(6) = 5 + 4 + 0 + 4 + 94 = **107**
- g(7) = 6 + 5 + 1 + 3 + 93 = 108
- at the mean 23.8: 22.8 + 21.8 + 17.8 + 13.8 + 76.2 = 152.4

The minimum is at 6, the median. The mean is far from optimal under absolute distance.

**(c)** Build the shop at the **median position, 6 km**, giving a total walking distance of 107 km. Placing it at the mean (23.8 km) would make the total 152.4 km. The one far-away house cannot drag the optimal shop toward it.

---

### STAT1-B04 · Pooling two groups
*Re-read: Theory §1.7.*

**(a)** Combined data: 2, 4, 6, 10, 12, 14, 16, 18; the sum is 82, so the **mean is 10.25**. The squared deviations are 68.0625, 39.0625, 18.0625, 0.0625, 3.0625, 14.0625, 33.0625, 60.0625, which add to 235.5. Population variance = 235.5/8 = **29.4375**.

**(b)** Group A: n = 3, mean 4, variance 8/3. Group B: n = 5, mean 14, variance 8.
- Pooled mean = (3 × 4 + 5 × 14)/8 = 82/8 = **10.25** ✓.
- Within = (3 × 8/3 + 5 × 8)/8 = (8 + 40)/8 = **6**.
- Between = [3(4 − 10.25)² + 5(14 − 10.25)²]/8 = (3 × 39.0625 + 5 × 14.0625)/8 = 187.5/8 = **23.4375**.
- Total = 6 + 23.4375 = **29.4375** ✓.

**(c)** About 80% of the total variance (23.44 of 29.44) comes from the groups being far apart (4 versus 14); each group on its own is tightly packed.

---

### STAT1-B05 · Running mean and variance
*Re-read: Theory §1.7.*

Start with n = 0, mean = 0, M₂ = 0. At each step: δ = x − mean(old); mean(new) = mean(old) + δ/n; M₂ += δ × (x − mean(new)).

| step | x | n | δ | new mean | M₂ |
|---|---|---|---|---|---|
| 1 | 4 | 1 | 4 | 4 | 0 + 4 × 0 = 0 |
| 2 | 7 | 2 | 3 | 5.5 | 0 + 3 × 1.5 = 4.5 |
| 3 | 13 | 3 | 7.5 | 8 | 4.5 + 7.5 × 5 = 42 |
| 4 | 16 | 4 | 8 | 10 | 42 + 8 × 6 = 90 |

**(b)** s² = M₂/(n − 1) = 90/3 = **30**. Direct: the mean is 10, the deviations are −6, −3, 3, 6, the squares sum to 36 + 9 + 9 + 36 = 90, so s² = 30 ✓.

**(c)** The update depends only on the new value and the old summary (n, mean, M₂). Nothing older is needed, so memory use is constant however long the stream, and the method avoids the subtraction of huge numbers that breaks the shortcut formula (C05).

---

### STAT1-B06 · Anscombe's quartet
*Re-read: Theory §1.6.*

**(a)** Results (computed by code):

| Set | x̄ | ȳ | s_x² | s_y² | r | line y = a + bx |
|---|---|---|---|---|---|---|
| I | 9 | 7.50 | 11 | 4.127 | 0.8164 | 3.000 + 0.500x |
| II | 9 | 7.50 | 11 | 4.128 | 0.8162 | 3.001 + 0.500x |
| III | 9 | 7.50 | 11 | 4.123 | 0.8163 | 3.002 + 0.500x |
| IV | 9 | 7.50 | 11 | 4.123 | 0.8165 | 3.002 + 0.500x |

To two decimals the four sets are indistinguishable: mean 9 and 7.50, variances 11 and 4.12, correlation 0.82, line y = 3 + 0.5x.

**(b)** What the plots show:
- **I:** a noisy but genuinely straight-line relationship; the one the summaries describe well.
- **II:** a smooth **curve**: y rises with x until about x = 11 and then falls, so a straight line is the wrong model.
- **III:** points sit almost exactly on a straight line, except for **one outlier** (x = 13, y = 12.74) that pulls the fitted line away from the other ten.
- **IV:** ten points share x = 8 (so x tells you nothing about their y), and a **single lever point** at (19, 12.5) alone creates the slope and the correlation.

**(c)** None of these five summaries exposes the difference. Plotting does, as do residual plots, leverage and influence measures, and robust fits. **Always plot your data before trusting a correlation or a regression line.**

---

### STAT1-B07 · Simpson's paradox: kidney stones
*Re-read: Theory §1.7.*

**(a)** Success rates:
- Treatment A: small 81/87 = **93.1%**, large 192/263 = **73.0%**, overall 273/350 = **78.0%**.
- Treatment B: small 234/270 = **86.7%**, large 55/80 = **68.75%**, overall 289/350 = **82.6%**.

**(b)** **A is better in both groups** (93.1 > 86.7 and 73.0 > 68.75), yet **B is better overall** (82.6 > 78.0). This is Simpson's paradox.

**(c)** Overall rate = weighted average of the group rates, with weights equal to *that treatment's own* group sizes.
- A: (87/350)(0.931) + (263/350)(0.730) = 0.249 × 0.931 + 0.751 × 0.730 = 0.780.
- B: (270/350)(0.867) + (80/350)(0.6875) = 0.771 × 0.867 + 0.229 × 0.6875 = 0.826.

A was given **mostly large stones (75% of its patients)**, which are harder, while B was given **mostly small stones (77%)**, which are easier. The overall comparison mixes up "which treatment" with "how hard the case was". A's weighted average is dragged down by the harder mix of patients, not by weaker performance.

**(d)** For a patient with a large stone, choose **A (73.0% versus 68.75%)**: the comparison within the same stone size is the fair one. The lesson is that when groups are assigned unequally, a pooled comparison can point the wrong way; always check subgroup comparisons and ask why the groups differ in size.

---

### STAT1-B08 · Survivorship bias: the bomber problem
*Re-read: Theory §1.11.*

**(a)** The chance of a plane hit at a location surviving is 1 − fatality: engine 0.2, fuselage 0.8, wings 0.9, tail 0.8. Each location is hit with probability 0.25, so the joint probabilities of "hit there and survive" are 0.05, 0.20, 0.225, 0.20, which add to 0.675. Dividing each by 0.675:
- engine **2/27 ≈ 7.4%**
- fuselage **8/27 ≈ 29.6%**
- wings **1/3 ≈ 33.3%**
- tail **8/27 ≈ 29.6%**

**(b)** **67.5%** of the planes come back.

**(c)** The engine shows the *fewest* hits on returning planes (7.4%) even though it is hit as often as everywhere else (25%). Its low count is **because** engine hits are so deadly that those planes never returned. Total losses are 0.325 of all planes, of which the engine accounts for 0.25 × 0.8 = 0.20, i.e. **about 62% of all losses**, versus 15% for the fuselage, 8% for the wings and 15% for the tail. **Armour the engine.** Reading the returning planes naively would armour the wings and fuselage, exactly the wrong places. This is Wald's insight: the missing data matter as much as the observed data.

---

### STAT1-B09 · The class-size paradox
*Re-read: Theory §1.11.*

**(a)** Total students = 5 × 10 + 3 × 30 + 2 × 100 = 50 + 90 + 200 = 340 over 10 classes, so the average class size is **34**.

**(b)** A randomly chosen student sits in a class of size s with probability proportional to s (a class of size s holds s students). So the student-experienced average is Σs²/Σs = (5 × 100 + 3 × 900 + 2 × 10 000)/340 = 23 200/340 ≈ **68.2**.

**(c)** The two classes of 100 hold 200 of the 340 students (59%), and each of those students experiences a class of 100. Big classes are over-represented when you sample students instead of classes. The university says "average class size 34", the students say "my class has about 68". Both are true, for different averages.

---

### STAT1-B10 · The friendship paradox
*Re-read: Theory §1.11.*

**(a)** Degrees: hub 4, leaves 1, 1, 1, 1. The sum is 8 (twice the 4 friendships). The mean degree of a random person is 8/5 = **1.6**.

**(b)** Picking a random friendship and then one of its two ends picks a person with probability proportional to their degree d, so the mean is Σd²/Σd = (16 + 1 + 1 + 1 + 1)/8 = 20/8 = **2.5**. Four of the eight "ends" belong to the hub, who has 4 friends. So friends have, on average, 2.5 friends, more than the typical person's 1.6.

**(c)** The claim is Σd²/Σd ≥ Σd/n. Multiply out: nΣd² ≥ (Σd)², i.e. (1/n)Σd² − ((1/n)Σd)² ≥ 0. The left side is the **variance of the degrees**, which cannot be negative. Equality holds only if all degrees are equal.

---

### STAT1-B11 · Zero correlation without independence
*Re-read: Theory §1.6.*

**(a)** E[X] = 0. E[XY] = E[X³] = (−8 − 1 + 0 + 1 + 8)/5 = 0. So Cov(X, Y) = 0 − 0 × E[Y] = **0**, and the correlation is **0**. (The variances are positive: Var(X) = 2 and Var(Y) = 6.8 − 4 = 2.8, so r is defined.)

**(b)** P(Y = 4) = P(X = ±2) = 2/5, but P(Y = 4 | X = 2) = 1. Knowing X changes the distribution of Y, so they are **not independent**. In fact Y is completely determined by X.

**(c)** Correlation measures only **linear (straight-line) association**. Here the relationship is U-shaped: the "up" half and the "down" half cancel in the covariance. A correlation of 0 means "no linear trend", not "no relationship".

---

### STAT1-B12 · A two-asset portfolio
*Re-read: Theory §1.6.*

**(a)** With w = 0.5: Var = 0.25 × 0.04 + 0.25 × 0.09 + 2 × 0.25 × 0.5 × 0.06 = 0.01 + 0.0225 + 0.015 = **0.0475**, so sd = **0.2179** (21.8%). (Here Cov = ρσ_Xσ_Y = 0.06.)

**(b)** Let V(w) = w²σ_X² + (1 − w)²σ_Y² + 2w(1 − w)ρσ_Xσ_Y. Setting V′(w) = 0 gives
 w* = (σ_Y² − ρσ_Xσ_Y)/(σ_X² + σ_Y² − 2ρσ_Xσ_Y) = (0.09 − 0.03)/(0.04 + 0.09 − 0.06) = 0.06/0.07 = **6/7 ≈ 0.857**.
Then V(w*) = (36/49)(0.04) + (1/49)(0.09) + 2(6/49)(0.03) = 0.02939 + 0.00184 + 0.00735 = **0.03857**, so sd = **0.1964**. This is *lower than either asset's own sd* (0.20 and 0.30): the gain from diversification.

**(c)** With ρ = 1, Var = (wσ_X + (1 − w)σ_Y)², so sd is just the weighted average of the two sds. The equal-weight sd would be 0.5 × 0.2 + 0.5 × 0.3 = **0.25**, versus 0.2179 at ρ = 0.5. Diversification works exactly to the extent that ρ < 1.

---

### STAT1-B13 · Skewness and kurtosis from data
*Re-read: Theory §1.5.*

**(a)** The mean is 51/10 = **5.1**. The central moments (divisor n) are m₂ = **12.09**, m₃ = **91.872**, m₄ = **974.226**.

**(b)** Skewness = 91.872/12.09^1.5 = **2.185**. Kurtosis = 974.226/12.09² = 6.665, so the excess kurtosis is **3.665**. A strong positive skew and heavy tails: both come from the single value 15.

**(c)** Without the 15, the data 2, 3, 3, 4, 4, 4, 5, 5, 6 have mean 4 and are exactly symmetric about it: m₂ = 4/3, m₃ = 0, m₄ = 4. Skewness = **0** and kurtosis = 4/(16/9) = 2.25, so the excess kurtosis is **−0.75**. One observation took the skewness from 0 to 2.2 and the excess kurtosis from −0.75 to +3.7. Shape measures based on cubes and fourth powers are extremely outlier-sensitive.

---

### STAT1-B14 · Robust location and scale
*Re-read: Theory §1.10.*

**(a)**
- Mean: (45 + 100)/10 = **14.5**.
- Median: the average of the 5th and 6th values, (5 + 6)/2 = **5.5**.
- 10%-trimmed mean: drop 1 and 100; the mean of 2, …, 9 is **5.5**.
- 10%-winsorised mean: replace 1 → 2 and 100 → 9, giving 2, 2, 3, …, 8, 9, 9 with sum 55, so **5.5**.

**(b)** Absolute deviations from the median 5.5: 4.5, 3.5, 2.5, 1.5, 0.5, 0.5, 1.5, 2.5, 3.5, 94.5. Sorted: 0.5, 0.5, 1.5, 1.5, 2.5, 2.5, 3.5, 3.5, 4.5, 94.5, so the **MAD = 2.5** and the **scaled MAD = 1.4826 × 2.5 = 3.71**. The sample sd is **30.15**, eight times larger.

**(c)** The median, trimmed mean, winsorised mean and MAD resist the outlier (they barely move if 100 becomes 1000). The mean and the standard deviation do not: both are controlled by the single extreme value.

---

### STAT1-B15 · Harmonic ≤ geometric ≤ arithmetic
*Re-read: Theory §1.8.*

**(a)** AM − GM: (a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0. So AM ≥ GM, with equality iff a = b.
GM versus HM: HM = 2ab/(a + b) = (ab)/AM = GM²/AM. Since AM ≥ GM, GM²/AM ≤ GM²/GM = GM. So HM ≤ GM. Together: **HM ≤ GM ≤ AM**.

**(b)** For 2 and 8: AM = **5**, GM = √16 = **4**, HM = 2 × 16/10 = **3.2**. Indeed 3.2 ≤ 4 ≤ 5, and GM² = 16 = AM × HM = 5 × 3.2.

**(c)** Put 1 unit of money in each stock. Earnings bought per unit of money = 1/PE: 0.10, 0.05, 0.025, total 0.175 on 3 units, i.e. an earnings yield of 0.175/3 = 0.0583. The portfolio P/E is 1/0.0583 = **17.14**, the harmonic mean of 10, 20, 40. The arithmetic mean 23.33 would overstate it, because the expensive stock (P/E 40) delivers little earnings per unit of money and the cheap one delivers a lot. The averaging has to be done on the *earnings yield*.

---

### STAT1-B16 · Annualising
*Re-read: Theory §1.12.*

**(a)** The mean scales with the number of days: 0.05% × 252 = **12.6%**. The volatility scales with its square root: 1.2% × √252 = 1.2% × 15.875 = **19.05%**.

**(b)** Daily Sharpe = 0.05/1.2 = **0.0417**. Annualised = 0.0417 × √252 = **0.661** (the mean scales by 252 and the volatility by √252, so the ratio scales by √252).

**(c)** Weekly volatility = 1.2% × √5 = **2.68%**.

**(d)** If daily returns are uncorrelated, the *variances* add: Var(sum of 252 days) = 252σ², so the sd is σ√252. The sd of a sum is not the sum of the sds; multiplying by 252 would treat the days as perfectly correlated. The √T rule needs two assumptions: identical daily variance and no autocorrelation (see C15).

---

### STAT1-B17 · Volatility drag
*Re-read: Theory §1.12.*

**(a)** Simple returns: 102/100 − 1 = **+2.000%**; 99/102 − 1 = **−2.941%**; 103/99 − 1 = **+4.040%**; 101/103 − 1 = **−1.942%**.
Log returns: **0.019803**, **−0.029853**, **0.039609**, **−0.019608**.

**(b)** The log returns add to 0.019803 − 0.029853 + 0.039609 − 0.019608 = 0.009950 = ln(101/100) ✓.

**(c)**
- Arithmetic mean of simple returns: **0.2894% per day**.
- Geometric mean growth: (1.01)^(1/4) − 1 = **0.2491% per day**.
- Mean log return: 0.009950/4 = **0.2488%**.

The arithmetic mean overstates the realised growth, because it ignores the way ups and downs compound unevenly.

**(d)** The gap is 0.2894% − 0.2491% = 0.0403 percentage points (0.000403). The (population) variance of the four simple returns is 0.000810, and half of it is **0.000405**, almost identical to the gap. So gap ≈ σ²/2: the **volatility drag**.

---

### STAT1-B18 · Mean of rates versus pooled rate
*Re-read: Theory §1.8.*

**(a)** Branch A: 4/20 = **20%**. Branch B: 30/100 = **30%**.

**(b)** Average of the two rates: (20 + 30)/2 = **25%**. Overall rate: (4 + 30)/(20 + 100) = 34/120 = **28.3%**.

**(c)** 34/120 = (20/120) × 20% + (100/120) × 30% = (1/6)(20%) + (5/6)(30%) = 3.33 + 25 = 28.3%. The **weights are the branch sizes (1/6 and 5/6)**. The simple average of 25% gives each branch half the influence even though B produced five-sixths of the items.

**(d)** The two answers agree exactly when the branches are **the same size** (equal weights), or when the two rates are equal.


---

## Tier C — Challenge

### STAT1-C01 · The mean is within one sd of the median
*Re-read: Theory §1.2, §1.3, §1.5.*

**(a)** Let the data be x₁, …, xₙ with mean μ, median m and population standard deviation σ. Then
μ − m = (1/n)Σ(xᵢ − m), so
|μ − m| ≤ (1/n)Σ|xᵢ − m| (a sum of terms is at most the sum of their absolute values)
  ≤ (1/n)Σ|xᵢ − μ| (the median minimises Σ|xᵢ − c|, problem B03, so replacing m by μ can only increase it)
  ≤ √[(1/n)Σ(xᵢ − μ)²] = σ (the average of |Yᵢ| is at most the root of the average of Yᵢ², by Cauchy–Schwarz or Jensen).

So **|mean − median| ≤ σ**.

**(b)** For 1, 2, 6, 10, 100: μ = 23.8, m = 6, so |μ − m| = 17.8. The chain of inequalities reads 17.8 ≤ 107/5 = 21.4 ≤ 152.4/5 = 30.48 ≤ σ = 38.23 ✓. The mean can be far from the median in absolute terms, but never by more than one standard deviation.

---

### STAT1-C02 · Chebyshev: proof and sharpness
*Re-read: Theory §1.5.*

**(a)** Let A be the event {|X − μ| ≥ kσ}. Then
σ² = E(X − μ)² ≥ E[(X − μ)² · 1_A] ≥ k²σ² · P(A),
because on A we have (X − μ)² ≥ k²σ², and we dropped a non-negative part (outside A). Dividing by k²σ²: **P(A) ≤ 1/k²**.

**(b)** Take the distribution (for k = 2):
- X = −2σ with probability 1/8,
- X = +2σ with probability 1/8,
- X = 0 with probability 3/4.

The mean is 0 by symmetry and the variance is 2 × (1/8) × (2σ)² = σ² ✓. Then P(|X − μ| ≥ 2σ) = 1/8 + 1/8 = **1/4 = 1/k²**: the bound holds with equality. (In general put probability 1/(2k²) at each of ±kσ.) So no universal bound better than 1/k² exists; Chebyshev is the best possible "shape-free" guarantee, and it is loose for ordinary distributions only because ordinary distributions are not this extreme.

---

### STAT1-C03 · Properties of the sample mean
*Re-read: Theory §1.3, §1.7.*

**(a)** X̄ = (1/n)ΣXᵢ, and variances of independent terms add:
Var(X̄) = (1/n²) Σ Var(Xᵢ) = (1/n²) × nσ² = **σ²/n**.

**(b)** Cov(X̄, Xᵢ) = (1/n) Σⱼ Cov(Xⱼ, Xᵢ) = (1/n)σ², because independence kills every term except j = i. Then
Cov(X̄, Xᵢ − X̄) = Cov(X̄, Xᵢ) − Var(X̄) = σ²/n − σ²/n = **0**.
So the sample mean is uncorrelated with each deviation from itself (this becomes full independence for normal data, which is why the t-distribution of Chapter 3 exists).

**(c)** From B02, Σ(Xᵢ − X̄)² = Σ(Xᵢ − μ)² − n(X̄ − μ)². Taking expectations: nσ² − n × σ²/n = **(n − 1)σ²**. Therefore s² = (1/(n − 1)) Σ(Xᵢ − X̄)² has expectation σ²: **s² is an unbiased estimator of σ²**.

---

### STAT1-C04 · The law of total variance
*Re-read: Theory §1.7.*

**(a)** Let N = Σnᵍ and let x̄ be the overall mean. For a point xᵢ in group g, write xᵢ − x̄ = (xᵢ − x̄ᵍ) + (x̄ᵍ − x̄). Square and sum over group g:
Σ(xᵢ − x̄)² = Σ(xᵢ − x̄ᵍ)² + 2(x̄ᵍ − x̄) Σ(xᵢ − x̄ᵍ) + nᵍ(x̄ᵍ − x̄)².
The middle sum is zero (deviations from the group's own mean sum to zero), so the group contributes nᵍσᵍ² + nᵍ(x̄ᵍ − x̄)². Summing over groups and dividing by N,
 **σ² = Σ(nᵍ/N)σᵍ² + Σ(nᵍ/N)(x̄ᵍ − x̄)²** = within + between.

**(b)** N = 100.
- Mean: (10 × 50 + 30 × 60 + 60 × 70)/100 = 6500/100 = **65**.
- Within: (10 × 100 + 30 × 64 + 60 × 144)/100 = (1000 + 1920 + 8640)/100 = **115.6**.
- Between: (10 × 15² + 30 × 5² + 60 × 5²)/100 = (2250 + 750 + 1500)/100 = **45**.
- Total variance: 115.6 + 45 = **160.6**; sd = **12.67**.

Note that the total (160.6) exceeds every group's own variance (100, 64 and 144): the spread *between* the groups adds to the spread *within* them.

---

### STAT1-C05 · When the shortcut formula fails
*Re-read: Theory §1.7.*

**(a)** Variance does not change if we subtract 10⁹ from every value, so work with 4, 7, 13, 16: mean 10, squared deviations 36 + 9 + 9 + 36 = 90, so s² = 90/3 = **30**.

**(b)** A sum of squares is mathematically non-negative, so a negative variance can only come from rounding error. In the shortcut, Σx² ≈ 4 × 10¹⁸, and a 64-bit floating-point number carries about 16 significant digits, so numbers of that size are stored with a spacing of about 512. The true sum of squared deviations is just 90, far smaller than that spacing. The subtraction Σx² − n x̄² therefore returns rounding noise; in this example it returned −512, so s² = −512/3 = −170.67. The program is not "slightly off"; every digit is meaningless.

**(c)** Welford's update on the shifted values is exactly the calculation of B05: n = 4, mean = 10, M₂ = 90, so s² = **30**. It also works on the raw values: the update subtracts x from the running mean, and those two numbers (about 10⁹) differ by small amounts that are represented exactly, so the huge common part cancels *before* any squaring. The principle: **subtract first, square later**.

---

### STAT1-C06 · Equicorrelated averages and diversification
*Re-read: Theory §1.6.*

**(a)** Var(ΣXᵢ) has n variance terms σ² and n(n − 1) ordered pairs, each with covariance ρσ²:
Var(ΣXᵢ) = nσ² + n(n − 1)ρσ².
Dividing by n² for X̄:
 **Var(X̄) = σ²[1/n + (n − 1)ρ/n]**.

**(b)** As n → ∞, 1/n → 0 and (n − 1)/n → 1, so Var(X̄) → **ρσ²**. The part σ²/n of the risk vanishes with diversification, but the part ρσ² (the common component shared by every asset) does not. No amount of diversification across assets with correlation ρ can push the variance below ρσ².

**(c)** A variance cannot be negative, so nσ² + n(n − 1)ρσ² ≥ 0, i.e. 1 + (n − 1)ρ ≥ 0, i.e. **ρ ≥ −1/(n − 1)**. For n = 2 this allows ρ = −1; for n = 10 the most negative common correlation is −1/9; as n grows it approaches 0. You cannot have many variables that are *all* strongly negatively correlated with each other.

**(d)** For n = 10, σ = 0.2, ρ = 0.3: Var(X̄) = 0.04 × [0.1 + 0.9 × 0.3] = 0.04 × 0.37 = **0.0148**, sd = **0.1217**. The floor is σ√ρ = 0.2 × 0.5477 = 0.1095. Ten assets bring the sd down from 0.20 to 0.12, and most of what is left is the shared component.

---

### STAT1-C07 · Lognormal skewness and kurtosis
*Re-read: Theory §1.12.*

**(a)** Let w = e^{σ²}. Then E[S^k] = e^{k²σ²/2} = w^{k²/2}, so E[S] = w^{1/2}, E[S²] = w², E[S³] = w^{9/2}, E[S⁴] = w⁸. The mean is **w^{1/2} = e^{σ²/2}** and the variance is E[S²] − (E S)² = w² − w = **w(w − 1)**.

**(b)** Third central moment:
μ₃ = E[S³] − 3E[S]E[S²] + 2(E[S])³ = w^{9/2} − 3w^{5/2} + 2w^{3/2} = w^{3/2}(w³ − 3w + 2).
Factor w³ − 3w + 2 = (w − 1)²(w + 2). So μ₃ = w^{3/2}(w − 1)²(w + 2). Divide by (variance)^{3/2} = w^{3/2}(w − 1)^{3/2}:
 **skewness = (w + 2)√(w − 1) = (e^{σ²} + 2)√(e^{σ²} − 1)**.

**(c)** For σ = 0.5: w = e^{0.25} = 1.2840, so skewness = 3.2840 × √0.2840 = 3.2840 × 0.5329 = **1.750**. Excess kurtosis = e^{1} + 2e^{0.75} + 3e^{0.5} − 6 = 2.718 + 4.234 + 4.946 − 6 = **5.898**. Even when the *log*-returns are perfectly normal, the *prices* have strongly positive skewness and a large excess kurtosis. (Both are increasing in σ, so riskier assets are more skewed and heavier-tailed in price terms.)

---

### STAT1-C08 · The average that never settles: Cauchy
*Re-read: Theory §1.12.*

**(a)** The mean exists only if ∫|x| f(x) dx is finite. Here
∫|x|/(π(1 + x²)) dx = (2/π)∫₀^∞ x/(1 + x²) dx = (1/π)[ln(1 + x²)]₀^∞ = ∞.
Each tail contributes an infinite amount, with opposite signs, so ∞ − ∞ is undefined: **the Cauchy distribution has no mean** (and no variance).

**(b)** The characteristic function of a sum of independent variables is the product of their characteristic functions. For X̄ = (X₁ + … + Xₙ)/n:
φ_{X̄}(t) = [φ(t/n)]ⁿ = [e^{−|t|/n}]ⁿ = e^{−|t|}.
This is the characteristic function of a standard Cauchy. So **the average of n Cauchy variables has exactly the same distribution as a single one**.

**(c)** For normal data X̄ ~ N(μ, σ²/n): its spread shrinks like 1/√n, so more data always helps. For Cauchy data the spread of the average **does not shrink at all**: averaging a million observations is no better than using one. To estimate the centre of heavy-tailed data, use the **sample median** (or a trimmed mean). For the Cauchy, the median does converge, with a standard deviation of about π/(2√n). The lesson: whether "just collect more data and average" works depends on the tails.

---

### STAT1-C09 · Quartile conventions change the verdict
*Re-read: Theory §1.4.*

Data: 2, 3, 4, 5, 6, 7, 8, 9, 10, 17 (n = 10).

**(a)**

| Convention | Q1 | Q3 | IQR | Lower fence | Upper fence |
|---|---|---|---|---|---|
| (i) Linear, h = 1 + p(n − 1) | h = 3.25 → 4.25 | h = 7.75 → 8.75 | 4.5 | −2.5 | **15.5** |
| (ii) h = (n + 1)p | h = 2.75 → 3.75 | h = 8.25 → 9.25 | 5.5 | −4.5 | **17.5** |
| (iii) Tukey hinges | median of 2–6 = 4 | median of 7–17 = 9 | 5 | −3.5 | **16.5** |

(For (ii): Q1 = 3 + 0.75 × (4 − 3) = 3.75 and Q3 = 9 + 0.25 × (10 − 9) = 9.25.)

**(b)** The value 17 is flagged under (i) (17 > 15.5) and (iii) (17 > 16.5), but **not under (ii)** (17 < 17.5).

**(c)** The Tukey 1.5 × IQR rule is a screening heuristic, and for a borderline point the answer depends on a convention that is not part of the data. Conclusions: (1) always state which quartile definition you used; (2) treat a flag as a prompt to look at the point, not as a verdict that it is wrong; (3) for points near the fence, do not over-interpret.

---

### STAT1-C10 · The minimum-variance mix
*Re-read: Theory §1.6.*

**(a)** V(w) = w²σ_X² + (1 − w)²σ_Y² + 2w(1 − w)ρσ_Xσ_Y. Then
V′(w) = 2wσ_X² − 2(1 − w)σ_Y² + 2(1 − 2w)ρσ_Xσ_Y = 0,
which rearranges to w(σ_X² + σ_Y² − 2ρσ_Xσ_Y) = σ_Y² − ρσ_Xσ_Y, so
 **w* = (σ_Y² − ρσ_Xσ_Y)/(σ_X² + σ_Y² − 2ρσ_Xσ_Y)**.
The denominator equals Var(X − Y) > 0, so V is a convex parabola and w* is its minimum.

**(b)**

| ρ | w* | min variance | min sd |
|---|---|---|---|
| −0.5 | 0.632 | 0.01421 | 0.1192 |
| 0 | 0.692 | 0.02769 | 0.1664 |
| 0.5 | 0.857 | 0.03857 | 0.1964 |

In every case the minimum sd is below σ_X = 0.20, and the lower the correlation, the larger the gain.

**(c)** w* > 1 ⇔ σ_Y² − ρσ_Xσ_Y > σ_X² + σ_Y² − 2ρσ_Xσ_Y ⇔ ρσ_Xσ_Y > σ_X² ⇔ **ρ > σ_X/σ_Y** (here 2/3). Interpretation: if Y is highly correlated with X but riskier, Y is "X plus extra noise", so the best hedge is to **short** Y (w* > 1 means a negative weight on Y). At ρ = σ_X/σ_Y exactly, w* = 1 and diversification offers no improvement over holding the safer asset alone. (For ρ = 0.9, w* = 1.636 and the minimum sd is 0.176, below 0.20.)

---

### STAT1-C11 · Build your own Simpson reversal
*Re-read: Theory §1.7.*

**(a)** Treatment A: easy 9/10 = 90%, hard 30/100 = 30%. Treatment B: easy 80/100 = 80%, hard 2/10 = 20%. **A beats B in the easy group (90% vs 80%) and in the hard group (30% vs 20%).** Overall: A has (9 + 30)/110 = 39/110 = **35.5%** and B has (80 + 2)/110 = 82/110 = **74.5%**, so **B wins overall by a mile**.

**(b)** Suppose both treatments have the same fractions p₁ and p₂ = 1 − p₁ in the two groups. Each overall rate is a weighted average with the *same* weights: p₁r₁ + p₂r₂. If r₁ᴬ > r₁ᴮ and r₂ᴬ > r₂ᴮ, then p₁r₁ᴬ + p₂r₂ᴬ > p₁r₁ᴮ + p₂r₂ᴮ. With identical weights a reversal is impossible.

**(c)** A reversal needs (1) the groups to differ a lot in their success rates (here 80–90% versus 20–30%), and (2) the two treatments to be assigned to the groups in very different proportions, so that the treatment that is better in every group is mostly used on the hard group. Then the "hardness of the case" outweighs the treatment advantage in the pooled comparison. Whenever groups are not balanced across the thing being compared, compare within groups.

---

### STAT1-C12 · The inspection paradox
*Re-read: Theory §1.11.*

**(a)** The mean gap is ½ × 5 + ½ × 15 = **10 minutes**. Long gaps occupy 15 × ½ = 7.5 of the 10 minutes of an average pair of gaps, so a random arrival lands in a long gap with probability 7.5/10 = **0.75** (even though only half the gaps are long).

**(b)** If you land in a gap of length g, you arrive uniformly inside it and wait g/2 on average. The gap you land in is chosen with probability proportional to its length, so
E[wait] = Σ (g/2) · (g · P(g)/E[G]) = E[G²]/(2E[G]).
Here E[G²] = ½ × 25 + ½ × 225 = 125, so E[wait] = 125/(2 × 10) = **6.25 minutes**, versus the naive "half the mean gap" = 5. (The average gap you land in is E[G²]/E[G] = 12.5 minutes, longer than the typical 10.)

**(c)** For exponential gaps, E[G] = 1/λ and E[G²] = 2/λ², so E[wait] = (2/λ²)/(2/λ) = **1/λ**, the full mean gap, not half of it. This is the memoryless property: the waiting time is again exponential, and the gap you land in has mean 2/λ, twice the typical gap.

---

### STAT1-C13 · Size-biased averages in general
*Re-read: Theory §1.11.*

**(a)** Var(X) = E[X²] − (E[X])² ≥ 0, so E[X²] ≥ (E[X])². Dividing by E[X] > 0: **E[X²]/E[X] ≥ E[X]**. Equality holds iff Var(X) = 0, i.e. iff X is constant. So the size-biased average is bigger unless there is no variation at all.

**(b)** Since E[X²] = Var(X) + (E[X])² = (E[X])²(1 + CV²) with CV² = Var(X)/(E[X])²:
 E[X²]/E[X] = **E[X](1 + CV²)**.
The more variable the sizes (the larger the CV), the larger the inflation.

**(c)** In B09 the class sizes have mean 34 and variance 2320 − 34² = 1164 (using E[X²] = 23 200/10 = 2320). So CV² = 1164/1156 = 1.0069, and 34 × 2.0069 = **68.24**, matching the direct calculation. The student-experienced class size is about **twice** the average class size because the variability is as large as the mean (CV ≈ 1).

---

### STAT1-C14 · Where the volatility drag comes from
*Re-read: Theory §1.12.*

**(a)** The arithmetic mean is (20% − 10%)/2 = **5%**. The exact geometric mean is √(1.2 × 0.9) − 1 = √1.08 − 1 = **3.923%**. A 5% "average return" actually compounds at 3.92%.

**(b)** The long-run growth factor is 1 + g = exp(mean of ln(1 + R)). Expand ln(1 + R) about R = μ to second order:
ln(1 + R) ≈ ln(1 + μ) + (R − μ)/(1 + μ) − (R − μ)²/(2(1 + μ)²).
Take the average: the middle term averages to 0 and the last to σ²/(2(1 + μ)²), so
mean of ln(1 + R) ≈ ln(1 + μ) − σ²/(2(1 + μ)²).
Exponentiate and use e^{−x} ≈ 1 − x:
1 + g ≈ (1 + μ) − σ²/(2(1 + μ)), so **g ≈ μ − σ²/(2(1 + μ)) ≈ μ − σ²/2** when μ is small.

**(c)** The two returns deviate from the mean by ±0.15, so σ² = 0.0225. Then g ≈ 0.05 − 0.0225/(2 × 1.05) = 0.05 − 0.01071 = **3.929%**, very close to the exact 3.923%. The simpler μ − σ²/2 gives 3.875%. For μ = 8% and σ = 20%, the drag is about σ²/2 = **2 percentage points**, so the actual growth is about 6%. At σ = 40% the drag is 8 points and the growth is about 0: **volatility eats growth**, which is why maximising the average return is not the same as maximising wealth.

---

### STAT1-C15 · When √T scaling fails
*Re-read: Theory §1.12.*

**(a)** Var(r₁ + r₂) = Var(r₁) + Var(r₂) + 2Cov(r₁, r₂) = σ² + σ² + 2ρσ² = **2σ²(1 + ρ)**.

**(b)** Var(r₁ + … + r_T) has T variance terms σ² and covariance terms only between adjacent days. There are T − 1 adjacent pairs and each pair appears twice in the double sum, so the variance is **σ²[T + 2(T − 1)ρ]**.

**(c)** For T = 252:
- ρ = +0.1: variance = σ²(252 + 50.2) = 302.2σ², so the volatility is **17.38σ**, versus 15.87σ from the plain √252 rule. The plain rule *understates* the risk by about 9% (the true value is 9.5% larger).
- ρ = −0.1: variance = σ²(252 − 50.2) = 201.8σ², so the volatility is **14.21σ**. The plain rule *overstates* it (the true value is about 10.5% smaller).

Positive autocorrelation (momentum) means risk accumulates faster than √T; negative autocorrelation (mean reversion) means slower. A correlation of only 0.1 at lag 1 is enough to make the annualised volatility wrong by roughly 10%.

---

### STAT1-C16 · Robust scale estimation
*Re-read: Theory §1.10.*

**(a)** For X ~ N(μ, σ²), the MAD is the number m with P(|X − μ| ≤ m) = 1/2. In standard units this is P(|Z| ≤ m/σ) = 1/2, i.e. Φ(m/σ) = 0.75, so m/σ = Φ⁻¹(0.75) = **0.6745**. Thus MAD ≈ 0.6745σ and σ ≈ MAD/0.6745 = **1.4826 × MAD**.

**(b)** Sorted data: 9, 9, 10, 10, 10, 11, 11, 11, 12, 500.
- Median = (10 + 11)/2 = **10.5**.
- Absolute deviations from 10.5: six values of 0.5, three of 1.5, and 489.5. The 5th and 6th smallest are both 0.5, so **MAD = 0.5**, and the scaled MAD is **0.74**.
- Mean = **59.3** and sd = **154.8**.

**(c)** Without 500: the median is 10, MAD = 1, scaled MAD = **1.48**, mean = 10.33 and sd = **1.00**. The scaled MAD is of the right size in both cases (≈ 1); the sd jumps from 1.0 to 154.8 because of one number.

**(d)** The median of ten values is the average of the 5th and 6th sorted values. If you replace k values by arbitrarily large numbers they take the top k positions. With **k = 4** the 5th and 6th values are still among the six genuine ones, so the median stays finite. With **k = 5** the 6th value is one of the replaced ones, and the median can be made as large as you like. So up to 4 of 10 can be corrupted: the breakdown point is about **50%**, in contrast to the mean, which breaks with a single bad value.

---

### STAT1-C17 · A bound linking skewness and kurtosis
*Re-read: Theory §1.5.*

**(a)** Let Z be the standardised variable, E[Z] = 0 and E[Z²] = 1. Its skewness is γ = E[Z³] and its kurtosis is κ = E[Z⁴]. Now
- Cov(Z, Z²) = E[Z³] − E[Z]E[Z²] = γ,
- Var(Z) = 1,
- Var(Z²) = E[Z⁴] − (E[Z²])² = κ − 1.
By Cauchy–Schwarz, Cov(Z, Z²)² ≤ Var(Z) Var(Z²), so γ² ≤ κ − 1, i.e. **κ ≥ 1 + γ²**.

**(b)** For Bernoulli(p) with q = 1 − p: γ = (1 − 2p)/√(pq) and κ = (1 − 3pq)/(pq). Since (1 − 2p)² = 1 − 4pq,
1 + γ² = 1 + (1 − 4pq)/(pq) = (1 − 3pq)/(pq) = κ. **Equality holds** (because for a two-point variable Z² is an exact linear function of Z, so the correlation is ±1). For p = 0.2: pq = 0.16, γ = 0.6/0.4 = **1.5**, κ = (1 − 0.48)/0.16 = **3.25** = 1 + 1.5² ✓ (excess kurtosis 0.25).

**(c)** Strongly skewed data must have large kurtosis: skewness 2 forces kurtosis at least 5 (excess at least 2). You cannot have a heavily skewed distribution with thin tails. The inequality also shows that the smallest possible kurtosis of any distribution is 1 (a symmetric two-point distribution). Kurtosis is about tail weight, not "peakedness".

---

### STAT1-C18 · How well does the empirical CDF behave?
*Re-read: Theory §1.9.*

**(a)** nFₙ(t) counts how many of the n = 100 draws fall at or below t, so it is Binomial(100, 0.3). Hence E[Fₙ(t)] = **0.3** and the sd is √(0.3 × 0.7/100) = **0.0458**. Normal approximation: z = (0.2 − 0.3)/0.0458 = −2.18, so P(Fₙ(t) ≤ 0.2) ≈ Φ(−2.18) ≈ **0.0146**. (The exact binomial value is 0.0165, so the approximation is reasonable but not perfect in the tail.)

**(b)** DKW says P(sup|Fₙ − F| > ε) ≤ 2e^{−2nε²}. Require 2e^{−2nε²} ≤ 0.05, i.e. n ≥ ln(40)/(2ε²). For ε = 0.05: n ≥ 3.689/0.005 = 737.8, so **n = 738**.

**(c)** For ε = 0.01: n ≥ 3.689/0.0002 = 18 444.4, so **n = 18 445**. Making the guaranteed accuracy 5 times finer needs 25 times as much data, because accuracy improves like 1/√n.
