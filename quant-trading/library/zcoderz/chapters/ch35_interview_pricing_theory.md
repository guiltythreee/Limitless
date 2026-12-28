# Chapter 35: Interview — Foundations II: Risk-Neutral Pricing, FTAP & Change of Measure

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 34](ch34_interview_foundations_stoch_calc.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 36 →](ch36_interview_black_scholes_greeks.md)

---

## Overview

This chapter covers the **pricing-theory** interview questions: risk-neutral
valuation, Girsanov / change of measure, the Fundamental Theorems of Asset
Pricing, numeraire technology and the T-forward measure, and the senior-depth
supporting material (state prices, SDF, market price of risk, binomial / CRR,
no-arbitrage hierarchies).

**Sub-sections (study order)**:

- [a. Risk-neutral pricing core](#a-risk-neutral-pricing-core)
- [b. Girsanov & change of measure](#b-girsanov-change-of-measure)
- [c. FTAP / completeness / EMM](#c-ftap-completeness-emm)
- [d. Numeraire & T-forward](#d-numeraire-t-forward)
- [e. Senior depth (P10) — study last](#e-senior-depth-p10-study-last)

Within each sub-section, entries are sorted by Phase ascending → Difficulty
ascending.

> **Scope notes (read once)**: Difficulty labels and "how often asked"
> language are heuristics, not measured statistics. Numeric thresholds and
> regulatory pointers are illustrative; verify the current rule text before
> using them on a desk.

---

## a. Risk-neutral pricing core

### 35.1 Explain Risk-Neutral Pricing {#interview-risk-neutral}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Risk-neutral pricing core |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 15, §15.4: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md#15-4-risk-neutral-pricing-sdf-identity-and-numeraires) |

#### The Core Question

A stock with 5% expected return and a stock with 50% expected return — same volatility, same spot, same risk-free rate — produce **the same European call option price**.

That sounds wrong. Surely a stock expected to fly upward should make calls more valuable? The answer is **no**, and resolving that paradox is what risk-neutral pricing does.

**The mechanism**: a hedger using a self-financing replication strategy can manufacture the option's payoff by trading the stock and a bank account. Their break-even cost depends only on the **spread** of possible outcomes (volatility) and the **cost of carry** (rates) — not on which direction the stock is "expected" to go. Once you see that, the rest of the framework — change of measure, FTAP, Girsanov — is just tooling around the single insight.

---

#### The Pricing Formula

$$
V_0 = e^{-rT} \mathbb E^{\mathbb Q}\big[\Phi(S_T)\big]
$$

Three pieces, each with a specific role:

- $e^{-rT}$ — discount the future payoff back to today using the **risk-free rate**, not your firm's funding rate, not the stock's historical return.
- $\mathbb E^{\mathbb Q}[\cdot]$ — expectation under the **risk-neutral measure** Q, **not** the real-world measure P.
- $\Phi(S_T)$ — the option's payoff at expiry, a function of the (model) terminal price.

**Read it left to right**: take a future random payoff, average it over Q-paths, then discount.

---

#### Two Probability Measures — Why You Need Both

| | Real-world P | Risk-neutral Q |
| --- | --- | --- |
| **Estimated from** | Historical time-series of returns | Current market prices (calibration) |
| **Drift of stock** | $\mu$ (true expected return; embeds risk premium) | $r$ (risk-free rate; no risk premium) |
| **Used for** | Forecasting, VaR, expected P&L, position sizing | Pricing derivatives, hedging |
| **Reflects investor preferences?** | Yes — risk aversion shows up as $\mu - r \gt 0$ | No — constructed precisely to remove risk preferences |
| **Unique?** | Yes (it is the actual probabilities) | Unique iff market is complete (FTAP II) |

**Critical**: Q is **not** what investors actually believe. It is a mathematical fiction tailored for pricing. Both measures agree on which events are **possible** — they are equivalent: $\mathbb P(A) = 0 \iff \mathbb Q(A) = 0$. They disagree on the **weights** assigned to those events.

> **Memory hook**: P is for forecasting; Q is for pricing.

---

#### Why It Works — The Hedging Argument

This is the deep reason and the only one worth memorizing.

**Setup**: You sell a European call $C$ on stock $S$ for premium $V_0$. You then trade $S$ and the bank account dynamically to construct a portfolio $\Pi_t = \Delta_t S_t + B_t$ that exactly replicates the payoff at expiry: $\Pi_T = (S_T - K)^+$.

**Key fact**: If your hedge is self-financing (no cash injected or removed mid-life), then by Itô's lemma you can choose $\Delta_t = \partial C/\partial S$ so that the portfolio's instantaneous risk exposure cancels the option's. Once the hedge is on, the combined position $C - \Pi$ has **zero diffusion** — its value drifts deterministically.

**The punchline**: A self-financing portfolio with zero risk must earn exactly $r$ (otherwise: arbitrage). That single equation, when you plug in the option's Itô expansion, **is** the Black–Scholes PDE. And the Feynman–Kac representation of that PDE **is** exactly $V_0 = e^{-rT}\mathbb E^{\mathbb Q}[\Phi(S_T)]$.

**Why $\mu$ vanishes**: When you write down the hedged P&L $\mathrm dC - \Delta \mathrm dS$, the $\mu$ terms cancel between the option and the stock — both contain the same $\mu S$. What's left depends only on $\sigma$, $r$, and the payoff geometry. The hedger doesn't care whether the stock drifts up or down; they own zero net delta.

> **Memory hook**: Hedging cancels the drift; what remains is forced to grow at $r$.

---

#### Why r Specifically?

A natural follow-up: why must the discount rate be the risk-free rate? Why not $\mu$, or some "average" rate?

**Answer**: Because the bank account $B_t = e^{rt}$ is the only risk-free traded asset, and the FTAP says discounted asset prices must be martingales under Q:

$$
\frac{S_t}{B_t} = \mathbb E^{\mathbb Q}\left[\frac{S_T}{B_T} \mid \mathcal F_t\right]
$$

Multiply through by $B_t = e^{rt}$ and you recover the pricing formula. The rate $r$ inside the discount factor and the rate $r$ in the drift under Q are the **same number** — that's not a coincidence, it's enforced by the no-arbitrage condition that makes Q exist in the first place.

If you used a different numeraire $N_t$ (e.g., a $T$-maturity bond), you'd get a different measure Q^N and a different "drift" — but the deep statement (numeraire-denominated prices are martingales) is the same. See [Change of Numeraire](#interview-numeraire).

---

#### How Q Is Constructed — Girsanov in One Line

Given the real-world dynamics $\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t$ under P, the **Girsanov change of measure** is:

$$
Z_T = \exp\left(-\int_0^T \theta_s \mathrm dW_s - \tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds\right), \qquad \theta = \frac{\mu - r}{\sigma}
$$

Define Q via $\mathrm d\mathbb Q/\mathrm d\mathbb P = Z_T$. Then $\widetilde W_t = W_t + \theta t$ is Q-Brownian, and:

$$
\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t \qquad (\text{under } \mathbb Q)
$$

The **market price of risk** $\theta = (\mu - r)/\sigma$ is exactly the (instantaneous) Sharpe ratio — the extra drift per unit of vol that real markets demand for taking risk. Girsanov **strips** this premium out, which is why Q-drift is just $r$.

See [Girsanov](#interview-girsanov) and [Market price of risk](#interview-market-price-of-risk).

---

#### Drift Changes, Diffusion Doesn't — Why

A subtle but important fact: changing measure shifts $\mu \to r$ but **leaves $\sigma$ untouched**. Why?

- **Drift** is a "first-moment" quantity — the expected direction of movement. Changing probability weights **can** change expectations, so drift can shift.
- **Diffusion / volatility** is a "second-moment" pathwise quantity — the quadratic variation $\langle S \rangle_t = \int_0^t \sigma^2 S_s^2 \mathrm ds$ is a **pathwise invariant**. Changing the probability measure does not change which paths exist or their quadratic variation; it only reweights how likely those paths are. So $\sigma$ is the same under P and Q.

**Practical implication**: When you calibrate to options, you're identifying $\sigma$ (and the higher-order shape of Q). Implied volatility from options matches realized volatility from time series **up to** the equity risk premium, jump risk premium, and similar effects — real, but second-order.

---

#### A Common Confusion (Worth Killing Now)

**Wrong**: "Risk-neutral pricing assumes investors don't care about risk."

**Right**: Risk-neutral pricing constructs a **hypothetical** measure Q in which the **math** of pricing simplifies. Real investors are absolutely risk-averse — otherwise $\mu = r$ for everything, which is empirically false: equities historically earned 5–7% over T-bills. The trick is that the **hedger** has no risk exposure (because they're hedged), so the hedger's break-even cost is governed by Q, not P.

> **Memory hook**: Q is the measure in which the hedger lives. P is the measure investors live in.

---

#### When Is Q Unique?

This is the **Second Fundamental Theorem of Asset Pricing** (FTAP II):

- **Complete market** — every payoff can be replicated by trading the available assets $\Rightarrow$ Q is **unique** $\Rightarrow$ unique no-arbitrage price.
- **Incomplete market** — some risks aren't hedgeable (stochastic vol, jumps without traded vol products, transaction costs) $\Rightarrow$ infinitely many Q exist $\Rightarrow$ a **range** of arbitrage-free prices, often called the **bid–ask of model risk**.

In practice, most equity desks live in incomplete markets. Calibration to liquid options **picks** one Q from the family; other choices (minimal-entropy Q, calibrated to different products) would give different prices for the same exotic.

See [Completeness](#interview-completeness) and [Incomplete markets and price bounds](#interview-bounds).

---

#### Three Canonical Examples

**(a) Black–Scholes (GBM)**

$$
\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t \quad \xrightarrow{\mathbb Q} \quad \mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t
$$

Plugging into $V_0 = e^{-rT}\mathbb E^{\mathbb Q}[(S_T - K)^+]$ yields the closed-form Black–Scholes formula. The result depends on $r$ and $\sigma$ — **not** on $\mu$.

**(b) Asian / path-dependent options**

The pricing formula doesn't change — but the expectation now depends on the **whole path**:

$$
V_0 = e^{-rT} \mathbb E^{\mathbb Q}\big[\Phi(S_t : t \in [0, T])\big]
$$

Monte Carlo over paths under Q (drift $r$, vol $\sigma$) gives the price.

**(c) Multi-asset (basket / spread)**

Each asset's drift goes to $r$ under Q; **correlations are preserved** (they're a "diffusion" property). The pricing formula generalizes:

$$
V_0 = e^{-rT} \mathbb E^{\mathbb Q}\big[\Phi(S^1_T, \ldots, S^n_T)\big]
$$

---

#### Why This Matters in Practice

| Use case | Which measure? | What you compute |
| --- | --- | --- |
| Pricing a derivative | Q | Discounted expected payoff |
| Monte Carlo for pricing | Q | Sample paths with drift = $r$ |
| Calibration | Q | Find params so model prices match market |
| Computing Greeks | Q | Sensitivities of a Q-expectation |
| VaR / Expected Shortfall | P | Worst-case loss under realistic dynamics |
| Strategy backtesting | P | Realized P&L under historical drift |
| Capital / risk reserves | P | Expected losses under physical scenarios |

> **Single-line summary**: Use Q when something is being priced or hedged; use P when something is being forecast or stress-tested.

---

#### Common Pitfalls

- **Pricing with $\mu$ instead of $r$.** Using historical equity drift in a Monte Carlo for an option price gives a wrong answer that drifts farther wrong with longer maturity. Fix: in the price simulation, set the drift to $r$ (or to $r - q$ for a dividend-paying stock).
- **Using historical vol instead of implied vol.** Implied vol is calibrated to Q (option prices); historical vol is realized under P. They agree to first order, but the gap (the **vol risk premium**) is real and persistent.
- **Forgetting to discount.** $\mathbb E^{\mathbb Q}[\Phi(S_T)]$ alone is the **forward price** of the option, not its present value. Multiply by $e^{-rT}$ to get the value today.
- **Treating Q-probabilities as forecasts.** Q-probabilities of $S_T \gt K$ are **not** the actual chance the stock ends above $K$ — they're the no-arbitrage weights that make pricing self-consistent. Use P for forecasts.

---

#### One-Line Memory Hooks

> Hedging cancels the drift; what remains is forced to grow at $r$.

> P is for forecasting, Q is for pricing.

> Drift changes (Girsanov), diffusion doesn't (it's a pathwise property).

> Q exists $\iff$ no arbitrage; Q is unique $\iff$ market is complete.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why use Q instead of real probabilities P?
  **A**: Real probabilities require knowing the risk premium $\mu - r$, which is unobservable and changes regime to regime. The risk-neutral measure is determined by current prices via FTAP — unique in complete markets, calibrated in incomplete ones — and gives prices that are *automatically* consistent with no-arbitrage.

- **Q**: Does Q exist in all markets?
  **A**: Q exists iff no arbitrage (FTAP I). Unique iff market is complete (FTAP II). In incomplete markets (stochastic vol, transaction costs, jumps without traded vol products), infinitely many Q exist, giving a range of arbitrage-free prices.

- **Q**: How do you compute Q-probabilities in a discrete setting?
  **A**: From state prices: risk-neutral probability $q_i = \phi_i / P(0,T) = e^{rT}\phi_i$. Or equivalently: solve for the drift adjustment that makes the discounted asset a martingale.

- **Q**: What changes when the option is path-dependent?
  **A**: The pricing formula is unchanged: $V_0 = e^{-rT}\mathbb E^{\mathbb Q}[\Phi(\text{path})]$. You generate full paths under Q (drift $r$, vol $\sigma$), evaluate $\Phi$ on each path, then average and discount. Closed-form is rarely available; Monte Carlo or PDE in higher dimensions.

- **Q**: Doesn't this mean investors are risk-neutral?
  **A**: No — that's the standard misreading. Q is a mathematical object that emerges from the *hedger's* break-even calculation. The hedger has zero net exposure to the underlying (they're delta-hedged), so they really are risk-neutral *with respect to that one option*. Real investors holding unhedged positions price under P adjusted for risk preferences.

---

**Difficulty**: Junior (fundamental concept, asked in nearly every quant interview — but the *why* gets re-asked at every seniority level)

**Deep dive**: [Ch 15, §15.4: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md#15-4-risk-neutral-pricing-sdf-identity-and-numeraires)

**Related**: [Girsanov](#interview-girsanov), [FTAP](#interview-ftap), [No-arbitrage](#interview-no-arbitrage), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Change of numeraire](#interview-numeraire), [SDF](#interview-sdf)

---

### 35.2 Explain Feynman-Kac Formula {#interview-feynman-kac}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Risk-neutral pricing core |
| Phase | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 16, §16.1: Feynman-Kac](ch16_feynman_kac_computational_pricing.md#section-16-1-feynman-kac---the-bridge) |

#### The Core Question

You can compute the value of a derivative two seemingly very different ways:

1. **Solve a PDE** backward in time from the terminal payoff (finite differences, analytic methods).
2. **Take a conditional expectation** of the discounted terminal payoff under the risk-neutral measure (Monte Carlo, closed-form integrals).

Why do these two objects — one analytic, one probabilistic — give the **same answer**? The Feynman–Kac theorem is the formal bridge: it says any solution to a parabolic PDE with a terminal condition admits a probabilistic representation as a conditional expectation, and vice versa.

This is the single most consequential identity in computational finance. It is the reason you can choose between PDE engines and Monte Carlo for the **same** pricing problem.

---

#### The Statement (One-Factor, Constant Discount)

Let $X_t$ be a diffusion satisfying

$$
\mathrm dX_t = \mu(X_t, t) \mathrm dt + \sigma(X_t, t) \mathrm dW_t.
$$

Suppose $V(x, t)$ solves the **backward parabolic PDE**

$$
V_t + \mu(x,t) V_x + \tfrac{1}{2} \sigma^2(x,t) V_{xx} - r V = 0
$$

on $[0, T] \times \mathbb R$, with terminal condition $V(x, T) = \Phi(x)$.

Then $V$ has the probabilistic representation:

$$
\boxed{V(x, t) = \mathbb E\left[e^{-r(T-t)} \Phi(X_T) \mid X_t = x\right]}
$$

The PDE and the expectation describe the **same function** $V(x, t)$.

---

#### Why It Works — The Itô Argument in Three Steps

This is the cleanest derivation. It also tells you what regularity conditions are doing.

**Step 1.** Define the discounted process $Y_t := e^{-rt} V(X_t, t)$.

**Step 2.** Apply Itô's lemma to $Y_t$:

$$
\mathrm dY_t = e^{-rt}\left[V_t + \mu V_x + \tfrac{1}{2}\sigma^2 V_{xx} - r V\right] \mathrm dt + e^{-rt} \sigma V_x \mathrm dW_t.
$$

**Step 3.** The bracketed drift term is **exactly the PDE**, which equals zero by assumption. So $\mathrm dY_t = e^{-rt} \sigma V_x \mathrm dW_t$ — pure noise. Under integrability conditions, $Y_t$ is a martingale, so:

$$
e^{-rt} V(X_t, t) = \mathbb E\left[e^{-rT} V(X_T, T) \mid \mathcal F_t\right] = \mathbb E\left[e^{-rT} \Phi(X_T) \mid X_t\right].
$$

Multiply both sides by $e^{rt}$ and you get the Feynman–Kac formula.

> **Memory hook**: Apply Itô to the discounted PDE solution. The PDE *is* the drift. Setting drift to zero turns it into a martingale. Martingale means "expectation equals current value" — which is the formula.

---

#### Three-Way Dictionary: PDE ↔ SDE ↔ Expectation

The theorem is really a translation table between three objects:

| PDE feature | Becomes (SDE) | Becomes (Expectation) |
| --- | --- | --- |
| First-order term $\mu(x,t) V_x$ | Drift of $X_t$ | Conditional drift along sample paths |
| Second-order term $\tfrac{1}{2}\sigma^2 V_{xx}$ | Diffusion of $X_t$ | Diffusion of paths under Q |
| Zeroth-order term $-r V$ | (no SDE counterpart — discount) | Discount factor $e^{-r(T-t)}$ |
| Terminal condition $V(x, T) = \Phi(x)$ | (no SDE counterpart) | Payoff being averaged |
| Source term $f(x, t)$ (next section) | (no SDE counterpart) | Running cashflow integral |

You set up your problem in whichever column is most natural; the theorem hands you the others for free.

---

#### General Form (with Source Term and State-Dependent Discount)

The Feynman–Kac theorem you'll meet in textbooks looks more general. The PDE picks up two extras: a state-dependent discount rate $r(x, t)$ replacing the constant $r$ in the zeroth-order term, and a source term $+ f(x, t)$ representing running cashflows. The expectation gains a corresponding stochastic discount $\exp(-\int r(X_s, s) \mathrm ds)$ and an integral picking up running cashflows along the path.

**Reading the general form**:

- **Stochastic discount** replaces the deterministic $e^{-r(T-t)}$ when interest rates are stochastic (rates models, credit) or when there's a "killing rate" (defaultable bonds).
- **Source / running payoff** $f(x, t)$: continuous cashflows accrued along the path (dividends, coupons, swap payments).

This is the form you'll plug into rates models and credit models.

---

#### Two Worked Examples

**Example 1: Black–Scholes PDE → Black–Scholes formula**

The Black–Scholes PDE under Q is

$$
V_t + r S V_S + \tfrac{1}{2} \sigma^2 S^2 V_{SS} - r V = 0, \qquad V(S, T) = (S - K)^+.
$$

By Feynman–Kac (with $X = S$, $\mu = r S$, $\sigma_X = \sigma S$, $r$ constant):

$$
V(S, t) = \mathbb E^{\mathbb Q}\left[e^{-r(T-t)} (S_T - K)^+ \mid S_t = S\right].
$$

Under Q, $\log S_T \mid S_t$ is normal with mean $\log S + (r - \tfrac{1}{2}\sigma^2)(T-t)$ and variance $\sigma^2 (T-t)$. Computing the expectation by integrating against the lognormal density yields the **closed-form Black–Scholes formula**.

**Example 2: A Quick Sanity Check**

Take $V(x, t) = e^{-r(T-t)} \mathbb E[X_T \mid X_t = x]$ with $\mathrm dX = \mu \mathrm dt + \sigma \mathrm dW$ (constant coefficients). Direct calculation: $\mathbb E[X_T \mid X_t = x] = x + \mu(T-t)$, so $V(x, t) = e^{-r(T-t)} (x + \mu(T-t))$.

Plug into the PDE:

- $V_t = r e^{-r(T-t)} (x + \mu(T-t)) - e^{-r(T-t)} \mu = r V - e^{-r(T-t)} \mu$
- $V_x = e^{-r(T-t)}$, $V_{xx} = 0$
- PDE: $V_t + \mu V_x - r V = (r V - e^{-r(T-t)} \mu) + \mu e^{-r(T-t)} - r V = 0$. ✓

The two representations agree.

---

#### Why This Matters in Practice

| Use | Direction you use Feynman–Kac |
| --- | --- |
| Closed-form pricing (Black–Scholes, Bachelier) | PDE $\to$ expectation $\to$ closed form |
| Monte Carlo pricing | Expectation $\to$ simulate paths, average |
| Finite-difference / PDE solvers | Expectation $\to$ PDE $\to$ grid solver |
| Stochastic vol models (Heston, SABR) | High-dimensional PDE $\to$ MC for tractability |
| Rate / credit models with stochastic discount | The general form (with $r(x,t)$) is the standard tool |

**Choosing between MC and PDE**: Feynman–Kac is what gives you the choice. Use **PDE** when the state space is low-dimensional ($\le 3$) and you need many strikes/maturities (the Greek calculation comes "for free" from the grid). Use **Monte Carlo** when state space is high-dimensional, the payoff is path-dependent and depends on many state variables, or the dynamics include jumps that don't fit cleanly into a PDE.

---

#### Conditions Under Which It Holds

Feynman–Kac is a theorem, not an identity — it requires hypotheses. The standard sufficient conditions:

- **SDE coefficients** $\mu, \sigma$ Lipschitz with linear growth (so a unique strong solution exists).
- **Payoff** $\Phi$ has at most polynomial growth (or some moment condition; e.g., $\mathbb E[\Phi(X_T)^2] \lt \infty$).
- **PDE solution** $V$ has the right regularity ($V \in C^{1,2}$) so Itô's lemma applies.
- **The Itô integral** $\int_t^T e^{-rs} \sigma V_x \mathrm dW_s$ is a true martingale (often follows from a moment bound on $V_x$).

In practice for finance models (GBM, OU, CIR with care), these hold and the formula is used freely.

**Failure mode**: If $V_x$ blows up too fast (some discontinuous payoffs, killed processes near boundaries), the Itô integral may be only a *local* martingale. The formula can still hold but needs more careful argument — typically a localization sequence and a dominated-convergence step.

---

#### Common Pitfalls

- **Wrong drift in the SDE.** The drift in the SDE that pairs with the PDE is whatever shows up in the first-order coefficient — under Q this is $r$ (or $r - q$ for dividends), **not** the real-world $\mu$.
- **Forgetting the discount.** Feynman–Kac always pairs the *discount factor* with the *zeroth-order term* of the PDE. If your PDE has $-r V$, the expectation has $e^{-r(T-t)}$. If the PDE has $-r(x, t) V$, the expectation has the path-dependent $e^{-\int r \mathrm ds}$.
- **Path-dependence.** If the payoff depends on the path (Asian, lookback), the standard Feynman–Kac doesn't apply directly — you must augment $X_t$ with the path-dependent state (running average, running max). This often blows up the PDE dimension and pushes you to Monte Carlo.
- **Confusing P and Q.** Feynman–Kac is a *measure-agnostic* result — it works under any measure, with whatever drift you put in the SDE. For pricing, you almost always work under Q. For real-world expectations (P&L distribution, VaR), you use P.

---

#### One-Line Memory Hooks

> PDE solution = expected discounted payoff. The PDE drift cancels the Itô drift; the result is a martingale.

> Terminal condition $\to$ payoff. Zeroth-order term $\to$ discount. Drift/diffusion $\to$ SDE coefficients.

> Use PDE in low dimensions for Greeks; use MC in high dimensions or for path-dependence.

---

#### Follow-up Questions Interviewers Ask

- **Q**: How do you use Feynman–Kac for Monte Carlo pricing?
  **A**: Simulate paths $X_t$ under the SDE (with whatever drift the PDE specifies — usually $r$ under Q), compute $\Phi(X_T)$ for each path, multiply by $e^{-r(T-t)}$, and average. No PDE solver needed. Variance reduction (control variates, antithetics) targets the variance of the resulting estimator.

- **Q**: What if there's a running cashflow $f(x, t)$?
  **A**: The expectation picks up an integral: $V(x, t) = \mathbb E[e^{-r(T-t)} \Phi(X_T) + \int_t^T e^{-r(s-t)} f(X_s, s) \mathrm ds \mid X_t = x]$. This handles continuous dividends, coupon-bearing bonds, and swap legs.

- **Q**: Does Feynman–Kac work for path-dependent options?
  **A**: Yes, but you must enlarge the state. For an Asian option, augment $X_t$ with the running average $A_t = \tfrac{1}{t}\int_0^t X_s \mathrm ds$. The PDE is now in $(X, A, t)$, two spatial dimensions instead of one — often higher than you can solve practically, which is why MC dominates for path-dependent products.

- **Q**: How does this connect to risk-neutral pricing?
  **A**: Set $r$ to be the risk-free rate, take the SDE under Q (so the drift is $r$), and the Feynman–Kac formula *is* the risk-neutral pricing formula: $V = e^{-rT} \mathbb E^{\mathbb Q}[\Phi(S_T)]$. Feynman–Kac is the underlying mathematical fact; risk-neutral pricing is its financial interpretation.

- **Q**: What is the analogous identity for elliptic PDEs (no time)?
  **A**: For an elliptic PDE on a domain $D$, the solution at $x$ is the expected value of the boundary data $\Phi$ evaluated at the first hitting point of $\partial D$ by the diffusion started at $x$ (with discount if there's a zeroth-order term). This is the **Kakutani–Dynkin** representation; useful for boundary value problems and for understanding the Laplacian as the generator of Brownian motion.

---

**Difficulty**: Mid (conceptual bridge — half of mid+ interviews lean on this; senior interviews ask for the proof sketch)

**Deep dive**: [Ch 16, §16.1: Feynman-Kac](ch16_feynman_kac_computational_pricing.md#section-16-1-feynman-kac---the-bridge)

**Related**: [Risk-neutral pricing](#interview-risk-neutral), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Black-Scholes PDE](ch36_interview_black_scholes_greeks.md#interview-bs-pde), [PDE methods](ch39_interview_numerical_pde_transform.md#interview-finite-difference), [Itô's Lemma](ch34_interview_foundations_stoch_calc.md#interview-ito-lemma)

---

### 35.3 Self-Financing / Replication Logic {#interview-replication}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Risk-neutral pricing core |
| Phase | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 11, §11.3.3: Self-Financing Portfolios](ch11_black_scholes_model_via_replication.md#section-11-3-3-self-financing-portfolios) |

#### The Core Question

The replication argument is the engine that turns "no arbitrage" into a concrete option price. But the engine has a precondition that's easy to overlook: the **hedging strategy must be self-financing**. Without that constraint, "replicate the payoff" becomes meaningless — anyone can match a target payoff if they're allowed to inject cash mid-life.

Self-financing is the formal way of saying "you're trading, not depositing." Once you write down the self-financing equation, the rest of Black–Scholes drops out almost mechanically.

---

#### Definition (Stock + Bank Account)

A trading strategy specifies, at each time $t$:

- $\Delta_t$ — number of shares of stock held
- $\beta_t$ — number of units of the bank account held

The portfolio value is

$$
V_t = \Delta_t S_t + \beta_t B_t \quad \text{where } B_t = e^{\int_0^t r_s \mathrm ds}.
$$

The strategy is **self-financing** if the change in portfolio value comes **only** from changes in asset prices, not from external cash injections or withdrawals:

$$
\boxed{\mathrm dV_t = \Delta_t \mathrm dS_t + \beta_t \mathrm dB_t}
$$

Equivalently, using $\beta_t B_t = V_t - \Delta_t S_t$ and $\mathrm dB_t = r_t B_t \mathrm dt$:

$$
\mathrm dV_t = \Delta_t \mathrm dS_t + (V_t - \Delta_t S_t) r_t \mathrm dt.
$$

**Read it**: instantaneous P&L equals "delta times stock move" plus "cash earnings on the rest." Nothing else.

---

#### What's NOT Allowed (and Why It Matters)

Many "obvious" strategies are *not* self-financing. Watch out for:

| Strategy | Self-financing? | Why / Why not |
| --- | --- | --- |
| Buy-and-hold $\Delta$ shares | Yes | Position is constant, no rebalancing |
| Continuously delta-hedge the option ($\Delta_t = \partial V/\partial S$) with bank account residual | Yes | Position changes, but cash adjustment exactly funds the share change |
| Buy 1 share and finance the purchase with cash that "appears" each day | **No** | Cash injection is a free deposit |
| Re-base portfolio to the same dollar amount in the stock daily | **No** (in general) | Requires injecting/withdrawing cash to maintain target dollar amount |
| Short $\Delta$ shares and pocket the proceeds | Yes | The proceeds are kept in the bank account, no external flow |

The third row is what would let you "replicate" any payoff trivially. The self-financing constraint *forbids* this and is what gives replication arguments their teeth.

---

#### The Identity That Does the Work

Why does the self-financing equation matter? Because it lets you write a **trading-strategy-induced process** $V_t$ as the result of stochastic integration against the asset price:

$$
V_t = V_0 + \int_0^t \Delta_s \mathrm dS_s + \int_0^t \beta_s \mathrm dB_s.
$$

If a self-financing strategy $(\Delta, \beta)$ replicates a target payoff $\Phi(S_T)$, i.e. $V_T = \Phi(S_T)$, then by **no arbitrage**:

$$
\text{price of payoff} = V_0 = \text{cost of setting up the replicating portfolio.}
$$

This is the core of the replication argument. It's why option pricing reduces to "find the self-financing strategy that delivers the payoff."

> **Memory hook**: Self-financing $\Rightarrow$ portfolio value is an Itô integral of the strategy against asset prices $\Rightarrow$ replication pins the price.

---

#### Discounted Form (the One You'll Actually Use)

A more useful equivalent form: define the **discounted portfolio** $\widetilde V_t = V_t/B_t$ and **discounted stock** $\widetilde S_t = S_t/B_t$. Then self-financing implies:

$$
\mathrm d\widetilde V_t = \Delta_t \mathrm d\widetilde S_t.
$$

The bank-account term has been **absorbed into the numeraire**. Now the discounted portfolio is *purely* a stochastic integral against the discounted stock — no drift, no extra term. This is the form that meets Girsanov: under Q, $\widetilde S_t$ is a martingale, so $\widetilde V_t$ is also a martingale, hence $\widetilde V_0 = \mathbb E^{\mathbb Q}[\widetilde V_T]$. With the standard convention $B_0 = 1$ this is $V_0 = \mathbb E^{\mathbb Q}[V_T/B_T]$ — the risk-neutral pricing formula.

This is **why** risk-neutral pricing works: the self-financing identity makes the discounted portfolio a martingale under Q, full stop.

---

#### Worked Example — Black–Scholes Replication

In the Black–Scholes model with $\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t$, suppose you hold a delta-hedge strategy $\Delta_t = \partial V/\partial S(S_t, t)$ and finance the rest in cash. Apply Itô's lemma to $V(S_t, t)$:

$$
\mathrm dV(S_t, t) = V_t^{\mathrm{time}} \mathrm dt + V_S \mathrm dS_t + \tfrac{1}{2} V_{SS} (\mathrm dS_t)^2.
$$

The self-financing portfolio with $\Delta = V_S$ has

$$
\mathrm d\Pi_t = V_S \mathrm dS_t + (V - V_S \cdot S) r \mathrm dt.
$$

**Set them equal** ($\mathrm dV = \mathrm d\Pi$ — the replication condition) and the stochastic ($\mathrm dS_t$) terms cancel, leaving the deterministic constraint:

$$
V_t^{\mathrm{time}} + \tfrac{1}{2} \sigma^2 S^2 V_{SS} = (V - V_S \cdot S) r,
$$

which rearranges to the **Black–Scholes PDE**:

$$
V_t^{\mathrm{time}} + r S V_S + \tfrac{1}{2} \sigma^2 S^2 V_{SS} - r V = 0.
$$

So the entire Black–Scholes equation is just the self-financing identity for a delta-hedged portfolio. No probability arguments needed at this stage — only the constraint that no cash is injected.

---

#### Reality Check — Where the Clean Argument Breaks

The continuous-time, frictionless self-financing identity is a mathematical idealization. In practice:

| Friction | What it breaks |
| --- | --- |
| **Discrete hedging** (rebalance $N$ times instead of continuously) | Replication is now approximate; hedging error scales as $1/\sqrt{N}$, with realized variance proportional to $\sigma^2 \sum (\mathrm dS)^4$ — i.e., gamma-weighted vol-of-vol |
| **Bid–ask spreads / transaction costs** | Each rebalance bleeds cost; optimal hedging trades off variance reduction vs slippage (Leland, Whalley–Wilmott) |
| **Funding cost spread** (your borrow rate $\gt r$) | Replication price now depends on funding side; gives rise to FVA |
| **Margin / collateral haircuts** | Self-financing equation must include collateral funding; impacts pricing of long-dated derivatives |
| **Position limits / short-sale constraints** | Replicating portfolio may not exist; "super-replication" gives a price upper bound |

Model risk lives precisely where self-financing fails.

---

#### Common Pitfalls

- **Forgetting $\Delta_t \mathrm dS_t$ already absorbs cash adjustments.** Adding an extra "borrow some cash to buy more stock" term breaks the equation.
- **Treating self-financing as a *property* instead of a *constraint*.** It's a constraint you *impose* on the strategy (and have to verify); not a free property of any portfolio.
- **Discrete-time confusion.** In discrete time, self-financing means the portfolio value just before and just after each rebalance match — when you rebalance at $t_{i+1}$, you swap shares for cash (or vice versa) at market prices, so the *value* doesn't change at the rebalance instant. Discrete and continuous-time forms agree in the limit, but the discrete form is what you implement on a desk.
- **Skipping the discount.** People sometimes write $\mathrm dV = \Delta \mathrm dS$ and forget the bank-account term. That works *only* under the discounted measure, not in nominal terms.

---

#### One-Line Memory Hooks

> Self-financing: portfolio value moves **only** because asset prices move, never because cash is added or removed.

> $\mathrm dV_t = \Delta_t \mathrm dS_t + \beta_t \mathrm dB_t$ — that one line is the entire constraint.

> Replication + self-financing + no-arbitrage = price. Drop any of the three and the argument collapses.

> In discounted terms, the constraint is the cleaner $\mathrm d\widetilde V_t = \Delta_t \mathrm d\widetilde S_t$ — pure martingale, no drift to chase.

---

#### Follow-up Questions Interviewers Ask

- **Q**: How does self-financing relate to the Black–Scholes PDE?
  **A**: Set up a delta-hedged portfolio that's self-financing. By Itô on the option value $V(S, t)$ and the self-financing equation on the portfolio, equate them: stochastic terms cancel because $\Delta = V_S$, and the remaining deterministic equation is the Black–Scholes PDE.

- **Q**: Why is self-financing necessary for the no-arbitrage argument?
  **A**: Without it, you could "replicate" any payoff by injecting cash whenever needed. The price would be undefined. Self-financing forces the cost of replication to be $V_0$ — the initial setup capital — and that cost becomes the no-arbitrage price.

- **Q**: How does this change with continuous dividends?
  **A**: The bank-account growth term gets a dividend offset: holding $\Delta$ shares earns $\Delta q S \mathrm dt$ in dividends, which goes back into the bank account. Self-financing equation: $\mathrm dV_t = \Delta_t \mathrm dS_t + \Delta_t q S_t \mathrm dt + (V_t - \Delta_t S_t) r \mathrm dt$. The PDE picks up a $-q S V_S$ term.

- **Q**: What is the discrete-time analogue?
  **A**: At each rebalancing date $t_i$, the post-rebalance portfolio must equal the pre-rebalance portfolio at *current market prices*: $\Delta_{i-1} S_{t_i} + \beta_{i-1} B_{t_i} = \Delta_i S_{t_i} + \beta_i B_{t_i}$. This forces any change in shares to be funded by an opposite change in cash at the prevailing price — no free cash injections.

- **Q**: Where does the self-financing assumption fail in practice?
  **A**: Funding costs (you borrow at $r + s$, not $r$), bid–ask spreads, hedging-error variance from discrete rebalancing, collateral haircuts, and short-sale constraints. Each one creates a wedge between the theoretical replication price and the actual cost; managing those wedges is the day-to-day job of an XVA / volatility desk.

---

**Difficulty**: Junior on the definition; Mid on the connection to PDE; Senior when you have to defend it under realistic frictions.

**Deep dive**: [Ch 11, §11.3.3: Self-Financing Portfolios](ch11_black_scholes_model_via_replication.md#section-11-3-3-self-financing-portfolios)

**Related**: [Black–Scholes PDE derivation](ch36_interview_black_scholes_greeks.md#interview-bs-pde), [Delta hedging](ch36_interview_black_scholes_greeks.md#interview-delta-hedging), [Risk-neutral pricing](#interview-risk-neutral)

---

## b. Girsanov & change of measure

<a id="interview-measure-change"></a>
### 35.4 State Girsanov Theorem {#interview-girsanov}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Girsanov & change of measure |
| Phase | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 14, §14.3: Girsanov Theorem](ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition) |

#### The Core Question

A Brownian motion $W_t$ is a P-martingale only because P assigns the right probabilities to up-vs-down moves. **What happens if we change the probabilities?**

The naïve answer: we'd lose the martingale property. The right answer — and the content of Girsanov — is that we can construct a **new** measure Q under which a *shifted* Brownian motion $\widetilde W_t = W_t + (\text{drift correction})$ is a Q-Brownian motion. The diffusion coefficient stays the same; only the drift moves.

This is the mathematical engine behind risk-neutral pricing, FX measure changes, T-forward measures, and almost everything in fixed-income pricing. Understanding *why* drift can move while volatility cannot is the conceptual heart of the theorem.

---

#### The Statement (One-Dimensional)

Let $W_t$ be a Brownian motion under P on $[0, T]$, and let $\theta_t$ be an adapted process satisfying the **Novikov condition** $\mathbb E^{\mathbb P}[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds)] \lt \infty$.

Define the **stochastic exponential** (Radon–Nikodym derivative):

$$
Z_t = \exp\left(-\int_0^t \theta_s \mathrm dW_s - \tfrac{1}{2}\int_0^t \theta_s^2 \mathrm ds\right).
$$

Then $Z_t$ is a P-martingale with $\mathbb E^{\mathbb P}[Z_T] = 1$. Define a new measure Q on $\mathcal F_T$ by

$$
\frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P} = Z_T.
$$

Then the shifted process

$$
\boxed{\widetilde W_t = W_t + \int_0^t \theta_s \mathrm ds}
$$

is a **Brownian motion under Q**.

**Translation**: any P-Brownian motion can be transformed into a Q-Brownian motion by adding a drift $\theta_s \mathrm ds$, where the change of measure is governed by the stochastic exponential of $-\theta \cdot W$.

---

#### The Intuition: Why Only the Drift Changes

This is the part interviewers love.

**Two key invariants** of a stochastic process when you change measures (under absolutely continuous changes):

1. **Set of paths**: P and Q assign positive probability to the *same* paths (equivalence: $\mathbb P(A) = 0 \iff \mathbb Q(A) = 0$).
2. **Quadratic variation**: $\langle W \rangle_t = t$ is a *pathwise* quantity. The same path has the same quadratic variation under any equivalent measure.

A Brownian motion is characterized by:

- $W_0 = 0$
- Continuous paths
- Quadratic variation $\langle W \rangle_t = t$
- Independent normal increments with mean **zero** under the relevant measure

Items 1–3 are pathwise invariants. **Only item 4 — the zero-mean property — depends on the measure.** So when we shift to Q, all the "shape" of the process is preserved; only the location of the mean (the drift) shifts.

> **Memory hook**: Under measure change, the diffusion is **frozen in the paths**, the drift is **frozen in the probabilities**. Move the probabilities, you move the drift; you can never move the diffusion.

This is also why volatility implied from option prices (a Q-quantity) and volatility realized from time series (a P-quantity) are *the same volatility* — up to second-order effects like the vol risk premium.

---

#### Worked Example — Removing the Drift of GBM

Take geometric Brownian motion under P:

$$
\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t.
$$

We want to construct a Q in which $S_t$ has drift $r$ (the risk-free rate). Choose

$$
\theta_t = \frac{\mu - r}{\sigma}.
$$

Then $\widetilde W_t = W_t + \theta t$ is Q-Brownian. Since $\mathrm dW_t = \mathrm d\widetilde W_t - \theta \mathrm dt$, substituting into the SDE gives

$$
\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t (\mathrm d\widetilde W_t - \theta \mathrm dt) = (\mu - \sigma \theta) S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t.
$$

With $\theta = (\mu - r)/\sigma$, the drift becomes $r$:

$$
\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t \qquad \text{(under } \mathbb Q\text{)}.
$$

The volatility $\sigma$ is unchanged. ✓

**Interpretation**: $\theta = (\mu - r)/\sigma$ is exactly the **Sharpe ratio** of $S$. The change of measure absorbs the equity risk premium, leaving the risk-free drift in its place.

---

#### Why Pricing Works Under Q

The key fact: the discounted price $\widetilde{S}_t = e^{-rt} S_t$ is a Q-martingale. Quick check:

$$
\mathrm d(e^{-rt} S_t) = -r e^{-rt} S_t \mathrm dt + e^{-rt}(r S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t) = e^{-rt} \sigma S_t \mathrm d\widetilde W_t.
$$

Pure noise — no drift. So $e^{-rt} S_t$ is a Q-martingale, which gives the risk-neutral pricing formula:

$$
e^{-rt} V_t = \mathbb E^{\mathbb Q}[e^{-rT} \Phi(S_T) \mid \mathcal F_t] \implies V_0 = e^{-rT} \mathbb E^{\mathbb Q}[\Phi(S_T)].
$$

Girsanov is **the** mathematical step that gets you from P (where you don't know the risk premium) to Q (where pricing is mechanical).

---

#### Multi-Dimensional Girsanov

Let $W_t = (W_t^1, \ldots, W_t^d)$ be a $d$-dimensional P-Brownian motion (independent components). Let $\theta_t = (\theta_t^1, \ldots, \theta_t^d)$ be an adapted process. Define

$$
Z_T = \exp\left(-\sum_{i=1}^d \int_0^T \theta_s^i \mathrm dW_s^i - \tfrac{1}{2}\sum_{i=1}^d \int_0^T (\theta_s^i)^2 \mathrm ds\right).
$$

Under Q (with $\mathrm d\mathbb Q/\mathrm d\mathbb P = Z_T$), the process

$$
\widetilde W_t^i = W_t^i + \int_0^t \theta_s^i \mathrm ds, \quad i = 1, \ldots, d,
$$

is a $d$-dimensional Q-Brownian motion (still with independent components — correlation structure is preserved).

**Why interviewers like this**: It's how you handle multi-asset models, stochastic vol (where you change measure on both the stock and the variance Brownian motions), and rates models (HJM, LIBOR market model).

---

#### When Does It Fail? (Novikov and Local Martingales)

The construction above requires $Z_t$ to be a **true** martingale, not just a *local* martingale. The $\exp(\cdots)$ form is automatically a positive local martingale, but its expectation can drop below $1$ if integrability fails.

**Sufficient conditions** (in increasing strength):

| Condition | Statement |
| --- | --- |
| **Novikov** (most common) | $\mathbb E^{\mathbb P}[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds)] \lt \infty$ |
| **Kazamaki** | $\mathbb E^{\mathbb P}[\exp(\tfrac{1}{2}\int_0^T \theta_s \mathrm dW_s)] \lt \infty$ |
| **Bounded $\theta$** | $\theta_s \le C$ for some $C$ — easiest in practice |

**Failure mode**: If $\theta$ grows too fast (e.g., explodes near a boundary), then $Z_t$ is only a local martingale, $\mathbb E[Z_T] \lt 1$, and $\mathrm d\mathbb Q/\mathrm d\mathbb P = Z_T$ doesn't define a probability measure. Real-world examples: certain stochastic vol models near the zero-vol boundary, models with super-linear drift terms.

See [Novikov condition](#interview-novikov) for the technical details.

---

#### Why This Matters in Practice

| Application | What Girsanov does for you |
| --- | --- |
| **Risk-neutral pricing** | Replaces drift $\mu$ with $r$ so discounted prices are martingales |
| **Change of numeraire** (T-forward, FX, swap measures) | Builds a new measure where the relevant ratio is a martingale |
| **Importance sampling** in Monte Carlo | Reweight rare paths to reduce variance for tail-event pricing |
| **Filtering / signal extraction** | The Kallianpur–Striebel formula uses Girsanov to switch between observation and signal measures |
| **Statistical / parametric inference** for diffusions | Likelihood ratios for $\theta$ are exactly Radon–Nikodym derivatives via Girsanov |

---

#### Common Pitfalls

- **Forgetting to verify Novikov.** If your $\theta$ explodes (e.g., near zero stochastic volatility), $Z_T$ may not be a true martingale and the change of measure is invalid. Always sanity-check.
- **Confusing "measure change" with "scenario simulation."** Changing measure does *not* mean changing the underlying SDE coefficients $\mu, \sigma$ in a model — it means reinterpreting the same realizations under different probability weights.
- **Sign of the drift correction.** The standard convention is $\widetilde W_t = W_t + \int \theta \mathrm ds$ where $\theta$ is the drift you want to **add**. If $\mu \gt r$, you want to *subtract* drift, so $\theta \gt 0$ removes it. Get this wrong and signs propagate everywhere.
- **Believing that Q-probabilities are forecasts.** A Q-probability that $S_T \gt K$ — for example, the Black–Scholes $N(d_2)$ — is a no-arbitrage pricing weight, not the actual chance the stock ends above $K$.

---

#### One-Line Memory Hooks

> Girsanov: change the measure, the drift moves; the diffusion is locked in by quadratic variation.

> $Z_T = \exp(-\int \theta \mathrm dW - \tfrac{1}{2}\int \theta^2 \mathrm ds)$ is the *only* form that produces a martingale density.

> Choose $\theta = (\mu - r)/\sigma$ to swap real-world drift $\mu$ for risk-free drift $r$.

> Novikov: $\mathbb E[\exp(\tfrac{1}{2}\int \theta^2 \mathrm ds)] \lt \infty$ is your "measure change is legal" certificate.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is the Novikov condition and why do we need it?
  **A**: Novikov requires $\mathbb E[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds)] \lt \infty$. It ensures the candidate density $Z_T$ is a true martingale (not just a local martingale). Without it, $\mathbb E[Z_T]$ drops below $1$ and $Z_T$ doesn't define a probability measure on $\mathcal F_T$.

- **Q**: Why does drift change but diffusion stay the same?
  **A**: Diffusion is encoded in the *quadratic variation* of the process, which is a pathwise quantity. Equivalent measure changes don't add or remove paths — they only reweight them — so quadratic variation, and hence diffusion, is invariant. Drift, by contrast, is the expected direction of motion and depends entirely on the probability weights.

- **Q**: How is Girsanov used in Black–Scholes?
  **A**: In the BS setup with real-world dynamics $\mathrm dS = \mu S \mathrm dt + \sigma S \mathrm dW$, choose $\theta = (\mu - r)/\sigma$. Under the resulting Q, the shifted Brownian motion is BM and the dynamics become $\mathrm dS = r S \mathrm dt + \sigma S \mathrm d\widetilde W$. Discounted stock is now a martingale, and risk-neutral pricing follows.

- **Q**: How does multi-dimensional Girsanov work?
  **A**: Replace the scalar $\theta$ with a vector. The Radon–Nikodym derivative becomes a sum over components, and each Brownian motion gets its own drift shift. Cross-correlations are preserved (they're a diffusion property).

- **Q**: When does Girsanov fail?
  **A**: When the drift correction is too large (Novikov fails), so that the candidate density is only a local martingale and the candidate measure isn't a probability. Practical cases: drifts that grow super-linearly, or $\theta$ that blows up near a degenerate-vol boundary (e.g., 3/2 stochastic vol model).

- **Q**: What's the relationship between Girsanov and the Cameron–Martin theorem?
  **A**: Cameron–Martin is the deterministic-shift case ($\theta_s$ deterministic): adding a deterministic drift to BM produces a measure equivalent to Wiener measure, with density given by the same exponential formula. Girsanov is the strict generalization to adapted (stochastic) drift corrections.

---

**Difficulty**: Mid (statement); Senior (proof, conditions, multi-d generalizations). Asked in a majority of researcher interviews.

**Deep dive**: [Ch 14, §14.3: Girsanov Theorem](ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition)

**Related**: [Risk-neutral pricing](#interview-risk-neutral), [FTAP](#interview-ftap), [Radon-Nikodym](#interview-radon-nikodym), [Novikov](#interview-novikov), [Market price of risk](#interview-market-price-of-risk), [Measure change](#interview-measure-change)

---

### 35.5 Explain Radon-Nikodym Derivative {#interview-radon-nikodym}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Girsanov & change of measure |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 14, §14.3: Girsanov Theorem](ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition) |

#### The Core Question

If two probability measures P and Q describe the same set of events, **how can we systematically convert between them**? This is the fundamental measure-theoretic question that the Radon–Nikodym derivative answers. Once you have the conversion factor, every probabilistic quantity (expectations, conditional expectations, martingale properties) can be transformed from P-language to Q-language by a single mechanical recipe.

In finance, the Radon–Nikodym derivative is the *engine* behind every change-of-measure technique: from converting real-world to risk-neutral, to computing FX-quanto adjustments, to running importance-sampled Monte Carlo.

---

#### The Definition

Let $(\Omega, \mathcal F, \mathbb P)$ be a probability space, and let Q be another probability measure on $(\Omega, \mathcal F)$.

**Absolute continuity**: Q is **absolutely continuous** with respect to P (written Q ≪ P) if every P-null set is also Q-null:

$$
\mathbb P(A) = 0 \implies \mathbb Q(A) = 0.
$$

**Equivalence**: Q and P are **equivalent** (Q ~ P) if both Q ≪ P and P ≪ Q — same null sets in both directions.

**Radon–Nikodym Theorem**: If Q ≪ P, then there exists a non-negative random variable $Z$ (unique P-a.s.) such that $\mathbb Q(A) = \int_A Z \mathrm d\mathbb P$ for all events $A$. We write

$$
\boxed{Z = \frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}}
$$

and call $Z$ the **Radon–Nikodym derivative** of Q with respect to P.

---

#### What It Does for You

The Radon–Nikodym derivative is the conversion factor for expectations:

$$
\mathbb E^{\mathbb Q}[X] = \mathbb E^{\mathbb P}[X \cdot Z] \qquad \text{for any integrable } X.
$$

**Translation**: To take a Q-expectation, multiply the integrand by $Z$ and take a P-expectation. That's the entire mechanism.

**A small but important detail**: For the *conditional* expectation, the formula picks up an extra normalization — **Bayes' rule for conditional expectation** — where you divide by $Z_t = \mathbb E^{\mathbb P}[Z_T \mid \mathcal F_t]$ (the time-$t$ value of the density). The denominator ensures the result is a proper conditional probability under Q. This Bayes-rule form is what lets you transport the martingale property from one measure to the other.

---

#### Required Properties of Z

For $Z = \mathrm d\mathbb Q/\mathrm d\mathbb P$ to define a valid probability measure Q:

| Property | Why |
| --- | --- |
| $Z \ge 0$ a.s. | Probability measures take non-negative values |
| $Z \gt 0$ a.s. | Required for **equivalence** (not just absolute continuity); otherwise Q assigns zero probability to events P thinks are possible |
| $\mathbb E^{\mathbb P}[Z] = 1$ | $\mathbb Q(\Omega) = 1$, i.e., total probability under Q |
| If parameterized as $Z_t$ over time: $Z_t$ is a P-martingale | Required for $\mathrm d\mathbb Q/\mathrm d\mathbb P\big|_{\mathcal F_t} = Z_t$ to be a consistent measure on each filtration |

The third condition is what fails when Novikov fails — see [Novikov condition](#interview-novikov).

---

#### Worked Example — Discrete (3-State World)

To build intuition, work in a 3-state world. Let $\Omega = \{\omega_1, \omega_2, \omega_3\}$ with

| State | P probability | Q probability | $Z = \mathrm d\mathbb Q/\mathrm d\mathbb P$ |
| --- | --- | --- | --- |
| $\omega_1$ | $0.5$ | $0.2$ | $0.4$ |
| $\omega_2$ | $0.3$ | $0.5$ | $5/3$ |
| $\omega_3$ | $0.2$ | $0.3$ | $1.5$ |

Check: $\mathbb E^{\mathbb P}[Z] = 0.5 \cdot 0.4 + 0.3 \cdot (5/3) + 0.2 \cdot 1.5 = 0.2 + 0.5 + 0.3 = 1$. ✓

For any random variable $X(\omega)$:

$$
\mathbb E^{\mathbb Q}[X] = \sum_i \mathbb Q(\omega_i) X(\omega_i) = \sum_i \mathbb P(\omega_i) Z(\omega_i) X(\omega_i) = \mathbb E^{\mathbb P}[X Z].
$$

States where $Z(\omega) \gt 1$ are **upweighted** by Q; states where $Z(\omega) \lt 1$ are **downweighted**. Both measures still agree on which states are possible (none has $Z = 0$), so P ~ Q.

---

#### The Continuous-Time Form (Girsanov)

For continuous-time processes adapted to the Brownian filtration, the most useful Radon–Nikodym derivative is the **stochastic exponential**:

$$
Z_T = \exp\left(-\int_0^T \theta_s \mathrm dW_s - \tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds\right).
$$

This has the right structure: $\mathbb E^{\mathbb P}[Z_T] = 1$ (under Novikov), $Z_T \gt 0$ a.s., and the resulting Q is equivalent to P. The Brownian motion $\widetilde W_t = W_t + \int_0^t \theta_s \mathrm ds$ is then Q-Brownian. This is exactly the [Girsanov theorem](#interview-girsanov).

The $-\tfrac{1}{2}\int \theta^2 \mathrm ds$ term is **not** decoration: it's the Itô correction needed so that $\mathbb E^{\mathbb P}[Z_T] = 1$. Without it, the expected value would drift away from $1$, and $Z_T$ wouldn't normalize to a probability measure.

---

#### Connection to the Stochastic Discount Factor

In asset pricing, the Radon–Nikodym derivative shows up packaged with the discount factor:

$$
M_T = \frac{1}{B_T} \cdot \frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}, \qquad B_T = e^{\int_0^T r_s \mathrm ds}.
$$

This $M_T$ is the **stochastic discount factor (SDF)** or **pricing kernel**. It packages two pieces:

- $1/B_T$ — time value of money
- $\mathrm d\mathbb Q/\mathrm d\mathbb P$ — risk adjustment

With it, prices satisfy $V_0 = \mathbb E^{\mathbb P}[M_T \cdot V_T]$ — pricing under the *physical* measure with a state-dependent discount. The two pictures (SDF under P, risk-neutral under Q) are equivalent — see [SDF](#interview-sdf).

> **Memory hook**: $\mathrm d\mathbb Q/\mathrm d\mathbb P$ is the *risk-adjustment* component of the SDF. Multiply by $1/B_T$ to get the full SDF.

---

#### Why This Matters in Practice

| Use | What the Radon–Nikodym derivative gives you |
| --- | --- |
| **Risk-neutral pricing** | The "translation" from real-world expectations to no-arbitrage prices |
| **Importance sampling in MC** | Reweight tail-event paths so the rare event is sampled often, then divide by the Radon–Nikodym derivative to recover the unbiased estimator |
| **Statistical inference** | Likelihood ratios for diffusion-model parameters are exactly Radon–Nikodym derivatives via Girsanov |
| **Quanto / FX measures** | The change of numeraire from domestic to foreign account uses a Radon–Nikodym derivative that's an FX rate ratio |
| **Filtering theory** | Kallianpur–Striebel formula expresses the conditional law of a hidden state as a Radon–Nikodym integral |

---

#### Common Pitfalls

- **Confusing absolute continuity with equivalence.** Absolute continuity is one-directional; equivalence is two-directional. FTAP requires *equivalence*: an EMM Q ~ P, not just Q ≪ P.
- **Forgetting the Itô correction.** $Z_T = \exp(-\int \theta \mathrm dW)$ is **not** a martingale. The compensator $-\tfrac{1}{2}\int \theta^2 \mathrm ds$ is essential.
- **Conditional expectation Bayes formula.** $\mathbb E^{\mathbb Q}[X \mid \mathcal F_t] \ne \mathbb E^{\mathbb P}[X Z_T \mid \mathcal F_t]$. You need the normalizing $Z_t$ in the denominator. Forgetting this is a classic mistake when computing forward measures.
- **Applying the formula on a different filtration.** $\mathrm d\mathbb Q/\mathrm d\mathbb P$ is filtration-dependent: $Z_t$ is the derivative restricted to $\mathcal F_t$, not to all of $\mathcal F$. Using $Z_T$ when you should use $Z_t$ is a source of subtle bugs.

---

#### One-Line Memory Hooks

> $\mathrm d\mathbb Q/\mathrm d\mathbb P = Z$ is the conversion factor: $\mathbb E^{\mathbb Q}[X] = \mathbb E^{\mathbb P}[X Z]$.

> Required: $Z \ge 0$, $\mathbb E[Z] = 1$, and $Z \gt 0$ a.s. for equivalence.

> Conditional version (Bayes): $\mathbb E^{\mathbb Q}[X \mid \mathcal F_t] = \mathbb E^{\mathbb P}[X Z_T \mid \mathcal F_t] / Z_t$.

> Stochastic exponential is the *only* form that produces a martingale density on the Brownian filtration.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What's the difference between absolute continuity and equivalence?
  **A**: Absolute continuity (Q ≪ P) means P-null sets are Q-null — one direction only. Equivalence (Q ~ P) requires that *and* the reverse — same null sets both ways. Equivalence is what FTAP requires for an EMM.

- **Q**: Why must the Radon–Nikodym derivative be a martingale (in continuous time)?
  **A**: Because the measure change must be consistent across all filtrations: the time-$t$ density restricted to $\mathcal F_t$ must equal the conditional expectation of $Z_T$. That's exactly the definition of a martingale.

- **Q**: Why doesn't a plain $\exp(-\int \theta \mathrm dW)$ work without the Itô-correction $-\tfrac{1}{2}\int \theta^2 \mathrm ds$?
  **A**: Because the plain exponential has nonzero drift under Itô — its expectation isn't $1$. The correction term cancels the Itô drift exactly so that $\mathbb E[Z_T] = 1$ and $Z$ is a martingale.

- **Q**: What's the connection to the stochastic discount factor?
  **A**: SDF $= (1/B_T) \cdot (\text{Radon-Nikodym})$. It packages discounting and risk adjustment together so that pricing under P becomes one P-expectation. This is equivalent to risk-neutral pricing — same result, different bookkeeping.

- **Q**: How does this help in Monte Carlo?
  **A**: Importance sampling. To estimate a P-expectation of a tail-sensitive random variable, simulate under a measure Q that gives those tail events more weight, then correct by dividing by the importance weight (the Radon–Nikodym derivative).

---

**Difficulty**: Mid (definition and finance use); Senior (measure-theoretic foundations, conditional Bayes formula). Asked in roughly half of researcher interviews.

**Deep dive**: [Ch 14, §14.3: Girsanov Theorem](ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition)

**Related**: [Girsanov](#interview-girsanov), [Equivalent measures](#interview-equivalent-measures), [Novikov](#interview-novikov), [Risk-neutral pricing](#interview-risk-neutral), [SDF](#interview-sdf)

---

### 35.6 Explain Equivalent Measures {#interview-equivalent-measures}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Girsanov & change of measure |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing) |

#### The Core Question

In probability theory, two measures can describe the same uncertainty in many different ways. **When do two measures describe the "same world" — just with different opinions about likelihoods?** The answer is: when they're equivalent. The technical definition is small (same null sets), but the consequences are enormous: equivalence is the precondition that makes Girsanov, FTAP, and risk-neutral pricing all hang together.

The key intuition: equivalent measures **agree on what's impossible** but **disagree on what's likely**. That single distinction is what lets you reweight a real-world probability into a pricing measure without breaking no-arbitrage.

---

#### The Definition

Probability measures P and Q on $(\Omega, \mathcal F)$ are **equivalent**, written P ~ Q, if they assign measure zero to exactly the same sets:

$$
\boxed{\mathbb P(A) = 0 \iff \mathbb Q(A) = 0 \quad \text{for every } A \in \mathcal F.}
$$

Equivalently: P is absolutely continuous with respect to Q **and** Q is absolutely continuous with respect to P (both directions of the implication hold).

**Three layers of strength** worth keeping straight:

| Relationship | Means | Visual |
| --- | --- | --- |
| Q ≪ P (absolute continuity) | $\mathbb P(A) = 0 \Rightarrow \mathbb Q(A) = 0$ | Q's null sets are a superset of P's |
| P ~ Q (equivalent) | Both directions | Same null sets exactly |
| $\mathbb P \perp \mathbb Q$ (singular) | They live on *disjoint* events | $\exists A$: $\mathbb P(A) = 1$ and $\mathbb Q(A) = 0$ |

Risk-neutral pricing requires the **middle row**: an EMM that's equivalent to (not just absolutely continuous with) the physical measure.

---

#### Why "Same Null Sets" Is the Right Definition

Suppose P thinks event $A$ has positive probability but Q thinks it's impossible ($\mathbb Q(A) = 0$ but $\mathbb P(A) \gt 0$). Then:

- The Radon–Nikodym derivative $\mathrm d\mathbb Q/\mathrm d\mathbb P$ would be **zero** on $A$ (the only way Q can ignore an event P thinks is real).
- A trader who could go long on $A$ and short on $A^c$ — or some related portfolio — could **construct an arbitrage**: their position has positive value under P but zero value under the pricing measure Q.

This is why FTAP requires equivalence, not just absolute continuity. The pricing measure must agree with the real measure on which states are possible; otherwise there's a "free lunch" hiding in the disagreement.

> **Memory hook**: Equivalent measures are like two people who agree on which events can happen but quote different odds. They never call something "impossible" if the other thinks it's "possible."

---

#### The Standard Example — Girsanov Change of Measure

The cleanest example is the change from real-world P to risk-neutral Q for geometric Brownian motion:

| | Under P | Under Q |
| --- | --- | --- |
| Dynamics | $\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t$ | $\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm d\widetilde W_t$ |
| Drift | $\mu$ | $r$ |
| Vol | $\sigma$ | $\sigma$ (unchanged!) |
| Null sets | All events with $\mathbb P(A) = 0$ | The **same** set |
| Radon–Nikodym | — | $Z_T = \exp(-\int \theta \mathrm dW - \tfrac{1}{2}\int \theta^2 \mathrm ds)$, $\theta = (\mu - r)/\sigma$ |

Both measures agree that, e.g., $\mathbb P(S_T \le 0) = \mathbb Q(S_T \le 0) = 0$ (a lognormal is positive). They disagree on the probabilities of $S_T \gt K$, but they agree on the support. This makes them equivalent. ✓

The fact that $Z_T \gt 0$ a.s. is precisely the equivalence condition.

---

#### When Equivalence FAILS — Concrete Examples

These are the cases that break risk-neutral pricing or break Girsanov:

**1. Defaultable bond with possible default at $T$ under Q but never under P.**

If $\mathbb P(\text{default}) = 0$ but $\mathbb Q(\text{default}) \gt 0$, then $\mathbb Q \not\ll \mathbb P$: Q assigns weight to events P rules out. The measures are not equivalent. (This isn't directly a finance issue — usually you're fine — but it's a useful conceptual extreme.)

**2. Non-Markov drift that explodes**, breaking Novikov.

If $\theta_t$ explodes, $Z_T$ may be a strict local martingale with $\mathbb E[Z_T] \lt 1$. The candidate Q then assigns total mass less than $1$, so it's not even a probability measure — let alone an equivalent one.

**3. Dirac-mass / fully singular pair.**

Take P to be the uniform distribution on $[0,1]$ and Q to be a Dirac mass at $1/2$. These are *singular*: Q lives on the single point $\{1/2\}$, which has P-measure zero. They share no null sets — they are at the opposite end of the spectrum from equivalent.

---

#### Why This Matters in Practice

- **FTAP requires equivalence.** "No arbitrage $\iff \exists \mathbb Q \sim \mathbb P$ such that discounted prices are Q-martingales." The equivalence symbol is doing real work; without it, the theorem is false (you'd lose the right to call the pricing measure a probability of "the same world").

- **Calibration in incomplete markets.** When you calibrate a stochastic vol model to vanilla options, you're picking *one* equivalent martingale measure Q from a family of candidates. All candidates are equivalent to P — calibration just selects the one that matches market prices. Different choices give different exotic prices but agree on what's possible.

- **Importance-sampling Monte Carlo.** When you simulate under Q to estimate a P-expectation, you're using equivalence: $\mathbb P(A) = 0 \iff \mathbb Q(A) = 0$ ensures the importance-sampled estimator never has zero-divided-by-zero issues.

- **Filtering.** The conditional law of a hidden state under the observation measure is equivalent to its prior — this equivalence (via Kallianpur–Striebel) is what lets nonlinear filters reduce to integrating against a Radon–Nikodym derivative.

---

#### Common Pitfalls

- **Conflating equivalence with "equal."** Equivalent measures are *not* the same measure — they assign different probabilities. They only agree on null/non-null events.
- **Assuming all measure changes give equivalence.** Some don't: e.g., changing volatility ($\sigma \to \sigma'$ with $\sigma \ne \sigma'$) gives a *singular* measure, not an equivalent one. That's why volatility can't be "Girsanov-changed."
- **Dropping equivalence in FTAP.** "Exists an EMM" is not enough; you need "exists an EMM equivalent to P." Without it, there can be "free lunches" hiding in events the pricing measure ignores.
- **Forgetting equivalence depends on the filtration.** Two measures may be equivalent on $\mathcal F_t$ for $t \lt T$ but become singular on $\mathcal F_T$ (e.g., Brownian motion vs Brownian motion with explosion). Always specify the relevant filtration.

---

#### One-Line Memory Hooks

> P ~ Q: same null sets, both directions. They agree on impossible events; they disagree on probabilities.

> Equivalence is the *minimum* shared structure for a Radon–Nikodym derivative $Z \gt 0$ a.s. to exist.

> FTAP: "No arbitrage $\iff \exists$ EMM $\sim \mathbb P$." The equivalence is not decorative — it rules out hidden arbitrages.

> Volatility cannot be Girsanov-changed: that would produce a *singular* measure, not an equivalent one.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why isn't absolute continuity enough for FTAP?
  **A**: If Q ≪ P but not P ≪ Q, there exist events $A$ with $\mathbb P(A) \gt 0$ but $\mathbb Q(A) = 0$. A position that pays off only on $A$ has positive P-expected value but Q-price zero — that's an arbitrage from the Q-pricing perspective.

- **Q**: Are real-world and risk-neutral measures always equivalent?
  **A**: In most "nice" finance models (continuous diffusions with bounded drift correction), yes. They become non-equivalent if the change of measure tries to do something it can't: e.g., change the volatility, or absorb an explosion. In those cases the model is mis-specified or pricing is ill-posed.

- **Q**: What's the difference between equivalence and absolute continuity?
  **A**: Absolute continuity Q ≪ P is one-directional: P-null implies Q-null. Equivalence requires both directions. Equivalent $\iff$ absolutely continuous in both directions $\iff \mathrm d\mathbb Q/\mathrm d\mathbb P \gt 0$ a.s.

- **Q**: Can you change volatility via Girsanov?
  **A**: No. Volatility is a pathwise (quadratic-variation) quantity; equivalent measures share quadratic variation. Changing $\sigma$ produces a measure that's *singular* with the original (concentrated on different paths), not equivalent. This is why model risk in volatility specifications is qualitatively different from drift specifications.

- **Q**: If Novikov fails, are the candidate measures still equivalent?
  **A**: No. If Novikov fails, $\mathbb E[Z_T] \lt 1$ and $Z_T$ doesn't define a probability measure on $\mathcal F_T$. The candidate Q has total mass below $1$, so it's not equivalent to P (or even a probability).

---

**Difficulty**: Senior (measure theory). Comes up in 40–50% of researcher-track interviews, usually as a setup question to FTAP or Girsanov.

**Deep dive**: [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing)

**Related**: [FTAP](#interview-ftap), [Girsanov](#interview-girsanov), [Radon-Nikodym](#interview-radon-nikodym), [Risk-neutral pricing](#interview-risk-neutral)

---

### 35.7 State Novikov Condition {#interview-novikov}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Girsanov & change of measure |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 14, §14.4: Novikov](ch14_change_of_measure_girsanov.md#section-14-4-novikov-condition-and-when-girsanov-works) |

#### The Core Question

Girsanov's theorem produces a **candidate** density $Z_T = \exp(-\int \theta \mathrm dW - \tfrac{1}{2}\int \theta^2 \mathrm ds)$ for the change of measure. The construction is automatic — but for the candidate to actually be a probability density, $Z_T$ has to be a **true martingale** with $\mathbb E[Z_T] = 1$.

By construction, $Z_t$ is always a *local* martingale — but local martingales can be supermartingales with $\mathbb E[Z_T] \lt 1$, in which case the candidate measure $\mathrm d\mathbb Q = Z_T \mathrm d\mathbb P$ has total mass less than $1$ and isn't a probability at all.

**Novikov's condition is the standard, easy-to-check sufficient condition that closes this gap**. It tells you "this stochastic exponential is a true martingale; your Girsanov change of measure is legal."

---

#### The Statement

If $\theta_s$ is an adapted process with

$$
\boxed{\mathbb E^{\mathbb P}\left[\exp\left(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds\right)\right] \lt \infty}
$$

then the stochastic exponential

$$
Z_t = \exp\left(-\int_0^t \theta_s \mathrm dW_s - \tfrac{1}{2}\int_0^t \theta_s^2 \mathrm ds\right)
$$

is a **true martingale** on $[0, T]$, with $\mathbb E^{\mathbb P}[Z_T] = 1$.

Consequently, $\mathrm d\mathbb Q/\mathrm d\mathbb P = Z_T$ defines a probability measure Q ~ P, and Girsanov's theorem applies.

---

#### Why It's Not Automatic — Local vs. True Martingales

This is the conceptual heart of the question.

**Without Novikov**: $Z_t$ is only a *local* martingale. Local martingales can do something true martingales can't — they can leak mass through what's called a **supermartingale gap**. By Fatou's lemma:

$$
\mathbb E[Z_t] \le Z_0 = 1, \qquad \text{with strict inequality possible.}
$$

In a pathological case, $Z_t$ might converge to zero on a positive-probability set, while shooting up to infinity on the complementary set. The expectation of $Z_T$ then drops below $1$.

**Why this matters in pricing**: If $\mathbb E[Z_T] = 0.95$, your candidate Q has total probability $0.95$, not $1$. You've lost $0.05$ probability mass into the singular complement — which corresponds to a "bubble" or "explosion" set that the change of measure cannot reach. Pricing with this "measure" gives wrong answers.

> **Memory hook**: $\exp(\cdots)$ is always a positive local martingale. It's a *true* martingale only when its expectation doesn't leak — Novikov is the easy way to certify no leakage.

---

#### A Concrete Failure — The Bessel Process

The classic textbook example: take $\theta_t = c X_t^{-\alpha}$ for $X_t$ a positive Bessel process and large enough $\alpha$. Then $\theta_t$ blows up fast enough as $X_t \to 0$ that

$$
\mathbb E[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds)] = +\infty
$$

(Novikov fails). The corresponding $Z_T$ is a strict local martingale with $\mathbb E[Z_T] = 1 - \epsilon$ for some $\epsilon \gt 0$. Trying to use it for a Girsanov change of measure produces a sub-probability rather than a probability.

In finance, this is what stops you from writing down naïve Girsanov changes for, e.g., the 3/2 stochastic vol model in certain parameter regimes — the drift correction explodes near zero variance.

---

#### Hierarchy of Sufficient Conditions

Novikov is the most commonly cited sufficient condition, but several others are useful in different contexts:

| Condition | Statement | Strength | When you'd use it |
| --- | --- | --- | --- |
| **Bounded** $\theta$ | $\lvert \theta_s \rvert \le C$ a.s. | Strongest (most restrictive) | Toy models, simplest case |
| **Novikov** | $\mathbb E[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds)] \lt \infty$ | Standard | Default check |
| **Kazamaki** | $\mathbb E[\exp(\tfrac{1}{2}\int_0^T \theta_s \mathrm dW_s)] \lt \infty$ | Weaker than Novikov (works in some cases Novikov fails) | When Novikov is borderline |
| **Beneš condition** | $\lvert \theta_s \rvert^2 \le K(1 + \lvert X_s \rvert^2)$ for the underlying $X$ | Specific to coefficients $\theta(X)$ | Linear-growth $\theta$, no need to compute integrals |
| **Direct verification** | Show $Z$ is a martingale using a martingale-of-the-form-... argument | Always works (when applicable) | Pathological cases where standard conditions fail |

In practice: try Novikov first. If it fails, try Kazamaki. If both fail, you may have a genuine model-spec issue.

---

#### Why This Matters in Practice

| Situation | What Novikov tells you |
| --- | --- |
| Standard equity / FX models with bounded MPR | Novikov holds trivially; ignore |
| Stochastic vol models (Heston, SABR) | Novikov holds in the standard parameter regime; may fail in extreme regimes |
| Affine term-structure models with state-dependent MPR | Need to check Novikov for the specific model spec |
| **3/2 model and 4/2 model** | Novikov can fail; specific care needed for measure change |
| Importance sampling with aggressive drift shifts | Novikov can fail if you push the drift too hard; importance weight $Z_T$ then has mean $\ne 1$ — biases the estimator |

The bottom-line "interview answer": you check Novikov whenever your drift correction $\theta_t$ is *unbounded* and could explode. For most workhorse equity / rates models, it holds and is unremarkable.

---

#### Common Pitfalls

- **Assuming Novikov always holds.** It doesn't. In any model where $\theta$ can become unbounded (degenerate vol, explosive drift), you have to check.
- **Checking Novikov on the wrong process.** It's a condition on $\theta$ — the *Girsanov drift correction* — not on the underlying $X$ or $W$. A bounded $X$ doesn't imply bounded $\theta$.
- **Treating Novikov as necessary instead of sufficient.** It's a *sufficient* condition. $Z_T$ may still be a martingale even when Novikov fails — you just have to verify it some other way.
- **Confusing Novikov with the existence of Girsanov.** Girsanov's *statement* always produces a candidate $Z_T$. Novikov tells you whether $Z_T$ defines a probability measure. They're separate steps.

---

#### One-Line Memory Hooks

> Novikov: $\mathbb E[\exp(\tfrac{1}{2}\int \theta^2 \mathrm ds)] \lt \infty \Rightarrow Z_T$ is a true martingale.

> $Z_T$ being a stochastic exponential is automatic; $Z_T$ being a *probability density* requires Novikov.

> If Novikov fails, your "measure" leaks: $\mathbb E[Z_T] \lt 1$.

> Bounded $\theta$ $\Rightarrow$ Novikov $\Rightarrow$ Girsanov works. Most equity/FX models live here.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why isn't the stochastic exponential automatically a martingale?
  **A**: It's automatically a positive *local* martingale (apply Itô to verify). But local martingales need not be true martingales — they can be strict supermartingales whose expectation drops below $1$. Novikov is a sufficient condition that rules out this leakage.

- **Q**: What's the difference between Novikov and Kazamaki?
  **A**: Novikov uses the integral $\int \theta^2 \mathrm ds$ inside the exponential moment; Kazamaki uses the BM integral $\int \theta \mathrm dW$. Kazamaki is weaker, so it can hold when Novikov fails. Both are sufficient for the stochastic exponential to be a martingale.

- **Q**: Can you give a model where Novikov fails?
  **A**: The 3/2 stochastic vol model with variance-proportional market price of vol risk produces a divergent moment integral in some parameter ranges, breaking Novikov.

- **Q**: What happens if Novikov fails but you proceed with Girsanov anyway?
  **A**: Your candidate density has expectation below $1$, so the resulting "Q" has total mass below $1$ — not a probability measure. Pricing under it gives biased (typically too-low) prices, and the bias has the form of a "bubble" — mass that has escaped to the singular set.

- **Q**: How does Novikov interact with the Heston model?
  **A**: For the standard Heston model with the standard market-price-of-vol-risk specification, Novikov holds in the usual parameter ranges (Feller condition $2 \kappa \theta \ge \xi^2$ or weaker conditions). At extreme parameters, Novikov can become marginal; standard Heston pricing literature checks this implicitly.

---

**Difficulty**: Senior. Asked in roughly a third of researcher interviews — usually as a follow-up to Girsanov.

**Deep dive**: [Ch 14, §14.4: Novikov](ch14_change_of_measure_girsanov.md#section-14-4-novikov-condition-and-when-girsanov-works)

**Related**: [Girsanov](#interview-girsanov), [Radon-Nikodym](#interview-radon-nikodym), [Equivalent measures](#interview-equivalent-measures)

---

## c. FTAP / completeness / EMM

### 35.8 State First Fundamental Theorem of Asset Pricing {#interview-ftap}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — FTAP / completeness / EMM |
| Phase | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing) |

#### The Core Question

A market consists of traded assets and prices. **Two things you'd like to be true**:

1. **No arbitrage** — you can't make a riskless profit out of nothing.
2. **Consistent pricing** — there's a single, mathematically clean way to assign prices to all derivatives that doesn't contradict the prices of the underlying assets.

The First Fundamental Theorem of Asset Pricing (FTAP I) says these two desiderata are **the same condition**, dressed up in different language. No-arbitrage is what economists demand; the existence of a pricing measure is what mathematicians give them. FTAP I is the bridge.

---

#### The Statement

A frictionless market with traded assets $S^1, \ldots, S^n$ and a numeraire $B$ is **arbitrage-free** if and only if there exists a probability measure Q on the underlying space such that:

1. **Q is equivalent to P**: Q ~ P (same null sets — see [Equivalent measures](#interview-equivalent-measures)).
2. **Discounted asset prices are Q-martingales**: $S^i_t / B_t$ is a Q-martingale for each $i$.

Such a Q is called an **equivalent martingale measure (EMM)** or **risk-neutral measure**.

In symbols (continuous-time, single asset, deterministic $r$):

$$
\boxed{\text{No arbitrage} \iff \exists \mathbb Q \sim \mathbb P \text{ such that } e^{-rt} S_t \text{ is a } \mathbb Q\text{-martingale.}}
$$

The exact "no-arbitrage" condition that makes this a clean theorem in continuous time is **NFLVR** ("no free lunch with vanishing risk") — see [No-arbitrage hierarchy](#interview-no-arbitrage). In discrete time, plain "no arbitrage" suffices.

---

#### Why This Is Such a Big Deal

The FTAP turns an *economic* condition (no free lunch) into a *mathematical* object (a probability measure). Two consequences:

**1. Pricing becomes mechanical.** Once Q exists, *every* derivative has a no-arbitrage price given by

$$
V_t = B_t \mathbb E^{\mathbb Q}[V_T / B_T \mid \mathcal F_t].
$$

You don't need to derive prices from scratch for each new payoff — they all flow from one expectation under Q.

**2. Existence of Q becomes a *proof technique*.** To check no-arbitrage in a model, you don't need to enumerate every possible trading strategy. You just need to **construct an EMM**. If you can write down a Q under which discounted prices are martingales, the model is automatically arbitrage-free.

> **Memory hook**: FTAP says "no free lunch" (economic concept) is exactly the same as "exists pricing measure" (mathematical concept). This is the duality that makes the entire pricing toolkit work.

---

#### The Two Directions of the Theorem

Both directions of FTAP I are useful in different ways:

**($\Rightarrow$)** "No arbitrage $\Rightarrow$ EMM exists."

This is the harder direction (Hahn–Banach / separating-hyperplane argument; in continuous time, requires NFLVR and the Kreps–Yan theorem or Delbaen–Schachermayer machinery). It says: if there's no free lunch, the consistent pricing measure is *guaranteed* to exist. You don't construct it explicitly — its existence is a consequence of no-arbitrage.

**($\Leftarrow$)** "EMM exists $\Rightarrow$ no arbitrage."

This is the easier direction. Sketch: suppose $\theta$ is an arbitrage strategy with $V_0 = 0$, $V_T \ge 0$, and $\mathbb P(V_T \gt 0) \gt 0$. Under any EMM Q, discounted $V$ is a martingale (it's a self-financing trade in martingales under Q), so $\mathbb E^{\mathbb Q}[V_T/B_T] = V_0/B_0 = 0$. But $V_T/B_T \ge 0$ and $\mathbb Q(V_T \gt 0) \gt 0$ (by equivalence!), so $\mathbb E^{\mathbb Q}[V_T/B_T] \gt 0$. Contradiction.

The $\Leftarrow$ direction is what you use in practice: **construct Q → no-arbitrage is automatic**.

---

#### FTAP II — Completeness ⇔ Uniqueness of EMM

The natural follow-up theorem (covered in detail in [Completeness](#interview-completeness)): **Market is complete iff EMM is unique.**

- **Complete market** = every payoff is replicable by a self-financing trading strategy in the available assets.
- **Unique EMM** = there's exactly one probability measure equivalent to P making discounted prices martingales.

**Why these are equivalent**: If the market is complete, every claim has a unique replication price; that uniqueness pins down Q on every event. Conversely, if Q is unique, every claim has a unique no-arbitrage price (the Q-expectation), and you can construct the replicating strategy by the martingale representation theorem.

| Setting | EMM is | Market is | Pricing |
| --- | --- | --- | --- |
| Black–Scholes (single asset, single BM) | Unique | Complete | Unique price for every payoff |
| Heston (stoch vol, untraded variance) | Many | Incomplete | Range of prices; calibration picks one |
| Discrete tree with $n$ assets, $n$ states | Unique iff matrix non-singular | Complete iff matrix non-singular | Inversion problem |
| Markets with transaction costs | Many | Incomplete (technically) | Bid–ask wedge |

---

#### Worked Example — Single-Period Binomial

The simplest setting that exhibits all the FTAP machinery.

**Setup**: Stock $S_0$ today. Tomorrow, $S_1 \in \{u S_0, d S_0\}$ with $d \lt 1 + r \lt u$ (no-arbitrage condition). Bank pays $r$.

**Step 1: Construct candidate Q.** Set $q = (1 + r - d)/(u - d)$. Then $q \in (0, 1)$ (because $d \lt 1 + r \lt u$), so Q is a valid probability assigning $q$ to "up" and $1 - q$ to "down."

**Step 2: Verify martingale property.**

$$
\mathbb E^{\mathbb Q}\left[\frac{S_1}{1 + r}\right] = q \cdot \frac{u S_0}{1 + r} + (1 - q) \cdot \frac{d S_0}{1 + r} = S_0.
$$

Discounted stock is a Q-martingale. ✓

**Step 3: Conclude.** EMM exists, so by FTAP I, no arbitrage. EMM is unique (only one $q$ works), so by FTAP II, market is complete.

**Step 4: Use it.** Any payoff $\Phi(S_1) \in \{\Phi_u, \Phi_d\}$ has price $V_0 = (q \Phi_u + (1 - q)\Phi_d)/(1 + r)$. Done.

This entire pricing apparatus is FTAP I and II in their simplest setting.

---

#### When Things Get Interesting (Continuous Time)

In continuous time, "no arbitrage" needs to be strengthened to **NFLVR** to get a clean if-and-only-if:

- Plain "no arbitrage" excludes a strategy with $V_0 = 0$, $V_T \ge 0$, $\mathbb P(V_T \gt 0) \gt 0$ — but doesn't exclude **doubling-strategy-like** schemes that approximate this in the limit.
- **NUPBR** (no unbounded profit with bounded risk) excludes strategies that bound risk while letting profit go to infinity.
- **NFLVR** = NA + NUPBR. The Delbaen–Schachermayer theorem (the rigorous continuous-time FTAP) is "NFLVR $\iff$ exists $\sigma$-martingale measure."

For most finance models you meet, this distinction is technical: there's no doubling strategy, NA = NFLVR, and the standard FTAP statement applies. But for theoretical interviews and to explain why "the FTAP" is delicate in continuous time, knowing the hierarchy matters.

See [No-arbitrage hierarchy](#interview-no-arbitrage).

---

#### Why This Matters in Practice

| Question | FTAP-based answer |
| --- | --- |
| Is this model arbitrage-free? | Construct an EMM. If you can, yes. |
| What's the price of this exotic? | $e^{-rT} \mathbb E^{\mathbb Q}[\Phi]$ under any EMM (in complete markets, doesn't matter which) |
| Why are there bid-ask spreads on exotics in practice? | Because the market is incomplete (transaction costs, illiquid hedging instruments), so EMM isn't unique, so there's a range of arbitrage-free prices |
| Why does calibration matter so much for exotics? | In incomplete markets, you're picking *one* EMM from a family — different choices give different exotic prices |
| When is "the market price" of an option well-defined? | When the market is complete or when supply-demand has converged on a calibration-implied Q |

---

#### Common Pitfalls

- **Forgetting the equivalence requirement.** "Exists an EMM" isn't enough; you need "exists an EMM equivalent to P." Without equivalence, the Q might assign zero probability to events P thinks are real — that's exactly the loophole arbitrages exploit.
- **Confusing "no arbitrage" with "complete."** No-arbitrage gives you *some* EMM; completeness gives you a *unique* EMM. Both are real-world concerns, but they're separate.
- **Thinking the EMM is unique in incomplete markets.** It isn't. Calibration picks one from many. Two desks calibrating the same model to the same vanillas can produce different exotic prices if their numerical machinery picks different EMMs.
- **Ignoring NFLVR vs NA in continuous time.** For most workhorse models the distinction is academic; for theoretical bond-pricing or limit arguments it matters and you should be aware of it.

---

#### One-Line Memory Hooks

> No arbitrage $\iff$ exists EMM. The economic and mathematical conditions are the same statement.

> Complete market $\iff$ unique EMM. Black–Scholes lives here; stochastic vol does not.

> To check no-arbitrage: try to build an EMM. If you can, you're done.

> EMM $\sim \mathbb P$ is the equivalence requirement. Drop it and arbitrages can hide.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is "equivalent measure" and why is it required?
  **A**: Same null sets in both directions. Required because if Q ignores events P thinks are possible, those events become arbitrage opportunities (the pricing measure prices them at zero, but they have real probability of paying off).

- **Q**: What's the difference between NA, NUPBR, and NFLVR?
  **A**: NA — no one-shot free lunch. NUPBR — no strategy with bounded risk and unbounded profit. NFLVR — no approximate arbitrage (no sequence of strategies converging to a free lunch). NA is weakest; NFLVR is strongest. Continuous-time FTAP needs NFLVR.

- **Q**: Give an example of an incomplete market.
  **A**: Stochastic vol model: two Brownian motions (one for stock, one for variance), but only the stock is traded. You can hedge stock risk with delta, but you can't hedge variance risk because there's no traded variance. Result: infinitely many EMMs (one for each choice of "market price of variance risk"); price bounds rather than unique prices.

- **Q**: How do you test for arbitrage in a model?
  **A**: Three approaches. (1) Construct an EMM — if you can, no arbitrage. (2) Solve for state prices and check non-negativity plus the discount-sum constraint. (3) For surfaces, check no-arb shape constraints (butterflies $\ge 0$, calendars monotone) — see [Arbitrage detection](#interview-arbitrage-detection).

- **Q**: What does FTAP say when there are dividends?
  **A**: Replace the spot with the *total return* process (cumulative dividends added back). The discounted total return is a Q-martingale; equivalently, the spot has Q-drift $r - q$ for continuous dividend yield $q$.

- **Q**: How does FTAP relate to Girsanov?
  **A**: FTAP says an EMM exists. Girsanov tells you *how to construct it*: take the market price of risk $\theta = (\mu - r)/\sigma$, build the stochastic-exponential density, define Q via that Radon–Nikodym derivative. FTAP is existence; Girsanov is construction.

---

**Difficulty**: Mid on the statement; Senior on the proof and on the NFLVR distinction. Asked in roughly 60% of researcher-track interviews.

**Deep dive**: [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing)

**Related**: [No-arbitrage hierarchy](#interview-no-arbitrage), [Completeness](#interview-completeness), [Risk-neutral pricing](#interview-risk-neutral), [Equivalent measures](#interview-equivalent-measures), [Girsanov](#interview-girsanov), [Martingale](ch34_interview_foundations_stoch_calc.md#interview-martingale)

---

### 35.9 No-Arbitrage Hierarchy (NA / NUPBR / NFLVR) {#interview-no-arbitrage}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — FTAP / completeness / EMM |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing) |

#### The Core Question

Discrete-time pricing has a single notion of "no arbitrage" and FTAP just works. **In continuous time, things get subtle**: you can have models with no "obvious" arbitrage but where strategies *approximate* arbitrage in the limit, and these approximations break the theory.

The right notion of "no arbitrage" for continuous-time FTAP is therefore a hierarchy. Three conditions, increasing in strength: **NA, NUPBR, NFLVR**. Knowing which one shows up in which theorem statement is exactly what senior interviewers test.

---

#### The Three Conditions

| Condition | Statement | Excludes |
| --- | --- | --- |
| **NA** (No Arbitrage) | No self-financing strategy with $V_0 = 0$, $V_T \ge 0$, $\mathbb P(V_T \gt 0) \gt 0$ | One-shot free lunches |
| **NUPBR** (No Unbounded Profit with Bounded Risk) | No sequence of strategies $\theta^n$ with $V^n_T \ge -1$ and $V^n_T \to \infty$ in probability | Strategies with capped downside but unbounded upside |
| **NFLVR** (No Free Lunch with Vanishing Risk) | NA + NUPBR; no sequence of strategies with $V^n_0 = 0$ that converges to a free lunch | Approximate arbitrages — the closure-of-arbitrage pathology |

**Strength order**: $\text{NFLVR} \Rightarrow \text{NA}$ and $\text{NFLVR} \Rightarrow \text{NUPBR}$. NFLVR is the strongest of the three; NA alone is the weakest.

---

#### The Doubling-Strategy Pathology

The canonical example of why NA isn't enough in continuous time:

**Setup**: A casino lets you bet on a fair coin. Standard strategy: double your bet after each loss. With infinite credit and infinite time, you eventually win and walk away with a profit. Each *individual* strategy you implement (capped at some maximum bet) has no arbitrage; the *limit* across capped strategies is a free lunch.

In continuous-time finance, the analogue is constructing a sequence of self-financing strategies that bound the loss but let the profit drift to infinity. Each $\theta^n$ might satisfy NA; the family $\{\theta^n\}$ collectively violates "no approximate arbitrage."

**NUPBR** rules these out: it says you can't have strategies whose downside is bounded (risk-controlled) while their upside grows without limit.

**NFLVR** is the strongest: even taking limits of strategies, you can't approximate a free lunch.

> **Memory hook**: NA = "no one free lunch." NFLVR = "not even a sequence of almost-free lunches."

---

#### Why Continuous-Time FTAP Needs NFLVR

The Delbaen–Schachermayer theorem (the rigorous continuous-time FTAP, 1994):

$$
\text{NFLVR} \iff \exists \text{ equivalent } \sigma\text{-martingale measure } \mathbb Q \sim \mathbb P.
$$

Why NFLVR specifically?

- **NA alone** is too weak: there exist NA models with no EMM (the doubling-style pathologies).
- **NUPBR alone** is also too weak: there exist NUPBR models without EMM (specific examples in DS 1994).
- **NFLVR** = NA + NUPBR is exactly the right strength: it implies an equivalent $\sigma$-martingale measure exists, which is what you need for risk-neutral pricing.

In discrete time, NA = NFLVR (the doubling pathology requires a continuum of trading dates), so the standard FTAP statement under "NA" works. In continuous time, you need the stronger condition.

---

#### When You Actually Encounter Each Condition

| Setting | Which condition is binding? | Why |
| --- | --- | --- |
| **Discrete-time models** (binomial, $n$-period trees) | NA | Equivalent to NFLVR in finite settings |
| **Standard continuous diffusions** (BS, Heston, OU) | NA = NUPBR = NFLVR | "Nice" models satisfy all three; the distinction is invisible |
| **Strict local-martingale price processes** | NA, but not NFLVR | Some bond bubbles (CEV with $\beta \gt 1$) satisfy NA but violate NFLVR |
| **Models with "free lunch" approximations** | NFLVR fails | Theoretical constructions (doubling-style); not standard finance models |
| **Markets with frictions** | Definitions modify | Usually need to enrich the framework (proportional costs, NUPBR with friction) |

The key takeaway: for almost any model you'll meet on a desk, NFLVR holds and the distinction is academic. But you should know it because it's where the "*standard FTAP statement*" is technically loose, and senior interviewers love this gotcha.

---

#### A Quick Visual Hierarchy

```
            Strength
              ↑
   NFLVR  ────────────  needed for continuous-time FTAP
     │
   NUPBR  ────────────  rules out doubling-style "no risk, infinite return"
     │
    NA   ────────────  rules out one-shot arbitrages (sufficient in discrete time)
              ↓
            Weakest
```

Each level rules out a strictly larger class of pathologies.

---

#### Why This Matters in Practice

- **Theoretical pricing**: When you write down a stochastic-vol or jump model, you should be aware that "I checked there's no obvious arbitrage" is *NA*, which is technically weaker than what FTAP needs in continuous time.

- **Bubble-aware models**: Some asset-pricing literature studies models that satisfy NA but not NFLVR — these have "bubble" components in prices that the standard pricing measure can't capture. Useful for understanding crashes / disequilibrium pricing.

- **Numerical artifacts**: When discretizing a continuous-time model into a tree or grid, NA in the discrete approximation is automatic; NFLVR in the limit may not be. If a model is borderline, your discretization could mask a continuum-level issue.

- **Funding-cost models** (XVA): When you add bid-ask spreads or funding costs, the framework needs to be enriched to keep NUPBR meaningful. There's a whole subfield on this.

---

#### Common Pitfalls

- **Treating NA, NUPBR, NFLVR as interchangeable.** They aren't. NFLVR $\Rightarrow$ NA but not vice versa.
- **Stating FTAP as "NA $\iff$ EMM exists" in continuous time.** That's the discrete-time statement. The continuous-time analogue requires NFLVR.
- **Worrying about the distinction in standard models.** For Black–Scholes, Heston, etc., all three are equivalent. The distinction matters only at the boundary of well-posedness.
- **Confusing $\sigma$-martingale measure with martingale measure.** In some pathological models the EMM is only a $\sigma$-martingale measure (a strict generalization). For most finance models they coincide, but the rigorous DS statement uses $\sigma$-martingale.

---

#### One-Line Memory Hooks

> NA $\le$ NUPBR $\le$ NFLVR. NFLVR is what continuous-time FTAP requires.

> NA blocks one-shot arbitrages. NUPBR blocks bounded-risk-unbounded-profit. NFLVR blocks even approximate arbitrages.

> In discrete time, all three coincide. In continuous time, the gap is real but usually invisible for standard models.

> Doubling strategy = the classical pathology that motivates NUPBR.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why does continuous-time FTAP need NFLVR instead of just NA?
  **A**: In continuous time, you can construct strategies that satisfy NA but approximate a free lunch in the limit (doubling-style strategies, scaled-up versions). NA alone doesn't preclude these limit pathologies; NFLVR explicitly rules out such sequences. The Delbaen–Schachermayer (1994) theorem proves NFLVR is the right condition for an equivalent $\sigma$-martingale measure to exist.

- **Q**: Can you give an example where NA holds but NFLVR fails?
  **A**: The Delbaen–Schachermayer paper (and follow-up works) construct theoretical examples — typically models with strict local-martingale price processes, where the price has a bubble component. In standard finance models you don't encounter this.

- **Q**: What's the difference between a martingale measure and a $\sigma$-martingale measure?
  **A**: $\sigma$-martingale is a slight generalization needed when the asset price isn't integrable enough to be a true martingale under any equivalent measure. For "well-behaved" prices (locally bounded, polynomial moments) the two coincide. The DS theorem uses $\sigma$-martingale because it's the right level of generality.

- **Q**: How does this all simplify in discrete time?
  **A**: Hugely. In discrete time, NA = NUPBR = NFLVR (the limit pathologies require a continuum of trading dates). The discrete FTAP is the original Dalang–Morton–Willinger result: NA iff exists EMM. No sigma-martingale technicality needed.

---

**Difficulty**: Senior (continuous-time technicality). Asked when interviewers want to probe rigorous-pricing depth — typically only at researcher / quant-strategist roles.

**Deep dive**: [Ch 15, §15.3: FTAP](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing)

**Related**: [FTAP](#interview-ftap), [Risk-neutral pricing](#interview-risk-neutral), [Girsanov](#interview-girsanov), [Equivalent measures](#interview-equivalent-measures)

---

### 35.10 Completeness ⇔ Unique EMM {#interview-completeness}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — FTAP / completeness / EMM |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 15: Complete vs Incomplete Markets](ch15_risk_neutral_pricing_fundamental_theorems.md#visual-understanding-complete-vs-incomplete-market) |

#### The Core Question

Black–Scholes gives one price for a European call. Heston gives a *family* of arbitrage-free prices for the same call — and only one of them is "the" market price. **Why does the same payoff have a unique price under one model and a range of prices under another?**

The answer is **completeness**: a property of the *market* (asset structure), not of the option. In a complete market, every payoff is hedgeable, so its price is pinned down by the cost of replication. In an incomplete market, some payoffs aren't hedgeable, so multiple prices are simultaneously arbitrage-free, and you need an extra criterion to pick one.

The Second Fundamental Theorem of Asset Pricing (FTAP II) says completeness is *exactly* the uniqueness of the EMM.

---

#### Two Definitions, One Theorem

**Definition (Completeness)**: A market is **complete** if every $\mathcal F_T$-measurable payoff $\Phi$ (with appropriate integrability) can be replicated by a self-financing trading strategy in the available assets:

$$
\Phi = V_0 + \int_0^T \theta_s \cdot \mathrm dS_s \quad \text{for some self-financing } \theta.
$$

**Definition (Unique EMM)**: There is exactly one equivalent martingale measure Q ~ P such that discounted asset prices are Q-martingales.

**FTAP II**: Under no-arbitrage (NFLVR), these are equivalent:

$$
\boxed{\text{Market is complete} \iff \text{EMM is unique.}}
$$

In other words: the *replicating-portfolio uniqueness* and the *pricing-measure uniqueness* are the same thing.

---

#### Why "Complete = Unique EMM" — The Intuition

**Forward direction** ($\Rightarrow$): Completeness $\Rightarrow$ Unique EMM.

If every payoff is replicable, then for each payoff $\Phi$ there's a unique replication price. By no-arbitrage, that price equals $V_0 = \mathbb E^{\mathbb Q}[\Phi/B_T]$ for *every* EMM Q. So $\mathbb E^{\mathbb Q_1}[\Phi/B_T] = \mathbb E^{\mathbb Q_2}[\Phi/B_T]$ for all $\mathbb Q_i$ EMMs and all $\Phi$ — which forces $\mathbb Q_1 = \mathbb Q_2$ (a measure is determined by all of its expectations).

**Reverse direction** ($\Leftarrow$): Unique EMM $\Rightarrow$ Completeness.

If Q is unique, the **martingale representation theorem** says every Q-martingale (in particular the discounted price of any payoff) can be written as a stochastic integral against the discounted asset prices. That stochastic integral *is* the replicating strategy.

> **Memory hook**: Replication uniqueness $\Leftrightarrow$ pricing-measure uniqueness. Both are saying "the model has enough degrees of freedom in trading to pin down every price."

---

#### The Counting Argument (Sources of Risk vs. Number of Assets)

A practical heuristic for completeness:

| Setting | Sources of risk | Tradeable assets (excluding bank account) | Complete? |
| --- | --- | --- | --- |
| Black–Scholes | 1 BM ($W^S$) | 1 (stock) | Yes |
| Heston | 2 BMs ($W^S$, $W^V$) | 1 (stock) | **No** |
| Heston with traded variance swap | 2 BMs | 2 (stock + var swap) | Yes |
| Multi-currency, $n$ FX rates | $n$ BMs | $n$ FX forwards | Yes |
| Jump-diffusion (single jump source) | 1 BM + 1 Poisson | 1 (stock) | **No** (jump risk unhedgeable) |
| Local volatility $\sigma(S, t)$ | 1 BM | 1 (stock) | Yes |

**Rule of thumb**: Market is complete iff the number of (independent) traded risk drivers equals the number of risk factors in the model. Add a non-traded factor (stochastic vol, jumps) and you typically lose completeness; add a traded hedge instrument and you can recover it.

---

#### The Black–Scholes Example (Complete)

In the Black–Scholes model, $\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t$. The Brownian motion $W$ is the only risk source, and $S$ is the only traded risky asset. Single risk source, single traded asset.

- **EMM**: Unique. Girsanov gives exactly one $\theta = (\mu - r)/\sigma$, hence one Q.
- **Replication**: Any payoff $\Phi(S_T)$ has a unique replicating strategy via $\Delta_t = \partial V/\partial S$ (where $V$ is the BS price function).
- **Pricing**: One number, with no ambiguity.

This is the textbook "complete market" story.

---

#### The Heston Example (Incomplete)

In Heston, the variance has its own dynamics:

$$
\mathrm dV_t = \kappa(\theta - V_t) \mathrm dt + \xi \sqrt{V_t} \mathrm dW^V_t, \quad \mathrm dS_t = \mu S_t \mathrm dt + \sqrt{V_t} S_t \mathrm dW^S_t,
$$

with $W^S, W^V$ correlated. Two sources of risk ($W^S$, $W^V$); only one traded asset (the stock).

- **EMM**: Many. Girsanov gives a *one-parameter family* of EMMs, indexed by the choice of "market price of variance risk" $\lambda$.
- **Replication**: Vanilla options aren't perfectly replicable by trading the stock alone — variance risk is unhedgeable.
- **Pricing**: A range of arbitrage-free prices. Calibration to liquid vanillas determines $\lambda$ implicitly, picking one Q from the family.

**How the desk handles this**: calibrate Heston parameters (including $\lambda$) to vanilla market prices. The calibrated Q is then used for *exotics* — but exotics priced under different calibrations can disagree, even though both are consistent with vanilla quotes.

---

#### Pricing Choices in Incomplete Markets

When EMM isn't unique, you must add a criterion. Common choices:

| Criterion | What it picks | Used in |
| --- | --- | --- |
| **Calibration to vanillas** | The Q matching observed vanilla prices | Standard practice for exotics on equities, FX |
| **Minimal martingale measure (MMM)** | The Q whose density's "extra" martingale part is orthogonal to traded-asset martingales (Föllmer–Schweizer) | Locally-risk-minimizing hedging |
| **Minimal-entropy martingale measure (MEMM)** | The Q minimizing relative entropy H(Q ∥ P) | Exponential-utility indifference pricing |
| **Utility-indifference / Mertonian** | The Q implied by an investor's utility | Real-options, illiquid claims |
| **Superhedging $\mathbb Q^{\sup}$** | The Q giving the largest arbitrage-free price | Conservative pricing, regulatory capital |
| **Subhedging $\mathbb Q^{\inf}$** | The Q giving the smallest arbitrage-free price | Lower bound for negotiation |

MMM and MEMM are *different* measures (they minimize different objectives) and only coincide in special cases — don't equate them.

In practice, calibration is the dominant choice — every other criterion is a theoretical alternative.

> **Memory hook**: Incomplete market $=$ "model + dynamics" gives a range of prices. To get one number, pin one EMM via calibration or another criterion.

---

#### Why This Matters in Practice

| Question | Completeness-aware answer |
| --- | --- |
| Why does every Black–Scholes desk give the same call price? | Because BS is complete: unique EMM, unique price. |
| Why do different desks give different prices for cliquets / exotic vol products? | Because the underlying model is incomplete: each desk's calibration picks a different EMM. |
| Why does adding a variance swap to your hedging universe sharpen exotic prices? | Because the variance swap completes the market for variance risk: with it, the EMM becomes unique relative to that risk factor. |
| Why are jump-risk premia hard to estimate? | Because jump risk is unhedgeable in standard models — incomplete market — so the price reflects a market-implied (unhedged) risk premium that varies across calibrations. |
| Why do exotic-options prices have wider bid-ask spreads than vanillas? | Because incompleteness creates an inherent model-risk wedge. Bid-ask compensates for the dealer's exposure to the unhedgeable component. |

---

#### Common Pitfalls

- **"Incomplete means I can't price."** Wrong. You can price, but the price isn't unique without an extra criterion.
- **Confusing model completeness with market completeness.** A model is "complete" if it specifies dynamics for everything tradeable; a *market* is complete if those dynamics + available trades pin down every payoff. Heston's *model* is fine; the Heston *market* (without traded variance) is incomplete.
- **Treating BS as a "real" model in incomplete-market situations.** Real markets are incomplete. Black–Scholes is a useful approximation, not a description; assuming completeness when the underlying market is actually incomplete (e.g., because of stochastic vol) leads to systematic mispricing of exotics.
- **Picking the wrong calibration target.** In an incomplete market, calibrating to one set of products (e.g., short-dated vanillas) determines an EMM that may not match prices on a different set (e.g., long-dated barriers). Always calibrate to instruments closest to what you're pricing.

---

#### One-Line Memory Hooks

> Complete $\iff$ Unique EMM (FTAP II). Same statement in two languages.

> Counting heuristic: complete iff #(traded assets) = #(risk factors).

> Black–Scholes is complete; Heston isn't. Real markets are mostly incomplete.

> In incomplete markets, calibration *picks one EMM* from a family. Different calibrations $=$ different exotic prices.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What does "complete market" mean precisely?
  **A**: Every $\mathcal F_T$-measurable payoff $\Phi$ (with sufficient integrability) can be written as $\Phi = V_0 + \int_0^T \theta_s \cdot \mathrm dS_s$ for some self-financing strategy $\theta$. Every payoff is replicable by trading.

- **Q**: Why does "complete" imply "unique EMM"?
  **A**: If the market is complete, every payoff has a unique replication price. By no-arbitrage, this price equals $\mathbb E^{\mathbb Q}[\Phi/B_T]$ for every EMM Q. Two measures that agree on all expectations of all payoffs must be equal — so EMM is unique.

- **Q**: Why does "unique EMM" imply "complete"?
  **A**: By the martingale representation theorem (under "nice" filtrations, e.g., Brownian), every Q-martingale can be written as a stochastic integral against the discounted asset price. The integrand *is* the replicating strategy, so every payoff is replicable.

- **Q**: Give an example of an incomplete market.
  **A**: Heston (stochastic volatility with no traded variance product). Two Brownian motions ($W^S$, $W^V$) but only one traded risky asset (the stock). Variance risk is unhedgeable, so you have a one-parameter family of EMMs indexed by the market price of variance risk.

- **Q**: How do you price in an incomplete market?
  **A**: You can't get a unique no-arbitrage price; you get a range. The standard recipe: pick a model, calibrate to liquid market instruments (vanillas), and use the calibrated Q to price exotics. Different calibrations give different prices; that's the bid-ask of model risk.

- **Q**: Why isn't reality complete?
  **A**: Frictions (transaction costs, bid-ask, position limits), discrete trading, unhedgeable risks (stochastic vol, jumps, default), and instruments without traded hedges. Most of derivatives risk management is about quantifying and managing the wedge between theoretical replication and reality.

---

**Difficulty**: Mid for the statement, Senior for the equivalence proof, the role of MRT, and incomplete-market pricing rules.

**Deep dive**: [Ch 15: Complete vs Incomplete Markets](ch15_risk_neutral_pricing_fundamental_theorems.md#visual-understanding-complete-vs-incomplete-market)

**Related**: [FTAP](#interview-ftap), [Incomplete markets](#interview-bounds), [Hedging](ch36_interview_black_scholes_greeks.md#interview-delta-hedging), [Heston](ch37_interview_vol_surface_models.md#interview-heston), [Risk-neutral pricing](#interview-risk-neutral)

---

### 35.11 Incomplete Markets and Price Bounds {#interview-bounds}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — FTAP / completeness / EMM |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 15, §15.5: Incomplete Markets](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-5-incomplete-markets-and-pricing-bounds) |

#### The Core Question

In a complete market, every payoff has a unique no-arbitrage price. But real markets aren't complete — stochastic vol, jumps, transaction costs, illiquid hedging instruments, and discrete trading all create unhedgeable residual risk.

**In an incomplete market, "the no-arbitrage price" of a payoff isn't a single number — it's an interval.** Every price inside the interval is consistent with no-arbitrage; every price outside the interval admits arbitrage. The width of the interval is the *bid-ask of model risk*: a quantitative measure of how much the unhedgeable component can move the price.

Understanding the structure of these bounds — and how desks resolve them in practice — is what this question tests.

---

#### The Bounds

For a payoff $\Phi$ in an incomplete market, define:

**Superhedging price** $V^{\sup}_0$:

$$
V^{\sup}_0 = \inf \{ V_0 : \exists \text{ self-financing } \theta \text{ s.t. } V_0 + \int_0^T \theta \cdot \mathrm d S \ge \Phi \text{ a.s.} \}.
$$

**Subhedging price** $V^{\inf}_0$:

$$
V^{\inf}_0 = \sup \{ V_0 : \exists \text{ self-financing } \theta \text{ s.t. } V_0 + \int_0^T \theta \cdot \mathrm d S \le \Phi \text{ a.s.} \}.
$$

**Bounds**: Any arbitrage-free price of $\Phi$ lies in $[V^{\inf}_0, V^{\sup}_0]$.

**Dual representation**: Under technical conditions (NFLVR + integrability),

$$
V^{\sup}_0 = \sup_{\mathbb Q \in \mathcal M} \mathbb E^{\mathbb Q}\left[\Phi/B_T\right], \qquad V^{\inf}_0 = \inf_{\mathbb Q \in \mathcal M} \mathbb E^{\mathbb Q}\left[\Phi/B_T\right],
$$

where $\mathcal M$ is the set of all EMMs. The bounds are **the largest and smallest expectations across all consistent pricing measures**.

> **Memory hook**: Superhedging = "pay the most an EMM might think it's worth." Subhedging = "pay the least." Width = model risk.

---

#### Why Superhedging Is Often Useless in Practice

The superhedging price is theoretically clean but often **prohibitively expensive**. Famous result: in incomplete markets with stochastic volatility, the superhedge price for a European call equals the *upper bound on volatility* in the model — i.e., to superhedge, you'd assume the worst-case future volatility for every possible path.

For a call with vol bounded above by $\sigma^{\max}$, the superhedge price is essentially the Black–Scholes price at $\sigma^{\max}$. If $\sigma^{\max} = 200$% (a realistic worst-case for short-dated equity options), the superhedge price is many multiples of any sensible market price.

**Lesson**: Superhedging gives a *worst-case bound*, not a *quoting price*. Real desks live in the *interior* of the bounds and accept residual risk.

---

#### Three Practical Pricing Choices

When the bounds are too wide to use, you pick a single price by adding extra structure:

**1. Calibration to liquid market instruments.**

Pick the EMM $\mathbb Q^\star$ that matches observed prices of vanilla options. This is what every desk does in practice. Different choices of calibration target (short-dated vs long-dated vanillas, ATM vs OTM) give slightly different $\mathbb Q^\star$ — that is the practical model risk.

**2. Hedging-objective-based pricing.**

- **Locally risk-minimizing hedge** (Föllmer–Schweizer): Pick the hedging strategy that minimizes the variance of the hedging error at every instant. The associated EMM is the **minimal martingale measure (MMM)**, characterized by an orthogonality condition: the "extra" martingale part of its density does not co-move with traded-asset martingales.
- **Variance-optimal hedge**: Pick the strategy that minimizes the global variance of the terminal hedging error. The associated measure is the **variance-optimal martingale measure**, generally different from the MMM.
- **Exponential-utility / minimal-entropy hedge**: Maximize expected exponential utility $-\exp(-\gamma W_T^\theta)$ under P. The associated EMM is the **minimal-entropy martingale measure (MEMM)**, the Q minimizing relative entropy H(Q ∥ P). **MEMM and MMM are different measures** — they minimize different objectives (entropy vs an L^2-style orthogonality criterion) and only coincide in special cases.

**3. Utility-indifference pricing.**

For an investor with utility $U$, the **indifference price** is the amount $V_0$ such that:

$$
\sup_{\theta} \mathbb E^{\mathbb P}\left[U(W_T^{\theta} - \Phi)\right] = \sup_{\theta} \mathbb E^{\mathbb P}\left[U(W_T^{\theta} + V_0)\right].
$$

That is: "the price that leaves you indifferent between selling the option and not." Lives strictly inside the bounds; depends on your risk aversion. Used in real-options pricing, illiquid hedge funds.

---

#### The Heston Example, Concretely

Take the Heston stochastic-volatility model. The EMM family is parameterized by the **market price of variance risk** $\lambda$:

$$
\mathrm d V_t = [\kappa(\theta - V_t) - \lambda V_t] \mathrm d t + \xi \sqrt{V_t} \mathrm d W_t^{V,\mathbb Q} \quad \text{(under } \mathbb Q\text{)}.
$$

For each $\lambda \in \mathbb R$, you get a different $\mathbb Q_\lambda$ — and a different price for an exotic.

| $\lambda$ choice | What it represents | Price implication |
| --- | --- | --- |
| $\lambda = 0$ | "MMM-like" — variance has its P-drift | Sensible default; matches some calibration choices |
| $\lambda \gt 0$ | Investors demand a premium for selling variance | Lower variance under Q, lower exotic prices |
| $\lambda \lt 0$ | Investors pay a premium to buy variance | Higher variance under Q, higher exotic prices |
| Market-calibrated $\lambda$ | Whatever matches observed vanilla prices | Standard desk practice |

**The price of any exotic shifts smoothly as you change $\lambda$**. That's the visible impact of incompleteness.

---

#### Why This Matters in Practice

| Practical question | Incomplete-market answer |
| --- | --- |
| Why do bid-ask spreads on exotics dwarf those on vanillas? | The dealer is exposed to unhedgeable residual risk; the spread compensates them for it |
| Why does calibration "work" for vanillas but not always for exotics? | Calibration pins down Q on the calibrated products, but residual freedom remains for products that depend on different aspects of the model |
| What's "model risk reserve"? | A capital reserve sized by the *width of the price bounds* — i.e., model uncertainty quantified |
| Why do volatility traders care about the vol risk premium? | It's the empirical signature of the gap between P and the market-calibrated Q — directly observable from realized vs implied vol |
| When do you reach for utility-based pricing? | For genuinely illiquid claims (private equity, structured products, unhedgeable insurance) where calibration data is sparse |

---

#### Common Pitfalls

- **Reporting only one price for an exotic.** In an incomplete market, you should know (and ideally report) the price *range*, not just one number. The range is the model-risk wedge.
- **Confusing the MMM with the calibrated Q.** They're different EMMs in general. MMM is theoretically clean but rarely matches market prices; the calibrated Q is what desks actually use.
- **Using superhedge prices for quoting.** They're absurdly conservative. Use them only as worst-case capital reserves, not as quoting prices.
- **Calibrating to one product class and pricing another without checking.** A model calibrated only to short-dated ATM vanillas may misprice barrier options. Always check that the calibrated Q is appropriate for the target product.

---

#### One-Line Memory Hooks

> Incomplete market $\Rightarrow$ price *interval*, not price *number*.

> Superhedge / subhedge: largest / smallest EMM-expectation. Theoretical clean; often too wide for quoting.

> Calibration $=$ choosing one EMM from the family. Different calibrations $=$ different exotic prices.

> Width of bounds $=$ model risk. Empirically: bid-ask of exotics.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is the superhedging price?
  **A**: The smallest amount of initial capital with which a self-financing strategy can dominate the payoff *pathwise* (a.s.). Dual: the supremum of $\mathbb E^{\mathbb Q}[\Phi/B_T]$ over all EMMs. Often impractically high; gives a worst-case bound.

- **Q**: Why isn't there a single no-arbitrage price in incomplete markets?
  **A**: Because the EMM isn't unique. Each EMM gives a different (consistent) price, and all of them are arbitrage-free. The market doesn't "know" which one to pick without additional input (calibration, utility, hedging criterion).

- **Q**: Give a concrete example of an incomplete market and how desks price in it.
  **A**: Heston with no traded variance product. Family of EMMs indexed by market price of variance risk $\lambda$. Desks calibrate to vanilla options, which determines $\lambda$ implicitly. The calibrated Q is then used for exotics — though different calibrations (different vanilla sets) can give different exotic prices.

- **Q**: What's the difference between superhedging and the typical traded price?
  **A**: Superhedging is a worst-case-over-all-EMMs price. Traded prices live in the interior of $[V^{\inf}, V^{\sup}]$, typically much closer to a model-calibrated EMM expectation. The gap is what the dealer keeps as model-risk compensation.

- **Q**: Can you have a complete market without a unique EMM?
  **A**: No — that would contradict FTAP II. Completeness *implies* unique EMM. The two are equivalent under standard assumptions.

- **Q**: How do dealers manage their incompleteness exposure in practice?
  **A**: Reserve against model-risk (capital set aside roughly proportional to the width of bounds), diversify across exotic positions to reduce concentration in unhedgeable components, hedge the unhedgeable risks as best they can with imperfect proxies (vol futures, variance swaps, basket strategies), and ramp into illiquid trades slowly.

---

**Difficulty**: Senior. Asked when interviewers want to probe practical model-risk awareness; less about the formula, more about how desks live with incompleteness.

**Deep dive**: [Ch 15, §15.5: Incomplete Markets](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-5-incomplete-markets-and-pricing-bounds), [Ch 21, §21.1: Heston Model](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions)

**Related**: [Completeness](#interview-completeness), [Risk-neutral pricing](#interview-risk-neutral), [Heston](ch37_interview_vol_surface_models.md#interview-heston), [FTAP](#interview-ftap)

---

## d. Numeraire & T-forward

### 35.12 Change of Numeraire {#interview-numeraire}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Numeraire & T-forward |
| Phase | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 14, §14.5.4: Change of Numeraire](ch14_change_of_measure_girsanov.md#1454-change-of-numeraire) |

#### The Core Question

The standard risk-neutral measure Q uses the **bank account** $B_t = e^{rt}$ as its numeraire — the "unit of account" against which prices are martingales. But this choice is convenient only sometimes; for many products (rates derivatives, FX, exchange options), the bank account is the *wrong* numeraire and the natural one is something else.

**The change of numeraire technique lets you swap numeraires and get a new measure under which a different ratio is the martingale.** This dramatically simplifies pricing for many products: messy SDEs with state-dependent drifts become clean martingale statements under the right measure.

Once you internalize the principle — "pricing is conjugating expectations to a smart unit of account" — most fixed-income and FX pricing folds into a small number of patterns.

---

#### The Theorem

Let $N_t$ be any strictly positive **traded asset** (a numeraire candidate). The **numeraire measure** Q^N is defined by

$$
\frac{\mathrm d \mathbb Q^N}{\mathrm d \mathbb Q} = \frac{N_T / N_0}{B_T / B_0}.
$$

Under Q^N, **the price of any traded asset $V$ divided by the numeraire $N$ is a martingale**:

$$
\boxed{\frac{V_t}{N_t} = \mathbb E^{\mathbb Q^N}\left[\frac{V_T}{N_T} \mid \mathcal F_t\right].}
$$

This generalizes the standard $V_t/B_t = \mathbb E^{\mathbb Q}[V_T/B_T \mid \mathcal F_t]$ statement. The bank account $B_t$ is just one numeraire among many; *any* strictly positive tradable can play the role.

---

#### Why the Numeraire Must Be Tradable and Positive

Two requirements, both essential:

**1. Strictly positive ($N_t \gt 0$ a.s.)**: You're going to divide by $N_t$, so it can't be zero or negative. Bank account, traded bond prices, traded asset prices, basket values — all qualify if positive. The risk-free rate itself $r$ doesn't qualify (it can be zero or negative).

**2. Tradable**: This is the deep one. The change-of-measure formula relies on $V/N$ being a Q^N-martingale, and this in turn relies on the existence of a self-financing strategy that *generates* the numeraire. If you pick a non-tradable process (say, a forecast index), no self-financing strategy can hold it, the equivalence-of-pricing argument breaks, and you can introduce arbitrage.

**Counterexample**: Picking the "expected dividend yield" as numeraire — not a tradable asset, doesn't work.

> **Memory hook**: Tradable + positive. Anything else and you're not changing numeraires; you're introducing model risk.

---

#### How the Measure Change Works (Girsanov in Disguise)

Going from Q to Q^N is a Girsanov change of measure with a specific drift adjustment determined by the volatility of $N$. Concretely, suppose under Q:

$$
\mathrm d N_t = r N_t \mathrm d t + \sigma_N(t) N_t \mathrm d W_t^{\mathbb Q}.
$$

Then $\widetilde W_t = W_t^{\mathbb Q} - \int_0^t \sigma_N(s) \mathrm d s$ is a Q^N-Brownian motion. For any other traded asset $V$ with $\mathrm d V_t / V_t = r \mathrm d t + \sigma_V \mathrm d W_t^{\mathbb Q}$:

$$
\mathrm d V_t / V_t = (r + \sigma_V \sigma_N) \mathrm d t + \sigma_V \mathrm d \widetilde W_t \quad \text{(under } \mathbb Q^N\text{)}.
$$

The drift picks up a **covariance term** $\sigma_V \sigma_N$ — the correlation between $V$ and the new numeraire. This is the source of *convexity adjustments* (see [Convexity adjustments](#interview-convexity-adjustments)).

---

#### Three Canonical Numeraire Choices

**(a) Bank account $B_t = e^{rt}$ → standard risk-neutral measure Q**

Default for equities, FX (in domestic-currency framework), commodities. $V_t / B_t$ is a Q-martingale. Pricing formula: $V_0 = e^{-rT} \mathbb E^{\mathbb Q}[V_T]$.

**(b) Zero-coupon bond $P(t, T)$ → T-forward measure Q^T**

Default for any payoff settled at a single fixed maturity $T$ (caps, floors, swaptions, FX forwards). Pricing formula: $V_0 = P(0, T) \mathbb E^{\mathbb Q^T}[V_T]$.

The big advantage: under Q^T, the **$T$-forward rate** is a martingale. This makes Black-style pricing formulas work for rates products.

See [T-Forward Measure](#interview-t-forward-measure).

**(c) Stock as numeraire → stock measure Q^S**

Useful for products that pay off in shares (employee stock options, exchange options, FX-style equity products). Under Q^S, $1/S_t$ is a Q^S-martingale; the pricing of an exchange option (call on $S^1/S^2$) becomes a one-dimensional Black–Scholes computation.

---

#### Worked Example — Exchange Option (Margrabe)

You want to price an option to exchange asset $S^2$ for asset $S^1$ at time $T$: payoff $(S^1_T - S^2_T)^+$.

**Without change of numeraire**: A two-dimensional pricing problem. Need to integrate over the joint distribution of $(S^1_T, S^2_T)$ — messier than a vanilla.

**With change of numeraire**: Use $S^2$ as the numeraire. Define $X_t = S^1_t / S^2_t$, the *relative price*. Under $\mathbb Q^{S^2}$, $X_t$ is a martingale (it's a tradable-divided-by-tradable). The payoff in $S^2$-units is $(X_T - 1)^+$, which depends on a single random variable $X_T$.

Pricing reduces to:

$$
V_0 = S^2_0 \cdot \mathbb E^{\mathbb Q^{S^2}}\left[(X_T - 1)^+\right] = S^2_0 \cdot \text{BS}(X_0, K=1, \sigma_X, T),
$$

where $\sigma_X^2 = \sigma_1^2 - 2 \rho \sigma_1 \sigma_2 + \sigma_2^2$ is the volatility of the *relative price*.

A 2D problem becomes a 1D Black–Scholes calculation. **That's the whole reason to learn change of numeraire.**

---

#### Why This Matters in Practice

| Product | Right numeraire | Reason |
| --- | --- | --- |
| Equity vanilla / exotic | $B_t$ (bank account) | Standard; $V/B$ martingale under Q |
| Cap / floor / swaption | $P(t, T)$ ($T$-bond) | Forward rate is martingale under Q^T; Black formula works |
| Quanto option (FX-adjusted equity) | Foreign bank account | Eliminates FX-stock covariance term explicitly |
| Exchange option (Margrabe) | One of the two assets | Reduces 2D to 1D Black–Scholes |
| LIBOR market model | $T_i$-forward bonds | Each LIBOR rate is a martingale under its own forward measure |
| Vanilla CMS rate | $T$-forward — but rate isn't martingale, hence convexity adjustment | Mismatch between "natural" measure and SDE measure |

---

#### Common Pitfalls

- **Picking a non-traded numeraire.** Fatal. Always check tradability.
- **Picking a numeraire that can hit zero.** Some "natural" choices (e.g., a zero-coupon bond near default) violate strict positivity. The change-of-measure formula breaks.
- **Forgetting the drift adjustment.** When you switch numeraires, every other asset's drift picks up a covariance term ($\sigma_V \sigma_N$). Ignore this and you'll mis-price.
- **Confusing change of numeraire with change of measure.** They're related but not identical. Change of numeraire *induces* a specific change of measure; not every change of measure corresponds to a numeraire change.
- **Re-discounting after the change.** The pricing formula under Q^N is $V_0 = N_0 \mathbb E^{\mathbb Q^N}[V_T / N_T]$ — *don't* multiply by $e^{-rT}$ as well. The $N_0$ is the discount.

---

#### One-Line Memory Hooks

> Pick numeraire $N$ → under Q^N, $V/N$ is a martingale. That's the entire content.

> Bank account is the default numeraire; $T$-bond, stock, basket are all valid alternatives.

> Numeraire must be (1) strictly positive and (2) traded. Drop either and the construction breaks.

> Change of numeraire = Girsanov with drift correction $\sigma_N$. Drift of any other asset shifts by $\sigma_V \cdot \sigma_N$.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why must the numeraire be a traded asset?
  **A**: Because the change-of-measure formula relies on the existence of a self-financing strategy that "is" the numeraire. If $N$ isn't tradable, no such strategy exists, the martingale property of $V/N$ under Q^N doesn't follow from no-arbitrage, and you can introduce phantom arbitrage opportunities.

- **Q**: How does the change of numeraire formula relate to Girsanov?
  **A**: It's a specific Girsanov measure change with $\theta_t = -\sigma_N(t)$ (where $\sigma_N$ is the volatility of the new numeraire). The Radon–Nikodym derivative $\mathrm d \mathbb Q^N / \mathrm d \mathbb Q = (N_T/N_0)/(B_T/B_0)$ is a stochastic exponential with this specific $\theta$.

- **Q**: What's the right numeraire for pricing a swaption?
  **A**: The annuity $A(t) = \sum_i \tau_i P(t, T_i)$ over the swaption's payment dates. Under the **annuity measure** (or "swap measure"), the swap rate is a martingale, which makes Black-style swaption pricing formulas work.

- **Q**: When does change of numeraire give you nothing?
  **A**: When the payoff is intrinsically tied to the bank account (e.g., a pure cash-settled option) or when no other natural numeraire simplifies the dynamics. For standard equity vanillas, Q (bank-account numeraire) is already optimal.

- **Q**: How is this used in FX?
  **A**: Spot FX rate $X^{f/d}$ relates two currencies. Under domestic risk-neutral measure $\mathbb Q^d$, $X$ has drift $r^d - r^f$ (interest rate differential). Switching to foreign risk-neutral measure $\mathbb Q^f$ via numeraire change makes $1/X$ a martingale — exactly the right structure for foreign-currency-denominated derivatives.

---

**Difficulty**: Mid on the statement; Senior on applications (FX, quanto, swaption, CMS). Asked in roughly half of senior interviews.

**Deep dive**: [Ch 14, §14.5.4: Change of Numeraire](ch14_change_of_measure_girsanov.md#1454-change-of-numeraire)

**Related**: [T-forward measure](#interview-t-forward-measure), [Quanto](ch41_interview_american_exotics.md#interview-quanto), [Exchange option](ch41_interview_american_exotics.md#interview-exchange), [Convexity adjustments](#interview-convexity-adjustments), [Girsanov](#interview-girsanov)

**See also (rates context)**: in fixed-income work, Q^T (with the $T$-bond $P(t,T)$ as numeraire) is the standard pricing measure for caps, floors, and swaptions. Forward rates are martingales under Q^T, which is exactly the property that makes Black-style pricing formulas work for rate products. Convexity adjustments (Topic 35.14 below) are the price corrections you owe when the natural payoff measure differs from the measure your dynamics live under.

---

### 35.13 T-Forward Measure {#interview-t-forward-measure}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Numeraire & T-forward |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 14, §14.5.4C: T-Forward Measure](ch14_change_of_measure_girsanov.md#1454c-t-forward-measure---interest-rate-derivative) |

#### The Core Question

In equity pricing, the bank account $B_t = e^{rt}$ is the natural numeraire and standard risk-neutral Q does the job. **But for rates derivatives — caps, floors, swaptions — the bank account is exactly the wrong choice.**

The issue: when interest rates are stochastic, the discount factor $e^{-\int_t^T r_s \mathrm d s}$ is a random variable that is **correlated with the payoff**. Pricing under Q requires you to compute $\mathbb E^{\mathbb Q}\left[e^{-\int_t^T r_s \mathrm d s} \cdot \Phi_T\right]$ — an expectation of a **product** that is hard to separate.

The **$T$-forward measure Q^T** fixes this by using the $T$-maturity zero-coupon bond as the numeraire. Under Q^T, the random discount factor disappears from the expectation entirely, and pricing reduces to one clean expectation of the payoff alone.

---

#### The Formula

Take $N_t = P(t, T)$ (price at time $t$ of a zero-coupon bond paying $1$ at maturity $T$) as the numeraire. The associated measure Q^T — the **$T$-forward measure** — is defined by

$$
\frac{\mathrm d \mathbb Q^T}{\mathrm d \mathbb Q} = \frac{1/P(0, T)}{B_T / B_0} = \frac{1}{P(0, T)} \cdot \frac{1}{B_T}.
$$

The pricing formula for a payoff $\Phi$ paid at time $T$ becomes:

$$
\boxed{V_t = P(t, T) \cdot \mathbb E^{\mathbb Q^T}\left[\Phi \mid \mathcal F_t\right].}
$$

Compare this with the standard Q formula, where the stochastic discount $e^{-\int r \mathrm ds}$ sits *inside* the expectation. Under Q^T that stochastic discount has been **absorbed into the numeraire** $P(t, T)$ — which is observable today, not a random object inside an expectation.

> **Memory hook**: The $T$-bond is "today's deterministic discount factor." Use it as numeraire and stochastic discounting evaporates.

---

#### The Big Win — Forward Rates Are Martingales

The defining property of Q^T: the **$T$-forward rate** $f(t, T)$ — the rate you can lock in today to borrow/lend at time $T$ — is a Q^T-martingale.

More generally, any forward price for a $T$-maturity contract is a Q^T-martingale:

$$
F_t^{(T)} = \mathbb E^{\mathbb Q^T}\left[F_T^{(T)} \mid \mathcal F_t\right] = \mathbb E^{\mathbb Q^T}\left[S_T \mid \mathcal F_t\right].
$$

That is: the forward price is the Q^T-conditional expectation of the future spot. **No drift correction**. This makes Black-style pricing formulas work directly for forwards.

---

#### Black's Formula — Why It Works

Black's formula (1976) prices European options on forwards (caps, floors, swaptions, futures options) as if the forward were lognormal under Q^T:

$$
\text{Caplet}(t, T) = P(t, T) \cdot \tau \cdot \big[F_t \cdot N(d_1) - K \cdot N(d_2)\big],
$$

with $d_{1,2} = (\ln(F/K) \pm \tfrac{1}{2}\sigma^2 (T-t)) / (\sigma\sqrt{T-t})$. The structure is identical to Black–Scholes, but instead of a stock price you have the forward $F$, instead of $e^{-rT}$ you have $P(t, T)$, and the volatility $\sigma$ is the volatility **under** Q^T.

**Why this works**: $F_t$ is a Q^T-martingale, so $\mathbb E^{\mathbb Q^T}[F_T] = F_t$ — exactly the no-drift condition that makes the Black–Scholes formula pop out of the lognormal expectation. The change of numeraire is what transforms the messy stochastic-rate problem into a clean Black-formula problem.

---

#### The Three Standard Numeraire Measures Side-by-Side

| Measure | Numeraire | Pricing formula | Martingale property |
| --- | --- | --- | --- |
| Q (risk-neutral) | $B_t = e^{\int r \mathrm d s}$ | $V_t = \mathbb E^{\mathbb Q}\left[e^{-\int_t^T r \mathrm d s} \Phi \mid \mathcal F_t\right]$ | $V/B$ is martingale |
| Q^T ($T$-forward) | $P(t, T)$ | $V_t = P(t, T) \mathbb E^{\mathbb Q^T}[\Phi \mid \mathcal F_t]$ | $V/P(\cdot, T)$ is martingale; $T$-forward is martingale |
| Q^A (annuity / swap) | Annuity $A(t) = \sum_i \tau_i P(t, T_i)$ | $V_t = A(t) \mathbb E^{\mathbb Q^A}[\Phi \mid \mathcal F_t]$ | Swap rate $S(t)$ is martingale; Black swaption formula works |

Each measure makes a different rate (forward rate, swap rate) a martingale — that's the *raison d'être* of the choice.

---

#### Worked Example — Caplet Pricing

A caplet with strike $K$, settling at time $T$ on a LIBOR/forward rate $L(T-\tau, T)$ pays $\tau \cdot (L(T-\tau, T) - K)^+$.

**Standard Q approach**: Need to compute

$$
\mathbb E^{\mathbb Q}\left[e^{-\int_0^T r_s \mathrm d s} \cdot \tau (L - K)^+\right]
$$

— an expectation of a product. The discount factor and the LIBOR are correlated; you can't separate them without a model.

**Q^T approach**: $L(T-\tau, T)$ has a clean Q^T-martingale property (forward rate). Assume lognormal under Q^T with volatility $\sigma$. Then:

$$
\text{Caplet} = P(0, T) \cdot \tau \cdot \mathbb E^{\mathbb Q^T}\left[(L - K)^+\right] = P(0, T) \cdot \tau \cdot \big[L_0 N(d_1) - K N(d_2)\big].
$$

Direct Black formula. The change of numeraire is what made this possible.

---

#### Why Forward Rates Are Martingales — Quick Argument

Under Q^T, the price ratio $V_t / P(t, T)$ is a martingale for any traded asset $V$. Now consider the *replicating portfolio* for a forward rate agreement (FRA): borrow at $t$ via a $T-\tau$ bond, invest in a $T$-bond. The price ratio of this strategy to $P(t, T)$ depends only on $L(t, T-\tau, T)$ — and since the strategy's price-ratio is a Q^T-martingale, so is the LIBOR rate it determines.

The argument is one application of "tradable / numeraire is a Q^N-martingale," instantiated for a specific portfolio whose discounted-by-$P(t,T)$ value tracks the forward rate.

---

#### Why This Matters in Practice

| Situation | Why use Q^T? |
| --- | --- |
| Pricing a vanilla caplet/floorlet | Black formula works directly under Q^T |
| Pricing a European swaption | Use annuity measure (analogous construction); swap rate is martingale |
| Pricing a European bond option | Use the $T$-forward measure where $T$ is the bond's maturity |
| Avoiding stochastic-discount-factor headaches | Q^T separates discount from payoff |
| Calibrating LIBOR market models | Each LIBOR has its own forward measure; LIBOR market model is built around this |
| Convexity adjustments | When the natural payoff measure differs from Q^T, you owe a covariance correction (see [Convexity adjustments](#interview-convexity-adjustments)) |

---

#### Common Pitfalls

- **Double-discounting.** The pricing formula under Q^T is $V_t = P(t, T) \mathbb E^{\mathbb Q^T}[\Phi]$. Don't multiply by $e^{-rT}$ as well — the $P(t, T)$ is the discount.
- **Mixing measures within the same calculation.** If your dynamics are written under Q but you take expectations under Q^T, you've lost the martingale property and the formula is wrong. Apply the change of numeraire to the dynamics first.
- **Assuming the LIBOR is a Q-martingale.** It isn't — only the *discounted bond price* is. The LIBOR is a Q^T-martingale; under Q it has a non-trivial drift.
- **Using Q^T for payoffs that don't settle at $T$.** If the payoff has multiple cashflow dates (swap, exotic), Q^T doesn't help — you need a different numeraire (annuity, multi-leg).

---

#### One-Line Memory Hooks

> Q^T uses $P(t, T)$ as numeraire. Forward rates are Q^T-martingales.

> Pricing formula: $V_t = P(t, T) \mathbb E^{\mathbb Q^T}[\Phi]$. The stochastic discount is gone.

> Black's formula for caplets/swaptions = Black–Scholes algebra under the right Q^T (or annuity) measure.

> If the payoff settles at $T$, use Q^T. If it settles at multiple dates, use the annuity.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why is the $T$-forward measure useful for rates derivatives?
  **A**: Because under Q^T, the stochastic discount factor $e^{-\int r \mathrm d s}$ is absorbed into the numeraire $P(t, T)$ — which is known today. The pricing formula becomes a single expectation of the payoff (no random discount inside), and forward rates become martingales, which makes Black-style pricing formulas work directly.

- **Q**: What is the LIBOR market model and how does it use Q^T?
  **A**: LMM models forward LIBOR rates $L_i(t)$ as lognormal under their own forward measure $\mathbb Q^{T_{i+1}}$. Each LIBOR is a martingale under its specific forward measure, but to evolve all of them simultaneously you need to choose a "reference" measure (often the spot/terminal measure) and apply drift adjustments — exactly the change-of-numeraire algebra.

- **Q**: How is the swaption analogue constructed?
  **A**: Use the **annuity** $A(t) = \sum_i \tau_i P(t, T_i)$ as numeraire. Under the **annuity measure** Q^A, the swap rate is a martingale, and the swaption value is $A(0) \mathbb E^{\mathbb Q^A}[(\text{Swap rate} - K)^+]$ — direct Black formula.

- **Q**: What are convexity adjustments in this context?
  **A**: They appear when a payoff settles at one time but depends on a rate that is a martingale under a **different** measure. Switching measures introduces a covariance term — the **convexity adjustment**. Example: CMS (constant-maturity swap) products, where the payoff settles at one date but depends on a swap rate naturally martingale under the annuity measure.

- **Q**: Is Q^T unique?
  **A**: Yes — once you fix the numeraire $P(t, T)$, the associated measure is uniquely determined by the change-of-numeraire formula. There's no model-risk freedom in *choosing* Q^T once $P(t, T)$ is given.

---

**Difficulty**: Senior (rates foundation). Asked in nearly all rates-quant interviews; cross-asset interviewers ask only the conceptual version.

**Deep dive**: [Ch 14, §14.5.4C: T-Forward Measure](ch14_change_of_measure_girsanov.md#1454c-t-forward-measure---interest-rate-derivative), [Ch 29: Swaption Pricing](ch29_cross_asset_survey.md#swaptions)

**Related**: [Change of numeraire](#interview-numeraire), [Black model](ch43_interview_rates_cross_asset_desk.md#interview-black-model), [Convexity adjustments](#interview-convexity-adjustments)

---

<a id="interview-cms"></a>
### 35.14 Convexity Adjustments (Futures / Quanto / CMS) {#interview-convexity-adjustments}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Numeraire & T-forward |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 15, §15.4.3: Numeraires / Drift Adjustments](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-3-numeraires-and-forward-measures) |

#### The Core Question

A "convexity adjustment" is a price correction that shows up whenever the **measure under which a payoff is naturally settled** differs from the **measure under which the underlying rate is a martingale**. The mismatch produces a covariance term that you owe (or are owed) — the convexity adjustment.

The single most common interview confusion: people think convexity adjustments are about Jensen's inequality on the payoff. They're partly that, but more fundamentally they're about **measure mismatch**. Once you see the mismatch as the source, all three canonical examples (futures vs forwards, quanto, CMS) fall into one pattern.

---

#### The Three Sources of Convexity Adjustments

Convexity adjustments arise from any combination of:

1. **Measure mismatch**: payoff naturally settles in measure Q^A, underlying is martingale under Q^B, $A \ne B$.
2. **Jensen effects**: nonlinear payoff $\Phi$ means $\mathbb E[\Phi(X)] \ne \Phi(\mathbb E[X])$.
3. **Numeraire-underlying covariance**: when the chosen numeraire $N_t$ and the underlying $X_t$ co-move, the change-of-measure drift adjustment introduces a covariance term.

In practice, source (1) is the most common — Jensen's effect by itself is usually folded into the numerical machinery (e.g., expectation of a lognormal already accounts for the Jensen correction).

---

#### The General Formula (One-Liner)

If a payoff is settled in measure Q^A but the underlying is a martingale under a different measure Q^B, the difference between the two expectations is approximately a **covariance** between the underlying and the ratio of the two numeraires (plus higher-order terms). Schematically:

> **Convexity adjustment $\approx \text{Cov}(\text{underlying},\ \text{numeraire ratio})$.**

If the two numeraires don't co-move with the underlying, the adjustment is zero. If they do, you owe (or earn) the covariance.

---

#### Three Canonical Examples

**(a) Futures vs. Forward — Same Underlying, Different Settlement**

A forward contract settles at maturity $T$; a futures contract is **marked-to-market daily** with cash margin flow at the prevailing risk-free rate. Result:

- **Forward price** is the Q^T-martingale (settles at $T$, uses $T$-bond as numeraire).
- **Futures price** is the Q-martingale (daily cash flows compound at $r$, uses bank account as numeraire).

If $r$ is stochastic and correlated with the underlying $S$, futures and forward prices differ. With $D_T = e^{-\int_0^T r_s \mathrm d s}$, futures (Q-martingale) is $E^Q[S_T]$ and forward (Q^T-martingale) is $E^Q[S_T D_T]/E^Q[D_T]$, so:

$$
F^\ast_0 - F_0 = -\frac{\mathrm{Cov}^Q[S_T, D_T]}{E^Q[D_T]} \approx +\mathrm{Cov}^Q\left[\int_0^T r_s \mathrm d s, S_T\right].
$$

The first equality is exact; the second linearizes $D_T$ to first order in rate volatility.

**Sign intuition**: positive correlation between rates and $S$ makes $D_T$ fall when $S_T$ rises, so the covariance with $D_T$ is negative and $F^\ast_0 \gt F_0$. The long-futures investor receives margin in high-rate environments and pays in low-rate environments — both favorable. For S&P 500 vs rates (slightly negative correlation) the effect is small; for commodities with strong rate co-movement it can matter.

**(b) Quanto — FX-Adjusted Equity / Foreign-Currency Payoff**

A quanto option pays in domestic currency the value of a foreign-currency payoff (e.g., pays USD the value of a Nikkei call expressed in JPY). Under the foreign risk-neutral measure the Nikkei has drift $r^f$, but settlement is in USD via the domestic numeraire.

With $X$ the FX rate (domestic-per-foreign, so $X$ has Q^d-drift $r^d - r^f$) and $\rho$ the correlation between the foreign asset $S$ and $X$, the foreign asset drift under Q^d is:

$$
\mu_S^{\mathbb Q^d} = r^f - \rho \sigma_S \sigma_X.
$$

The $-\rho \sigma_S \sigma_X$ piece is the **quanto drift adjustment**. It comes from requiring the FX-converted price $X S$ to be a Q^d-tradable: the cross-variation between $S$ and $X$ adds $+\rho \sigma_S \sigma_X$ to the drift of $XS$, so the foreign asset drift must shed that to keep $XS/B^d$ a Q^d-martingale. Sign depends on the correlation between the foreign asset and the FX rate.

**(c) CMS (Constant-Maturity Swap) — Rate Settled at Wrong Time**

A CMS payoff is a swap rate $S_{T_1}$ — naturally a Q^A-martingale under the annuity measure — paid at time $T_1$ under the $T_1$-forward measure Q^{T_1}.

Switching measures from Q^A to Q^{T_1}:

$$
\mathbb E^{\mathbb Q^{T_1}}[S(T_1)] = S(0) + \text{convexity adjustment}.
$$

The CMS convexity adjustment is typically **positive** (CMS rate $\gt$ forward swap rate). Intuition: the Radon–Nikodym derivative for the move from Q^A to Q^{T_1} is proportional to $1/A(T_1)$ — and when rates rise, both the swap rate $S(T_1)$ and $1/A(T_1)$ rise. So Q^{T_1} **over-weights** high-rate states relative to Q^A, pushing the expectation up: $\mathbb E^{\mathbb Q^{T_1}}[S(T_1)] \gt S(0)$.

---

#### The Pattern Behind All Three

Each example follows the same template:

| Example | "Natural" measure of underlying | Settlement measure | Source of mismatch | Sign of adjustment |
| --- | --- | --- | --- | --- |
| Futures vs forward | Q^T (forward) | Q (futures) | Stochastic rates correlated with $S$ | Depends on $\rho(r, S)$ |
| Quanto | $\mathbb Q^{\text{foreign}}$ (foreign asset) | $\mathbb Q^{\text{domestic}}$ (paid in USD) | FX-asset correlation | Depends on $\rho(S, \text{FX})$ |
| CMS | Q^A (annuity / swap rate) | Q^{T_1} (paid at one date) | Convexity of annuity in rate | Typically positive |

You can recognize a convexity-adjustment situation any time you see a payoff settled in a measure different from the one its underlying is "naturally" a martingale under.

---

#### Why This Matters in Practice

- **Pricing accuracy**: Ignoring convexity adjustments mis-prices everything from short-dated futures (small effect) to long-dated CMS spread options (large effect). Production rates models all include them.
- **Risk management**: Convexity adjustments expose you to *cross-product Greeks* — sensitivity to correlations between assets, rates, FX. Standard delta/vega doesn't capture them.
- **Calibration**: Some models (e.g., LMM with skewed dynamics) tune their parameters to match observed convexity adjustments in CMS quotes — a calibration target distinct from vanilla swaption vols.
- **Quanto and triple-quanto products**: Multi-currency exotics can have layered convexity adjustments; getting them all right is most of the work in pricing.

---

#### Common Pitfalls

- **Assuming the adjustment is positive.** It depends on the correlation. CMS is typically positive; quanto can be either sign; futures vs forward is small but signed.
- **Confusing convexity-adjustment sources.** Jensen's effect ($\Phi$ nonlinear in $X$) is *not* the same as measure-mismatch (the underlying being a martingale under a different measure). Both can contribute; understand which you're computing.
- **Linear approximations that miss the cross term.** Convexity adjustments are often $O(\sigma^2 \rho)$ — second-order in volatilities. First-order (delta-only) approximations miss them.
- **Mixing measures in a single calculation.** If you compute $\mathbb E^{\mathbb Q^A}$ but use Q^B-dynamics, you'll either double-count or zero-out the convexity adjustment. Always know which measure your dynamics are written under.

---

#### One-Line Memory Hooks

> Convexity adjustment = covariance between underlying and numeraire-ratio.

> Three sources: (1) measure mismatch, (2) Jensen on nonlinear payoff, (3) numeraire-underlying covariance.

> CMS positive; quanto sign-of-correlation; futures-vs-forward small unless rates co-move strongly with the underlying.

> If your payoff settles at a time/numeraire different from its underlying's natural martingale measure, you have a convexity adjustment.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why is the futures price different from the forward price?
  **A**: Forwards settle at maturity (clean Q^T-martingale); futures are marked-to-market daily, so margin flows compound at the risk-free rate (Q-martingale). If $r$ is stochastic and correlated with $S$, the two measures aren't identical, producing a covariance term — the convexity adjustment.

- **Q**: What is the quanto drift adjustment?
  **A**: When pricing a foreign-currency payoff in domestic currency, switching from foreign to domestic numeraire introduces a drift correction $-\rho \sigma_{\text{asset}} \sigma_{\text{FX}}$ to the foreign asset's dynamics. It's the cross-correlation between the foreign asset and the FX rate, expressed as a measure-change drift.

- **Q**: Why is CMS convexity typically positive?
  **A**: The ratio of the annuity to the $T_1$-bond is convex in rates: when rates rise, the annuity falls more than proportionally. Switching measures from annuity to $T_1$-forward, the cross-term involves Cov(swap rate, annuity ratio) which is positive. Net: CMS rate exceeds the forward swap rate by the convexity adjustment.

- **Q**: How do you compute these in practice?
  **A**: For CMS, the standard approach uses a "convexity replication" portfolio of swaptions — pricing the CMS as a static replication of European swaptions. For quanto, parametric models (Garman–Kohlhagen extended to quanto) give closed-form. For futures-forward, the adjustment is small for short-dated equity futures and large for long-dated commodity futures with rate-correlated underlyings.

- **Q**: Is the convexity adjustment risk-free or model-dependent?
  **A**: Model-dependent. Different model assumptions about correlations, volatilities, and term structure of correlations produce different convexity adjustments. The adjustment is sensitive to the model, which is why convexity calibration is its own discipline in rates desks.

---

**Difficulty**: Mid on the qualitative concept; Senior on quantitative computation, especially for CMS and quanto.

**Deep dive**: [Ch 15, §15.4.3: Numeraires / Drift Adjustments](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-3-numeraires-and-forward-measures), [Ch 29: Volatility Swaps (Convexity Adjustment)](ch29_cross_asset_survey.md#volatility-swaps)

**Related**: [Jensen's inequality](ch34_interview_foundations_stoch_calc.md#interview-jensen), [Quanto](ch41_interview_american_exotics.md#interview-quanto), [Change of numeraire](#interview-numeraire), [T-forward measure](#interview-t-forward-measure)

---

## e. Senior depth (P10) — study last

### 35.15 Risk-Neutral Probabilities (Discrete-Time) {#interview-risk-neutral-probs}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Junior |
| Deep dive | [Ch 15, §15.4: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md#15-4-risk-neutral-pricing-sdf-identity-and-numeraires) |

#### The Core Question

Continuous-time risk-neutral pricing involves Girsanov, stochastic exponentials, and abstract probability machinery. **In discrete-state, finite-period markets, the same idea is concrete: just numbers**. You take state prices, normalize by the bond price, and what falls out are *probabilities* that make discounted asset values average to today's prices.

These risk-neutral probabilities $q_i$ are the same Q as in the continuous-time story — but you can compute them without any measure theory. The discrete construction is the cleanest pedagogical introduction to the entire framework, and senior interviewers often start here to test whether you understand "risk-neutral probability" as a *mathematical pricing device* rather than a "true" probability.

---

#### Definition

In a finite-state market with $n$ states realized at time $T$:

- **State prices** $\phi_i$ — today's price of an Arrow–Debreu security paying USD 1 in state $i$ and zero otherwise.
- **Bond price** $P(0, T) = \sum_i \phi_i$ — today's price of a security paying USD 1 in *every* state.

Define the **risk-neutral probability** of state $i$:

$$
\boxed{q_i = \frac{\phi_i}{P(0, T)}.}
$$

With a constant rate $r$, $P(0, T) = e^{-rT}$, so

$$
q_i = e^{rT} \phi_i, \qquad \sum_i q_i = 1.
$$

**Read it**: state prices already weight payoffs by both probability and discount; dividing by the bond price strips out the discount, leaving pure (synthetic) probabilities.

---

#### Why It's Called a "Probability"

The $q_i$ values satisfy the three axioms of a probability:

1. $q_i \ge 0$ for all $i$ (assuming no arbitrage; equivalent to $\phi_i \ge 0$).
2. $\sum_i q_i = 1$ (by construction, since $\sum \phi_i = P(0, T)$ and we divided by it).
3. $q_i \gt 0$ iff $\phi_i \gt 0$ iff the state is "real" (achievable in the market).

So mathematically, $\{q_i\}$ is a probability distribution. But it is **not** the real-world probability — it's a synthetic pricing device.

> **Memory hook**: Real probability $p_i$ is **what you bet on**. Risk-neutral probability $q_i$ is **what you discount with**.

---

#### The Pricing Formula

Once you have $q_i$, the price of any payoff is the discounted risk-neutral expectation:

$$
V_0 = \sum_i \phi_i \cdot \Phi_i = e^{-rT} \sum_i q_i \Phi_i = e^{-rT} \mathbb E^{\mathbb Q}[\Phi].
$$

This is risk-neutral pricing, in three lines, with no continuous-time machinery. The $q_i$ encode all the no-arbitrage structure of the market; everything else is just averaging payoffs against them and discounting.

---

#### Worked Example — One-Period, Three-State Market

Suppose the stock today is $S_0 = 100$, and tomorrow the stock can be in three states:

| State | $S_T$ |
| --- | --- |
| Up ($i=1$) | 120 |
| Mid ($i=2$) | 100 |
| Down ($i=3$) | 90 |

Suppose we observe state prices $\phi \approx (0.317, 0.500, 0.133)$ (exactly: $19/60, 30/60, 8/60$). Then $P(0,T) = 57/60 = 0.95 = e^{-rT}$, so $r \approx 5.13$% over $T = 1$. The state prices reproduce the stock: $\sum_i \phi_i S_i = (120 \cdot 19 + 100 \cdot 30 + 90 \cdot 8)/60 = 6000/60 = 100 = S_0$. ✓

**Risk-neutral probabilities**: $q_i = \phi_i / P(0,T)$:

$$
q_1 = 19/57 \approx 0.333, \quad q_2 = 30/57 \approx 0.526, \quad q_3 = 8/57 \approx 0.140, \quad \textstyle\sum_i q_i = 1.
$$

**Sanity check (martingale property)**: $e^{-rT}\sum_i q_i S_i = 0.95 \cdot 6000/57 = 100 = S_0$. ✓

**Pricing a call** with strike $K = 105$: payoff is $(15, 0, 0)$, so $V_0 = e^{-rT} q_1 \cdot 15 = (19/60) \cdot 15 = 4.75$.

The entire pricing argument fits in one paragraph. No PDE, no Itô — just discrete arithmetic. The continuous-time machinery is a generalization of *exactly* this.

---

#### Where Do State Prices Come From?

Three standard sources:

1. **Calibration to traded options**: If you observe enough vanilla calls/puts at all strikes, you can back out the risk-neutral density and hence (in the discrete case) state prices. This is the *Breeden–Litzenberger* formula in continuous form: $\partial^2 C / \partial K^2 = e^{-rT} q(K)$, the risk-neutral density.

2. **Replication from primary assets**: In a complete market, state prices are uniquely pinned down by the prices of $n$ independent traded securities (with $n$ states). Linear algebra: solve for $\phi$ from the price vector and payoff matrix.

3. **Model-implied**: From a binomial tree or any pricing model, the state prices emerge as model outputs.

---

#### Why This Matters in Practice

| Use | What risk-neutral probabilities give you |
| --- | --- |
| Pricing in complete discrete markets | One linear-algebra step; no PDE |
| Building pricing intuition | Cleanest path to understanding Q for newcomers |
| Calibration sanity checks | $q_i \ge 0$ and $\sum q_i = 1$ are no-arbitrage constraints; surface no-arb violations show up here |
| Connecting to Arrow–Debreu and SDF | $q_i = e^{rT} \phi_i$ and $M_T = e^{-rT} \cdot (\mathrm d \mathbb Q / \mathrm d \mathbb P)$ — both are reformulations of the same object |
| Implied-distribution analysis | Risk-neutral density (continuous version) is what option markets imply about future prices |

---

#### Common Pitfalls

- **Treating $q_i$ as forecasts.** They aren't. Real-world probabilities $p_i$ may differ — sometimes substantially, due to risk premia. Forecasting requires P; pricing uses Q.
- **Forgetting sanity checks.** $q_i \ge 0$ and $\sum q_i = 1$ should hold. Negative $q_i$ or sum $\ne 1$ flag arbitrage in your model or input quotes.
- **Confusing $q_i$ with $\phi_i$.** State prices include the discount; risk-neutral probabilities don't. They're related by $q_i = e^{rT} \phi_i$.
- **Using $q_i$ outside complete-market settings.** In incomplete markets, multiple $\{q_i\}$ are consistent with no-arbitrage. Picking one requires extra criteria.

---

#### One-Line Memory Hooks

> $q_i = \phi_i / P(0, T) = e^{rT} \phi_i$. Risk-neutral probability $=$ state price $\times$ undiscount factor.

> $q_i \ge 0$ and $\sum q_i = 1$ — that's no arbitrage in the discrete world.

> $V_0 = e^{-rT} \sum_i q_i \Phi_i$. Pricing in one line.

> Real probability for forecasting, risk-neutral probability for pricing — never confuse them.

---

#### Follow-up Questions Interviewers Ask

- **Q**: How do risk-neutral probabilities differ from real-world probabilities?
  **A**: Real-world $p_i$ is what an investor would bet on (estimated from time-series, conditional on information). Risk-neutral $q_i$ is the synthetic probability that makes discounted asset prices martingales, derived from current market prices. They differ by the risk premium investors demand for taking risk.

- **Q**: How do you compute $q_i$ in a binomial tree?
  **A**: For a one-period tree with up-factor $u$, down-factor $d$, rate $r$ over $\Delta t$: $q = (e^{r \Delta t} - d) / (u - d)$. This is the single $q$ that makes $S_0 = e^{-r \Delta t}(q \cdot uS_0 + (1-q) \cdot dS_0)$ — the risk-neutral martingale property.

- **Q**: What's the connection to state prices?
  **A**: $q_i = \phi_i / P(0, T)$ where $\phi_i$ is the price today of an Arrow–Debreu security paying $1$ in state $i$. State prices encode probability + discount; risk-neutral probabilities strip out the discount to leave a normalized "synthetic" probability.

- **Q**: Why does risk-neutral pricing work?
  **A**: Because in a no-arbitrage market with replication, the price of any payoff equals the cost of its replicating portfolio. That cost, by linear algebra, equals $\sum_i \phi_i \Phi_i = e^{-rT} \sum_i q_i \Phi_i = e^{-rT} \mathbb E^{\mathbb Q}[\Phi]$. The Q probabilities are the bookkeeping device that makes this clean.

- **Q**: What if some $q_i$ are negative?
  **A**: Then your state prices imply arbitrage. In a real market, this would mean the prices you're observing are inconsistent — typically a data quality issue or a stale quote. In a model, it means the model's parameters are inadmissible. Either way, fix the inputs.

---

**Difficulty**: Junior on the discrete construction; Mid on the connection to continuous-time Q.

**Deep dive**: [Ch 15, §15.4: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md#15-4-risk-neutral-pricing-sdf-identity-and-numeraires)

**Related**: [State prices](#interview-arrow-debreu), [Binomial tree](#interview-trees), [Girsanov](#interview-girsanov), [SDF](#interview-sdf)

---

### 35.16 Binomial Model (Risk-Neutral Backward Induction) {#interview-trees}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Junior |
| Deep dive | [Ch 11, §11.2.1: One-Period Binomial Model](ch11_black_scholes_model_via_replication.md#section-11-2-1-one-period-binomial-model---the-foundation) |

#### The Core Question

The binomial model is the simplest non-trivial pricing model in finance. **Two states. Two assets (stock + bank). One step.** From this minimal setup falls the entire framework: replication, no-arbitrage, risk-neutral measure, and pricing by expectation.

For interview purposes, the binomial model is the cleanest possible workout of risk-neutral pricing — and it's the test interviewers use to probe whether you really understand what "risk-neutral measure" *is*. If you can derive $q = (e^{r\Delta t} - d)/(u - d)$ from no-arbitrage in 60 seconds, the rest of the theory becomes much easier to motivate.

---

#### The Setup

Over a single time step $\Delta t$:

- Stock today: $S_0$. Tomorrow: $S_T = uS_0$ (up state) or $S_T = dS_0$ (down state) with $u \gt d$.
- Bond pays the risk-free rate: $1 \to e^{r\Delta t}$ over $\Delta t$.
- Want to price a derivative with payoff $\Phi_u$ (up) or $\Phi_d$ (down).

**No-arbitrage condition**: $d \lt e^{r\Delta t} \lt u$. Otherwise, either the stock dominates the bond pathwise (arbitrage) or vice versa.

---

#### Two Equivalent Routes to the Price

**Route 1: Replication.** Build a portfolio of $\Delta$ shares + $B$ in bond that exactly replicates the payoff in both states:

$$
\Delta \cdot uS_0 + B e^{r\Delta t} = \Phi_u, \qquad \Delta \cdot dS_0 + B e^{r\Delta t} = \Phi_d.
$$

Solve:

$$
\Delta = \frac{\Phi_u - \Phi_d}{(u - d) S_0}, \qquad B = e^{-r\Delta t} \cdot \frac{u \Phi_d - d \Phi_u}{u - d}.
$$

By no-arbitrage, the option's price equals the cost of the replicating portfolio:

$$
V_0 = \Delta S_0 + B = e^{-r\Delta t} \cdot \frac{(e^{r\Delta t} - d)\Phi_u + (u - e^{r\Delta t})\Phi_d}{u - d}.
$$

**Route 2: Risk-neutral expectation.** Define

$$
\boxed{q = \frac{e^{r\Delta t} - d}{u - d}.}
$$

Then $1 - q = (u - e^{r\Delta t})/(u - d)$, and the price formula becomes:

$$
V_0 = e^{-r\Delta t}\left[q \cdot \Phi_u + (1 - q) \cdot \Phi_d\right] = e^{-r\Delta t} \mathbb E^{\mathbb Q}[\Phi].
$$

**Same answer.** Two routes to the same price. The risk-neutral measure Q assigns probability $q$ to "up" and $1-q$ to "down."

> **Memory hook**: $q = (e^{r\Delta t} - d)/(u - d)$. Memorize this as the *no-drift formula*: it's the probability that makes discounted stock have zero drift.

---

#### Why q Is Specifically That

Set the discounted stock to be a martingale under Q:

$$
S_0 = e^{-r\Delta t}\left[q \cdot uS_0 + (1-q) \cdot dS_0\right].
$$

Solve for $q$:

$$
e^{r\Delta t} = qu + (1-q)d \implies q = \frac{e^{r\Delta t} - d}{u - d}.
$$

That single equation — "discounted stock is a Q-martingale" — pins down $q$. There's no degree of freedom. Q is unique because the market is **complete** (one risk source, one traded risky asset). FTAP II, in its simplest setting.

---

#### Backward Induction (Multi-Period)

For $N$ time steps, the same formula iterates: at each node, the value is the discounted risk-neutral expectation of next-step values. Walk **backward** from terminal payoffs:

```
At time T (leaves): V = Φ(S)
For each interior node going backward:
    V_{node} = e^{-rΔt} · [q · V_{up child} + (1-q) · V_{down child}]
At time 0: V_0 = price
```

This is the algorithm every binomial pricer uses. It's $O(N^2)$ work for $N$ time steps, since the tree has roughly $N^2/2$ nodes if recombining. A clean implementation in 20 lines of code; a robust production implementation might be 200.

---

#### Why It Matters Beyond Pedagogy

Binomial pricing isn't just a teaching tool — it's the workhorse for several practical situations:

| Situation | Why binomial? |
| --- | --- |
| **American options** | Backward induction trivially handles early-exercise: at each node, take $\max(\text{intrinsic value}, \text{continuation value})$ |
| **Discrete dividends** | Insert dividend payments at specific nodes |
| **Path-dependent payoffs (limited cases)** | When the path-dependence has a small state-space (e.g., barriers), the tree extends naturally |
| **Sanity-checking PDE/MC** | A coarse binomial price gives a rough cross-check on more sophisticated engines |
| **Convergence to Black–Scholes** | As $N \to \infty$ with appropriate $u, d$, prices converge to BS formula — a constructive proof of the continuous limit |

For *vanilla* European options, BS closed-form is faster. But for *American* options, binomial is competitive with finite-difference PDEs and easier to implement.

---

#### Worked Example (1 Period)

$S_0 = 100$, $u = 1.10$, $d = 0.90$, $r = 5$% over $\Delta t = 1$ year. Call with strike $K = 100$.

Payoffs: $\Phi_u = (110 - 100)^+ = 10$, $\Phi_d = (90 - 100)^+ = 0$.

Risk-neutral probability:

$$
q = \frac{e^{0.05} - 0.9}{1.1 - 0.9} = \frac{1.0513 - 0.9}{0.2} = \frac{0.1513}{0.2} \approx 0.756.
$$

Price:

$$
V_0 = e^{-0.05} \cdot (0.756 \cdot 10 + 0.244 \cdot 0) \approx 0.951 \cdot 7.56 \approx 7.20.
$$

That's the no-arbitrage price of the call. Check: replicating with $\Delta = (10 - 0)/(20) = 0.5$ shares and $B = e^{-0.05} \cdot (1.1 \cdot 0 - 0.9 \cdot 10)/0.2 \approx -42.80$ in bond — i.e., long 0.5 shares, short USD 42.80 in bond. Cost: $0.5 \cdot 100 - 42.80 = 7.20$. ✓

The two routes agree.

---

#### Common Pitfalls

- **Forgetting the no-arb condition.** $d \lt e^{r\Delta t} \lt u$ is required, else the model contains arbitrage and pricing is ill-posed.
- **Confusing real-world $p$ and risk-neutral $q$.** They're different. The price formula uses $q$, never $p$. Real-world $p$ doesn't appear in option pricing.
- **Using the formula for non-recombining trees.** The simple $u$/$d$ formula assumes constant up/down factors. Volatility-of-volatility models or path-dependent specifications need more care.
- **Misapplying to American options carelessly.** The early-exercise check $\max(\text{intrinsic}, \text{continuation})$ goes at *every* node, not just at expiry.

---

#### One-Line Memory Hooks

> $q = (e^{r\Delta t} - d)/(u - d)$. The no-drift formula.

> Two routes to price: replicate or take expectation. Both give the same answer — that's no-arbitrage.

> Backward induction: $V_{\text{node}} = e^{-r\Delta t}[q V_{up} + (1-q) V_{down}]$.

> No-arb condition: $d \lt e^{r\Delta t} \lt u$. Violate it and you're already arbitraging.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Derive the risk-neutral probability in a one-step binomial model.
  **A**: Set discounted stock to be a martingale: $S_0 = e^{-r\Delta t}[qu S_0 + (1-q)d S_0]$. Solve for $q$: $q = (e^{r\Delta t} - d)/(u - d)$.

- **Q**: Why is the answer different from the real-world probability $p$?
  **A**: $q$ is determined by no-arbitrage and current prices; $p$ is whatever real probability the stock has of going up (depends on $\mu$). They coincide only when investors are risk-neutral, which they aren't in real markets.

- **Q**: How do you handle American options in this framework?
  **A**: At every interior node, compare intrinsic value $\Phi(S)$ to continuation value $e^{-r\Delta t}[q V_{up} + (1-q) V_{down}]$. The node's value is the maximum. This automatically handles early exercise.

- **Q**: What happens as $N \to \infty$?
  **A**: With $u = e^{\sigma\sqrt{\Delta t}}, d = e^{-\sigma\sqrt{\Delta t}}$ (Cox–Ross–Rubinstein parameterization), the binomial price converges to the Black–Scholes formula. This is a constructive proof of BS.

- **Q**: Can binomial trees handle path-dependent options?
  **A**: Some, with care. Barriers (knock-in/out) work if the tree captures the barrier crossings. Asian options need an enlarged state including the running average. Lookbacks need running-max state. The state space can blow up, pushing you to Monte Carlo.

---

**Difficulty**: Junior on the formula; Mid on the derivation; Senior on extensions (American, dividends, barriers).

**Deep dive**: [Ch 11, §11.2.1: One-Period Binomial Model](ch11_black_scholes_model_via_replication.md#section-11-2-1-one-period-binomial-model---the-foundation)

**Related**: [Risk-neutral probabilities](#interview-risk-neutral-probs), [CRR](#interview-crr), [Risk-neutral pricing](#interview-risk-neutral)

---

### 35.17 Cox-Ross-Rubinstein (CRR) Tree {#interview-crr}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Junior |
| Deep dive | [Ch 13: CRR Trees](ch13_american_options_early_exercise.md#cox-ross-rubinstein-crr-with-early-exercise) |

#### The Core Question

The binomial model gives you a pricing recipe with up-factor $u$, down-factor $d$, and risk-neutral probability $q = (e^{r\Delta t} - d)/(u - d)$. **What values of $u$ and $d$ should you choose?**

There are infinitely many valid choices (any pair satisfying $d \lt e^{r\Delta t} \lt u$). The Cox–Ross–Rubinstein (CRR) parameterization is the **standard** choice that:

1. Matches the volatility of a lognormal model.
2. Makes the tree **recombine** (so node count stays manageable).
3. Converges to Black–Scholes as the time step shrinks.

CRR is not the only parameterization (Jarrow–Rudd, Tian, Leisen–Reimer all exist), but it's the workhorse and the one interviewers expect you to know.

---

#### The CRR Parameterization

$$
\boxed{u = e^{\sigma \sqrt{\Delta t}}, \qquad d = e^{-\sigma \sqrt{\Delta t}} = 1/u.}
$$

**Properties**:

- $ud = 1$ — the tree **recombines**: an up-then-down move equals a down-then-up move (same final price). This collapses the tree from $2^N$ leaves to $N+1$ leaves; computational cost goes from exponential to polynomial.
- The log-return per step is $\pm \sigma \sqrt{\Delta t}$ — exactly the standard deviation of a Brownian increment over $\Delta t$.
- Variance of the log-return per step matches $\sigma^2 \Delta t$, which is the variance of a lognormal model with volatility $\sigma$.

The risk-neutral probability is $q = (e^{r\Delta t} - d)/(u - d)$, which with the CRR choice of $u, d$ becomes a function of $\sigma$ and $r$ only.

For small $\Delta t$, expanding to first order gives $q \approx 1/2 + (r - \sigma^2/2)\sqrt{\Delta t}/(2\sigma)$. The drift correction $(r - \sigma^2/2)$ is the **Itô-corrected log-drift**.

> **Memory hook**: CRR's $u$ and $d$ are *one-step volatility moves*. The tree's geometry encodes vol; the probability $q$ encodes drift.

---

#### Why It Converges to Black–Scholes

As $\Delta t \to 0$ with $T = N \Delta t$ fixed, CRR's $\log(S_T/S_0)$ becomes a sum of $N$ i.i.d. random variables, each $\pm \sigma\sqrt{\Delta t}$ with probability $q, 1-q$. By the central limit theorem:

$$
\log(S_T/S_0) \xrightarrow{d} \mathcal N\big((r - \sigma^2/2)T, \sigma^2 T\big),
$$

which is exactly the Black–Scholes lognormal under Q. The CRR-priced option converges to the Black–Scholes price.

**Convergence rate**: $O(1/N)$ for European options under standard CRR. Faster variants (Leisen–Reimer) achieve $O(1/N^2)$ by tweaking $u, d, q$ to also match the *third* moment of the lognormal.

---

#### Why Recombination Matters

A non-recombining tree has $2^N$ leaves; a recombining tree has $N+1$. Memory and runtime go from $2^N$ to $N^2/2$.

For $N = 1000$ time steps:

- Non-recombining: $\sim 10^{301}$ nodes — physically impossible to compute.
- Recombining: $\sim 5 \times 10^5$ nodes — finishes in milliseconds.

Recombination is *essential* for any tree with more than ~30 steps. CRR is recombining by construction (because $u \cdot d = 1$). Other parameterizations like Jarrow–Rudd use $u = e^{(r - \sigma^2/2)\Delta t + \sigma\sqrt{\Delta t}}$ — also recombining, just with a different drift convention.

---

#### When CRR Beats Black–Scholes (Closed Form)

For European vanilla options, BS is faster — closed form versus the tree's $O(N^2)$ cost. CRR is preferred for:

| Situation | Why CRR helps |
| --- | --- |
| **American options** | Backward induction handles early exercise: $\max(\text{intrinsic}, \text{continuation})$ at each node |
| **Discrete dividends at known dates** | Insert dividend drops at specific time-step nodes |
| **Knock-out / barrier options** | Test the barrier at each node; use enough steps near the barrier |
| **Pedagogical / sanity check** | Quick numerical cross-check of analytical formulas |
| **Exotic features in low dimensions** | Auto-callables, ratchets that depend on a small set of state variables |

For *any* European vanilla, BS is faster. CRR's strength is its flexibility — anywhere closed-form fails.

---

#### A Concrete CRR Example

Pricing an American put with $S_0 = 100$, $K = 100$, $r = 5$%, $\sigma = 20$%, $T = 1$ year, $N = 4$ steps.

**Step 1: Compute parameters.** With $\Delta t = 0.25$, $u \approx 1.1052$, $d = 1/u \approx 0.9048$, and $q \approx 0.5380$ (plug into the CRR formulas).

**Step 2: Build tree** with stock values $S_0 u^j d^{N-j}$ at the $N$-th time step, for $j = 0, \ldots, N$.

**Step 3: Backward induction** with early-exercise check at each node: take the max of intrinsic value $K - S$ and continuation value $e^{-r\Delta t}[q V_{up} + (1-q) V_{down}]$.

Walking backward gives the American put price. With $N = 4$ this is rough; with $N = 1000$ it converges to the "true" American put price (no closed form exists for the latter).

---

#### Common Pitfalls

- **Coarse trees for American options.** Early-exercise boundaries are sensitive to tree resolution. Use at least $N = 100$ for production; $N = 1000$ for tight tolerances.
- **Wrong drift in $u, d$.** CRR's $u, d$ encode *vol only*; the drift comes from $q$. If you set $u = e^{(r - \sigma^2/2)\Delta t + \sigma\sqrt{\Delta t}}$, you're using Jarrow–Rudd, not CRR — different tree, different convergence behavior.
- **Confusing CRR with Black–Scholes-style replication.** CRR is a discrete-time tree; BS is the continuous-time limit. They give the same price as $\Delta t \to 0$ but use different bookkeeping.
- **Greeks from a single tree.** Computing $\Delta$ from $V_u - V_d$ at the first split is noisy; use bumped trees or analytic delta from the last-step grid.
- **Trees for high-dimensional path-dependence.** State-space blowup makes trees infeasible. Switch to Monte Carlo.

---

#### One-Line Memory Hooks

> CRR: $u = e^{\sigma\sqrt{\Delta t}}, d = 1/u$. Recombining by construction.

> $u, d$ encode volatility; $q = (e^{r\Delta t} - d)/(u-d)$ encodes drift.

> Converges to Black–Scholes at rate $O(1/N)$; Leisen–Reimer is $O(1/N^2)$.

> CRR's strength: American options, discrete dividends, barriers — anywhere closed form fails.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why does CRR use $u \cdot d = 1$?
  **A**: To make the tree recombine. With $ud = 1$, any sequence of moves that has equal numbers of ups and downs lands you back at $S_0$. This collapses the node count from $2^N$ (non-recombining) to $N+1$ (recombining), making computation feasible.

- **Q**: What's the difference between CRR and Jarrow–Rudd?
  **A**: CRR: $u = e^{\sigma\sqrt{\Delta t}}, d = e^{-\sigma\sqrt{\Delta t}}$ — symmetric around zero log-return. Jarrow–Rudd: $u = e^{(r-\sigma^2/2)\Delta t + \sigma\sqrt{\Delta t}}, d = e^{(r-\sigma^2/2)\Delta t - \sigma\sqrt{\Delta t}}$ — symmetric around the risk-neutral expected log-return. JR has $q = 1/2$ exactly; CRR has $q$ slightly different from $1/2$.

- **Q**: How fast does CRR converge?
  **A**: $O(1/N)$ for European options. Convergence is *oscillatory* — prices alternate between over- and under-shoot as $N$ varies, due to whether the strike falls between two specific tree nodes. Leisen–Reimer fixes this by ensuring the strike lies on the grid; achieves $O(1/N^2)$.

- **Q**: How would you price an American put using CRR?
  **A**: Build the tree, walk backward, at each node compute $V_{\text{node}} = \max(K - S, \text{continuation})$. The continuation is $e^{-r\Delta t}[q V_{up} + (1-q) V_{down}]$. Take $V_0$.

- **Q**: When wouldn't you use CRR?
  **A**: For European vanillas, BS closed-form is faster. For high-dimensional state spaces (basket options, complex path-dependence with many state variables), the tree can't represent enough state — switch to Monte Carlo or a low-dimensional PDE.

---

**Difficulty**: Junior on the formula; Mid on the convergence analysis and implementation for American options.

**Deep dive**: [Ch 13: CRR Trees](ch13_american_options_early_exercise.md#cox-ross-rubinstein-crr-with-early-exercise)

**Related**: [American exercise](ch41_interview_american_exotics.md#interview-american-exercise), [Binomial tree](#interview-trees), [Finite difference](ch39_interview_numerical_pde_transform.md#interview-finite-difference)

---

### 35.18 Arrow–Debreu Securities (State Prices) {#interview-arrow-debreu}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 15, §15.2: State Prices and SDF](ch15_risk_neutral_pricing_fundamental_theorems.md#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf) |

#### The Core Question

Risk-neutral probabilities tell you "what prices to use for averaging" but they don't have a directly tradeable interpretation. **What if we asked: is there a security that pays exactly USD 1 in state $i$ and 0 in every other state? What would it cost today?**

That price is the **state price** $\phi_i$. The hypothetical security is an **Arrow–Debreu security**. State prices are the most fundamental pricing primitive in finance — *every* other pricing concept (risk-neutral probabilities, SDF, no-arbitrage prices) is built from them. Understand $\phi$ and the rest of the framework reduces to bookkeeping.

---

#### Definition

In a finite-state market with $n$ possible states realized at time $T$:

- An **Arrow–Debreu security** for state $i$ is a contingent claim with payoff $\mathbb 1_{\{i\}}$: pays 1 in state $i$, zero elsewhere.
- Its price today is the **state price** $\phi_i$.

No-arbitrage requires $\phi_i \ge 0$ (negative prices for non-negative payoffs would be arbitrage). In a complete market, $\phi_i$ is uniquely determined by the prices of $n$ independent traded securities.

---

#### The Pricing Formula

Any payoff $\Phi$ that pays $\Phi_i$ in state $i$ has price

$$
\boxed{V_0 = \sum_i \phi_i \cdot \Phi_i.}
$$

This is **the** pricing formula in finite-state markets. It's a dot product: state prices times state payoffs.

**Why it works**: A payoff $\Phi$ is a linear combination of Arrow–Debreu payoffs: $\Phi = \sum_i \Phi_i \cdot \mathbb 1_{\{i\}}$. By no-arbitrage and linearity of pricing, $V_0 = \sum_i \Phi_i \cdot \phi_i$.

> **Memory hook**: State prices are the *atoms* of pricing. Every payoff is a linear combination of Arrow–Debreu securities, so every price is a linear combination of state prices.

---

#### Connection to Bond, Risk-Neutral Probabilities, SDF

State prices are the common ancestor of all the other pricing primitives:

| Quantity | Definition | Relation to $\phi$ |
| --- | --- | --- |
| **Bond price** | Pays 1 in every state | $P(0, T) = \sum_i \phi_i$ |
| **Risk-neutral probability** | Probability under Q | $q_i = \phi_i / P(0, T) = e^{rT} \phi_i$ (with constant $r$) |
| **Stochastic discount factor** | Pricing kernel | $M_i = \phi_i / p_i$ (where $p_i$ is real-world probability) |

So the relationships are:

$$
\phi_i = e^{-rT} q_i = p_i \cdot M_i.
$$

State prices encode *both* the time-value of money (via the bond price they sum to) *and* the risk-adjustment for each state.

---

#### Sanity Checks (Required by No-Arbitrage)

In a one-period market with constant $r$:

| Check | Statement | Why required |
| --- | --- | --- |
| Non-negative | $\phi_i \ge 0$ for all $i$ | Negative price for a non-negative payoff is arbitrage |
| Sums to bond price | $\sum_i \phi_i = e^{-rT}$ | The bond pays 1 in every state, so its price equals the sum |
| Strict positivity in equivalent measures | $\phi_i \gt 0$ for every $i$ that has P-positive probability | Required for Q ~ P (equivalence) |

If any of these fails, you've found arbitrage in the input quotes.

---

#### How to Compute State Prices from Market Data

Three standard methods:

**1. Linear algebra (complete market)**

Assume $n$ states and observed prices $V$ of $n$ independent traded securities, each with payoff $\Phi^j_i$ in state $i$ (the payoff matrix $\mathbf{\Phi}$ is $n \times n$). Then:

$$
V^j = \sum_i \phi_i \Phi^j_i \implies \phi = \mathbf{\Phi}^{-1} V.
$$

If $\mathbf{\Phi}$ is invertible (i.e., the securities span the state space), this gives $\phi$ uniquely. The market is complete iff $\mathbf{\Phi}$ is invertible.

**2. Breeden–Litzenberger (continuous version)**

For a continuum of states (continuous strikes), the risk-neutral density at $K$ is the second derivative of call prices:

$$
q(K) = e^{rT} C_{KK}(K).
$$

This is the continuous analog of state prices: $\phi(K) \mathrm dK \approx \phi_i$ in the discrete world. From observed call surfaces, you can back out the risk-neutral density (and hence implied state prices for any payoff).

**3. From a model**

Any pricing model (binomial tree, Black–Scholes, Heston) implicitly defines state prices as model outputs. In a binomial tree, the state price of a leaf with $j$ ups and $N-j$ downs is $e^{-rT} q^j (1-q)^{N-j}$ — discounted product of risk-neutral probabilities along the path.

---

#### Worked Example — Three-State Discrete Market

States: up, mid, down with terminal stock prices $S_T \in \{120, 100, 90\}$. Suppose three traded securities:

| Security | Up payoff | Mid payoff | Down payoff | Price |
| --- | --- | --- | --- | --- |
| Stock | 120 | 100 | 90 | 100 |
| Bond | 1 | 1 | 1 | 0.95 |
| Call (K=100) | 20 | 0 | 0 | $C$ |

Two equations from the stock and bond:

$$
120 \phi_1 + 100 \phi_2 + 90 \phi_3 = 100, \qquad \phi_1 + \phi_2 + \phi_3 = 0.95.
$$

We have 2 equations, 3 unknowns. Need one more security. If $C \approx 6.333$ is observed, then $20 \phi_1 = 19/3$ gives $\phi_1 = 19/60 \approx 0.317$. Substituting back:

$$
\phi_2 + \phi_3 = 38/60, \qquad 100\phi_2 + 90\phi_3 = 62.
$$

Solving: $10\phi_2 = 62 - 57 = 5$, so $\phi_2 = 0.500$ and $\phi_3 = 8/60 \approx 0.133$. Sanity check: $\sum \phi_i = 57/60 = 0.95$ ✓, all positive ✓.

**Recovering risk-neutral probabilities**: $q_i = \phi_i / P(0,T) \approx (0.333, 0.526, 0.140)$. Sum to $1$, all positive ✓.

The state prices fully determine pricing for any payoff in this market.

---

#### Why This Matters in Practice

| Use | What state prices give you |
| --- | --- |
| Pricing in complete discrete markets | One linear-algebra step |
| Calibration from option surfaces | Breeden–Litzenberger backs out the implied risk-neutral density |
| No-arbitrage diagnostics | $\phi_i \ge 0$ failure is the single cleanest no-arb check |
| Implied-distribution analysis | The risk-neutral density is what option markets imply about future price distributions |
| Connection to economic theory | State prices link no-arbitrage finance to general-equilibrium asset pricing (Lucas tree, Breeden CCAPM) |

---

#### Common Pitfalls

- **Treating state prices as probabilities.** They include the discount factor; risk-neutral probabilities are state prices divided by the bond price.
- **Forgetting non-negativity.** If $\phi_i \lt 0$ in your computed state prices, the input quotes contain arbitrage. Don't proceed; fix the data.
- **Assuming uniqueness in incomplete markets.** When $\mathbf{\Phi}$ is rank-deficient (fewer traded securities than states), state prices are not unique — there's a family of arbitrage-free $\phi$'s.
- **Using a continuous Breeden–Litzenberger density without checking convexity.** $\partial^2 C / \partial K^2 \ge 0$ (call price convex in strike) is required for the density to be non-negative; bid-ask noise can make it locally negative — you need a smoother before differentiating.

---

#### One-Line Memory Hooks

> Arrow–Debreu security pays USD 1 in exactly one state. Its price is $\phi_i$.

> $V_0 = \sum_i \phi_i \Phi_i$. Pricing in finite-state markets is a dot product.

> $\phi_i \ge 0, \sum \phi_i = P(0, T)$ — no-arbitrage in two checks.

> $\phi_i = e^{-rT} q_i = p_i M_i$ — state prices link RNQ and SDF.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is an Arrow–Debreu security?
  **A**: A claim that pays USD 1 in exactly one state of the world and zero in all others. Its price today is the state price $\phi_i$ for that state.

- **Q**: How do state prices relate to risk-neutral probabilities?
  **A**: $\phi_i = e^{-rT} q_i$ (constant rates) or more generally $\phi_i = q_i / B_T$ (stochastic rates). State prices include the discount factor; risk-neutral probabilities don't.

- **Q**: How do you compute state prices in practice?
  **A**: Three ways. (1) Linear algebra in a complete market: $\phi = \mathbf{\Phi}^{-1} V$ where $\mathbf{\Phi}$ is the payoff matrix and $V$ are observed prices. (2) Breeden–Litzenberger from option surfaces: $\phi(K) = e^{-rT} \partial^2 C/\partial K^2$. (3) From a model.

- **Q**: What's the sanity check for no-arbitrage?
  **A**: $\phi_i \ge 0$ for all $i$ and $\sum_i \phi_i = e^{-rT}$ (one-period, constant rate). Both must hold; either failure is arbitrage in the inputs.

- **Q**: How do state prices generalize to continuous time?
  **A**: Replace state prices with the **state-price density** $\phi(s)$, where $\phi(s) \mathrm d s$ is the price today of a security paying $\mathrm d s$ in a small neighborhood of state $s$ at time $T$. Equivalent to the **risk-neutral density** times $e^{-rT}$. Breeden–Litzenberger recovers it from observed option prices.

---

**Difficulty**: Mid (foundation). Comes up in 30–40% of researcher interviews; the "compute $\phi$ from a payoff matrix" exercise is a classic warm-up question.

**Deep dive**: [Ch 15, §15.2: State Prices and SDF](ch15_risk_neutral_pricing_fundamental_theorems.md#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf)

**Related**: [SDF](#interview-sdf), [Risk-neutral probabilities](#interview-risk-neutral-probs), [Completeness](#interview-completeness), [Arbitrage detection](#interview-arbitrage-detection)

---

### 35.19 Market Price of Risk {#interview-market-price-of-risk}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 14, §14.3.4: Market Price of Risk](ch14_change_of_measure_girsanov.md#1434-understanding-the-market-price-of-risk-gir-00) |

#### The Core Question

The same Brownian motion $W_t$ is a P-Brownian motion under the real-world measure and (after Girsanov) a Q-Brownian motion under the risk-neutral measure. The Girsanov shift $\widetilde W_t = W_t + \int_0^t \theta_s \mathrm d s$ is what makes the change of measure work — but **what is $\theta_t$?** What does it represent economically?

The answer: $\theta_t$ is the **market price of risk** — the (instantaneous) Sharpe ratio of any traded asset exposed to the underlying risk factor. It's the *price the market pays* per unit of volatility for taking that specific risk. Once you see $\theta_t$ as a "Sharpe ratio in disguise," the entire Girsanov framework becomes economically transparent.

---

#### The Formula

For a one-factor diffusion $\mathrm d S_t = \mu_t S_t \mathrm d t + \sigma_t S_t \mathrm d W_t$ under P:

$$
\boxed{\theta_t = \frac{\mu_t - r_t}{\sigma_t}}
$$

where $r_t$ is the (locally) risk-free rate. This is the **market price of risk**.

**Read it**:

- Numerator $\mu_t - r_t$: the *risk premium* — excess return over the risk-free rate.
- Denominator $\sigma_t$: the *volatility* — the amount of risk taken.
- Ratio: how much excess return per unit of volatility.

This is exactly the **instantaneous Sharpe ratio**.

> **Memory hook**: Market price of risk = excess return ÷ volatility = instantaneous Sharpe ratio.

---

#### Why It's a "Price"

In equilibrium, the market sets prices such that **every** asset exposed to the same risk factor earns the same Sharpe ratio (otherwise: cross-asset arbitrage). $\theta_t$ is what the market **charges** (or pays) for that single unit of risk. 

For a stock: $\theta_t = (\mu_S - r)/\sigma_S$. For a bond: $\theta_t = (\mu_B - r)/\sigma_B$. **In an arbitrage-free market, both must equal the same $\theta_t$** — otherwise you'd construct a portfolio long the high-Sharpe asset and short the low-Sharpe one.

This "single market price of risk per factor" is the no-arbitrage signature of a one-factor model.

---

#### Connection to Girsanov

Girsanov's theorem says the change of measure from P to Q, defined by the stochastic-exponential density $\mathrm d \mathbb Q/\mathrm d \mathbb P = \exp(-\int \theta \mathrm d W - \tfrac{1}{2}\int \theta^2 \mathrm d s)$, makes the shifted process $\widetilde W_t = W_t + \int \theta \mathrm d s$ a Q-Brownian motion.

Plugging into the asset SDE:

$$
\mathrm d S_t = \mu_t S_t \mathrm d t + \sigma_t S_t \mathrm d W_t = (\mu_t - \sigma_t \theta_t) S_t \mathrm d t + \sigma_t S_t \mathrm d \widetilde W_t.
$$

With $\theta_t = (\mu_t - r_t)/\sigma_t$, the drift becomes $\mu_t - \sigma_t \cdot (\mu_t - r_t)/\sigma_t = r_t$. **Drift exactly $r_t$ under Q — the risk-neutral pricing drift.**

So the choice $\theta_t = (\mu_t - r_t)/\sigma_t$ in Girsanov is *not* arbitrary. It's the unique value that strips out the risk premium and leaves the risk-free drift behind.

---

#### Why It Matters Across Asset Classes

The same concept appears (with different notation) across finance:

| Asset class | Market price of risk takes the form | Standard symbol |
| --- | --- | --- |
| Equity (stock with vol $\sigma$) | $(\mu - r)/\sigma$ — instantaneous Sharpe ratio | $\theta$ |
| Rates (short-rate model with vol $\sigma_r$) | $(\mu_r - r)/\sigma_r$ where $\mu_r$ is the real-world short-rate drift | $\lambda$ |
| Stochastic vol | $(\mu_V - \kappa(\theta - V))/\xi\sqrt{V}$ — market price of variance risk | $\lambda^V$ |
| Credit (intensity model) | Risk-neutral over real-world default intensity (jump-risk premium) | $\lambda^{Q}/\lambda^{P}$ |
| Quanto / FX | $(\mu_X - r^d + r^f)/\sigma_X$ — FX market price of risk | $\theta^X$ |

Each is a "Sharpe ratio in the local-coordinate system" of its risk factor.

---

#### Multi-Factor Generalization

In a multi-factor model with $n$ Brownian motions $W = (W^1, \ldots, W^n)$ under P:

$$
\theta_t = (\theta_t^1, \ldots, \theta_t^n) \in \mathbb R^n.
$$

Each component $\theta_t^i$ is the market price of the $i$-th independent risk factor. Girsanov shifts all of them simultaneously: $\widetilde W^i = W^i + \int \theta^i \mathrm d s$.

**Completeness condition** (FTAP II in disguise): The market is complete iff there are enough traded assets to **uniquely identify** every component of the market-price-of-risk vector $\theta$. That's a **rank condition** on the volatility matrix of traded assets (it must span the noise space) — not a regularity condition on $\theta$ itself.

In incomplete markets, **some** components of $\theta$ are pinned down by traded assets (those exposed to hedgeable risks), but other components — like the market price of variance risk in stochastic vol — are **free parameters** of the model, calibrated rather than identified.

---

#### Why This Matters in Practice

| Use | What MPR gives you |
| --- | --- |
| **Linking P and Q models** | Same $\sigma$, different drift; $\theta$ is the bridge |
| **Risk-premium estimation** | Empirically, $\theta = (\hat \mu - r)/\hat \sigma$ from time-series gives a real-world Sharpe; gap with implied (calibrated) Sharpe = vol risk premium |
| **Multi-asset / cross-asset trading** | Comparing Sharpe ratios across assets is comparing market prices of risk — a no-arb tradeable view |
| **Calibration in incomplete markets** | The unhedgeable component of $\theta$ is what calibration to vanillas determines |
| **Stochastic vol literature** | The market price of variance risk $\lambda^V$ is the second free parameter (after $\sigma_0, \kappa, \theta, \xi, \rho$) needed to fully specify Heston under Q |

---

#### Common Pitfalls

- **Confusing $\theta$ (market price of risk) with $\theta$ (volatility parameter in CIR/Heston).** Both use Greek $\theta$ in different contexts. Always state your convention.
- **Ignoring sign conventions in multi-factor Girsanov.** The shift can be $W + \int \theta \mathrm d s$ or $W - \int \theta \mathrm d s$ depending on author. Pick one and stay with it; check sign by deriving the drift cancellation.
- **Treating $\theta$ as observable from prices alone.** For hedgeable risks, $\theta$ is implicitly determined by traded prices via no-arbitrage. For unhedgeable risks (variance, jumps), $\theta$ is a calibration parameter — observable only via market quotes for products that depend on it.
- **Assuming $\theta$ is constant.** In real markets, $\theta_t$ varies with time (regime shifts, vol changes, regulatory changes). Most equity time-series work documents that the equity Sharpe ratio is time-varying.
- **Confusing $\theta$ with $-\theta$ in the change-of-measure formula.** Common notation: $\widetilde W_t = W_t + \int \theta \mathrm d s$ to *remove* drift means $\theta_t \gt 0$ when $\mu \gt r$. Some authors use $\widetilde W_t = W_t - \int \theta \mathrm d s$, flipping signs.

---

#### One-Line Memory Hooks

> Market price of risk = $(\mu - r)/\sigma$ = instantaneous Sharpe ratio.

> $\theta$ is the bridge between P (real-world) and Q (risk-neutral): same $\sigma$, drift shifts by $\sigma \theta$.

> No-arbitrage: every asset exposed to the same risk factor has the same $\theta$.

> Multi-factor: $\theta$ is a vector. Completeness = rank condition on volatility matrix.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is the market price of risk in Black–Scholes?
  **A**: $\theta = (\mu - r)/\sigma$ where $\mu$ is the real-world drift and $\sigma$ is the volatility of the stock. It's the instantaneous Sharpe ratio. The Girsanov change of measure with this $\theta$ shifts the stock drift from $\mu$ to $r$.

- **Q**: Why is the market price of risk the same for all assets exposed to the same risk?
  **A**: No-arbitrage. If two assets had different Sharpe ratios for the same risk factor, you'd long the higher-Sharpe one and short the lower-Sharpe one for a net positive expected return with no risk — arbitrage. Equilibrium prices force a single market price per risk factor.

- **Q**: How does this work in stochastic volatility?
  **A**: Two risk factors: stock and variance. Two market prices of risk: $\theta^S$ (equity premium) and $\theta^V$ (variance risk premium). $\theta^S$ is identified from the stock's Sharpe. $\theta^V$ is *not* identified from the stock alone — it's a calibration parameter (typically extracted from observed option prices via implied vs realized vol).

- **Q**: In an incomplete market, is the market price of risk well-defined?
  **A**: Partially. Components of $\theta$ that correspond to hedgeable risks are pinned down by traded assets. Components for unhedgeable risks (variance, jump intensity) are free — calibration to market quotes implicitly determines them but they're not derivable from no-arbitrage alone.

- **Q**: How does the Sharpe ratio relate to $\theta$?
  **A**: They're the same thing for instantaneous returns: $\theta = (\mu - r)/\sigma$ is exactly the Sharpe ratio. Time-aggregated Sharpe ratios on portfolios equal time-averaged $\theta$ (with adjustment for compounding).

---

**Difficulty**: Mid (formula); Senior (multi-factor, incomplete markets, role in calibration). Comes up in 50%+ of researcher-track interviews.

**Deep dive**: [Ch 14, §14.3.4: Market Price of Risk](ch14_change_of_measure_girsanov.md#1434-understanding-the-market-price-of-risk-gir-00)

**Related**: [Girsanov](#interview-girsanov), [Sharpe ratio](ch43_interview_rates_cross_asset_desk.md#interview-sharpe), [Completeness](#interview-completeness), [Risk-neutral pricing](#interview-risk-neutral)

---

### 35.20 Arbitrage Detection (Discrete + Surface) {#interview-arbitrage-detection}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair) |

#### The Core Question

In real life, "find arbitrage in the market" rarely means *trading* an arbitrage — it means **detecting that your input quotes, carry assumptions, or interpolated surfaces violate a no-arbitrage constraint**. Once you spot a violation, the question becomes: is it (a) a stale or bad quote, (b) a model artifact, or (c) a real but illiquid arbitrage someone needs to clean up?

This question tests whether you know the standard no-arb checks and can apply them quickly. It's a skill every desk uses daily — the very first thing a vol surface goes through is an arbitrage scan, and quote feeds are constantly monitored for violations.

---

#### Two Categories of Arbitrage Checks

Two main settings, each with its own checks:

**Category 1: Discrete-time / State-price sanity**

For a finite-state market with state prices $\phi_i$:

| Check | Formula | Failure means |
| --- | --- | --- |
| Non-negativity | $\phi_i \ge 0$ | Arbitrage in input prices |
| Sum to bond | $\sum_i \phi_i = P(0, T) = e^{-rT}$ (constant $r$) | Mismatch between bond and state-price quotes |
| Strict positivity | $\phi_i \gt 0$ for P-positive states | Required for Q ~ P (equivalence) |
| Risk-neutral probabilities | $q_i = \phi_i / P(0, T)$, with $q_i \ge 0, \sum q_i = 1$ | Same as above, just normalized |

**Category 2: Vol-surface / Option-quote sanity**

For a continuum of strikes $K$ and maturities $T$:

| Check | Statement | Failure means |
| --- | --- | --- |
| Calls are decreasing in $K$ | $\partial C / \partial K \le 0$ | Buy higher-strike call, sell lower-strike call → arbitrage |
| Calls are convex in $K$ (butterfly) | $\partial^2 C / \partial K^2 \ge 0$ | Negative implied density; butterfly arbitrage |
| Calls are non-decreasing in $T$ (calendar) | $\partial C / \partial T \ge 0$ (for fixed $K$, with appropriate dividend handling) | Sell longer-dated call, buy shorter-dated call → arbitrage |
| Put-call parity | $C - P = S - K e^{-rT}$ (no dividends) | Mispriced put or call relative to forward |
| No-arb bounds on calls | $\max(0, S - K e^{-rT}) \le C \le S$ | Trivial bound violations |
| Implied density non-negative | $\phi(K) = e^{rT} \partial^2 C/\partial K^2 \ge 0$ | Same as butterfly check; equivalent statement |

---

#### Why These Checks Are the "First Line of Defense"

Calibration, pricing, hedging — *everything* downstream of input data depends on these constraints holding. Common scenarios where they fail:

| Scenario | Likely cause |
| --- | --- |
| Stale quote | One leg of a quote (e.g., one strike's call) hasn't refreshed with the rest |
| Wide bid-ask | Mid-price extracted from wide spreads can violate convexity within the spread |
| Crossed quotes | Bid > ask on adjacent strikes — pure data error |
| Carry mismatch | Discount curve and dividend assumptions inconsistent across maturities |
| Interpolation artifact | Smooth interpolation between liquid quotes creates spurious convexity violations |
| Real (illiquid) arbitrage | Rare but possible on illiquid maturities or strikes — usually corrected by market makers |

Most violations are data issues; a small fraction are real opportunities (and even those usually disappear once you account for transaction costs, financing, and execution risk).

---

#### A Worked Quote-Set Diagnostic

Suppose you observe these calls (at $S = 100$, $r = 5$%, $T = 0.25$):

| Strike | Call price |
| --- | --- |
| 90 | 11.00 |
| 100 | 4.00 |
| 105 | 2.50 |
| 110 | 1.20 |
| 115 | 0.80 |

**Check 1: Decreasing in K?** $11 \gt 4 \gt 2.5 \gt 1.2 \gt 0.8$. ✓

**Check 2: Convex in K (butterfly)?** Compute discrete second differences. Use the butterfly $C(K-h) - 2C(K) + C(K+h) \ge 0$:

- $C(90) - 2 C(100) + C(110) = 11 - 8 + 1.2 = 4.2 \ge 0$ ✓ (5-strike spacing, but check uses 10-spacing here)
- $C(100) - 2 C(105) + C(110) = 4 - 5 + 1.2 = 0.2 \ge 0$ ✓
- $C(105) - 2 C(110) + C(115) = 2.5 - 2.4 + 0.8 = 0.9 \ge 0$ ✓

All butterflies non-negative. ✓

**Check 3: No-arb bounds?** $\max(0, 100 - K e^{-rT})$ vs. observed.

- $K = 90$: lower bound $= 100 - 90 \cdot 0.9876 \approx 11.12$, observed $= 11.00$. **Violation!** Call is above intrinsic ($S - K = 10$) but below the no-arb lower bound $\max(0, S - K e^{-rT})$.
  - Diagnosis: probably a stale quote, or my $r$ estimate is wrong.
- $K = 100$: lower bound $\approx 1.24$, observed $= 4$. ✓
- $K = 105, 110, 115$: lower bound $= 0$. ✓

So we have a candidate violation: the 90-strike call is just barely below the no-arb bound. In practice you'd cross-check the bid-ask, the discount curve, and the dividend assumption before flagging it.

---

#### Special Case — Calendar Arbitrage Diagnostic

For two maturities $T_1 \lt T_2$ at the same strike $K$:

$$
C(K, T_2) \ge C(K, T_1) \quad (\text{no calendar arbitrage}).
$$

Violation $\implies$ short the longer-dated call, long the shorter-dated → at $T_1$ you're left long an option still worth $C(K, T_1)$ minus a debit you got from the short. As $T_1$ rolls forward to $T_2$, you've locked in a positive cashflow. Free money — unless dividends, financing, or carry explain the gap.

For dividend-paying stocks, the inequality holds for **forward-aligned** call prices, not nominal calls — be careful with your conventions.

---

#### Volatility-Surface Generalizations

For implied vol $\sigma(K, T)$:

- **Butterfly arbitrage** (equivalent to convexity violation in calls) shows up as the implied density going negative when computed from the smile via Breeden–Litzenberger.
- **Calendar arbitrage** shows up as variance $\sigma(K, T)^2 \cdot T$ decreasing with $T$ at fixed $K$.

Volatility-surface fitting (SVI, SABR, polynomial, spline) typically includes constraints to prevent these violations explicitly. Sometimes you have to *repair* a surface — adjust quotes within their bid-ask to restore no-arbitrage. See [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage), [Butterfly arbitrage](ch37_interview_vol_surface_models.md#interview-butterfly-arbitrage).

---

#### Why This Matters in Practice

| Situation | Use of arbitrage detection |
| --- | --- |
| Daily mark-to-market | First-pass check that input quotes are self-consistent |
| Calibration pre-processing | Repair the quote set before fitting a model |
| Risk reporting | Flag positions where quote-implied prices violate constraints (potential PnL artifact) |
| Compliance / regulatory | Surface-level no-arbitrage is sometimes a regulatory requirement (e.g., for centrally cleared products) |
| Trading signal | Real (post-friction) arbitrages, while rare, can be profitable signals — flag, investigate, consider trade |

---

#### Common Pitfalls

- **Forgetting bid-ask tolerances.** Mid-quote violations within bid-ask spreads aren't real arbitrages — they're noise. Use the wider (bid for sell, ask for buy) when checking inequalities.
- **Carry / dividend assumptions.** Calendar arbitrage involves comparing options at different maturities; you must use the same dividend and discount curve consistently. A mismatched dividend assumption fakes arbitrage.
- **Discrete vs continuous strikes.** Convexity checks are discrete approximations; with very fine strike spacing, numerical noise can flag spurious violations. Use bid-ask buffers.
- **Interpolation artifacts.** Smooth interpolators sometimes create local violations that aren't in the original quotes. Always check raw quotes first, interpolated values second.
- **Dividend-yield handling.** For dividend-paying stocks, the no-arb bounds must use forward prices: $C \ge \max(0, F - K) e^{-rT}$ where $F$ is the forward, not just $S$.

---

#### One-Line Memory Hooks

> Discrete: $\phi_i \ge 0, \sum \phi_i = e^{-rT}$. Surface: butterfly $\ge 0$, calendar $\ge 0$, put-call parity holds.

> Most "arbitrage" you find is a data issue. Real arbitrages are rare and usually evaporate after frictions.

> Repair quotes before calibrating; calibrate; repeat. Don't fit a model to bad data.

> Always allow for bid-ask buffers — a violation within the spread isn't real.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What's the no-arbitrage constraint for a vol surface in strike?
  **A**: Butterfly: $\partial^2 C / \partial K^2 \ge 0$ (calls convex in strike, equivalent to non-negative implied density). Vertical spread: $\partial C / \partial K \le 0$ (calls decreasing in strike). Put-call parity: $C(K) - P(K) = S - K e^{-rT}$ (no dividends).

- **Q**: What's the no-arbitrage constraint in time?
  **A**: Calendar: $\partial C / \partial T \ge 0$ for forward-adjusted calls (longer-dated calls are at least as valuable as shorter-dated at the same strike). Equivalent: total implied variance $\sigma^2 T$ is non-decreasing in $T$ at fixed strike.

- **Q**: What does it mean if you find $\phi_i \lt 0$?
  **A**: Your input prices imply arbitrage. Either the quotes are bad (stale, crossed, or otherwise corrupted), the discount curve assumption is wrong, or there's a real (typically illiquid) arbitrage someone hasn't traded yet. In practice, it's almost always a data issue — fix the input.

- **Q**: How would you repair a violating vol surface?
  **A**: Several approaches: (1) move violating quotes to the nearest no-arb-feasible value within the bid-ask; (2) refit a parametric model (SVI, SABR) with explicit no-arb constraints; (3) interpolate via a method (e.g., Andreasen–Huge) that preserves no-arb by construction. Always document the repair so users know how the displayed surface differs from raw quotes.

- **Q**: What's a "synthetic forward" arbitrage check?
  **A**: Put-call parity gives an implied forward $F = C - P + K e^{-rT}$ for any strike. The implied $F$ should match the observed forward (or futures price) up to bid-ask. Mismatches flag bad rates, bad dividend assumptions, or option mispricing.

---

**Difficulty**: Mid (formulas); Senior (practical implementation, repair strategies, interpolation interaction).

**Deep dive**: [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair), [Ch 23: Production Readiness Checklist](ch23_equity_model_calibration_playbooks.md#production-readiness-checklist)

**Related**: [Butterfly arbitrage](ch37_interview_vol_surface_models.md#interview-butterfly-arbitrage), [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage), [Vol surface](ch37_interview_vol_surface_models.md#interview-vol-smile), [State prices](#interview-arrow-debreu)

---

### 35.21 Stochastic Discount Factor (SDF) / Pricing Kernel {#interview-sdf}

| Field | Value |
| --- | --- |
| Family | Pricing Theory — Senior depth |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 15, §15.2: State Prices and SDF](ch15_risk_neutral_pricing_fundamental_theorems.md#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf) |

#### The Core Question

Risk-neutral pricing tells you "discount the payoff under Q." But where does Q come from economically? **Why does the right pricing measure exist, and what does it represent in terms of investor preferences and risk?**

The answer is the **stochastic discount factor (SDF)** — a random variable $M_T$ that, under the *physical* measure P, prices everything:

$$
V_0 = \mathbb E^{\mathbb P}[M_T V_T].
$$

$M_T$ packages two pieces: time value of money (deterministic discount) and risk adjustment (state-dependent reweighting). The SDF is the bridge between **economic theory** (utility, preferences, equilibrium) and **mathematical pricing** (Radon–Nikodym derivatives, EMMs).

If you understand the SDF, you understand *why* pricing works — not just how to compute it.

---

#### The Definition

A **stochastic discount factor (SDF)**, also called a **pricing kernel**, is a strictly positive random variable $M_T$ such that for every traded asset with payoff $V_T$:

$$
\boxed{V_0 = \mathbb E^{\mathbb P}[M_T \cdot V_T].}
$$

**Read it**: today's price equals the *physical* expected value of the future payoff, weighted by $M_T$. The SDF captures everything that makes "today's price" different from the "average future value."

In a complete market, $M_T$ is unique. In an incomplete market, multiple SDFs exist (one for each EMM).

---

#### The Key Identity — SDF in Terms of Q and the Bank Account

For the standard bank-account numeraire $B_T = e^{\int_0^T r_s \mathrm d s}$:

$$
\boxed{M_T = \frac{1}{B_T} \cdot \frac{\mathrm d \mathbb Q}{\mathrm d \mathbb P}.}
$$

**Read it as two pieces**:

- $1/B_T$ — **time value of money** (deterministic discount).
- $\mathrm d \mathbb Q / \mathrm d \mathbb P$ — **risk adjustment** (Radon–Nikodym derivative).

**Verification** that this $M_T$ prices correctly:

$$
\mathbb E^{\mathbb P}[M_T V_T] = \mathbb E^{\mathbb Q}[V_T / B_T] = V_0/B_0 = V_0.
$$

The first equality multiplies by the Radon–Nikodym derivative inside the expectation, converting from $\mathbb P$ to $\mathbb Q$; the second uses the Q-martingale property of discounted prices; the last uses the convention $B_0 = 1$.

So SDF pricing under P and risk-neutral pricing under Q give the **same answer** — they're two formulations of the same content.

> **Memory hook**: SDF $=$ time value $\times$ risk adjustment. Discount with $1/B_T$, reweight with $\mathrm d \mathbb Q/\mathrm d \mathbb P$.

---

#### What Does the SDF Look Like Economically?

In a representative-agent equilibrium, the SDF is

$$
M_T = e^{-\rho T} \frac{U'(C_T)}{U'(C_0)},
$$

where $U$ is the agent's utility function, $C_t$ is consumption, and $\rho$ is the rate of time preference. This is the **consumption-based pricing kernel** of Lucas / Breeden / CCAPM.

**Interpretation**:

- In **bad states** — low consumption $C_T$, high marginal utility $U'(C_T)$ — the SDF $M_T$ is **large**, so a future dollar in a bad state is "worth a lot today."
- In **good states** (high $C_T$, low marginal utility), $M_T$ is **small** — a future dollar in a good state is worth less today.

The SDF is *bigger in bad states*. That's the entire content of the "risk premium": investors pay more for assets that pay off in bad states, less for assets that pay off in good states.

---

#### The SDF Connects Three Worlds

| World | Pricing formula | Quantity |
| --- | --- | --- |
| **Physical / SDF** | $V_0 = \mathbb E^{\mathbb P}[M_T V_T]$ | Stochastic discount factor $M_T$ |
| **Risk-neutral / Q** | $V_0 = e^{-rT} \mathbb E^{\mathbb Q}[V_T]$ (constant rate) | Risk-neutral measure Q |
| **State prices** | $V_0 = \sum_i \phi_i V_T(\omega_i)$ | State prices $\phi_i$ |

Conversion table (single-period, finite states):

$$
\phi_i = p_i \cdot M_i = e^{-rT} q_i, \qquad q_i = e^{rT} \phi_i, \qquad M_i = \phi_i / p_i = (q_i / p_i) \cdot e^{-rT}.
$$

All three formulations carry the same information, just bookkept differently. Pick whichever is most convenient for the problem.

---

#### The Hansen–Jagannathan Bound

The SDF formulation gives a famous result connecting risk and Sharpe ratios:

$$
\frac{\sigma(M_T)}{\mathbb E[M_T]} \ge \text{Sharpe ratio of any traded portfolio}.
$$

**Read it**: the volatility-to-mean ratio of the SDF must exceed the Sharpe ratio of every traded asset. The empirically observed equity Sharpe ratio (around 0.4 annual) requires the SDF to have a volatility of at least 40% of its mean — much more than typical CCAPM models with reasonable risk aversion can produce. This is the **equity premium puzzle**.

The Hansen–Jagannathan bound is one of the few tools that lets you say something concrete about what the SDF *must* look like, just from observed asset returns.

---

#### Why This Matters in Practice

| Use | What the SDF gives you |
| --- | --- |
| **Asset pricing theory** | The SDF is the unifying object: every pricing model (CAPM, ICAPM, CCAPM, factor models) is a specific SDF specification |
| **Empirical asset pricing** | Generalized method of moments (GMM) on $\mathbb E[M_T R^e_T] = 0$ tests SDF specifications against return data |
| **Risk premium decomposition** | Excess return $= -\text{Cov}(M_T, R^e) / \mathbb E[M_T]$. Asset earns a premium iff its return covaries negatively with $M_T$ (pays off in good states) |
| **Linking P and Q models** | If you've estimated a P-model from time series, the SDF specification tells you the Q-model used for pricing |
| **Stochastic discounting in rates / credit** | Defaultable bond prices, recovery, intensity-based pricing all involve $M_T$-style adjustments |

---

#### Common Pitfalls

- **Confusing the SDF with the bank account.** The bank account is deterministic (under deterministic rates) or path-dependent (under stochastic rates) but it's not the SDF. The SDF includes the risk adjustment too.
- **Treating SDF pricing as different from Q pricing.** They're equivalent — same numbers, different formulation. Choose whichever is more convenient.
- **Forgetting strict positivity.** The SDF must be strictly positive almost surely (equivalent to Q ~ P). If it equals zero on a positive-P set, Q ignores those states — arbitrage.
- **Equating SDF with utility.** In equilibrium, SDF is related to marginal utility, but in general (no-equilibrium) finance, the SDF is just a Radon–Nikodym-style construct. They're not the same in incomplete markets without representative agents.
- **Numeraire dependence.** The bank-account decomposition (time-value $\times$ risk-adjustment) is one specific choice. Different numeraires give different decompositions; the SDF itself doesn't change.

---

#### One-Line Memory Hooks

> SDF identity: today's price equals the P-expectation of (SDF $\times$ future payoff). Pricing under the **physical** measure with a state-dependent discount.

> SDF equals (1/bank-account) times the Radon-Nikodym derivative — time value times risk adjustment.

> SDF is bigger in bad states, smaller in good states. That's the risk premium.

> SDF pricing $=$ Risk-neutral pricing $=$ State-price pricing — same content, three notations.

> Hansen–Jagannathan: SDF vol-to-mean ratio $\ge$ market Sharpe ratio. The empirical equity-premium puzzle is hidden here.

---

#### Follow-up Questions Interviewers Ask

- **Q**: What is a stochastic discount factor?
  **A**: A strictly positive random variable $M_T$ such that for every traded asset, $V_0 = \mathbb E^{\mathbb P}[M_T V_T]$. It packages time-value and risk-adjustment into one object that prices under the physical measure.

- **Q**: How does the SDF relate to the risk-neutral measure?
  **A**: $M_T = (1/B_T) \cdot (\mathrm d \mathbb Q / \mathrm d \mathbb P)$. The first factor is the deterministic time-value-of-money discount; the second is the Radon–Nikodym derivative converting between physical and risk-neutral measures. Multiplied together they give the SDF.

- **Q**: What's the SDF in a representative-agent equilibrium?
  **A**: $M_T = e^{-\rho T} U'(C_T)/U'(C_0)$ where $U$ is utility, $C_t$ is consumption, and $\rho$ is time preference. This is the consumption-based pricing kernel — basis of Breeden's CCAPM.

- **Q**: Why does the SDF give larger weight to bad states?
  **A**: Because investors are risk-averse: marginal utility of consumption is high when consumption is low. Future dollars are worth more in those states. The SDF, being proportional to marginal utility, is therefore larger in bad states.

- **Q**: What's the Hansen–Jagannathan bound?
  **A**: The SDF's volatility-to-mean ratio must exceed the Sharpe ratio of every traded portfolio. Empirically, equity Sharpe ratios are around 0.4 annual, so the SDF needs vol-to-mean ratio of at least 0.4 — much higher than standard CCAPM models predict, which is the equity premium puzzle.

- **Q**: How is the SDF related to state prices?
  **A**: $\phi_i = p_i \cdot M_i$ — state price equals real-world probability times the SDF in that state. Equivalently, $M_i = \phi_i / p_i$: the SDF is the ratio of "what the market pays for state $i$" to "what's the actual chance of state $i$."

---

**Difficulty**: Senior (core asset-pricing theory). Asked at researcher and senior-quant levels; requires connecting math (Radon–Nikodym) and economics (utility, equilibrium).

**Deep dive**: [Ch 15, §15.2: State Prices and SDF](ch15_risk_neutral_pricing_fundamental_theorems.md#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf)

**Related**: [Radon–Nikodym](#interview-radon-nikodym), [Risk-neutral pricing](#interview-risk-neutral), [State prices](#interview-arrow-debreu), [Market price of risk](#interview-market-price-of-risk)

---

## References

These chapters in the main book carry the full derivations behind every
60-second answer above:

- Ch 11 — Black-Scholes via Replication (self-financing portfolios, binomial-to-BS limit).
- Ch 14 — Change of Measure / Girsanov (statement, Novikov, market price of risk, change of numeraire, T-forward measure).
- Ch 15 — Risk-Neutral Pricing & Fundamental Theorems (Arrow–Debreu, SDF, FTAP I/II, completeness, incomplete markets, numeraires and forward measures).
- Ch 16 — Feynman–Kac and Computational Pricing (PDE ↔ expectation bridge).
- Ch 21 — Stochastic Volatility Models (worked incomplete-market example: Heston).
- Ch 22 — Volatility Surface Engineering (no-arbitrage constraints; butterfly / calendar / shape checks).
- Ch 29 — Cross-Asset Survey (rates context for T-forward measure, swaptions, convexity).

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 34](ch34_interview_foundations_stoch_calc.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 36 →](ch36_interview_black_scholes_greeks.md)
