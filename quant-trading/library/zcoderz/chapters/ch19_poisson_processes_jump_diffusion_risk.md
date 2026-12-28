# Chapter 19: Poisson Processes & Jump-Diffusion for Risk

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 18](ch18_greeks_transform_methods_calibration.md) | [Ch 20 →](ch20_jump_diffusion_equity_derivatives.md) | [💡 Solutions](../solutions/ch19_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (jumps and rare events are intuitive)
- Mathematical: ⭐⭐⭐☆☆ (Poisson process theory, intensity functions)
- Implementation: ⭐⭐⭐☆☆ (simulating jump processes)
- Production: ⭐⭐⭐☆☆ (jumps matter significantly for risk management)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Modeling tail risk and rare events
- **Quant Trader**: Important - Understanding jump risk in portfolio hedging
- **Quant Developer**: Important - Simulating jump-diffusion processes
- **Model Risk**: Important - Validating jump model assumptions and intensity estimates

**Prerequisites**: 
- Ch 7: Brownian Motion (continuous stochastic processes)
- Ch 10: SDEs (adding jump components to diffusions)

**After this chapter, you can claim on your CV**:
- "Implemented compound Poisson processes for modeling rare market events and operational risk"
- "Developed jump-diffusion simulation engines for tail risk analysis and stress testing"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Prerequisites](#prerequisites)
- [Section 19.1: Poisson Processes - Foundations](#section-19-1-poisson-processes---foundations)
  - [19.1.1 Introduction: Why Jumps Matter in Finance](#section-19-1-1-introduction-why-jumps-matter-in-finance)
  - [19.1.2 The Poisson Process - Definition](#section-19-1-2-the-poisson-process---definition)
  - [19.1.3 Interarrival Times and Exponential Distribution](#section-19-1-3-interarrival-times-and-exponential-distribution)
  - [19.1.4 Compound Poisson Process](#section-19-1-4-compound-poisson-process)
  - [19.1.5 Simulation of Poisson Processes](#section-19-1-5-simulation-of-poisson-processes)
  - [19.1.6 Why Normal Models Fail: Empirical Evidence](#section-19-1-6-why-normal-models-fail-empirical-evidence)
- [Section 19.2: Compound Poisson for Operational Risk](#section-19-2-compound-poisson-for-operational-risk)
  - [19.2.1 Operational Risk: Definition and Examples](#section-19-2-1-operational-risk-definition-and-examples)
  - [19.2.2 Frequency-Severity Decomposition](#section-19-2-2-frequency-severity-decomposition)
  - [19.2.3 Loss Severity Distributions](#section-19-2-3-loss-severity-distributions)
  - [19.2.4 Aggregating Losses: Convolution](#section-19-2-4-aggregating-losses-convolution)
  - [19.2.5 VaR and Regulatory Capital for Operational Risk](#section-19-2-5-var-and-regulatory-capital-for-operational-risk)
  - [19.2.6 Worked Example: Complete Operational Risk Model](#section-19-2-6-worked-example-complete-operational-risk-model)
- [Section 19.3: Merton Structural Credit Risk Model (1974)](#section-19-3-merton-structural-credit-risk-model-1974)
  - [19.3.1 Introduction: Corporate Debt as an Option](#section-19-3-1-introduction-corporate-debt-as-an-option)
  - [19.3.2 The Merton (1974) Model - Mathematical Setup](#section-19-3-2-the-merton-1974-model---mathematical-setup)
  - [19.3.3 Default Probability and Credit Spreads](#section-19-3-3-default-probability-and-credit-spreads)
  - [19.3.4 Distance to Default and Practical Calibration](#section-19-3-4-distance-to-default-and-practical-calibration)
  - [19.3.5 Black-Cox Model: First-Passage Time Extension](#section-19-3-5-black-cox-model-first-passage-time-extension)
  - [19.3.6 Limitations and Extensions](#section-19-3-6-limitations-and-extensions)
- [Section 19.4: Intensity Models & Credit Derivatives](#section-19-4-intensity-models-credit-derivatives)
  - [19.4.1 Intensity-Based Approach: The Alternative Paradigm](#section-19-4-1-intensity-based-approach-the-alternative-paradigm)
  - [19.4.2 Survival Probability and Hazard Rate](#section-19-4-2-survival-probability-and-hazard-rate)
  - [19.4.3 Credit Default Swaps (CDS) Pricing](#section-19-4-3-credit-default-swaps-cds-pricing)
  - [19.4.4 Credit Valuation Adjustment (CVA)](#section-19-4-4-credit-valuation-adjustment-cva)
  - [19.4.5 Structural vs Intensity: When to Use Each](#section-19-4-5-structural-vs-intensity-when-to-use-each)
  - [19.4.6 Mathematical Foundation: Stochastic Intensity Processes](#section-19-4-6-mathematical-foundation-stochastic-intensity-processes)
- [Summary](#summary)
  - [Key Takeaways](#key-takeaways)
  - [Practical Decision Framework](#practical-decision-framework)
  - [Looking Ahead](#looking-ahead)
- [Key Concepts Registry](#key-concepts-registry)
  - [**Poisson Process Concepts**](#poisson-process-concepts)
  - [**Operational Risk Concepts**](#operational-risk-concepts)
  - [**Credit Risk Concepts**](#credit-risk-concepts)
- [Quick Reference Card](#quick-reference-card-chapter-19-poisson-processes-jump-diffusion-risk)
- [References](#references)
- [Exercises](#exercises)
  - [Basic Concepts (Questions 1-5)](#basic-concepts-questions-1-5)
  - [Intermediate Problems (Questions 6-12)](#intermediate-problems-questions-6-12)
  - [Advanced Applications (Questions 13-17)](#advanced-applications-questions-13-17)
  - [Comprehensive Problems (Questions 18-20)](#comprehensive-problems-questions-18-20)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

- **Poisson process**: $N(t)$ counts events; $N(t)-N(s)\sim\text{Poisson}(\lambda(t-s))$ with independent, stationary increments.
- **Interarrival times**: Poisson arrivals imply i.i.d. waiting times $\tau\sim\text{Exp}(\lambda)$ (memoryless).
- **Compound Poisson**: aggregate loss $L_T=\\sum_{i=1}^{N(T)}Y_i$ gives a clean frequency–severity framework (operational risk, insurance-style loss modeling).
- **Jump paths**: jump processes are **càdlàg** (right-continuous with left limits): piecewise-constant with discrete jumps.
- **Jump-diffusion preview**: in asset models, combine diffusion + compound Poisson; the drift needs a compensator so you don’t “double count” expected jump gains/losses.
- **Credit risk**: structural (Merton/Black–Cox) vs intensity (hazard-rate/Cox) views; intensity models are typically the workhorse for CDS/CVA pricing.
- **Production habit**: keep $\\mathbb{P}$ vs $\\mathbb{Q}$ separate (historical estimation vs market calibration), and don’t scale annual intensities to daily risk without doing the math.

---


## Prerequisites

- **Chapter 2**: Statistical Foundations (Poisson distribution, exponential distribution)
- **Chapter 7**: Brownian Motion & Path Properties (first-passage times, reflection principle)
- **Chapter 10**: Stochastic Differential Equations (SDEs, simulation)
- **Chapter 11**: Black-Scholes Model (option pricing framework)
- **Chapter 15**: Risk-Neutral Pricing & Fundamental Theorems

---

## Section 19.1: Poisson Processes - Foundations

### 19.1.1 Introduction: Why Jumps Matter in Finance

**The Problem We Face**:
You've learned how Brownian motion beautifully models continuous price evolution, but real markets tell a different story. What happens when a firm suddenly defaults? When a major operational incident hits? When the market makes a move that looks “astronomically unlikely” under a normal model? These aren’t gradual moves—they’re sudden, discrete shocks that diffusion-only models struggle to capture.

**Why Normal Models Fail**:
Historically, markets have experienced large one-day moves that look extremely unlikely under a normal i.i.d. model. This is a strong hint that returns have **fat tails**, **time-varying volatility**, and sometimes **jump-like** behavior that continuous diffusions miss.

**What We'll Discover**:
- **Rare events arrive randomly**: Like earthquakes or system failures, financial shocks follow Poisson processes
- **Credit risk is optionality**: When a firm defaults, equity holders "walk away"—this is exactly like an option expiring worthless
- **Operational losses compound**: Each loss has random size, creating compound Poisson processes for risk management
- **Two approaches to credit**: Structural models (firm value hits barrier) vs intensity models (exogenous default events)

**The Journey Ahead**:
We'll start with the mathematics of counting rare events (Poisson processes), then apply this to operational risk where losses arrive randomly with random sizes. Next, we'll see how credit risk connects to option pricing through the Merton model. Finally, we'll explore intensity-based credit models and their applications to credit derivatives.

💡 **Key Intuition**
"Think of Brownian motion as modeling the continuous flow of information. Poisson processes model the sudden arrival of news—defaults, crashes, fraud discoveries. Real markets need both: continuous evolution punctuated by discrete shocks."

---

<a id="section-19-1-poisson-process"></a>

### 19.1.2 The Poisson Process - Definition

**The Problem We Need to Solve**:
How do we model events that arrive randomly over time? Think of defaults in a bond portfolio, system failures at a bank, or earthquakes in a region. These events share three key properties:
1. They arrive at random times
2. The number of arrivals in any time period depends only on the length of that period
3. Arrivals in non-overlapping periods are independent

**The Intuition**:
Imagine you're counting cars passing a checkpoint. On average, λ = 3 cars pass per minute. In any given minute, you might see 0, 1, 2, 3, or more cars—but the average is 3. The key insight: the number of cars in the next minute doesn't depend on how many cars you've already seen today. This "memoryless" property is what makes Poisson processes so powerful for modeling rare events.

**The Mathematical Definition** :
A counting process $N(t)$ is a **Poisson process** with intensity $\lambda \gt 0$ if:
1. **$N(0) = 0$**: We start counting from zero
2. **Independent increments**: $N(t) - N(s)$ independent of past for $t \gt s$ (memoryless)
3. **Stationary increments**: $N(t) - N(s) \sim \text{Poisson}(\lambda(t-s))$ (depends only on time length)
4. **No simultaneous jumps**: $P(N(t+h) - N(t) \geq 2) = o(h)$ (rare events arrive one at a time)

**What This Means**:
- **λ = intensity**: average arrival rate (events per unit time)
- **Small intervals**: In $[t, t+h)$: $P(\text{one event}) \approx \lambda h$, $P(\text{no events}) \approx 1 - \lambda h$
- **Memoryless**: Past arrivals don't affect future arrival probability
- **Rare events**: As $h \to 0$, multiple simultaneous arrivals become negligible

**Mathematical Properties**:
- **Probability mass function**: $P(N(t) = n) = \frac{(\lambda t)^n e^{-\lambda t}}{n!}$
- **Mean and variance**: $\mathbb{E}[N(t)] = \text{Var}[N(t)] = \lambda t$ (equal mean and variance!)
- **Path properties**: Right-continuous with jump size +1
- **Characteristic function**: $\mathbb{E}[e^{iu N(t)}] = e^{\lambda t(e^{iu} - 1)}$

**Example 19.1**: Corporate Bond Portfolio Defaults
"Consider a portfolio of 100 corporate bonds, each with 2% annual default probability. If defaults are independent (reasonable for diversified portfolio), we can model total defaults as Poisson with λ = 2 per year.

**Why This Works**:
- Expected defaults: $\mathbb{E}[N(1)] = 2$ ✓ (matches 100 × 2% = 2)
- Variance: $\text{Var}[N(1)] = 2$ (Poisson property: mean = variance)
- Independence assumption crucial: if defaults are correlated (e.g., during financial crisis), Poisson approximation breaks down

**Practical Application**:
- Probability of 0 defaults in a year: $P(N(1) = 0) = e^{-2} = 0.135$ (13.5%)
- Probability of 3+ defaults: $P(N(1) \geq 3) = 1 - e^{-2}(1 + 2 + 2^2/2) = 0.323$ (32.3%)
- This helps with capital allocation and risk management"

**Example 19.1b**: Bank IT System Failures
"A major bank's trading systems experience failures at rate λ = 0.5 per month. In 6 months:
- Expected failures: $\mathbb{E}[N(6)] = 0.5 \times 6 = 3$
- Probability of exactly 2 failures: $P(N(6) = 2) = \frac{(3)^2 e^{-3}}{2!} = 0.224$ (22.4%)
- Probability of 5+ failures: $P(N(6) \geq 5) = 1 - e^{-3}(1 + 3 + 9/2 + 27/6 + 81/24) = 0.185$ (18.5%)

**Risk Management Implication**: 18.5% chance of 5+ system failures in 6 months suggests need for robust backup systems and operational risk capital."

⚠️ **Common Mistake**
"Don't confuse Poisson distribution (Ch 2) with Poisson process. The distribution counts events in fixed time. The process evolves over time and has path properties—it's a stochastic process, not just a distribution."

---

### 19.1.3 Interarrival Times and Exponential Distribution

**The Problem We're Solving**:
If events arrive according to a Poisson process, what can we say about the time between arrivals? This is crucial for risk management—knowing when the next default or loss might occur.

**The Intuition**:
Think of waiting for a bus that arrives randomly. If buses come on average every 10 minutes, how long do you expect to wait? The surprising answer: 10 minutes, regardless of how long you've already been waiting! This "memoryless" property is what makes exponential distributions so important in modeling waiting times.

**The Mathematical Result** :
If $N(t)$ is Poisson($\lambda$), then interarrival times $\tau_1, \tau_2, \ldots$ are i.i.d. $\text{Exp}(\lambda)$:

$$
f_{\tau}(t) = \lambda e^{-\lambda t},   t \geq 0
$$

**Why This Makes Sense**:
The first arrival time $\tau_1$ satisfies:

$$
P(\tau_1 \gt t) = P(N(t) = 0) = e^{-\lambda t}
$$

Therefore: $F_{\tau_1}(t) = 1 - e^{-\lambda t}$ and $f_{\tau_1}(t) = \lambda e^{-\lambda t}$

**The Memoryless Property**:

$$
P(\tau \gt t + s \mid \tau \gt t) = P(\tau \gt s)
$$

**What This Means for Finance**:
- **No memory**: Time until next default doesn't depend on how long since last default
- **Continuous-time geometric**: Analog of geometric distribution in discrete time
- **Renewal property**: Process "restarts" after each event—each arrival is a fresh start
- **Risk management**: Past performance doesn't predict future timing of rare events

**Example 19.2**: Bank Trading Desk Operational Losses
"A major bank's trading desk experiences operational losses at rate λ = 3/year. Time until next loss is Exp(3).

**Risk Management Calculations**:
- Probability of loss in next 6 months: $P(\tau \leq 0.5) = 1 - e^{-3(0.5)} = 0.777$ (77.7%)
- Expected time to next loss: $\mathbb{E}[\tau] = 1/\lambda = 1/3$ years = 4 months
- Probability of no loss for 1 year: $P(\tau \gt 1) = e^{-3} = 0.050$ (5%)

**Practical Implication**: 77.7% chance of operational loss in next 6 months suggests need for robust controls and monitoring systems."

**Example 19.2b**: Investment-Grade Corporate Bond Default
"An A-rated corporate bond has default intensity λ = 0.02 (2% per year). Time to default is Exp(0.02).

**Credit Risk Analysis**:
- Probability of default within 2 years: $P(\tau \leq 2) = 1 - e^{-0.02 \times 2} = 0.039$ (3.9%)
- Expected time to default: $\mathbb{E}[\tau] = 1/0.02 = 50$ years
- 95% of defaults occur within: $t_{0.95}$ where $1 - e^{-0.02t} = 0.95$, so $t_{0.95} = 150$ years

**Credit Spread Implication**: 3.9% default probability over 2 years suggests credit spread should be approximately 3.9% × (1 - Recovery Rate) ≈ 2.3% for 40% recovery."

---

### 19.1.4 Compound Poisson Process

**The Problem We Need to Solve**:
Poisson processes count events, but in finance we care about the **impact** of those events. A bank doesn't just count system failures—it needs to know the dollar amount of each loss. This is where compound Poisson processes become essential.

**The Intuition**:
Think of a compound Poisson process as a Poisson process where each arrival brings a random "gift" (or "penalty"). Each system failure costs a random amount. Each default results in a random loss. The total impact is the sum of all these random jump sizes.

**The Mathematical Definition** :

$$
X(t) = \sum_{i=1}^{N(t)} Y_i
$$

where $N(t)$ is Poisson($\lambda$) and $Y_i$ are i.i.d. jump sizes, independent of $N(t)$.

**What This Captures**:
- **$N(t)$**: Number of events (failures, defaults, losses) up to time $t$
- **$Y_i$**: Size of the $i$-th event (dollar loss, recovery amount, etc.)
- **$X(t)$**: Total cumulative impact (total losses, total defaults, etc.)

**Mathematical Properties**:
- **Mean**: $\mathbb{E}[X(t)] = \lambda t \mathbb{E}[Y]$ (rate × time × average jump size)
- **Variance**: $\text{Var}[X(t)] = \lambda t \mathbb{E}[Y^2]$ (rate × time × second moment)
- **Characteristic function**: $\mathbb{E}[e^{iu X(t)}] = \exp\left(\lambda t (\mathbb{E}[e^{iuY}] - 1)\right)$
- **Moment generating function**: $M_{X(t)}(u) = \exp\left(\lambda t (M_Y(u) - 1)\right)$

**Derivation of Mean** (Conditional Expectation):

$$
\mathbb{E}[X(t)] = \mathbb{E}\left[\mathbb{E}\left[\sum_{i=1}^{N(t)} Y_i \mid N(t)\right]\right] = \mathbb{E}[N(t) \mathbb{E}[Y]] = \lambda t \mathbb{E}[Y]
$$

**Jump Size Distributions in Finance**:
- **Operational risk**: Lognormal, Pareto (heavy tails for extreme losses)
- **Credit risk**: Fixed recovery rate (deterministic jumps: 1 - recovery)
- **Equity**: Double-exponential (Kou model - Chapter 20)
- **Insurance**: Gamma, Weibull (claim sizes)

**Example 19.3**: Bank Trading Desk Operational Losses
"A major bank's trading desk experiences operational losses with:
- **Frequency**: λ = 5/year (5 losses per year on average)
- **Severity**: Lognormal($\mu = 10$, $\sigma = 2$) in dollars

**Risk Management Calculations**:
- Expected loss per event: $\mathbb{E}[Y] = e^{10 + 2^2/2} = e^{12} = USD 162,755$
- Expected annual loss: $\mathbb{E}[X(1)] = 5 \times 162,755 = USD 813,775$
- Variance of annual loss: $\text{Var}[X(1)] = 5 \times e^{2\cdot 10 + 2\cdot 2^2} = 5 \times e^{28} \approx 7.23 \times 10^{12}$ (dollars²)
- Standard deviation: $\sqrt{\text{Var}[X(1)]} \approx USD 2.69M$

**Capital Allocation**: As a crude normal approximation, $\mathrm{VaR}_{0.999} \approx \text{mean} + 3.09\times \text{sd} \approx USD 0.814\text{M} + 3.09\times USD 2.69\text{M} \approx USD 9.12\text{M}$. Use Monte Carlo or FFT (Ch 18) for accurate tail estimates."

**Example 19.3b**: Corporate Bond Portfolio Credit Losses
"A USD 100M corporate bond portfolio with:
- **Default intensity**: λ = 0.1 per year (10% of bonds default annually)
- **Loss given default**: Fixed at 40% of notional
- **Recovery rate**: 60% (standard for senior unsecured)

**Model**: $X(t) = 0.4 \times 100M \times N(t)$ where $N(t) \sim \text{Poisson}(0.1t)$
- Expected annual loss: $\mathbb{E}[X(1)] = 0.1 \times 0.4 \times 100M = USD 4M$
- Variance: $\text{Var}[X(1)] = 0.1 \times (0.4 \times 100M)^2 = USD 160M^2$
- Standard deviation: $\sqrt{\text{Var}[X(1)]} = USD 12.65M$

**Credit Risk Management**: Standard deviation (USD 12.65M) is over 3× expected loss (USD 4M), indicating significant tail risk. Portfolio manager needs to consider diversification or credit derivatives for risk mitigation. For a high-quantile tail buffer (e.g., 99.9\\%), a crude normal approximation would be USD 4M + 3.09 \\times USD 12.65M ≈ USD 43M (illustrative; use a better tail method in practice)."

📊 **Visual Understanding**
[Include diagram showing:
- Poisson arrivals as vertical lines on timeline
- Compound jumps as random heights
- Cumulative process as step function
- Comparison with continuous Brownian motion]

<a id="section-19-2-jump-process-properties"></a>
<a id="section-19-2-jump-diffusion-model"></a>

#### Jump Process Properties (càdlàg) and Jump-Diffusion Preview

Two technical facts matter a lot once you start simulating (and later, pricing):

1. **Jump processes are càdlàg**: right-continuous with left limits.  
   A compound Poisson process $X_t=\\sum_{i=1}^{N_t}Y_i$ is a step function: it stays flat between jump times and jumps instantaneously when an event arrives.

2. **Jump-diffusion = diffusion + compound Poisson**: a standard equity “jump-diffusion” writes the return dynamics using the **left limit** $S_{t-}$:

$$\frac{dS_t}{S_{t-}} = \mu  dt + \sigma  dW_t + (J-1)  dN_t,$$

   where $N_t$ is Poisson with intensity $\lambda$ and $J$ is the random jump multiplier (so a jump maps $S_{t-} \mapsto J S_{t-}$).

**Why the drift needs a compensator**: if jumps have nonzero mean, then $\mathbb{E}[S_t]$ picks up an extra drift from $\lambda \mathbb{E}[J-1]$. In practice you often write the drift as $\mu - \lambda \kappa$ with $\kappa = \mathbb{E}[J-1]$ so the expected jump contribution is not double-counted. Under risk-neutral pricing, the drift is adjusted to keep the discounted asset a martingale (details and option pricing in Chapter 20).

---

### 19.1.5 Simulation of Poisson Processes

**Why We Need Simulation**:
While we have analytical formulas for Poisson processes, real-world applications often require simulation. Risk managers need to generate thousands of scenarios to estimate VaR, stress test portfolios, and validate models. Simulation also helps us understand the path properties of these processes.

**The Intuition**:
Simulating a Poisson process is like simulating a series of random waiting times. Each time we wait for the next event, we draw from an exponential distribution. The key insight: we can use the inverse transform method because we know the exact distribution of interarrival times.

**Algorithm 19.1** (Inverse Transform Method):
```
1. Set t = 0, N = 0
2. Generate U ~ Uniform(0,1)
3. Set τ = -log(U)/λ  // Inverse transform for Exp(λ)
4. Set t = t + τ
5. If t > T, stop
6. Set N = N + 1, record jump time t
7. Go to step 2
```

**Why This Works**:
- $U \sim \text{Uniform}(0,1)$ implies $-\log(U) \sim \text{Exp}(1)$
- Therefore $\tau = -\log(U)/\lambda \sim \text{Exp}(\lambda)$
- Each $\tau$ represents the time until the next event

**Algorithm 19.2** (Compound Poisson Simulation):
```
1. Simulate N(T) ~ Poisson(λT)  // Total number of jumps
2. For i = 1 to N(T):
   a. Generate jump time Ui ~ Uniform(0,T)
   b. Generate jump size Yi from chosen distribution
3. Sort jump times: 0 < t1 < t2 < ... < tN(T) < T
4. Set X(t) = sum of jumps up to time t
```

**Algorithm 19.3** (Thinning Method for Time-Varying Intensity):
```
1. Set t = 0, N = 0
2. Find λ_max = max{λ(s) : s ∈ [t, T]}
3. Generate τ ~ Exp(λ_max)
4. Set t = t + τ
5. If t > T, stop
6. Generate U ~ Uniform(0,1)
7. If U < λ(t)/λ_max, accept jump: N = N + 1
8. Go to step 2
```

**When to Use Each Method**:
- **Algorithm 19.1**: Constant intensity, need exact jump times
- **Algorithm 19.2**: Constant intensity, only care about total impact
- **Algorithm 19.3**: Time-varying intensity (e.g., business cycles, market stress)

**Example 19.4**: Bank Operational Risk Simulation
"Simulate 1 year of operational losses for a major bank with:
- **Frequency**: λ = 3/year
- **Severity**: Lognormal($\mu = 10$, $\sigma = 1.5$) in dollars

**Simulation Steps**:
1. Generate number of losses N(1) ~ Poisson(3)
2. Generate N(1) jump times uniformly in [0,1]
3. Generate N(1) loss amounts from Lognormal(10, 1.5)
4. Sort by time and compute cumulative losses

**Typical Simulation Output**:
- 3 losses at times {0.23, 0.67, 0.89} years
- Loss amounts: {USD 210K, USD 80K, USD 140K}
- Total annual loss: USD 0.43M
- Cumulative loss path: step function with jumps

**Risk Management Application**: Run many simulations to estimate high-quantile VaR (e.g., 99.9%) for tail-risk and capital/scenario planning."

**Example 19.4b**: Corporate Bond Portfolio Default Simulation
"Simulate defaults in a USD 500M corporate bond portfolio over 5 years:
- **Default intensity**: λ = 0.05/year (5% annual default rate)
- **Loss given default**: 40% of notional

**Simulation Results**:
- Expected defaults: $\mathbb{E}[N(5)] = 0.05 \times 5 = 0.25$
- Most likely outcome: 0 defaults (probability = $e^{-0.25} = 0.779$)
- Probability of 1+ defaults: 1 - 0.779 = 0.221 (22.1%)

**Portfolio Risk Analysis**: 22.1% chance of at least one default over 5 years suggests need for diversification or credit protection."

---

### 19.1.6 Why Normal Models Fail: Empirical Evidence

**The Shocking Reality**:
You might think that with enough data, financial returns should follow normal distributions. After all, the Central Limit Theorem suggests that independent random variables should converge to normality. But financial markets consistently defy this expectation in spectacular fashion.

**What You See in Real Data (Qualitatively)**:
- **Fat tails (excess kurtosis)**: extreme moves are more frequent than a normal model predicts.
- **Skew**: the left tail is often heavier (bad news tends to move markets more than good news).
- **Volatility clustering**: big moves tend to be followed by big moves (violates i.i.d.).
- **Dependence in stress**: correlations can rise and “contagion” effects appear.

**The Mathematical Catastrophe**:
Normal distribution predicts:

$$
P(|X| \gt 6\sigma) = 2\Phi(-6) \approx 2 \times 10^{-9}
$$

If you observe far more “6σ-like” events than this, the normal i.i.d. model is misspecified. Common culprits include:
1. **Fat tails**: Power law decay instead of exponential
2. **Jumps**: Discrete large moves not captured by continuous diffusion
3. **Time-varying volatility**: σ changes over time
4. **Dependence**: Returns are not independent (volatility clustering)

**Why This Matters for Risk Management**:
- Normal i.i.d. models can materially understate tail risk
- Large deviations can occur more often than a normal model suggests
- VaR based on strict normality assumptions can be overly optimistic in the far tail
- When tail risk matters: validate with backtests/stress tests and consider heavy-tail / stochastic-vol / jump models

**Example 19.1c (Illustrative)**: The Cost of Model Misspecification
"Consider a USD 1B equity portfolio with daily volatility σ = 1.5%:

**Normal Model VaR (99% confidence, 1-day)**:

$$
\mathrm{VaR}_{\text{normal}} = 1B \times 2.33 \times 0.015 = \text{USD }35\text{M}
$$

**Jump / Heavy-Tail VaR (Key Point)**:
In models with jumps and stochastic volatility, tail quantiles depend on jump frequency/size and volatility dynamics; you typically compute VaR via **simulation** (or specialized numerical methods), not from a single σ. Treat the normal VaR as a baseline and validate it with backtesting and stress testing.

🎯 **The Bottom Line**
Normal i.i.d. models are a convenient baseline but can understate tail risk. In practice, you backtest VaR, add stress scenarios, and use models that admit jumps/heavy tails when tail risk matters.

---

## Section 19.2: Compound Poisson for Operational Risk

### 19.2.1 Operational Risk: Definition and Examples

**The Problem We Face**:
While market risk and credit risk get most of the attention, operational risk is often the silent killer of financial institutions. It's the risk that your own people, processes, or systems will fail you—sometimes catastrophically. Unlike market movements that are somewhat predictable, operational losses arrive as sudden, discrete shocks that can wipe out years of profits.

**What Is Operational Risk?** :
The risk of loss resulting from inadequate or failed internal processes, people, systems, or external events. It's the risk that something goes wrong inside your organization or with the external environment you depend on.

**A Common 7-Category Taxonomy** (often used in operational risk frameworks):
1. **Internal fraud**: Rogue trading, employee theft, misappropriation
2. **External fraud**: Cyber attacks, robbery, system security breaches
3. **Employment practices**: Discrimination lawsuits, workplace safety violations
4. **Clients/products**: Mis-selling, fiduciary breaches, product defects
5. **Physical damage**: Natural disasters, terrorism, infrastructure damage
6. **Business disruption**: IT system failures, utility outages, pandemics
7. **Execution/delivery**: Trade settlement errors, transaction processing failures

**Why Poisson Processes Are a Useful Baseline Here**:
- **Rare but severe**: Long periods of no loss, then sudden large loss
- **Discrete events**: Operational losses occur as distinct incidents (not continuous)
- **Random timing**: You can't predict when the next fraud or system failure will occur
- **Heavy tails**: Some losses are extremely large (often modeled with heavy-tailed severity distributions)
- **Memoryless**: Past losses don't predict future loss timing

**Examples (Illustrative)**:
- Rogue trading / limit breaches
- Cyber incidents and system outages
- Conduct/legal fines and mis-selling
- Processing/settlement failures

**The Pattern**: Operational risk arrives as sudden, discrete losses. Normal “diffusion-only” risk models can miss the combination of *rare frequency + heavy-tailed severity* that drives the tail.

🎯 **Operational Risk in Practice**
"Unlike market risk (which you can hedge) or credit risk (which you can diversify), operational risk is largely **endogenous**—it comes from within your organization. You can’t hedge your own systems failing. This makes frequency–severity modeling useful for:
1. **Capital and scenario planning** (often focused on very high quantiles; the exact regulatory definition depends on jurisdiction and evolves over time)
2. **Insurance decisions**: buy coverage vs self-insure
3. **Risk appetite**: how much op risk you accept
4. **Controls investment**: where to spend on mitigation

The Poisson/compound-Poisson framework gives you a quantitative basis for these strategic decisions."

---

### 19.2.2 Frequency-Severity Decomposition

**The Problem We Need to Solve**:
Operational risk has two distinct components: **how often** losses occur (frequency) and **how big** each loss is (severity). This decomposition is crucial because it allows us to model each component separately and then combine them to get the total risk.

**The Intuition**:
Think of operational risk like a lottery where you don't know when you'll win (or lose), and you don't know how much you'll win (or lose). The frequency tells us how often we "play" the lottery, and the severity tells us the distribution of prizes (or penalties).

**The LDA Framework** (Loss Distribution Approach):

**Step 1**: Model loss frequency

$$
N(T) \sim \text{Poisson}(\lambda T)
$$

where λ = expected number of losses per unit time

**Step 2**: Model loss severity

$$
Y_i \sim F_Y(\text{distribution of individual loss})
$$

Common choices: Lognormal, Weibull, Pareto

**Step 3**: Aggregate losses

$$
L(T) = \sum_{i=1}^{N(T)} Y_i
$$

**Why This Decomposition Works**:
- **Frequency**: Captures the "when" of losses (random timing)
- **Severity**: Captures the "how much" of losses (random size)
- **Independence**: Loss size doesn't affect arrival rate (reasonable for operational risk)
- **Compound structure**: Total loss is sum of random number of random losses

**Key Independence Assumption**:
- **Frequency and severity are independent**: Loss size doesn't affect arrival rate
- **Individual losses are i.i.d.**: Each loss is independent of others
- **Reasonable for operational risk**: IT failures don't affect fraud frequency
- **Questionable for market risk**: Large losses may trigger more losses

**Mathematical Properties**:
- **Expected aggregate loss**: $\mathbb{E}[L(T)] = \lambda T   \mathbb{E}[Y]$ (rate × time × average loss)
- **Variance**: $\text{Var}[L(T)] = \lambda T   \mathbb{E}[Y^2]$ with $\mathbb{E}[Y^2] = e^{2\mu + 2\sigma^2}$ for lognormal severity
- **Characteristic function**: $\phi_{L(T)}(u) = \exp\big(\lambda T (\phi_Y(u) - 1)\big)$

**Example 19.5**: Major Bank IT System Failures
"A major bank models IT system failures for its trading operations:
- **Frequency**: λ = 2.5 failures/year (system goes down 2.5 times per year on average)
- **Severity**: Lognormal($\mu = 12$, $\sigma = 1.5$) in dollars (log of loss ~ Normal(12, 1.5))

**Risk Calculations**:
- Expected loss per event: $\mathbb{E}[Y] = e^{12 + 1.5^2/2} = e^{13.125} \approx USD 501,320$
- Annual expected loss: $\mathbb{E}[L(1)] = 2.5 \times USD 501,320 \approx USD 1.25M$
- Variance of annual loss: $\text{Var}[L(1)] = 2.5 \times e^{2\cdot 12 + 2\cdot 1.5^2} = 2.5 \times e^{28.5} \approx 5.96\times 10^{12}$ (dollars²)

**Risk Management Implication**: High variance relative to mean suggests significant tail risk. This motivates mitigation (controls, process changes, insurance) and explicit tail-buffer / scenario planning."

**Example 19.5b**: Investment Bank Trading Desk Operational Risk
"A trading desk experiences operational losses (errors, system failures, compliance issues):
- **Frequency**: λ = 0.8 losses/year (rare but severe events)
- **Severity**: Pareto($\alpha = 2.5$, $y_0 = 100K$) in dollars (heavy-tailed distribution)

**Risk Analysis**:
- Expected loss per event: $\mathbb{E}[Y] = \frac{\alpha y_0}{\alpha-1} = \frac{2.5 \times 100K}{1.5} = USD 167K$
- Annual expected loss: $\mathbb{E}[L(1)] = 0.8 \times 167K = USD 133K$
- 99.9% VaR (approximate): $y_0 \times (1-0.999)^{-1/\alpha} = 100K \times (0.001)^{-0.4} \approx USD 1.585M$

**Tail-Risk Note**: Despite low expected loss, heavy tails can make extreme-quantile buffers large. For compound Poisson aggregates, estimate annual VaR/ES via simulation (or specialized recursion/approximations), not from a single “sigma”."

---

### 19.2.3 Loss Severity Distributions

**The Problem We Need to Solve**:
Once we know how often losses occur, we need to model how big each loss is. This is crucial because the tail behavior of the severity distribution drives high-quantile tail risk measures (VaR/ES) and any policy that links buffers/capital to extreme quantiles.

**The Intuition**:
Most operational losses are small (typos, minor system glitches), but occasionally you get a massive loss (fraud, major system failure). The choice of severity distribution determines how much weight you put on these extreme events.

**Choice 1: Lognormal Distribution**

$$
f_Y(y) = \frac{1}{y\sigma\sqrt{2\pi}} \exp\left(-\frac{(\ln y - \mu)^2}{2\sigma^2}\right),   y \gt 0
$$

**Why Lognormal?**:
- **Positive support**: Losses can't be negative
- **Flexible**: Can model both small and large losses
- **Easy to estimate**: Log of losses is normal
- **Closed-form moments**: $\mathbb{E}[Y] = e^{\mu + \sigma^2/2}$, $\text{Var}[Y] = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1)$

**The Problem**: Exponential tails may underestimate extreme losses. For very high confidence levels (99.9% VaR), this can be dangerous.

**Choice 2: Pareto Distribution (Power Law)**

$$
f_Y(y) = \frac{\alpha y_0^\alpha}{y^{\alpha+1}},   y \geq y_0
$$

**Why Pareto?**:
- **Heavy tails**: Captures extreme events better than Lognormal
- **Modeling choice**: Useful when data suggest a Pareto-like tail over some range
- **Flexible tail behavior**: α controls the heaviness of tails

**The Trade-off**: 
- **Pros**: Better for extreme events; can represent much heavier tails than lognormal
- **Cons**: Infinite variance if α ≤ 2, harder to calibrate
- **Moments**: $\mathbb{E}[Y] = \frac{\alpha y_0}{\alpha-1}$ (if α > 1), $\text{Var}[Y] = \frac{\alpha y_0^2}{(\alpha-1)^2(\alpha-2)}$ (if α > 2)

**Choice 3: Weibull Distribution**

$$
f_Y(y) = \frac{k}{\lambda}\left(\frac{y}{\lambda}\right)^{k-1} \exp\left(-\left(\frac{y}{\lambda}\right)^k\right)
$$

**When to Use Weibull**:
- **Flexible hazard rate**: Can model both increasing and decreasing failure rates
- **Less intuitive**: Harder to interpret parameters
- **Hazard rate**: $h(y) = \frac{k}{\lambda}\left(\frac{y}{\lambda}\right)^{k-1}$

**Choice 4: Generalized Pareto Distribution (GPD)**

$$
f_Y(y) = \frac{1}{\sigma}\left(1 + \frac{\xi y}{\sigma}\right)^{-1/\xi - 1},   y \geq 0
$$

**Why GPD?**:
- **Extreme value theory**: Designed specifically for tail modeling
- **Flexible tail behavior**: ξ controls tail heaviness
- **Tail index**: ξ > 0 (heavy tails), ξ = 0 (exponential), ξ < 0 (bounded)

**The Practical Decision**:
- **Moderate losses**: Lognormal is a common baseline
- **Extreme tail events**: Pareto or GPD capture better
- **Data availability**: Lognormal if limited data, Pareto if rich tail data
- **Model risk**: Fit multiple candidates and stress the tail assumptions; tail-risk metrics are tail-driven

**Example 19.6**: The Capital Impact of Tail Choice
"Consider an operational loss model with frequency λ = 2/year. How does severity distribution choice affect extreme quantiles?

**Lognormal(μ=12, σ=1.5)** (illustrative):
- Mean loss per event: $\mathbb{E}[Y] = e^{12+1.125} \approx USD 502K$
- 99.9\\% quantile: $e^{12 + 3.09 \times 1.5} = e^{16.635} \approx USD 16.8M$
- 99.99\\% quantile: $e^{12 + 3.72 \times 1.5} = e^{17.58} \approx USD 43.1M$
- Expected annual loss: 2 × USD 502K ≈ USD 1.00M

**Pareto(α=2.5, y₀=100K)** (polynomial-tailed):
- Mean loss per event: $\mathbb{E}[Y] = \frac{2.5 \times 100K}{1.5} \approx USD 167K$
- 99.9\\% quantile: $100K \times (0.001)^{-1/2.5} \approx USD 1.59M$
- 99.99\\% quantile: $100K \times (0.0001)^{-1/2.5} \approx USD 3.98M$
- Expected annual loss: 2 × USD 167K = USD 334K

**GPD(ξ=0.3, σ=500K)** (extreme value theory):
- Mean loss per event: $\mathbb{E}[Y] = \frac{\sigma}{1-\xi} \approx USD 714K$
- 99.9\\% quantile: $\frac{\sigma}{\xi} \big((0.001)^{-\xi} - 1\big) \approx USD 11.6M$
- 99.99\\% quantile: $\frac{\sigma}{\xi} \big((0.0001)^{-\xi} - 1\big) \approx USD 24.7M$
- Expected annual loss: 2 × USD 714K ≈ USD 1.43M

**Takeaway**:
- The **same headline label "heavy-tailed"** can mean very different things at different quantiles. Here the lognormal happens to dominate the Pareto(α=2.5) at the 99.9–99.99\\% range because the Pareto threshold $y_0 = 100K$ is well below the lognormal median $e^{12} \approx 163K$ — Pareto's polynomial tail $\sim y^{-2.5}$ only outruns the lognormal's sub-exponential tail much further out.
- Push the Pareto threshold higher (say $y_0 = 500K$) or lower $\alpha$ toward 1.5 and the ranking flips.
- In a frequency–severity (LDA) model these parameter choices can move high-quantile VaR/ES by multiples. Aggregate VaR is typically estimated via simulation, and you should stress-test severity tails as a first-class model risk."

---

### 19.2.4 Aggregating Losses: Convolution

**The Challenge We Face**:
We know how to model frequency (Poisson) and severity (Lognormal, Pareto, etc.) separately, but how do we combine them to get the total loss distribution? This is crucial for VaR calculation and capital allocation.

**The Mathematical Problem**:
Given frequency $N \sim \text{Poisson}(\lambda)$ and severity $Y_i \sim F_Y$, what is the distribution of $L = \sum_{i=1}^N Y_i$?

**The Intuition**:
This is a **compound distribution**—a random sum of random variables. The total loss is the sum of a random number of random losses. This is exactly what compound Poisson processes model.

**Analytic Solution (When Available)**:
If $Y_i \sim \text{Exp}(\mu)$ are i.i.d., then **conditional on $N(T) = n$**, $L(T) \mid \{N(T)=n\} \sim \text{Gamma}(n, \mu)$ (a sum of $n$ i.i.d. exponentials). Unconditionally, $L(T)$ is a Poisson mixture of Gammas — a compound-Poisson-with-exponential-jumps distribution that admits a known density (with a point mass at $0$ and a continuous part involving a modified Bessel function).
- This is a special case where conditional moments are clean, but the unconditional distribution is not itself a Gamma.
- Most commonly used severity distributions don't have closed-form aggregate distributions.

**General Case: Monte Carlo Simulation**
```
For each simulation:
  1. Draw N ~ Poisson(λT)  // Number of losses
  2. Draw Y₁, ..., Yₙ ~ Fᵧ  // Loss amounts
  3. Set L = Y₁ + ... + Yₙ  // Total loss
```

**Why Simulation Works**:
- **Flexible**: Works with any severity distribution
- **Accurate**: Can approximate any confidence level
- **Intuitive**: Easy to understand and implement
- **Scalable**: Can handle complex dependencies

**Fast Fourier Transform (Brief)**:
- Use characteristic functions: $\phi_L(u) = \exp(\lambda T (\phi_Y(u) - 1))$
- Invert to get density (covered in detail in [Chapter 18](ch18_greeks_transform_methods_calibration.md))
- More efficient than simulation for some applications

**Example 19.7**: Complete Operational Risk Distribution
"A global bank's operational risk model for its trading division with λ = 3/year, severity ~ Lognormal(10, 1.5) in dollars.

**Step 1**: Analytical Properties
- Expected loss per event: $\mathbb{E}[Y] = e^{10+1.125} \approx USD 67,846$
- Expected annual loss: $\mathbb{E}[L(1)] = 3 \times USD 67,846 \approx USD 203,539$
- Variance of annual loss: $\text{Var}[L(1)] = 3 \times e^{2\cdot 10 + 2\cdot 1.5^2} = 3\times e^{24.5} \approx 1.31 \times 10^{11}$ (dollars²)

**Step 2**: Simulation Results (100,000 paths)
- Simulated mean: $USD 198K$ (matches analytical ✓)
- Median: $USD 45K$ (highly skewed distribution)
- 95% VaR: $USD 682K$ (3.4× mean)
- 99% VaR: $USD 1.89M$ (9.5× mean)
- 99.9% VaR: $USD 6.42M$ (32× mean)
- Maximum observed: $USD 28.7M$ (144× mean)

**Step 3**: Loss Distribution Shape
- Probability of zero losses: $P(N=0) = e^{-3} \approx 5\\%$
- Probability of 1–3 losses: ≈ 60\\%
- Probability of 4+ losses: ≈ 35\\%
- Highly right-skewed: mean >> median

**Risk Management Insights**:
1. **Capital requirement**: Illustrative 99.9% VaR is many multiples of the mean—demonstrates fat-tail nature
2. **Reserve vs capital**: Reserve for expected loss; hold capital for unexpected loss (VaR − mean)
3. **Backtesting challenge**: Extreme events are rare; historical validation is difficult
4. **Sensitivity**: Higher severity σ substantially increases tail quantiles

**Practical Application**: This distribution would be reported to senior management quarterly, with capital allocation adjusted based on rolling 3-year loss history and forward-looking risk assessments."

---

### 19.2.5 VaR and Regulatory Capital for Operational Risk

**The Regulatory Reality**:
Organizations often hold capital/reserves for operational risk, but the *definition* of the required metric depends on jurisdiction and evolves over time. A common internal-model target is a very high quantile of the 1-year loss distribution (e.g., 99.9% VaR), which is why we focus on tail estimation techniques here.

**High-Quantile Capital Metric** :
We use $\mathrm{VaR}_{0.999}$ as an illustrative “high-confidence” target.

**Definition 19.4** (Operational Risk VaR):

$$
\mathrm{VaR}_{0.999}(L) = \inf\\{x : P(L \leq x) \geq 0.999\\}
$$

**What This Means**:
- 99.9% of the time, annual operational losses will be less than VaR
- 0.1% of the time, losses will exceed VaR (i.e., a “1-in-1000” tail probability under the model)
- The mapping from VaR to required capital is policy/regime-dependent (often framed as “unexpected loss” beyond expected loss)

**Policy Note**:
Some regimes historically allowed internal-model approaches (like frequency–severity/LDA), while others use standardized formulas. This chapter focuses on the modeling mechanics: how to estimate the loss distribution tail and validate it.

**How to Calculate VaR**:

**Method 1: Monte Carlo Simulation** (Most Common)
```
1. Simulate 100,000+ paths of L(1)
2. Sort losses: L(1) < L(2) < ... < L(100,000)
3. VaR₀.₉₉₉ ≈ L(99,900)
4. Expected Shortfall: ES₀.₉₉₉ = (1/100) × Σᵢ₌₉₉₉₀₀¹⁰⁰⁰⁰⁰ L(i)
```

**Why Monte Carlo?**:
- **Flexible**: Works with any severity distribution
- **Accurate**: Can achieve any desired precision
- **Intuitive**: Easy to understand and validate
- **Scalable**: Can handle complex dependencies

**Method 2: Analytical Approximation** (Lognormal Severity)
- Use moment-matching to approximate aggregate with Lognormal
- $\mathrm{VaR}_{0.999} \approx \exp(\mu_L + 3.09 \sigma_L)$
- Where: $\mu_L = \ln(\mathbb{E}[L]) - \frac{1}{2}\ln(1 + \frac{\text{Var}[L]}{\mathbb{E}[L]^2})$

**When to Use Analytical**:
- **Quick estimates**: Fast calculation for initial assessment
- **Lognormal severity**: Works well when severity is Lognormal
- **Validation**: Check against Monte Carlo results

**Method 3: Panjer Recursion** (Discrete Severity)
- For discrete severity distributions
- Recursive calculation of aggregate loss distribution
- More efficient than simulation for small problems

**Example 19.8**: Large Bank Corporate Finance Division
"An institution's corporate finance division operational risk model (illustrative):
- **Business line**: Corporate finance (M&A, IPOs, advisory)
- **Frequency**: λ = 1.2 losses/year (rare but severe events)
- **Severity**: Lognormal(μ=13, σ=2) in dollars

**Tail Buffer Calculations (Illustrative)**:
- Expected annual loss: $\mathbb{E}[L] = 1.2 \times e^{13 + 2} = 1.2 \times e^{15} \approx USD 3.92M$
- 99.9% VaR from simulation: USD 28M
- “Unexpected loss” proxy (VaR − mean): USD 28M − USD 3.92M ≈ USD 24.08M
- Buffer multiple: USD 24.08M / USD 3.92M ≈ 6.1× expected loss

**Interpretation**: This toy model produces a large tail buffer relative to the mean, which is common when severity is skewed/heavy-tailed and the quantile is extreme. The mapping from “VaR − mean” to a required capital number is policy- and institution-dependent."

**Example 19.8b**: Community Bank Operational Risk
"A community bank with simpler operational risk profile:
- **Frequency**: λ = 0.5 losses/year (lower risk profile)
- **Severity**: Lognormal(μ=11, σ=1.5) in dollars (smaller losses)

**Tail Buffer Calculations (Illustrative)**:
- Expected annual loss: $\mathbb{E}[L] = 0.5 \times e^{11 + 1.125} \approx 0.5 \times USD 184,425 \approx USD 92,213$
- 99.9% VaR: USD 3.2M (illustrative MC output)
- Tail buffer (VaR − mean): USD 3.2M − USD 0.092M ≈ USD 3.108M
- Buffer multiple (illustrative): USD 3.108M / USD 0.092M ≈ 34× expected loss

**Takeaway**: Even with a smaller expected loss, an extreme-quantile tail buffer can still be large relative to the mean in a skewed/heavy-tailed model. Treat the numbers as illustrative; the multiple is model- and data-dependent."

⚠️ **Common Mistake**
"Don't forget: VaR measures total loss, but capital is for *unexpected* loss. Subtract the expected loss! Also, ensure sufficient simulation runs for stable 99.9\% quantile estimates."

---

### 19.2.6 Worked Example: Complete Operational Risk Model

**The Problem**:
An institution wants to model operational risk for tail-risk / capital planning. They need to estimate a high-quantile VaR (e.g., 99.9\%) and the corresponding “unexpected loss” buffer.

**Given Parameters**:
- **Frequency**: λ = 3.2 errors/year (trading errors, system glitches, compliance issues)
- **Severity**: Lognormal(μ = 11, σ = 2) in dollars
- **Time horizon**: 1 year
- **Confidence level**: 99.9\%

**Step-by-Step Solution**:

**(a) Expected Annual Loss**:

$$
\mathbb{E}[L(1)] = \lambda \mathbb{E}[Y] = 3.2 \times e^{11 + 2} = 3.2 \times e^{13} \approx 3.2 \times 442,413 = 1.42M
$$

**Interpretation**: Bank expects to lose approximately USD 1.42M per year on average from operational issues.

**(b) 99.9\% VaR via Monte Carlo Simulation**:
1. Simulate 100,000 scenarios of annual losses
2. For each scenario: Draw N ~ Poisson(3.2), then draw N losses from Lognormal(11, 2)
3. Sort the 100,000 total losses
4. 99.9\% VaR = 99,900th largest loss = USD 18.7M

**Interpretation**: Under the model, the annual exceedance probability is 0.1\%: $\\mathbb{P}(L(1) \gt 18.7M) \approx 0.001$.

**(c) High-Quantile Tail Buffer Proxy (Illustrative)**:

$$
\text{Capital} = \mathrm{VaR}_{0.999} - \mathbb{E}[L] = 18.7 - 1.42 \approx \text{USD }17.28\text{M}
$$

**The Bottom Line**:
- **Expected loss**: ~USD 1.42M (covered by reserves)
- **Unexpected loss**: ~USD 17.28M (covered by capital)
- **Capital multiple**: 17.28 / 1.42 ≈ 12.2× expected loss
- **Interpretation**: If you use “VaR − mean” as an unexpected-loss buffer proxy, this toy example produces a large multiple; the policy mapping to required capital differs across regimes and institutions.

---

## Section 19.3: Merton Structural Credit Risk Model (1974)

### 19.3.1 Introduction: Corporate Debt as an Option

**The Revolutionary Insight**:
In 1974, Robert Merton had a brilliant insight: corporate debt is just a combination of risk-free debt and a put option. This simple observation revolutionized credit risk modeling by connecting it to the powerful machinery of option pricing theory.

**The Economic Reality**:
- Firm has **assets** $V_t$ (evolving randomly over time)
- Firm has **debt** with face value $K$, maturing at time $T$
- At maturity, the firm's balance sheet is:
  - If $V_T \geq K$: Debt paid in full, equity gets $V_T - K$
  - If $V_T \lt K$: **Default**! Bondholders get $V_T$, equity gets nothing

**The Option Perspective**:
- **Equity** = Call option on firm value with strike $K$

$$
  E_T = \max(V_T - K, 0) = (V_T - K)^+
$$

- **Debt** = Risk-free bond - Put option on firm value

$$
  D_T = K - \max(K - V_T, 0) = K - (K - V_T)^+
$$

**Why This Is Powerful**:
- Converts credit risk into option pricing problem
- Leverages Black-Scholes machinery ([Chapter 11](ch11_black_scholes_model_via_replication.md))
- Default probability = probability that call expires out-of-money
- Uses risk-neutral pricing framework ([Chapter 15](ch15_risk_neutral_pricing_fundamental_theorems.md))

**Example 19.9**: Simple Corporate Balance Sheet
"Consider a firm with assets worth $V_0 = USD 100M$ and debt $K = USD 80M$ due in 1 year. 

**The Option View**:
- Equity holders own a call option with strike USD 80M on firm assets
- If assets grow to USD 120M: equity gets USD 40M, debt gets USD 80M
- If assets fall to USD 60M: equity gets USD 0, debt gets USD 60M (default!)

**The Key Insight**: Limited liability means equity can 'walk away' when assets < debt. This optionality is valuable and increases with firm volatility."

💡 **Key Intuition**
"Think of equity as a call option on the firm's assets. The more volatile the assets, the more valuable the option. This is why high-risk firms have higher equity values and higher credit spreads."

---

### 19.3.2 The Merton (1974) Model - Mathematical Setup

**The Problem We Need to Solve**:
How do we value corporate debt when the firm's assets evolve randomly? Merton's insight is to treat this as an option pricing problem.

**The Key Assumption** :
Firm assets follow geometric Brownian motion under physical measure $\mathbb{P}$:

$$
dV_t = \mu V_t dt + \sigma V_t dW_t
$$

where:
- μ = expected return on assets
- σ = asset volatility (crucial parameter!)
- $W_t$ = standard Brownian motion

**Under Risk-Neutral Measure** $\mathbb{Q}$:

$$
dV_t = r V_t dt + \sigma V_t d\tilde{W}_t
$$

where $r$ = risk-free rate

**Why Risk-Neutral?**:
- We're pricing derivatives (debt, equity)
- Risk-neutral pricing gives arbitrage-free prices
- Default probability under $\mathbb{Q}$ is what matters for pricing

**The Balance Sheet at Maturity**:
- **Assets**: $V_T$ (random, follows GBM)
- **Debt**: $K$ (face value, deterministic)
- **Equity**: $\max(V_T - K, 0)$ (call option payoff)

**Equity Value at Time t** (Before Maturity):

$$
E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)
$$

where:

$$
d_1 = \frac{\ln(V_t/K) + (r + \sigma^2/2)(T-t)}{\sigma\sqrt{T-t}},   d_2 = d_1 - \sigma\sqrt{T-t}
$$

**Derivation** (Risk-Neutral Pricing):
Since equity is a call option on firm value:

$$
E_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\max(V_T - K, 0) \mid \mathcal{F}_t]
$$

Under $\mathbb{Q}$: $\ln V_T \sim N(\ln V_t + (r - \sigma^2/2)(T-t), \sigma^2(T-t))$

Using Black-Scholes formula ([Chapter 11](ch11_black_scholes_model_via_replication.md)):

$$
E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)
$$

**Debt Value at Time t**:

$$
D_t = V_t - E_t = K e^{-r(T-t)} \Phi(d_2) + V_t \Phi(-d_1)
$$

**What This Means**:
- **First term**: Risk-free bond value × probability of no default
- **Second term**: Recovery value × probability of default
- **Total**: Expected value of debt under risk-neutral measure

🔗 **Connection to Black-Scholes**
"This is exactly the Black-Scholes call formula (Ch 11) with:
- Stock price S → Firm value V
- Strike K → Face value of debt
- Dividend yield q = 0"

---

### 19.3.3 Default Probability and Credit Spreads

**The Key Question**:
What's the probability that the firm will default? This is crucial for pricing debt and understanding credit risk.

**The Intuition**:
Default occurs when firm value falls below the face value of debt at maturity. This is exactly the probability that a call option expires out-of-the-money.

**Definition 19.5** (Default Probability):
Under physical measure $\mathbb{P}$:

$$
p_d = \mathbb{P}(V_T \lt K \mid \mathcal{F}_t) = \Phi\left(-\frac{\ln(V_t/K) + (\mu - \sigma^2/2)(T-t)}{\sigma\sqrt{T-t}}\right)
$$

Under risk-neutral measure $\mathbb{Q}$:

$$
q_d = \mathbb{Q}(V_T \lt K \mid \mathcal{F}_t) = \Phi(-d_2)
$$

**Why Two Different Probabilities?**:
- **Physical probability $p_d$**: Uses drift μ (actual expected return)
- **Risk-neutral probability $q_d$**: Uses drift $r$ (risk-free rate)
- **For pricing**: Use $q_d$ (risk-neutral measure)
- **For risk management**: Use $p_d$ (physical measure)

**The Key Insight**:
- **Physical measure**: What actually happens in the real world
- **Risk-neutral measure**: What the market prices (includes risk premium)
- **Typically for credit risk**: $q_d$ exceeds $p_d$ (market assigns higher default probability than physical) under a positive market price of risk
- **Why?**: Risk premium for credit risk is embedded in $q_d$

**The Problem We Need to Solve**:
How much extra yield should risky debt pay compared to risk-free debt? This is the credit spread.

**The Intuition**:
Credit spread is the market's way of pricing credit risk. It's the extra compensation investors demand for taking the risk of default.

**Credit Spread** :
The extra yield $s$ that risky debt must pay above risk-free rate:

$$
\text{Credit Spread} = s = -\frac{1}{T-t} \ln\left(\frac{D_t}{K e^{-r(T-t)}}\right)
$$

**Why This Formula?**:
Risky debt yield: $y = -\frac{1}{T-t} \ln\left(\frac{D_t}{K}\right)$
Risk-free yield: $r$
Credit spread: $s = y - r = -\frac{1}{T-t} \ln\left(\frac{D_t}{K e^{-r(T-t)}}\right)$

**The Key Insight** (for small spreads):

$$
s \approx q_d \times \text{LGD}
$$

where LGD = loss given default = $(K - \mathbb{E}[V_T \mid V_T \lt K])/K$

**What This Means**:
- **Credit spread** = Risk premium for credit risk
- **Higher spread** = Higher default probability or lower recovery
- **Market spread** = What investors demand for taking credit risk
- **Model spread** = What Merton model predicts

**Example 19.10**: Credit Spread Calculation
Given:
- $V_0 = USD 100M$, $K = USD 80M$, $T = 1$ year
- $r = 3\\%$, $\sigma = 25\\%$

**Step 1**: Calculate $d_2$:

$$
d_2 = \frac{\ln(100/80) + (0.03 - 0.25^2/2) \times 1}{0.25\sqrt{1}} = 0.887
$$

**Step 2**: Risk-neutral default probability (pricing measure):

$$
q_d = \Phi(-0.887) = 0.187 = 18.7\\%
$$

**Step 3**: Credit spread approximation (small-spread heuristic over 1y):
If LGD = 60\%, credit spread $s \approx 0.187 \times 0.60 = 11.2\\%$

**What This Means**:
- **Credit spread (heuristic)** = 1,120 basis points (11.2\%)
- **Risk-free rate** = 3\%
- **Total yield (heuristic)** = 3\% + 11.2\% = 14.2\%
- **Caveat**: This rule of thumb assumes an *exogenous* LGD = 60\%. The Merton-implied recovery is itself stochastic — for these inputs the model-implied 1-year credit spread $s = -\tfrac{1}{T}\ln(D_0/(K e^{-rT}))$ comes out closer to ~230 bps (since defaulted recoveries average above 60\%). Use $s \approx q_d \times \text{LGD}$ as a back-of-the-envelope check, not a model-consistent quote.

**Example 19.10b**: Physical vs Risk-Neutral Default Probabilities
"Same firm with $\mu = 8\\%$ (physical expected return on assets):

**Calculating Physical Default Probability** (risk management measure):

$$
p_d = \Phi\left(-\frac{\ln(100/80) + (0.08 - 0.25^2/2) \times 1}{0.25\sqrt{1}}\right) = \Phi\left(-\frac{0.223 + 0.04875}{0.25}\right) = \Phi(-1.087) \approx 13.8\\%
$$

**Comparison**:
- **Risk-neutral default probability** $q_d \approx 18.7\\%$ (used for pricing; from Example 19.10)
- **Physical default probability** $p_d \approx 13.8\\%$ (actual expected default)
- **Difference**: $q_d - p_d \approx 4.9$ percentage points (risk premium embedded in pricing)

**Why the Difference?**:
- **Physical measure**: What you actually expect to happen
- **Risk-neutral measure**: What the market prices (includes risk aversion)
- **Risk premium**: Investors demand higher yield to compensate for credit risk
- **Typical pattern**: $q_d \gt p_d$ for corporate bonds (reflecting risk premia), but this is not a mathematical necessity

**Real-World Interpretation**:
The firm will actually default with ~14\% probability, but the market prices debt as if it were ~19\%. This ~5 percentage point gap represents the **market price of credit risk**—the extra compensation investors demand beyond expected loss.

**Trading Implication**: If you believe the firm's physical default probability is only ~14\% but the market is pricing ~19\%, there may be a trading opportunity (selling protection/buying bonds) — provided you also accept the resulting risk premium and basis assumptions. This is the basis for statistical arbitrage in credit markets."

**The Bottom Line**:
The Merton model gives us a way to calculate credit spreads from firm fundamentals. Higher volatility or lower firm value relative to debt leads to higher spreads. The gap between physical and risk-neutral probabilities quantifies the market's risk aversion.

⚠️ **Common Mistake**
"Don't use physical probability $p_d$ for pricing! Always use risk-neutral $q_d$. Pricing requires risk-neutral measure (Ch 15). The physical measure is for risk management, not pricing."

---

### 19.3.4 Distance to Default and Practical Calibration

**The Problem We Need to Solve**:
How do we measure how close a firm is to default? We need a single number that captures the firm's credit risk.

**The Intuition**:
Distance to default is like measuring how far a firm is from the cliff edge. The closer it gets, the higher the risk of falling off (defaulting).

**Definition 19.6** (Distance to Default):

$$
DD = \frac{\ln(V_t/K) + (\mu - \sigma^2/2)(T-t)}{\sigma\sqrt{T-t}}
$$

**What This Means**:
- Measures how many standard deviations firm value is above default threshold
- Higher DD → Lower default probability
- Moody's KMV uses DD ≈ 4-5 for investment grade
- **Rule of thumb**: DD > 3 (safe), DD < 1 (distressed)

**Why This Works**:
Distance to default combines:
- **Leverage**: How much debt relative to assets
- **Volatility**: How much firm value can swing
- **Time**: How long until debt matures
- **Drift**: Expected growth in firm value

**The Calibration Problem**:
- **Observable**: Equity price $E_t$, equity volatility $\sigma_E$
- **Unobservable**: Firm value $V_t$, asset volatility $\sigma_V$
- **Need**: Two equations, two unknowns

**Equation 1** (Equity is call):

$$
E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)
$$

**Equation 2** (Itô's lemma for equity volatility):

$$
\sigma_E E_t = \sigma_V V_t \Phi(d_1)
$$

**Derivation of Equation 2**:
From Itô's lemma: $dE_t = \frac{\partial E}{\partial V} dV_t + \frac{1}{2}\frac{\partial^2 E}{\partial V^2} dV_t^2$

Since $\frac{\partial E}{\partial V} = \Phi(d_1)$ and $dE_t = \sigma_E E_t dW_t$:

$$
\sigma_E E_t = \sigma_V V_t \Phi(d_1)
$$

**Algorithm 19.4** (Merton Model Calibration):
```
Given: E₀, σₑ, K, T, r
Find: V₀, σᵥ

1. Initial guess: V₀ = E₀ + K e^(-rT)  // Total firm value
2. Initial guess: σᵥ = σₑ E₀/V₀  // Proportional volatility
3. Iterate until convergence:
   a. Compute d₁, d₂ using current V₀, σᵥ
   b. Compute implied E from Equation 1
   c. Compute implied σₑ from Equation 2
   d. Update V₀, σᵥ to minimize errors:
      - Error₁ = |E_implied - E₀|/E₀
      - Error₂ = |σₑ_implied - σₑ|/σₑ
4. Check: V₀ > K (firm not already in default)
```

**Practical Considerations**:
- **Convergence**: Use Newton-Raphson or Levenberg-Marquardt
- **Multiple solutions**: Check for uniqueness
- **Constraints**: $V_0 \gt K$, $\sigma_V \gt 0$
- **Sensitivity**: Small changes in inputs can cause large changes in outputs

**Example 19.11**: Calibration from Market Data
"Firm has:
- Market cap (equity): $E_0 = USD 50M$
- Equity volatility: $\sigma_E = 40\\%$
- Debt: $K = USD 80M$ due in 1 year, $r = 3\\%$

**Step 1**: Initial guess
- $V_0 = 50 + 80e^{-0.03} = USD 127.6M$
- $\sigma_V = 0.40 \times 50/127.6 = 15.7\\%$

**Step 2**: Iteration (converges very quickly here because $\Phi(d_1) \approx 1$)
- Firm value: $V_0 \approx USD 127.6M$
- Asset volatility: $\sigma_V \approx 15.7\\%$
- Risk-neutral distance to default $d_2 \approx 3.09$
- Risk-neutral default probability: $q_d = \Phi(-d_2) \approx 0.10\\%$ (≈10 bps — this firm is comfortably solvent under these inputs)

**Why so low?** With only $K = 80$ of debt against $V_0 \approx 127.6$ and modest asset volatility, the default barrier is many standard deviations away. To get a non-trivial $q_d$ in a Merton-style example you typically need higher leverage (smaller $V_0/K$) or higher $\sigma_V$, as Example 19.11b illustrates."

**Example 19.11b**: Calibration Sensitivity
"Same firm with different equity volatility (recalibrated; $V_0$ barely moves because the calibration is dominated by Eq. 1 and $\Phi(d_1) \approx 1$):
- $\sigma_E = 30\\%$ → $V_0 \approx USD 127.6M$, $\sigma_V \approx 11.8\\%$, $q_d \lt 0.01\\%$ (essentially zero)
- $\sigma_E = 50\\%$ → $V_0 \approx USD 127.6M$, $\sigma_V \approx 19.7\\%$, $q_d \approx 0.76\\%$

**Key insight**: Equity volatility maps almost linearly to asset volatility through Eq. 2 (since $\Phi(d_1) \approx 1$ at low leverage), and default probability is highly nonlinear in $\sigma_V$ — small changes in $\sigma_E$ can move $q_d$ by an order of magnitude."

---

### 19.3.5 Black-Cox Model: First-Passage Time Extension

**The Problem with Merton**:
- Default only checked at maturity $T$
- Doesn’t capture early default triggered by covenants/liquidity stress
- Need **continuous monitoring**

**The Intuition**:
Think of it like a safety net. If firm value falls below a certain level (the barrier), the firm defaults immediately, not just at maturity.

**Black-Cox (1976) Extension** :
Default occurs at **first time** firm value hits barrier $B$:

$$
\tau_B = \inf\\{t \geq 0 : V_t \leq B\\}
$$

**What This Means**:
- **Barrier $B$**: A modeling choice representing an “early default” threshold (often tied to covenants, liquidity needs, or refinancing constraints)
- **First-passage**: Default happens as soon as barrier is hit
- **Captures early default risk**

**Connection to Chapter 7**:
Use reflection principle and first-passage time results for Brownian motion ([Chapter 7](ch07_brownian_motion_path_properties.md#first-passage-times-and-reflection-principle)).

**Default Probability** (Before Maturity):

$$
\mathbb{Q}(\tau_B \leq T) = \Phi\left(-\frac{\ln(V_0/B) + (r - \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}\right) + \left(\frac{B}{V_0}\right)^{\tfrac{2(r - \tfrac{1}{2}\sigma^2)}{\sigma^2}} \Phi\left(-\frac{\ln(V_0/B) - (r - \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}\right)
$$

**Why This Formula?**:
- **First term**: Direct path to barrier
- **Second term**: Reflection principle (firm value bounces back up)
- **Captures early default**

**Key Difference from Merton**:
- Merton: Default only if $V_T \lt K$
- Black-Cox: Default if $V_t$ ever touches $B$ (barrier level; can be time-varying in richer models)
- For an apples-to-apples comparison, set the barrier equal to the Merton threshold level; first-passage then counts extra paths that dip below and recover, so default probability increases. If you change the threshold level ($B \\neq K$), comparisons depend on barrier choice.

**Example 19.12**: Barrier vs Terminal Default
Given:
- $V_0 = USD 100M$, $K = USD 80M$, $B = USD 70M$, $T = 1$ year
- $r = 3\\%$, $\sigma = 25\\%$

**Merton** (terminal default at $K=80$): $q_d = \\Phi(-d_2) \approx 18.7\\%$

**Black-Cox** (first-passage): depends on the barrier choice  
- If you set **$B=K=80$** (same threshold level as Merton), then $\\mathbb{Q}(\\tau_B \\le 1) \approx 37.4\\%$ (higher than terminal default).  
- If you set a **lower barrier $B=70$**, then $\\mathbb{Q}(\\tau_B \\le 1) \approx 15.5\\%$ (lower than terminal default at $K=80$).

**What This Means**:
- **Merton**: default only at maturity (terminal check at $K$)
- **Black-Cox**: default at first passage to a barrier; continuous monitoring increases default probability when you monitor the *same* threshold level (e.g., $B=K$), but comparisons depend on barrier choice if $B \\neq K$

**The Bottom Line**:
Black-Cox captures early default risk: default can occur before maturity when firm value hits a barrier. The barrier choice matters, so treat $B$ as a modeling/calibration parameter rather than a universal constant.

📊 **Visual Understanding**
[Include diagram showing:
- Path 1: Hits barrier B before T → defaults (Black-Cox)
- Path 2: Below K at T but never hit B → Merton default, not Black-Cox
- Path 3: Above K at T → no default in either model
- Barrier choice $B$ is a model parameter (it need not be “universally” tied to face value $K$)
- Time axis showing first-passage vs terminal default]

🔗 **Practical Model Selection**
"**When to use Merton (1974)**:
- Zero-coupon debt with single maturity date
- Investment-grade firms (low default probability)
- Long-term analysis (>3 years)
- Simpler calibration needed

**When to use Black-Cox (1976)**:
- When early-default thresholds (covenants/liquidity triggers) matter
- High-yield or distressed firms
- Credit derivatives pricing (CDS, CDOs)
- Captures early default risk

**Practice Note (high level)**: If you use barrier-style structural models, treat $B$ (or a time-varying barrier $B_t$) as a calibration choice. You can tie it to covenant/liquidity thresholds or calibrate it to observed spreads/default frequencies, and you should sanity-check results against market instruments (bonds/CDS)."

---

### 19.3.6 Limitations and Extensions

**The Problem We Face**:
Structural models are elegant but have limitations. We need to understand when they work and when they don't.

**Limitations of Structural Models**:
1. **Observability**: Firm value $V_t$ not directly observable
2. **Short-term spreads**: Model predicts spreads → 0 as $T → 0$ (contradicts data)
3. **Jumps ignored**: Sudden defaults (e.g., fraud) not captured
4. **Constant volatility**: Asset volatility changes over time

**Why These Limitations Matter**:
- **Observability**: Makes calibration difficult
- **Short-term spreads**: Model doesn't match market data
- **Jumps**: Misses sudden, unexpected defaults
- **Volatility**: Real volatility changes over time

**When Structural Models Work Well**:
- **Investment-grade** corporate bonds (default is predictable)
- **Long maturities** (>1 year)
- **Public firms** with liquid equity (for calibration)

**When They Fail**:
- **Short-term credit** (spreads don't → 0)
- **Sudden defaults** (e.g., fraud/liquidity events not preceded by a slow deterioration in firm value)
- **Private firms** (no equity prices)

**Extensions** (Not Covered in Detail):
- **Stochastic volatility**: $\sigma_t$ follows SDE
- **Jumps in firm value**: Merton (1976) model → Chapter 20
- **Endogenous barriers**: Barrier $H_t$ depends on interest rates
- **Strategic default**: Equity holders choose when to default

**The Bottom Line**:
Structural models are a great starting point for understanding credit risk, but they have limitations. Use them for fundamental analysis, not for short-term market pricing.

🎯 **Practical Application**
"A common way to use these models: structural models for intuition and fundamental analysis, and intensity models (Section 19.4) for market pricing of short-dated credit and credit derivatives."

---

## Section 19.4: Intensity Models & Credit Derivatives

### 19.4.1 Intensity-Based Approach: The Alternative Paradigm

**The Problem We Need to Solve**:
Structural models have limitations. We need an alternative approach that works better for short-term credit and sudden defaults.

**The Intuition**:
Instead of modeling firm value, we model default directly as a random event. It's like modeling earthquakes - we don't need to understand the underlying geology, just the probability of occurrence.

**The Philosophical Difference**:

| **Structural Models** | **Intensity Models** |
|----------------------|---------------------|
| Default when firm value hits barrier | Default is exogenous Poisson event |
| Default is predictable | Default is sudden surprise |
| Firm value must be modeled | Only default intensity matters |
| Bottom-up approach | Top-down approach |

**Definition 19.7** (Intensity Model):
Default time $\tau$ has intensity $\lambda(t)$ if:

$$
\mathbb{Q}(\tau \in [t, t+dt) \mid \tau \gt t, \mathcal{F}_t) = \lambda(t) dt
$$

**What This Means**:
- **Intensity $\lambda(t)$**: Instantaneous default probability
- **Exogenous**: Default doesn't depend on firm value
- **Poisson process**: Default is sudden, unpredictable
- **Top-down**: Start with market data, not firm fundamentals

**For Constant Intensity λ**:

$$
\mathbb{Q}(\tau \gt t) = e^{-\lambda t}
$$

$$
\mathbb{Q}(\tau \leq t) = 1 - e^{-\lambda t}
$$

**Why This Works**:
- **Simpler**: No need to model firm value
- **More flexible**: Can handle sudden defaults
- **Market-based**: Uses observable credit spreads
- **Better for short-term**: Matches market data better

**Connection to Poisson Process**:
- Default is first jump of Poisson process with intensity λ
- Default time $\tau \sim \text{Exp}(\lambda)$
- Memoryless: past survival doesn't affect future default probability

**Example 19.13**: Constant Intensity Model
Given:
- BBB-rated firm has λ = 0.02 (2\% annual default intensity)
- Time horizon: 5 years

**Probability of surviving 5 years**:

$$
\mathbb{Q}(\tau \gt 5) = e^{-0.02 \times 5} = e^{-0.1} = 0.905 = 90.5\\%
$$

**5-year default probability**:

$$
\mathbb{Q}(\tau \leq 5) = 1 - 0.905 = 9.5\\%
$$

**What This Means**:
- **Survival probability**: 90.5\% (firm survives 5 years)
- **Default probability**: 9.5\% (firm defaults within 5 years)
- **Annual intensity**: 2\% (2\% chance of default each year)

**The Bottom Line**:
Intensity models are simpler and more flexible than structural models. They work better for short-term credit and sudden defaults.

**Why Intensity Models?**:
- Simpler to calibrate (fewer parameters)
- Better for short-term credit risk
- Natural for credit derivatives (CDS)
- Captures "surprise" defaults

---

### 19.4.2 Survival Probability and Hazard Rate

**The Problem We Need to Solve**:
How do we calculate the probability that a firm survives to a given time? This is crucial for pricing credit derivatives.

**The Intuition**:
Survival probability is like the probability that a light bulb doesn't burn out. The longer the time, the lower the probability of survival.

**Definition 19.8** (Survival Probability):

$$
S(t) = \mathbb{Q}(\tau \gt t) = \exp\left(-\int_0^t \lambda(s) ds\right)
$$

**What This Means**:
- **Survival probability**: Probability firm doesn't default by time $t$
- **Decreasing**: $S(t)$ decreases as $t$ increases
- **Range**: $S(t) \in [0,1]$

**Hazard Rate vs Intensity**:
- **Hazard rate**: Instantaneous default probability given survival to $t$
- **Intensity**: Same concept, used in Poisson context
- Terms often used interchangeably

**For Constant λ**:

$$
S(t) = e^{-\lambda t}
$$

**Default Probability Density**:

$$
f_\tau(t) = \lambda(t) S(t) = \lambda(t) \exp\left(-\int_0^t \lambda(s) ds\right)
$$

**Cumulative Default Probability**:

$$
F(t) = \mathbb{Q}(\tau \leq t) = 1 - S(t) = 1 - \exp\left(-\int_0^t \lambda(s) ds\right)
$$

**Example 19.14**: Time-Dependent Intensity
Given:
- λ(t) = 0.01 + 0.005t (increasing default risk over time)
- Time horizon: 5 years

**5-year survival**:

$$
S(5) = \exp\left(-\int_0^5 (0.01 + 0.005t) dt\right) = \exp\left(-0.01(5) - 0.0025(25)\right) = e^{-0.1125} = 0.894
$$

**What This Means**:
- **Survival probability**: 89.4\% (firm survives 5 years)
- **Default probability**: 10.6\% (firm defaults within 5 years)
- **Increasing intensity**: Default risk increases over time

**The Bottom Line**:
Survival probability gives us the probability that a firm doesn't default by a given time. It's the foundation for pricing credit derivatives.

---

### 19.4.3 Credit Default Swaps (CDS) Pricing

**The Problem We Need to Solve**:
How do we price credit default swaps? These are the most important credit derivatives, so we need to understand their pricing.

**The Intuition**:
A CDS is like insurance against default. The buyer pays a premium (spread) and gets protection if the firm defaults. The seller collects the premium but pays out if default occurs.

**What is a CDS?** :
- **Protection buyer** pays periodic premium (spread) $s$
- **Protection seller** pays face value minus recovery if default occurs
- Think: insurance against default

**CDS Structure**:
- Notional: $N$ (face value of debt)
- Maturity: $T$
- Payment frequency: quarterly (typically)
- Recovery rate: $R$ (typically 40\% for senior unsecured)
- **Upfront payment**: May be required for off-market spreads

**What This Means**:
- **Notional**: Amount of protection
- **Maturity**: How long protection lasts
- **Premium**: Cost of protection
- **Recovery**: What you get back if default occurs

**Value to Protection Buyer**:

$$
V_{\text{CDS}} = \text{PV(Protection Leg)} - \text{PV(Premium Leg)}
$$

**Protection Leg** (payments received if default):

$$
\mathrm{PV}_{\text{prot}} = N(1-R) \int_0^T e^{-rt} \lambda(t) S(t) dt
$$

**Derivation**: Expected payment = $(1-R) \times$ Probability of default in $[t, t+dt] \times$ Discount factor

$$
\mathrm{PV}_{\text{prot}} = N(1-R) \int_0^T e^{-rt} \lambda(t) S(t) dt
$$

**Premium Leg** (payments made while no default):

$$
\mathrm{PV}_{\text{prem}} = s N \sum_{i=1}^n \Delta t_i e^{-r t_i} S(t_i)
$$

**Derivation**: Premium paid = $s \times$ Notional $\times$ Time interval $\times$ Probability of survival $\times$ Discount factor

**Par Spread** (fair spread where $V_{\text{CDS}} = 0$):

$$
s = \frac{(1-R) \int_0^T e^{-rt} \lambda(t) S(t) dt}{\sum_{i=1}^n \Delta t_i e^{-r t_i} S(t_i)}
$$

**For Constant Intensity λ**:

$$
s \approx \lambda (1-R)
$$

(under continuous premium payments this becomes an exact equality — see derivation below; with discrete payments it is an approximation accurate to the order of the period $\Delta t$)

**Derivation of Approximation**:
For constant λ: $S(t) = e^{-\lambda t}$

$$
\mathrm{PV}_{\text{prot}} = N(1-R) \int_0^T e^{-rt} \lambda e^{-\lambda t} dt = N(1-R) \lambda \int_0^T e^{-(r+\lambda)t} dt = N(1-R) \lambda \frac{1 - e^{-(r+\lambda)T}}{r + \lambda}
$$

The continuous-payment premium leg has the same risky-annuity structure:

$$
\mathrm{PV}_{\text{prem}} = s N \int_0^T e^{-rt} e^{-\lambda t} dt = s N \frac{1 - e^{-(r+\lambda)T}}{r + \lambda}
$$

Setting the protection leg equal to the premium leg ($\mathrm{PV}\_{\text{prot}} = \mathrm{PV}\_{\text{prem}}$), the common annuity factor cancels exactly:

$$
s = \lambda (1-R)
$$

In the discrete-payment case (e.g. quarterly), an accrual-on-default term and the discrete-vs-continuous mismatch make this only approximate, but the approximation $s \approx \lambda(1-R)$ remains accurate to the order of the period $\Delta t$.

**Example 19.15**: CDS Par Spread Calculation
"5-year CDS on BBB-rated corporate bond:
- **Notional**: USD 10M
- **Constant intensity**: λ = 0.02 (2\% annual default rate)
- **Recovery rate**: R = 40\% (60\% loss given default)
- **Risk-free rate**: r = 3\%
- **Payment frequency**: Quarterly (4 times per year)

**Step 1**: Quick Approximation

$$
s \approx \lambda (1 - R) = 0.02 \times 0.60 = 0.012 = 120 \text{ bps}
$$

**Step 2**: Exact Calculation with Discrete Payments

**Protection Leg** (present value of expected payment):

$$
\mathrm{PV}_{\text{prot}} = N(1-R) \int_0^T e^{-rt} \lambda e^{-\lambda t} dt
$$

$$
\mathrm{PV}_{\text{prot}} = 10\text{M} \times 0.60 \times 0.02 \times \frac{1-e^{-(0.03+0.02) \times 5}}{0.05} \approx \text{USD }530{,}880
$$

**Premium Leg** (present value of quarterly payments):

$$
\mathrm{PV}_{\text{prem}} = s \times N \times \sum_{i=1}^{20} 0.25 \times e^{-0.03 t_i} \times e^{-0.02 t_i}
$$

For quarterly payments at $t_i = 0.25, 0.5, ..., 5.0$:

$$
\sum_{i=1}^{20} 0.25 e^{-0.05 t_i} \approx 4.397
$$

**Par Spread** (set protection leg = premium leg):

$$
s = \frac{530{,}878}{10M \times 4.397} \approx 0.01207 \approx 120.7 \text{ bps}
$$

**Market Quote**: The CDS would trade at **~120.7 basis points**

**What This Means**:
- Protection buyer pays **~USD 120,700 per year** (quarterly: ~USD 30,175) on USD 10M notional
- Protection seller receives premiums but must pay USD 6M if default occurs (60\\% LGD × USD 10M)
- After 5 years, buyer has paid total of ~USD 603,500 for default protection (ignoring default)

**Comparison**:
- **Approximation**: 120 bps (very close)
- **Exact**: ~120.7 bps
- **Difference**: Due to time value of money and discrete payments (accrual-on-default omitted)

**Example 19.15b**: CDS Spread Sensitivity
"Same CDS with different parameters:
- λ = 0.01 (1\%): s ≈ 60 bps (linear in λ)
- λ = 0.03 (3\%): s ≈ 180 bps
- R = 30\%: s ≈ 140 bps (vs ~120 bps with R = 40\%; linear in $1-R$)
- T = 10 years: s ≈ 120.8 bps (vs ~120.7 bps for T = 5y — essentially flat in $T$ for constant intensity, since the annuity factor enters both legs identically)"

💡 **Key Intuition**
"CDS spread ≈ Default intensity × Loss Given Default. If defaults are twice as likely, spread doubles. Recovery rate has linear impact on spread."

---

### 19.4.4 Credit Valuation Adjustment (CVA)

**The Problem We Need to Solve**:
What if your counterparty defaults before paying you? This is counterparty credit risk, and we need to adjust derivative values for it.

**The Intuition**:
CVA is like a discount for counterparty risk. If there's a chance your counterparty won't pay, you should value the derivative less.

**The Problem**:
- OTC derivatives have counterparty risk
- If counterparty defaults, position is worthless
- Need to adjust derivative value for this risk
- **Bilateral CVA**: Both parties have default risk

**Definition 19.9** (CVA):

$$
\text{CVA} = (1-R) \int_0^T e^{-rt} \mathbb{E}[\text{Exposure}(t)^+] \lambda(t) S(t) dt
$$

where Exposure$(t)$ = value of derivative to you at time $t$.

**What This Means**:
- **CVA > 0**: Counterparty risk reduces derivative value
- **CVA < 0**: Counterparty risk increases derivative value (rare)
- **Exposure**: Amount you're owed if counterparty defaults
- **$(1-R)$**: Loss given default

**Why This Formula?**:
CVA = Expected loss from counterparty default
- Loss = $(1-R) \times$ Exposure at default
- Probability of default in $[t, t+dt]$ = $\lambda(t) S(t) dt$
- Discount factor = $e^{-rt}$

**For Simple Interest Rate Swap** (constant λ, time-averaged EPE, small $rT$):

$$
\text{CVA} \approx (1-R) \cdot \lambda \cdot \text{EPE} \cdot T
$$

where EPE = Expected Positive Exposure (time-averaged exposure over the deal life) and $T$ is the deal horizon.

**What This Means**:
- **EPE**: Average exposure over the life of the derivative
- **$\lambda$**: Counterparty default intensity
- **$(1-R)$**: Loss given default
- **$T$**: Deal horizon (so CVA scales with maturity for fixed EPE)
- **Simple**: Easy to calculate and understand

**Derivation of Approximation**:
For constant λ and approximately constant (or time-averaged, discounted) exposure:

$$
\text{CVA} \approx (1-R) \cdot \lambda \cdot \text{EPE} \cdot \int_0^T e^{-rt} dt = (1-R) \cdot \lambda \cdot \text{EPE} \cdot \frac{1-e^{-rT}}{r}
$$

For small $rT$: $\frac{1-e^{-rT}}{r} \approx T$, so $\text{CVA} \approx (1-R) \cdot \lambda \cdot \text{EPE} \cdot T$ — this is the simplified form used in the examples below.

**Risk-Adjusted Derivative Value**:

$$
V_{\text{adjusted}} = V_{\text{risk-free}} - \text{CVA} + \text{DVA}
$$

where DVA = Debt Valuation Adjustment (your own default risk)

**Example 19.16**: CVA for Interest Rate Swap
"5-year receiver swap, notional USD 10M:
- Risk-free value: $V = +$ USD 250K (positive to us)
- Counterparty default intensity: λ = 0.03
- Recovery: R = 40\%
- Average exposure: EPE = USD 200K
- Maturity: T = 5 years

**CVA calculation**:

$$
\text{CVA} \approx (1-0.40) \times 0.03 \times 200{,}000 \times 5 = \text{USD }18{,}000
$$

**Risk-adjusted value**: USD 250,000 − 18,000 = USD 232,000.

(With the exact discount-factor form $\tfrac{1-e^{-rT}}{r}$ at $r = 3.0\\%$, CVA ≈ USD 16,710 — the simple-$T$ form overstates CVA by a few percent at typical rates.)"

**Example 19.16b**: CVA Across Different Product Types
"Compare CVA for three common OTC derivatives with the same counterparty (λ = 0.02, R = 40\%):

**Interest Rate Swap** (5-year, notional USD 50M):
- Swap value: $+$ USD 1.5M (receiving fixed at above-market rate)
- EPE calculation: Average of positive exposures over 5 years = USD 1.2M
- CVA = $(1-0.40) \times 0.02 \times 1.2M \times 5 = USD\ 72{,}000$
- Risk-adjusted value: USD 1,500,000 − 72,000 = USD 1,428,000
- **CVA as \% of swap value**: ≈ 4.8\%

**FX Forward** (1-year, notional USD 100M, long EUR/USD):
- Forward value: $+$ USD 2.8M (EUR appreciated)
- EPE: Increases linearly to maturity, average = USD 1.4M
- CVA = $(1-0.40) \times 0.02 \times 1.4M \times 1 = USD\ 16{,}800$
- Risk-adjusted value: USD 2,800,000 − 16,800 = USD 2,783,200
- **CVA as \% of forward value**: ≈ 0.60\%

**Equity Swap** (3-year, notional USD 25M on S&P 500):
- Swap value: $+$ USD 800K (equity leg above funding leg)
- EPE: Volatile, average = USD 650K
- CVA = $(1-0.40) \times 0.02 \times 650K \times 3 = USD\ 23{,}400$
- Risk-adjusted value: USD 800,000 − 23,400 = USD 776,600
- **CVA as \% of swap value**: ≈ 2.93\%

**Key Insights**:
1. **CVA sensitivity**: Longer maturity → higher CVA (more time for counterparty to default)
2. **Product differences**: IRS and equity swaps have higher CVA/exposure ratios than FX forwards
3. **EPE profile matters**: Volatile exposure profiles (like equity) can have lower average EPE despite high current value
4. **Portfolio effect**: If all three positions are with same counterparty, total CVA is NOT sum of individual CVAs due to netting and correlation"

**Example 19.16c**: Bilateral CVA
"Same 5-year swap (T = 5) with bilateral default risk:
- Our default intensity: λ₁ = 0.01
- Counterparty default intensity: λ₂ = 0.03
- Recovery rates: R₁ = R₂ = 40\%
- EPE = USD 200K, ENE = USD 150K (Expected Negative Exposure)

**CVA** (their default): $(1-0.4) \times 0.03 \times 200K \times 5 = USD\ 18{,}000$
**DVA** (our default): $(1-0.4) \times 0.01 \times 150K \times 5 = USD\ 4{,}500$
**Net adjustment**: CVA − DVA = USD 18,000 − 4,500 = USD 13,500."

⚠️ **Common Mistake**
"CVA only applies to positive exposure. If derivative has negative value to you, it's DVA (Debt Valuation Adjustment) for your own default risk. Don't double-count by applying CVA to negative exposure."

---

### 19.4.5 Structural vs Intensity: When to Use Each

**The Problem We Face**:
We have two different approaches to credit risk modeling. When should we use each one?

**The Intuition**:
Think of it like choosing between a detailed weather model and a simple rain gauge. Sometimes you need the full model, sometimes the simple tool is better.

**Comparison Table**:

| Feature | Structural Model | Intensity Model |
|---------|-----------------|-----------------|
| **Philosophy** | Default is predictable | Default is surprise |
| **Inputs** | Firm value, volatility | Default intensity |
| **Calibration** | Equity prices | CDS spreads |
| **Short-term spreads** | Underestimates | Matches data |
| **Long-term spreads** | Good fit | Good fit |
| **Sudden defaults** | Cannot capture | Natural |
| **Applications** | Investment-grade corps | High-yield, sovereigns |
| **Complexity** | Higher | Lower |

**What This Means**:
- **Structural**: Better for understanding why defaults happen
- **Intensity**: Better for pricing and hedging
- **Both**: Have their place in risk management

**When to Use Structural**:
1. Investment-grade corporate bonds
2. Liquid equity available for calibration
3. Need economic interpretation (leverage ratios)
4. Long-term credit risk (>1 year)

**When to Use Intensity**:
1. High-yield bonds (sudden defaults)
2. Credit derivatives (CDS pricing)
3. Short-term credit risk (<1 year)
4. Sovereign bonds (no "firm value")

**The Practitioner's Approach**:
- Use **intensity models** for CDS pricing and hedging
- Use **structural models** for credit portfolio analysis
- Often use **hybrid**: structural for expected default, intensity for timing

**The Bottom Line**:
Both models have their strengths and weaknesses. The key is knowing when to use each one and how to combine them effectively.

**Example 19.17**: Model Selection Decision Tree
"**Case 1**: Investment-Grade Corporate Bond (Apple 5-year bond)
- **Rating**: AAA
- **Equity**: Highly liquid, observable
- **Volatility**: Stable, low
- **Use case**: Long-term credit portfolio analysis
- **Model choice**: **Structural (Merton)**
  - Can calibrate from equity prices
  - Economic intuition about leverage
  - Predicts default from fundamentals
- **Implementation**: Calibrate V₀ = USD 3T, σᵥ = 15\\%, K = USD 120B debt
- **Result**: Default probability = 0.01\%, spread = 0.5 bps

**Case 2**: High-Yield Corporate Bond (illustrative)
- **Rating**: B+ (pre-bankruptcy)
- **Equity**: Volatile, distressed
- **Situation**: Covenant violations likely
- **Use case**: Trading desk valuation
- **Model choice**: **Intensity model** (constant or piecewise-constant $\lambda(t)$ as a baseline; stochastic intensity per §19.4.6 if you need richer dynamics)
  - Captures surprise defaults with Poisson timing
  - Calibrate directly to CDS market
  - Suitable for short-term pricing
- **Implementation**: Calibrate piecewise-constant $\lambda(t)$ to the CDS curve (term structure), constant between payment dates
- **Result**: Default probability = 15\% over 3 years, spread = 850 bps

**Case 3**: Sovereign Bond (Argentina 10-year bond)
- **Rating**: CCC
- **"Firm value"**: Not defined for sovereign
- **Default history**: Multiple previous defaults
- **Use case**: Emerging market portfolio
- **Model choice**: **Intensity model only**
  - No equity to calibrate from
  - Structural model doesn't apply to sovereigns
  - Historical default data available
- **Implementation**: Time-varying λ(t) calibrated to CDS market and historical default frequency
- **Result**: Default probability = 35\% over 10 years, spread = 1,200 bps

**Case 4**: Credit Default Swap Pricing (any reference entity)
- **Use case**: Market-making, hedging
- **Model choice**: **Always intensity**
  - Market standard is intensity-based
  - Easier to calibrate to CDS quotes
  - More flexible for term structure
  - Computational efficiency matters for real-time pricing

**Decision Flowchart**:
```
Is this a CDS or credit derivative?
├─ Yes → Use intensity model
└─ No → Is reference a sovereign?
    ├─ Yes → Use intensity model
    └─ No → Is equity liquid and observable?
        ├─ Yes → Is credit investment-grade?
        │   ├─ Yes → Structural model (Merton/Black-Cox)
        │   └─ No → Intensity model
        └─ No → Use intensity model
```

---

### 19.4.6 Mathematical Foundation: Stochastic Intensity Processes {#section-19-4-6-mathematical-foundation-stochastic-intensity-processes}

**The Problem We're Solving**:

So far we've worked with constant intensity λ, but real-world default risk changes over time. A company's creditworthiness deteriorates as leverage increases, cash flows decline, and market conditions worsen. How do we model time-varying and stochastic intensity processes mathematically?

**Why This Matters**:

The answer connects intensity-based credit modeling to the broader framework of stochastic processes. When intensity λₜ itself follows a stochastic differential equation (SDE), we need tools from the Fokker-Planck forward equation to understand how the probability density of λₜ evolves. This isn't just academic—it's the mathematical foundation for calibrating credit models to market data.

**The Connection to Fokker-Planck**:

Recall from Chapter 10 that if a state variable Xₜ follows an SDE:

$$dX_t = \mu(X_t, t)   dt + \sigma(X_t, t)   dW_t$$

then the probability density function p(x, t) of Xₜ evolves according to the **Fokker-Planck forward equation**:

$$\frac{\partial p}{\partial t} = -\frac{\partial}{\partial x}[\mu(x, t)   p] + \frac{1}{2} \frac{\partial^2}{\partial x^2}[\sigma^2(x, t)   p]$$

This partial differential equation governs how probability "flows" through state space over time.

**Intensity as a Stochastic Process**:

Now suppose the default intensity λₜ itself follows an SDE. For example, consider a **CIR (Cox-Ingersoll-Ross) intensity process**:

$$d\lambda_t = \kappa(\theta - \lambda_t)   dt + \sigma \sqrt{\lambda_t}   dW_t$$

where:
- κ > 0: mean-reversion speed
- θ > 0: long-run mean intensity
- σ > 0: volatility of intensity
- √λₜ ensures λₜ stays positive (Feller condition: 2κθ ≥ σ²)

The probability density pₜ(λ) of the intensity at time t evolves via the Fokker-Planck equation:

$$\frac{\partial p}{\partial t} = -\frac{\partial}{\partial \lambda}[\kappa(\theta - \lambda)   p] + \frac{1}{2} \frac{\partial^2}{\partial \lambda^2}[\sigma^2 \lambda   p]$$

**Why This Matters for Credit Risk**:

1. **Survival probability**: The probability that default τ > t depends on the entire path of λₛ for s ∈ [0, t]:

$$P(\tau \gt t) = \mathbb{E}\left[\exp\left(-\int_0^t \lambda_s   ds\right)\right]$$
   
2. **Credit Default Swap (CDS) pricing**: The CDS spread depends on expected survival probabilities, which require knowing the distribution of λₜ at all future times t.

3. **Forward intensity density**: The forward equation tells us how the distribution of λₜ changes, allowing us to compute term structures of default probabilities and CDS spreads.

**Concrete Example: CIR Intensity for CDS Pricing**

Consider pricing a 5-year CDS on a corporate bond with stochastic intensity following the CIR process above. The CDS fair spread s is determined by:

$$\text{Premium Leg} = \text{Protection Leg}$$

$$s \cdot \sum_{i=1}^{20} \Delta_i \cdot e^{-r t_i} \cdot \mathbb{E}[1_{\tau \gt t_i}] = (1 - R) \cdot \sum_{i=1}^{20} e^{-r t_i} \cdot \mathbb{E}[1_{t_{i-1} \lt \tau \le t_i}]$$

where quarterly payments occur at times tᵢ, recovery rate R = 40\%, $1_A$ is the indicator function, and $e^{-r t_i}$ is the risk-free discount factor (consistent with §19.4.3; if $r$ is also stochastic, replace with the corresponding stochastic discount).

To compute these expectations, we need:
- **Survival probabilities**: $\mathbb{E}[1_{\tau \gt t_i}] = \mathbb{E}[\exp(-\int_0^{t_i} \lambda_s   ds)]$
- **Default probabilities**: $\mathbb{E}[1_{t_{i-1} \lt \tau \le t_i}]$

For the CIR process, these can be computed semi-analytically using the characteristic function (affine model property), but the Fokker-Planck equation provides the theoretical foundation.

**Calibration to Market Data**:

In practice, we calibrate the CIR parameters (κ, θ, σ, λ₀) to match observed CDS spreads at different maturities. The forward equation ensures consistency: the model-implied term structure of survival probabilities must match market quotes.

**Common Intensity Process Models**:

| Model | SDE for λₜ | Key Property | Use Case |
|-------|------------|--------------|----------|
| **Constant** | dλₜ = 0 | λₜ = λ₀ always | Liquid single-name CDS (baseline) |
| **CIR** | dλ = κ(θ-λ)dt + σ√λ dW | Always positive, mean-reverting | Investment-grade credit |
| **Hull-White** | dλ = (θ(t)-aλ)dt + σ dW | Time-dependent mean, can go negative | Short-term credit risk |
| **Jump-Diffusion** | dλ = κ(θ-λ)dt + σ√λ dW + J dN | Sudden credit events | High-yield, distressed debt |

**Practical Implementation**:

For a CIR intensity process, we typically:
1. **Simulate paths**: Use Euler-Maruyama scheme with small timesteps (Δt = 0.01 for 5-year horizon)
2. **Compute survival**: For each path, calculate $\exp(-\int_0^T \lambda_s   ds) \approx \exp(-\sum_{i=1}^n \lambda_{t_i} \Delta t)$
3. **Monte Carlo**: Average over 10,000+ paths to estimate survival probabilities
4. **Calibrate**: Optimize (κ, θ, σ, λ₀) to minimize squared error against market CDS spreads

**Connection to Credit Spread Term Structure**:

The credit spread sₜ at maturity T is approximately:

$$s_T \approx (1 - R) \cdot \frac{-\log P(\tau \gt T)}{T}$$

where $P(\tau \gt T)$ is the survival probability. This expression is the small-$rT$ "credit-spread-as-yield" approximation (it ignores the risk-free discount factor and matches the exact CDS pricing formulas of §19.4.3 only when $r \approx 0$ or premium and protection legs have similar duration). As the distribution of λₜ evolves (via Fokker-Planck), so does the term structure of spreads. This explains why CDS spreads for different maturities move together but not perfectly—they share the same underlying stochastic intensity but weight it differently.

**Why This Generalizes Beyond Credit Risk**:

The intensity-Fokker-Planck connection applies anywhere we model arrival rates stochastically:
- **Operational risk**: Frequency of cyber-attacks or system failures
- **Market microstructure**: High-frequency trade arrival intensities
- **Insurance**: Claim arrival processes with time-varying rates

**Key Insight**:

The Fokker-Planck forward equation for intensity processes provides the mathematical bridge between stochastic process theory and practical credit risk management. It explains how survival probabilities and CDS spreads evolve as a function of the underlying intensity dynamics, enabling model calibration and risk measurement.

→ See **Chapter 29: Cross-Asset Survey** for extensions to portfolio credit risk and CDO tranches, where correlated intensity processes create contagion effects.

---

## Summary

### Key Takeaways

**19.1: Poisson Processes - The Mathematics of Rare Events**:
- **Poisson processes** count rare events with intensity λ (rate per unit time)
- **Interarrival times** are exponential—memoryless property means past doesn't predict future timing
- **Compound Poisson** adds random jump sizes: $X(t) = \sum_{i=1}^{N(t)} Y_i$
- **Why jumps matter**: Normal i.i.d. models can severely understate tail risk
- **Applications**: Credit defaults, operational losses, market crashes

**19.2: Operational Risk - Frequency–Severity (LDA)**:
- **Frequency-severity decomposition**: $L(T) = \sum_{i=1}^{N(T)} Y_i$ where $N(T) \sim \text{Poisson}(\lambda T)$
- **Severity distributions**: Lognormal (baseline) vs Pareto/GPD (heavier tails) — tail choice matters
- **Capital metric**: High-quantile VaR/ES is often used as a risk target; the mapping to required capital is policy/regime-dependent
- **Simulation approach**: Monte Carlo aggregation is a common approach for complex severity distributions
- **Real-world challenge**: Balancing model complexity vs interpretability

**19.3: Structural Credit Models - Merton & Black-Cox**:
- **Merton (1974)**: Equity = call option on firm value with strike = debt face value
- **Key formula**: $E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)$
- **Default probability**: Risk-neutral $q_d = \Phi(-d_2)$; Physical $p_d$ uses μ instead of r
- **Credit spread**: $s \approx q_d \times \text{LGD}$ for small spreads
- **Black-Cox extension**: Default at first-passage time to a barrier $B$ (captures early default risk)
- **Calibration**: Use equity price and volatility to back out firm value and asset volatility
- **When it works**: Investment-grade firms, liquid equity, long-term analysis
- **When it fails**: Short-term credit, sudden defaults, private firms

**19.4: Intensity Models & Credit Derivatives**:
- **Intensity approach**: Default time $\tau$ has intensity $\lambda(t)$; $\mathbb{Q}(\tau \gt t) = e^{-\int_0^t \lambda(s) ds}$
- **For constant λ**: Survival probability $S(t) = e^{-\lambda t}$ (exponential distribution)
- **CDS par spread**: $s = \frac{(1-R) \int_0^T e^{-rt} \lambda(t) S(t) dt}{\sum_{i=1}^n \Delta t_i e^{-r t_i} S(t_i)} \approx \lambda(1-R)$
- **CVA formula**: $\text{CVA} = (1-R) \int_0^T e^{-rt} \mathbb{E}[\text{Exposure}(t)^+] \lambda(t) S(t) dt$
- **Simple approximation**: CVA ≈ $(1-R) \times \lambda \times \text{EPE} \times T$
- **Model selection**: Intensity for CDS/derivatives/sovereigns; Structural for IG corporates with liquid equity

### Practical Decision Framework

**For Risk Managers**:
1. **Operational risk**: Use compound Poisson with Lognormal or Pareto severity; Monte Carlo for VaR
2. **Credit portfolio**: Structural models for economic capital; intensity for market pricing
3. **CDS trading**: Intensity models calibrated to market spreads are a common choice
4. **CVA/XVA**: Intensity-based with EPE profiles from Monte Carlo simulation

### Looking Ahead

**Chapter 20**: Jump-Diffusion for Equity Derivatives
- Merton (1976) and Kou models for option pricing
- Jump Greeks and event-driven hedging
- Implied volatility smiles from jumps

**Connection**: This chapter built jump foundations and credit applications. [Chapter 20](CHAPTER_OUTLINE.md#chapter-20-jump-diffusion-for-equity-derivatives) applies jumps to equity options—different application, same mathematical tools.

**Related Topics**:
- **Chapter 22**: Model Risk and Validation (credit model validation)
- **Chapter 24**: Advanced Risk Management (comprehensive risk frameworks)
- **Chapter 17**: Advanced Numerical Methods (Monte Carlo for jump processes)

🔗 **Connections Across the Book**
"This chapter bridges foundational stochastic calculus and real-world risk applications:

**Building on Previous Chapters**:
- **Chapter 2**: Poisson and exponential distributions → Now modeling rare events over time
- **Chapter 7**: First-passage times for Brownian motion → Black-Cox barrier defaults
- **Chapter 11**: Black-Scholes option pricing → Merton equity as call option on firm value
- **Chapter 15**: Risk-neutral pricing → Separating physical vs risk-neutral default probabilities

**Preparing for Advanced Topics**:
- **Chapter 20**: Extends jumps to equity options—Kou model, jump Greeks, event hedging
- **Chapter 21**: Stochastic volatility models—combining continuous diffusion with discrete jumps
- **Chapter 22**: Model risk—validating credit and operational risk models

**Practical Applications**:
- **Operational risk**: Frequency–severity (LDA) is a standard framework for aggregating op risk losses
- **Credit risk**: Merton model connects equity markets to credit spreads
- **CVA/XVA**: CVA/XVA incorporate counterparty risk into derivatives valuation
- **Risk management**: Jump/heavy-tail models help capture tail risk that normal models miss"

---

## Key Concepts Registry

### **Poisson Process Concepts**
- Poisson process (counting process with independent stationary increments)
- Compound Poisson process (Poisson arrivals with random jump sizes)
- Interarrival times (exponential distribution, memoryless property)
- Simulation methods (inverse transform, thinning algorithm)

### **Operational Risk Concepts**
- Frequency-severity decomposition (separate frequency and severity modeling)
- Loss Distribution Approach (LDA framework for operational risk)
- Operational risk VaR (high-quantile tail measure for aggregate loss)

### **Credit Risk Concepts**
- Merton structural model (equity as call option on firm value)
- Default probability (under physical and risk-neutral measures)
- Credit spreads (excess yield over risk-free rate)
- Black-Cox model (first-passage time to barrier)
- Intensity-based models (default as Poisson event)
- CDS par spread (fair premium for credit default swap)
- CVA (credit valuation adjustment for counterparty risk)

---

**End of Chapter 19**

**Total Estimated Pages**: 32-35 pages  
**Primary Sources**: 
- Tankov (jump processes theory)
- Hull (operational risk, credit derivatives)
- Data Analytics for Credit Risk (Merton model)
- Kou (empirical motivation)

**Next Chapter**: Chapter 20 - Jump-Diffusion for Equity Derivatives (Kou model, jump Greeks, event hedging)

---

> **💡 Interview Spotlight — Explain the Merton (1974) structural credit model**
>
> **🎯 60-Second Answer**: **Merton's insight**: equity is a **call option** on firm value $V_t$ with strike = debt face value $K$. At maturity $T$: if $V_T \geq K$, equity gets $V_T - K$ (debt paid); if $V_T \lt K$, **default** (equity gets zero, debtholders get $V_T$). Using **Black-Scholes** (Ch 11): $E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)$ where $d_2 = \frac{\ln(V_t/K) + (r - \sigma^2/2)(T-t)}{\sigma\sqrt{T-t}}$. **Default probability** under $\mathbb{Q}$: $q_d = \Phi(-d_2)$. **Credit spread**: $s \approx q_d \times \text{LGD}$ where LGD = loss given default. Key: **higher volatility** $\sigma$ → **higher default probability** → **wider credit spreads**.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Balance sheet at $T$: Assets $V_T$, Debt $K$ → Equity payoff = $\max(V_T - K, 0)$ (call option!)
> 2. Firm value follows GBM: $dV_t = \mu V_t dt + \sigma V_t dW_t$ → under $\mathbb{Q}$: $dV_t = r V_t dt + \sigma V_t d\tilde{W}_t$
> 3. Risk-neutral pricing: $E_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\max(V_T - K, 0) | \mathcal{F}_t]$ = Black-Scholes call formula
> 4. Default probability: $q_d = \mathbb{Q}(V_T \lt K) = \Phi(-d_2)$; Debt value: $D_t = V_t - E_t$ (balance sheet identity)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why does higher volatility increase credit spreads?  
>   **A**: Higher $\sigma$ → more uncertainty in $V_T$ → higher chance $V_T \lt K$ (default). Debtholders demand higher yield to compensate. Equity holders **benefit** from volatility (call option value increases!)
> - **Q**: What's the difference between physical $p_d$ and risk-neutral $q_d$ default probability?  
>   **A**: Physical $p_d$ uses actual drift $\mu$ (real-world); risk-neutral $q_d$ uses $r$ (pricing). For pricing debt, use $q_d$. Typically $q_d \gt p_d$ due to risk premium
> - **Q**: How do you calibrate Merton model to market data?  
>   **A**: Observe equity price $E_t$ and equity volatility $\sigma_E$. Two equations: (1) $E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)$, (2) $\sigma_E E_t = \sigma_V V_t \Phi(d_1)$ (Itô). Solve iteratively for $V_t$ and $\sigma_V$
>
> **✓ Sanity Checks** (Do This at the Board):
> - High leverage ($V_0 = USD 100M$, $K = USD 90M$): $d_2$ small → $\Phi(-d_2)$ large → high default probability ✓
> - Low volatility ($\sigma = 10\\%$): $d_2$ large → $\Phi(-d_2)$ small → low default probability ✓
> - At maturity ($T-t = 0$): $E_t = \max(V_t - K, 0)$ (option payoff; no time value) ✓
> - Verify: $V_t = E_t + D_t$ (balance sheet identity must hold) ✓
> - Investment-grade-style toy inputs ($V_0 = USD 150M$, $K = USD 80M$, $\sigma = 20\\%$, $r = 3\\%$, $T = 1$): $d_2 \approx 3.19$ → $q_d \approx 0.07\\%$ → spread $\approx q_d \times \mathrm{LGD}$ ≈ 4 bps for LGD=60\\% (illustrative; very tight, consistent with low-leverage IG) ✓
>
> **⚠️ Production Gotcha**: **Book vs market debt matters.** In Merton-style calibration, treating $K$ as “book debt” can be misleading if the balance sheet is stale or misses contingent/off-balance-sheet liabilities. Prefer a market-consistent debt measure when available (bond prices, PV of scheduled payments), and sanity-check the model-implied default probability/spread against market CDS/bonds. Large persistent discrepancies often mean $K$, $\\sigma_V$, or the model itself is mis-specified.

---

> **💡 Interview Spotlight — How do jumps affect VaR and tail risk measurement?**
>
> **🎯 60-Second Answer**: **Jumps thicken tails** relative to diffusion-only (lognormal) models. High-quantile risk measures (VaR/ES) become sensitive to the jump intensity λ and jump-size distribution, and the effect is most pronounced in the far tail (e.g., 99.9\% vs 99\%). In practice, you compute VaR/ES by simulation (or specialized numerical methods) and stress-test λ and tail parameters—you don’t get reliable tail risk from a single volatility number σ.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. **Baseline**: diffusion returns have thin tails; VaR comes from σ and normal quantiles.
> 2. **Add jumps**: a Poisson jump component creates a mixture distribution; rare large jumps can dominate extreme quantiles.
> 3. **Operational risk**: $L(T)=\\sum_{i=1}^{N(T)} Y_i$; tail behavior is driven by the severity distribution Y (lognormal vs Pareto/GPD, etc.).
> 4. **Estimation**: simulate many paths, take empirical quantiles for VaR and tail averages for ES; validate with backtests and stress scenarios.
>
> **🔄 Follow-Up Questions** (Expect These):
> - When does the jump component matter at 99\% vs only at 99.9\%?
> - How would you calibrate λ and the jump-size distribution (history vs implied)?
> - Why is ES often preferred to VaR when tails are heavy?
>
> **✓ Sanity Checks** (Do This at the Board):
> - As λ→0, you should recover the diffusion VaR/ES.
> - Increasing λ or using a heavier-tailed severity distribution should increase VaR/ES monotonically.
> - A constant-intensity Poisson model does **not** cluster jumps; clustering requires time-varying intensity/regime models.
>
> **⚠️ Production Gotcha**: Calibrating jump parameters on a long sample can dilute stress regimes. Stress-test by increasing λ and worsening the jump-size tail (or switching to a stressed regime) and check risk limits under those scenarios.

---

<a id="quick-reference-card-chapter-19-poisson-processes-jump-diffusion-risk"></a>

## 📋 Quick Reference Card — Chapter 19: Poisson Processes & Jump-Diffusion Risk

### 🎯 Five Must-Knows

1. **Poisson Process**: $N_t$ counts arrivals with rate $\lambda$; $\mathbb{P}(N_t = k) = \frac{(\lambda t)^k}{k!} e^{-\lambda t}$  
   Inter-arrival times exponential $\sim \text{Exp}(\lambda)$; memoryless property → See [§19.1.2](#section-19-1-2-the-poisson-process---definition)

2. **Compound Poisson for Operational Risk**: $L(T) = \sum_{i=1}^{N(T)} Y_i$ where $N(T) \sim \text{Poisson}(\lambda T)$  
   Frequency-severity decomposition; $\mathbb{E}[L(T)] = \lambda T \mathbb{E}[Y]$ → See [§19.2.2](#section-19-2-2-frequency-severity-decomposition)

3. **Merton Structural Model**: Equity is call option on firm value; $E_t = V_t \Phi(d_1) - K e^{-r(T-t)} \Phi(d_2)$  
   Default probability $q_d = \Phi(-d_2)$; credit spread $s \approx q_d \times \text{LGD}$ → See [§19.3.2](#section-19-3-2-the-merton-1974-model---mathematical-setup)

4. **CDS Par Spread**: $s = \frac{(1-R) \int_0^T e^{-rt} \lambda(t) S(t) dt}{\sum_{i=1}^n \Delta t_i e^{-r t_i} S(t_i)} \approx \lambda(1-R)$  
   Protection leg vs premium leg; survival probability $S(t) = e^{-\lambda t}$ → See [§19.4.3](#section-19-4-3-credit-default-swaps-cds-pricing)

5. **CVA for Counterparty Risk**: $\text{CVA} = (1-R) \int_0^T e^{-rt} \mathbb{E}[\text{Exposure}(t)^+] \lambda(t) S(t) dt \approx (1-R) \lambda \times \text{EPE} \times T$  
   Adjust derivative value for default risk; bilateral adjustment includes DVA → See [§19.4.4](#section-19-4-4-credit-valuation-adjustment-cva)

---

### ⚠️ Three Common Pitfalls

1. **Using normal VaR for operational risk**: Normal models can materially underestimate tail risk at extreme quantiles  
   → **Fix**: Use Monte Carlo simulation with an appropriate severity model (e.g., lognormal/heavy-tailed)

2. **Confusing physical vs risk-neutral default probability**: $p_d$ (real-world) ≠ $q_d$ (pricing)  
   → **Fix**: Use $\mathbb{P}$-measure for risk management; $\mathbb{Q}$-measure for pricing/hedging

3. **Forgetting CVA in OTC derivative valuation**: Ignoring counterparty risk misprices derivatives  
   → **Fix**: Always adjust for counterparty default risk; CVA ≈ $(1-R) \lambda \times \text{EPE} \times T$

---

### 💡 Three Interview Questions

1. **What is a Poisson process and why use it for operational risk?**  
   **Answer**: $N_t$ counts arrivals at rate $\lambda$. Key properties: (1) independent increments, (2) $N_t - N_s \sim \text{Poisson}(\lambda(t-s))$, (3) memoryless inter-arrival times $\sim \text{Exp}(\lambda)$. Perfect for operational risk: rare events (fraud, system failures) arrive randomly with no memory. Compound Poisson adds random loss sizes.

2. **Explain the Merton (1974) structural credit model.**  
   **Answer**: Equity is a call option on firm value $V_t$ with strike $K$ (debt face value). At maturity: if $V_T \gt K$, debt paid in full; if $V_T \lt K$, default. Default probability $q_d = \Phi(-d_2)$ under risk-neutral measure. Connects credit spreads to firm volatility and leverage.

3. **How do you price a Credit Default Swap?**  
   **Answer**: Equate protection leg (loss payment if default) to premium leg (quarterly payments while alive). Par spread $s \approx \lambda(1-R)$ where $\lambda$ is default intensity, $R$ is recovery. Intensity model is simpler than structural for CDS pricing. Calibrate $\lambda$ to market CDS quotes.

---

### ✓ Two Production Checks

1. **Monte Carlo tail stability**: For VaR/ES from simulation, run multiple seeds/batches and confirm estimates are stable; report uncertainty (e.g., via bootstrap) and check you have enough tail samples for ES.

2. **Curve calibration sanity**: When fitting $\lambda(t)$ to CDS quotes, ensure the survival curve is decreasing and model-implied spreads match market quotes within bid/ask; stress recovery assumptions and check sensitivities are reasonable.

---

### 🔗 Related Chapters

- [Ch 7: Brownian Motion](ch07_brownian_motion_path_properties.md) — Continuous process; jumps add discontinuities
- [Ch 11: Black-Scholes Model](ch11_black_scholes_model_via_replication.md) — Foundation for Merton structural credit model
- [Ch 15: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md) — Physical vs risk-neutral measures
- [Ch 20: Jump-Diffusion Equity Derivatives](ch20_jump_diffusion_equity_derivatives.md) — Pricing equity options with jumps

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Cont & Tankov — *Financial Modelling with Jump Processes*: compound Poisson and jump-diffusion foundations (including Merton-style jump models).
- Brigo & Mercurio — *Interest Rate Models: Theory and Practice* (credit section): Poisson/Cox (stochastic intensity) modeling, survival probabilities, and CDS calibration ideas.
- McNeil, Frey & Embrechts — *Quantitative Risk Management*: frequency–severity modeling and tail risk (useful for operational risk loss aggregation).
- Hull — *Risk Management and Financial Institutions*: operational risk concepts and the intuition behind CDS/CVA and credit risk measurement.

---

## Exercises

### Basic Concepts (Questions 1-5)

**Exercise 19.1** (Poisson Process Basics) 
A bank's IT system experiences failures at a rate of λ = 0.4 per month (Section 19.1.2).
(a) What is the probability of exactly 2 failures in a 6-month period?
(b) What is the expected number of failures in one year?
(c) Calculate the probability of zero failures in 3 months.

**Exercise 19.2** (Interarrival Times) 
Corporate bonds in a portfolio default with intensity λ = 0.05 per year (Section 19.1.3).
(a) What is the expected time until the next default?
(b) Calculate the probability that no default occurs within the next 2 years.
(c) Given that 1 year has passed without default, what is the probability of no default in the next year? (Hint: memoryless property)

**Exercise 19.3** (Compound Poisson - Mean and Variance) 
A trading desk experiences operational losses with frequency λ = 4 per year. Each loss has mean $\mathbb{E}[Y] = USD 50,000$ and $\mathbb{E}[Y^2] = USD 3.5 \times 10^9$.
(a) Calculate the expected annual loss.
(b) Calculate the variance of annual losses.
(c) What is the standard deviation as a multiple of the mean?

**Exercise 19.4** (Default Probability Calculation) 
Using the Merton model (Section 19.3.3), a firm has $V_0 = USD 150M$, debt $K = USD 100M$ due in 1 year, $\sigma_V = 20\\%$, and $r = 4\\%$.
(a) Calculate $d_1$ and $d_2$.
(b) What is the risk-neutral default probability (measure $\mathbb{Q}$)? State the measure you use.
(c) If the firm's expected return is $\mu = 10\\%$, calculate the physical default probability (measure $\mathbb{P}$). Briefly interpret the difference between (b) and (c).

**Exercise 19.5** (CDS Spread Approximation) 
A BBB-rated bond has constant default intensity λ = 0.025 and recovery rate R = 40\% (Section 19.4.3).
(a) Use the continuous-time approximation $s \approx \lambda(1-R)$ to estimate the 5-year CDS par spread. Report in basis points.
(b) What annual premium would a protection buyer pay on USD 20M notional? State units clearly.
(c) If recovery drops to 30\%, how does the CDS spread change? Briefly explain the linearity in $1-R$.

---

### Intermediate Problems (Questions 6-12)

**Exercise 19.6** (Poisson Simulation Algorithm) 
Write out the complete algorithm to simulate a compound Poisson process over time horizon T = 2 years with λ = 3 and jump sizes $Y_i \sim \text{Lognormal}(8, 1.2)$.
(a) Describe each step in detail.
(b) How would you modify the algorithm for time-varying intensity λ(t) = 2 + 0.5t? Refer to thinning (Section 19.1.5).
(c) Estimate the number of simulation runs needed to accurately compute 99\% VaR (order-of-magnitude; justify).
(d) Specify how you will set and log the random seed to ensure reproducibility. Include a brief pseudocode snippet.

**Exercise 19.7** (Operational Risk LDA) 
A bank models operational losses with:
- Frequency: λ = 2.5 losses/year
- Severity: Lognormal($\mu = 11$, $\sigma = 1.8$)

(a) Calculate the expected annual loss.
(b) Compute the variance and standard deviation of annual losses.
(c) Using a normal approximation, estimate the 99\% VaR. State assumptions.
(d) Explain why this approximation might be inadequate for 99.9\% VaR (tail heaviness; Section 19.2.5).
(e) Using Section 19.1.6 (Why Normal Models Fail), compute the normal-based 99.9\% VaR using the mean and standard deviation from (a)-(b), compare to a lognormal-aggregate approximation, and quantify the understatement factor.

**Exercise 19.8** (Severity Distribution Comparison) 
Consider two severity models for the same operational risk:
- Model A: Lognormal($\mu = 12$, $\sigma = 1.5$)
- Model B: Pareto($\alpha = 2.5$, $y_0 = USD 200K$)

(a) Calculate the mean loss for each model.
(b) Which model has heavier tails? Explain.
(c) Compute the 99.9\% quantile for each model. Show formulas used.
(d) For a high-quantile capital metric (e.g., 99.9\% VaR), which model would require more capital?
(e) Discuss model risk: how sensitive is capital to the tail index/σ? Propose a simple sensitivity test.

**Exercise 19.9** (Merton Model - Equity Valuation) 
A firm has:
- Assets: $V_0 = USD 200M$
- Debt: $K = USD 150M$ due in 2 years
- Asset volatility: $\sigma_V = 30\\%$
- Risk-free rate: $r = 3\\%$

(a) Calculate the market value of equity using the Merton formula.
(b) Calculate the market value of debt.
(c) What is the credit spread on the debt? Use $s = -\tfrac{1}{T} \ln\big(D_0/(K e^{-rT})\big)$ (Section 19.3.3).
(d) Verify that $V_0 = E_0 + D_0$.

**Exercise 19.10** (Distance to Default) 
For the firm in Exercise 19.9, with expected asset return $\mu = 8\\%$:
(a) Calculate the distance to default.
(b) Interpret this value - is the firm in distress?
(c) How would distance to default change if asset volatility increased to 40\%?
(d) At what volatility level would DD = 1 (distressed territory)?

**Exercise 19.11** (Credit Spread Sensitivity) 
A firm has $V_0 = USD 120M$, $K = USD 80M$, $T = 1$ year, $r = 3\\%$.
(a) Calculate the credit spread for $\sigma_V = 15\\%$.
(b) Calculate the credit spread for $\sigma_V = 25\\%$ and $\sigma_V = 35\\%$.
(c) Create a table showing how credit spread varies with volatility.
(d) Explain economically why higher volatility increases credit spreads.

**Exercise 19.12** (Merton Model Calibration) 
A publicly traded firm has:
- Market cap: $E_0 = USD 75M$
- Equity volatility: $\sigma_E = 45\\%$
- Total debt: $K = USD 120M$ due in 1 year
- Risk-free rate: $r = 3.5\\%$

(a) Set up the two-equation system to solve for $V_0$ and $\sigma_V$.
(b) Make an initial guess for $V_0$ and $\sigma_V$.
(c) Describe the iterative procedure to refine these estimates.
(d) What challenges might arise in this calibration?

---

### Advanced Applications (Questions 13-17)

**Exercise 19.13** (Black-Cox First-Passage Model) 
A firm has $V_0 = USD 100M$, $K = USD 80M$, barrier $B = USD 60M$, $T = 1$ year, $\sigma = 25\\%$, $r = 3\\%$.
(a) Calculate the Merton terminal default probability $\Phi(-d_2)$.
(b) Using the Black-Cox formula in Section 19.3.5, calculate the probability of hitting the barrier before maturity.
(c) Compare the two default probabilities. Which is higher and why?
(d) How would the Black-Cox probability change if $B = USD 70M$ instead?
(e) Interpret barrier selection in practice (covenants, liquidity spirals). When might $B$ be time-varying?

**Exercise 19.14** (Operational Risk Capital) 
A regional bank's retail division has operational risk profile:
- Frequency: λ = 1.8 losses/year
- Severity: Lognormal($\mu = 10.5$, $\sigma = 2.0$)

(a) Calculate the expected annual loss.
(b) Using Monte Carlo simulation logic, describe how to estimate 99.9\% VaR.
(c) If simulation yields VaR₀.₉₉₉ = USD 8.5M, compute an “unexpected loss” buffer proxy as VaR − expected loss (label it clearly as illustrative).
(d) Express the buffer as a multiple of expected loss. Briefly explain what drives this multiple up/down (tail heaviness, frequency, horizon) and why the policy mapping to “required capital” is not universal.

**Exercise 19.15** (CDS Pricing with Discrete Payments) 
Price a 3-year CDS with:
- Notional: USD 15M
- Default intensity: λ = 0.03 (constant)
- Recovery rate: R = 35\%
- Risk-free rate: r = 2.5\%
- Payment frequency: Quarterly

(a) Calculate the present value of the protection leg using the integral formula.
(b) Calculate the present value of the premium leg with discrete quarterly payments (ignore accrual-on-default; comment on impact).
(c) Determine the par CDS spread.
(d) Compare your answer to the simple approximation $s \approx \lambda(1-R)$.
(e) Approximate the impact of ignoring accrual-on-default by adding half-period accrual. Is the spread change material at quarterly frequency?

**Exercise 19.16** (CVA for Interest Rate Swap) 
A bank enters a 4-year receiver interest rate swap with notional USD 50M. The risk-free value is $+USD 1.2M$ (positive to the bank). The counterparty has:
- Default intensity: λ = 0.04
- Recovery rate: R = 40\%
- Expected Positive Exposure (EPE): $USD 900K$ (average over 4 years)

(a) Calculate CVA using the simple approximation (Section 19.4.4). State units.
(b) What is the risk-adjusted value of the swap? Show the formula used.
(c) If the bank's own default intensity is λ₁ = 0.015 with ENE = $USD 700K$, calculate DVA.
(d) What is the net bilateral adjustment?
(e) Compare CVA using the integral discount factor $\int_0^T e^{-rt} dt$ versus the small-$rT$ approximation $T$. Quantify the difference at $r=2.5\\%$, $T=4$.

**Exercise 19.17** (Time-Varying Intensity) 
A firm's default intensity varies with the business cycle:

$$\lambda(t) = 0.02 + 0.01\sin(2\pi t)$$

where $t$ is measured in years.

(a) Calculate the 1-year survival probability $S(1) = \exp\left(-\int_0^1 \lambda(t)dt\right)$.
(b) Calculate the 2-year survival probability.
(c) What is the cumulative default probability over 2 years?
(d) Explain economically what this intensity function represents.

---

### Comprehensive Problems (Questions 18-20)

**Exercise 19.18** (Integrated Operational Risk Analysis) [, , ]
A global bank's trading division faces multiple operational risk types:
- **Type 1** (Fraud): λ₁ = 0.3/year, Lognormal($\mu = 13$, $\sigma = 2$)
- **Type 2** (System failures): λ₂ = 2.5/year, Lognormal($\mu = 10$, $\sigma = 1.5$)
- **Type 3** (Errors): λ₃ = 5/year, Lognormal($\mu = 8$, $\sigma = 1$)

Assuming independence:
(a) Calculate the total expected annual loss across all types.
(b) Calculate the variance of total annual losses.
(c) Which risk type contributes most to expected loss? To variance?
(d) Design a Monte Carlo simulation to estimate portfolio 99.9\% VaR. Specify number of paths and convergence checks.
(e) Discuss whether the independence assumption is realistic and how violations would affect tail-quantile estimates (VaR/ES) and any buffer/capital policy based on them.
(f) Propose a simple correlation or common-shock extension (e.g., Poisson mixture) and explain qualitatively how it changes VaR.

**Exercise 19.19** (Structural Model Trade Analysis) [-003]
Consider two firms in the same industry:
- **Firm A**: $V_0 = USD 500M$, $K = USD 300M$, $\sigma_V = 20\\%$
- **Firm B**: $V_0 = USD 500M$, $K = USD 450M$, $\sigma_V = 15\\%$

Both have debt maturing in 3 years, $r = 4\\%$.

(a) Calculate distance to default for both firms.
(b) Calculate risk-neutral default probability for both firms.
(c) Calculate credit spreads for both firms.
(d) Which firm is riskier? Explain using multiple metrics.
(e) If you could only invest in one firm's debt, which would you choose and why?
(f) How would your answer change if Firm B's volatility increased to 25\%?

**Exercise 19.20** (Model Comparison and Selection)
A portfolio manager needs to model credit risk for a diverse portfolio:
- **Asset 1**: Apple Inc. 5-year bond (AAA-rated, liquid equity)
- **Asset 2**: High-yield corporate bond rated B (distressed firm)
- **Asset 3**: Argentine sovereign bond (emerging market)
- **Asset 4**: CDS contract on a BBB-rated financial institution

For each asset:
(a) Should you use a structural model, intensity model, or hybrid approach? Justify your choice.
(b) What are the key inputs/calibration data needed for your chosen model?
(c) What are the main limitations of your chosen approach for that specific asset?
(d) If you observe that the market CDS spread for Asset 1 is 50 bps but your Merton model predicts 20 bps, what might explain the discrepancy? Discuss measure differences ($\mathbb{P} vs \mathbb{Q}$), liquidity, and model limitations (Section 19.3.6).
(e) Design a comprehensive framework that uses both structural and intensity models appropriately across this portfolio.

---

## Solutions

- [Chapter 19 Solutions](../solutions/ch19_solutions_a.md)
