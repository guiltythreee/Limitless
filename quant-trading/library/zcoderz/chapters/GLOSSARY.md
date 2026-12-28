# Glossary — Stochastic Calculus for Quantitative Finance

**Purpose**: Quick reference for key terms across all 43 chapters (terms are defined in the textbook ch01–ch32 and cross-referenced from the interview track ch33–ch43)  
**Terms**: ~70 anchored core terms with definitions, cross-references, and reverse index  
**Organization**: Alphabetical with category index and reverse index  
**Last Updated**: April 30, 2026

**Related**: [Table of Contents](CHAPTER_OUTLINE.md) — Complete navigation across 43 chapters

---

## Navigation

**Quick Jump**: [A](#letter-a) | [B](#letter-b) | [C](#letter-c) | [D](#letter-d) | [E](#letter-e) | [F](#letter-f) | [G](#letter-g) | [H](#letter-h) | [I](#letter-i) | [L–M](#letter-l-m) | [N–O](#letter-n-o) | [P–Q](#letter-p-q) | [R](#letter-r) | [S](#letter-s) | [T–V](#letter-t-v)

**Special Sections**: [Reverse Index](#reverse-index) | [By Category](#by-category) | [Most Important](#most-important-terms)

---

## Letter A

### Adapted Process {#glossary-adapted-process}

**Definition**: A stochastic process $X = (X_t)_{t \geq 0}$ is **adapted** to a filtration $(\mathcal{F}_t)$ if $X_t$ is $\mathcal{F}_t$-measurable for all $t \geq 0$. Intuitively, $X_t$ depends only on information available up to time $t$, not on future information.

**Why it matters**: Adaptedness ensures trading strategies are non-anticipating—you can't use tomorrow's stock prices to make today's decisions. Every admissible trading strategy must be adapted to the market filtration. Violations indicate look-ahead bias in backtesting.

**Appears in**:
- [Ch 5: Filtrations, §5.2](ch05_filtrations_information_adapted_processes.md#section-5-2-adapted-predictable-and-progressive-processes) — Definition and detailed examples
- [Ch 8: Stochastic Integration, §8.2](ch08_stochastic_integration.md) — Required property for integrands
- [Ch 10: SDEs, §10.1](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages) — Solutions to SDEs must be adapted
- [Ch 30: Foundations, §30.2](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous measure-theoretic treatment

**Related terms**: [Filtration](#glossary-filtration), Progressively measurable, [Predictable](#glossary-predictable), Non-anticipating strategy

---

### American Option {#glossary-american-option}

**Definition**: An option that can be exercised at any time before or at maturity $T$. The holder chooses the optimal stopping time $\tau \leq T$ to maximize value. Valuing American options requires solving an optimal stopping problem or free boundary PDE.

**Why it matters**: Most exchange-traded equity options are American. Early exercise is valuable for puts (when stock drops) and dividend-paying calls. American options are always worth at least as much as Europeans: $V_{\text{American}} \geq V_{\text{European}}$.

**Appears in**:
- [Ch 13: American Options, §13.1](ch13_american_options_early_exercise.md#section-13-1-early-exercise-problem) — Optimal stopping formulation
- [Ch 13: American Options, §13.2](ch13_american_options_early_exercise.md#section-13-2-exercise-boundary) — Free boundary PDE approach
- [Ch 17: FDM, §17.4](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-4-american-options-fdm) — Numerical solution via finite differences
- [Ch 26: Hedging, §26.3](ch26_hedging_backtests_execution.md#section-26-3-early-exercise-hedging) — Hedging challenges for Americans

**Related terms**: [European option](#glossary-european-option), Optimal stopping, Exercise boundary, Free boundary problem

---

### Arbitrage {#glossary-arbitrage}

**Definition**: A trading strategy with zero initial cost ($V_0 = 0$), no risk of loss ($V_T \geq 0$ almost surely), and positive probability of gain ($\mathbb{P}(V_T \gt 0) \gt 0$). Arbitrage represents a "money pump"—free money with no risk.

**Why it matters**: The no-arbitrage principle is the foundation of derivative pricing. The First Fundamental Theorem states that no arbitrage is equivalent to the existence of a risk-neutral measure. Arbitrage opportunities in practice are rare, small, and quickly eliminated by market forces.

**Appears in**:
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — No-arbitrage implies BS PDE
- [Ch 15: FTAP, §15.2](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-2-first-fundamental-theorem) — FTAP1: No arbitrage ⟺ ∃ risk-neutral measure
- [Ch 15: FTAP, §15.4](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-second-fundamental-theorem) — Connection to market completeness
- [Ch 22: Volatility Surface, §22.4](ch22_volatility_surface_engineering.md#section-22-4-arbitrage-constraints) — Constraints on implied volatility surface
- [Ch 29: Cross-Asset, §29.6](ch29_cross_asset_survey.md) — Arbitrage in XVA pricing

**Related terms**: [No-arbitrage](#glossary-no-arbitrage), [Risk-neutral measure](#glossary-risk-neutral-measure), [FTAP](#glossary-ftap), [Complete market](#glossary-complete-market)

---

### At-the-Money (ATM) {#glossary-at-the-money}

**Definition**: An option where the strike price $K$ equals (or is very close to) the current spot price $S$. Precisely, ATM forward means $K = F = Se^{rT}$ (forward price). Market convention often uses 50-delta as ATM.

**Why it matters**: ATM options have maximum gamma (convexity) and are most sensitive to changes in volatility. ATM implied volatility is the key reference point for the volatility surface. Desks quote ATM vol, then risk reversal and butterfly to describe the smile.

**Appears in**:
- [Ch 12: Greeks, §12.2](ch12_option_greeks_hedging_strategies.md) — ATM gamma is highest
- [Ch 22: Vol Surface, §22.1](ch22_volatility_surface_engineering.md#section-22-1-market-conventions) — ATM as reference point for surface
- [Ch 22: Vol Surface, §22.2](ch22_volatility_surface_engineering.md#section-22-2-smile-skew-dynamics) — ATM vol vs. smile shape
- [Ch 23: Calibration, §23.2](ch23_equity_model_calibration_playbooks.md#section-23-2-prioritizing-atm) — Weighting ATM options in calibration

**Related terms**: In-the-money, Out-of-the-money, [Volatility smile](#glossary-volatility-smile), [Delta](#glossary-delta)

---

## Letter B

### Bessel Process {#glossary-bessel-process}

**Definition**: The radial part of a multi-dimensional Brownian motion: $R_t = \\|W_t\\| = \sqrt{W_1^2 + \cdots + W_d^2}$ for $d$-dimensional Brownian motion $W_t \in \mathbb{R}^d$. It satisfies the SDE $dR_t = \frac{d-1}{2R_t}dt + d\widetilde{W}_t$ where $\widetilde{W}_t$ is a one-dimensional Brownian motion.

**Why it matters**: Bessel processes appear in the study of CIR processes (Heston volatility model), Asian option pricing, and as building blocks for more complex models. The dimension parameter determines whether the process can hit zero (only for $d=1,2$).

**Appears in**:
- [Ch 10: SDEs, §10.4](ch10_stochastic_differential_equations.md) — Bessel process as SDE example
- [Ch 21: Stochastic Vol, §21.2](ch21_stochastic_volatility_models.md#section-21-2-cir-vol-process) — Connection to CIR volatility
- [Ch 30: Foundations, §30.7](ch30_stochastic_calculus_probability_foundations_b.md) — Rigorous construction

**Related terms**: [CIR process](#glossary-cir-process), [Feller condition](#glossary-feller-condition), [Brownian motion](#glossary-brownian-motion)

---

### Black-Scholes Formula {#glossary-black-scholes-formula}

**Definition**: Closed-form solution for European call and put option prices under the Black-Scholes model:
$$C(S,K,T,r,\sigma) = S \cdot N(d_1) - K e^{-rT} \cdot N(d_2)$$
$$P(S,K,T,r,\sigma) = K e^{-rT} \cdot N(-d_2) - S \cdot N(-d_1)$$
where $d_1 = \frac{\ln(S/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}$ and $d_2 = d_1 - \sigma\sqrt{T}$.

**Why it matters**: Most important formula in quantitative finance. Despite its simplifying assumptions (constant volatility, no jumps), it's the market standard for quoting option prices. Every quant must know this formula by heart and be able to derive it.

**Appears in**:
- [Ch 11: Black-Scholes, §11.5](ch11_black_scholes_model_via_replication.md) — Derivation from PDE solution
- [Ch 12: Greeks, §12.1](ch12_option_greeks_hedging_strategies.md) — Greeks computed from formula
- [Ch 18: Calibration, §18.2](ch18_greeks_transform_methods_calibration.md#section-18-2-implied-volatility) — Inverting BS for implied vol
- [Ch 22: Vol Surface, §22.1](ch22_volatility_surface_engineering.md#section-22-1-market-conventions) — Using BS to quote options

**Related terms**: [Black-Scholes PDE](#glossary-black-scholes-pde), [Risk-neutral pricing](#glossary-risk-neutral-pricing), [Implied volatility](#glossary-implied-volatility), [Greeks](#glossary-greeks)

---

### Black-Scholes PDE {#glossary-black-scholes-pde}

**Definition**: The partial differential equation satisfied by European option values $V(S,t)$ under Black-Scholes assumptions:
$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS\frac{\partial V}{\partial S} - rV = 0$$
with terminal condition $V(S,T) = \text{Payoff}(S)$ and boundary conditions at $S=0$ and $S \to \infty$.

**Why it matters**: Most important PDE in quantitative finance. Derived from replication (delta hedging) or from risk-neutral pricing via Feynman-Kac. The PDE approach gives intuition: time decay (theta) + convexity (gamma) + drift at risk-free rate = discounting at risk-free rate.

**Appears in**:
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — Full derivation via replication
- [Ch 11: Black-Scholes, §11.4](ch11_black_scholes_model_via_replication.md) — Solution techniques
- [Ch 16: Feynman-Kac, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-feynman-kac-theorem) — Connection to risk-neutral expectation
- [Ch 17: FDM, §17.2](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-explicit-implicit-schemes) — Numerical solution methods

**Related terms**: [Black-Scholes formula](#glossary-black-scholes-formula), Replication, [Feynman-Kac](#glossary-feynman-kac), [Risk-neutral pricing](#glossary-risk-neutral-pricing)

---

### Brownian Motion (Wiener Process) {#glossary-brownian-motion}

**Definition**: A continuous-time stochastic process $W = (W_t)_{t \geq 0}$ with: (1) $W_0 = 0$, (2) independent increments: $W_t - W_s \perp \mathcal{F}_s$ for $t \gt s$, (3) normal increments: $W_t - W_s \sim N(0, t-s)$, and (4) continuous paths: $t \mapsto W_t(\omega)$ is continuous almost surely.

**Why it matters**: The fundamental building block of stochastic calculus and continuous-time finance. Models random fluctuations in stock prices, interest rates, and volatility. The $dW_t$ term in SDEs represents unpredictable random shocks. Quadratic variation $[W]_t = t$ is the key property distinguishing it from smooth functions.

**Appears in**:
- [Ch 7: Brownian Motion, §7.1](ch07_brownian_motion_path_properties.md#section-7-1-definition-and-construction-8-pages) — Definition and construction
- [Ch 7: Brownian Motion, §7.2](ch07_brownian_motion_path_properties.md#section-7-2-path-properties-10-pages) — Path properties (nowhere differentiable, quadratic variation)
- [Ch 8: Stochastic Integration, §8.1](ch08_stochastic_integration.md#section-8-1-why-we-need-stochastic-integrals-6-pages) — As integrator in Itô integral
- [Ch 9: Itô's Lemma, §9.1](ch09_ito_lemma_applications.md#section-9-1-itôs-lemma---one-dimension) — Driving randomness in SDEs
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — Models stock price randomness

**Related terms**: Wiener process, [Quadratic variation](#glossary-quadratic-variation), [Martingale](#glossary-martingale), [Itô integral](#glossary-ito-integral), Lévy characterization

---

## Letter C

### Càdlàg {#glossary-cadlag}

**Definition**: French acronym for "continu à droite, limite à gauche" meaning right-continuous with left limits. A function $f$ is càdlàg if: (1) $\lim_{s \downarrow t} f(s) = f(t)$ for all $t$ (right-continuous), and (2) $\lim_{s \uparrow t} f(s)$ exists for all $t$ (left limit exists). Allows jumps but only at countably many points.

**Why it matters**: Stock prices, order books, and jump processes are càdlàg—they can have sudden jumps but remain right-continuous. This is the natural function space for modeling financial time series with discrete events (trades, news, defaults). Much of stochastic process theory requires càdlàg paths.

**Appears in**:
- [Ch 1: Calculus Review, §1.2](ch01_calculus_review_functions.md#section-1-2-right-and-left-continuous-functions) — Definition and examples
- [Ch 5: Filtrations, §5.1](ch05_filtrations_information_adapted_processes.md#section-5-1-filtrations-as-information-flow) — Right-continuity of filtrations
- [Ch 19: Jump Diffusion, §19.2](ch19_poisson_processes_jump_diffusion_risk.md#section-19-2-jump-process-properties) — Jump processes are càdlàg
- [Ch 30: Foundations, §30.3](ch30_stochastic_calculus_probability_foundations_a.md) — Skorokhod space and càdlàg topology

**Related terms**: Right-continuous, Jump process, [Poisson process](#glossary-poisson-process)

---

### Calibration {#glossary-calibration}

**Definition**: The process of fitting model parameters to match observed market prices. Given model $M(\theta)$ with parameters $\theta$ and market prices $C_i^{\mathrm{mkt}}$, calibration solves:

$$
\min_{\theta} \sum_{i=1}^{n} w_i \left(C_i^{\mathrm{model}}(\theta) - C_i^{\mathrm{mkt}}\right)^2 + \mathrm{regularization}(\theta)
$$

Requires balancing goodness-of-fit with model stability and avoiding overfitting.

**Why it matters**: Without calibration, models can't price non-vanilla derivatives or compute hedges. Calibration is performed daily (or intraday) on trading desks. Poor calibration leads to mispricing and hedging errors. The art is choosing what to fit (liquid options), how to weight (ATM vs. OTM), and when to recalibrate.

**Appears in**:
- [Ch 18: Calibration, §18.3](ch18_greeks_transform_methods_calibration.md#section-18-3-calibration-basics) — Objective functions and weighting
- [Ch 21: Stochastic Vol, §21.4](ch21_stochastic_volatility_models.md#section-21-4-heston-calibration) — Calibrating Heston to vol surface
- [Ch 22: Vol Surface, §22.5](ch22_volatility_surface_engineering.md#section-22-5-svi-calibration) — SVI parameterization calibration
- [Ch 23: Equity Calibration, §23](ch23_equity_model_calibration_playbooks.md) — Full playbooks for production calibration
- [Ch 27: Validation, §27.3](ch27_model_validation_monitoring_governance.md) — Testing calibration stability

**Related terms**: [Implied volatility](#glossary-implied-volatility), Optimization, Regularization, Overfitting

---

### Call Option {#glossary-call-option}

**Definition**: A financial contract giving the holder the right (but not obligation) to **buy** an asset at strike price $K$ at maturity $T$ (European) or any time before $T$ (American). Payoff at exercise: $\max(S_T - K, 0)$ where $S_T$ is the spot price. The writer (seller) is obligated to sell if the holder exercises.

**Why it matters**: Foundational derivative instrument. Call values increase with spot price, time to maturity, and volatility, and decrease with strike price. Understanding call options is essential before studying more complex derivatives. Put-call parity links call and put prices.

**Appears in**:
- [Ch 11: Black-Scholes, §11.1](ch11_black_scholes_model_via_replication.md) — Payoff and basics
- [Ch 11: Black-Scholes, §11.5](ch11_black_scholes_model_via_replication.md) — Black-Scholes pricing formula
- [Ch 12: Greeks, §12.1](ch12_option_greeks_hedging_strategies.md) — Greeks for calls
- [Ch 15: FTAP, §15.4](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-pricing-calls-via-ftap) — Risk-neutral pricing of calls

**Related terms**: Put option, Strike price, [European option](#glossary-european-option), [American option](#glossary-american-option), Put-call parity

---

### Change of Measure {#glossary-change-of-measure}

**Definition**: Switching from one probability measure to another equivalent measure via the Radon-Nikodym derivative. If $\mathbb{Q} \sim \mathbb{P}$ (mutually absolutely continuous), then $\frac{d\mathbb{Q}}{d\mathbb{P}} = Z$ where $Z$ is a strictly positive random variable with $\mathbb{E}^{\mathbb{P}}[Z] = 1$. Expectations transform as: $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[Z \cdot X]$.

**Why it matters**: The core technique in risk-neutral pricing. Girsanov theorem allows changing the drift of Brownian motion by changing measure, transforming the physical measure $\mathbb{P}$ (with drift $\mu$) to the risk-neutral measure $\mathbb{Q}$ (with drift $r$). This makes discounted asset prices martingales under $\mathbb{Q}$, enabling pricing as discounted expectations.

**Appears in**:
- [Ch 3: Measure Theory, §3.4](ch03_measure_theory_probability_spaces.md) — Radon-Nikodym derivatives
- [Ch 14: Girsanov, §14.1](ch14_change_of_measure_girsanov.md#section-14-1-motivation-measure-change) — Motivation for measure change in finance
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-girsanov-theorem) — Girsanov theorem statement and proof
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-constructing-risk-neutral-measure) — Constructing risk-neutral measure
- [Ch 29: Cross-Asset, §29.4](ch29_cross_asset_survey.md) — Quanto option pricing via measure change

**Related terms**: [Girsanov theorem](#glossary-girsanov-theorem), [Risk-neutral measure](#glossary-risk-neutral-measure), [Radon-Nikodym derivative](#glossary-radon-nikodym), Equivalent measure

---

### CIR Process (Cox-Ingersoll-Ross) {#glossary-cir-process}

**Definition**: The stochastic process satisfying the SDE:
$$dV_t = \kappa(\theta - V_t)dt + \sigma \sqrt{V_t} dW_t$$
where $\kappa \gt 0$ is mean reversion speed, $\theta \gt 0$ is long-term mean, and $\sigma \gt 0$ is volatility. The square root ensures $V_t$ remains non-negative (under Feller condition $2\kappa\theta \geq \sigma^2$).

**Why it matters**: The CIR process is used to model interest rates (original purpose) and variance in the Heston stochastic volatility model. The mean reversion captures the empirical fact that rates and volatility tend to return to long-term averages. The Feller condition ensures variance stays strictly positive, preventing negative volatility.

**Appears in**:
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Definition and properties
- [Ch 21: Stochastic Vol, §21.2](ch21_stochastic_volatility_models.md#section-21-2-heston-variance-process) — Heston model uses CIR for variance
- [Ch 21: Stochastic Vol, §21.3](ch21_stochastic_volatility_models.md#section-21-3-feller-condition) — When does CIR stay positive?
- [Ch 30: Foundations, §30.6](ch30_stochastic_calculus_probability_foundations_b.md) — CIR as affine process

**Related terms**: [Heston model](#glossary-heston-model), [Mean reversion](#glossary-mean-reversion), [Feller condition](#glossary-feller-condition), [Ornstein-Uhlenbeck process](#glossary-ornstein-uhlenbeck)

---

### Complete Market {#glossary-complete-market}

**Definition**: A market where every contingent claim (derivative payoff) can be replicated by a self-financing trading strategy using traded assets. Equivalently, by the Second Fundamental Theorem, a complete market has a **unique** risk-neutral measure.

**Why it matters**: In complete markets, all derivatives have unique prices determined by no-arbitrage. The Black-Scholes model with one stock and one bond is complete. Real markets are incomplete (jumps, stochastic volatility, transaction costs), leading to non-unique prices and model risk. Completeness is the ideal but rarely holds in practice.

**Appears in**:
- [Ch 11: Black-Scholes, §11.6](ch11_black_scholes_model_via_replication.md) — Completeness in BS model
- [Ch 15: FTAP, §15.4](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-second-fundamental-theorem) — FTAP2: Complete ⟺ unique EMM
- [Ch 15: FTAP, §15.5](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-5-incomplete-markets) — What happens when markets are incomplete
- [Ch 21: Stochastic Vol, §21.1](ch21_stochastic_volatility_models.md#section-21-1-incompleteness) — Heston model is incomplete
- [Ch 26: Hedging, §26.4](ch26_hedging_backtests_execution.md#section-26-4-hedging-incomplete-markets) — Hedging in incomplete markets

**Related terms**: [FTAP](#glossary-ftap), Replication, [Risk-neutral measure](#glossary-risk-neutral-measure), Incomplete market

---

### Conditional Expectation {#glossary-conditional-expectation}

**Definition**: Given a random variable $X$ and a σ-algebra $\mathcal{G}$, the conditional expectation $\mathbb{E}[X|\mathcal{G}]$ is the $\mathcal{G}$-measurable random variable that is the best $L^2$ approximation to $X$ using only $\mathcal{G}$-information. Formally, it's the unique $\mathcal{G}$-measurable $Y$ satisfying $\mathbb{E}[Y \cdot \mathbb{1}_A] = \mathbb{E}[X \cdot \mathbb{1}_A]$ for all $A \in \mathcal{G}$.

**Why it matters**: The mathematical foundation of prediction, expectation given partial information, and martingales. Risk-neutral pricing is fundamentally $V_t = \mathbb{E}^{\mathbb{Q}}[e^{-r(T-t)} \text{Payoff} | \mathcal{F}_t]$. The tower property $\mathbb{E}[\mathbb{E}[X|\mathcal{G}]|\mathcal{H}] = \mathbb{E}[X|\mathcal{H}]$ is used constantly.

**Appears in**:
- [Ch 4: Conditional Expectation, §4.3](ch04_random_variables_conditional_expectation.md#section-4-3-conditional-expectation---definition-10-pages) — Rigorous definition and properties
- [Ch 4: Conditional Expectation, §4.4](ch04_random_variables_conditional_expectation.md) — Tower property and taking out what's known
- [Ch 6: Martingales, §6.1](ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples) — Martingale property uses conditional expectation
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-risk-neutral-pricing-formula) — Risk-neutral pricing formula
- [Ch 30: Foundations, §30.4](ch30_stochastic_calculus_probability_foundations_a.md) — Advanced properties

**Related terms**: [σ-algebra](#glossary-sigma-algebra), [Martingale](#glossary-martingale), [Tower property](#glossary-tower-property), [Filtration](#glossary-filtration)

---

## Letter D

### Delta (Δ) {#glossary-delta}

**Definition**: The first derivative of an option's value with respect to the underlying asset price: $\Delta = \frac{\partial V}{\partial S}$. For a European call under Black-Scholes, $\Delta_{\text{call}} = N(d_1)$; for a put, $\Delta_{\text{put}} = N(d_1) - 1 = -N(-d_1)$. Delta represents the hedge ratio: to hedge an option position, trade $\Delta$ units of the underlying.

**Why it matters**: Delta is the most important Greek—it tells you how much the option value changes when the stock moves $1. Delta hedging (holding $\Delta$ shares short for each option long) eliminates first-order price risk. Market makers continuously rebalance delta to stay hedged. Delta also approximates the probability of expiring in-the-money under the risk-neutral measure.

**Appears in**:
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — Delta hedging in PDE derivation
- [Ch 12: Greeks, §12.1](ch12_option_greeks_hedging_strategies.md) — Delta definition and hedging strategies
- [Ch 12: Greeks, §12.3](ch12_option_greeks_hedging_strategies.md) — Relationship with gamma
- [Ch 17: Monte Carlo, §17.5](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-5-pathwise-greeks) — Computing delta via pathwise method
- [Ch 26: Hedging, §26.2](ch26_hedging_backtests_execution.md#section-26-2-delta-hedging-practice) — Practical delta hedging on trading desks

**Related terms**: [Gamma](#glossary-gamma), [Vega](#glossary-vega), [Hedging](#glossary-hedging), [Greeks](#glossary-greeks), [Black-Scholes formula](#glossary-black-scholes-formula)

---

### Diffusion Coefficient {#glossary-diffusion-coefficient}

**Definition**: The coefficient $\sigma(X_t, t)$ multiplying the Brownian increment $dW_t$ in an SDE: $dX_t = \mu(X_t,t) dt + \sigma(X_t, t) dW_t$. It determines the instantaneous volatility (standard deviation) of the process: $\text{Var}(dX_t | \mathcal{F}_t) = \sigma^2(X_t, t) dt$.

**Why it matters**: The diffusion coefficient controls how much randomness enters the process. In geometric Brownian motion $dS = \mu S dt + \sigma S dW$, the diffusion $\sigma S$ makes volatility proportional to price level (constant percentage volatility). Local volatility models $\sigma(S,t)$ and stochastic volatility models allow time-varying and state-dependent diffusion.

**Appears in**:
- [Ch 10: SDEs, §10.1](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages) — Definition in SDE framework
- [Ch 10: SDEs, §10.2](ch10_stochastic_differential_equations.md) — Lipschitz and growth conditions on $\sigma$
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — Constant diffusion in BS model
- [Ch 21: Stochastic Vol, §21.2](ch21_stochastic_volatility_models.md#section-21-2-state-dependent-diffusion) — State-dependent diffusion in Heston
- [Ch 22: Local Vol, §22.3](ch22_volatility_surface_engineering.md#section-22-3-dupire-formula) — Recovering local volatility from option prices

**Related terms**: [Drift coefficient](#glossary-drift-coefficient), [SDE](#glossary-sde), [Geometric Brownian motion](#glossary-geometric-brownian-motion), [Volatility](#glossary-volatility)

---

### Doléans-Dade Exponential (Stochastic Exponential) {#glossary-doleans-dade-exponential}

**Definition**: For a stochastic process $X_t$, the stochastic exponential is the solution to $dZ_t = Z_t dX_t$ with $Z_0 = 1$. For Brownian motion with drift, $\mathcal{E}(X)_t = \exp\left(X_t - \frac{1}{2}[X]_t\right)$. Specifically, $\mathcal{E}(\lambda W)_t = e^{\lambda W_t - \lambda^2 t/2}$.

**Why it matters**: The stochastic exponential appears everywhere in stochastic calculus. It's the Radon-Nikodym density in Girsanov theorem for measure change. Geometric Brownian motion is a stochastic exponential. The $-\frac{1}{2}[X]_t$ correction term (Itô correction) is crucial—without it, the process wouldn't be a martingale. This extra term explains many phenomena in quantitative finance.

**Appears in**:
- [Ch 9: Itô's Lemma, §9.2](ch09_ito_lemma_applications.md) — Derivation and martingale property
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Solution to GBM as stochastic exponential
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-density-process) — Radon-Nikodym density as stochastic exponential
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-constructing-emm) — Constructing equivalent martingale measure
- [Ch 30: Foundations, §30.5](ch30_stochastic_calculus_probability_foundations_b.md) — General theory

**Related terms**: [Exponential martingale](#glossary-exponential-martingale), [Girsanov theorem](#glossary-girsanov-theorem), [Geometric Brownian motion](#glossary-geometric-brownian-motion), [Radon-Nikodym derivative](#glossary-radon-nikodym)

---

### Drift Coefficient {#glossary-drift-coefficient}

**Definition**: The coefficient $\mu(X_t, t)$ multiplying $dt$ in an SDE: $dX_t = \mu(X_t,t) dt + \sigma(X_t, t) dW_t$. It represents the instantaneous expected rate of change: $\mathbb{E}[dX_t | \mathcal{F}_t] = \mu(X_t, t) dt$. Intuitively, the drift is the direction and speed the process would move if there were no randomness.

**Why it matters**: In physical measure $\mathbb{P}$, stock drift is $\mu$ (actual expected return). In risk-neutral measure $\mathbb{Q}$, drift becomes $r$ (risk-free rate). Girsanov theorem changes drift without changing diffusion, transforming $dS = \mu S dt + \sigma S dW^{\mathbb{P}}$ to $dS = r S dt + \sigma S dW^{\mathbb{Q}}$. The key insight of Black-Scholes is that option prices don't depend on $\mu$—only on $r$ and $\sigma$.

**Appears in**:
- [Ch 10: SDEs, §10.1](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages) — Definition in SDE framework
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — Stock price drift under physical and risk-neutral measures
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-changing-drift) — Girsanov changes drift via measure change
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-risk-neutral-drift) — Why drift becomes $r$ under risk-neutral measure
- [Ch 26: Hedging, §26.1](ch26_hedging_backtests_execution.md#section-26-1-drift-doesnt-matter) — Why option prices don't depend on actual drift

**Related terms**: [Diffusion coefficient](#glossary-diffusion-coefficient), [SDE](#glossary-sde), [Girsanov theorem](#glossary-girsanov-theorem), [Risk-neutral measure](#glossary-risk-neutral-measure)

---

## Letter E

### European Option {#glossary-european-option}

**Definition**: An option that can only be exercised at maturity $T$, not before. The holder receives payoff $\max(S_T - K, 0)$ for a call or $\max(K - S_T, 0)$ for a put at time $T$. Value before maturity is the discounted expected payoff under the risk-neutral measure: $V_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\text{Payoff} | \mathcal{F}_t]$.

**Why it matters**: European options are simpler to price than American options—no optimal stopping problem, just compute an expectation. The Black-Scholes formula applies to European options. Most FX and index options are European; most equity options are American. European option pricing is the starting point for understanding all derivatives.

**Appears in**:
- [Ch 11: Black-Scholes, §11.1](ch11_black_scholes_model_via_replication.md) — Definition and payoff diagrams
- [Ch 11: Black-Scholes, §11.5](ch11_black_scholes_model_via_replication.md) — Closed-form pricing via Black-Scholes
- [Ch 13: American Options, §13.1](ch13_american_options_early_exercise.md#section-13-1-american-vs-european) — Comparison with American options
- [Ch 16: Feynman-Kac, §16.3](ch16_feynman_kac_computational_pricing.md#section-16-3-pricing-europeans) — Pricing via Feynman-Kac formula
- [Ch 17: Monte Carlo, §17.3](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-3-pricing-europeans-mc) — Monte Carlo pricing

**Related terms**: [American option](#glossary-american-option), [Call option](#glossary-call-option), Put option, [Black-Scholes formula](#glossary-black-scholes-formula)

---

### Exponential Martingale {#glossary-exponential-martingale}

**Definition**: The process $M_t = \exp(\lambda W_t - \frac{\lambda^2}{2}t)$ for a Brownian motion $W_t$ and constant $\lambda \in \mathbb{R}$. This is a martingale with $\mathbb{E}[M_t] = M_0 = 1$ for all $t$. The $-\frac{\lambda^2}{2}t$ term (Itô correction) is essential for the martingale property.

**Why it matters**: Exponential martingales are the Radon-Nikodym densities in Girsanov theorem, enabling measure change. They appear in option pricing (change to risk-neutral measure), importance sampling (variance reduction), and large deviations theory. Every quant must understand why the $-\frac{\lambda^2}{2}t$ correction is necessary and where it comes from (quadratic variation).

**Appears in**:
- [Ch 7: Brownian Motion, §7.4](ch07_brownian_motion_path_properties.md) — Definition and verification of martingale property
- [Ch 9: Itô's Lemma, §9.2](ch09_ito_lemma_applications.md) — Derivation using Itô's lemma
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-radon-nikodym-density) — As Radon-Nikodym density for measure change
- [Ch 17: Monte Carlo, §17.7](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-7-importance-sampling) — Use in importance sampling
- [Ch 30: Foundations, §30.5](ch30_stochastic_calculus_probability_foundations_b.md) — General theory and Novikov condition

**Related terms**: [Doléans-Dade exponential](#glossary-doleans-dade-exponential), [Martingale](#glossary-martingale), [Girsanov theorem](#glossary-girsanov-theorem), [Itô's lemma](#glossary-itos-lemma)

---

## Letter F

### Feller Condition {#glossary-feller-condition}

**Definition**: For the CIR process $dV_t = \kappa(\theta - V_t) dt + \sigma \sqrt{V_t} dW_t$, the Feller condition is $2\kappa\theta \geq \sigma^2$. When satisfied, the process stays strictly positive: $V_t \gt 0$ for all $t \gt 0$ almost surely (if $V_0 \gt 0$).  When violated, $V_t$ can hit zero with positive probability.

**Why it matters**: In the Heston stochastic volatility model, the variance process $V_t$ must stay positive (negative volatility is meaningless). The Feller condition ensures this. Real market volatility surfaces sometimes imply parameters violating Feller, forcing desks to use variance floors or absorbing boundaries at zero. Model risk arises when Feller is violated.

**Appears in**:
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Boundary behavior of CIR process
- [Ch 21: Heston Model, §21.3](ch21_stochastic_volatility_models.md#section-21-3-feller-condition-heston) — Ensuring positive variance in Heston
- [Ch 21: Heston Model, §21.4](ch21_stochastic_volatility_models.md#section-21-4-calibration-feller-violations) — What to do when calibration violates Feller
- [Ch 23: Calibration, §23.4](ch23_equity_model_calibration_playbooks.md#section-23-4-variance-floors) — Practical workarounds for Feller violations
- [Ch 27: Model Risk, §27.2](ch27_model_validation_monitoring_governance.md) — Model risk from boundary behavior

**Related terms**: [CIR process](#glossary-cir-process), [Heston model](#glossary-heston-model), [Mean reversion](#glossary-mean-reversion), [Stochastic volatility](#glossary-stochastic-volatility)

---

### Feynman-Kac Formula {#glossary-feynman-kac}

**Definition**: The connection between PDEs and expectations of stochastic processes. If $X_t$ satisfies $dX = \mu(X,t) dt + \sigma(X,t) dW$ and $V(x,t)$ solves the PDE:
$$\frac{\partial V}{\partial t} + \mu(x,t) \frac{\partial V}{\partial x} + \frac{1}{2}\sigma^2(x,t) \frac{\partial^2 V}{\partial x^2} - r V = 0$$
with $V(x,T) = g(x)$, then $V(x,t) = \mathbb{E}^{\mathbb{P}}\left[e^{-r(T-t)} g(X_T) \mid X_t = x\right]$.

**Why it matters**: Feynman-Kac bridges deterministic (PDE) and probabilistic (expectation) approaches to pricing. Every PDE problem can be solved via Monte Carlo by simulating the SDE and averaging payoffs. Every expectation can be computed by solving a PDE via finite differences. This duality is fundamental—choose the method (PDE or MC) based on dimensionality and path-dependence.

**Appears in**:
- [Ch 16: Feynman-Kac, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-feynman-kac-theorem) — Theorem statement and proof
- [Ch 16: Feynman-Kac, §16.3](ch16_feynman_kac_computational_pricing.md#section-16-3-black-scholes-connection) — Recovering Black-Scholes PDE from risk-neutral expectation
- [Ch 17: FDM vs MC, §17.1](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-pde-vs-expectation) — When to use PDE vs Monte Carlo
- [Ch 21: Heston, §21.5](ch21_stochastic_volatility_models.md#section-21-5-heston-pde) — Heston PDE from risk-neutral expectation
- [Ch 30: Foundations, §30.8](ch30_stochastic_calculus_probability_foundations_b.md) — Rigorous treatment and extensions

**Related terms**: [Black-Scholes PDE](#glossary-black-scholes-pde), [Risk-neutral pricing](#glossary-risk-neutral-pricing), [Monte Carlo](#glossary-monte-carlo), PDE

---

### Filtration {#glossary-filtration}

**Definition**: A filtration is an increasing family of σ-algebras, denoted by $\mathcal{F}_t$ for $t \geq 0$, with $\mathcal{F}_s \subseteq \mathcal{F}_t \subseteq \mathcal{F}$ for $s \leq t$. Intuitively, $\mathcal{F}_t$ represents all information available up to time $t$. As time progresses, information accumulates: we never forget what we learned. The natural filtration of a process $X$ is $\mathcal{F}_t^X = \sigma(X_s : s \leq t)$.

**Why it matters**: Filtrations formalize the concept of information flow in finance. Trading strategies must be adapted to the market filtration (use only available information). Martingales are defined relative to a filtration. Option pricing formulas $V_t = \mathbb{E}[\cdots | \mathcal{F}_t]$ condition on the filtration. Every stochastic process lives in a filtered probability space $(\Omega, \mathcal{F}, (\mathcal{F}_t), \mathbb{P})$.

**Appears in**:
- [Ch 5: Filtrations, §5.1](ch05_filtrations_information_adapted_processes.md#section-5-1-filtrations-as-information-flow) — Definition, intuition, and examples
- [Ch 5: Filtrations, §5.3](ch05_filtrations_information_adapted_processes.md) — Right-continuity and completeness (usual conditions)
- [Ch 6: Martingales, §6.1](ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples) — Martingales defined relative to filtration
- [Ch 8: Stochastic Integration, §8.2](ch08_stochastic_integration.md) — Integrands must be adapted to filtration
- [Ch 30: Foundations, §30.2](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous treatment of filtrations

**Related terms**: [σ-algebra](#glossary-sigma-algebra), [Adapted process](#glossary-adapted-process), [Martingale](#glossary-martingale), Natural filtration

---

### First Fundamental Theorem of Asset Pricing (FTAP1) {#glossary-ftap}

**Definition**: A market model admits no arbitrage if and only if there exists an equivalent martingale measure (EMM), i.e., a probability measure $\mathbb{Q} \sim \mathbb{P}$ under which discounted asset prices are martingales. Formally: No arbitrage $\Leftrightarrow$ $\exists \mathbb{Q} \sim \mathbb{P}$ such that $\frac{S_t}{B_t}$ is a $\mathbb{Q}$-martingale.

**Why it matters**: FTAP1 is the cornerstone of modern mathematical finance. It says pricing is equivalent to finding a risk-neutral measure. In complete markets (FTAP2), the EMM is unique and all derivatives have unique prices. In incomplete markets, there are multiple EMMs and derivative prices have bounds. The theorem transforms "no free lunch" into a powerful mathematical condition.

**Appears in**:
- [Ch 15: FTAP, §15.2](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-2-first-fundamental-theorem) — Statement, proof sketch, and intuition
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-constructing-emm) — Constructing the EMM via Girsanov
- [Ch 15: FTAP, §15.4](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-second-fundamental-theorem) — Connection to market completeness (FTAP2)
- [Ch 22: Vol Surface, §22.4](ch22_volatility_surface_engineering.md#section-22-4-arbitrage-constraints) — Arbitrage-free constraints on implied volatility
- [Ch 27: Model Validation, §27.1](ch27_model_validation_monitoring_governance.md) — Testing for arbitrage violations

**Related terms**: [Arbitrage](#glossary-arbitrage), [Risk-neutral measure](#glossary-risk-neutral-measure), Equivalent martingale measure, [Complete market](#glossary-complete-market), FTAP2

---

## Letter G

### Gamma (Γ) {#glossary-gamma}

**Definition**: The second derivative of an option's value with respect to the underlying asset price: $\Gamma = \frac{\partial^2 V}{\partial S^2}$. For a European call or put under Black-Scholes: $\Gamma = \frac{n(d_1)}{S \sigma \sqrt{T}}$ where $n$ is the standard normal PDF. Gamma measures the curvature of the option's value profile.

**Why it matters**: Gamma represents the risk that remains after delta hedging—the change in delta as the stock moves. High gamma means the hedge ratio changes rapidly, requiring frequent rebalancing. Gamma is highest for at-the-money options near expiry. Traders "scalp gamma" by dynamically hedging, profiting when realized volatility exceeds implied volatility. Positive gamma means you're long convexity (good when volatility is high).

**Appears in**:
- [Ch 12: Greeks, §12.2](ch12_option_greeks_hedging_strategies.md) — Definition, intuition, and hedging implications
- [Ch 12: Greeks, §12.4](ch12_option_greeks_hedging_strategies.md) — Gamma scalping strategies
- [Ch 17: Monte Carlo, §17.5](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-5-finite-difference-greeks) — Computing gamma via finite differences
- [Ch 18: Greeks, §18.3](ch18_greeks_transform_methods_calibration.md#section-18-3-second-order-greeks) — Computing gamma efficiently
- [Ch 26: Hedging, §26.3](ch26_hedging_backtests_execution.md#section-26-3-gamma-hedging) — Managing gamma risk on trading desks

**Related terms**: [Delta](#glossary-delta), [Vega](#glossary-vega), [Greeks](#glossary-greeks), [Hedging](#glossary-hedging), Realized volatility

---

### Geometric Brownian Motion (GBM) {#glossary-geometric-brownian-motion}

**Definition**: The stochastic process satisfying the SDE $dS_t = \mu S_t dt + \sigma S_t dW_t$ with solution:
$$S_t = S_0 \exp\left(\left(\mu - \frac{\sigma^2}{2}\right)t + \sigma W_t\right)$$
GBM is always positive (if $S_0 \gt 0$) and has lognormal distribution at any fixed time $t$: $\log(S_t/S_0) \sim N\left((\mu - \sigma^2/2)t, \sigma^2 t\right)$.

**Why it matters**: The Black-Scholes model assumes stock prices follow GBM. This captures two key properties: (1) returns are normally distributed (Central Limit Theorem motivation), and (2) stock prices can't go negative. GBM has constant percentage volatility—a $100 stock moving $1 has the same volatility as a $10 stock moving $0.10. This is reasonable for equities but fails for bonds (mean reversion) and volatility (stochastic).

**Appears in**:
- [Ch 9: Itô's Lemma, §9.3](ch09_ito_lemma_applications.md) — Derivation via Itô's lemma
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Solving the GBM SDE
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — GBM as stock price model in Black-Scholes
- [Ch 17: Monte Carlo, §17.2](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-simulating-gbm) — Simulating GBM paths
- [Ch 21: Stochastic Vol, §21.1](ch21_stochastic_volatility_models.md#section-21-1-limitations-gbm) — Why GBM fails (volatility smile/skew)

**Related terms**: [Brownian motion](#glossary-brownian-motion), [Black-Scholes model](#glossary-black-scholes-formula), Lognormal distribution, [Itô's lemma](#glossary-itos-lemma)

---

### Girsanov Theorem {#glossary-girsanov-theorem}

**Definition**: Let $W_t^{\mathbb{P}}$ be a Brownian motion under measure $\mathbb{P}$, and let $\lambda_t$ be an adapted process. Define the density process $Z_t = \exp\left(-\int_0^t \lambda_s dW_s - \frac{1}{2}\int_0^t \lambda_s^2 ds\right)$, then define measure $\mathbb{Q}$ so the density on $\mathcal{F}_t$ is $Z_t$. If $Z_t$ is a martingale (Novikov condition sufficient), then $W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \int_0^t \lambda_s ds$ is a $\mathbb{Q}$-Brownian motion.

**Why it matters**: Girsanov is the workhorse of risk-neutral pricing. It transforms $dS = \mu S dt + \sigma S dW^{\mathbb{P}}$ (physical measure, drift $\mu$) into $dS = r S dt + \sigma S dW^{\mathbb{Q}}$ (risk-neutral measure, drift $r$) by choosing $\lambda = (\mu-r)/\sigma$ (market price of risk). This makes discounted stock prices $S_t/B_t$ martingales under $\mathbb{Q}$, enabling pricing via discounted expectations. "Change the drift, not the diffusion."

**Appears in**:
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-girsanov-theorem-statement) — Theorem statement, proof, and intuition
- [Ch 14: Girsanov, §14.3](ch14_change_of_measure_girsanov.md#section-14-3-market-price-risk) — Application to stock price model
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-constructing-emm-girsanov) — Using Girsanov to construct risk-neutral measure
- [Ch 21: Heston, §21.5](ch21_stochastic_volatility_models.md#section-21-5-girsanov-multivariate) — Multivariate Girsanov for stochastic volatility
- [Ch 29: Cross-Asset, §29.4](ch29_cross_asset_survey.md) — Measure change for quanto options

**Related terms**: [Change of measure](#glossary-change-of-measure), [Risk-neutral measure](#glossary-risk-neutral-measure), [Radon-Nikodym derivative](#glossary-radon-nikodym), Market price of risk, Novikov condition

---

### Greeks {#glossary-greeks}

**Definition**: Sensitivities of an option's value to various parameters. The main Greeks are:
- **Delta (Δ)**: $\frac{\partial V}{\partial S}$ (spot sensitivity)
- **Gamma (Γ)**: $\frac{\partial^2 V}{\partial S^2}$ (delta sensitivity)
- **Vega (ν)**: $\frac{\partial V}{\partial \sigma}$ (volatility sensitivity)
- **Theta (Θ)**: $\frac{\partial V}{\partial t}$ (time decay)
- **Rho (ρ)**: $\frac{\partial V}{\partial r}$ (rate sensitivity)

**Why it matters**: Greeks quantify risk exposures and guide hedging strategies. Delta hedging eliminates first-order spot risk. Gamma measures how often you must rebalance delta hedges. Vega quantifies volatility risk (often the largest P&L driver for options). Theta shows time decay (options lose value as expiry approaches, all else equal). Market makers manage portfolios of Greeks, not individual options.

**Appears in**:
- [Ch 12: Greeks & Hedging, §12](ch12_option_greeks_hedging_strategies.md) — Full treatment of all Greeks
- [Ch 17: Monte Carlo, §17.5](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-5-computing-greeks-mc) — Computing Greeks via Monte Carlo (pathwise, LR, finite difference)
- [Ch 18: Greeks & Calibration, §18.1](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-advanced) — Advanced techniques (adjoint, AAD)
- [Ch 26: Hedging, §26.2](ch26_hedging_backtests_execution.md#section-26-2-greek-based-hedging) — Hedging strategies using Greeks
- [Ch 27: Model Risk, §27.4](ch27_model_validation_monitoring_governance.md) — Model dependence of Greeks

**Related terms**: [Delta](#glossary-delta), [Gamma](#glossary-gamma), [Vega](#glossary-vega), Theta, [Hedging](#glossary-hedging)

---

## Letter H

### Hedging {#glossary-hedging}

**Definition**: Reducing or eliminating the risk of a position by taking offsetting positions in related instruments. Delta hedging holds $\Delta$ shares opposite to an option position. Gamma hedging uses options to offset gamma exposure. Vega hedging manages volatility risk. Perfect hedging (zero risk) is only possible in complete markets; real markets are incomplete.

**Why it matters**: Hedging is how market makers manage risk. Without hedging, option positions are highly risky. Delta hedging is continuous rebalancing to maintain neutrality to spot moves. Hedging errors arise from discrete rebalancing, transaction costs, and model misspecification. P&L from hedging is the difference between realized and implied volatility.

**Appears in**:
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — Delta hedging in PDE derivation
- [Ch 12: Greeks & Hedging, §12](ch12_option_greeks_hedging_strategies.md) — Hedging strategies for all Greeks
- [Ch 26: Hedging & Execution, §26](ch26_hedging_backtests_execution.md) — Practical hedging on trading desks
- [Ch 27: Model Validation, §27.3](ch27_model_validation_monitoring_governance.md) — Testing hedge performance

**Related terms**: [Delta](#glossary-delta), [Gamma](#glossary-gamma), [Vega](#glossary-vega), [Greeks](#glossary-greeks), Replication

---

### Heston Model {#glossary-heston-model}

**Definition**: A stochastic volatility model where both spot $S_t$ and variance $V_t$ follow correlated SDEs:
$$dS_t = r S_t dt + \sqrt{V_t} S_t dW_t^S$$
$$dV_t = \kappa(\theta - V_t) dt + \sigma_v \sqrt{V_t} dW_t^V$$
with $\text{Corr}(dW^S, dW^V) = \rho$. Parameters: $\kappa$ (mean reversion speed), $\theta$ (long-term variance), $\sigma_v$ (vol-of-vol), $\rho$ (leverage effect).

**Why it matters**: Heston is the workhorse model for stochastic volatility. It captures volatility smile/skew, has a closed-form characteristic function (fast pricing via Fourier), and models leverage effect ($\rho \lt 0$: stock down → vol up). Widely used for pricing exotic options and managing vega risk. Calibrating Heston to market quotes is a daily task on vol desks.

**Appears in**:
- [Ch 21: Stochastic Volatility, §21.2](ch21_stochastic_volatility_models.md#section-21-2-heston-model) — Model definition and properties
- [Ch 21: Stochastic Volatility, §21.4](ch21_stochastic_volatility_models.md#section-21-4-heston-calibration) — Calibration to volatility surface
- [Ch 21: Stochastic Volatility, §21.5](ch21_stochastic_volatility_models.md#section-21-5-characteristic-function) — Closed-form characteristic function
- [Ch 23: Calibration, §23.3](ch23_equity_model_calibration_playbooks.md#section-23-3-heston-calibration-playbook) — Production calibration playbook

**Related terms**: [Stochastic volatility](#glossary-stochastic-volatility), [CIR process](#glossary-cir-process), [Feller condition](#glossary-feller-condition), [Leverage effect](#glossary-leverage-effect), [Volatility smile](#glossary-volatility-smile)

---

## Letter I

### Implied Volatility {#glossary-implied-volatility}

**Definition**: The volatility $\sigma_{\text{impl}}$ that, when plugged into the Black-Scholes formula, matches the observed market price. Solve $V_{\text{BS}}(S, K, T, r, \sigma_{\text{impl}}) = V_{\text{market}}$ for $\sigma_{\text{impl}}$ using root-finding (Newton-Raphson). Implied vol is the market's quoted price for options—not a prediction of future realized vol, but a trading price.

**Why it matters**: Options are quoted in implied vol, not dollar prices. The volatility surface $\sigma_{\text{impl}}(K,T)$ shows how implied vol varies with strike and maturity. Violations of Black-Scholes (stochastic vol, jumps) create volatility smile/skew. Traders think in terms of "cheap" or "rich" implied vol relative to expected realized vol.

**Appears in**:
- [Ch 18: Calibration, §18.2](ch18_greeks_transform_methods_calibration.md#section-18-2-implied-volatility) — Inverting Black-Scholes to get implied vol
- [Ch 22: Volatility Surface, §22.2](ch22_volatility_surface_engineering.md#section-22-2-implied-vol-surface) — Structure of the volatility surface
- [Ch 22: Volatility Surface, §22.3](ch22_volatility_surface_engineering.md#section-22-3-volatility-smile) — Smile and skew patterns
- [Ch 23: Calibration, §23.2](ch23_equity_model_calibration_playbooks.md#section-23-2-fitting-to-implied-vols) — Calibrating models to implied vols

**Related terms**: [Volatility](#glossary-volatility), [Black-Scholes formula](#glossary-black-scholes-formula), [Volatility smile](#glossary-volatility-smile), [Volatility surface](#glossary-volatility-surface), [Calibration](#glossary-calibration)

---

### Itô Integral {#glossary-ito-integral}

**Definition**: The stochastic integral $\int_0^t X_s dW_s$ of an adapted process $X_s$ with respect to Brownian motion $W_s$. Defined first for simple processes via left-endpoint Riemann sums: $\sum X_{t_i}(W_{t_{i+1}} - W_{t_i})$, then extended to general adapted processes in $L^2$ via $L^2$ convergence.

**Why it matters**: The Itô integral is the foundation of continuous-time finance. It represents cumulative gains from a trading strategy $X_s$ (shares held) as the stock price (Brownian motion) evolves. Key properties: (1) martingale property $\mathbb{E}[\int X dW] = 0$, (2) Itô isometry $\mathbb{E}[(\int X dW)^2] = \mathbb{E}[\int X^2 ds]$, (3) quadratic variation $[\int X dW]_t = \int X_s^2 ds$. Without Itô integration, we can't define SDEs or Itô's lemma.

**Appears in**:
- [Ch 8: Stochastic Integration, §8.2](ch08_stochastic_integration.md) — Construction for simple processes
- [Ch 8: Stochastic Integration, §8.3](ch08_stochastic_integration.md) — Extension to $L^2$ processes
- [Ch 8: Stochastic Integration, §8.4](ch08_stochastic_integration.md) — Martingale property and Itô isometry
- [Ch 9: Itô's Lemma, §9.1](ch09_ito_lemma_applications.md) — Basis for Itô's lemma
- [Ch 30: Foundations, §30.5](ch30_stochastic_calculus_probability_foundations_b.md) — Rigorous construction

**Related terms**: [Brownian motion](#glossary-brownian-motion), [Adapted process](#glossary-adapted-process), [Martingale](#glossary-martingale), [Itô's lemma](#glossary-itos-lemma), [Quadratic variation](#glossary-quadratic-variation)

---

### Itô's Lemma {#glossary-itos-lemma}

**Definition**: The fundamental theorem of stochastic calculus—the chain rule for stochastic processes. For $f(x,t)$ twice differentiable in $x$ and once in $t$, and $X_t$ satisfying $dX_t = \mu_t dt + \sigma_t dW_t$:
$$df(X_t, t) = \left(\frac{\partial f}{\partial t} + \mu_t \frac{\partial f}{\partial x} + \frac{1}{2}\sigma_t^2 \frac{\partial^2 f}{\partial x^2}\right)dt + \sigma_t \frac{\partial f}{\partial x} dW_t$$

**Why it matters**: Itô's lemma is the most important tool in stochastic calculus. The extra term $\frac{1}{2}\sigma^2 f_{xx}$ (from quadratic variation $(dW)^2 = dt$) is what makes stochastic calculus different from ordinary calculus. Used to: derive Black-Scholes PDE, solve SDEs (change variables), compute option sensitivities (Greeks), derive stochastic exponentials. Every quant must know this formula cold.

**Appears in**:
- [Ch 9: Itô's Lemma, §9.1](ch09_ito_lemma_applications.md) — Statement, derivation, and intuition
- [Ch 9: Itô's Lemma, §9.2-9.4](ch09_ito_lemma_applications.md) — Applications (exponentials, GBM, products, quotients)
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — Deriving Black-Scholes PDE via Itô
- [Ch 16: Feynman-Kac, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-derivation) — Connection to PDEs
- [Ch 30: Foundations, §30.6](ch30_stochastic_calculus_probability_foundations_b.md) — Rigorous proof

**Related terms**: [Itô integral](#glossary-ito-integral), [Quadratic variation](#glossary-quadratic-variation), [SDE](#glossary-sde), [Black-Scholes PDE](#glossary-black-scholes-pde), [Geometric Brownian motion](#glossary-geometric-brownian-motion)

---

## Letter L-M

### Leverage Effect {#glossary-leverage-effect}

**Definition**: The empirical observation that equity volatility increases when stock prices fall (negative correlation between returns and volatility changes). In the Heston model, this is captured by $\rho \lt 0$: $\text{Corr}(dW^S, dW^V) \lt 0$ where $W^S$ drives spot and $W^V$ drives variance.

**Why it matters**: The leverage effect creates volatility skew—OTM puts are more expensive (higher implied vol) than OTM calls. Two explanations: (1) financial leverage increases as equity value falls (debt/equity ratio rises), (2) investor risk aversion rises in downturns. Modeling the leverage effect is essential for pricing downside protection (puts) and managing skew risk.

**Appears in**:
- [Ch 21: Stochastic Vol, §21.2](ch21_stochastic_volatility_models.md#section-21-2-leverage-effect) — Modeling in Heston
- [Ch 22: Vol Surface, §22.2](ch22_volatility_surface_engineering.md#section-22-2-volatility-skew) — Skew from leverage effect
- [Ch 24: Time Series, §24.4](ch24_timeseries_ml_volatility.md#section-24-4-garch-leverage) — GARCH models with leverage effect

**Related terms**: [Heston model](#glossary-heston-model), Volatility skew, [Stochastic volatility](#glossary-stochastic-volatility), Correlation

---

### Local Volatility {#glossary-local-volatility}

**Definition**: A deterministic state-and-time-dependent volatility function $\sigma_{\text{loc}}(S,t)$ such that $dS_t = r S_t dt + \sigma_{\text{loc}}(S_t, t) S_t dW_t$ reproduces all observed European option prices. Dupire's formula computes $\sigma_{\text{loc}}$ from the volatility surface: $\sigma_{\text{loc}}^2(K,T) = \frac{\partial_T C + rK \partial_K C}{\frac{1}{2}K^2 \partial_{KK} C}$.

**Why it matters**: Local vol is a complete model—it perfectly fits the observed volatility surface (all strikes and maturities). However, it has serious limitations: (1) implied vol of forward-starting options is wrong (forward smile is too flat), (2) vega hedging performance is poor, (3) dynamics don't match reality (realized vol depends on spot level, not time). Still used as a benchmark and for exotic pricing.

**Appears in**:
- [Ch 22: Vol Surface, §22.3](ch22_volatility_surface_engineering.md#section-22-3-dupire-formula) — Dupire's formula and local vol construction
- [Ch 22: Vol Surface, §22.5](ch22_volatility_surface_engineering.md#section-22-5-local-vs-stochastic-vol) — Comparison with stochastic vol
- [Ch 23: Calibration, §23.4](ch23_equity_model_calibration_playbooks.md#section-23-4-local-vol-calibration) — Calibrating local vol models

**Related terms**: Dupire's formula, [Volatility surface](#glossary-volatility-surface), [Stochastic volatility](#glossary-stochastic-volatility), [Implied volatility](#glossary-implied-volatility)

---

### Martingale {#glossary-martingale}

**Definition**: A stochastic process $(M_t, \mathcal{F}_t)$ adapted to a filtration such that: (1) $\mathbb{E}[|M_t|] \lt \infty$ for all $t$, and (2) $\mathbb{E}[M_t | \mathcal{F}_s] = M_s$ for all $s \leq t$ (fair game property). Intuitively: the best prediction of future values is the current value—no predictable drift.

**Why it matters**: Martingales are the mathematical essence of "fair games" and "efficient markets." In risk-neutral pricing, discounted asset prices are martingales: $e^{-rt} S_t$ is a $\mathbb{Q}$-martingale. This makes option pricing $V_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\text{Payoff} | \mathcal{F}_t]$. Brownian motion is a martingale. Itô integrals are martingales. The First Fundamental Theorem of Asset Pricing states: no arbitrage ⟺ existence of a martingale measure.

**Appears in**:
- [Ch 6: Martingales, §6.1](ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples) — Definition, examples, and intuition
- [Ch 6: Martingales, §6.2](ch06_martingales_fair_games.md) — Properties (tower property, stopping times)
- [Ch 7: Brownian Motion, §7.3](ch07_brownian_motion_path_properties.md) — Brownian motion as martingale
- [Ch 8: Stochastic Integration, §8.4](ch08_stochastic_integration.md) — Itô integrals are martingales
- [Ch 15: FTAP, §15.2](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-2-ftap1) — Martingale measures and no-arbitrage

**Related terms**: Submartingale, Supermartingale, [Filtration](#glossary-filtration), [Risk-neutral measure](#glossary-risk-neutral-measure), Optional stopping theorem

---

### Mean Reversion {#glossary-mean-reversion}

**Definition**: The tendency of a process to return to a long-term average level $\theta$. The Ornstein-Uhlenbeck process $dX_t = \kappa(\theta - X_t) dt + \sigma dW_t$ exhibits mean reversion with speed $\kappa$: when $X_t \gt \theta$, the drift is negative (pulls down); when $X_t \lt \theta$, the drift is positive (pulls up).

**Why it matters**: Interest rates, volatility, and commodity prices exhibit mean reversion—they don't drift to infinity. The CIR process (Heston variance) and Vasicek model (interest rates) are mean-reverting. Mean reversion speed $\kappa$ determines how quickly the process returns to $\theta$: half-life is $\ln(2)/\kappa$. Without mean reversion, variance or rates could drift to unrealistic levels.

**Appears in**:
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Ornstein-Uhlenbeck process
- [Ch 10: SDEs, §10.4](ch10_stochastic_differential_equations.md) — CIR process mean reversion
- [Ch 21: Heston, §21.2](ch21_stochastic_volatility_models.md#section-21-2-mean-reversion-variance) — Mean reversion in Heston variance
- [Ch 24: Time Series, §24.2](ch24_timeseries_ml_volatility.md#section-24-2-ar-mean-reversion) — Mean reversion in time series

**Related terms**: [Ornstein-Uhlenbeck process](#glossary-ornstein-uhlenbeck), [CIR process](#glossary-cir-process), [Heston model](#glossary-heston-model)

---

### Monte Carlo Simulation {#glossary-monte-carlo}

**Definition**: A numerical method for computing expectations $\mathbb{E}[f(X)]$ by generating $N$ random samples $X^{(1)}, \ldots, X^{(N)}$ and averaging: $\mathbb{E}[f(X)] \approx \frac{1}{N}\sum_{i=1}^N f(X^{(i)})$. For option pricing: simulate paths $S_t^{(i)}$ under risk-neutral measure, compute payoffs, discount, and average. Error scales as $O(1/\sqrt{N})$ (Monte Carlo convergence rate).

**Why it matters**: Monte Carlo is the universal method for pricing derivatives—works for any dimensionality (multiple underlyings), any path-dependence (Asian, lookback, barriers), and any model (Heston, jumps, local vol). The $O(1/\sqrt{N})$ convergence is independent of dimension (curse of dimensionality doesn't apply). Variance reduction techniques (antithetic, control variates, importance sampling) speed up convergence. Essential for exotics and XVA.

**Appears in**:
- [Ch 17: Numerical Methods, §17.3](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-3-monte-carlo-basics) — Monte Carlo basics and convergence
- [Ch 17: Numerical Methods, §17.4](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-4-variance-reduction) — Variance reduction techniques
- [Ch 17: Numerical Methods, §17.5](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-5-greeks-mc) — Computing Greeks via Monte Carlo
- [Ch 28: Portfolio Risk, §28.3](ch28_portfolio_risk_and_scenario_engine.md) — Monte Carlo for VaR
- [Ch 29: Cross-Asset, §29.5](ch29_cross_asset_survey.md) — Monte Carlo for XVA

**Related terms**: Variance reduction, Antithetic variates, Importance sampling, Quasi-Monte Carlo

---

## Letter N-O

### No-Arbitrage {#glossary-no-arbitrage}

**Definition**: The absence of arbitrage opportunities—no trading strategy with zero initial cost, no risk of loss, and positive probability of gain. Formally: no portfolio $V$ with $V_0 = 0$, $V_T \geq 0$ a.s., and $\mathbb{P}(V_T \gt 0) \gt 0$. Equivalent to: law of one price (identical payoffs have identical prices).

**Why it matters**: No-arbitrage is the fundamental principle of derivatives pricing. The First Fundamental Theorem: no arbitrage ⟺ existence of risk-neutral measure. In practice, arbitrage opportunities are rare, small, and fleeting—markets are approximately arbitrage-free. Violating no-arbitrage constraints (e.g., butterfly spreads negative) leads to model mis-specification.

**Appears in**:
- [Ch 11: Black-Scholes, §11.3](ch11_black_scholes_model_via_replication.md) — No-arbitrage implies Black-Scholes PDE
- [Ch 15: FTAP, §15.2](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-2-ftap1) — First Fundamental Theorem (no arbitrage ⟺ EMM exists)
- [Ch 22: Vol Surface, §22.4](ch22_volatility_surface_engineering.md#section-22-4-arbitrage-constraints) — No-arbitrage constraints on volatility surface
- [Ch 27: Model Validation, §27.1](ch27_model_validation_monitoring_governance.md) — Testing for arbitrage in models

**Related terms**: [Arbitrage](#glossary-arbitrage), [FTAP](#glossary-ftap), [Risk-neutral measure](#glossary-risk-neutral-measure), [Complete market](#glossary-complete-market)

---

### Ornstein-Uhlenbeck Process {#glossary-ornstein-uhlenbeck}

**Definition**: The mean-reverting SDE $dX_t = \kappa(\theta - X_t) dt + \sigma dW_t$ with explicit solution:
$$X_t = \theta + (X_0 - \theta)e^{-\kappa t} + \sigma \int_0^t e^{-\kappa(t-s)} dW_s$$
Stationary distribution (as $t \to \infty$): $X_t \sim N(\theta, \sigma^2/(2\kappa))$.

**Why it matters**: The O-U process is the simplest mean-reverting model, used for interest rates (Vasicek model) and pairs trading strategies. Half-life of mean reversion is $\ln(2)/\kappa$. Unlike geometric Brownian motion (which drifts), O-U reverts to $\theta$. The process can go negative, which is fine for rates or spreads but not for prices or volatility.

**Appears in**:
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Definition and solution
- [Ch 21: Stochastic Vol, §21.1](ch21_stochastic_volatility_models.md#section-21-1-mean-reversion-models) — Comparison with CIR
- [Ch 24: Time Series, §24.3](ch24_timeseries_ml_volatility.md#section-24-3-ar1-as-discrete-ou) — Connection to AR(1)

**Related terms**: [Mean reversion](#glossary-mean-reversion), [CIR process](#glossary-cir-process), Vasicek model, [SDE](#glossary-sde)

---

## Letter P-Q

### Poisson Process {#glossary-poisson-process}

**Definition**: A counting process $N_t$ (number of events by time $t$) with rate $\lambda \gt 0$ such that: (1) $N_0 = 0$, (2) independent increments, (3) $N_t - N_s \sim \text{Pois}(\lambda(t-s))$ for $t \gt s$, and (4) $\mathbb{P}(N_t - N_s = k) = \frac{(\lambda(t-s))^k}{k!} e^{-\lambda(t-s)}$. Compensated Poisson $M_t = N_t - \lambda t$ is a martingale.

**Why it matters**: Poisson processes model discrete random events: defaults, jumps in stock prices, trade arrivals. Jump-diffusion models combine Brownian motion (continuous small moves) with Poisson jumps (rare large moves): $dS = \mu S dt + \sigma S dW + S dJ \cdot dN$. Merton model uses jump-diffusion for equities. Credit models use Poisson for default times.

**Appears in**:
- [Ch 19: Jump Diffusion, §19.1](ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-poisson-process) — Definition and properties
- [Ch 19: Jump Diffusion, §19.2](ch19_poisson_processes_jump_diffusion_risk.md#section-19-2-jump-diffusion-model) — Merton jump-diffusion model
- [Ch 20: Credit Risk, §20.2](ch20_jump_diffusion_equity_derivatives.md#section-20-2-default-intensity) — Poisson default times
- [Ch 30: Foundations, §30.7](ch30_stochastic_calculus_probability_foundations_b.md) — Poisson as Lévy process

**Related terms**: Jump-diffusion, Merton model, Lévy process, Compensated Poisson

---

### Predictable Process {#glossary-predictable}

**Definition**: A stochastic process that is "left-continuous adapted"—roughly, $X_t$ is determined by information available just before time $t$. Formally, $X$ is predictable if it's measurable with respect to the predictable σ-algebra generated by left-continuous adapted processes.

**Why it matters**: In stochastic integration, the integrand being predictable ensures the integral is well-defined and has nice properties. Trading strategies should be predictable (decide position before price changes). The optional stopping theorem requires integrands to be predictable. More restrictive than adapted but important for technical reasons in stochastic calculus.

**Appears in**:
- [Ch 5: Filtrations, §5.2](ch05_filtrations_information_adapted_processes.md) — Definition and examples
- [Ch 6: Martingales, §6.2](ch06_martingales_fair_games.md) — Role in optional stopping theorem
- [Ch 8: Stochastic Integration, §8.2](ch08_stochastic_integration.md) — Integrand requirements
- [Ch 30: Foundations, §30.3](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous treatment

**Related terms**: [Adapted process](#glossary-adapted-process), [Filtration](#glossary-filtration), Progressively measurable

---

### Quadratic Variation {#glossary-quadratic-variation}

**Definition**: For a stochastic process $X_t$, the quadratic variation at time $t$ can be written as $\langle X \rangle_t = \lim_{\|\Pi\| \to 0} \sum (X_{t_{i+1}} - X_{t_i})^2$ (limit in probability as partition $\Pi$ gets finer). For Brownian motion, $\langle W \rangle_t = t$. For an Itô process $X_t = \int \mu_s ds + \int \sigma_s dW_s$, the quadratic variation is $\langle X \rangle_t = \int \sigma_s^2 ds$ (only the stochastic part contributes).

**Why it matters**: Quadratic variation is the fundamental property distinguishing stochastic processes from smooth functions. For smooth functions, quadratic variation is zero; for Brownian motion, it's $t$. The $\frac{1}{2}f''$ term in Itô's lemma comes from $(dX)^2 = \sigma^2 dt$ (quadratic variation). Realized volatility is computed from quadratic variation of returns. The multiplication table $(dW)^2 = dt$, $(dW)(dt) = 0$, $(dt)^2 = 0$ follows from quadratic variation.

**Appears in**:
- [Ch 7: Brownian Motion, §7.2](ch07_brownian_motion_path_properties.md) — Quadratic variation of Brownian motion
- [Ch 8: Stochastic Integration, §8.4](ch08_stochastic_integration.md) — Quadratic variation of Itô integral
- [Ch 9: Itô's Lemma, §9.1](ch09_ito_lemma_applications.md) — Role in Itô's lemma derivation
- [Ch 24: Realized Vol, §24.3](ch24_timeseries_ml_volatility.md#section-24-3-realized-variance) — Computing realized volatility from quadratic variation

**Related terms**: [Brownian motion](#glossary-brownian-motion), [Itô's lemma](#glossary-itos-lemma), Variation, Realized volatility

---

## Letter R

### Radon-Nikodym Derivative {#glossary-radon-nikodym}

**Definition**: If $\mathbb{Q}$ is absolutely continuous w.r.t. $\mathbb{P}$ (written $\mathbb{Q} \ll \mathbb{P}$), the Radon-Nikodym derivative $Z = \frac{d\mathbb{Q}}{d\mathbb{P}}$ is the random variable satisfying $\mathbb{Q}(A) = \mathbb{E}^{\mathbb{P}}[Z \cdot \mathbb{1}_A]$ for all events $A$. Equivalently, $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[Z \cdot X]$ for all random variables $X$.

**Why it matters**: The Radon-Nikodym derivative is how we change probability measures. In Girsanov theorem, $Z_t = \exp(-\int \lambda_s dW_s - \frac{1}{2}\int \lambda_s^2 ds)$ is the density changing from physical measure $\mathbb{P}$ to risk-neutral measure $\mathbb{Q}$. Every change of measure in finance uses Radon-Nikodym derivatives. The density $Z$ must be strictly positive and have expectation 1.

**Appears in**:
- [Ch 3: Measure Theory, §3.4](ch03_measure_theory_probability_spaces.md) — Radon-Nikodym theorem
- [Ch 14: Girsanov, §14.2](ch14_change_of_measure_girsanov.md#section-14-2-density-process) — Density process in Girsanov
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-constructing-density) — Constructing risk-neutral measure density
- [Ch 30: Foundations, §30.4](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous treatment

**Related terms**: [Change of measure](#glossary-change-of-measure), [Girsanov theorem](#glossary-girsanov-theorem), Equivalent measure, [Risk-neutral measure](#glossary-risk-neutral-measure)

---

### Risk-Neutral Measure (ℚ) {#glossary-risk-neutral-measure}

**Definition**: A probability measure $\mathbb{Q}$ equivalent to the physical measure $\mathbb{P}$ (i.e., $\mathbb{Q} \sim \mathbb{P}$) under which discounted asset prices are martingales: $e^{-rt} S_t$ is a $\mathbb{Q}$-martingale. Under $\mathbb{Q}$, all assets have expected return equal to the risk-free rate $r$. Option price: $V_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\text{Payoff} | \mathcal{F}_t]$.

**Why it matters**: The risk-neutral measure is the cornerstone of derivatives pricing. Switching to $\mathbb{Q}$ makes pricing equivalent to computing discounted expectations—no need to know actual expected returns or investors' risk preferences! The First Fundamental Theorem: no arbitrage ⟺ $\mathbb{Q}$ exists. In complete markets, $\mathbb{Q}$ is unique. Girsanov theorem constructs $\mathbb{Q}$ by changing the drift from $\mu$ to $r$.

**Appears in**:
- [Ch 11: Black-Scholes, §11.4](ch11_black_scholes_model_via_replication.md) — Risk-neutral pricing in Black-Scholes
- [Ch 14: Girsanov, §14.3](ch14_change_of_measure_girsanov.md#section-14-3-constructing-risk-neutral-measure) — Constructing $\mathbb{Q}$ via Girsanov
- [Ch 15: FTAP, §15.2](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-2-ftap1) — FTAP: no arbitrage ⟺ $\mathbb{Q}$ exists
- [Ch 16: Feynman-Kac, §16.3](ch16_feynman_kac_computational_pricing.md#section-16-3-risk-neutral-expectation) — Pricing as risk-neutral expectation
- [Ch 21: Heston, §21.5](ch21_stochastic_volatility_models.md#section-21-5-risk-neutral-heston) — Risk-neutral measure in Heston model

**Related terms**: [FTAP](#glossary-ftap), [Girsanov theorem](#glossary-girsanov-theorem), [No-arbitrage](#glossary-no-arbitrage), [Martingale](#glossary-martingale), [Risk-neutral pricing](#glossary-risk-neutral-pricing)

---

### Risk-Neutral Pricing {#glossary-risk-neutral-pricing}

**Definition**: The method of pricing derivatives by computing the discounted expected payoff under the risk-neutral measure $\mathbb{Q}$:
$$V_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\text{Payoff}(S_T) | \mathcal{F}_t]$$
This formula works for any derivative payoff and any complete market model. The price doesn't depend on the physical drift $\mu$ or investors' risk aversion—only on $r$ and $\sigma$.

**Why it matters**: Risk-neutral pricing is the universal method for valuing derivatives. It unifies replication (hedging) and expectation (probabilistic) approaches. Every option pricing formula (Black-Scholes, Heston, jump-diffusion) is a risk-neutral expectation in disguise. The key insight: replicable payoffs have unique prices determined by no-arbitrage, computed as discounted risk-neutral expectations.

**Appears in**:
- [Ch 11: Black-Scholes, §11.4](ch11_black_scholes_model_via_replication.md) — Risk-neutral pricing of European options
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-risk-neutral-formula) — Risk-neutral pricing formula
- [Ch 16: Feynman-Kac, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-pricing-via-expectation) — Pricing via Feynman-Kac
- [Ch 17: Monte Carlo, §17.2](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-risk-neutral-simulation) — Monte Carlo under risk-neutral measure
- [Ch 21: Heston, §21.5](ch21_stochastic_volatility_models.md#section-21-5-heston-pricing) — Pricing in Heston via risk-neutral expectation

**Related terms**: [Risk-neutral measure](#glossary-risk-neutral-measure), [FTAP](#glossary-ftap), [No-arbitrage](#glossary-no-arbitrage), Discounted price, [Martingale](#glossary-martingale)

---

## Letter S

### SDE (Stochastic Differential Equation) {#glossary-sde}

**Definition**: An equation of the form $dX_t = \mu(X_t, t) dt + \sigma(X_t, t) dW_t$ where $\mu$ is the drift coefficient and $\sigma$ is the diffusion coefficient. Interpreted in integral form: $X_t = X_0 + \int_0^t \mu(X_s, s) ds + \int_0^t \sigma(X_s, s) dW_s$.

**Why it matters**: SDEs are the language of continuous-time finance. Stock prices, interest rates, volatility, and exchange rates are all modeled as SDEs. Solving SDEs (finding $X_t$ explicitly or numerically) is essential for pricing, hedging, and risk management. Itô's lemma is the tool for manipulating SDEs. Existence and uniqueness of solutions require Lipschitz and growth conditions on $\mu$ and $\sigma$.

**Appears in**:
- [Ch 10: SDEs, §10.1](ch10_stochastic_differential_equations.md) — Definition and existence/uniqueness
- [Ch 10: SDEs, §10.2](ch10_stochastic_differential_equations.md) — Techniques for solving SDEs
- [Ch 10: SDEs, §10.3](ch10_stochastic_differential_equations.md) — Important SDE examples (GBM, O-U, CIR)
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — Stock price as SDE
- [Ch 21: Heston, §21.2](ch21_stochastic_volatility_models.md#section-21-2-heston-sdes) — Coupled SDEs in Heston

**Related terms**: [Drift coefficient](#glossary-drift-coefficient), [Diffusion coefficient](#glossary-diffusion-coefficient), [Itô's lemma](#glossary-itos-lemma), [Geometric Brownian motion](#glossary-geometric-brownian-motion)

---

### Sigma-Algebra (σ-Algebra) {#glossary-sigma-algebra}

**Definition**: A collection $\mathcal{F}$ of subsets of $\Omega$ (sample space) that is: (1) non-empty ($\emptyset \in \mathcal{F}$), (2) closed under complements ($A \in \mathcal{F} \Rightarrow A^c \in \mathcal{F}$), and (3) closed under countable unions ($A_1, A_2, \ldots \in \mathcal{F} \Rightarrow \bigcup_i A_i \in \mathcal{F}$). Intuitively, $\mathcal{F}$ represents "information"—the events we can distinguish.

**Why it matters**: σ-algebras formalize information in probability theory. $\mathcal{F}_t$ represents information available at time $t$. Measurability w.r.t. $\mathcal{F}_t$ means "known at time $t$." Conditional expectation $\mathbb{E}[X | \mathcal{F}_t]$ is $\mathcal{F}_t$-measurable. Filtrations $(\mathcal{F}_t)$ are increasing families of σ-algebras. Understanding σ-algebras is essential for rigorous stochastic calculus.

**Appears in**:
- [Ch 3: Measure Theory, §3.1](ch03_measure_theory_probability_spaces.md) — Definition and examples
- [Ch 4: Conditional Expectation, §4.3](ch04_random_variables_conditional_expectation.md) — Conditional expectation w.r.t. σ-algebra
- [Ch 5: Filtrations, §5.1](ch05_filtrations_information_adapted_processes.md) — Filtrations as increasing σ-algebras
- [Ch 30: Foundations, §30.1](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous measure theory

**Related terms**: Measurable, [Filtration](#glossary-filtration), Probability space, [Conditional expectation](#glossary-conditional-expectation)

---

### Stopping Time {#glossary-stopping-time}

**Definition**: A random time $\tau: \Omega \to [0, \infty]$ such that the event $\\{\tau \leq t\\}$ is $\mathcal{F}_t$-measurable for all $t \geq 0$. Intuitively, you can decide whether $\tau$ has occurred by time $t$ using only information available at $t$—no looking into the future.

**Why it matters**: Stopping times model decision times based on available information: exercise time for American options, exit time from a trading strategy, first passage time to a barrier, default time. The optional stopping theorem gives conditions when $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$ for martingales. Stopped processes $M_{t \wedge \tau}$ are martingales. American option pricing is an optimal stopping problem: maximize $\mathbb{E}^{\mathbb{Q}}[e^{-r\tau} \text{Payoff}(S_\tau)]$ over stopping times.

**Appears in**:
- [Ch 5: Filtrations, §5.3](ch05_filtrations_information_adapted_processes.md#section-5-3-stopping-times) — Definition and examples
- [Ch 6: Martingales, §6.3](ch06_martingales_fair_games.md#section-6-3-optional-stopping-theorem) — Optional stopping theorem
- [Ch 13: American Options, §13.1](ch13_american_options_early_exercise.md#section-13-1-optimal-stopping) — American options as optimal stopping
- [Ch 30: Foundations, §30.3](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous treatment

**Related terms**: [Filtration](#glossary-filtration), [Martingale](#glossary-martingale), Optional stopping theorem, [American option](#glossary-american-option)

---

### Stochastic Volatility {#glossary-stochastic-volatility}

**Definition**: A class of models where volatility is itself a random process, not a constant. The Heston model is the canonical example:
$$dS_t = r S_t dt + \sqrt{V_t} S_t dW_t^S$$
$$dV_t = \kappa(\theta - V_t) dt + \sigma_v \sqrt{V_t} dW_t^V$$
with correlated Brownian motions. Volatility $V_t$ is stochastic, mean-reverting, and may be correlated with returns.

**Why it matters**: Black-Scholes assumes constant volatility, but real markets show volatility smile/skew (implied vol varies with strike). Stochastic volatility models explain the smile via random volatility. Heston captures leverage effect ($\rho \lt 0$: stock down → vol up), mean reversion (vol returns to long-term average), and vol-of-vol (volatility of volatility). These models are essential for pricing exotics and managing vega risk.

**Appears in**:
- [Ch 21: Stochastic Volatility, §21](ch21_stochastic_volatility_models.md) — Full treatment of stochastic vol models
- [Ch 22: Vol Surface, §22.5](ch22_volatility_surface_engineering.md#section-22-5-stochastic-vs-local-vol) — Comparison with local volatility
- [Ch 23: Calibration, §23.3](ch23_equity_model_calibration_playbooks.md#section-23-3-heston-calibration) — Calibrating stochastic vol models
- [Ch 27: Model Risk, §27.4](ch27_model_validation_monitoring_governance.md) — Model risk in stochastic vol

**Related terms**: [Heston model](#glossary-heston-model), [Volatility smile](#glossary-volatility-smile), [Local volatility](#glossary-local-volatility), [Leverage effect](#glossary-leverage-effect), Vol-of-vol

---

## Letter T-V

### Tower Property {#glossary-tower-property}

**Definition**: A fundamental property of conditional expectation: $\mathbb{E}[\mathbb{E}[X | \mathcal{G}] | \mathcal{H}] = \mathbb{E}[X | \mathcal{H}]$ for σ-algebras $\mathcal{H} \subseteq \mathcal{G}$. Also called the law of iterated expectations. Intuitively: conditioning on less information ($\mathcal{H}$) after conditioning on more information ($\mathcal{G}$) is the same as conditioning on less information directly.

**Why it matters**: The tower property is used constantly in stochastic calculus and finance. Proving the martingale property uses tower property: $\mathbb{E}[M_t | \mathcal{F}_s] = M_s$. Dynamic programming in optimal control/stopping uses tower property. Risk-neutral pricing: $V_t = \mathbb{E}^{\mathbb{Q}}[e^{-r(T-t)} \text{Payoff} | \mathcal{F}_t]$ follows from tower property applied at different times.

**Appears in**:
- [Ch 4: Conditional Expectation, §4.4](ch04_random_variables_conditional_expectation.md) — Tower property statement and applications
- [Ch 6: Martingales, §6.1](ch06_martingales_fair_games.md) — Using tower property to verify martingale property
- [Ch 15: FTAP, §15.3](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-pricing-at-different-times) — Tower property in risk-neutral pricing
- [Ch 30: Foundations, §30.4](ch30_stochastic_calculus_probability_foundations_a.md) — Rigorous treatment

**Related terms**: [Conditional expectation](#glossary-conditional-expectation), [Martingale](#glossary-martingale), [Filtration](#glossary-filtration)

---

### Vega (ν) {#glossary-vega}

**Definition**: The sensitivity of an option's value to volatility: $\nu = \frac{\partial V}{\partial \sigma}$. For a European call or put under Black-Scholes: $\nu = S \sqrt{T} \cdot n(d_1)$ where $n$ is the standard normal PDF. Vega is highest for at-the-money options with moderate time to maturity.

**Why it matters**: Vega quantifies volatility risk—how much the option value changes if implied volatility moves 1%. For many options portfolios, vega is the dominant P&L driver (more important than delta or gamma). Volatility trading strategies (long straddles, variance swaps) are "long vega"—profit when volatility rises. Market makers hedge vega by trading options against each other (matched strikes/maturities). Note: vega is not a Greek letter (should be "kappa" or "lambda"), but "vega" is market convention.

**Appears in**:
- [Ch 12: Greeks, §12.3](ch12_option_greeks_hedging_strategies.md) — Vega definition and intuition
- [Ch 12: Greeks, §12.5](ch12_option_greeks_hedging_strategies.md) — Hedging volatility risk
- [Ch 18: Greeks, §18.3](ch18_greeks_transform_methods_calibration.md#section-18-3-computing-vega) — Computing vega for complex models
- [Ch 22: Vol Surface, §22.2](ch22_volatility_surface_engineering.md#section-22-2-vega-across-surface) — Vega sensitivity across volatility surface
- [Ch 26: Hedging, §26.4](ch26_hedging_backtests_execution.md#section-26-4-vega-hedging-practice) — Practical vega hedging strategies

**Related terms**: [Delta](#glossary-delta), [Gamma](#glossary-gamma), [Greeks](#glossary-greeks), [Volatility](#glossary-volatility), [Implied volatility](#glossary-implied-volatility)

---

### Volatility {#glossary-volatility}

**Definition**: A measure of the magnitude of random fluctuations in an asset's price, typically quantified as the standard deviation of returns over a period. For geometric Brownian motion $dS = \mu S dt + \sigma S dW$, volatility is $\sigma$ (annualized percentage). Historical volatility: sample standard deviation of past returns. Implied volatility: backed out from option prices via Black-Scholes inversion.

**Why it matters**: Volatility is the most important parameter in option pricing—option values increase with volatility (higher uncertainty → higher option value). "Selling volatility" (selling options) means profiting when realized vol < implied vol. Volatility smile/skew shows implied vol varies with strike/maturity. Volatility clustering (high vol follows high vol) is a stylized fact. Volatility isn't constant (Black-Scholes assumption violated), leading to stochastic vol and local vol models.

**Appears in**:
- [Ch 2: Statistical Foundations, §2.4](ch02_statistical_foundations.md) — Historical volatility estimation
- [Ch 11: Black-Scholes, §11.2](ch11_black_scholes_model_via_replication.md) — Constant volatility assumption
- [Ch 18: Calibration, §18.2](ch18_greeks_transform_methods_calibration.md#section-18-2-implied-volatility) — Implied volatility
- [Ch 21: Stochastic Vol, §21](ch21_stochastic_volatility_models.md) — Stochastic volatility models
- [Ch 22: Vol Surface, §22](ch22_volatility_surface_engineering.md) — Volatility surface structure
- [Ch 24: Time Series, §24.3](ch24_timeseries_ml_volatility.md#section-24-3-garch-volatility) — Modeling volatility dynamics

**Related terms**: [Implied volatility](#glossary-implied-volatility), Historical volatility, Realized volatility, [Stochastic volatility](#glossary-stochastic-volatility), [Volatility smile](#glossary-volatility-smile)

---

### Volatility Smile {#glossary-volatility-smile}

**Definition**: The pattern where implied volatility varies with strike price $K$ for a fixed maturity $T$, typically forming a "smile" or "smirk" shape. ATM options have lower implied vol than OTM/ITM options. For equities, the pattern is typically a "skew" or "smirk": OTM puts (downside protection) have higher implied vol than OTM calls.

**Why it matters**: The volatility smile is evidence that Black-Scholes is wrong—constant volatility doesn't match market prices. The smile arises from: (1) stochastic volatility (volatility changes randomly), (2) jumps (discontinuous price moves), (3) leverage effect (volatility rises when prices fall). Stochastic vol models (Heston, SABR) and jump models (Merton) can reproduce the smile. Fitting models to the smile is the daily task of calibration.

**Appears in**:
- [Ch 22: Vol Surface, §22.2](ch22_volatility_surface_engineering.md#section-22-2-volatility-smile-skew) — Smile and skew patterns
- [Ch 22: Vol Surface, §22.3](ch22_volatility_surface_engineering.md#section-22-3-explaining-smile) — Explanations (stochastic vol, jumps, leverage)
- [Ch 22: Vol Surface, §22.4](ch22_volatility_surface_engineering.md#section-22-4-smile-arbitrage) — No-arbitrage constraints on smile
- [Ch 23: Calibration, §23.2](ch23_equity_model_calibration_playbooks.md#section-23-2-fitting-smile) — Calibrating models to smile
- [Ch 27: Model Risk, §27.4](ch27_model_validation_monitoring_governance.md) — Model risk from smile misspecification

**Related terms**: [Implied volatility](#glossary-implied-volatility), Volatility skew, [Volatility surface](#glossary-volatility-surface), [Stochastic volatility](#glossary-stochastic-volatility), [Leverage effect](#glossary-leverage-effect)

---

### Volatility Surface {#glossary-volatility-surface}

**Definition**: The full structure of implied volatility $\sigma_{\text{impl}}(K, T)$ as a function of strike $K$ and maturity $T$. Market quotes for all liquid options (various strikes and maturities) form a 2D surface. The surface exhibits both smile (cross-sectional variation in $K$) and term structure (variation in $T$).

**Why it matters**: The volatility surface is the fundamental market data for options trading. Desks quote options in terms of implied vol (not dollar prices). Calibration fits models to reproduce the surface. Arbitrage-free conditions constrain the surface (butterfly spreads, calendar spreads). The surface dynamics (how it moves with spot and time) determine hedging P&L. SVI and SSVI are popular parametric models for the surface.

**Appears in**:
- [Ch 22: Vol Surface, §22](ch22_volatility_surface_engineering.md) — Full treatment of volatility surface
- [Ch 22: Vol Surface, §22.4](ch22_volatility_surface_engineering.md#section-22-4-arbitrage-constraints) — No-arbitrage constraints
- [Ch 22: Vol Surface, §22.5](ch22_volatility_surface_engineering.md#section-22-5-svi-parameterization) — SVI and SSVI models
- [Ch 23: Calibration, §23.2](ch23_equity_model_calibration_playbooks.md#section-23-2-surface-calibration) — Calibrating to the surface
- [Ch 25: Data Engineering, §25.3](ch25_data_engineering_surface_qa.md#section-25-3-surface-construction) — Constructing surface from market quotes

**Related terms**: [Implied volatility](#glossary-implied-volatility), [Volatility smile](#glossary-volatility-smile), SVI, [Calibration](#glossary-calibration), [Arbitrage](#glossary-arbitrage)

---

## Most Important Terms

The following 20 terms are the absolute core concepts every quant must know cold:

1. **[Brownian Motion](#glossary-brownian-motion)** - Foundation of continuous-time finance
2. **[Itô's Lemma](#glossary-itos-lemma)** - Stochastic chain rule, most important tool
3. **[Martingale](#glossary-martingale)** - Fair game, foundation of pricing
4. **[Risk-Neutral Measure](#glossary-risk-neutral-measure)** - Enables pricing via expectations
5. **[Girsanov Theorem](#glossary-girsanov-theorem)** - Changes drift, constructs risk-neutral measure
6. **[Black-Scholes Formula](#glossary-black-scholes-formula)** - Most important formula in finance
7. **[No-Arbitrage](#glossary-no-arbitrage)** - Fundamental pricing principle
8. **[FTAP](#glossary-ftap)** - No arbitrage ⟺ risk-neutral measure exists
9. **[Delta](#glossary-delta)** - Hedge ratio, most important Greek
10. **[Gamma](#glossary-gamma)** - Convexity, rebalancing frequency
11. **[Vega](#glossary-vega)** - Volatility sensitivity, often dominant P&L driver
12. **[Hedging](#glossary-hedging)** - Risk management via offsetting positions
13. **[Implied Volatility](#glossary-implied-volatility)** - Market price of options (quoted in vol)
14. **[Stochastic Volatility](#glossary-stochastic-volatility)** - Explains volatility smile
15. **[Heston Model](#glossary-heston-model)** - Workhorse stochastic vol model
16. **[Volatility Smile](#glossary-volatility-smile)** - Implied vol varies with strike
17. **[SDE](#glossary-sde)** - Language of continuous-time finance
18. **[Geometric Brownian Motion](#glossary-geometric-brownian-motion)** - Stock price model
19. **[Feynman-Kac](#glossary-feynman-kac)** - PDE ⟺ expectation duality
20. **[Monte Carlo](#glossary-monte-carlo)** - Universal pricing method

---

---

## Reverse Index

**Usage**: Find all locations where a term is discussed across the curriculum.

### By Term (Alphabetical)

**Adapted Process**:
- Ch 5, §5.2 — Definition and detailed examples with trading strategies
- Ch 8, §8.2 — Required property for integrands in Itô integrals
- Ch 10, §10.1 — Solutions to SDEs must be adapted processes
- Ch 30, §30.2 — Rigorous measure-theoretic treatment

**Arbitrage**:
- Ch 11, §11.3 — No-arbitrage implies Black-Scholes PDE via replication
- Ch 15, §15.2 — First Fundamental Theorem: no arbitrage ⟺ risk-neutral measure exists
- Ch 15, §15.4 — Connection to market completeness
- Ch 22, §22.4 — Arbitrage-free constraints on volatility surface
- Ch 29, §29.6 — Arbitrage considerations in XVA pricing

**Black-Scholes Formula**:
- Ch 11, §11.5 — Derivation from PDE solution
- Ch 12, §12.1 — Greeks computed from BS formula
- Ch 18, §18.2 — Inverting BS for implied volatility
- Ch 22, §22.1 — Using BS to quote options in terms of implied vol

**Brownian Motion**:
- Ch 7, §7.1 — Definition, construction, and basic properties
- Ch 7, §7.2 — Path properties (continuity, nowhere differentiable, quadratic variation)
- Ch 8, §8.1-8.3 — As integrator in Itô integral
- Ch 9, §9.1 — Driving randomness in Itô's lemma
- Ch 11, §11.2 — Models stock price randomness in BS model

**Calibration**:
- Ch 18, §18.3 — Calibration basics and objective functions
- Ch 21, §21.4 — Calibrating Heston to volatility surface
- Ch 22, §22.5 — SVI parameterization calibration
- Ch 23 — Full chapter on production calibration playbooks
- Ch 27, §27.3 — Testing calibration stability and model risk

**Delta (Δ)**:
- Ch 11, §11.3 — Delta hedging in Black-Scholes PDE derivation
- Ch 12, §12.1 — Definition, interpretation, and hedging strategies
- Ch 17, §17.5 — Computing delta via pathwise and finite difference methods
- Ch 26, §26.2 — Practical delta hedging on trading desks

**Feynman-Kac Formula**:
- Ch 16, §16.2 — Theorem statement, proof, and applications
- Ch 16, §16.3 — Recovering Black-Scholes PDE from risk-neutral expectation
- Ch 17, §17.1 — When to use PDE vs Monte Carlo
- Ch 21, §21.5 — Heston PDE from Feynman-Kac
- Ch 30, §30.8 — Rigorous treatment and extensions

**Filtration**:
- Ch 5, §5.1 — Definition, intuition, and examples of information flow
- Ch 5, §5.3 — Right-continuity and completeness (usual conditions)
- Ch 6, §6.1 — Martingales defined relative to filtration
- Ch 8, §8.2 — Integrands must be adapted to filtration
- Ch 30, §30.2 — Rigorous measure-theoretic treatment

**Gamma (Γ)**:
- Ch 12, §12.2 — Definition, intuition, and convexity
- Ch 12, §12.4 — Gamma scalping strategies
- Ch 17, §17.5 — Computing gamma via finite differences
- Ch 18, §18.3 — Efficient second-order Greeks computation
- Ch 26, §26.3 — Managing gamma risk on trading desks

**Girsanov Theorem**:
- Ch 14, §14.2 — Statement, proof, and intuition
- Ch 14, §14.3 — Application to stock price model (market price of risk)
- Ch 15, §15.3 — Constructing risk-neutral measure via Girsanov
- Ch 21, §21.5 — Multivariate Girsanov for stochastic volatility
- Ch 29, §29.4 — Measure change for quanto options

**Greeks**:
- Ch 12 — Full chapter on all Greeks and hedging strategies
- Ch 17, §17.5 — Computing Greeks via Monte Carlo (pathwise, LR, FD)
- Ch 18, §18.1 — Advanced techniques (adjoint, AAD)
- Ch 26, §26.2 — Greek-based hedging in production
- Ch 27, §27.4 — Model dependence of Greeks

**Hedging**:
- Ch 11, §11.3 — Delta hedging in BS PDE derivation
- Ch 12 — Full chapter on hedging strategies
- Ch 26 — Full chapter on practical hedging and execution
- Ch 27, §27.3 — Testing hedge effectiveness

**Heston Model**:
- Ch 21, §21.2 — Model definition and properties
- Ch 21, §21.4 — Calibration to volatility surface
- Ch 21, §21.5 — Closed-form characteristic function
- Ch 23, §23.3 — Production calibration playbook

**Implied Volatility**:
- Ch 18, §18.2 — Inverting Black-Scholes to compute implied vol
- Ch 22, §22.2 — Structure of the volatility surface
- Ch 22, §22.3 — Volatility smile and skew patterns
- Ch 23, §23.2 — Calibrating models to implied vols

**Itô Integral**:
- Ch 8, §8.2 — Construction for simple processes
- Ch 8, §8.3 — Extension to $L^2$ processes
- Ch 8, §8.4 — Martingale property and Itô isometry
- Ch 9, §9.1 — Basis for Itô's lemma
- Ch 30, §30.5 — Rigorous construction

**Itô's Lemma**:
- Ch 9, §9.1 — Statement, derivation, and intuition
- Ch 9, §9.2-9.4 — Applications (exponentials, GBM, products)
- Ch 11, §11.3 — Deriving Black-Scholes PDE
- Ch 16, §16.2 — Connection to Feynman-Kac and PDEs
- Ch 30, §30.6 — Rigorous proof

**Martingale**:
- Ch 6, §6.1 — Definition, examples, and fair game interpretation
- Ch 6, §6.2 — Properties (tower property, optional stopping)
- Ch 7, §7.3 — Brownian motion as martingale
- Ch 8, §8.4 — Itô integrals are martingales
- Ch 15, §15.2 — Martingale measures and no-arbitrage (FTAP)
- Ch 30, §30.4 — Rigorous martingale theory

**Monte Carlo Simulation**:
- Ch 17, §17.3 — Basics and convergence rates
- Ch 17, §17.4 — Variance reduction techniques
- Ch 17, §17.5 — Computing Greeks via Monte Carlo
- Ch 28, §28.3 — Monte Carlo for VaR
- Ch 29, §29.5 — Monte Carlo for XVA

**No-Arbitrage**:
- Ch 11, §11.3 — Implies Black-Scholes PDE
- Ch 15, §15.2 — First Fundamental Theorem
- Ch 22, §22.4 — Constraints on volatility surface
- Ch 27, §27.1 — Testing for arbitrage violations

**Quadratic Variation**:
- Ch 7, §7.2 — Quadratic variation of Brownian motion equals t
- Ch 8, §8.4 — Quadratic variation of Itô integral
- Ch 9, §9.1 — Role in Itô's lemma derivation (extra term)
- Ch 24, §24.3 — Computing realized volatility from quadratic variation

**Risk-Neutral Measure**:
- Ch 11, §11.4 — Risk-neutral pricing in Black-Scholes
- Ch 14, §14.3 — Constructing via Girsanov
- Ch 15, §15.2 — First Fundamental Theorem
- Ch 16, §16.3 — Pricing as risk-neutral expectation
- Ch 21, §21.5 — Risk-neutral measure in Heston

**SDE (Stochastic Differential Equation)**:
- Ch 10, §10.1 — Definition and existence/uniqueness
- Ch 10, §10.2 — Techniques for solving SDEs
- Ch 10, §10.3 — Important examples (GBM, O-U, CIR)
- Ch 11, §11.2 — Stock price as SDE
- Ch 21, §21.2 — Coupled SDEs in Heston

**Stochastic Volatility**:
- Ch 21 — Full chapter on stochastic volatility models
- Ch 22, §22.5 — Comparison with local volatility
- Ch 23, §23.3 — Calibration
- Ch 27, §27.4 — Model risk

**Vega (ν)**:
- Ch 12, §12.3 — Definition and intuition
- Ch 12, §12.5 — Vega hedging strategies
- Ch 18, §18.3 — Computing vega
- Ch 22, §22.2 — Vega across volatility surface
- Ch 26, §26.4 — Practical vega hedging

**Volatility**:
- Ch 2, §2.4 — Historical volatility estimation
- Ch 11, §11.2 — Constant volatility assumption in BS
- Ch 18, §18.2 — Implied volatility
- Ch 21 — Stochastic volatility models
- Ch 22 — Volatility surface structure
- Ch 24, §24.3 — Modeling volatility dynamics (GARCH)

**Volatility Smile**:
- Ch 22, §22.2 — Smile and skew patterns
- Ch 22, §22.3 — Explanations (stochastic vol, jumps, leverage)
- Ch 22, §22.4 — No-arbitrage constraints
- Ch 23, §23.2 — Calibrating models to smile
- Ch 27, §27.4 — Model risk from smile misspecification

---

## By Category

### Probability & Measure Theory (Chapters 3-6, 30)

**Core Concepts**:
- Probability space (Ω, ℱ, ℙ)
- [σ-algebra (Sigma-algebra)](#glossary-sigma-algebra)
- Measurable function
- Random variable
- Expectation
- [Conditional expectation](#glossary-conditional-expectation)
- [Tower property](#glossary-tower-property)
- [Radon-Nikodym derivative](#glossary-radon-nikodym)
- [Change of measure](#glossary-change-of-measure)
- [Filtration](#glossary-filtration)
- [Adapted process](#glossary-adapted-process)
- [Predictable process](#glossary-predictable)
- [Stopping time](#glossary-stopping-time)

### Stochastic Calculus Foundations (Chapters 7-10)

**Core Concepts**:
- [Brownian motion (Wiener process)](#glossary-brownian-motion)
- [Quadratic variation](#glossary-quadratic-variation)
- Variation
- [Càdlàg](#glossary-cadlag)
- [Martingale](#glossary-martingale)
- Submartingale / Supermartingale
- [Itô integral](#glossary-ito-integral)
- [Itô's lemma](#glossary-itos-lemma)
- [SDE (Stochastic Differential Equation)](#glossary-sde)
- [Drift coefficient](#glossary-drift-coefficient)
- [Diffusion coefficient](#glossary-diffusion-coefficient)
- [Geometric Brownian motion (GBM)](#glossary-geometric-brownian-motion)
- [Ornstein-Uhlenbeck process](#glossary-ornstein-uhlenbeck)
- [CIR process](#glossary-cir-process)
- [Mean reversion](#glossary-mean-reversion)
- [Feller condition](#glossary-feller-condition)
- [Doléans-Dade exponential](#glossary-doleans-dade-exponential)
- [Exponential martingale](#glossary-exponential-martingale)

### Option Pricing & Risk-Neutral Pricing (Chapters 11-16)

**Core Concepts**:
- [Black-Scholes formula](#glossary-black-scholes-formula)
- [Black-Scholes PDE](#glossary-black-scholes-pde)
- [Call option](#glossary-call-option)
- Put option
- [European option](#glossary-european-option)
- [American option](#glossary-american-option)
- Strike price
- [At-the-money (ATM)](#glossary-at-the-money)
- In-the-money (ITM) / Out-of-the-money (OTM)
- [Arbitrage](#glossary-arbitrage)
- [No-arbitrage](#glossary-no-arbitrage)
- [Risk-neutral measure (ℚ)](#glossary-risk-neutral-measure)
- [Risk-neutral pricing](#glossary-risk-neutral-pricing)
- [FTAP (First Fundamental Theorem)](#glossary-ftap)
- [Complete market](#glossary-complete-market)
- Replication
- Self-financing portfolio
- [Girsanov theorem](#glossary-girsanov-theorem)
- Market price of risk
- [Feynman-Kac formula](#glossary-feynman-kac)
- Discounted price process

### Greeks & Hedging (Chapters 12, 18, 26)

**Core Concepts**:
- [Greeks](#glossary-greeks)
- [Delta (Δ)](#glossary-delta)
- [Gamma (Γ)](#glossary-gamma)
- [Vega (ν)](#glossary-vega)
- Theta (Θ)
- Rho (ρ)
- [Hedging](#glossary-hedging)
- Delta hedging
- Gamma scalping

### Numerical Methods (Chapters 17, 31-32)

**Core Concepts**:
- [Monte Carlo simulation](#glossary-monte-carlo)
- Variance reduction
- Antithetic variates
- Control variates
- Importance sampling
- Quasi-Monte Carlo
- Finite difference method (FDM)
- Explicit scheme
- Implicit scheme
- Crank-Nicolson
- Stability
- Convergence
- Euler-Maruyama scheme

### Stochastic Volatility & Volatility Surface (Chapters 21-22)

**Core Concepts**:
- [Stochastic volatility](#glossary-stochastic-volatility)
- [Heston model](#glossary-heston-model)
- Vol-of-vol (σ_v)
- [Leverage effect](#glossary-leverage-effect)
- [Local volatility](#glossary-local-volatility)
- Dupire's formula
- [Volatility](#glossary-volatility)
- Historical volatility
- [Implied volatility](#glossary-implied-volatility)
- Realized volatility
- [Volatility smile](#glossary-volatility-smile)
- Volatility skew
- [Volatility surface](#glossary-volatility-surface)
- SVI parameterization

### Calibration & Model Risk (Chapters 23, 27)

**Core Concepts**:
- [Calibration](#glossary-calibration)
- Objective function
- Regularization
- Overfitting
- Root-finding
- Newton-Raphson
- Model risk
- Model validation
- Backtesting
- Stress testing

### Jump Processes & Credit (Chapters 19-20)

**Core Concepts**:
- [Poisson process](#glossary-poisson-process)
- Jump-diffusion
- Merton model
- Lévy process
- Compensated Poisson
- Default intensity
- Credit spread

### Portfolio Risk & Cross-Asset (Chapters 28-29)

**Core Concepts**:
- VaR (Value at Risk)
- Expected Shortfall (CVaR)
- Correlation
- Covariance matrix
- Cholesky decomposition
- PCA (Principal Component Analysis)
- Factor model
- XVA (Valuation adjustments)

---

## Notes for Users

### How to Use This Glossary

1. **Quick Lookup**: Use alphabetical navigation at top to jump to letter
2. **Find Related Concepts**: Each entry has "Related terms" with links
3. **Find All References**: Use reverse index to see where a term appears in all chapters
4. **Topic-Based Study**: Use "By Category" section to study related concepts together
5. **Most Important**: Start with the "Most Important Terms" section for core concepts

### Notation Conventions

- $\mathbb{P}$: Physical (real-world) probability measure
- $\mathbb{Q}$: Risk-neutral (equivalent martingale) measure
- $\mathcal{F}_t$: Filtration (information) at time $t$
- $W_t$: Brownian motion
- $S_t$: Stock price at time $t$
- $V_t$ or $C_t$: Option value
- $\sigma$: Volatility
- $\mu$: Drift
- $r$: Risk-free rate

### Tips for Interviews

- Master the **Most Important Terms** section first
- Understand the "Why it matters" for each term—interviews ask about practical significance
- Be able to explain terms in 60 seconds without jargon
- Connect theory to production ("How would you implement this on a desk?")
- For any term, be ready to answer: definition, why it matters, where it's used, limitations

---

**Last Updated**: April 30, 2026  
**Terms Defined**: ~70 anchored core terms (A–V, plus Most Important list)  
**Coverage**: Defined across the textbook (ch01–ch32) and cross-referenced from the interview track (ch33–ch43)  
**Structure**: Alphabetical, Reverse Index, Category Index  

**Note**: Categorization is by topic.

**For additions or corrections**: open an issue or PR per [CONTRIBUTING.md](../CONTRIBUTING.md) with the term and the chapter / section it should reference.

---
