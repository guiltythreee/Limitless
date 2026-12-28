# Chapter 21: Stochastic Volatility Models

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 20](ch20_jump_diffusion_equity_derivatives.md) | [Ch 22 →](ch22_volatility_surface_engineering.md) | [💡 Solutions](../solutions/ch21_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐☆ (stochastic volatility is subtle and requires careful intuition)
- Mathematical: ⭐⭐⭐⭐☆ (2D SDEs, Feller condition, characteristic functions)
- Implementation: ⭐⭐⭐⭐☆ (Heston simulation is numerically delicate)
- Production: ⭐⭐⭐⭐⭐ (Feller condition violations, variance explosions, calibration instability)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Modern volatility modeling and smile dynamics
- **Quant Trader**: Essential - Understanding vol smile dynamics and vega hedging
- **Quant Developer**: Essential - Implementing Heston pricers with numerical stability
- **Model Risk**: Essential - Validating stochastic vol models and Feller conditions

**Prerequisites**: 
- Ch 11: Black-Scholes (baseline model with constant volatility)
- Ch 14: Change of Measure (for risk-neutral pricing of volatility)
- Ch 10: SDEs (2D stochastic systems)

**After this chapter, you can claim on your CV**:
- "Implemented Heston stochastic volatility model with COS/FFT methods for fast option pricing"
- "Calibrated Heston model to equity volatility surfaces with Feller condition enforcement and stability checks"

**Why this matters**:
- **Risk Management**: Volatility risk is a major component of portfolio risk
- **Option Pricing**: Accurate pricing requires modeling volatility dynamics
- **Hedging**: Dynamic hedging strategies depend on volatility evolution
- **Model Selection**: Different markets require different volatility models

🔗 **Connection**: The Feynman-Kac framework from [Chapter 16](ch16_feynman_kac_computational_pricing.md) provides the theoretical foundation for understanding how stochastic volatility affects option pricing through the risk-neutral expectation. Stochastic volatility models complement the jump-diffusion models from [Chapter 20](ch20_jump_diffusion_equity_derivatives.md): jumps capture sudden price moves, while stochastic volatility captures the continuous evolution of market uncertainty.

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [21.1 Heston Model and Characteristic Functions](#section-21-1-heston-model-and-characteristic-functions)
  - [Why Stochastic Volatility?](#why-stochastic-volatility)
  - [Heston Model Specification](#heston-model-specification)
  - [Characteristic Function and FFT Pricing](#characteristic-function-and-fft-pricing)
  - [Calibration and Simulation](#calibration-and-simulation)
  - [**Method 1: Euler-Maruyama (Simple but Biased)**](#method-1-euler-maruyama-simple-but-biased)
  - [**Method 2: Milstein Discretization (Second-Order Accuracy)**](#method-2-milstein-discretization-second-order-accuracy)
  - [**Method 3: Exact Transition Law (Broadie-Kaya, Unbiased)**](#method-3-exact-transition-law-broadie-kaya-unbiased)
  - [**Method 4: QE Scheme (Andersen, Practical Compromise)**](#method-4-qe-scheme-andersen-practical-compromise)
  - [**Performance Comparison**](#performance-comparison)
  - [**Practical Recommendations**](#practical-recommendations)
- [21.2 Local Volatility (Dupire)](#section-21-2-local-volatility-dupire)
  - [History and Motivation](#history-and-motivation)
  - [Dupire Formula Derivation](#dupire-formula-derivation)
  - [Local Vol as Conditional Expectation](#local-vol-as-conditional-expectation)
  - [Surface Construction and Practical Issues](#surface-construction-and-practical-issues)
- [21.3 SABR Model](#section-21-3-sabr-model)
  - [SABR Specification and Motivation](#sabr-specification-and-motivation)
  - [Closed-Form Implied Volatility Formula](#closed-form-implied-volatility-formula)
  - [Calibration and Applications](#calibration-and-applications)
- [21.4 Volatility Surface Dynamics](#section-21-4-volatility-surface-dynamics)
  - [Sticky vs Floating Smiles](#sticky-vs-floating-smiles)
  - [**Empirical Study: SPX Options During 5% Spot Move**](#empirical-study-spx-options-during-5-spot-move)
  - [**P&L Impact Example**](#pl-impact-example)
  - [Arbitrage-Free Constraints](#arbitrage-free-constraints)
  - [**1. Static Arbitrage Checks** (Run Daily)](#1-static-arbitrage-checks-run-daily)
  - [**2. Local Volatility Surface Checks** (After Construction)](#2-local-volatility-surface-checks-after-construction)
  - [**3. Model-Specific Checks** (Before Production Use)](#3-model-specific-checks-before-production-use)
  - [**4. Cross-Method Validation** (Weekly)](#4-cross-method-validation-weekly)
  - [**5. Daily Production Checks**](#5-daily-production-checks)
  - [**Implementation Tools**](#implementation-tools)
  - [Empirical Patterns Across Asset Classes](#empirical-patterns-across-asset-classes)
  - [VIX and Volatility Term Structure](#vix-and-volatility-term-structure)
- [Summary](#summary)
  - [Conceptual Exercises (Building Foundations)](#conceptual-exercises-building-foundations)
  - [Computational Exercises (Hands-On Calculations)](#computational-exercises-hands-on-calculations)
  - [Applied Exercises (Real-World Applications)](#applied-exercises-real-world-applications)
  - [Advanced Exercises (Integration & Synthesis)](#advanced-exercises-integration-synthesis)
- [Quick Reference Card](#quick-reference-card-chapter-21-stochastic-volatility-models)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

- **Heston in one line**: $dS=(r-q)S dt+\sqrt{v} S dW_1$ and $dv=\kappa(\theta-v) dt+\xi\sqrt{v} dW_2$, with $\rho=\mathrm{Corr}(dW_1, dW_2)$.
- **Smile mechanics**: $\rho \lt 0$ couples spot drops with vol spikes (leverage effect) → downside tails → put skew.
- **Feller condition**: $2\kappa\theta \ge \xi^2$ is a key *simulation* and *stability* diagnostic (violations require careful schemes/guardrails).
- **Pricing stack**: characteristic function → FFT/COS for fast Europeans; MC (QE/Broadie–Kaya) for path-dependent; 2D PDE when you need a deterministic surface.
- **Calibration reality**: you fit a 5‑parameter model to a high-dimensional surface; regularize, constrain, and validate stability (especially around Feller and correlation bounds).
- **Local vol vs stochastic vol**: local vol fits today’s surface exactly but has poor dynamics; stochastic vol has realistic dynamics but only matches the surface after calibration (and never perfectly).

---

**Concept Map: Heston Stochastic Volatility Model Structure**

This map shows the components of the Heston model and how they interact to produce realistic option pricing with volatility smile.

```
                     HESTON MODEL STRUCTURE
                              |
              ┌───────────────┴───────────────┐
              |                               |
        STOCK PRICE S(t)              VARIANCE v(t)
              |                               |
              ↓                               ↓
    dS = (r-q)S dt + √v·S dW₁      dv = κ(θ-v)dt + ξ√v dW₂
              |                               |
         [GBM with                    [CIR process:
      time-varying vol]              mean-reverting]
              |                               |
              └───────────────┬───────────────┘
                              |
                    Correlation: ρ = Corr(dW₁, dW₂)
                              |
                              ↓
              ═══════════════════════════════════
                    KEY MODEL PARAMETERS
              ═══════════════════════════════════
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
      ↓                       ↓                       ↓
  κ: Mean reversion      θ: Long-run            ξ: Vol-of-vol
   speed of vol          variance level      (volatility of v)
      |                       |                       |
   (How fast v                |                   (How noisy
   returns to θ)              ↓                   v process is)
      |              v₀: Initial variance              |
      |              (calibrated to ATM)               |
      └───────────────────────┼───────────────────────┘
                              |
                              ↓
              ═══════════════════════════════════
                 FELLER CONDITION: 2κθ ≥ ξ²
              ═══════════════════════════════════
                              |
              ┌───────────────┴───────────────┐
              |                               |
         SATISFIED?                      VIOLATED?
              |                               |
              ↓                               ↓
     v(t) stays strictly > 0        v(t) may reach 0
       (safe for simulation)         (numerical issues)
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
              ═══════════════════════════════════
                    PRICING METHODS
              ═══════════════════════════════════
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
      ↓                       ↓                       ↓
  CHARACTERISTIC          MONTE CARLO            PDE SOLVERS
   FUNCTION (CF)          SIMULATION            (2D Fokker-Planck)
      |                       |                       |
  φ(u) = 𝔼[e^(iuX)]      QE/Milstein/              ∂V/∂t + ℒV = 0
      |                  Broadie-Kaya                |
      ↓                       ↓                       ↓
  FFT Pricing            Path generation        Finite difference
  (Carr-Madan,           for exotics            (implicit schemes)
   COS method)                |                       |
      |                       |                       |
  [FAST for vanillas]    [FLEXIBLE]            [ACCURATE for
   (FFT/COS)]             any payoff]           American options]
      |                       |                       |
      └───────────────────────┼───────────────────────┘
                              |
                              ↓
              ═══════════════════════════════════
                    OUTPUT: OPTION PRICES
                   + VOLATILITY SMILE/SKEW
              ═══════════════════════════════════
```

**Key Insights from the Map**:

1. **Two-Factor Model**: Stock S and variance v evolve jointly as correlated processes
   - Unlike Black-Scholes (1 factor), Heston needs 2 Brownian motions
   - Correlation ρ < 0 for equities (leverage effect: stock down → vol up)

2. **CIR Variance Process**: v(t) follows Cox-Ingersoll-Ross dynamics
   - Mean-reverting: κ pulls v toward long-run level θ
   - Square root diffusion: √v keeps variance positive (if Feller satisfied)
   - Vol-of-vol ξ: controls how much v fluctuates

3. **Feller Condition (Critical for Production)**:
   - If 2κθ ≥ ξ²: Variance stays strictly positive (0 is not attainable)
   - If violated: variance can reach 0 (not absorbing in the continuous-time model when θ>0), and discretization needs care

4. **Three Pricing Approaches**:
   - **FFT/COS**: Fast for vanillas once the characteristic function is implemented
   - **Monte Carlo**: Flexible for path-dependent payoffs, but needs a CIR-aware variance scheme
   - **PDE**: 2D solver, accurate but slower; good for Americans

5. **Why Heston Produces Smile**:
   - Stochastic vol → distribution of terminal S is non-lognormal (fat tails)
   - Correlation ρ < 0 → downside moves amplified (skew)
   - Result: OTM puts more expensive than Black-Scholes predicts

6. **Calibration Hierarchy** (from Ch 23):
   ```
   ATM options → v₀, θ (variance level)
   Short-dated skew → ρ (correlation)
   Term structure → κ (mean reversion speed)
   Vol convexity → ξ (vol-of-vol)
   ```

**Production Gotchas**:
- ⚠️ Always monitor the Feller ratio `2κθ/ξ²`; if it is small, avoid naive Euler updates for `v`
- ⚠️ Correlation ρ ∈ [-1, 1]: constraint must be enforced in calibration
- ⚠️ v₀ vs θ: Initial variance v₀ often ≠ θ (markets not at long-run equilibrium)
- ⚠️ FFT branch cut: Use Gatheral's "little Heston trap" to avoid log discontinuity

---


<a id="section-21-1-heston-model-and-characteristic-functions"></a>

## 21.1 Heston Model and Characteristic Functions

<a id="section-21-1-limitations-gbm"></a>

### Why Stochastic Volatility?

Before diving into the mathematics, let's understand why we need stochastic volatility models. The Black-Scholes model assumes constant volatility, but empirical evidence shows this is far from reality.

**The Volatility Smile Puzzle**: When we invert Black-Scholes to find the implied volatility that makes the model price match market prices, we discover that implied volatility varies systematically with strike and maturity. This creates the famous "volatility smile" - a U-shaped pattern where out-of-the-money options have higher implied volatilities than at-the-money options.

**Volatility Clustering**: In financial markets, we observe that high volatility periods tend to be followed by high volatility periods, and low volatility periods tend to be followed by low volatility periods. This phenomenon, known as volatility clustering, is a fundamental feature of financial time series that constant volatility models cannot capture.

**Economic Intuition**: Why does volatility cluster? Economic theory suggests several reasons:
- **Leverage Effect**: When stock prices fall, leverage increases, making the firm riskier and increasing volatility
- **Volatility Feedback**: High volatility increases uncertainty, leading to more trading and further volatility
- **Regime Changes**: Markets transition between high and low volatility regimes based on economic conditions
- **Market Microstructure**: Trading patterns and information flow create persistent volatility patterns

<a id="section-21-1-mean-reversion-models"></a>

**The Mean Reversion Argument**: Unlike stock prices, which can drift indefinitely, volatility exhibits mean reversion - it tends to return to a long-term average level. This suggests that volatility follows a mean-reverting stochastic process rather than a random walk.

<a id="section-21-1-incompleteness"></a>

**Contrast with Jump Models**: In [Chapter 20](ch20_jump_diffusion_equity_derivatives.md), we saw how jump-diffusion models capture sudden price movements. Stochastic volatility models complement this by capturing the continuous evolution of volatility. While jumps are discrete events, volatility evolves continuously, creating a different type of market incompleteness.

🔗 **Connection**: This builds on the jump-diffusion framework from [Chapter 20](ch20_jump_diffusion_equity_derivatives.md), showing how stochastic volatility provides an alternative approach to modeling market incompleteness.

⚠️ **Mistake**: Don't assume that adding stochastic volatility to Black-Scholes solves all pricing problems - you still need to account for the market price of volatility risk and ensure your model is arbitrage-free.

---

> **💡 Interview Spotlight — Explain why Black-Scholes is inadequate and motivate stochastic volatility models**
>
> **🎯 60-Second Answer**: Black–Scholes assumes **constant σ**, but liquid option markets exhibit an implied-vol **surface** (dependence on strike and maturity) and volatility behaves like a **state variable** (it clusters and co-moves with spot). A stochastic-vol model makes variance a factor, e.g. Heston: $dv=\kappa(\theta-v) dt+\xi\sqrt v dW^v$ with $dW^S dW^v=\rho dt$. This adds (i) **mean reversion** in variance, (ii) **spot–vol coupling** via $\rho$ (skew), and (iii) **incompleteness** (variance risk is not directly tradeable), which is why risk premia differ under $\mathbb{P}$ vs $\mathbb{Q}$.
>
> **📝 Whiteboard (4 steps)**:
> 1. Market quotes → implied vol is not flat in $K$ (smile/skew).
> 2. Introduce a variance factor $v_t$ with mean reversion.
> 3. Add correlation $\rho$: when spot moves, variance tends to co-move → skew and smile dynamics.
> 4. Price vanillas efficiently via characteristic function + FFT/COS, and validate against the Black–Scholes limit $\xi \to 0$.
>
> **✓ Sanity Checks**: (i) $\xi \to 0$ → Black–Scholes with $\sigma=\sqrt{\theta}$; (ii) $v_t \ge 0$ under your discretization (and whether Feller holds); (iii) calibrated implied vols reproduce the input slice within bid/ask where possible.
>
> **⚠️ Production Gotcha**: Pricing/skew risk off a single “ATM vol” can materially mis-measure vanna/volga and downside risk. Mitigate by calibrating to a **surface**, stress-testing **joint spot+vol** moves, and monitoring exposures that are invisible in flat-vol models.

---

<a id="section-21-2-heston-model"></a>
<a id="section-21-2-heston-sdes"></a>
<a id="section-21-2-heston-variance-process"></a>
<a id="section-21-2-cir-vol-process"></a>
<a id="section-21-2-mean-reversion-variance"></a>
<a id="section-21-2-state-dependent-diffusion"></a>
<a id="section-21-2-leverage-effect"></a>

### Heston Model Specification

The Heston model, introduced by Steven Heston in 1993, is the most popular stochastic volatility model due to its analytical tractability and realistic dynamics. Let's examine its specification.

<a id="section-21-5-risk-neutral-heston"></a>

**Definition (Heston SDEs)**: The Heston model specifies the joint evolution of the stock price and its instantaneous variance under the risk-neutral measure Q:

```
dS(t) = (r - q)S(t)dt + √v(t)S(t)dW₁(t)  (21.1)
dv(t) = κ(θ - v(t))dt + ξ√v(t)dW₂(t)  (21.2)
```

where:
- `S(t)` is the stock price at time t
- `v(t)` is the instantaneous variance at time t  
- `r` is the risk-free rate (assumed constant)
- `q` is the continuous dividend yield (if applicable)
- `κ > 0` is the mean reversion speed
- `θ > 0` is the long-term variance level
- `ξ > 0` is the volatility of volatility (vol-of-vol)
- `W₁(t)` and `W₂(t)` are correlated Brownian motions with `dW₁(t)dW₂(t) = ρdt`

**Mathematical Interpretation**: Equation (21.1) shows that the stock price follows a geometric Brownian motion with stochastic volatility, while equation (21.2) shows that the variance follows a square-root process (CIR process) that mean-reverts to θ at speed κ.

<a id="section-21-5-girsanov-multivariate"></a>

#### Risk-Neutral Dynamics and Volatility Risk Premium (Multivariate Girsanov)

The Heston SDEs above are written under the **risk-neutral measure** $\mathbb{Q}$ because we price options by discounted expectations (Ch 15–16). In practice:

- Under the real-world measure $\mathbb{P}$, the stock drift is $\mu$, not $r-q$.
- In stochastic volatility models, the **variance factor** is not directly tradeable, so changing measure involves a **vector** market price of risk (one for each Brownian driver). This is the multivariate version of Girsanov’s theorem.
- The practical consequence: **risk-neutral parameters differ from historical parameters**. In many Heston parameterizations, the variance drift under $\mathbb{Q}$ can be written with Q-parameters $(\kappa^{\mathbb{Q}},\theta^{\mathbb{Q}})$ that already incorporate the volatility risk premium.

**Production convention**: for option pricing/calibration you typically treat $(\kappa,\theta,\xi,\rho,v_0)$ as **risk-neutral** parameters to be calibrated to the implied vol surface, rather than estimated from historical time series.

<a id="section-21-5-heston-pde"></a>
<a id="section-21-5-heston-pricing"></a>

#### Heston Pricing PDE (Generator Form)

Let $V(t,S,v)$ be the time-$t$ value of a derivative with terminal payoff $g(S_T)$. Under $\mathbb{Q}$, $V$ solves the backward pricing PDE:

$$
V_t + (r-q) S V_S + \kappa(\theta - v) V_v + \tfrac{1}{2} v S^2 V_{SS} + \rho \xi v S V_{Sv} + \tfrac{1}{2} \xi^2 v V_{vv} - r V = 0, \qquad V(T, S, v) = g(S).
$$

This is exactly the Feynman–Kac bridge (Ch 16): the generator of the 2D diffusion produces a 2D PDE (with a mixed derivative term when $\rho\ne0$).

<a id="section-21-3-feller-condition"></a>
<a id="section-21-3-feller-condition-heston"></a>

**The Square Root Process**: The variance process `v(t)` follows a square root process, also known as the Cox-Ingersoll-Ross (CIR) process. This choice is crucial because:

1. **Positivity**: The square root process ensures that variance remains positive (with probability 1) if `2κθ ≥ ξ²` (Feller condition)
2. **Mean Reversion**: The drift term `κ(θ - v(t))` pulls the variance toward its long-term level θ
3. **Analytical Tractability**: The square root process has a known transition density and characteristic function

💡 **Key Intuition**: The square root process is like a "volatility spring" - when volatility gets too high, the mean reversion pulls it back down; when it gets too low, the random shocks can push it back up. This creates the volatility clustering we observe in real markets.

**Parameter Interpretation**:
- **κ (Mean Reversion Speed)**: Controls how quickly volatility returns to its long-term level. Higher κ means faster mean reversion
- **θ (Long-term Variance)**: The level that volatility tends toward over long horizons
- **ξ (Vol-of-Vol)**: Controls the randomness of volatility. Higher ξ means more volatile volatility
- **ρ (Correlation)**: The correlation between stock returns and volatility changes. Typically negative for equities (leverage effect)

**Why Heston is Popular**: The Heston model strikes an excellent balance between:
- **Realistic Dynamics**: Captures volatility clustering and mean reversion
- **Analytical Solutions**: Characteristic function available in closed form
- **Calibration**: Can be fitted to market data relatively easily
- **Simulation**: Both discretization and exact methods available

🎯 **Application**: Use Heston for equity options where you need realistic volatility dynamics and analytical tractability. It's particularly good for longer-dated options where mean reversion matters.

---

> **💡 Interview Spotlight — State the Heston model and explain the Feller condition for positive variance**
>
> **🎯 60-Second Answer**: **Heston model** (1993): $dS=(r-q)S dt+\sqrt v S dW^S$, $dv=\kappa(\theta-v) dt+\xi\sqrt v dW^v$ with $dW^S dW^v=\rho dt$. **Feller condition**: $2\kappa\theta \ge \xi^2$ implies the CIR variance stays **strictly positive** (0 is not attainable). If it is violated, the variance can **reach 0**, but in continuous time (when $\theta \gt 0$) the boundary is **not absorbing**: diffusion vanishes at 0 while the drift pushes it back up. The practical issue is numerical: naive discretizations can produce negative $v$ or create artificial “stickiness” at 0 unless you use a CIR-aware scheme.
>
> **📝 Whiteboard (4 steps)**:
> 1. Start from $dv=\kappa(\theta-v) dt+\xi\sqrt v dW$ (CIR).
> 2. As $v \to 0^+$: drift $\to \kappa\theta$ (upward), diffusion $\to 0$.
> 3. Feller condition $2\kappa\theta \ge \xi^2$ ⇒ 0 is unattainable; if violated ⇒ 0 can be hit.
> 4. Implementation consequence: pick a variance scheme consistent with non-negativity (QE/exact/reflecting), and treat “Feller violation” as a calibration diagnostic.
>
> **✓ Sanity Checks**: Check the ratio $2\kappa\theta/\xi^2$. In simulation, verify $v_t \ge 0$ pathwise and that basic moments behave sensibly (e.g., $\mathbb{E}[v_t]=\theta+(v_0-\theta)e^{-\kappa t}$). As a functional test, $\xi \to 0$ should recover Black–Scholes with $\sigma=\sqrt{\theta}$.
>
> **⚠️ Production Gotcha**: Euler–Maruyama plus ad-hoc fixes like $\sqrt{|v|}$ can introduce bias and unstable Greeks when parameters are near the boundary. Prefer CIR-aware schemes (QE / exact-transition methods / well-documented reflection or truncation variants) and run a time-step convergence study.

---

<a id="section-21-5-characteristic-function"></a>

### Characteristic Function and FFT Pricing

The key to pricing options in the Heston model lies in its characteristic function, which enables efficient pricing using Fourier transform methods.

**Heston Characteristic Function**: The characteristic function of the log-return `X(t,T) = log(S(T)/S(t))` in the Heston model is

```
φ(u) = E^Q[exp(iuX(t,T))] = exp{ C(u,τ) + D(u,τ) v(t) }  (21.3)
```

with `τ = T - t` and

```
d(u) = √{ (κ - ρξiu)² + ξ²(u² + iu) }                        (21.4)
g(u) = (κ - ρξiu - d(u)) / (κ - ρξiu + d(u))                  (21.5)

C(u,τ) = iu(r - q)τ + (κθ/ξ²) [ (κ - ρξiu - d)τ - 2 ln( (1 - g e^{-dτ})/(1 - g) ) ]   (21.6)
D(u,τ) = ((κ - ρξiu - d)/ξ²) · (1 - e^{-dτ}) / (1 - g e^{-dτ})                         (21.7)
```

**Mathematical Interpretation**: The characteristic function has an affine structure where `C(u,τ)` and `D(u,τ)` are deterministic functions. Note the explicit drift term `iu(r - q)τ` under the risk‑neutral measure with dividend yield `q`.

**Derivation Intuition**: We seek `φ(u) = exp{A(τ,u) + B(τ,u) v(t)}` where `A, B` satisfy Riccati equations; the closed-form expressions above follow from that system.

**FFT Pricing Framework**: Once we have the characteristic function, we can use the FFT framework from [Chapter 18](ch18_greeks_transform_methods_calibration.md) to price options efficiently. The Carr-Madan method provides:

**Implementation Parameters** (example starting points; verify by convergence):
- **Grid size**: choose N as a power of two (e.g., N = 2^12)
- **Damping parameter**: choose α so the damped payoff/integrand is integrable (model- and payoff-dependent; tune by stability tests)
- **Integration step**: choose du based on strike-range vs resolution tradeoffs (e.g., du = 0.025)
- **Strike spacing**: dk = 2π/(N·du) (implied by the FFT grid)

🔗 **Connection**: This builds on the FFT pricing methods from [Chapter 18](ch18_greeks_transform_methods_calibration.md), but focuses on the Heston-specific characteristic function computation and complex logarithm handling.

```
C(K,T) = e^{-αk}/π ∫₀^∞ Re{ e^{-iuk} ψ(u) } du  (21.8)
```

where `k = log(K/S(0))` and `ψ(u) = e^{-rT} φ(u - (α + 1)i) / (α² + α - u² + i(2α + 1)u)`.

**FFT Pricing Steps**: The FFT implementation for Heston pricing involves:
1. **Grid Setup**: Choose FFT parameters (e.g., N = 2^12, α = 1.5, du = 0.025)
2. **Characteristic Function**: Evaluate φ(u) on the FFT grid
3. **Damping**: Apply Carr-Madan damping to ensure integrability
4. **Inverse Transform**: Use FFT to compute option prices across strikes

🔗 **Connection**: The FFT implementation leverages the characteristic function approach from [Chapter 18](ch18_greeks_transform_methods_calibration.md), but here we focus on the Heston-specific aspects of computing φ(u) and handling the complex logarithm continuity issues.

**Implementation Considerations**:

1. **Complex Logarithm Branch Tracking**
   - The characteristic function involves `ln(1 - g e^{-dτ})` where `g` can be complex
   - **Problem**: Complex logarithm has multiple branches (differing by 2πi)
   - **Solution**: Track branch cuts carefully; use a continuous log implementation along the integration path
   - **Code hint**: Most libraries provide `clog` but may need manual branch tracking
   - **Test**: Verify continuity by checking φ(u) as u varies smoothly

2. **Numerical Stability for Extreme Parameters**
   - **Issue**: Large κ or small ξ can cause `d` to be large → `e^{-dτ}` underflows
   - **Solution**: Use `d`/`g` form and evaluate `ln(1 - g e^{-dτ})` directly to avoid cancellation
   - **Alternative**: Use rational approximations for small τ
   - **Guardrails**: define “extreme parameter” alerts based on your calibration universe, and validate with convergence/stability tests rather than hard-coded numeric ranges

3. **Greeks Computation via Characteristic Function**
   - **Delta**: ∂C/∂S (the FFT pricer's S-dependence is in the discount/forward and the log-strike grid)
   - **Heston "Vega"**: ∂C/∂v₀ — sensitivity to the *initial variance state*; this is the natural analog of Black–Scholes vega
   - **Volga / vol-of-vol sensitivity**: ∂C/∂ξ — distinct from vega; measures sensitivity to the volatility-of-volatility parameter
   - **Other Heston Greeks**: ∂C/∂κ, ∂C/∂θ, ∂C/∂ρ (calibration sensitivities)
   - **Method**: Differentiate φ(u) analytically with respect to the parameter, then run the same FFT/COS quadrature
   - **Advantage**: Avoids finite-difference bumping errors and re-calibration noise
   - **Reference**: See [Chapter 18](ch18_greeks_transform_methods_calibration.md) for pathwise derivatives

4. **Common Implementation Bugs**
   - ❌ Using wrong measure (P vs Q) for pricing vs estimation
   - ❌ Confusing variance `v` with volatility `√v` in SDE simulation
   - ❌ Not enforcing (or at least monitoring) the Feller condition `2κθ ≥ ξ²`

🔗 **Connection**: This extends the Greeks framework from [Chapter 12](ch12_option_greeks_hedging_strategies.md) to the stochastic volatility context, where vega becomes sensitivity to vol-of-vol and additional Greeks emerge.

⚠️ **Mistake**: Don't ignore the complex logarithm branch tracking - this is crucial for numerical stability and can cause pricing errors if handled incorrectly.

**Connection to Black-Scholes**: In the limit as `ξ → 0`, the Heston model reduces to Black-Scholes with constant volatility `√θ`. This provides a sanity check for our implementation.

🔗 **Connection**: This connects to the Black-Scholes foundation from [Chapter 11](ch11_black_scholes_model_via_replication.md), showing how stochastic volatility generalizes the constant volatility assumption.

📊 **Visual**: The characteristic function φ(u) lives in the complex plane and exhibits interesting behavior near the origin and at high frequencies, reflecting the model's mean-reverting dynamics.

**Figure 21.1: Heston Characteristic Function**
*[Placeholder for complex plane plot showing φ(u) for different parameter values, highlighting the affine structure and mean-reversion effects]*

---

> **💡 Interview Spotlight — Explain how the Heston characteristic function enables FFT pricing**
>
> **🎯 60-Second Answer**: Heston has a closed-form **characteristic function** $\phi(u)=\mathbb{E}[e^{iuX}]$ for $X=\ln(S_T/S_0)$, with affine form $\phi(u)=\exp(C(u,\tau)+D(u,\tau)v_0)$. Many vanilla payoffs can be priced by an **inverse Fourier transform** of $\phi$ (Carr–Madan/COS-style formulas). Discretizing that integral on a grid and using an FFT gives prices across many strikes in $O(N \log N)$ time. The tradeoff is numerical: you must control truncation/discretization error and handle complex-log branch issues in $\phi(u)$.
>
> **📝 Whiteboard (4 steps)**:
> 1. Compute $\phi(u)$ on a grid $u_j = j \Delta u$.
> 2. Apply damping (Carr–Madan) or a cosine expansion (COS) to make the transform integrable and stable.
> 3. Use FFT to evaluate the inverse transform efficiently across many log-strikes.
> 4. Validate convergence by tightening grid/truncation parameters until prices stabilize.
>
> **✓ Sanity Checks**: (i) $\xi \to 0$ recovers Black–Scholes; (ii) enforce basic bounds (prices $\ge 0$, call monotonicity/convexity); (iii) grid convergence: increase $N$ / shrink $\Delta u$ / expand truncation until outputs stabilize.
>
> **⚠️ Production Gotcha**: **Complex-log branch cuts can silently break FFT pricing**. A Heston FFT implementation can produce garbage wing prices (including negative options) if you evaluate the complex logarithm in the characteristic function naively and the phase “jumps” between grid points. **Fix**: use a branch‑continuous formulation (e.g., “little Heston trap” / continuous-log tracking), add continuity diagnostics for $\phi(u)$ across the FFT grid, and cross-check against a Monte Carlo pricer (QE/Broadie–Kaya) on a small benchmark set. Always enforce basic arbitrage bounds: prices $\ge 0$ and call spreads nonnegative.

---

<a id="section-21-4-heston-calibration"></a>

### Calibration and Simulation

<a id="section-21-4-calibration-feller-violations"></a>

Calibrating the Heston model to market data is both an art and a science, requiring careful attention to numerical optimization and market microstructure.

**Calibration Objective**: Calibration involves solving the optimization problem (writing the parameter vector as `Θ = (v₀, κ, θ, ξ, ρ)` to avoid clashing with the long-run variance `θ`):

```
min_Θ Σ_{K,T} w_{K,T}[σ_model(K,T;Θ) - σ_market(K,T)]²  (21.9)
```

subject to constraints:
- `κ > 0` (mean reversion speed positive)
- `θ > 0` (long-term variance positive)  
- `ξ > 0` (vol-of-vol positive)
- `|ρ| < 1` (correlation bounded)
- `2κθ ≥ ξ²` (Feller condition for positivity)
Practical calibration guidance (high level):
- The inverse problem is ill-posed: multiple parameter sets can produce similar smiles on a finite, noisy quote grid.
- Prefer stability across **neighboring maturities/dates** over a single-slice “perfect fit”.
- Validate both in IV-space and price-space, and compare residuals to bid/ask where possible.

**Worked Example: Heston Calibration Workflow (Toy)**

1. Collect a small grid of liquid quotes across a few maturities and strikes; compute forwards and work in log-forward moneyness.
2. Choose an objective (e.g., vega-weighted IV least squares) and parameter bounds.
3. Initialize $(v_0, \kappa, \theta, \xi, \rho)$ from simple heuristics (ATM level → $\theta$, skew sign → $\rho$, curvature → $\xi$) or from a parametric pre-fit (SVI).
4. Optimize and record: convergence diagnostics, parameter stability, and whether constraints (e.g., Feller) are violated.
5. Validate out-of-sample on held-out maturities/strikes and check that parameters move smoothly across tenor.

**SVI Parameterization**: A common pre-fit is Gatheral's SVI (Stochastic Volatility Inspired) to obtain robust initial guesses. **SVI parameterizes the Black–Scholes implied *variance* (not volatility)** for each expiry slice:

```
σ_BS²(k) = a + b(ρ_SVI (k - m) + √((k - m)² + σ_SVI²))  (21.10)
```

where `k = log(K/F)` is the log-moneyness. Working in variance keeps the parameterization linear in `a, b` and makes calendar-arbitrage constraints tractable. Multiplying by the time to expiry `T` gives the total implied variance `w(k, T) = σ_BS²(k)·T`. The `ρ_SVI` and `σ_SVI` here are SVI shape parameters, distinct from the Heston correlation and the Heston vol-of-vol introduced earlier.

**SVI Interpretation**: The five SVI parameters control the smile shape:
- `a` — overall variance level
- `b` — wing slopes
- `ρ_SVI` — left/right skew (negative ⇒ steeper left wing)
- `m` — horizontal location of the smile minimum
- `σ_SVI` — smoothness of the ATM region (smaller ⇒ sharper kink)

🎯 **Application**: Use SVI as a pre-fit step to get reasonable initial guesses, then refine with full Heston calibration for better accuracy.

**Calibration Challenges**:
- **Overfitting**: Too many parameters can lead to overfitting to noise
- **Stability**: Parameters can be unstable across different market conditions
- **Constraints**: The Heston Feller condition `2κθ ≥ ξ²` must be satisfied (this `ξ` is Heston vol‑of‑vol, not the SVI `σ` parameter above)
- **Initial Guesses**: Poor initial guesses can lead to local minima

⚠️ **Mistake**: Don't assume perfect calibration is possible - models are approximations of reality, and some residual error is expected and normal.

**Simulation Methods**: Simulation of the Heston process can be done using multiple approaches, each with trade-offs:

### **Method 1: Euler-Maruyama (Simple but Biased)**
```
v_{n+1} = v_n + κ(θ - v_n)Δt + ξ√(v_n⁺)√Δt Z_{n+1}
S_{n+1} = S_n exp((r - q - v_n⁺/2)Δt + √(v_n⁺)√Δt W_{n+1})
```
where v_n⁺ = max(v_n, 0) (truncation to ensure positivity).

- **Pros**: Simple, fast
- **Cons**: Biased (especially for small Δt), violates Feller condition
- **When to use**: Quick exploratory analysis only

### **Method 2: Milstein Discretization (Second-Order Accuracy)** {#method-2-milstein-discretization-second-order-accuracy}
```
v_{n+1} = v_n + κ(θ - v_n)Δt + ξ√(v_n⁺)√Δt Z_{n+1} + (ξ²/4)Δt(Z_{n+1}² - 1)
S_{n+1} = S_n exp((r - q - v_n⁺/2)Δt + √(v_n⁺)√Δt W_{n+1})
```
where Z_{n+1} and W_{n+1} are correlated normals: W = ρZ + √(1-ρ²)Z_⊥.

- **Pros**: Second-order accuracy O(Δt²), easy to implement
- **Cons**: Still requires truncation, can violate positivity
- **Recommended Δt**: 1/252 (daily steps) or finer
- **When to use**: Standard simulation for European options

### **Method 3: Exact Transition Law (Broadie-Kaya, Unbiased)** {#method-3-exact-transition-law-broadie-kaya-unbiased}

**Step 1**: Sample terminal variance v_T from its exact non‑central χ² distribution
```
v_T ~ (ξ²(1 - e^{-κT})/(4κ)) · χ'²_{d}(λ)
```
where d = 4κθ/ξ² and λ = 4κ v_0 e^{-κT}/(ξ²(1 - e^{-κT})).

**Step 2**: Sample integrated variance I_T = ∫₀^T v_s ds conditional on (v_0, v_T)
```
Use numerical inversion of its conditional characteristic function
```
as in Broadie–Kaya (2006); this step requires a univariate root‑finding/inversion.

**Step 3**: Sample log-price conditionally on integrated variance
```
log(S_T/S_0) ~ N(μ, σ²_S)
```
where μ and σ²_S depend on ∫₀ᵗ v_s ds.

- **Pros**: Unbiased, no discretization error, respects Feller condition
- **Cons**: More complex, requires non-central χ² sampling, slower
- **When to use**: 
  - Long-dated options (T > 1 year)
  - Barrier options (path-dependent)
  - Greeks computation (need accuracy)
  - Benchmark for validating approximate methods

### **Method 4: QE Scheme (Andersen, Practical Compromise)**
Andersen's Quadratic-Exponential (QE) scheme switches between two moment-matched approximations of the conditional variance distribution based on the dispersion ratio `ψ = s²/m²`, where `m = 𝔼[v_{n+1} | v_n]` and `s² = Var[v_{n+1} | v_n]` are the known conditional moments of the CIR transition:
- **Low‑dispersion regime (`ψ ≤ ψ_c`, typically `ψ_c ≈ 1.5`)** — usually when `v_n` is well above zero. Use the **Q (Quadratic)** sampler `v_{n+1} = a(b + Z)²` with `Z ~ N(0,1)` and `a, b` matched to `m, s²`. Always non‑negative, smooth.
- **High‑dispersion regime (`ψ > ψ_c`)** — usually when `v_n` is small. Use the **E (Exponential mixture)** sampler: a point mass at 0 with probability `p`, plus an exponential tail with rate `β`, with `p, β` matched to `m, s²`. Allows `v_{n+1} = 0`.
- **Pros**: Fast and accurate, guaranteed non‑negativity, behaves well near the Feller boundary.
- **Cons**: More complex than Milstein; not exactly unbiased like Broadie–Kaya.
- **When to use**: Production systems requiring speed and accuracy, especially when the Feller condition is borderline or violated.

### **Performance Comparison**
| Method | Speed | Accuracy | Bias | Positivity |
|--------|-------|----------|------|------------|
| Euler | ★★★★★ | ★★☆☆☆ | High | Violated |
| Milstein | ★★★★☆ | ★★★☆☆ | Medium | Issues |
| Exact (BK) | ★★☆☆☆ | ★★★★★ | None | Perfect |
| QE | ★★★★☆ | ★★★★☆ | Low | Good |

### **Practical Recommendations**
1. **Start simple, then converge**: pick a baseline scheme (Milstein or QE) and run a time-step convergence study.
2. **Benchmark Europeans**: compare Monte Carlo prices/Greeks against an FFT/COS pricer for a small set of vanillas.
3. **Treat positivity carefully**: if parameters are near the boundary, prefer CIR-aware schemes (QE / exact-transition variants).
4. **Barrier products**: combine a stable variance scheme with a barrier-crossing correction (e.g., Brownian-bridge ideas) and validate on refined time steps.

⚠️ **Mistake**: Don’t rely on naive Euler truncation without a convergence study; it can introduce material bias and unstable Greeks, especially for path-dependent payoffs.

---

> **💡 Interview Spotlight — Compare Heston simulation schemes (Euler, Milstein, QE) and explain when to use each**
>
> **🎯 60-Second Answer**: **Euler–Maruyama** is the simplest but handles the square-root diffusion poorly (it can go negative and needs ad-hoc fixes). **Milstein** improves strong accuracy but still needs a positivity strategy for $v$. **QE (quadratic-exponential)** and **exact-transition** approaches are designed around the CIR variance: they preserve non-negativity and tend to behave much better near the boundary. A practical workflow is: prototype with Milstein/QE, benchmark against an FFT/COS pricer for Europeans, and use an exact/near-exact scheme as a validation reference where feasible.
>
> **📝 Whiteboard (4 steps)**:
> 1. Update variance $v$ with a CIR-aware scheme (QE/exact/reflecting variants), not naive Euler.
> 2. Approximate the integrated variance $\int_t^{t+\Delta t} v_s ds$ (e.g., trapezoid or scheme-specific formula).
> 3. Update spot with correlated normals to respect $\rho$.
> 4. Validate by tightening $\Delta t$ and comparing Europeans to FFT/COS.
>
> **✓ Sanity Checks**: (i) $v_t \ge 0$ in simulation; (ii) $\mathbb{E}[v_t] = \theta+(v_0-\theta)e^{-\kappa t}$ (mean reversion); (iii) Monte Carlo error decays like $O(1/\sqrt N)$ as you increase paths; (iv) prices/Greeks stabilize as you refine the time step.
>
> **⚠️ Production Gotcha**: **Naive Euler can materially bias stochastic‑vol Monte Carlo** (especially for barriers). Truncating negative variance to zero changes the dynamics and typically underestimates option convexity. For barrier products you can compound this with monitoring bias (missed crossings). **Fix**: prefer CIR‑aware schemes (QE/Broadie–Kaya; or carefully designed reflection/absorption), use Brownian-bridge ideas for barriers when applicable, and run a convergence study in both time steps and path count. Cross-check Europeans against FFT/COS to isolate simulation bias.

---

### 🎯 Interview Checkpoint — Section 21.1: Heston Model

**Quick Questions** (2-3 minutes each):
1. **Recall**: Write the 2D Heston SDE system (dS_t and dv_t equations).
2. **Concept**: What is the Feller condition and why does it matter?
3. **Application**: Why is FFT preferred over Monte Carlo for vanilla options in Heston?

**Whiteboard Challenge** (5-7 minutes):
- Explain why Euler-Maruyama fails for Heston and how QE scheme fixes it.
- Hint: Euler can produce negative v_t, violates Feller, biases prices; QE uses exact χ² transition.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-21-2-local-volatility-dupire"></a>

## 21.2 Local Volatility (Dupire)

### History and Motivation

While stochastic volatility models provide realistic dynamics, they can be complex to calibrate and may not perfectly match market prices. Local volatility models offer a different approach - they ensure perfect fit to market prices by allowing volatility to depend on both strike and time.

**Origin**: Local volatility models were independently developed by Bruno Dupire (1994) and Emanuel Derman and Iraj Kani (1994). The key insight is that there exists a unique diffusion process that is consistent with all observed European option prices.

**Why Local Volatility?** Local volatility models offer several advantages:
1. **Perfect Fit**: Can exactly match all market prices by construction
2. **Simplicity**: No need to specify complex dynamics for volatility
3. **Static Replication**: European options can be statically replicated using other European options
4. **Computational Efficiency**: Pricing reduces to solving a 1D PDE

⚠️ **Mistake**: Don't assume that perfect fit to market prices means perfect model - local volatility has wrong dynamics and can lead to poor hedging performance.

**Effective Theory Interpretation**: Local volatility can be viewed as an "effective theory" that averages over all possible stochastic volatility paths. It captures the marginal distribution of the stock price at each time without specifying the full joint dynamics.

**Contrast with Stochastic Volatility**: While local volatility models fit market prices perfectly, they have a fundamental limitation - they predict that volatility smiles move in a "sticky-strike" manner (fixed in strike space), whereas empirical evidence shows that equity smiles are "sticky-delta" (move with the spot price).

### Dupire Formula Derivation

The Dupire formula provides the local volatility function that is consistent with observed market prices. The derivation is elegant and connects option prices to the risk-neutral density.

**Dupire Formula**: The Dupire local volatility formula is:

```
σ²(K,T) = (∂C/∂T + (r-q)K∂C/∂K + qC)/(½K²∂²C/∂K²)  (21.11)
```

where `C(K,T)` is the market price of a European call option with strike K and maturity T.

**Mathematical Interpretation**: This formula extracts the local volatility from market prices by relating the time derivative of option prices to the strike derivatives, effectively inverting the Black-Scholes PDE to find the volatility function that would produce the observed prices.

**Derivation Steps**:

1. **Risk-Neutral Density**: From the Breeden-Litzenberger formula, the risk-neutral density is:
   ```
   p(S_T = K) = e^{rT}∂²C/∂K²  (21.12)
   ```

2. **Forward Kolmogorov Equation**: The density satisfies the forward Kolmogorov (Fokker-Planck) equation:
   ```
   ∂p/∂T = ½∂²(σ²(K,T)K²p)/∂K² - ∂((r-q)Kp)/∂K  (21.13)
   ```

3. **Dupire Equation**: Substituting the density expression and rearranging gives the Dupire forward equation for call prices (with risk-free rate `r` and continuous dividend yield `q`):
   ```
   ∂C/∂T = ½σ²(K,T)K²∂²C/∂K² − (r−q)K∂C/∂K − qC  (21.14)
   ```

4. **Inversion**: Solving (21.14) for `σ²(K,T)` and rearranging gives the Dupire formula (21.11). Note the sign of the dividend term: when `q = 0` the third term vanishes; when `r = q` the drift term `(r−q)K∂C/∂K` vanishes; both terms are present in the general equity case with continuous dividends.

💡 **Key Intuition**: The Dupire formula essentially asks: "What volatility function σ(K,T) would make a Black-Scholes model produce exactly the market prices we observe?" It's a clever inversion of the pricing problem.

**Implied Volatility Form**: In practice, work with the implied‑volatility surface and apply the implied‑vol version of Dupire directly. Compute `∂σ_BS/∂k`, `∂²σ_BS/∂k²`, and `∂σ_BS/∂T` on a smoothed, arbitrage‑filtered surface; avoid retyping long expressions to reduce transcription errors.

### Local Vol as Conditional Expectation

One of the most elegant results in volatility modeling is the connection between local volatility and stochastic volatility through conditional expectations.

**Gyöngy / Conditional-Expectation Identity**: The local variance equals the risk-neutral conditional expectation of the instantaneous variance, given the stock ends at the strike:

```
σ²(K,T,S₀) = E^Q[v_T | S_T = K]  (21.15)
```

**Mathematical Interpretation**: This elegant result shows that local volatility is the average volatility that would be realized along all possible paths that end up at strike K at time T. It's a conditional expectation that "averages out" the stochastic volatility dynamics.

**Derivation**: This result can be derived by considering the joint density of the stock price and variance in a general stochastic volatility model, then taking the limit as the variance process becomes deterministic.

**Financial Interpretation**: This identity explains why local volatility "works" for pricing European options - it captures the average volatility that would be realized along paths that end up at a particular strike. However, it also explains why local volatility has wrong dynamics - it doesn't account for the path-dependence of volatility evolution.

**Connection to Stochastic Volatility**: This result provides a theoretical bridge between local and stochastic volatility models. Any stochastic volatility model can be converted to its equivalent local volatility model using this formula.

**Practical Implications**: 
- Local volatility is a "snapshot" of what the market expects
- It doesn't capture the dynamics of how volatility evolves
- It's perfect for static replication but limited for dynamic hedging

🎯 **Application**: Use local volatility for static replication strategies and when you need perfect fit to market prices. Use stochastic volatility for dynamic hedging and when you need realistic volatility dynamics.

---

> **💡 Interview Spotlight — Contrast local volatility vs stochastic volatility models**
>
> **🎯 60-Second Answer**: **Local vol** (Dupire): $\sigma=\sigma(S,t)$ is a deterministic function extracted from a grid of European prices (via the Dupire PDE inversion, Eq. (21.11)). It matches the input vanillas **by construction**, but it implies **sticky‑strike** style smile dynamics under the model. **Stochastic vol** (Heston/SABR): volatility is random (a second factor), which lets you model mean reversion, spot–vol correlation, and richer dynamics, but you must **calibrate** parameters and accept some model error. A useful bridge is $\sigma^2_{\text{loc}}(K,T) = \mathbb{E}^{\mathbb{Q}}[v_T \mid S_T = K]$: local vol is a conditional expectation “projection” of a stochastic-vol model.
>
> **📝 Whiteboard Derivation** (4 steps showing key difference):
>
> 1. **Local vol**: If spot moves $S \to S + \Delta S$ at $t=0$, the local-vol surface $\sigma_{\text{loc}}(K, t)$ is a deterministic function of $(K, t)$ → the **forward smile is “frozen” in strike** (sticky-strike behavior).
> 2. **Stochastic vol**: If spot moves down and $\rho \lt 0$, variance tends to increase (leverage effect) → the implied smile can **shift up and steepen** with the spot move (a “floating” smile).
> 3. **Test idea**: Apply a spot shock and compare the model-implied smile move: local vol tends to keep the smile fixed in strike, while stochastic vol allows joint spot–vol movement.
> 4. **Key identity**: $\sigma^2_{\text{loc}}(K, T) = \mathbb{E}^{\mathbb{Q}}[v_T \mid S_T = K]$ links stochastic vol to an “effective” local vol (marginal equivalence).
>
> **✓ Sanity Checks**: Local vol: $\sigma^2_{\text{loc}} \ge 0$ and the reconstructed surface is free of obvious static arbitrage (calendar/vertical/butterfly). Stochastic vol: European prices match the calibration slice within tolerance and outputs are stable under parameter/time-step perturbations. For dynamics, do a spot-shock scenario and compare the model-implied smile move (don’t assume one regime a priori; measure it for your market/tenor).
>
> **⚠️ Production Gotcha**: **Local vol can fit today and still hedge poorly for path-dependent trades**. For barriers, the *dynamics* of the smile matter: local vol tends to imply “frozen” forward smile behavior, while real markets often exhibit smile moves consistent with stochastic vol. **Fix**: for path-dependent products, validate hedges under a stochastic-vol model (Heston/SABR) and run joint spot+vol stress tests. A common compromise is a hybrid approach: local vol for static replication components, stochastic vol for residual dynamic risk and scenario analysis.

---

### Surface Construction and Practical Issues

Building a local volatility surface from market data is a challenging numerical problem that requires careful handling of interpolation, extrapolation, and arbitrage constraints.

**Surface Construction Process**:

1. **Data Collection**: Gather market prices for European options across strikes and maturities
2. **Implied Volatility Inversion**: Convert prices to implied volatilities using Black-Scholes
3. **Interpolation**: Fill in missing strikes and maturities using appropriate methods
4. **Dupire Formula**: Apply the Dupire formula to compute local volatilities
5. **Arbitrage Checks**: Ensure the resulting surface is arbitrage-free

**Numerical Challenges**:

**Differentiation Amplifies Noise**: The Dupire formula requires second derivatives of option prices with respect to strike. Since market data contains noise, differentiation amplifies this noise, leading to unstable local volatility surfaces.

**Regularization Techniques**:
- **Smoothing Splines**: Use penalized splines to smooth the implied volatility surface
- **Arbitrage-Free Interpolation**: Ensure that interpolated prices satisfy no-arbitrage conditions
- **Constrained Optimization**: Add constraints to prevent negative local volatilities

**Arbitrage-Free Constraints**:
- **Butterfly Spreads**: `∂²C/∂K² ≥ 0` (convexity in strike)
- **Calendar Spreads**: `∂C/∂T ≥ 0` (time value positive)
- **Vertical Spreads**: Monotonicity in strike direction
- **Local Volatility Positivity**: `σ²(K,T) ≥ 0` for all K, T

**Local Vol in Heston Model**: For the Heston model, there exists an explicit formula for the local volatility:

```
σ²(K,T) = E^Q[v_T | S_T = K] = ∫₀^∞ v p(v_T = v | S_T = K) dv
```

This can be computed using the joint density of the Heston process.

**Worked Example: Local Vol Surface Construction (Toy Checklist)**

1. **Collect quotes** across strikes and maturities; compute forwards and work in log-forward moneyness.
2. **Clean data**: remove obvious violations (calendar, vertical, butterfly) and stale/outlier quotes.
3. **Interpolate** a smooth, arbitrage-filtered implied-vol surface (or price surface) on a grid.
4. **Differentiate stably**: compute the partial derivatives needed for Dupire using smoothing/regularization (avoid raw finite differences on noisy quotes).
5. **Compute $\sigma_{\text{loc}}(K, T)$** from Dupire; enforce positivity and sanity bounds.
6. **Validate** by repricing the original vanillas using the resulting local-vol PDE solver; errors should be consistent with the smoothing/filters you applied.

⚠️ **Mistake**: Don’t confuse “perfect fit today” with “correct dynamics”. Local vol is designed to match marginal distributions, but for path-dependent products the smile dynamics matter (local vol tends to be sticky-strike by construction).

---

### 🎯 Interview Checkpoint — Section 21.2: Local Volatility (Dupire)

**Quick Questions** (2-3 minutes each):
1. **Recall**: State the Dupire equation: σ_LV²(K,T) = ...?
2. **Concept**: Why does local volatility perfectly fit market prices by construction?
3. **Application**: What are the main drawbacks of local vol for exotic option pricing?

**Whiteboard Challenge** (5-7 minutes):
- Derive Dupire formula from the forward Kolmogorov PDE for option prices.
- Hint: Start with ∂C/∂T = ½σ²(K,T)K²∂²C/∂K², solve for σ(K,T).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-21-3-sabr-model"></a>

## 21.3 SABR Model

### SABR Specification and Motivation

The SABR (Stochastic Alpha Beta Rho) model, introduced by Hagan, Kumar, Lesniewski, and Woodward in 2002, is a popular parametric model for implied-vol smiles (especially in interest rate markets), and it is sometimes used in other asset classes as well.

**Definition (SABR SDEs)**: The SABR model specifies the joint evolution of the forward price and its volatility:

```
dF(t) = σ(t)F(t)^β dW₁(t)  (21.16)
dσ(t) = νσ(t) dW₂(t)  (21.17)
```

with correlation `dW₁(t)dW₂(t) = ρ dt`, where:
- `F(t)` is the forward price at time t
- `σ(t)` is the stochastic volatility
- `β ∈ [0,1]` is the CEV (Constant Elasticity of Variance) parameter
- `ν > 0` is the volatility of volatility
- `ρ ∈ [-1,1]` is the correlation between price and volatility

**Mathematical Interpretation**: Equation (21.16) shows that the forward price follows a CEV process with stochastic volatility, while equation (21.17) shows that the volatility itself follows a geometric Brownian motion (no mean reversion).

**β as Backbone Parameter**: The β parameter controls the level dependence (“backbone”) of the forward diffusion:

- **β = 0**: Normal/Bachelier-style level dependence (level-independent diffusion)
- **β = 1**: Lognormal/Black-style level dependence (proportional diffusion)
- **0 < β < 1**: Intermediate CEV-type behavior

**β Parameter Interpretation**: β determines how volatility scales with the forward level. In practice it is often fixed (or heavily regularized) and chosen consistently with the quoting convention and modeling requirements (e.g., whether the model should allow negative forwards).

💡 **Key Intuition**: The β parameter determines how the volatility scales with the forward price level. Higher β means more volatility when prices are high, lower β means more constant volatility.

**Why SABR?** The SABR model was designed to address specific needs in interest rate markets:

1. **Smile Dynamics**: Captures the smile patterns observed in interest rate options
2. **Analytical Approximation**: Provides closed-form approximations for implied volatility
3. **Market Practice**: Widely used by practitioners for swaption pricing
4. **Simplicity**: Only four parameters to calibrate

💡 **Key Intuition**: SABR provides a low-dimensional parameterization of smile shape with a widely used asymptotic implied-vol formula, making it convenient for calibration and risk reporting.

**Contrast with Heston**: While Heston includes mean reversion, SABR does not. This makes SABR suitable for short-dated instruments but limits its applicability for longer maturities.

**No Mean Reversion**: The volatility process in SABR is a geometric Brownian motion without mean reversion. This means:
- Volatility can grow without bound over long horizons
- Extrapolation to very long maturities can be fragile
- If you need mean reversion, consider mean-reverting SABR variants or alternative models

### Closed-Form Implied Volatility Formula

The key advantage of the SABR model is the availability of closed-form approximations for implied volatility, making it extremely practical for market applications.

**Hagan et al. (2002) Approximation**: For general `β`, the lognormal (Black) implied volatility is

```
σ_BS(F,K) =
       α
   ─────────────────────────────────────────────────────────────────────────
   (F K)^{(1-β)/2} · [ 1 + ((1-β)²/24) ln²(F/K) + ((1-β)⁴/1920) ln⁴(F/K) ]

   · ( z / χ(z) )

   · { 1 + [ ((1-β)² α²)/(24 (F K)^{1-β})
            + (ρ β ν α)/(4 (F K)^{(1-β)/2})
            + ((2 - 3ρ²)/24) ν² ] · T }                                  (21.18)

z   = (ν/α) · (F K)^{(1-β)/2} · ln(F/K)
χ(z) = ln( (√(1 - 2ρz + z²) + z - ρ)/(1 - ρ) )
```

**Important**: the moneyness expansion `[1 + ((1-β)²/24) ln²(F/K) + ((1-β)⁴/1920) ln⁴(F/K)]` sits in the **denominator**, multiplying `(F K)^{(1-β)/2}`. It is *not* an additive piece of the time-correction bracket — that subtle structural detail matters when you implement the formula away from the money.

For `β = 1` (lognormal SABR), this collapses to the simpler `α · z/χ(z) · {1 + [(ρνα)/4 + (2-3ρ²)ν²/24] T}`. For `β = 0`, the same expression gives the *Black* implied vol of a normal-style forward; the corresponding *Bachelier* (normal) implied-vol formula is a separate Hagan formula and is preferred when quoting in normal vols.

**Mathematical Interpretation**: The three multiplicative factors are:
1. **Level / backbone**: `α / [(FK)^{(1-β)/2} · {1 + …}]` captures the level dependence on the forward.
2. **Smile shape**: `z/χ(z)` captures the away-from-the-money dependence and is driven mainly by `ν` and `ρ`.
3. **Time correction**: the `{1 + […]·T}` factor is the leading short-time correction for vol-of-vol and spot–vol coupling.

🎯 **Application**: This closed-form approximation makes SABR extremely practical for market making and risk management, as it avoids the need for numerical integration.

**ATM Skew (short‑maturity)**: Differentiating Hagan's formula at `K = F` (with `k = ln(K/F)`) and keeping the leading short-time terms gives

```
∂σ_BS/∂k |_{k=0, T→0} ≈ -(1-β)/2 · α/F^{1-β}   +   (ρ ν)/2 · 1/F^{(1-β)/2}   (21.19)
                          └────── backbone ──────┘   └── spot–vol coupling ──┘
```

The first term is the **backbone** — the level-dependence created by `β ≠ 1` even with `ρ = 0` and `ν = 0`. The second term is the **spot–vol coupling skew** driven by the correlation `ρ`. For the lognormal special case `β = 1`, only the second term survives and `∂σ_BS/∂k|_ATM ≈ ρν/2`. The two pieces can reinforce or partially cancel depending on `β` and the sign of `ρ`.

---

> **💡 Interview Spotlight — Explain the SABR model and how it’s used for rates smiles**
>
> **🎯 60-Second Answer**: **SABR** models a forward $F_t$ and its volatility $\sigma_t$: $dF=\sigma F^{\beta} dW_1$, $d\sigma = \nu \sigma dW_2$, with $dW_1 dW_2 = \rho dt$. The parameters have clear roles: **α** sets the level, **β** sets level-dependence (“backbone”), **ρ** drives skew direction, and **ν** drives curvature/vol-of-vol. The key practical advantage is the Hagan et al. asymptotic implied-vol formula (Eq. (21.18)), which makes calibration fast: many workflows fix β and fit $(\alpha,\rho,\nu)$ per expiry slice. Use it as a smile parameterization, but be cautious with extrapolation (very long maturities or extreme strikes).
>
> **✓ Sanity Checks**: $\alpha \gt 0$, $\nu \gt 0$, $|\rho| \lt 1$. Repriced vols should be stable under small perturbations and free of obvious static arbitrage. When in doubt, compare a few points to a numerical pricer.
>
> **⚠️ Production Gotcha**: Inconsistent β choices and quoting conventions (normal vs lognormal) across expiries can create discontinuous surfaces and unstable Greeks. Mitigate by documenting conventions, enforcing smoothness across maturities, and stress testing sensitivity to $(\rho,\nu)$.

---

### Calibration and Applications

SABR calibration is typically done slice-by-slice (per expiry) with a small number of liquid quotes, plus smoothness/regularization across expiries to avoid discontinuities.

**Calibration Workflow**: A practical recipe:

1. **Choose conventions**: decide whether you work in normal or lognormal implied vols and whether you fix β.
2. **Pick calibration instruments**: a handful of liquid strikes/deltas per expiry (ATM + a couple of wings).
3. **Fit parameters**: calibrate $(\alpha,\rho,\nu)$ (and β if you choose) by minimizing IV or price errors with sensible bounds/penalties.
4. **Stabilize across expiries**: enforce smoothness of parameters or implied vols across maturities/tenors.
5. **Validate**: check static arbitrage, parameter stability, and out-of-sample behavior on held-out strikes/nearby expiries.

**Worked Example: SABR Calibration Workflow (Toy Checklist)**

1. Take a single expiry slice with an ATM quote and a couple of wing quotes (in your chosen vol convention).
2. Fix β (or regularize it tightly) and calibrate $(\alpha,\rho,\nu)$.
3. Reprice the calibration points and confirm residuals are consistent with bid/ask.
4. Perturb inputs (small shifts in quotes/forwards) and verify parameters/Greeks are not wildly unstable.
5. Repeat across expiries and enforce smoothness so the resulting surface is usable for risk.

---

### 🎯 Interview Checkpoint — Section 21.3: SABR Model

**Quick Questions** (2-3 minutes each):
1. **Recall**: What do the parameters α, β, ρ, ν represent in SABR?
2. **Concept**: Why is SABR popular in interest rate markets?
3. **Application**: How do you interpret the backbone parameter β?

**Whiteboard Challenge** (5-7 minutes):
- Explain how SABR produces a volatility smile: which parameter controls skew? Which controls curvature?
- Hint: ρ controls skew (negative ρ → downward slope), ν controls curvature (high ν → more pronounced smile).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-21-4-volatility-surface-dynamics"></a>

## 21.4 Volatility Surface Dynamics

### Sticky vs Floating Smiles

One of the most important practical questions in volatility modeling is how volatility smiles move as the underlying asset price changes. This has profound implications for hedging and risk management.

**Sticky-Delta vs Sticky-Strike Dynamics**:

**Sticky-Delta (Floating Smile)**: The smile moves with the spot price, maintaining constant moneyness. This is the behavior predicted by stochastic volatility models.

**Sticky-Strike**: The smile remains fixed in strike space as the spot moves. This is the behavior predicted by local volatility models.

**Mathematical Formulation**:
- **Sticky-Delta**: `σ_BS(K/S, T)` remains constant as S changes
- **Sticky-Strike**: `σ_BS(K, T)` remains constant as S changes

💡 **Key Intuition**: Sticky-delta behavior means that the implied volatility of a 90\% strike put increases when the spot falls, because it becomes a more out-of-the-money put. This captures the leverage effect and crash fear.

**Important note**: “Sticky” behavior is an empirical property of a market/tenor/regime. Don’t assume one regime globally — measure it on your own data.

### **Empirical Study: SPX Options During 5\% Spot Move**

This is a **stylized toy example** to show the mechanics (not a claim about any specific date).

Consider spot $S_0=100$ with the following initial implied vols by moneyness:
- 90\% moneyness: 25\%
- 100\% moneyness (ATM): 20\%
- 110\% moneyness: 22\%

**Sticky-Strike Prediction (Local Vol)**:
- A fixed strike keeps the same implied vol label: $\sigma(K,T)$ does not change just because $S$ moved.
- After a spot drop, the option becomes closer to ATM in **moneyness**, but the model-implied surface is still indexed by **strike**.

**Sticky-Delta Prediction (Stochastic Vol)**:
- Think of the smile as a function of **moneyness**: $\sigma(K/S,T)$ is “anchored” in delta/moneyness space.
- If spot drops from $S_0=100$ to $S_1=95$, then a fixed strike $K=90$ moves from 90% moneyness to $90/95 \approx 0.947$, i.e. about 94.7% moneyness. In a left-skewed market, implied vol at 94.7% moneyness is typically higher than at 90% moneyness.

**How you measure it (high level)**:
- Pick a smile representation (strike grid, delta grid, log-moneyness grid).
- Estimate how implied vols move under spot shocks: are vols more stable at fixed strike or at fixed delta?
- Repeat by tenor/regime; smile dynamics can change over time.

### **P&L Impact Example**

The P&L difference comes from the fact that a downside spot move changes moneyness and (under sticky‑delta‑like behavior) the relevant implied vol can shift at the same time. For short‑skew positions, this “surface move” component can materially add to delta/gamma P&L.

💡 **Key Insight**: Sticky-delta behavior means short vol positions lose more on downside moves because implied volatility increases as you move down the smile in moneyness terms.

📊 **Visual**: A plot of implied volatility vs moneyness shows that the smile shape shifts with spot price changes, maintaining its relative shape in moneyness space.

**Figure 21.2: Sticky-Delta vs Sticky-Strike Dynamics**
*[Placeholder for plot showing how implied volatility smile moves with spot price changes, comparing sticky-delta (SV) vs sticky-strike (local vol) behavior]*

---

> **💡 Interview Spotlight — Explain sticky-strike vs sticky-delta smile dynamics and their P&L impact**
>
> **🎯 60-Second Answer**: **Sticky‑strike** means implied vol is stable at a fixed strike $K$: $\sigma(K,T)$ doesn’t change just because spot moved. **Sticky‑delta** means implied vol is more stable at fixed moneyness/delta: after a spot move, the vol you “attach” to an option follows its new delta/moneyness. This matters because a spot selloff can move you down the skew at the same time as delta/gamma P&L, creating extra losses for short‑skew books. Local‑vol models imply sticky‑strike dynamics by construction; stochastic‑vol models allow a floating smile through spot–vol coupling.
>
> **📝 Whiteboard (toy numbers)**: Start at $S=100$ with a skewed smile. After a drop to $S=95$, the same strike $K=90$ moves to $K/S \approx 0.947$ (94.7% moneyness). Under sticky‑strike you keep $\sigma(K=90, T)$; under sticky‑delta you re‑read $\sigma$ at the new 94.7% moneyness, which is higher on a left‑skewed surface → larger put repricing and larger loss for short‑skew positions.
>
> **✓ Sanity Checks**: Implement both scenarios (strike-fixed vs delta-fixed) on historical IV data and quantify the difference by tenor/regime. In models, simulate a spot shock and inspect whether the smile is effectively “pinned” in strike space or floats in moneyness space.
>
> **⚠️ Production Gotcha**: **Smile dynamics assumptions can dominate crash‑scenario P&L**. Hedging a short‑skew book under “sticky‑strike” assumptions can be dangerous when markets behave closer to sticky‑delta and the entire surface relevels during stress. **Fix**: (1) model and monitor smile dynamics explicitly (local vol vs stochastic vol regimes); (2) stress test joint spot/vol moves (including surface shifts, not just parallel vol bumps); (3) rehedge off the *current* surface (and track slippage); (4) add explicit tail hedges for short‑vol portfolios (VIX options, crash puts) rather than relying on small‑move Greeks.

---

**Practical Implications**:

1. **Hedging Strategy**: 
   - Sticky-delta → hedge with options at same moneyness
   - Sticky-strike → hedge with options at same absolute strike
   - Reality can be mixed; decide based on measurement for your product/tenor

2. **Model Selection**: 
   - Local vol implies sticky‑strike; stochastic vol allows floating smiles. Choose based on which dynamics you need to match.

3. **Risk Management**: 
   - Delta must account for vol sensitivity to spot (vanna)
   - Gamma must account for smile curvature changes
   - Vega must include smile shift effects

4. **P&L Attribution**: 
   - **Delta P&L**: From spot move
   - **Vega P&L**: From ATM vol change
   - **Smile P&L**: From smile shift (sticky-delta effect)
   - Must separate these three components daily

**Cross-Asset Note**: Smile dynamics can differ sharply by asset class and regime. Treat “sticky‑delta vs sticky‑strike” as something you estimate empirically, not a universal constant.

### Arbitrage-Free Constraints

Volatility surfaces must satisfy certain constraints to prevent arbitrage opportunities. These constraints are essential for both model validation and practical implementation.

**Static Arbitrage Constraints**:

1. **Butterfly Spreads**: `∂²C/∂K² ≥ 0`
   - Ensures positive risk-neutral density
   - Violation would allow risk-free profit from butterfly spreads

2. **Calendar Spreads**: `∂C/∂T ≥ 0`
   - Ensures positive time value
   - Violation would allow arbitrage by buying short-dated and selling long-dated options

3. **Vertical Spreads**: 
   - Call spreads: `C(K₁,T) ≥ C(K₂,T)` for `K₁ < K₂`
   - Put spreads: `P(K₁,T) ≤ P(K₂,T)` for `K₁ < K₂`

4. **Extreme Strike Asymptotics (Roger Lee Bounds)**:
  ```
  Let w(k,T) = σ_BS^2(k,T) · T with k = log(K/F_T). Then
    0 ≤ limsup_{k→+∞} w(k,T)/k    ≤ 2   (right wing)   (21.20)
    0 ≤ limsup_{k→−∞} w(k,T)/|k|  ≤ 2   (left wing)    (21.21)
  ```

**Mathematical Interpretation**: The Roger Lee bounds constrain the linear growth rate of total implied variance in the wings, preventing arbitrage from extreme strikes.

**Checking Arbitrage**: Practical tests for arbitrage violations:

1. **Density Check**: Ensure `∂²C/∂K² ≥ 0` for all strikes
2. **Calendar Check**: Ensure `∂C/∂T ≥ 0` for all maturities  
3. **Asymptotic Check**: Verify Roger Lee bounds at extreme strikes
4. **Local Vol Check**: Ensure `σ²(K,T) ≥ 0` for all K, T

**Warning Signs**:
- Negative local volatilities
- Non-convex option prices
- Decreasing time value
- Extreme implied volatilities

**Practical Checklist for Desk Validation**:

### **1. Static Arbitrage Checks** (Run Daily) {#1-static-arbitrage-checks-run-daily}

**Butterfly Spreads** (Density Positivity):
```
Test: ∂²C/∂K² ≥ 0 for all K, T
Implementation: (C(K-h) - 2C(K) + C(K+h))/h² ≥ -ε
Tolerance: choose ε based on tick size / bid–ask noise (in consistent units)
Action: Flag violations and investigate data/smoothing; define a reject threshold by policy
```

**Calendar Spreads** (Positive Time Value):
```
Test: C(K,T₂) ≥ C(K,T₁) for T₂ > T₁
Implementation: C(K,T₂) - C(K,T₁) ≥ -ε
Tolerance: choose ε based on tick size / bid–ask noise (in consistent units)
Action: Flag violations and investigate stale/outlier quotes
```

**Vertical Spreads** (Monotonicity):
```
Calls: C(K₁) ≥ C(K₂) for K₁ < K₂
Puts: P(K₁) ≤ P(K₂) for K₁ < K₂
Tolerance: choose ε based on tick size / bid–ask noise (in consistent units)
Action: Flag violations; define reject thresholds by policy
```

**Roger Lee Bounds** (Extreme Strike Limits):
```
Test: total implied variance w(k,T)=σ_BS^2(k,T)·T must satisfy the wing-growth bounds (21.20)–(21.21)
Implementation: estimate wing slopes of w vs |k| from your extrapolation and flag violations
Action: Review extrapolation/smoothing; enforce bounds in the surface build if needed
```

### **2. Local Volatility Surface Checks** (After Construction) {#2-local-volatility-surface-checks-after-construction}

**Positivity**:
```
Test: σ²_local(K,T) ≥ 0 for all grid points
Count: Number of negative points
Threshold: ideally none; allow only what you can justify as numerical noise
Action: Increase regularization / improve interpolation if negatives appear
```

**Smoothness** (No Oscillations):
```
Test: |∂²σ_local/∂K²| < C · σ_local for some constant C
Implementation: Check second derivative magnitude
Threshold: policy-dependent; watch for spurious oscillations
Action: Apply smoothing/regularization and re-validate static arbitrage
```

**Consistency with Market**:
```
Test: Reprice options using local vol → compare to market
Target: residuals consistent with bid/ask and your smoothing choices
Action: Iterate interpolation/regularization and re-run arbitrage checks
```

### **3. Model-Specific Checks** (Before Production Use) {#3-model-specific-checks-before-production-use}

**Heston Model**:
```
✓ Feller condition: 2κθ ≥ ξ² ⇒ variance stays strictly positive (0 unattainable)
  - If violated (2κθ < ξ²): variance can reach 0; use a CIR-aware discretization and validate behavior near the boundary

✓ Stability: characteristic function finite/continuous on the pricing grid
✓ Greeks: stable under time-step/grid refinement (no “noise spikes” from numerics)
✓ Limit check: ξ → 0 should recover Black–Scholes with σ = √θ
```

**SABR Model**:
```
✓ Parameter constraints: α>0, ν>0, |ρ|<1, β∈[0,1]
✓ Conventions: normal vs lognormal quoting is consistent across the surface
✓ Fit sanity: ATM and wings are matched within your chosen tolerance
✓ Extrapolation: avoid using the asymptotic formula far outside the calibration region without checks
```

**Local Volatility**:
```
✓ Recovery test: Price options using σ_local → matches market
✓ Surface smoothness: No artificial bumps or oscillations
✓ Extrapolation: Linear in variance beyond data range
✓ ATM curve: Smooth term structure σ_local(S₀,T)
```

### **4. Cross-Method Validation** (Weekly) {#4-cross-method-validation-weekly}

**Consistency Checks**:
```
Heston vs Dupire (liquid strikes):
  - Compare prices/Greeks on a common vanilla set and investigate persistent discrepancies
  - Differences should be explainable (e.g., model mismatch vs data smoothing vs numerics)

SABR vs Heston (overlapping calibration region):
  - Implied vol differences should be qualitatively reasonable (shape/skew direction)
  - ATM skew: Same sign and similar magnitude
  - Smile shape: Qualitatively similar

Monte Carlo vs FFT (Heston):
  - Price convergence: MC → FFT as paths/time steps increase
  - Compare within Monte Carlo error bars and run a time-step convergence study
```

### **5. Daily Production Checks** {#5-daily-production-checks}

**Market Data Quality**:
```
✓ Bid-ask spreads reasonable for the instrument (thresholds are policy-dependent)
✓ Liquidity filters: exclude strikes/expiries with obviously stale/noisy quotes
✓ Open interest / volume checks (if relevant for the market)
✓ Avoid extremely short expiries if they cause microstructure artifacts
```

**Calibration Stability**:
```
✓ Parameter changes: monitor day-to-day stability and investigate jumps
✓ Fit quality: track residuals vs bid/ask and watch for deterioration
✓ Convergence diagnostics: monitor optimizer failures and local-minima sensitivity
✓ Robustness: test multiple initial guesses when calibration is unstable
```

**Greeks Validation**:
```
✓ Delta sum test: Σ Δᵢ matches portfolio delta hedge
✓ Gamma reasonableness: Positive for long options
✓ Vega consistency: Scales with time to expiry
✓ Cross-gamma: ∂²C/∂S∂σ matches analytic formula
```

**P&L Reconciliation**:
```
✓ Model P&L vs actual P&L: track unexplained residuals and investigate drifts
✓ Attribution: Delta + Gamma + Vega + Theta ≈ Total P&L
✓ Smile P&L: Track separately for equity books
✓ Model updates: Document parameter changes impact on P&L
```

### **Implementation Tools**

**Automated Testing**:
```python
# Daily validation suite (pseudocode)
def validate_vol_surface(surface, market_data):
    checks = {
        'butterfly': check_butterfly_arbitrage(surface),
        'calendar': check_calendar_arbitrage(surface),
        'roger_lee': check_roger_lee_bounds(surface),
        'local_vol_positive': check_local_vol_positivity(surface),
        'heston_feller': check_feller_condition(surface.params),
        'cross_validation': compare_methods(surface, market_data)
    }
    return generate_report(checks)
```

**Alerting Thresholds**:
- 🟢 Green: All checks pass, ready for production
- 🟡 Yellow: Minor violations, review manually
- 🔴 Red: Major violations, halt trading / block publishing

⚠️ **Critical**: Treat butterfly or calendar violations as blockers — they indicate inconsistent data, interpolation artifacts, or a broken surface build.

### Empirical Patterns Across Asset Classes

Different asset classes exhibit distinct volatility smile patterns, reflecting their underlying economic drivers and market structures.

**Cross-Asset Smile Patterns**:

**Equity Markets**:
- **Negative Skew**: Out-of-the-money puts more expensive than calls
- **Crash Fear**: Reflects investor concern about market crashes
- **Term Structure**: VIX backwardation during crises, contango in normal times
- **Earnings Effects**: Increased volatility around earnings announcements

**FX Markets**:
- **Symmetric Smile**: Roughly symmetric around at-the-money
- **Put-Call Balance**: No systematic bias toward puts or calls
- **25-Delta Risk Reversals**: Key metric for smile asymmetry
- **Central Bank Effects**: Increased volatility around policy announcements

**Interest Rate Markets**:
- **Normal vs Lognormal**: Choice depends on rate level and volatility
- **Swaption Cubes**: Three-dimensional volatility surfaces
- **Cap/Floor Markets**: Different smile patterns for different maturities
- **Central Bank Dependency**: Policy rate changes affect smile shape

🎯 **Application**: Choose your volatility model based on the asset class, product set, and what you need to get right (static fit vs dynamics vs hedging behavior).

**Figure 21.3: Cross-Asset Smile Patterns**
*[Placeholder for comparison plot showing equity (negative skew), FX (symmetric), and rates (normal/lognormal) smile patterns]*

**Cross-Asset Comparison Table**:

| Asset Class | Skew Direction | Symmetry | Key Drivers | Model Preference |
|-------------|----------------|----------|-------------|------------------|
| **Equity** | Negative | Asymmetric | Crash fear, leverage | Stochastic Vol |
| **FX** | Neutral | Symmetric | Central banks, carry | Mixed |
| **Rates** | Varies | Varies | Policy, convexity | SABR, Normal |

### VIX and Volatility Term Structure

The VIX (Volatility Index) provides a model-independent measure of market volatility expectations and serves as a crucial benchmark for volatility modeling.

**VIX Construction**: The VIX is computed from SPX option prices using the formula:

```
VIX² = (2/T)Σᵢ(ΔKᵢ/Kᵢ²)e^{rT}Q(Kᵢ) - (1/T)[F/K₀ - 1]²  (21.22)
```

where:
- `T` is time to expiration
- `Kᵢ` are strike prices
- `Q(Kᵢ)` are mid-quotes of out-of-the-money options
- `F` is the forward index level
- `K₀` is the first strike below the forward level

**Mathematical Interpretation**: VIX is commonly interpreted as a “model-free” 30-day implied-variance measure built from a strip of option prices (with conventions and discretization details mattering in practice).

---

### 🎯 Interview Checkpoint — Section 21.4: Volatility Surface Dynamics

**Quick Questions** (2-3 minutes each):
1. **Recall**: Define sticky-delta vs sticky-strike smile dynamics.
2. **Concept**: Why might markets behave closer to sticky-delta than sticky-strike (and when might the opposite happen)?
3. **Application**: How would you update your hedges if you expect a sticky-delta move?

**Whiteboard Challenge** (5-7 minutes):
- If SPX drops 5% (100→95), what happens to the 95-strike implied vol under sticky-delta vs sticky-strike?
- Hint: Sticky-delta → vol moves with moneyness (95-strike was 95% now ATM, vol increases); sticky-strike → vol unchanged at K=95.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

**Term Structure Patterns**:

**Contango (Normal Market)**:
- VIX futures trade above spot VIX
- Upward-sloping term structure
- Reflects normal market conditions
- Implies mean reversion in volatility

**Backwardation (Crisis Market)**:
- VIX futures trade below spot VIX  
- Downward-sloping term structure
- Often observed in stress regimes
- Implies volatility will decrease over time

**Volatility Risk Premium**: The difference between implied volatility (VIX) and realized volatility represents the volatility risk premium:

```
VRP = σ_implied - σ_realized
```

VRP is an empirical object — historically often positive for many equity indices, but it varies materially by market and regime. Estimate it on your own data and be explicit about the realized-vol estimator, horizon, and data conventions you use.

**Historical Examples (Study Exercise)**:
- Pick two historical windows (e.g., a calm regime and a stress regime) and plot spot VIX and a few VIX-futures tenors.
- Compute a simple term-structure slope (contango/backwardation) and interpret what it implies about mean reversion expectations.
- Compare implied variance (VIX) to realized variance over the same horizon to estimate a VRP time series.

**Key takeaway**: The VIX term structure encodes market expectations about how quickly volatility may revert from a stress spike back toward “normal” levels.

**Practical Applications**:
- **Volatility Trading**: VIX futures and options for volatility exposure
- **Hedging**: VIX products for portfolio protection
- **Risk Management**: VIX as a risk indicator
- **Model Validation**: VIX term structure as a calibration target

🔗 **Connection**: The VIX term structure provides crucial information for calibrating stochastic volatility models, as it reflects market expectations of future volatility evolution.

**Figure 21.4: VIX Term Structure Evolution**
*[Placeholder for time series plot showing VIX term structure during stress episodes, highlighting contango vs backwardation patterns]*

**NOTE**: Variance swaps and volatility swaps pricing is reserved for [Chapter 22](ch22_volatility_surface_engineering.md) or separate advanced topics, as they require more sophisticated treatment of convexity adjustments and model risk.

---

## Summary

This chapter has introduced the three fundamental approaches to modeling stochastic volatility:

1. **Heston Model**: Provides realistic dynamics with mean reversion and analytical tractability through characteristic functions
2. **Local Volatility (Dupire)**: Ensures perfect fit to market prices through static replication but with limited dynamics
3. **SABR Model**: Offers practical closed-form approximations, particularly useful in interest rate markets

Each approach has its strengths and limitations, and the choice depends on the specific application, asset class, and modeling requirements. The key insight is that volatility is not constant but evolves stochastically, and different models capture different aspects of this evolution.

🔗 **Connection**: These models build on the foundations from [Chapter 12](ch12_option_greeks_hedging_strategies.md) (Greeks), [Chapter 16](ch16_feynman_kac_computational_pricing.md) (Feynman-Kac), [Chapter 18](ch18_greeks_transform_methods_calibration.md) (transform methods), and complement the jump-diffusion models from [Chapter 20](ch20_jump_diffusion_equity_derivatives.md).

The next chapter will explore how these models can be combined and extended, particularly the Bates model that combines stochastic volatility with jump processes, and advanced topics in model risk and validation.

**Key Takeaways**:
- **Heston Model**: Captures volatility clustering and mean reversion through a square-root variance process, enabling analytical pricing via the characteristic function
- **Local Volatility**: Provides exact fit to today's European prices via Dupire, but its smile dynamics are sticky-strike by construction — often a poor match for equity reality
- **SABR Model**: Offers closed-form Hagan approximations ideal for interest-rate smiles, with `β` controlling the backbone and `ρ`, `ν` controlling skew and curvature
- **Surface Dynamics**: Asset classes differ — equity (negative skew, often closer to sticky-delta), FX (more symmetric), rates (normal vs lognormal conventions per market)
- **Practical Implementation**: Characteristic functions enable fast vanilla pricing via FFT/COS from [Chapter 18](ch18_greeks_transform_methods_calibration.md); QE / Broadie–Kaya for path-dependent payoffs
- **Model Validation**: Static arbitrage checks (butterfly, calendar, vertical), Roger Lee wing bounds, and cross-method comparisons are essential for robust implementation

**Next Steps**: [Chapter 22](ch22_volatility_surface_engineering.md) will build on these foundations to explore the Bates model (combining Heston stochastic volatility with jump processes from [Chapter 20](ch20_jump_diffusion_equity_derivatives.md)), advanced calibration techniques, and model risk management in practice.

🎯 **Application**: Choose Heston for equity markets with realistic dynamics, Dupire for perfect market fit, and SABR for interest rate markets with closed-form solutions.

---

<a id="quick-reference-card-chapter-21-stochastic-volatility-models"></a>

## 📋 Quick Reference Card — Chapter 21: Stochastic Volatility Models

### 🎯 Five Must-Knows

1. **Heston Model**: $dv_t = \kappa(\theta - v_t) dt + \xi \sqrt{v_t} dW_t^v$, $dS_t = (r-q)S_t dt + \sqrt{v_t} S_t dW_t^S$, $dW^S dW^v = \rho dt$  
   CIR process for variance; $\rho \lt 0$ creates skew (leverage effect) → See [§21.1](#section-21-1-heston-model-and-characteristic-functions)

2. **Feller Condition**: $2\kappa\theta \geq \xi^2$ ensures $v_t$ stays strictly positive (0 is not attainable)  
   If violated, $v_t$ can reach 0; use a CIR-aware scheme and validate behavior near the boundary → See [§21.1](#heston-model-specification)

3. **Characteristic Function**: Heston has analytical $\phi(u) = \mathbb{E}[e^{iu \ln S_T}]$  
   Enables FFT pricing via Carr-Madan; key advantage over pure Monte Carlo → See [§21.1](#characteristic-function-and-fft-pricing)

4. **Vol-of-Vol ($\xi$)**: Controls convexity of vol smile; larger $\xi$ → more convex smile  
   Also called "kurtosis" parameter; drives vega of vega (volga) → See [§21.1](#calibration-and-simulation)

5. **Leverage Effect ($\rho$)**: Correlation between spot and vol; $\rho \lt 0$ means vol rises when spot falls  
   Creates skew → See [§21.1](#heston-model-specification)

---

### ⚠️ Three Common Pitfalls

1. **Violating Feller condition**: Calibrated parameters can have $2\kappa\theta \lt \xi^2$  
   → **Fix**: Use a CIR-aware variance scheme (QE / exact-transition / well-documented truncation/reflection variants) and run convergence tests near the boundary

2. **Wrong discretization for vol**: Euler scheme for $\sqrt{v_t}$ can go negative  
   → **Fix**: Use Milstein, QE, or exact scheme for variance process

3. **Ignoring correlation in simulation**: Need correlated Brownian motions $W^S, W^v$  
   → **Fix**: Use Cholesky: $W^v = \rho W^S + \sqrt{1-\rho^2} Z$ where $Z \perp W^S$

---

### 💡 Three Interview Questions

1. **Explain the Heston model and its advantages.**  
   **Answer**: Heston models variance as a CIR process: $dv = \kappa(\theta - v)dt + \xi\sqrt{v}dW^v$. Advantages: (1) analytical characteristic function (fast pricing), (2) captures skew/smile via $\rho$ and $\xi$, (3) mean-reverting variance.

2. **What is the Feller condition and why does it matter?**  
   **Answer**: $2\kappa\theta \geq \xi^2$ ensures variance stays strictly positive. If violated, the variance can reach 0 and naive discretizations can become unstable; use a CIR-aware simulation scheme and treat the ratio as a diagnostic.

3. **How does correlation $\rho$ create volatility skew?**  
   **Answer**: $\rho \lt 0$ means when stock falls, volatility rises (leverage effect). Higher vol for OTM puts increases their price relative to ATM. To match in Black-Scholes, need higher implied vol at low strikes → creates skew.

---

### ✓ Two Production Checks

1. **Feller Condition**: Verify $2\kappa\theta / \xi^2 \geq 1$ for calibrated parameters  
   If <1, treat as a diagnostic: use a CIR-aware scheme, ensure $v_t \ge 0$ pathwise, and validate stability near 0

2. **Smile Fit Quality**: Track residuals vs bid/ask and stability across neighboring expiries  
   Persistent wing misfits can motivate model extensions (e.g., jumps) or improved surface construction

---

### 🔗 Related Chapters

- [Ch 10: SDEs](ch10_stochastic_differential_equations.md) — CIR process for variance
- [Ch 18: Fourier Methods](ch18_greeks_transform_methods_calibration.md) — FFT pricing using characteristic function
- [Ch 22: Volatility Surface](ch22_volatility_surface_engineering.md) — SVI as parametric smile representation

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Gatheral — *The Volatility Surface: A Practitioner’s Guide* (stochastic vol, local vol, smile dynamics, Lee bounds).
- Heston (1993) — “A Closed-Form Solution for Options with Stochastic Volatility…” (original Heston model).
- Dupire (1994) — “Pricing with a Smile” (local volatility).
- Hagan, Kumar, Lesniewski, Woodward (2002) — “Managing Smile Risk” (SABR implied-vol approximation).
- Lee (2004) — “The Moment Formula for Implied Volatility at Extreme Strikes” (wing bounds).
- Rebonato — *Volatility and Correlation: The Perfect Hedger and the Fox* (smile dynamics and conventions).

---

## Exercises

Use this set progressively: start with foundations, then compute, apply to markets, and close by synthesizing across models. Each exercise lists: learning objective, difficulty, concrete data, tasks, a hint, and a quick check. Full solutions: see [Chapter 21 Solutions Part A](../solutions/ch21_solutions_a.md) and [Part B](../solutions/ch21_solutions_b.md).

### Conceptual Exercises (Building Foundations)

**Exercise 21.1: Volatility Clustering and Leverage Effect**

- Learning objective: Explain why equity ρ is typically negative and how this shapes skew
- Difficulty: Easy
- Task: In your own words, motivate negative correlation between returns and volatility using a one‑day −10% shock example. Connect to skew sign.
- Hint: Leverage increases when price falls; think about debt/equity ratio and option demand for protection.
- Check: You should conclude “ρ < 0 → left (put) skew.”

---

**Exercise 21.2: Mean Reversion vs Random Walk**

- Learning objective: Contrast mean reversion in variance with GBM for price
- Difficulty: Easy
- Data: Heston variance SDE (21.2)
- Tasks: Explain (a) why variance should mean‑revert; (b) limit κ → 0; (c) limit κ → ∞.
- Hint: Use v(t) = θ + (v₀ − θ)e^{−κt} + noise intuition.
- Check: κ → 0 → near‑random walk variance; κ → ∞ → v(t) ≈ θ.

---

**Exercise 21.3: Feller Condition and Practical Implications**

- Learning objective: Evaluate positivity of the CIR variance
- Difficulty: Easy
- Data: κ = 2.0, θ = 0.04, ξ = 0.3
- Tasks: (a) Test 2κθ ≥ ξ²; (b) discuss simulation implications if violated; (c) find max ξ that satisfies Feller with κ, θ fixed.
- Hint: ξ_max = √(2κθ).
- Check: 2·2·0.04 = 0.16 ≥ 0.09 → satisfied; ξ_max = 0.4.

---

**Exercise 21.4: Interpreting Heston Parameters**

- Learning objective: Relate κ and ξ to dynamics and horizon choice
- Difficulty: Easy–Medium
- Data: Model A (κ,ξ) = (1.0, 0.4); Model B (4.0, 0.2); θ = 0.04, ρ = −0.7
- Tasks: (a) Half‑life t_{1/2} = ln 2 / κ; (b) compare volatility of volatility; (c) choose for 5‑year options with justification.
- Hint: Faster κ → shorter half‑life; larger ξ → fatter smile dynamics.
- Check: t_{1/2}^A ≈ 0.693; t_{1/2}^B ≈ 0.173 years; pick B for long‑dated stability.

---

**Exercise 21.5: Black–Scholes as Heston Limit**

- Learning objective: Recognize BS as a special case of Heston
- Difficulty: Medium (conceptual)
- Tasks: Show as ξ → 0 the variance path collapses to v(t) ≈ θ and Heston prices → BS with vol √θ; state what happens to φ(u).
- Hint: Riccati solution D(u,τ) multiplies v(t); with ξ → 0, D loses dependence on v.
- Check: φ(u) reduces to lognormal CF with variance θτ; v(t) deterministic.

---

### Computational Exercises (Hands-On Calculations)

**Exercise 21.6: Evaluate Heston Characteristic Function**

- Learning objective: Compute φ(u) components and understand parameter sensitivity
- Difficulty: Medium
- Data: v₀ = 0.04, κ = 2.0, θ = 0.04, ξ = 0.3, ρ = −0.7, r = 0.05, q = 0.02, T = 0.5
- Tasks: For u = 0.5 (real), compute d(u), g(u), C(u,τ), D(u,τ), then φ(u) = exp{C + D v₀}. Repeat with ρ = −0.3.
- Hint: Use equations (21.4)–(21.7); ensure a continuous log branch in (21.6).
- Check: φ(0) = 1; |φ(0.5)| < 1 and decreases as |ρ| increases.

---

**Exercise 21.7: Euler vs Milstein with Common Random Numbers**

- Learning objective: Compare discretization bias robustly
- Difficulty: Medium
- Data: v₀ = 0.04, κ = 2.0, θ = 0.04, ξ = 0.3; Δt = 1/252; use same Z_t across schemes
- Tasks: (a) Simulate 100 paths of v_t for each scheme with common normals; (b) report mean v_T and P[v_t < 0] events; (c) discuss bias and positivity.
- Hint: Milstein variance update includes (ξ²/4)Δt(Z² − 1).
- Check: Milstein mean closer to exact θ + (v₀ − θ)e^{−κT}; fewer truncations than Euler.

---

**Exercise 21.8: Apply Dupire with Stable Finite Differences**

- Learning objective: Implement a numerically stable local vol point
- Difficulty: Medium
- Data: S₀ = 100; C(100,0.25)=5.20, C(100,0.50)=7.35, C(100,0.75)=9.00; at T=0.50: C(95,0.50)=10.15, C(100,0.50)=7.35, C(105,0.50)=5.10; r = 0.05, q = 0.02
- Tasks: Use centered steps h_T = 0.25 and h_K = 5 to estimate `∂C/∂T`, `∂C/∂K`, and `∂²C/∂K²` at (K=100, T=0.50), then plug all three (plus C itself) into (21.11) to get σ(K,T). Don't forget the `(r−q)K∂C/∂K + qC` term in the numerator.
- Hint: `∂C/∂T ≈ [C(100,0.75) − C(100,0.25)] / 0.5`; `∂C/∂K ≈ [C(105,0.50) − C(95,0.50)] / 10`; `∂²C/∂K² ≈ [C(95) − 2 C(100) + C(105)] / 25`.
- Check: Denominator `½ K² ∂²C/∂K²` must be positive; σ should land in the 10%–40% range.

---

**Exercise 21.9: Local Variance as Conditional Expectation**

- Learning objective: Connect local and stochastic volatility
- Difficulty: Medium
- Data: v₀ = 0.04, κ = 2.0, θ = 0.04
- Tasks: (a) Compute E[v_T] = θ + (v₀ − θ)e^{−κT}; (b) explain σ²(K,T) = E[v_T | S_T = K]; (c) argue σ²(K,T) → v₀ as T → 0.
- Hint: Conditioning on S_T = K biases paths; σ_local is an average over those paths.
- Check: Your answer should emphasize conditioning vs unconditional expectation.

---

**Exercise 21.10: Detect Butterfly Arbitrage from Quotes**

- Learning objective: Run a fast convexity check on a slice
- Difficulty: Medium
- Data: S₀ = 5,000, r = 0.05; C: 4,800→245, 4,900→165, 5,000→95, 5,100→45, 5,200→50
- Tasks: (a) Using a uniform h = 100, compute discrete second differences; (b) flag violations; (c) describe a zero‑cost butterfly that profits if violation persists.
- Hint: (C(K−h) − 2C(K) + C(K+h))/h² ≥ 0.
- Check: The 5,100→5,200 price increase breaks monotonicity and convexity; K = 5,200 is inconsistent.

---

**Exercise 21.11: β and Smile Shape in SABR**

- Learning objective: See how β controls smile skewness and level effects
- Difficulty: Medium
- Data: F₀ = 1.25%, T = 1y, α = 0.009, ρ = −0.15, ν = 0.42; K = 1.50%
- Tasks: Use Hagan formula (21.18) to compute σ_BS for β ∈ {0, 0.5, 1}. Compare results and comment on asymmetry.
- Hint: Compute z and χ(z) carefully; use consistent units (decimals).
- Check: Larger β tends to more lognormal scaling; level factor (F K)^{−(1−β)/2} matters.

---

**Exercise 21.12: SABR ATM Skew (Short‑Maturity Insight)**

- Learning objective: Relate β, ρ, ν, α to the short‑maturity ATM skew via formula (21.19)
- Difficulty: Easy–Medium
- Data: α = 0.009, β = 0.5, ρ = −0.15, ν = 0.42, F = 1.25%
- Tasks: Using `∂σ/∂k|_{ATM} ≈ -(1-β)/2 · α/F^{1-β} + (ρν)/2 · 1/F^{(1-β)/2}`, (a) compute the **backbone** term, (b) compute the **spot–vol coupling** term, (c) sum them, (d) repeat with ρ = −0.30 and discuss which piece changes.
- Hint: Keep F in decimal (0.0125). The backbone is independent of ρ and ν; only the coupling term scales linearly with ρ.
- Check: Backbone ≈ −0.020; coupling ≈ −0.094 at ρ = −0.15 and ≈ −0.188 at ρ = −0.30. The coupling doubles in magnitude with ρ; the backbone is unchanged. Sum at ρ = −0.15 is ≈ −0.114.

---

### Applied Exercises (Real-World Applications)

**Exercise 21.13: Validating a Heston Calibration**

- Learning objective: Sanity‑check a calibrated parameter set
- Difficulty: Medium
- Data: v₀ = 0.038, κ = 1.8, θ = 0.042, ξ = 0.28, ρ = −0.65; in‑sample RMSE = 0.8%
- Tasks: (a) Compute half‑life ln 2 / κ; (b) verify Feller; (c) argue whether 3M out‑of‑sample RMSE is likely >, ≈, or < 0.8% and why.
- Hint: Maturities near the calibrated set tend to perform better out‑of‑sample.
- Check: Feller holds since 2κθ ≈ 0.151 > ξ² ≈ 0.078.

---

**Exercise 21.14: Reading a Local Vol Surface**

- Learning objective: Extract qualitative insights from σ_local(K,T)
- Difficulty: Medium
- Data: σ_local(90%,1M)=0.28, σ_local(100%,1M)=0.22, σ_local(110%,1M)=0.25; σ_local(100%,1Y)=0.20
- Tasks: (a) Explain what the left‑wing elevation implies; (b) explain ATM term‑structure decay; (c) outline how you would price a down‑and‑out barrier using this surface (no derivation).
- Hint: Static replication works for Europeans; for barriers, use local‑vol paths or PDE.
- Check: Answers should emphasize leverage effect and mean reversion.

---

**Exercise 21.15: Sticky‑Delta vs Sticky‑Strike P&L**

- Learning objective: Quantify smile‑dynamics P&L impact
- Difficulty: Medium
- Data: Short 1,000 puts, K=4,500, S₀=5,000, T=0.25y, initial σ=0.25; spot drops to 4,750. Assume r = q = 0 for pricing.
- Tasks: (a) Compute new moneyness K/S; (b) reprice under sticky‑strike (σ=0.25); (c) reprice under sticky‑delta (σ increases to 0.28); (d) report P&L difference.
- Hint: Use Black–Scholes with updated S and σ; keep T constant for day‑one move.
- Check: Sticky‑delta loss should be larger by the “smile P&L” component.

---

**Exercise 21.16: Roger Lee Bounds — A Quick Wing Sanity Check**

- Learning objective: Apply extreme‑strike bounds to filter surfaces
- Difficulty: Easy–Medium
- Data: T=1, k=log(K/F)=2
- Tasks: (a) Compute σ_max from w/k ≤ 2 with w=σ²T; (b) test σ=0.50; (c) describe remediation if violated.
- Hint: σ_max = √(2k/T).
- Check: σ_max = √(4) = 2 (200%); 50% does not violate; remediation focuses on extrapolation method.

---

**Exercise 21.17: Calibrating SABR — Why Fix β?**

- Learning objective: Understand identifiability and stability in SABR
- Difficulty: Medium
- Data: β fixed at 0.5; calibrated α=0.0089, ρ=−0.15, ν=0.42; RMSE=0.3 bps
- Tasks: (a) Discuss effect of freeing β on identifiability; (b) expected in‑sample vs out‑of‑sample change; (c) justify market practice of fixing β.
- Hint: α and β both affect level/elasticity; parameters can become collinear.
- Check: Expect better in‑sample, worse stability out‑of‑sample.

---

### Advanced Exercises (Integration & Synthesis)

**Exercise 21.18: Choosing Between Heston, Local Vol, and SABR**

- Learning objective: Match model to objective and market
- Difficulty: Medium–Advanced
- Data: S₀=5,000, K=5,000, T=1y, r=0.05
- Tasks: (a) Which model fits today’s slice exactly? (b) Which captures future skew dynamics best? (c) Which is preferred for delta‑hedged books and why?
- Hint: Local vol fits exactly; stochastic vol drives sticky‑delta.
- Check: Equity books usually prefer Heston for dynamics; local‑vol for static replication.

---

**Exercise 21.19: Reading the VIX Term Structure in Stress**

- Learning objective: Infer κ (mean‑reversion) from VIX futures
- Difficulty: Medium
- Data (toy stress snapshot): spot VIX 80; 1M=65; 3M=52
- Tasks: (a) Compute monthly slope between 1M and 3M; (b) label contango vs backwardation; (c) explain mean‑reversion implication; (d) argue whether calibrated κ is high or low.
- Hint: Slope ≈ (52−65)/(3−1) points/month.
- Check: Backwardation with steep negative slope → high κ expected.

---

**Exercise 21.20: Cross‑Asset Smile Diagnostics**

- Learning objective: Compare equity, FX, and rates smiles and pick models
- Difficulty: Medium–Advanced
- Data: Equity vols (0.25, 0.20, 0.22); FX vols (0.11, 0.10, 0.11); Rates normal vols (85, 80, 82 bps)
- Tasks: (a) Compute asymmetry [σ(90%) − σ(110%)]/σ(100%) for each; (b) pick a model per asset (Heston/Local Vol/SABR) and justify; (c) outline hedging differences (sticky‑delta vs sticky‑strike).
- Hint: Equity skew most negative; FX near symmetric; rates mild.
- Check: Recommend Heston for equity, mixed for FX, SABR/normal for rates.

## Solutions

- [Solutions Part A](../solutions/ch21_solutions_a.md)
- [Solutions Part B](../solutions/ch21_solutions_b.md)

---

**📋 [← Back to Chapter Outline](CHAPTER_OUTLINE.md) | [← Chapter 20](ch20_jump_diffusion_equity_derivatives.md) | [Chapter 22 →](ch22_volatility_surface_engineering.md) | [📚 Solutions A →](../solutions/ch21_solutions_a.md) | [Solutions B →](../solutions/ch21_solutions_b.md)**
