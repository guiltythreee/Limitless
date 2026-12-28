# Chapter 19 Solutions: Poisson Processes & Jump-Diffusion for Risk

**📋 [← Back to Chapter 19](../chapters/ch19_poisson_processes_jump_diffusion_risk.md) | [← Chapter 18 Solutions](ch18_solutions_a.md) | [Chapter 20 Solutions →](ch20_solutions_a.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 19.1: Poisson Process Basics [POISSON_001]](#exercise-19-1)
- [Exercise 19.2: Interarrival Times [POISSON_003]](#exercise-19-2)
- [Exercise 19.3: Compound Poisson - Mean and Variance [POISSON_002]](#exercise-19-3)
- [Exercise 19.4: Default Probability Calculation [CREDIT_002]](#exercise-19-4)
- [Exercise 19.5: CDS Spread Approximation [CREDIT_006]](#exercise-19-5)
- [Exercise 19.6: Poisson Simulation Algorithm [POISSON_004]](#exercise-19-6)
- [Exercise 19.7: Operational Risk LDA [OPRISK_002]](#exercise-19-7)
- [Exercise 19.8: Severity Distribution Comparison [OPRISK_001]](#exercise-19-8)
- [Exercise 19.9: Merton Model - Equity Valuation [CREDIT_001]](#exercise-19-9)
- [Exercise 19.10: Distance to Default [CREDIT_002]](#exercise-19-10)
- [Exercise 19.11: Credit Spread Sensitivity [CREDIT_003]](#exercise-19-11)
- [Exercise 19.12: Merton Model Calibration [CREDIT_001]](#exercise-19-12)
- [Exercise 19.13: Black-Cox First-Passage Model [CREDIT_004]](#exercise-19-13)
- [Exercise 19.14: Operational Risk Tail Buffer [OPRISK_003]](#exercise-19-14)
- [Exercise 19.15: CDS Pricing with Discrete Payments [CREDIT_006]](#exercise-19-15)
- [Exercise 19.16: CVA for Interest Rate Swap [CREDIT_007]](#exercise-19-16)
- [Exercise 19.17: Time-Varying Intensity [CREDIT_005]](#exercise-19-17)
- [Exercise 19.18: Integrated Operational Risk Analysis [OPRISK_001, OPRISK_002, OPRISK_003]](#exercise-19-18)
- [Exercise 19.19: Structural Model Trade Analysis [CREDIT_001-003]](#exercise-19-19)
- [Exercise 19.20: Model Comparison and Selection](#exercise-19-20)

---



## Basic Concepts (Questions 1-5)

<a id="exercise-19-1"></a>
### Exercise 19.1: Poisson Process Basics [POISSON_001]

**Given**: Bank IT system failures at rate λ = 0.4 per month

**Context**: This is an illustrative Poisson-arrival model for “incidents over time”. The purpose is to practice Poisson counting and expectation mechanics (not to claim a typical incident rate).

**(a) Probability of exactly 2 failures in 6 months**

💡 **Key Intuition**: What's the chance of exactly 2 rare events in 6 months? The Poisson process (see [POISSON_001](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-2-the-poisson-process---definition)) models this perfectly because IT failures are independent, rare events that occur randomly in time. Think of it like lightning strikes—unpredictable individually, but statistically regular over time.

🔗 **Connection**: We're using the basic Poisson counting property from Ch 19.1, where the number of arrivals in any time interval follows a Poisson distribution.

For a Poisson process, the number of events in time interval [0, t] follows:

$$P(N(t) = n) = \frac{(\lambda t)^n e^{-\lambda t}}{n!}$$

Here: λ = 0.4/month, t = 6 months, so λt = 0.4 × 6 = 2.4

$$P(N(6) = 2) = \frac{(2.4)^2 e^{-2.4}}{2!} = \frac{5.76 \times 0.0907}{2} = \frac{0.523}{2} = 0.261$$

**Answer**: 26.1% probability of exactly 2 failures in 6 months.

🎯 **Application (illustrative)**: If each IT failure costs USD 50,000, this scenario has a 26.1% chance of 2 failures (≈USD 100,000) over 6 months. Use this kind of calculation for rough budgeting or scenario planning.

**(b) Expected number of failures in one year**

💡 **Key Intuition**: Here's the beauty of Poisson processes—the expected value is simply rate times time! No complex integrals needed. If events arrive at rate λ, then over time t, you expect λt events.

For Poisson process: $\mathbb{E}[N(t)] = \lambda t$

Here: λ = 0.4/month, t = 12 months

$$\mathbb{E}[N(12)] = 0.4 \times 12 = 4.8$$

**Answer**: We expect 4.8 failures per year.

🎯 **Application (illustrative)**: The expected count is about 5 incidents per year. If you assign an average cost per incident, you can translate this into an expected annual loss for budgeting.

**(c) Probability of zero failures in 3 months**

💡 **Key Intuition**: What does "no failures" mean? It means the first event arrival time exceeds 3 months. This is the survival probability—the system "survives" without incident for the full period.

$$P(N(3) = 0) = \frac{(0.4 \times 3)^0 e^{-0.4 \times 3}}{0!} = e^{-1.2} = 0.301$$

**Answer**: 30.1% probability of no failures in 3 months.

🎯 **Application**: There's a 30% chance of a "quiet quarter" with no IT issues, but a 70% chance of at least one failure. This helps you plan IT staff resources and backup system readiness—don't be lulled into complacency by a quiet quarter!

⚠️ **Mistake**: Don't confuse "no failures" with "low risk." Even with 30% probability of zero failures, the 70% chance of at least one failure is significant.

---

<a id="exercise-19-2"></a>
### Exercise 19.2: Interarrival Times [POISSON_003]

**Given**: Corporate bonds default with intensity λ = 0.05 per year

**Context**: This is an illustrative intensity for a portfolio of corporate bonds. Actual default intensities vary widely by rating, sector, and regime; the goal here is to practice the exponential waiting-time mechanics implied by a Poisson process.

**(a) Expected time until next default**

💡 **Key Intuition**: How long should you wait for the next default? The expected waiting time is simply 1/λ. Think of it this way: if defaults happen at rate 0.05 per year, you expect to wait 1/0.05 = 20 years for one default. This is the fundamental relationship between intensity and interarrival times in Poisson processes.

🔗 **Connection**: This uses the exponential distribution for interarrival times (see [POISSON_003](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-3-interarrival-times-and-exponential-distribution)), which we studied in Ch 2.4. The key property: τ ~ Exp(λ) means $\mathbb{E}[\tau] = 1/\lambda$.

For Poisson process, interarrival times are exponential with parameter λ:

$$\mathbb{E}[\tau] = \frac{1}{\lambda} = \frac{1}{0.05} = 20 \text{ years}$$

**Answer**: We expect 20 years until the next default.

🎯 **Application**: You expect roughly one default every 20 years *on average* under a constant-intensity Poisson model. In that model there is no “clustering”; in reality, defaults can be correlated and intensities can be time-varying (which is why people use regime/intensity models).

**(b) Probability no default occurs within next 2 years**

💡 **Key Intuition**: What's the chance the portfolio "survives" 2 years without default? This is the survival probability—the chance that the exponential waiting time exceeds 2 years.

$$P(\tau \gt 2) = e^{-\lambda t} = e^{-0.05 \times 2} = e^{-0.1} = 0.905$$

**Answer**: 90.5% probability of no default in next 2 years.

🎯 **Application**: There's a 90.5% chance of no defaults in the next 2 years, but a 9.5% chance of at least one default. You can use this for setting risk limits and stress testing your portfolio.

**(c) Memoryless property application**

💡 **Key Intuition**: Here's the mind-bending part—the memoryless property says the past doesn't matter! Whether 1 year or 10 years have passed without default, the probability of surviving the next year is exactly the same. It's like the bond has amnesia—it doesn't "remember" being safe.

🔗 **Connection**: This is the defining property of exponential distributions (Ch 2.4). Mathematically: $P(\tau \gt s+t | \tau \gt s) = P(\tau \gt t)$.

Given 1 year has passed without default, the probability of no default in the next year is the same as the unconditional probability:

$$P(\tau \gt 1) = e^{-0.05 \times 1} = e^{-0.05} = 0.951$$

**Answer**: 95.1% probability (memoryless property means past doesn't affect future).

🎯 **Application**: This means that even if a bond has been "safe" for years, it doesn't become "safer"—the default risk remains constant. This is why you need regular credit rating updates rather than just relying on historical performance.

⚠️ **Mistake**: Don't think "It hasn't defaulted for 5 years, so it's safer now." The constant intensity model assumes default risk stays the same regardless of history. In reality, credit quality does evolve, which is why we need time-varying intensity models for some situations.

---

<a id="exercise-19-3"></a>
### Exercise 19.3: Compound Poisson - Mean and Variance [POISSON_002]

**Given**: λ = 4/year, $\mathbb{E}[Y] = 50,000$, $\mathbb{E}[Y^2] = 3.5 \times 10^9$

**Context**: This represents operational risk losses at a trading desk. The 4 losses per year could be from trading errors, system glitches, or compliance violations. Each loss averages USD 50,000, but the variance shows there's significant variability in loss amounts.

**(a) Expected annual loss**

💡 **Key Intuition**: How do we find total expected loss when both frequency AND severity are random? Here's the elegant answer: expected total loss equals the expected number of events times the expected loss per event. It's intuitive—if you expect 4 events averaging USD 50K each, you expect 4 × USD 50K = USD 200K total.

🔗 **Connection**: This is the compound Poisson process [POISSON_002](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-4-compound-poisson-process), where we add random jump sizes $Y_i$ to the Poisson counting process.

For compound Poisson: $\mathbb{E}[X(t)] = \lambda t \mathbb{E}[Y]$

$$\mathbb{E}[X(1)] = 4 \times 1 \times 50,000 = 200,000$$

**Answer**: Expected annual loss is USD 200,000.

🎯 **Application**: Your trading desk should budget USD 200,000 annually for operational losses. This is a significant amount that needs to be factored into P&L projections and risk limits—not just a rounding error!

**(b) Variance of annual losses**

💡 **Key Intuition**: The variance formula shows that both the frequency (λ) and the severity distribution ($\mathbb{E}[Y^2]$) contribute to total risk. Higher frequency or more variable severities both increase overall risk.

For compound Poisson: $\text{Var}[X(t)] = \lambda t \mathbb{E}[Y^2]$

$$\text{Var}[X(1)] = 4 \times 1 \times 3.5 \times 10^9 = 1.4 \times 10^{10}$$

**Answer**: Variance is $1.4 \times 10^{10}$ (dollars²).

**Risk Quantification**: This high variance indicates that annual losses can deviate significantly from the USD 200,000 expected value, making risk management challenging.

**(c) Standard deviation as multiple of mean**

$$\text{SD} = \sqrt{1.4 \times 10^{10}} = 118,322$$

$$\frac{\text{SD}}{\text{Mean}} = \frac{118,322}{200,000} = 0.592$$

**Answer**: Standard deviation is 0.592× the mean (59.2% of expected loss).

**Risk Assessment**: The coefficient of variation (SD/Mean) of 0.592 indicates moderate variability. This means losses can range from USD 82,000 to USD 318,000 (mean ± 1 SD) about 68% of the time, which is manageable for most risk management frameworks.

---

<a id="exercise-19-4"></a>
### Exercise 19.4: Default Probability Calculation [CREDIT_002]

**Given**: $V_0 = 150M$, $K = 100M$, $T = 1$ year, $\sigma_V = 20\\%$, $r = 4\\%$

**Context**: This is an illustrative Merton setup to practice the $d_1/d_2$ mechanics. In real calibration, the choice of maturity, leverage proxy $K$, and volatility inputs depends on the reference entity and the market instruments you’re matching.

**(a) Calculate $d_1$ and $d_2$**

💡 **Key Intuition**: What do $d_1$ and $d_2$ mean? They're "distance to default" measures borrowed from Black-Scholes (Ch 11). Think of $d_2$ as the answer to: "How many standard deviations would the firm value need to fall to trigger default?" A higher $d_2$ means safer—you're further from the danger zone.

🔗 **Connection**: The Merton model [CREDIT_001, CREDIT_002](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-3-merton-structural-credit-risk-model-1974) treats equity as a call option on firm assets (Ch 11.3). The formulas are identical to Black-Scholes, with firm value $V$ playing the role of stock price and debt $K$ as the strike.

Using Merton model formulas:

$$d_1 = \frac{\ln(V_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}$$

$$d_2 = d_1 - \sigma\sqrt{T}$$

$$d_1 = \frac{\ln(150/100) + (0.04 + 0.20^2/2) \times 1}{0.20\sqrt{1}} = \frac{0.4055 + 0.06}{0.20} = 2.328$$

$$d_2 = 2.328 - 0.20 = 2.128$$

**Answer**: $d_1 = 2.328$, $d_2 = 2.128$

🎯 **Application**: $d_2 = 2.128$ means the firm value needs to fall by more than 2.1 standard deviations to trigger default. This suggests the firm is in good financial health—comfortable breathing room above the default threshold.

**(b) Risk-neutral default probability**

💡 **Key Intuition**: Why "risk-neutral"? This probability uses the risk-free rate $r$ instead of the actual expected return $\mu$. It represents what the market is willing to pay for credit protection—not the true default probability, but the probability you need for no-arbitrage pricing.

🔗 **Connection**: This is the risk-neutral measure $\mathbb{Q}$ from Ch 15.2. Under $\mathbb{Q}$, all assets earn the risk-free rate, making pricing easier. Remember: use $\mathbb{Q}$ for pricing, $\mathbb{P}$ for risk management.

$$\mathbb{Q}(V_T \lt K) = \Phi(-d_2) = \Phi(-2.128) = 0.017$$

**Answer**: Risk-neutral default probability is 1.7%.

🎯 **Application**: This 1.7% probability is what credit markets are pricing in. If you could buy credit protection for less than 1.7%, you'd have an arbitrage opportunity—the market would be underpricing the risk!

⚠️ **Mistake**: Don't use risk-neutral probability for risk management decisions! It includes risk premia and isn't the true default probability.

**(c) Physical default probability with μ = 10%**

💡 **Key Intuition**: What's the actual chance of default based on fundamentals? That's the physical probability under measure $\mathbb{P}$. It uses the real expected return $\mu = 10\\%$ (not the risk-free rate), giving you the true economic default likelihood.

$$\mathbb{P}(V_T \lt K) = \Phi\left(-\frac{\ln(V_0/K) + (\mu - \sigma^2/2)T}{\sigma\sqrt{T}}\right)$$

$$= \Phi\left(-\frac{0.4055 + (0.10 - 0.20^2/2) \times 1}{0.20}\right) = \Phi\left(-\frac{0.4055 + 0.08}{0.20}\right) = \Phi(-2.428) \approx 0.008$$

**Answer**: Physical default probability is 0.8%.

🎯 **Application**: The risk-neutral probability (1.7%) is higher than the physical probability (0.8%) because the market prices in a risk premium. Investors demand higher compensation than just the expected loss, reflecting risk aversion and market frictions. This 2.1× ratio (1.7%/0.8%) is the credit risk premium.

📊 **Risk Management Insight**: This 0.8% physical probability suggests the firm is fundamentally sound, but the 1.7% risk-neutral probability shows the market is pricing in additional risks like liquidity constraints, operational issues, or systemic factors not captured in the simple Merton model.

---

<a id="exercise-19-5"></a>
### Exercise 19.5: CDS Spread Approximation [CREDIT_006]

**Given**: λ = 0.025, R = 40%

**Context**: This is an illustrative 5-year CDS under a constant-intensity model with a fixed recovery assumption. In practice, intensities and recoveries vary by name/seniority/regime and by market conventions.

**(a) CDS par spread approximation**

💡 **Key Intuition**: What should the CDS spread be? Think about it economically: the spread should roughly equal the expected loss rate. If defaults happen with intensity λ and you recover R, then you lose (1-R) per default. The expected loss rate is λ(1-R). This is the continuous-time approximation that works well for short maturities.

🔗 **Connection**: This uses the intensity model [CREDIT_005, CREDIT_006](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-4-3-credit-default-swaps-cds-pricing) where defaults arrive as a Poisson process with constant intensity λ. The approximation $s \approx \lambda(1-R)$ assumes continuous payments and zero interest rates.

Using the continuous-time approximation:

$$s \approx \lambda(1-R) = 0.025 \times (1-0.40) = 0.025 \times 0.60 = 0.015 = 150 \text{ bps}$$

**Answer**: 150 basis points.

🎯 **Application**: With these parameters, the continuous-time approximation gives 150 bps. Interpreting it: the protection buyer pays about 1.5% of notional per year for default protection (ignoring accrual and discounting details in this approximation).

**(b) Annual premium on USD 20M notional**

$$s \times \text{Notional} = 0.015 \times 20,000,000 = 300,000$$

**Answer**: USD 300,000 per year (paid quarterly: USD 75,000 per quarter).

**Cash Flow Impact**: This represents a significant annual cost for credit protection. The quarterly payments of USD 75,000 need to be factored into the firm's cash flow management and hedging costs.

**(c) Impact of recovery rate change to 30%**

$$s_{\text{new}} = 0.025 \times (1-0.30) = 0.025 \times 0.70 = 0.0175 = 175 \text{ bps}$$

**Change**: 175 - 150 = 25 bps increase.

**Explanation**: The linearity in $(1-R)$ reflects that higher recovery means lower loss given default, so less compensation (lower spread) is needed. The relationship is direct: spread scales linearly with $(1-R)$, so a 10 pp shift in recovery shifts the spread proportionally with the corresponding shift in $(1-R)$.

**Risk Management**: This shows how sensitive CDS spreads are to recovery assumptions. A 10% change in recovery (40% → 30%) increases the spread by 17% (150 → 175 bps), highlighting the importance of accurate recovery rate modeling.

---

## Intermediate Problems (Questions 6-12)

<a id="exercise-19-6"></a>
### Exercise 19.6: Poisson Simulation Algorithm [POISSON_004]

**Context**: This algorithm is crucial for Monte Carlo risk simulations. We're simulating operational losses over 2 years with 3 losses per year on average, where each loss follows a Lognormal distribution. This is the foundation for VaR calculations and stress testing.

**(a) Complete algorithm for compound Poisson process**

💡 **Key Intuition**: How do we simulate a compound Poisson process? We need two ingredients: (1) when do events happen? (2) how big are they? For timing, we generate exponential interarrival times. For sizes, we draw from the Lognormal distribution. It's like simulating a dice game where you roll to see when events happen, then roll again to see how big they are.

🔗 **Connection**: This uses the simulation methods [POISSON_004](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-5-simulation-of-poisson-processes) based on the inverse transform method (Ch 17.2) applied to exponential and Lognormal distributions.

```
Algorithm: Compound Poisson Simulation
Input: T = 2, λ = 3, Y_i ~ Lognormal(8, 1.2)
Output: Jump times {t_i} and jump sizes {Y_i}

1. Initialize: t = 0, N = 0, jumps = []
2. Set random seed: seed = 12345 (for reproducibility)
3. While t < T:
   a. Generate U ~ Uniform(0,1)
   b. Set τ = -ln(U)/λ  // Inverse transform for Exp(λ)
   c. Set t = t + τ
   d. If t > T, break
   e. Generate Y ~ Lognormal(8, 1.2)  // Using inverse transform
   f. Record: jumps.append((t, Y))
   g. Set N = N + 1
4. Return: N, jumps
```

**Pseudocode for reproducibility**:
```python
import numpy as np
np.random.seed(12345)  # Set seed for reproducibility
```

**Practical Implementation**: This algorithm is the backbone of operational risk VaR calculations. Each simulation run generates one possible scenario of losses over the 2-year period, and we run thousands of simulations to estimate the loss distribution.

**(b) Modification for time-varying intensity λ(t) = 2 + 0.5t**

💡 **Key Intuition**: When intensity varies over time, we can't use the simple exponential method. The thinning algorithm generates events at the maximum rate and then accepts/rejects them based on the current intensity. This is like "thinning out" a Poisson process.

Use thinning algorithm:
```
Algorithm: Thinning for Time-Varying Intensity
1. Set t = 0, N = 0, jumps = []
2. Find λ_max = max{2 + 0.5s : s ∈ [0, T]} = 2 + 0.5T = 3
3. While t < T:
   a. Generate τ ~ Exp(λ_max)  // Use maximum intensity
   b. Set t = t + τ
   c. If t > T, break
   d. Generate U ~ Uniform(0,1)
   e. If U < λ(t)/λ_max:  // Accept/reject based on current intensity
      - Generate Y ~ Lognormal(8, 1.2)
      - Record: jumps.append((t, Y))
      - Set N = N + 1
4. Return: N, jumps
```

**Economic Interpretation**: The increasing intensity λ(t) = 2 + 0.5t means losses become more frequent over time, perhaps due to deteriorating risk controls or increasing operational complexity.

**(c) Simulation runs for 99% VaR**

💡 **Key Intuition**: VaR estimation requires enough samples to accurately estimate extreme quantiles. The 99th percentile needs many more samples than the 50th percentile (median) for the same accuracy.

For stable 99% VaR estimation:
- **Minimum**: 10,000 runs (basic accuracy)
- **Recommended**: 100,000 runs (good precision)
- **High precision**: 1,000,000 runs

**Justification**: 99% VaR requires estimating the 99th percentile. With 100,000 runs, the 99th percentile is the 99,000th largest value, providing reasonable accuracy. For very high quantiles (e.g., 99.9%), you generally need many more simulations for stability.

**(d) Random seed specification**

```python
import numpy as np
import random

# Method 1: NumPy
np.random.seed(12345)

# Method 2: Python random
random.seed(12345)

# Method 3: Multiple seeds for parallel processing
seeds = [12345 + i for i in range(num_processes)]
```

**Reproducibility**: Setting random seeds is crucial for reproducible results in risk management and auditability. It ensures consistent results across different runs of the same model and makes debugging/validation feasible.

---

<a id="exercise-19-7"></a>
### Exercise 19.7: Operational Risk LDA [OPRISK_002]

**Given**: λ = 2.5/year, Lognormal(μ = 11, σ = 1.8)

**Context**: This represents a bank's internal fraud losses. The 2.5 losses per year could be from employee theft, external fraud, or system breaches. The Lognormal distribution with μ = 11, σ = 1.8 means losses average about USD 300,000 but can be much larger due to the heavy tail.

**(a) Expected annual loss**

💡 **Key Intuition**: How do we calculate expected loss for operational risk? We use the Loss Distribution Approach (LDA): frequency × severity. The frequency is λ = 2.5 per year, and the expected severity for Lognormal(μ, σ) is $e^{\mu + \sigma^2/2}$. Multiply them together!

🔗 **Connection**: This is the LDA framework [OPRISK_001, OPRISK_002](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-2-compound-poisson-for-operational-risk). It combines compound Poisson processes with heavy-tailed severity distributions.

$$\mathbb{E}[L(1)] = \lambda \mathbb{E}[Y] = 2.5 \times e^{11 + 1.8^2/2} = 2.5 \times e^{12.62} = 2.5 \times 302,750 = 756,875$$

**Answer**: Expected annual loss is USD 756,875.

🎯 **Application**: At USD 757K per year, this is a material operational risk that requires active management and monitoring. You need to budget for this in your annual loss provisions and ensure adequate internal controls.

**(b) Variance and standard deviation**

💡 **Key Intuition**: The variance formula shows how both frequency and severity contribute to total risk. The Lognormal distribution creates high variance due to its heavy tail, making risk management challenging.

$$\text{Var}[L(1)] = \lambda \mathbb{E}[Y^2] = 2.5 \times e^{2\mu + 2\sigma^2} = 2.5 \times e^{22 + 6.48} = 2.5 \times e^{28.48}$$

$$\text{Var}[L(1)] = 2.5 \times 2.337 \times 10^{12} = 5.84 \times 10^{12}$$

$$\text{SD} = \sqrt{5.84 \times 10^{12}} \approx 2,417,000$$

**Answer**: Variance = $5.84 \times 10^{12}$, Standard deviation ≈ USD 2,417,000.

**Risk Quantification**: The standard deviation of ~USD 2.4M is more than 3× the expected loss, indicating extreme variability. The 1-SD bound illustrates dispersion, but compound-Poisson losses are non-negative and right-skewed, so the actual tail of large losses (not the symmetric "mean ± 1 SD" band) is what matters for risk capital.

**(c) Normal approximation for 99% VaR**

$$\mathrm{VaR}_{0.99} \approx \mu + 2.33 \times \sigma = 756{,}875 + 2.33 \times 2{,}417{,}000 \approx 6{,}388{,}000$$

**Answer**: 99% VaR ≈ USD 6.39M (using normal approximation).

**Risk Management**: This means there's a 1% chance of losses exceeding USD 6.3M in any given year. This is a significant tail risk that requires substantial capital reserves.

**(d) Why normal approximation inadequate for 99.9% VaR**

💡 **Key Intuition**: Why can't we just use the normal approximation for extreme quantiles? Because the normal distribution has thin tails—it severely underestimates the probability of extreme losses. At the 99.9th percentile, we're way out in the tail where the difference matters enormously.

The normal approximation fails because:
1. **Fat tails**: Lognormal severity creates heavier tails than normal—large losses are much more likely
2. **Skewness**: Compound Poisson with Lognormal severity is highly right-skewed, not symmetric
3. **Tail behavior**: 99.9% VaR requires extreme quantiles where normal approximation severely underestimates risk
4. **Non-negativity**: Normal models can imply negative losses, requiring ad hoc truncation at zero—another sign the model is misspecified for losses

⚠️ **Mistake**: Don’t use a normal approximation for heavy-tailed loss models at extreme quantiles. You’ll typically underestimate tail risk.

🎯 **Application**: If you care about very high quantiles (e.g., 99.9%), use simulation or an approximation designed for positive, skewed, heavy-tailed losses (e.g., moment-matched lognormal)—not a normal approximation.

**(e) Quantifying the understatement**

💡 **Key Intuition**: We can quantify how much the normal approximation underestimates risk by comparing it to a more accurate Lognormal approximation. The difference is dramatic at extreme quantiles.

**Normal-based 99.9% VaR**:

$$\mathrm{VaR}_{\text{normal}} = 756{,}875 + 3.09 \times 2{,}417{,}000 \approx 8{,}225{,}000$$

**Lognormal-aggregate approximation** (using moment matching):

$$\mu_L = \ln(\mathbb{E}[L]) - \frac{1}{2}\ln(1 + \frac{\text{Var}[L]}{\mathbb{E}[L]^2}) = \ln(756,875) - \frac{1}{2}\ln(1 + 10.2) = 13.54 - 1.21 = 12.33$$

$$\sigma_L = \sqrt{\ln(1 + \frac{\text{Var}[L]}{\mathbb{E}[L]^2})} = \sqrt{\ln(11.2)} = 1.55$$

$$\mathrm{VaR}_{\text{lognormal}} = e^{12.33 + 3.09 \times 1.55} = e^{17.13} \approx 27{,}300{,}000$$

**Understatement factor**: USD 27.3M / 8.2M ≈ 3.3×

**Answer**: Normal approximation understates 99.9% VaR by a factor of ~3.3× due to fat tails.

**Capital Impact (Illustrative)**: This ~3.3× understatement shows why tail modeling matters: a normal approximation can materially understate the required buffer under any policy that links capital to high-quantile loss measures.

---

<a id="exercise-19-8"></a>
### Exercise 19.8: Severity Distribution Comparison [OPRISK_001]

**Model A**: Lognormal(μ = 12, σ = 1.5)  
**Model B**: Pareto(α = 2.5, y₀ = USD 200K)

**(a) Mean loss for each model**

**Lognormal**:

$$\mathbb{E}[Y_A] = e^{12 + 1.5^2/2} = e^{13.125} = 502,139$$

**Pareto**:

$$\mathbb{E}[Y_B] = \frac{\alpha y_0}{\alpha-1} = \frac{2.5 \times 200,000}{1.5} = 333,333$$

**Answer**: Lognormal mean = USD 502,139, Pareto mean = USD 333,333.

**(b) Which model has heavier tails?**

**Pareto has heavier tails** because:
- Pareto has power law decay: $f(y) \propto y^{-(\alpha+1)}$ for large y
- Lognormal has exponential decay in log space: $f(y) \propto e^{-(\ln y - \mu)^2/(2\sigma^2)}$
- For extreme quantiles, Pareto assigns much higher probability to very large losses

**(c) 99.9% quantile for each model**

**Lognormal**:

$$Q_{0.999} = e^{\mu + 3.09\sigma} = e^{12 + 3.09 \times 1.5} = e^{16.635} = 16,700,000$$

**Pareto**:

$$Q_{0.999} = y_0 \times (1-0.999)^{-1/\alpha} = 200,000 \times (0.001)^{-1/2.5} = 200,000 \times 15.85 = 3,170,000$$

**Answer**: Lognormal 99.9% quantile = USD 16.7M, Pareto = USD 3.17M.

**(d) Capital requirement comparison**

**Lognormal**: Capital = USD 16.7M - USD 0.5M = USD 16.2M  
**Pareto**: Capital = USD 3.17M - USD 0.33M = USD 2.84M

**Answer**: Lognormal requires more capital (USD 16.2M vs USD 2.84M) despite having lower mean loss.

**(e) Model risk and sensitivity test**

**Sensitivity to tail parameters**:
- **Lognormal σ**: 1.5 → 2.0 increases 99.9% VaR by factor of 2.7
- **Pareto α**: 2.5 → 2.0 increases 99.9% VaR by factor of 3.2

**Simple sensitivity test**:
1. Vary σ ∈ [1.0, 2.5] for Lognormal
2. Vary α ∈ [1.5, 3.0] for Pareto  
3. Calculate 99.9% VaR for each parameter set
4. Report range: [min VaR, max VaR] and coefficient of variation

**Answer**: Both models are highly sensitive to tail parameters. Pareto is more sensitive to α changes than Lognormal to σ changes.

---

<a id="exercise-19-9"></a>
### Exercise 19.9: Merton Model - Equity Valuation [CREDIT_001]

**Given**: $V_0 = 200M$, $K = 150M$, $T = 2$ years, $\sigma_V = 30\\%$, $r = 3\\%$

**Context**: This is an illustrative firm (assets/debt/volatility) to practice the Merton “equity-as-call” valuation and the implied risky-debt discount.

**(a) Market value of equity**

💡 **Key Intuition**: In the Merton model, equity is a call option on the firm's assets with strike price equal to the debt face value. If assets exceed debt at maturity, equity holders get the excess. If not, they get nothing (limited liability).

First calculate $d_1$ and $d_2$:

$$d_1 = \frac{\ln(200/150) + (0.03 + 0.30^2/2) \times 2}{0.30\sqrt{2}} = \frac{0.288 + 0.15}{0.424} = 1.033$$

$$d_2 = 1.033 - 0.30\sqrt{2} = 0.609$$

Using Merton formula:

$$E_0 = V_0 \Phi(d_1) - K e^{-rT} \Phi(d_2) = 200 \times 0.849 - 150 \times e^{-0.06} \times 0.729$$

$$= 169.8 - 141.3 \times 0.729 = 169.8 - 103.0 = 66.8M$$

**Answer**: Market value of equity is USD 66.8M.

**Economic Interpretation**: The equity value of USD 66.8M represents the market's assessment of the firm's value above its debt obligations. This is the "upside" that equity holders would receive if the firm performs well.

**(b) Market value of debt**

$$D_0 = V_0 - E_0 = 200 - 66.8 = 133.2M$$

**Answer**: Market value of debt is USD 133.2M.

**Credit Analysis**: The debt is worth USD 133.2M but has a face value of USD 150M, indicating a discount due to credit risk. This discount reflects the probability of default and potential losses.

**(c) Credit spread**

$$s = -\frac{1}{T} \ln\left(\frac{D_0}{K e^{-rT}}\right) = -\frac{1}{2} \ln\left(\frac{133.2}{150 \times e^{-0.06}}\right)$$

$$= -\frac{1}{2} \ln(0.9430) \approx 0.0298 = 298 \text{ bps}$$

**Answer**: Credit spread is 298 basis points.

**Market Context (illustrative)**: 298 bps is the spread implied by these toy inputs. In practice, you’d compare this to observed bond/CDS spreads and adjust inputs (or the model) if the gap is persistent.

**(d) Verification**

$$V_0 = E_0 + D_0 = 66.8 + 133.2 = 200.0 \checkmark$$

**Answer**: Verification confirms $V_0 = E_0 + D_0$.

**Model Validation**: This check ensures our calculations are consistent with the fundamental accounting identity that total firm value equals the sum of equity and debt values.

---

<a id="exercise-19-10"></a>
### Exercise 19.10: Distance to Default [CREDIT_002]

**Given**: Same firm as Exercise 19.9, with μ = 8%

**(a) Distance to default**

$$DD = \frac{\ln(V_0/K) + (\mu - \sigma^2/2)T}{\sigma\sqrt{T}} = \frac{0.288 + (0.08 - 0.30^2/2) \times 2}{0.30\sqrt{2}}$$

$$= \frac{0.288 + 0.07}{0.424} = 0.844$$

**Answer**: Distance to default is 0.844.

**(b) Interpretation**

**DD = 0.844 means the firm is 0.844 “asset-vol standard deviations” away from the default threshold under the physical-drift calculation.**  
Lower DD means the firm is closer to the default boundary in this stylized model, but whether you label it “distressed” depends on context and on how credible the Merton inputs are (choice of $K$, $\sigma_V$, horizon, etc.).

**(c) Impact of increased volatility to 40%**

$$DD_{\text{new}} = \frac{0.288 + (0.08 - 0.40^2/2) \times 2}{0.40\sqrt{2}} = \frac{0.288 + 0.00}{0.566} = 0.509$$

**Answer**: DD decreases to 0.509 (higher volatility increases default risk).

**(d) Volatility level for DD = 1**

Setting DD = 1 and solving for σ:

$$1 = \frac{0.288 + (0.08 - \sigma^2/2) \times 2}{\sigma\sqrt{2}}$$

$$1.414 \sigma = 0.288 + 0.16 - \sigma^2$$

$$\sigma^2 + 1.414 \sigma - 0.448 = 0$$

Using quadratic formula: σ ≈ 0.267 (26.7%)

**Answer**: DD = 1 when σ ≈ 26.7%.

---

<a id="exercise-19-11"></a>
### Exercise 19.11: Credit Spread Sensitivity [CREDIT_003]

**Given**: $V_0 = 120M$, $K = 80M$, $T = 1$ year, $r = 3\\%$

**(a) Credit spread for σ = 15%**

$$d_1 = \frac{\ln(120/80) + (0.03 + 0.15^2/2) \times 1}{0.15\sqrt{1}} = \frac{0.405 + 0.041}{0.15} = 2.973$$

$$d_2 = 2.973 - 0.15 = 2.823$$

$$D_0 = 80 e^{-0.03} \Phi(2.823) + 120 \Phi(-2.973) \approx 77.64 \times 0.9976 + 120 \times 0.00147 = 77.63$$

$$s = -\ln\left(\frac{77.63}{80 e^{-0.03}}\right) \approx 0.00013 = 1 \text{ bp}$$

**(b) Credit spreads for σ = 25% and σ = 35%**

**σ = 25%**:

$$d_1 = \frac{0.405 + (0.03 + 0.25^2/2)}{0.25} = \frac{0.405 + 0.0613}{0.25} = 1.865,   d_2 = 1.615$$

$$D_0 \approx 77.64 \times \Phi(1.615) + 120 \times \Phi(-1.865) = 77.64 \times 0.947 + 120 \times 0.031 = 73.52 + 3.72 = 77.24$$

$$s = -\ln\left(\frac{77.24}{77.64}\right) \approx 0.0052 = 52 \text{ bps}$$

**σ = 35%**:

$$d_1 = \frac{0.405 + (0.03 + 0.35^2/2)}{0.35} = \frac{0.405 + 0.0913}{0.35} = 1.418,   d_2 = 1.068$$

$$D_0 \approx 77.6 \times \Phi(1.068) + 120 \times \Phi(-1.418) = 77.6 \times 0.857 + 120 \times 0.078 = 66.5 + 9.4 = 75.9$$

$$s = -\ln\left(\frac{75.9}{77.6}\right) \approx 0.022 = 222 \text{ bps}$$

**(c) Sensitivity table**

| Volatility | Credit Spread | Change |
|------------|---------------|---------|
| 15% | 1 bp | - |
| 25% | 52 bps | +51 bps |
| 35% | 222 bps | +170 bps |

---

<a id="exercise-19-12"></a>
### Exercise 19.12: Merton Model Calibration [CREDIT_001]

**Given**: $E_0 = 75M$, $\sigma_E = 45\\%$, $K = 120M$, $T = 1$ year, $r = 3.5\\%$

**(a) Two-equation system**

**Equation 1** (Equity as call option):

$$E_0 = V_0 \Phi(d_1) - K e^{-rT} \Phi(d_2)$$

**Equation 2** (Equity volatility):

$$\sigma_E E_0 = \sigma_V V_0 \Phi(d_1)$$

where:

$$d_1 = \frac{\ln(V_0/K) + (r + \sigma_V^2/2)T}{\sigma_V\sqrt{T}}$$

$$d_2 = d_1 - \sigma_V\sqrt{T}$$

**(b) Initial guess**

**Total firm value**: $V_0 = E_0 + K e^{-rT} = 75 + 120 e^{-0.035} = 75 + 115.9 = 190.9M$

**Asset volatility**: $\sigma_V = \sigma_E \times E_0/V_0 = 0.45 \times 75/190.9 = 17.7\\%$

**(c) Iterative procedure**

```
1. Start with V₀ = 190.9M, σᵥ = 17.7%
2. For iteration i:
   a. Compute d₁, d₂ using current V₀, σᵥ
   b. Compute E_implied = V₀Φ(d₁) - Ke^(-rT)Φ(d₂)
   c. Compute σₑ_implied = σᵥV₀Φ(d₁)/E₀
   d. Compute errors:
      - Error₁ = |E_implied - 75M|/75M
      - Error₂ = |σₑ_implied - 0.45|/0.45
   e. Update V₀, σᵥ using Newton-Raphson or gradient descent
3. Stop when both errors < 0.001 (0.1%)
```

**(d) Potential challenges**

1. **Multiple solutions**: System may have multiple roots
2. **Convergence issues**: Poor initial guess may lead to divergence
3. **Constraints**: Must ensure $V_0 \gt 0$ and $\sigma_V \gt 0$
4. **Sensitivity**: Small input changes can cause large output changes
5. **Market efficiency**: Assumes equity market correctly prices credit risk

---

## Advanced Applications (Questions 13-17)

<a id="exercise-19-13"></a>
### Exercise 19.13: Black-Cox First-Passage Model [CREDIT_004]

**Given**: $V_0 = 100M$, $K = 80M$, $B = 60M$, $T = 1$ year, $\sigma = 25\\%$, $r = 3\\%$

**Context**: We're comparing two default models for the same firm. The Merton model checks default only at maturity (terminal condition), while Black-Cox allows default anytime the firm value hits barrier $B$ (first-passage). The barrier $B = 60M$ represents a covenant or liquidity threshold.

**(a) Merton terminal default probability**

💡 **Key Intuition**: In the Merton model, default happens only at maturity $T$ if $V_T \lt K$. It's like checking the firm's health once at the end—you ignore what happens in between.

$$d_2 = \frac{\ln(100/80) + (0.03 - 0.25^2/2) \times 1}{0.25\sqrt{1}} = \frac{0.223 - 0.001}{0.25} = 0.888$$

$$\mathbb{Q}(V_T \lt K) = \Phi(-d_2) = \Phi(-0.888) = 0.188 = 18.8\\%$$

**Answer**: Merton default probability is 18.8%.

**(b) Black-Cox barrier default probability**

💡 **Key Intuition**: Why Black-Cox? Because default can happen before maturity when the firm hits a critical threshold—maybe a covenant, a liquidity trigger, or another barrier that forces restructuring. Black-Cox models this as first-passage to barrier $B = 60M$.

🔗 **Connection**: This uses the first-passage time results [CREDIT_004](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-3-5-black-cox-model-first-passage-time-extension) from Ch 7.3 (Brownian motion hitting times) combined with the Merton framework. The reflection principle gives us the formula.

Using the Black-Cox formula:

$$\mathbb{Q}(\tau_B \leq T) = \Phi\left(-\frac{\ln(V_0/B) + (r - \sigma^2/2)T}{\sigma\sqrt{T}}\right) + \left(\frac{B}{V_0}\right)^{\frac{2(r - \sigma^2/2)}{\sigma^2}} \Phi\left(-\frac{\ln(V_0/B) - (r - \sigma^2/2)T}{\sigma\sqrt{T}}\right)$$

**First term**:

$$\Phi\left(-\frac{\ln(100/60) + (0.03 - 0.25^2/2) \times 1}{0.25\sqrt{1}}\right) = \Phi\left(-\frac{0.511 - 0.001}{0.25}\right) = \Phi(-2.04) = 0.021$$

**Second term**:

$$\left(\frac{60}{100}\right)^{\frac{2(0.03 - 0.25^2/2)}{0.25^2}} = 0.6^{\frac{2(-0.00125)}{0.0625}} = 0.6^{-0.04} \approx 1.02$$

$$\Phi\left(-\frac{0.511 + 0.001}{0.25}\right) = \Phi(-2.05) = 0.020$$

$$\mathbb{Q}(\tau_B \leq T) = 0.021 + 1.02 \times 0.020 \approx 0.021 + 0.020 = 0.041 = 4.1\\%$$

**Answer**: Black-Cox default probability is 4.1%.

**(c) Comparison**

**Merton (18.8%) > Black-Cox (4.1%)**

💡 **Key Intuition**: Wait, this seems backwards! Shouldn't Black-Cox give higher default probability since it allows default anytime, not just at maturity? Here's the twist: the barrier $B = 60M$ is much lower than the debt $K = 80M$. 

Think about it: Merton triggers default when $V_T \lt 80M$ at maturity. Black-Cox triggers default when $V_t \lt 60M$ anytime before maturity. Many paths can end below USD 80M but never hit USD 60M along the way. The lower barrier actually makes early default less likely!

⚠️ **Mistake**: Don't assume first-passage models always give higher default probabilities. It depends on where you set the barrier relative to the terminal threshold. If $B \gt K$, Black-Cox would give higher probability.

🎯 **Application**: This shows why barrier selection matters. A lower barrier means “early default” is harder to trigger; a higher barrier means earlier default happens more often. In practice, you choose/calibrate $B$ to reflect your notion of “default” (covenants, liquidity needs, refinancing constraints) and validate against market spreads and observed default experience.

**(d) Impact of higher barrier B = USD 70M**

Recalculating with B = USD 70M (V0 = 100, σ = 25%, r = 3%, T = 1):

$$\ln(V_0/B) = \ln(100/70) = 0.3567,\quad (r - \sigma^2/2)T = -0.00125$$

**First term**:

$$\Phi\left(-\frac{0.3567 - 0.00125}{0.25}\right) = \Phi(-1.4218) \approx 0.0775$$

**Power factor**:

$$\left(\frac{70}{100}\right)^{\frac{2(-0.00125)}{0.0625}} = 0.7^{-0.04} \approx 1.0146$$

**Second term**:

$$\Phi\left(-\frac{0.3567 + 0.00125}{0.25}\right) = \Phi(-1.4318) \approx 0.0759$$

$$\mathbb{Q}(\tau_B \leq T) = 0.0775 + 1.0146 \times 0.0759 \approx 0.0775 + 0.0770 = 0.1545 = 15.5\\%$$

**Answer**: Higher barrier increases default probability to 15.5%.

Note: when $B$ is close to $K$, the “gap” between the first-passage threshold and the terminal default threshold collapses, so the Black-Cox probability approaches the Merton-style terminal default probability and the early-exercise discount that drove part (b) shrinks.

**(e) Barrier selection in practice**

**What $B$ can represent** (modeling choices):
- **Covenant / refinancing thresholds**
- **Liquidity triggers** (short-term funding stress)
- **Balance-sheet constraints** (e.g., minimum asset value consistent with rolling debt)

**Time-varying barriers** might reflect:
- **Seasonal patterns**: Retail firms have higher B during holiday seasons
- **Economic cycles**: B increases during recessions
- **Covenant step-ups**: B increases as debt matures

---

<a id="exercise-19-14"></a>
### Exercise 19.14: Operational Risk Tail Buffer [OPRISK_003]

**Given**: λ = 1.8/year, Lognormal(μ = 10.5, σ = 2.0)

**(a) Expected annual loss**

$$\mathbb{E}[L(1)] = 1.8 \times e^{10.5 + 2.0^2/2} = 1.8 \times e^{12.5} = 1.8 \times 268,337 = 483,007$$

**Answer**: Expected annual loss is USD 483,007.

**(b) Monte Carlo simulation for 99.9% VaR**

```
Algorithm: Operational Risk VaR Simulation
1. Set random seed for reproducibility
2. For i = 1 to 100,000:
   a. Draw N_i ~ Poisson(1.8)  // Number of losses
   b. Draw Y_1, ..., Y_N_i ~ Lognormal(10.5, 2.0)  // Loss amounts
   c. Set L_i = sum of all Y_j
3. Sort L_1, L_2, ..., L_100,000
4. VaR_0.999 = L_99,900  // 99.9th percentile
5. Expected Shortfall = average of L_99,900 to L_100,000
```

**Convergence checks**:
- Monitor VaR estimate as sample size increases
- Stop when change < 1% over last 10,000 runs
- Use multiple random seeds to check stability

**(c) High-quantile capital proxy (illustrative)**

$$\text{Capital} = \mathrm{VaR}_{0.999} - \mathbb{E}[L] = 8.5M - 0.483M = 8.017M$$

**Answer**: The “unexpected loss” proxy (VaR minus expected loss) is USD 8.017M.

**(d) Capital multiple**

$$\text{Capital Multiple} = \frac{8.017M}{0.483M} = 16.6×$$

**Answer**: Capital is 16.6× expected loss in this toy example. Heavy-tailed severity can make this multiple large; the exact multiple is model- and policy-dependent.

---

<a id="exercise-19-15"></a>
### Exercise 19.15: CDS Pricing with Discrete Payments [CREDIT_006]

**Given**: 3-year CDS, USD 15M notional, λ = 0.03, R = 35%, r = 2.5%, quarterly payments

**Context**: This is an illustrative 3-year CDS with quarterly premium payments under a constant-intensity model and a fixed recovery assumption. In practice, intensities and recoveries depend on the reference entity, seniority, and market conventions.

**(a) Protection leg present value**

💡 **Key Intuition**: The protection leg represents the expected present value of payments made by the protection seller if default occurs. We need to integrate over all possible default times, weighting by the probability of default at each time.

$$\text{PV}_{\text{prot}} = N(1-R) \int_0^T e^{-rt} \lambda e^{-\lambda t} dt = 15M \times 0.65 \times 0.03 \times \frac{1-e^{-(0.025+0.03) \times 3}}{0.055}$$

$$= 9.75M \times 0.03 \times \frac{1-e^{-0.165}}{0.055} = 292,500 \times \frac{0.152}{0.055} = 808,364$$

**Answer**: Protection leg PV = USD 808,364.

**Economic Interpretation**: This means the protection seller expects to pay out USD 808,364 in present value terms if default occurs. This is the "cost" of providing the protection.

**(b) Premium leg with discrete quarterly payments**

💡 **Key Intuition**: The premium leg represents the expected present value of payments made by the protection buyer. Each payment is made only if the reference entity hasn't defaulted by that time.

Quarterly payment times: $t_i = 0.25, 0.5, 0.75, ..., 3.0$ (12 payments)

$$\text{PV}_{\text{prem}} = s \times 15M \times 0.25 \times \sum_{i=1}^{12} e^{-0.025 t_i} \times e^{-0.03 t_i}$$

$$= s \times 3.75M \times \sum_{i=1}^{12} e^{-0.055 t_i}$$

Calculating the sum:

$$\sum_{i=1}^{12} e^{-0.055 \times 0.25i} = \sum_{i=1}^{12} e^{-0.01375i} = e^{-0.01375} \frac{1-e^{-0.165}}{1-e^{-0.01375}} = 0.9863 \times \frac{0.1522}{0.01366} \approx 10.99$$

$$\text{PV}_{\text{prem}} = s \times 3.75M \times 10.99 \approx s \times 41.2M$$

**Answer**: Premium leg PV ≈ $s \times 41.2M$.

**Cash Flow Analysis**: The premium leg shows that the protection buyer will pay $s \times 41.2M$ in present value terms over the 3-year period, assuming no default.

**(c) Par CDS spread**

💡 **Key Intuition**: The par spread is the spread that makes the protection leg equal to the premium leg, so the CDS has zero value at inception.

Setting protection leg = premium leg:

$$808{,}364 = s \times 41{,}200{,}000$$

$$s = \frac{808{,}364}{41{,}200{,}000} \approx 0.0196 = 196 \text{ bps}$$

**Answer**: Par CDS spread ≈ 196 basis points.

**Market Context (illustrative)**: ~196 bps is the implied spread from these toy parameters. In practice, spreads vary widely by name, seniority, and market regime.

**(d) Comparison with approximation**

$$s_{\text{approx}} = \lambda(1-R) = 0.03 \times 0.65 = 0.0195 = 195 \text{ bps}$$

**Answer**: Approximation (195 bps) is very close to actual spread (196 bps), showing the approximation works well for this case.

**Model Risk**: This shows that the simple approximation works reasonably well for this maturity and payment frequency, with only a 1 bp difference.

**(e) Accrual-on-default impact**

💡 **Key Intuition**: If default occurs between payment dates, the protection buyer still owes the accrued premium for the partial period. This increases the cost of protection.

**Half-period accrual**: Add $s \times \text{Notional} \times 0.125$ (half of quarterly payment)

$$\text{Additional PV} \approx 0.0196 \times 15M \times 0.125 \approx 36{,}750$$

**New spread**: $s_{\text{new}} = \frac{808{,}364 + 36{,}750}{41{,}200{,}000} \approx 0.0205 = 205 \text{ bps}$

**Answer**: Accrual-on-default increases spread by ~9 bps (~4.5% increase), which is modest for quarterly frequency.

**Practical Impact**: This 4.6% increase shows that accrual-on-default is a modest factor in CDS pricing for this maturity and payment frequency. It's often included in real-world CDS contracts.

---

<a id="exercise-19-16"></a>
### Exercise 19.16: CVA for Interest Rate Swap [CREDIT_007]

**Given**: 4-year receiver swap, USD 50M notional, risk-free value = +USD 1.2M, λ = 0.04, R = 40%, EPE = USD 900K

**Context**: You've entered a receiver swap with a corporate counterparty. In a risk-free world, it's worth +USD 1.2M to you. But what if the counterparty defaults? CVA (Credit Valuation Adjustment) captures this credit risk.

**(a) CVA using simple approximation**

💡 **Key Intuition**: What's CVA? It's the expected loss from counterparty default. If the counterparty defaults (happens with intensity λ = 0.04), you lose your exposure (EPE = USD 900K on average), but you recover some (R = 40%). So expected loss is: probability × exposure × (1 - recovery).

🔗 **Connection**: This is the CVA framework [CREDIT_007](../chapters/ch19_poisson_processes_jump_diffusion_risk.md#section-19-4-4-credit-valuation-adjustment-cva). The simple approximation $\text{CVA} \approx (1-R) \cdot \lambda \cdot \text{EPE} \cdot T$ from Section 19.4.4 treats exposure and intensity as roughly constant over the deal horizon $T$.

$$\text{CVA} = (1-R) \times \lambda \times \text{EPE} \times T = 0.60 \times 0.04 \times 900{,}000 \times 4 = 86{,}400$$

**Answer**: CVA = USD 86,400 (with $T = 4$ years remaining on the 4-year swap).

🎯 **Application**: This USD 86,400 is the "cost of counterparty risk"—how much less the swap is worth due to default risk. You should charge this to the client or hedge it.

**(b) Risk-adjusted value**

💡 **Key Intuition**: The risk-free value (USD 1.2M) assumes no default. To get the true economic value, you subtract the credit risk cost (CVA):

$$V_{\text{adjusted}} = V_{\text{risk-free}} - \text{CVA} = 1{,}200{,}000 - 86{,}400 = 1{,}113{,}600$$

**Answer**: Risk-adjusted value = USD 1,113,600. CVA here is about 7.2% of the risk-free value — large enough to matter for pricing and P&L, not a rounding error.

⚠️ **Mistake**: Don’t forget CVA in P&L and pricing. If you price trades “risk-free” but manage a counterparty that can default, your realized P&L can look systematically worse than your model.

**(c) DVA calculation**

Assuming the bank's own recovery $R_1 = 0.40$ (same as the counterparty):

$$\text{DVA} = (1-R_1) \times \lambda_1 \times \text{ENE} \times T = 0.60 \times 0.015 \times 700{,}000 \times 4 = 25{,}200$$

**Answer**: DVA = USD 25,200.

**(d) Net bilateral adjustment**

$$\text{Net Adjustment} = \text{CVA} - \text{DVA} = 86{,}400 - 25{,}200 = 61{,}200$$

**Answer**: Net bilateral adjustment = USD 61,200.

**(e) Integral vs approximation comparison**

**Integral discount factor** (at $r = 2.5\\%$, $T = 4$):

$$\int_0^4 e^{-0.025t} dt = \frac{1-e^{-0.1}}{0.025} = \frac{0.0952}{0.025} = 3.806$$

**Small-rT approximation**: $T = 4$

**Ratio**: $3.806/4 = 0.9516$, so the simple-$T$ form **overstates** the discount factor (and CVA) by roughly $4/3.806 - 1 \approx 5\\%$.

**Answer**: The simple-$T$ approximation overstates the discount factor by ~5% at $r=2.5\\%$, $T=4$. So the “true” CVA in part (a) would be about USD 82,200 rather than USD 86,400 — same order of magnitude, and consistent with the chapter’s remark that the small-$rT$ form overstates CVA by a few percent at typical rates.

---

<a id="exercise-19-17"></a>
### Exercise 19.17: Time-Varying Intensity [CREDIT_005]

**Given**: $\lambda(t) = 0.02 + 0.01\sin(2\pi t)$

**(a) 1-year survival probability**

$$S(1) = \exp\left(-\int_0^1 \lambda(t)dt\right) = \exp\left(-\int_0^1 (0.02 + 0.01\sin(2\pi t))dt\right)$$

$$= \exp\left(-0.02 \times 1 - 0.01 \times \frac{-\cos(2\pi t)}{2\pi}\Big|_0^1\right)$$

$$= \exp\left(-0.02 - 0.01 \times \frac{-\cos(2\pi) + \cos(0)}{2\pi}\right)$$

$$= \exp\left(-0.02 - 0.01 \times \frac{-1 + 1}{2\pi}\right) = \exp(-0.02) = 0.980$$

**Answer**: 1-year survival probability is 98.0%.

**(b) 2-year survival probability**

$$S(2) = \exp\left(-\int_0^2 (0.02 + 0.01\sin(2\pi t))dt\right)$$

$$= \exp\left(-0.02 \times 2 - 0.01 \times \frac{-\cos(2\pi t)}{2\pi}\Big|_0^2\right)$$

$$= \exp\left(-0.04 - 0.01 \times \frac{-\cos(4\pi) + \cos(0)}{2\pi}\right)$$

$$= \exp\left(-0.04 - 0.01 \times \frac{-1 + 1}{2\pi}\right) = \exp(-0.04) = 0.961$$

**Answer**: 2-year survival probability is 96.1%.

**(c) Cumulative default probability over 2 years**

$$\mathbb{Q}(\tau \leq 2) = 1 - S(2) = 1 - 0.961 = 0.039 = 3.9\\%$$

**Answer**: 2-year default probability is 3.9%.

**(d) Economic interpretation**

This intensity function represents:
- **Base default risk**: 2% annual intensity (constant component)
- **Cyclical variation**: ±1% around the base (sine wave component)
- **Business cycle effects**: Default risk has an annual cycle (one peak per year)
- **Economic intuition**: Default risk varies with economic conditions, peaking during recessions and troughing during expansions

The sine function creates a "cyclical default environment" where the firm faces higher default risk during certain periods of the year.

---

## Comprehensive Problems (Questions 18-20)

<a id="exercise-19-18"></a>
### Exercise 19.18: Integrated Operational Risk Analysis [OPRISK_001, OPRISK_002, OPRISK_003]

**Given**: Three operational risk types with different frequencies and severities

**(a) Total expected annual loss**

**Type 1 (Fraud)**:

$$\mathbb{E}[L_1] = 0.3 \times e^{13 + 2^2/2} = 0.3 \times e^{15} = 0.3 \times 3,269,017 = 980,705$$

**Type 2 (System failures)**:

$$\mathbb{E}[L_2] = 2.5 \times e^{10 + 1.5^2/2} = 2.5 \times e^{11.125} = 2.5 \times 67{,}846 = 169{,}615$$

**Type 3 (Errors)**:

$$\mathbb{E}[L_3] = 5 \times e^{8 + 1^2/2} = 5 \times e^{8.5} = 5 \times 4{,}914 = 24{,}570$$

**Total expected loss**:

$$\mathbb{E}[L_{\text{total}}] = 980{,}705 + 169{,}615 + 24{,}570 \approx 1{,}174{,}890$$

**Answer**: Total expected annual loss is approximately USD 1,174,890.

**(b) Variance of total annual losses**

**Type 1 variance**:

$$\text{Var}[L_1] = 0.3 \times e^{2 \times 13 + 2 \times 2^2} = 0.3 \times e^{34} = 0.3 \times 5.83 \times 10^{14} = 1.75 \times 10^{14}$$

**Type 2 variance**:

$$\text{Var}[L_2] = 2.5 \times e^{2 \times 10 + 2 \times 1.5^2} = 2.5 \times e^{24.5} \approx 2.5 \times 4.37 \times 10^{10} = 1.09 \times 10^{11}$$

**Type 3 variance**:

$$\text{Var}[L_3] = 5 \times e^{2 \times 8 + 2 \times 1^2} = 5 \times e^{18} = 5 \times 6.57 \times 10^7 = 3.29 \times 10^8$$

**Total variance** (assuming independence):

$$\text{Var}[L_{\text{total}}] = 1.75 \times 10^{14} + 1.09 \times 10^{11} + 3.29 \times 10^8 \approx 1.751 \times 10^{14}$$

**Answer**: Total variance is $1.751 \times 10^{14}$.

**(c) Contribution analysis**

**Expected loss contribution**:
- Type 1: USD 980,705 / USD 1,174,890 ≈ 83.5%
- Type 2: USD 169,615 / USD 1,174,890 ≈ 14.4%
- Type 3: USD 24,570 / USD 1,174,890 ≈ 2.1%

**Variance contribution**:
- Type 1: $1.75 \times 10^{14} / 1.751 \times 10^{14} \approx 99.94\\%$
- Type 2: $1.09 \times 10^{11} / 1.751 \times 10^{14} \approx 0.06\\%$
- Type 3: $3.29 \times 10^8 / 1.751 \times 10^{14} \approx 0.00\\%$

**Answer**: Type 1 (fraud) dominates both expected loss (83.5%) and variance (99.94%) due to heavy-tailed Lognormal distribution.

**(d) Monte Carlo simulation design**

```
Algorithm: Portfolio Operational Risk VaR
1. Set random seed for reproducibility
2. For i = 1 to 1,000,000:
   a. For each risk type j = 1,2,3:
      - Draw N_j ~ Poisson(λ_j)
      - Draw Y_j1, ..., Y_jN_j from Lognormal(μ_j, σ_j)
      - Set L_j = sum of all Y_jk
   b. Set L_total_i = L_1 + L_2 + L_3
3. Sort L_total_1, ..., L_total_1,000,000
4. VaR_0.999 = L_total_999,000
5. Expected Shortfall = average of L_total_999,000 to L_total_1,000,000
```

**Convergence checks**:
- Monitor VaR estimate every 100,000 runs
- Stop when change < 0.5% over last 100,000 runs
- Use multiple random seeds to verify stability

**(e) Independence assumption critique**

**Realistic violations**:
- **Common shocks**: Economic downturns affect all risk types
- **Cascading failures**: System failures trigger fraud opportunities
- **Resource constraints**: High error frequency reduces fraud detection

**Impact on capital**:
- **Positive correlation**: Increases portfolio VaR (diversification benefit reduced)
- **Common shocks**: Can create "perfect storm" scenarios
- **Tail dependence**: Extreme events may be more likely than independence suggests

**(f) Simple correlation extension**

**Poisson mixture model**:
- Common factor Z ~ Gamma(α, β) affects all intensities
- Conditional intensities: λ_j|Z = Z × λ_j_base
- Creates positive correlation between risk types

**Qualitative impact**:
- **Higher VaR**: Correlation reduces diversification benefits
- **Fat tails**: Common shocks create more extreme scenarios
- **Capital increase**: May require 20-50% more capital depending on correlation level

---

<a id="exercise-19-19"></a>
### Exercise 19.19: Structural Model Trade Analysis [CREDIT_001-003]

**Given**: Two firms with different leverage and volatility

**(a) Distance to default for both firms**

**Firm A**: $V_0 = 500M$, $K = 300M$, $\sigma_V = 20\\%$, $T = 3$ years, $\mu = 8\\%$

$$DD_A = \frac{\ln(500/300) + (0.08 - 0.20^2/2) \times 3}{0.20\sqrt{3}} = \frac{0.511 + 0.18}{0.346} = 1.996$$

**Firm B**: $V_0 = 500M$, $K = 450M$, $\sigma_V = 15\\%$, $T = 3$ years, $\mu = 8\\%$

$$DD_B = \frac{\ln(500/450) + (0.08 - 0.15^2/2) \times 3}{0.15\sqrt{3}} = \frac{0.105 + 0.206}{0.260} = 1.196$$

**Answer**: DD_A = 1.996, DD_B = 1.196.

**(b) Risk-neutral default probabilities**

**Firm A**:

$$d_{2A} = \frac{\ln(500/300) + (0.04 - 0.20^2/2) \times 3}{0.20\sqrt{3}} = \frac{0.511 + 0.06}{0.346} = 1.650$$

$$\mathbb{Q}(V_T \lt K_A) = \Phi(-1.650) = 0.049 = 4.9\\%$$

**Firm B**:

$$d_{2B} = \frac{\ln(500/450) + (0.04 - 0.15^2/2) \times 3}{0.15\sqrt{3}} = \frac{0.105 + 0.086}{0.260} = 0.735$$

$$\mathbb{Q}(V_T \lt K_B) = \Phi(-0.735) = 0.231 = 23.1\\%$$

**Answer**: Firm A default probability = 4.9%, Firm B = 23.1%.

**(c) Credit spreads**

**Firm A**:

$$E_A = 500 \times \Phi(1.996) - 300 e^{-0.12} \times \Phi(1.650) = 500 \times 0.977 - 266.4 \times 0.951 = 488.5 - 253.3 = 235.2$$

$$D_A = 500 - 235.2 = 264.8$$

$$s_A = -\frac{1}{3} \ln\left(\frac{264.8}{300 e^{-0.12}}\right) = -\frac{1}{3} \ln(0.994) = 0.002 = 20 \text{ bps}$$

**Firm B**:

$$d_{1B} = d_{2B} + \sigma\sqrt{T} = 0.735 + 0.15\sqrt{3} \approx 0.735 + 0.260 = 0.995$$

$$E_B = 500 \times \Phi(0.995) - 450 e^{-0.12} \times \Phi(0.735) = 500 \times 0.840 - 399.6 \times 0.769 = 420.0 - 307.7 = 112.3$$

$$D_B = 500 - 112.3 = 387.7$$

$$s_B = -\frac{1}{3} \ln\left(\frac{387.7}{450 e^{-0.12}}\right) = -\frac{1}{3} \ln(0.970) \approx 0.010 = 101 \text{ bps}$$

**Answer**: Firm A spread = 20 bps, Firm B spread ≈ 101 bps.

**(d) Risk comparison**

| Metric | Firm A | Firm B | Riskier? |
|--------|--------|--------|----------|
| Distance to Default | 1.996 | 1.196 | B (lower DD) |
| Default Probability | 4.9% | 23.1% | B (higher prob) |
| Credit Spread | 20 bps | 101 bps | B (higher spread) |
| Leverage (K/V) | 60% | 90% | B (higher leverage) |

**Answer**: Firm B is riskier across all metrics due to higher leverage and lower distance to default.

**(e) Investment choice**

**Choose Firm A** because:
- **Lower default risk**: 4.9% vs 23.1%
- **Higher recovery**: More assets relative to debt
- **Better risk-return**: 20 bps spread for 4.9% default risk vs 101 bps for 23.1%
- **Investment grade**: DD > 1.5 suggests investment grade

**(f) Impact of increased volatility for Firm B**

**New DD_B with σ = 25%**:

$$DD_B = \frac{0.105 + (0.08 - 0.25^2/2) \times 3}{0.25\sqrt{3}} = \frac{0.105 + 0.146}{0.433} = 0.580$$

**New default probability**: $\Phi(-0.580) \approx 0.281 = 28.1\\%$

**Answer**: Higher volatility makes Firm B even riskier (DD drops to 0.580, default probability increases to 28.1%).

---

<a id="exercise-19-20"></a>
### Exercise 19.20: Model Comparison and Selection

**Given**: Four different credit assets requiring different modeling approaches

**Context**: As a credit portfolio manager, you need to choose the right model for each asset. This isn't just academic—the wrong model can lead to massive mispricing and capital misallocation.

**(a) Model selection for each asset**

💡 **Key Intuition**: How do you choose between structural (Merton/Black-Cox) and intensity models? Ask yourself: (1) Is equity data available? (2) Is default driven by firm fundamentals or sudden shocks? (3) What's the use case—trading or long-term analysis?

**Asset 1: Apple Inc. 5-year bond (AAA-rated, liquid equity)**
- **Choice**: **Structural model (Merton/Black-Cox)**
- **Justification**: 
  - Liquid equity available for calibration (key requirement!)
  - Investment-grade credit quality → defaults driven by fundamentals
  - Long-term maturity (5 years) → structural factors matter
  - Economic interpretation valuable for portfolio analysis

🎯 **Application**: For Apple, you can observe equity volatility daily and calibrate the Merton model. This gives you economic insight into credit deterioration before it shows up in spreads.

**Asset 2: High-yield corporate bond rated B (distressed firm)**
- **Choice**: **Intensity model**
- **Justification**:
  - Distressed firms have sudden defaults (not gradual asset decline)
  - Structural model assumes smooth firm value evolution—unrealistic here
  - High-yield bonds often default due to liquidity, not asset value
  - Market-based pricing more appropriate for trading

⚠️ **Mistake**: Don't use Merton for distressed firms! The assumption of continuous diffusion breaks down when default can happen suddenly due to liquidity crises, covenant violations, or fraud.

**Asset 3: Argentine sovereign bond (emerging market)**
- **Choice**: **Intensity model only**
- **Justification**:
  - No "firm value" concept for sovereigns
  - Structural model doesn't apply
  - Historical default data available
  - Political/economic factors drive defaults

**Asset 4: CDS contract on BBB-rated financial institution**
- **Choice**: **Intensity model**
- **Justification**:
  - Market standard for CDS pricing
  - Calibrate directly to CDS market
  - Short-term focus (CDS typically 1-5 years)
  - Computational efficiency for trading

**(b) Key inputs/calibration data**

**Structural models**:
- Equity price and volatility
- Debt structure and maturity
- Risk-free rate
- Asset volatility (calibrated)

**Intensity models**:
- CDS spreads (market data)
- Historical default frequencies
- Recovery rate assumptions
- Risk-free rate curve

**(c) Main limitations**

**Structural models**:
- Require liquid equity (not available for private firms)
- Underestimate short-term spreads
- Miss sudden defaults (fraud, liquidity)
- Complex calibration

**Intensity models**:
- No economic interpretation
- Require market data
- May not capture fundamental credit deterioration
- Less useful for long-term analysis

**(d) CDS spread discrepancy analysis**

**Market spread (50 bps) > Model spread (20 bps)**

**Possible explanations**:
1. **Measure difference**: Market uses risk-neutral Q, model uses physical P
2. **Liquidity premium**: CDS market demands liquidity compensation
3. **Model limitations**: Merton model underestimates short-term risk
4. **Market inefficiency**: CDS market overprices risk
5. **Additional risks**: Model doesn't capture operational, legal, or regulatory risks

**(e) Comprehensive framework**

```
Portfolio Credit Risk Framework:

1. Asset Classification:
   - Sovereigns → Intensity only
   - Public corporates with liquid equity → Structural + Intensity
   - Private corporates → Intensity only
   - Credit derivatives → Intensity only

2. Model Selection Matrix:
   - Short-term (< 1 year) → Intensity
   - Long-term (> 3 years) → Structural + Intensity
   - Trading desk → Intensity
   - Portfolio analysis → Structural + Intensity

3. Calibration Priority:
   - Market data available → Use market-implied parameters
   - Limited data → Use historical + expert judgment
   - Model uncertainty → Use multiple models, take conservative estimate

4. Validation:
   - Backtest against historical defaults
   - Compare with market prices
   - Stress test under extreme scenarios
   - Regular model review and updates
```

**Answer**: Use a hybrid approach that combines structural models for economic insight with intensity models for market pricing, selecting the appropriate model based on asset type, data availability, and use case.

---

**📚 End of Chapter 19 Solutions**

**Total Solutions**: 20 comprehensive exercises covering all major concepts from Poisson processes to credit risk modeling.

**Key Learning Outcomes**:
- Master Poisson process mathematics and applications
- Understand operational risk modeling and high-quantile tail estimation  
- Apply Merton and Black-Cox structural credit models
- Price credit derivatives using intensity models
- Select appropriate models for different credit assets

**Next**: [Chapter 20 Solutions](ch20_solutions_a.md) - Jump-Diffusion for Equity Derivatives
