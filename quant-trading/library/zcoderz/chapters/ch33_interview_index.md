# Chapter 33: Interview Index — Roadmap & Navigation

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 32](ch32_advanced_numerical_infrastructure.md) | [Ch 34 →](ch34_interview_foundations_stoch_calc.md)

---

## Overview

This chapter is the **landing page** for the interview track. The 175 numbered topics + 4 bonus identities now live in 10 subject-focused chapters (ch34..ch43). Use this page to:

- Plan a study route (Fast Path, By Difficulty, By Role, By Interview Type).
- Jump into the curated **[Top 30 — Quant-Dev Focus](#section-33-2-most-asked)** (§33.2) when you have 30 minutes.
- Locate any topic via the [chapter map](#chapter-map-ch34ch43) or the [topic master index](#topic-master-index-179-entries).
- Refresh formulas in the **[Quick Reference: Formula Sheet](#quick-reference-formula-sheet)** at the end of this page.

Treat difficulty labels, time budgets, and any production/regulatory notes as **heuristics** (firm/jurisdiction-dependent), and treat numeric examples as **illustrative**.

---

<a name="fast-path-read-this-first"></a>
## Fast Path — by time budget

- **Phone screen prep (30 min)**: Review §33.2 (Top 30) only.
- **Full interview prep (2–3 hours)**: §33.2 plus your role's "By Role" chapters in §33.1 — Researcher [R]: ch34, ch35, ch36, ch37; Trader [T]: ch36, ch37, ch40, ch43; Developer [D]: ch38, ch39, ch40, ch42; Risk [M]: ch35, ch40, ch42.
- **Day-before cram (1 hour)**: Skim the 60-second answers in your role's chapters and practice 5–10 board sketches (Itô, BS PDE, Girsanov, Monte Carlo, VaR/ES).
- **Post-interview review**: Find the misses, follow each topic into its full entry in ch34..ch43, then the deep-dive link out to ch01..ch32.

For depth- and role-based study plans, see §33.1 below.

---

## Table of Contents

- [Fast Path — by time budget](#fast-path-read-this-first)
- [§33.1 Navigation Guide](#section-33-1-navigation)
- [§33.2 Top 30 — Quant-Dev Focus](#section-33-2-most-asked)
- [Chapter map (ch34..ch43)](#chapter-map-ch34ch43)
- [Topic master index — 179 entries](#topic-master-index-179-entries)
- [Quick Reference: Formula Sheet](#quick-reference-formula-sheet)
- [References](#references)

---

## 33.1 Navigation Guide {#section-33-1-navigation}

### By Difficulty Level

**Junior (0-2 years experience)**:
Focus on core concepts, standard derivations, basic Greeks.

- **Recommended chapters**: §33.2 (Top 30) + [ch34 Foundations](ch34_interview_foundations_stoch_calc.md) + [ch36 BS & Greeks](ch36_interview_black_scholes_greeks.md)
- **Key topics**: Brownian motion, Itô's lemma, BS PDE, Greeks, put-call parity, martingales, risk-neutral pricing basics

**Mid-Level (2-5 years experience)**:
Add advanced models, numerical methods, calibration basics.

- **Recommended chapters**: All junior + [ch38 Monte Carlo](ch38_interview_numerical_mc.md) + [ch37 Vol Surface](ch37_interview_vol_surface_models.md) + [ch40 Calibration](ch40_interview_calibration_production.md)
- **Key topics**: Heston, SABR, Monte Carlo, finite differences, calibration workflows, Girsanov, FTAP

**Senior (5+ years experience)**:
All chapters, emphasis on production issues, model risk, regulatory.

- **Recommended chapters**: All ch34..ch43, with emphasis on [ch40 Calibration](ch40_interview_calibration_production.md) and [ch42 Risk / XVA](ch42_interview_risk_jumps_xva.md)
- **Key topics**: Model validation, VaR/CVaR, XVA, calibration failures, regulatory capital, production gotchas

---

### By Role

**Quant Researcher [R]**: Theory-heavy, modeling choices, validation.

- **Focus chapters**: [ch34 Foundations](ch34_interview_foundations_stoch_calc.md), [ch35 Pricing Theory](ch35_interview_pricing_theory.md), [ch36 BS & Greeks](ch36_interview_black_scholes_greeks.md), [ch37 Vol Surface](ch37_interview_vol_surface_models.md)
- **Key skills**: Rigorous derivations, measure theory, FTAP, Girsanov, Heston/SABR modeling
- **Interview style**: Whiteboard math, proofs, model assumptions and limitations

**Quant Trader [T]**: Pricing, Greeks, risk management, production awareness.

- **Focus chapters**: §33.2 (Top 30), [ch36 BS & Greeks](ch36_interview_black_scholes_greeks.md), [ch37 Vol Surface](ch37_interview_vol_surface_models.md), [ch40 Calibration](ch40_interview_calibration_production.md), [ch43 Rates & Desk](ch43_interview_rates_cross_asset_desk.md)
- **Key skills**: Greeks intuition, vol smile dynamics, hedging strategies, arbitrage detection
- **Interview style**: Fast mental math, P&L attribution, market intuition

**Quant Developer [D]**: Numerical methods, implementation, production systems.

- **Focus chapters**: [ch38 Monte Carlo](ch38_interview_numerical_mc.md), [ch39 PDE & Transform](ch39_interview_numerical_pde_transform.md), [ch40 Calibration](ch40_interview_calibration_production.md), [ch42 Risk / XVA](ch42_interview_risk_jumps_xva.md)
- **Key skills**: Monte Carlo, finite differences, calibration algorithms, performance optimization
- **Interview style**: Code optimization, numerical stability, testing strategies

**Risk Manager [M]**: Regulatory, VaR/CVaR, stress testing, model risk.

- **Focus chapters**: [ch35 Pricing Theory](ch35_interview_pricing_theory.md), [ch40 Calibration](ch40_interview_calibration_production.md), [ch42 Risk / XVA](ch42_interview_risk_jumps_xva.md)
- **Key skills**: VaR methodologies, stress testing, regulatory capital, model validation
- **Interview style**: Regulatory frameworks (Basel, FRTB), loss scenarios, governance

---

### By Interview Type

**Phone Screen** (30-45 min):
Quick filter for core knowledge.

- **Prepare**: §33.2 only (Top 30 topics)
- **Expect**: 3-5 rapid-fire questions, 60-90 seconds each
- **Examples**: "Explain Itô's lemma", "Derive Black-Scholes PDE", "What's put-call parity?"
- **Strategy**: Memorize 60-second answers, practice board sketches mentally

**Technical Onsite** (2-4 hours):
Deep dive into 2-3 topic areas.

- **Prepare**: §33.2 + role-specific chapters
- **Expect**: Whiteboard derivations, follow-up questions, edge cases
- **Examples**: "Derive Girsanov theorem", "Price barrier option via Monte Carlo", "Calibrate SABR"
- **Strategy**: Know proofs, anticipate follow-ups, connect topics

**Case Study** (1-2 hours):
Real-world production scenario.

- **Prepare**: [ch40 Calibration](ch40_interview_calibration_production.md) + [ch42 Risk / XVA](ch42_interview_risk_jumps_xva.md)
- **Expect**: Calibration failure, P&L explain, risk scenario, model validation
- **Examples**: "SVI calibration produces arbitrage", "Greeks blow up in low-vol regime", "VaR model fails stress test"
- **Strategy**: Identify root causes, propose fixes, validate solutions

---

## 33.2 Top 30 — Quant-Dev Focus {#section-33-2-most-asked}

These 30 questions are the curated quant-developer interview filter, in study order: foundations → pricing theory → BS & Greeks → numerics → vol & calibration → risk. Each entry below gives a concise concept summary; full bodies, derivations, and follow-up questions live in the linked chapter (ch34..ch43).

---

### 1. Explain Brownian Motion

Brownian motion is the continuous-time random walk that sits underneath every diffusion model in finance — picture an idealised particle taking a tiny independent random step every instant, with the step size scaled so the variance of the position grows linearly in time.

Formally, the process $W_t$ is pinned down by four clean properties: $W_0 = 0$, independent increments, Gaussian increments $W_t - W_s \sim N(0, t-s)$, and continuous (but nowhere differentiable) paths. Its defining mechanical fact is **quadratic variation**: $[W]_t = t$ in probability — the rigorous content of the heuristic $(dW)^2 = dt$, which forces the second-derivative correction in Itô's lemma and makes Black-Scholes work.

Because paths are not differentiable, integration against $dW$ uses the Itô construction rather than ordinary calculus. Interviewers open with this because every downstream answer — pricing, hedging, risk-neutral measures — assumes the candidate can state these four properties cleanly.

**Full entry**: [ch34 §a — Brownian Motion](ch34_interview_foundations_stoch_calc.md#interview-brownian-motion)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 2. State Itô's Lemma

Itô's lemma is the chain rule for stochastic calculus — it tells you how a smooth function of a noisy process moves through time. The new ingredient versus ordinary calculus is that randomness has size $dW \sim \sqrt{dt}$, so when you Taylor-expand $f(X_t, t)$ the second-order term in $X$ no longer vanishes.

For $dX_t = \mu_t dt + \sigma_t dW_t$:

$$df = \left[ f_t + \mu_t f_x + \tfrac{1}{2}\sigma_t^2 f_{xx} \right] dt + \sigma_t f_x dW_t.$$

The signature difference from ordinary calculus is the $\tfrac{1}{2}\sigma^2 f_{xx}$ term, which appears at order $dt$ (not $dt^2$) because $(dW)^2 = dt$. Without that convexity correction Black-Scholes fails — it is exactly what forces a delta-hedged book to grow at the risk-free rate.

Asked in roughly 90% of stoch-calc interviews because it is the most-derived formula on whiteboards.

**Full entry**: [ch34 §a — Itô's Lemma](ch34_interview_foundations_stoch_calc.md#interview-ito-lemma)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 3. Quadratic Variation

Quadratic variation is the right way to measure how "rough" a stochastic path is — it adds up the squared sizes of every increment. Slice $[0,t]$ into a fine partition and form $\sum_i (X_{t_i} - X_{t_{i-1}})^2$; the quadratic variation $[X]_t$ is the limit-in-probability as the mesh shrinks.

For Brownian motion that limit is deterministic:

$$[W]_t = t,$$

even though every partial sum is itself random — the term-by-term expectation matches and the variance vanishes with the mesh.

This identity is the rigorous content of the heuristic $(dW)^2 = dt$, the reason BM paths have infinite first variation (forcing the Itô construction), and the model-free anchor of every variance-swap argument. Smooth functions have zero quadratic variation, which is why ordinary calculus needs no second-order correction.

**Full entry**: [ch34 §a — Quadratic Variation](ch34_interview_foundations_stoch_calc.md#interview-quadratic-variation)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 4. Define Martingale and Give Examples

A martingale is the formal version of a **fair game**: given today's information, the best forecast of every future value is exactly today's value — no upward drift, no downward drift.

Concretely, $M_t$ is a martingale with respect to a filtration $\mathcal{F}_t$ if it is adapted, integrable, and satisfies

$$\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s \quad \text{for all } s \lt t.$$

Canonical examples: Brownian motion $W_t$; the compensated process $W_t^2 - t$; the stochastic exponential $e^{\sigma W_t - \tfrac{1}{2}\sigma^2 t}$; and the discounted stock price $e^{-rt} S_t$ under the risk-neutral measure $\mathbb{Q}$.

The concept is the foundation of risk-neutral pricing — FTAP turns "no arbitrage" into "discounted prices are martingales" — so interviewers expect you to state the three conditions, give examples, and recognise counter-examples like $W_t^2$ (a submartingale, drifts up because of variance accumulation).

**Full entry**: [ch34 §b — Martingale](ch34_interview_foundations_stoch_calc.md#interview-martingale)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 5. Filtration and Adapted Processes

A **filtration** is the mathematical bookkeeping for "information you have by time $t$" — it grows as time passes and never forgets. Formally, $(\mathcal{F}\_t)\_{t \ge 0}$ is an increasing family of σ-algebras with $\mathcal{F}_s \subseteq \mathcal{F}_t$ for $s \lt t$.

A process $X_t$ is **adapted** to that filtration if $X_t$ is $\mathcal{F}_t$-measurable for every $t$ — meaning you can compute its current value using only information up to time $t$, with no peeking at the future. The standard example is the natural filtration of Brownian motion, $\mathcal{F}_t = \sigma(W_s : 0 \le s \le t)$.

This vocabulary underwrites everything downstream: martingales, stopping times, Itô integrals, and self-financing trading strategies all require adaptedness so the model respects causality (no strategy can condition on tomorrow's price).

**Full entry**: [ch34 §b — Filtration](ch34_interview_foundations_stoch_calc.md#interview-filtration)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 6. SDE Solutions: Strong vs Weak

When you write down an SDE $dX_t = \mu(X_t,t) dt + \sigma(X_t,t) dW_t$, there are two ways the equation can have a "solution", and the difference matters in practice.

A **strong solution** is the strict version — you are handed a specific Brownian motion $W$ and you build $X$ as a functional of that exact path, so the noise driving the equation is fixed in advance. A **weak solution** is looser — you only need to find some probability space carrying *some* Brownian motion together with a process $X$ that satisfies the SDE in distribution. Strong implies weak, but not the other way round.

The standard existence/uniqueness theorem requires the coefficients to be Lipschitz and of linear growth; under those, a unique strong solution exists with finite second moments. The classic counter-example is Tanaka's SDE $dX = \mathrm{sign}(X) dW$, which is not Lipschitz — it has a unique weak solution but no strong one.

Interviewers reach for this when discussing Monte Carlo (Euler-Maruyama has weak-order $1$ but only strong-order $\tfrac{1}{2}$) or CIR-type variance dynamics, where the $\sqrt{x}$ term breaks Lipschitz near zero and Yamada-Watanabe is needed to rescue uniqueness.

**Full entry**: [ch34 §c — SDE Solutions](ch34_interview_foundations_stoch_calc.md#interview-sde)

**Phase**: P1 (Critical) · **Difficulty**: Mid

---

### 7. Risk-Neutral Pricing

Risk-neutral pricing is the trick that turns "what is this derivative worth?" into a single expectation. The idea is that, under a carefully chosen probability measure $\mathbb{Q}$, every traded asset drifts at the risk-free rate $r$ — so the fair price today is just the discounted average payoff under that measure:

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi(S_T)].$$

Under $\mathbb{Q}$, real-world drifts $\mu$ disappear and discounted asset prices are martingales. Girsanov is the mechanic that switches measure from $\mathbb{P}$ to $\mathbb{Q}$, and FTAP guarantees $\mathbb{Q}$ exists iff the market is arbitrage-free (and is unique iff the market is complete).

Interviewers ask this because it is the cornerstone of every modern pricing argument — Black-Scholes, Monte Carlo, FFT pricing, calibration, even XVA all sit on top of this one identity.

**Full entry**: [ch35 §a — Risk-Neutral Pricing](ch35_interview_pricing_theory.md#interview-risk-neutral)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 8. Girsanov Theorem

Girsanov is the engine that lets us move from real-world dynamics (where the stock drifts at $\mu$) to risk-neutral dynamics (where it drifts at $r$) without changing what is "possible" — only how likely each path is.

Concretely, if $W_t$ is a Brownian motion under $\mathbb{P}$, the Radon-Nikodym derivative

$$Z_T = \exp\left(-\int_0^T \theta_s dW_s - \tfrac{1}{2}\int_0^T \theta_s^2 ds\right)$$

defines a new measure $d\mathbb{Q}/d\mathbb{P} = Z_T$ under which $\widetilde{W}_t = W_t + \int_0^t \theta_s ds$ is itself a Brownian motion. Choosing the **market price of risk** $\theta = (\mu - r)/\sigma$ exactly cancels the real-world drift, giving the risk-neutral dynamics used in pricing.

The technical guard-rail is the **Novikov condition**

$$\mathbb{E}\left[\exp\left(\tfrac{1}{2}\int_0^T \theta_s^2 ds\right)\right] \lt \infty,$$

which guarantees $Z$ is a true martingale (not merely local) so the change of measure is legitimate. Interviewers pair Girsanov with risk-neutral pricing and FTAP — together they form the theoretical engine of derivatives pricing.

**Full entry**: [ch35 §b — Girsanov](ch35_interview_pricing_theory.md#interview-girsanov)

**Phase**: P1 (Critical) · **Difficulty**: Mid

---

### 9. First Fundamental Theorem of Asset Pricing

FTAP is the bridge between two ideas that seem unrelated at first: "no free money in the market" and "we can price derivatives by taking expectations". It says these are equivalent.

**FTAP1** states that a market is arbitrage-free if and only if there exists an **equivalent martingale measure** (EMM) — a probability measure $\mathbb{Q}$ that agrees with the real-world measure $\mathbb{P}$ on what is impossible, and under which discounted asset prices are martingales. **FTAP2** sharpens this: the EMM is *unique* iff the market is **complete** (every payoff can be replicated by trading). In continuous time the precise no-arbitrage condition is technically NFLVR ("no free lunch with vanishing risk") rather than bare NA, because limit strategies can sneak around a one-shot arbitrage definition.

Why interviewers care: the existence half is what lets you write $V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi]$ at all; the uniqueness half tells you when that price is the only no-arbitrage price versus a whole band, as in stochastic-vol models.

**Full entry**: [ch35 §c — FTAP](ch35_interview_pricing_theory.md#interview-ftap)

**Phase**: P1 (Critical) · **Difficulty**: Mid

---

### 10. Feynman-Kac Formula

Feynman-Kac is the bridge between two pricing techniques that look completely different at first glance: solving a partial differential equation, and computing an expectation by simulation. It says they give you the same answer.

Concretely, if $V(x,t)$ solves the parabolic PDE

$$V_t + \mu V_x + \tfrac{1}{2}\sigma^2 V_{xx} - rV = 0$$

with terminal condition $V(x,T) = \Phi(x)$, then

$$V(x,t) = \mathbb{E}\left[ e^{-r(T-t)} \Phi(X_T) \mid X_t = x \right],$$

where $dX_s = \mu ds + \sigma dW_s$.

Solving a PDE equals computing an expectation — which is exactly the choice point a quant dev faces every day: PDE/FDM gives sharp Greeks and a full surface in low dimension, while Monte Carlo scales effortlessly to high dimension and path-dependence at the cost of $O(1/\sqrt{N})$ noise. Applied under the risk-neutral measure, Feynman-Kac collapses to the standard pricing formula $V = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]$.

**Full entry**: [ch35 §a — Feynman-Kac](ch35_interview_pricing_theory.md#interview-feynman-kac)

**Phase**: P1 (Critical) · **Difficulty**: Mid

---

### 11. Replication / Self-Financing

The core idea is that **your hedge funds itself**: once the strategy is set up, every dollar that goes into buying more shares comes from selling bonds (or vice versa), with no cash injected from outside and no cash skimmed off.

A trading strategy is **self-financing** when portfolio value moves only because the assets do. For a stock + bank-account portfolio holding $\Delta_t$ shares, this is encoded as

$$dV_t = \Delta_t dS_t + (V_t - \Delta_t S_t) r_t dt.$$

If such a self-financing strategy **replicates** the terminal payoff $\Phi(S_T)$ pathwise, then no-arbitrage forces the option price today to equal the cost of setting up the hedge — that is the technical engine behind the Black-Scholes PDE derivation and the bridge between Itô calculus and pricing.

In practice replication is only approximate: discrete rebalancing, transaction costs, and funding/margin frictions create hedging error, and that error is exactly where model risk lives. Interviewers ask this to test whether the candidate connects the no-arbitrage abstraction to a concrete hedge.

**Full entry**: [ch35 §a — Replication](ch35_interview_pricing_theory.md#interview-replication)

**Phase**: P1 (Critical) · **Difficulty**: Mid

---

### 12. Derive Black-Scholes PDE

The Black-Scholes PDE is what you get when you ask, "what equation must an option price satisfy if I can hedge it perfectly?" — and the answer turns out to be model-free in the drift.

Start with $dS = \mu S dt + \sigma S dW$ and an option $V(S,t)$. Apply Itô's lemma, then form the self-financing hedge portfolio $\Pi = V - \Delta S$ with $\Delta = V_S$ — the choice that exactly kills the $dW$ term. The hedged portfolio is now riskless, so by no-arbitrage it must grow at the risk-free rate $r$, which yields

$$V_t + \tfrac{1}{2}\sigma^2 S^2 V_{SS} + rS V_S - rV = 0.$$

The signature feature is that $\mu$ disappears: hedging eliminates directional exposure, so the option price is independent of the stock's expected return. This is the most-asked derivation in quant interviews (~85% hit rate) and a quant dev is expected to do it on a whiteboard from memory.

**Full entry**: [ch36 §a — BS PDE](ch36_interview_black_scholes_greeks.md#interview-bs-pde)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 13. N(d₁) vs N(d₂)

The two normal-CDF terms in the Black-Scholes call formula

$$C = S N(d_1) - K e^{-rT} N(d_2)$$

both look like probabilities of the same event ("call finishes in the money") — and they are, but computed in two different ways of pricing the same event.

$N(d_2) = \mathbb{Q}(S_T \gt K)$ is the **risk-neutral exercise probability** measured against the cash numeraire (the bank account). $N(d_1) = \mathbb{Q}^S(S_T \gt K)$ is the *same* exercise probability, but measured against the **stock** as numeraire — and it conveniently equals the call's delta $\partial C/\partial S$. The two arguments differ by exactly $\sigma\sqrt{T}$ — that is, $d_1 = d_2 + \sigma\sqrt{T}$ — and that gap is the convexity adjustment from switching numeraire (Jensen's inequality on $\ln S_T$).

Interviewers use this to separate candidates who memorised the BS formula from those who actually understand the measure change underneath: easy to write the formula, harder to explain why two normals appear.

**Full entry**: [ch36 §a — N(d₁) vs N(d₂)](ch36_interview_black_scholes_greeks.md#interview-d1-d2)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 14. Put-Call Parity

Put-call parity is the simplest no-arbitrage relationship in derivatives: it pins the price of a European call and put on the same strike to each other and to the spot. For a non-dividend stock,

$$C - P = S - K e^{-rT}.$$

The proof is one line by replication — long call plus short put has terminal payoff $S_T - K$, identical to long stock plus short bond, so absence of arbitrage forces equal cost today.

The relationship is **model-free** — it does not assume Black-Scholes or constant volatility — which is why apparent violations are immediately exploitable (modulo bid-ask, borrow costs, dividends, and pin/early-assignment risk). Parity breaks for American options because the put has early-exercise value; with continuous dividends $q$ the formula becomes $C - P = S e^{-qT} - K e^{-rT}$.

Interviewers expect a clean replication argument and a quick reading of the frictions that cause apparent violations.

**Full entry**: [ch36 §a — Put-Call Parity](ch36_interview_black_scholes_greeks.md#interview-put-call-parity)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 15. Delta, Gamma, Vega

The Greeks are the desk's vocabulary for how an option's price reacts to small changes in the world. The three core hedging Greeks each pick out one risk:

- **Delta** $\Delta = \partial V/\partial S$ is the share-equivalent hedge ratio (call: $0$ to $1$; put: $-1$ to $0$) — how many shares you need to neutralise spot moves.
- **Gamma** $\Gamma = \partial^2 V/\partial S^2$ measures the curvature of the price in spot, which controls how often you have to rebalance; it peaks ATM at $\Gamma \approx 1/(S\sigma\sqrt{2\pi T})$.
- **Vega** $\nu = \partial V/\partial \sigma$ is the exposure to changes in volatility, also peaking ATM.

Long options are long gamma and long vega; short options are short both. Hedging code, risk reports, P&L explain, and stress tests all speak in Greeks, and every other concept downstream (theta-gamma identity, delta hedging, vol smile) builds on them — which is why this question lands in roughly 90% of interviews.

**Full entry**: [ch36 §b — Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 16. Theta–Gamma Relationship

The one-line slogan is "theta pays for gamma — there is no free convexity." If you own an option you get gamma (your delta is curved, so re-hedging makes money on every wiggle), but you also bleed theta (the option loses time value). Black-Scholes pins the trade-off exactly.

Rearranging the BS PDE in Greek form gives

$$\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma + rS\Delta = rV,$$

and for a delta-hedged book ($\Delta = 0$) this becomes the exact identity $\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma = rV$. Dropping the $rV$ carry term (zero-rate limit, or whenever the gamma P&L dominates the carry on the option) leaves the textbook one-liner

$$\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma = 0.$$

So high-gamma positions come with correspondingly large negative theta. This identity is the engine of gamma scalping P&L: if realized vol beats implied, gamma profits more than theta bleeds and the long-vol strategy makes money; if realized vol is below implied, theta dominates and the long-vol position loses. Trader-flavoured interviewers and any P&L-explain code lean on this relationship.

**Full entry**: [ch36 §c — Theta-Gamma](ch36_interview_black_scholes_greeks.md#interview-theta-gamma)

**Phase**: P2 (High Priority) · **Difficulty**: Mid

---

### 17. Delta Hedging Mechanics

Delta hedging is the practical recipe for neutralising the directional risk in an option position: hold $\Delta = \partial V/\partial S$ shares per option, and rebalance as the spot moves and $\Delta$ changes. Concretely, short $\Delta$ shares against a long call.

Once the directional risk is gone, the P&L of a delta-hedged long-option book has two pieces: **theta**, a predictable daily decay, and **gamma**, a stochastic gain from rebalancing whose size depends on **realized** vs **implied** volatility.

Hedge frequency is a variance-versus-cost trade-off — rehedging more often tracks the BS price more tightly but accrues transaction costs; a useful order-of-magnitude rule is $\Delta t \sim \sqrt{\text{cost}/\Gamma}$ (typically daily for ATM options). Any hedging-simulator coding question rests on this, because the discrete-hedge error is exactly the production reality.

**Full entry**: [ch36 §d — Delta Hedging](ch36_interview_black_scholes_greeks.md#interview-delta-hedging)

**Phase**: P0 (Already Done) · **Difficulty**: Junior

---

### 18. Monte Carlo Option Pricing

Monte Carlo prices an option by brute force: simulate many possible futures for the underlying, average the payoff across them, and discount. Concretely, draw $N$ paths under the risk-neutral measure $\mathbb{Q}$, evaluate the payoff on each, take the mean, and discount:

$$\hat V_0 = e^{-rT} \tfrac{1}{N}\sum_{i=1}^N \Phi(S_T^{(i)}),$$

with statistical error $\sim \sigma_\Phi/\sqrt N$. The crucial property is that this error rate is **independent of dimension**, which is why Monte Carlo scales to high-dimensional and path-dependent problems where PDEs blow up.

Typical trade-offs: $10^5$ to $10^6$ paths for vanilla pricing; up to $10^7$ to $10^8$ for tight Greeks on exotics; American options need Longstaff-Schwartz on top. This is THE quant-dev workhorse — expect coding follow-ups on path generation, antithetic and control variates, and common random numbers for Greeks.

**Full entry**: [ch38 §a — Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Junior

---

### 19. Euler-Maruyama Scheme

Euler-Maruyama is the simplest way to turn an SDE into something a computer can step through: replace the differential by a small finite step, treat the noise as an independent normal draw, and march forward.

For $dX_t = \mu(X_t,t) dt + \sigma(X_t,t) dW_t$ this gives

$$X_{n+1} = X_n + \mu(X_n, t_n) \Delta t + \sigma(X_n, t_n) \sqrt{\Delta t} Z_n, \quad Z_n \sim N(0,1).$$

Convergence comes in two flavours: **strong order $\tfrac{1}{2}$**, with pathwise error of order $O(\sqrt{\Delta t})$, and **weak order 1**, with expectation error of order $O(\Delta t)$. For European-option pricing weak convergence is what matters; for path-dependent payoffs you may need strong convergence.

Failure modes appear in stiff SDEs (instability), in CIR/Heston variance dynamics (negative paths from the $\sqrt{v}$ term near zero — use the QE scheme instead), and on long horizons (error accumulates). Any interviewer who hears "Monte Carlo" will ask about this next, because it is the universal default and the easy path to subtle bugs.

**Full entry**: [ch38 §b — Euler-Maruyama](ch38_interview_numerical_mc.md#interview-euler-maruyama)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Junior

---

### 20. Variance Reduction (Antithetic + Control Variates)

Variance reduction is how you make Monte Carlo faster *without* simply throwing more paths at it — you keep the same sample size but engineer the estimator to have less noise. Two cheap, high-leverage tools dominate.

**Antithetic variates** pair each random draw $Z_i$ with its mirror $-Z_i$ and exploit the resulting negative correlation between paths; this typically buys a 2-4× variance reduction on smooth symmetric payoffs like calls and puts, and is useless on digitals and barriers where the payoff is not symmetric.

**Control variates** pick a related quantity with a known closed-form expectation — for example a European call as a control for an Asian on the same underlying — and use it to subtract simulation noise. The optimal scaling

$$\beta^\star = \mathrm{Cov}(V,C)/\mathrm{Var}(C)$$

gives a variance reduction of $1 - \rho^2$, often 5-10× when the control is well-correlated.

Interviewers expect the candidate to know both methods, the regimes where each works, and to suggest stacking them with QMC or importance sampling.

**Full entry**: [ch38 §c — Variance Reduction](ch38_interview_numerical_mc.md#interview-variance-reduction)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Junior

---

### 21. Finite Difference Methods (Explicit / Implicit / CN)

Finite difference methods solve a PDE numerically by laying down a grid in $(S,t)$, approximating each derivative as a difference between neighbouring grid values, and stepping the solution backward in time from the terminal payoff.

For the Black-Scholes PDE three time-stepping schemes show up in interviews:

- **Explicit Euler** — cheap per step, but only conditionally stable. The CFL condition forces $\Delta t \le (\Delta S)^2/(\sigma^2 S^2)$, often impractically small.
- **Implicit Euler** — unconditionally stable, but requires solving a tridiagonal system at each step ($O(N)$ via Thomas).
- **Crank-Nicolson** — the average of explicit and implicit. Unconditionally stable AND second-order accurate $O(\Delta t^2)$, which makes it the production default.

Interviewers ask FDM as the PDE half of the Monte-Carlo-vs-PDE doublet: low-dimensional exotics with sharp Greeks, American options, and full-surface output all favour FDM.

**Full entry**: [ch39 §a — FDM](ch39_interview_numerical_pde_transform.md#interview-finite-difference)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Mid

---

### 22. Crank-Nicolson as Gold Standard

Crank-Nicolson is the default time-stepping scheme for vanilla option PDEs because it gives you the best of both worlds — the unconditional stability of implicit Euler and the second-order accuracy you would expect from a centred scheme. It is literally the average of explicit and implicit:

$$\frac{V^{n+1}-V^n}{\Delta t} = \tfrac{1}{2}\left[L V^{n+1} + L V^n\right],$$

solved via a tridiagonal system at $O(N)$ cost per step.

Two production caveats matter. First, at kinked terminal payoffs (a vanilla call's payoff has a discontinuous derivative at the strike) raw CN can produce oscillatory Greeks; the standard fix is **Rannacher smoothing**, which takes the first one or two steps fully implicit to damp high-frequency modes and then reverts to CN.

Second, interviewers like "why CN over implicit Euler?" because the right answer — same stability, strictly better accuracy — shows the candidate has thought past textbook formulas.

**Full entry**: [ch39 §a — Crank-Nicolson](ch39_interview_numerical_pde_transform.md#interview-crank-nicolson)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Mid

---

### 23. MC vs PDE: When to Use Which

This is the standard "which numerical tool is right for this product?" decision framework. The trade-off is dimension and path-dependence on one side, accuracy and Greeks on the other.

**PDE/FDM** is preferred when the state dimension is low (1-3), when you want a full surface (many strikes/spots from one solve), or when you need stable Greeks — the grid gives sharp $\Delta, \Gamma, \Theta$ essentially for free, and American options drop in naturally via the free-boundary / linear-complementarity formulation.

**Monte Carlo** is preferred when the state dimension is high, when the payoff is path-dependent (Asians, lookbacks, autocallables), or when you need to integrate with a simulation-based stack (XVA, exposure, hybrid models); for early exercise it needs Longstaff-Schwartz on top.

Two production failure modes drive interview follow-ups: PDE boundary conditions placed too close to the strike leak into the price, and MC Greeks without variance reduction produce noisy gamma/vega.

**Full entry**: [ch38 §a — MC vs PDE](ch38_interview_numerical_mc.md#interview-mc-vs-pde)

**Phase**: P4 (Critical Dev Core) · **Difficulty**: Mid

---

### 24. Numerical Greeks Computation

Closed-form Greeks exist only for vanillas; for everything else you compute sensitivities numerically, and the choice of method drives accuracy, cost, and code complexity. The three standard methods are:

- **Finite-difference (bump-and-revalue)**. Compute $\Delta \approx (V(S{+}h) - V(S{-}h))/(2h)$ by running the pricer twice. Simple but $O(n)$ cost for $n$ Greeks; the bump $h$ trades bias $O(h^2)$ against MC noise $O(\sigma_V/h)$. Always use **common random numbers** across the bumped runs so sampling variance cancels.
- **Pathwise derivatives**. Differentiate the payoff first, then take the expectation. Low variance and unbiased, but it fails for discontinuous payoffs (digitals, barriers) where the derivative is a Dirac mass.
- **Adjoint Algorithmic Differentiation (AAD)**. Reverse-mode automatic differentiation that delivers **all** Greeks in $O(1)$ wall time versus $O(n)$ for finite differences — the production standard for large books with thousands of risk factors.

This is the universal dev task on day one of any pricing role.

**Full entry**: [ch36 §d — Numerical Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks-computation)

**Phase**: P2 (High Priority) · **Difficulty**: Mid

---

### 25. Implied Volatility and the Smile

Implied volatility is the market's way of quoting an option price as a single number that everybody on the desk understands. Concretely, $\sigma_{\mathrm{imp}}(K,T)$ is the Black-Scholes volatility that, plugged into the BS formula, exactly reproduces the observed market price:

$$C_{\mathrm{mkt}}(K,T) = C_{\mathrm{BS}}(S, K, r, T, \sigma_{\mathrm{imp}}).$$

You solve for it by Newton-Raphson using vega as the derivative — convergence in 3-5 iterations from a sensible seed (~0.2).

If Black-Scholes were the true model, $\sigma_{\mathrm{imp}}$ would be flat across strikes and maturities; empirically it is not. Equity surfaces show **skew** (downward slope), FX shows a **smile** (U-shape), and rates show **smirks**. The shape is driven by stochastic vol (creates a U via Jensen), jumps (fat tails fatten the wings), and the leverage effect (negative correlation between returns and vol gives equities their downside skew).

Interviewers expect this before any vol-model conversation, since Heston, SABR, and local-vol all exist to fit the smile.

**Full entry**: [ch37 §a — Implied Vol](ch37_interview_vol_surface_models.md#interview-implied-vol)

**Phase**: P3 (High Priority) · **Difficulty**: Junior

---

### 26. Heston Model

Heston is the canonical "vol that has its own random life" model — instead of treating volatility as a constant, it gives volatility its own SDE that mean-reverts and is correlated with the spot. Concretely it extends Black-Scholes with a stochastic variance process:

$$
\begin{aligned}
dS_t &= rS_t dt + \sqrt{v_t} S_t dW^S_t, \\
dv_t &= \kappa(\theta - v_t) dt + \sigma_v \sqrt{v_t} dW^v_t,
\end{aligned}
$$

with $\mathrm{Corr}(dW^S, dW^v) = \rho$ (typically negative on equities — the **leverage effect**).

The four parameters split labour cleanly: $\kappa$ is the mean-reversion speed, $\theta$ is the long-run variance, $\sigma_v$ is the vol-of-vol, and $\rho$ controls the skew. The **Feller condition** $2\kappa\theta \ge \sigma_v^2$ keeps $v_t$ strictly positive; in production it is often violated, and you defend with simulation-aware schemes (the QE scheme) rather than parameter constraints.

Heston is the most-asked stoch-vol model because it has a closed-form characteristic function, which enables fast pricing via FFT (Carr-Madan) or the COS method.

**Full entry**: [ch37 §b — Heston](ch37_interview_vol_surface_models.md#interview-heston)

**Phase**: P3 (High Priority) · **Difficulty**: Mid

---

### 27. SABR Model

SABR is a stochastic-volatility model designed to fit the implied-vol smile in closed form via the **Hagan asymptotic expansion** — that closed-form smile is exactly why it became the canonical rates/swaption parameterisation despite having no mean reversion.

The dynamics are written on the forward $F_t$ with stochastic volatility:

$$
\begin{aligned}
dF_t &= \sigma_t F_t^\beta dW^F_t, \\
d\sigma_t &= \alpha \sigma_t dW^\sigma_t,
\end{aligned}
$$

with $\mathrm{Corr}(dW^F, dW^\sigma) = \rho$.

The four parameters split labour cleanly: $\sigma_0$ sets the overall ATM level, $\beta$ controls the backbone shape ($\beta=0$ normal, $\beta=1$ lognormal, $\beta=\tfrac{1}{2}$ typical for rates), $\alpha$ (vol-of-vol) generates the smile curvature, and $\rho$ controls the skew. The Hagan formula gives implied vol as an explicit function of $(K, F, T)$ and the four SABR parameters $(\sigma_0, \beta, \rho, \alpha)$ with no numerical solving required.

Interviewers test parameter intuition, the arbitrage-free region (small negative-density issues at extreme strikes), and the SABR-vs-Heston trade-offs.

**Full entry**: [ch37 §c — SABR](ch37_interview_vol_surface_models.md#interview-sabr)

**Phase**: P3 (High Priority) · **Difficulty**: Mid

---

### 28. Calibration Workflow

Calibration is the daily pipeline that makes a model actually fit market prices, before any pricing or risk runs against it — without it, every downstream Greek and P&L number is wrong.

The standard objective is a weighted sum of squared price errors,

$$\min_\theta \sum_i w_i \bigl(C^{\mathrm{mkt}}_i - C^{\mathrm{model}}_i(\theta)\bigr)^2,$$

with weights $w_i$ chosen to control which errors matter most (see step 3 below).

The full workflow has seven stages:

1. **Select instruments** — liquid options across strikes and maturities, ATM and 25-delta wings.
2. **Define the objective** — typically the weighted least-squares form above.
3. **Weight** by inverse-vega (so price errors translate to vol-point errors) or by inverse bid-ask spread.
4. **Optimise** using Levenberg-Marquardt or BFGS, with a global step (basin-hopping, differential evolution) when the objective is non-convex.
5. **Regularise** with a prior penalty proportional to squared distance from a stable prior parameter set, to prevent overfitting market noise.
6. **Check arbitrage** (butterfly, calendar) and **diagnose residuals** — no structure across strike or maturity.
7. **Archive** parameters and quote snapshots so the run is reproducible.

Interviewers ask the full workflow because calibration is where the model meets the desk — bugs here are P&L-explain bugs.

**Full entry**: [ch40 §a — Calibration Workflow](ch40_interview_calibration_production.md#interview-calibration)

**Phase**: P5 (High Priority) · **Difficulty**: Mid

---

### 29. Value at Risk (VaR)

VaR is the desk's everyday answer to "how much could we lose tomorrow under normal conditions?" — a single dollar number tied to a confidence level. Formally, VaR at confidence $\alpha$ over horizon $h$ is the maximum loss that won't be exceeded with probability $\alpha$:

$$\mathbb{P}(L \le \mathrm{VaR}_\alpha) = \alpha,$$

equivalently the $\alpha$-quantile of the loss distribution.

Three computation styles dominate: **parametric** (assume normal, use mean/covariance — fast, but wrong on options because of gamma/vega nonlinearity), **historical** (replay past returns, take the empirical quantile — assumption-light but limited by the lookback window), and **Monte Carlo full-revaluation** (simulate factors, reprice the book — flexible, expensive, model-dependent). Backtest by counting exceptions: at $\alpha = 0.95$, expect 5% breaches and use a binomial test.

The known weaknesses are why ES/CVaR is preferred under FRTB: VaR is **not subadditive** (so risky for portfolio limits), it ignores tail severity beyond the cutoff, and it is unstable at extreme quantiles.

**Full entry**: [ch42 §a — VaR](ch42_interview_risk_jumps_xva.md#interview-var)

**Phase**: P7 (Medium) · **Difficulty**: Mid

---

### 30. Expected Shortfall (ES / CVaR)

Expected Shortfall (also called CVaR) answers the question VaR refuses to: "given that we *are* in the bad tail, how bad is the loss on average?" Concretely it is the average loss conditional on the loss exceeding VaR:

$$\mathrm{ES}_\alpha = \mathbb{E}[L \mid L \gt \mathrm{VaR}_\alpha].$$

Where VaR only points at the cutoff, ES integrates the tail beyond it, so it sees the magnitude of catastrophic losses that VaR is blind to. Under standard definitions ES is a **coherent risk measure** — in particular subadditive, so $\mathrm{ES}(A+B) \le \mathrm{ES}(A) + \mathrm{ES}(B)$ — which makes it well-behaved for diversification and portfolio limits (VaR can violate this).

Operationally, ES at 97.5% became FRTB's preferred risk measure for market-risk capital, replacing 99% VaR for regulatory market-risk in many jurisdictions. Watch the sign convention (loss $L = -R$) when reading or implementing.

**Full entry**: [ch42 §a — Expected Shortfall](ch42_interview_risk_jumps_xva.md#interview-cvar)

**Phase**: P7 (Medium) · **Difficulty**: Mid

---

## Chapter map (ch34..ch43)

| Chapter | File | Topics | Purpose |
| --- | --- | ---: | --- |
| 34 | [ch34_interview_foundations_stoch_calc.md](ch34_interview_foundations_stoch_calc.md) | 17 | Foundations I — Stochastic calculus: Brownian motion, Itô, martingales, SDEs, senior-depth identities. |
| 35 | [ch35_interview_pricing_theory.md](ch35_interview_pricing_theory.md) | 21 | Foundations II — Risk-neutral pricing, FTAP, Girsanov, change of numeraire and senior-depth pricing theory. |
| 36 | [ch36_interview_black_scholes_greeks.md](ch36_interview_black_scholes_greeks.md) | 18 | Black–Scholes, core Greeks, Greeks identities, hedging mechanics, cross-Greeks (vanna/volga/charm). |
| 37 | [ch37_interview_vol_surface_models.md](ch37_interview_vol_surface_models.md) | 26 | Volatility surface and smile models: Heston, SABR, local vol, SVI/SSVI, sticky dynamics, surface engineering. |
| 38 | [ch38_interview_numerical_mc.md](ch38_interview_numerical_mc.md) | 13 | Numerical methods I — Monte Carlo, SDE discretization, variance reduction, MC Greeks (pathwise / LRM / AAD / FD). |
| 39 | [ch39_interview_numerical_pde_transform.md](ch39_interview_numerical_pde_transform.md) | 13 | Numerical methods II — PDE/FDM (CN, CFL, BCs, ADI, Rannacher, Richardson) and transform pricing (Carr–Madan, COS). |
| 40 | [ch40_interview_calibration_production.md](ch40_interview_calibration_production.md) | 17 | Calibration and production engineering: workflow, weighting, regularization, arbitrage checks, diagnostics, governance. |
| 41 | [ch41_interview_american_exotics.md](ch41_interview_american_exotics.md) | 12 | American and exotic options: early exercise, LSM, barriers, Asians, lookbacks, compounds, exchange, quanto, digitals. |
| 42 | [ch42_interview_risk_jumps_xva.md](ch42_interview_risk_jumps_xva.md) | 21 | Risk management, jumps and XVA: VaR/ES, decomposition, stress, Merton JD, CVA/DVA/FVA, Basel/FRTB, model risk. |
| 43 | [ch43_interview_rates_cross_asset_desk.md](ch43_interview_rates_cross_asset_desk.md) | 15 | Rates models, swaps/swaptions, vol-trading P&L, execution, market making, correlation/dispersion, autocallables, Sharpe. |

Topic counts above represent the topics in each chapter; the master index below covers all 179 topics (175 numbered + 4 bonus identities) with their family and destination link. Topics that share a destination entry are consolidated into a single row, so the row count is somewhat smaller than 179.

---

## Topic master index — 179 entries {#topic-master-index-179-entries}

Every numbered topic and every bonus identity, with the chapter and family it now lives in. Rows are grouped by **destination chapter** (ch34 → ch43) and, within each chapter, sorted by family sub-section letter (a, b, c, …) then by phase ascending. `P10` is "Senior depth — study last".

### ch34 — Foundations I: Stochastic Calculus

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Brownian Motion | P0 | a. BM & Itô core | [ch34 §a](ch34_interview_foundations_stoch_calc.md#interview-brownian-motion) |
| Itô's Lemma | P0 | a. BM & Itô core | [ch34 §a](ch34_interview_foundations_stoch_calc.md#interview-ito-lemma) |
| Quadratic Variation | P0 | a. BM & Itô core | [ch34 §a](ch34_interview_foundations_stoch_calc.md#interview-quadratic-variation) |
| Martingale (Definition & Examples) | P0 | b. Filtrations & martingales | [ch34 §b](ch34_interview_foundations_stoch_calc.md#interview-martingale) |
| Filtration and Adapted Processes | P0 | b. Filtrations & martingales | [ch34 §b](ch34_interview_foundations_stoch_calc.md#interview-filtration) |
| Stopping Times | P8 | b. Filtrations & martingales | [ch34 §b](ch34_interview_foundations_stoch_calc.md#interview-stopping-time) |
| SDE Solutions: Strong vs Weak | P1 | c. SDEs & weak/strong solutions | [ch34 §c](ch34_interview_foundations_stoch_calc.md#interview-sde) |
| Doob's Martingale Inequality | P8 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-doob-inequality) |
| Itô Isometry | P10 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-ito-isometry) |
| Stochastic Integration by Parts | P10 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-integration-by-parts) |
| Multi-Dimensional Itô's Lemma | P10 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-multi-ito) |
| Stratonovich vs Itô Integral | P10 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-stratonovich) |
| Stochastic Exponential | P10 | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-stochastic-exponential) |
| Tower Property of Conditional Expectation (bonus) | — | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-tower-property) |
| Jensen's Inequality for Conditional Expectations (bonus) | — | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-jensen) |
| Optional Stopping Theorem (bonus) | — | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-optional-stopping) |
| Local Martingales vs True Martingales (bonus) | — | d. Senior depth | [ch34 §d](ch34_interview_foundations_stoch_calc.md#interview-local-martingale) |

### ch35 — Foundations II: Pricing Theory

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Risk-Neutral Pricing | P0 | a. Risk-neutral pricing core | [ch35 §a](ch35_interview_pricing_theory.md#interview-risk-neutral) |
| Feynman-Kac Formula | P1 | a. Risk-neutral pricing core | [ch35 §a](ch35_interview_pricing_theory.md#interview-feynman-kac) |
| Replication / Self-Financing | P1 | a. Risk-neutral pricing core | [ch35 §a](ch35_interview_pricing_theory.md#interview-replication) |
| Girsanov Theorem | P1 | b. Girsanov & change of measure | [ch35 §b](ch35_interview_pricing_theory.md#interview-girsanov) |
| Radon-Nikodym Derivative | P10 | b. Girsanov & change of measure | [ch35 §b](ch35_interview_pricing_theory.md#interview-radon-nikodym) |
| Equivalent Measures | P10 | b. Girsanov & change of measure | [ch35 §b](ch35_interview_pricing_theory.md#interview-equivalent-measures) |
| Novikov Condition | P10 | b. Girsanov & change of measure | [ch35 §b](ch35_interview_pricing_theory.md#interview-novikov) |
| First Fundamental Theorem of Asset Pricing (FTAP) | P1 | c. FTAP / completeness / EMM | [ch35 §c](ch35_interview_pricing_theory.md#interview-ftap) |
| No-Arbitrage Hierarchy (NA / NUPBR / NFLVR) | P10 | c. FTAP / completeness / EMM | [ch35 §c](ch35_interview_pricing_theory.md#interview-no-arbitrage) |
| Completeness ⇔ Unique EMM | P10 | c. FTAP / completeness / EMM | [ch35 §c](ch35_interview_pricing_theory.md#interview-completeness) |
| Incomplete Markets and Price Bounds | P10 | c. FTAP / completeness / EMM | [ch35 §c](ch35_interview_pricing_theory.md#interview-bounds) |
| Change of Numeraire | P1 | d. Numeraire & T-forward | [ch35 §d](ch35_interview_pricing_theory.md#interview-numeraire) |
| T-Forward Measure | P9 | d. Numeraire & T-forward | [ch35 §d](ch35_interview_pricing_theory.md#interview-t-forward-measure) |
| Convexity Adjustments (Futures / Quanto / CMS) | P9 | d. Numeraire & T-forward | [ch35 §d](ch35_interview_pricing_theory.md#interview-convexity-adjustments) |
| Arrow-Debreu Securities | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-arrow-debreu) |
| Stochastic Discount Factor (SDF) | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-sdf) |
| Risk-Neutral Probabilities (Discrete-Time) | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-risk-neutral-probs) |
| Market Price of Risk | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-market-price-of-risk) |
| Binomial Model | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-trees) |
| Cox-Ross-Rubinstein (CRR) Tree | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-crr) |
| Arbitrage Detection (Discrete + Surface) | P10 | e. Senior depth | [ch35 §e](ch35_interview_pricing_theory.md#interview-arbitrage-detection) |

### ch36 — Black-Scholes & Greeks

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Black-Scholes PDE Derivation | P0 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-bs-pde) |
| N(d₁) vs N(d₂) | P0 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-d1-d2) |
| Put-Call Parity | P0 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-put-call-parity) |
| Black-Scholes Assumptions | P0 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-bs-assumptions) |
| Implied Volatility Solver | P3 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-implied-vol-solver) |
| Dividends in Black-Scholes | P8 | a. BS pricing & assumptions | [ch36 §a](ch36_interview_black_scholes_greeks.md#interview-dividends-bs) |
| Delta, Gamma, Vega | P0 | b. Core Greeks (Δ, Γ, ν) | [ch36 §b](ch36_interview_black_scholes_greeks.md#interview-greeks) |
| Greeks Formulas Summary | P2 | b. Core Greeks (Δ, Γ, ν) | [ch36 §b](ch36_interview_black_scholes_greeks.md#interview-greeks-formulas) |
| Rho | P2 | b. Core Greeks (Δ, Γ, ν) | [ch36 §b](ch36_interview_black_scholes_greeks.md#interview-rho) |
| Greeks Relationships and BS Identity | P2 | c. Greeks identities | [ch36 §c](ch36_interview_black_scholes_greeks.md#interview-greeks-identity) |
| Theta-Gamma Relationship | P2 | c. Greeks identities | [ch36 §c](ch36_interview_black_scholes_greeks.md#interview-theta-gamma) |
| Delta Hedging Mechanics | P0 | d. Hedging mechanics | [ch36 §d](ch36_interview_black_scholes_greeks.md#interview-delta-hedging) |
| Gamma Scalping Mechanics | P2 | d. Hedging mechanics | [ch36 §d](ch36_interview_black_scholes_greeks.md#interview-gamma-scalping) |
| Pin Risk at Expiration | P2 | d. Hedging mechanics | [ch36 §d](ch36_interview_black_scholes_greeks.md#interview-pin-risk) |
| Numerical Greeks Computation | P2 | d. Hedging mechanics | [ch36 §d](ch36_interview_black_scholes_greeks.md#interview-greeks-computation) |
| Vanna | P6 | e. Cross-Greeks | [ch36 §e](ch36_interview_black_scholes_greeks.md#interview-vanna) |
| Volga / Vomma | P6 | e. Cross-Greeks | [ch36 §e](ch36_interview_black_scholes_greeks.md#interview-volga) |
| Charm (Delta Decay) | P6 | e. Cross-Greeks | [ch36 §e](ch36_interview_black_scholes_greeks.md#interview-charm) |

### ch37 — Volatility Surface & Models

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Implied Volatility and the Smile | P3 | a. Smile basics | [ch37 §a](ch37_interview_vol_surface_models.md#interview-implied-vol) |
| Butterfly Arbitrage Detection | P3 | a. Smile basics | [ch37 §a](ch37_interview_vol_surface_models.md#interview-butterfly-arbitrage) |
| Volatility Smile Economics | P3 | a. Smile basics | [ch37 §a](ch37_interview_vol_surface_models.md#interview-smile-economics) |
| Heston Model | P3 | b. Heston | [ch37 §b](ch37_interview_vol_surface_models.md#interview-heston) |
| Heston Characteristic Function | P3 | b. Heston | [ch37 §b](ch37_interview_vol_surface_models.md#interview-heston-cf) |
| Feller Condition | P3 | b. Heston | [ch37 §b](ch37_interview_vol_surface_models.md#interview-feller) |
| QE Scheme | P3 | b. Heston | [ch37 §b](ch37_interview_vol_surface_models.md#interview-qe-scheme) |
| SABR Model | P3 | c. SABR | [ch37 §c](ch37_interview_vol_surface_models.md#interview-sabr) |
| Local Volatility (Dupire) | P3 | d. Local vol (Dupire) | [ch37 §d](ch37_interview_vol_surface_models.md#interview-local-vol) |
| Local vs Stochastic Vol | P3 | d. Local vol (Dupire) | [ch37 §d](ch37_interview_vol_surface_models.md#interview-local-vs-stoch-vol) |
| SVI Parameterization | P3 | e. SVI / SSVI | [ch37 §e](ch37_interview_vol_surface_models.md#interview-svi) |
| SSVI (Surface SVI) | P10 | e. SVI / SSVI | [ch37 §e](ch37_interview_vol_surface_models.md#interview-ssvi) |
| Sticky Dynamics (Strike vs Delta) | P3 | f. Sticky dynamics | [ch37 §f](ch37_interview_vol_surface_models.md#interview-sticky-dynamics) |
| Sticky-Strike Dynamics | P3 | f. Sticky dynamics | [ch37 §f](ch37_interview_vol_surface_models.md#interview-sticky-strike) |
| Sticky-Delta Dynamics | P3 | f. Sticky dynamics | [ch37 §f](ch37_interview_vol_surface_models.md#interview-sticky-delta) |
| Skew Stickiness | P10 | f. Sticky dynamics | [ch37 §f](ch37_interview_vol_surface_models.md#interview-skew-stickiness) |
| Leverage Effect | P3 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-leverage-effect) |
| Vol-of-Vol | P3 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-vol-of-vol) |
| Smile P&L Attribution | P5 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-smile-pnl-attrib) |
| Surface Interpolation (Variance, Not Vol) | P5 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-surface-interp) |
| Surface Extrapolation (Wings) | P5 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-surface-extrap) |
| Lee Bounds / Moment Formula | P10 | g. Surface engineering | [ch37 §g](ch37_interview_vol_surface_models.md#interview-lee-bounds) |
| Rough Volatility | P10 | g. Surface engineering (P10) | [ch37 §g](ch37_interview_vol_surface_models.md#interview-rough-vol) |
| Correlation Smile | P10 | g. Surface engineering (P10) | [ch37 §g](ch37_interview_vol_surface_models.md#interview-correlation-smile) |
| Forward Volatility | P10 | g. Surface engineering (P10) | [ch37 §g](ch37_interview_vol_surface_models.md#interview-forward-vol) |

### ch38 — Numerics I: Monte Carlo

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Monte Carlo Option Pricing | P4 | a. Monte Carlo | [ch38 §a](ch38_interview_numerical_mc.md#interview-monte-carlo) |
| MC vs PDE: When to Use Which | P4 | a. Monte Carlo | [ch38 §a](ch38_interview_numerical_mc.md#interview-mc-vs-pde) |
| Euler-Maruyama Scheme | P4 | b. Discretization | [ch38 §b](ch38_interview_numerical_mc.md#interview-euler-maruyama) |
| Milstein vs Euler-Maruyama | P4 | b. Discretization | [ch38 §b](ch38_interview_numerical_mc.md#interview-milstein) |
| Variance Reduction (Antithetic + Control Variates) | P4 | c. Variance reduction | [ch38 §c](ch38_interview_numerical_mc.md#interview-variance-reduction) |
| Quasi-Monte Carlo (Sobol/Halton) | P4 | c. Variance reduction | [ch38 §c](ch38_interview_numerical_mc.md#interview-qmc) |
| Importance Sampling | P4 | c. Variance reduction | [ch38 §c](ch38_interview_numerical_mc.md#interview-importance-sampling) |
| Variance Reduction Stacking | P4 | c. Variance reduction | [ch38 §c](ch38_interview_numerical_mc.md#interview-variance-reduction-stacking) |
| Multilevel Monte Carlo (MLMC) | P10 | c. Variance reduction (P10) | [ch38 §c](ch38_interview_numerical_mc.md#interview-mlmc) |
| Pathwise Derivatives for Greeks | P4 | d. MC Greeks | [ch38 §d](ch38_interview_numerical_mc.md#interview-pathwise-derivatives) |
| Likelihood Ratio Method | P4 | d. MC Greeks | [ch38 §d](ch38_interview_numerical_mc.md#interview-likelihood-ratio) |
| Adjoint Algorithmic Differentiation (AAD) | P4 | d. MC Greeks (P4 senior) | [ch38 §d](ch38_interview_numerical_mc.md#interview-aad) |
| Greeks via Finite Differences | P4 | d. MC Greeks | [ch38 §d](ch38_interview_numerical_mc.md#interview-greeks-fd) |

### ch39 — Numerics II: PDE & Transform

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Finite Difference Methods (Explicit / Implicit / CN) | P4 | a. FDM core | [ch39 §a](ch39_interview_numerical_pde_transform.md#interview-finite-difference) |
| Crank-Nicolson as Gold Standard | P4 | a. FDM core | [ch39 §a](ch39_interview_numerical_pde_transform.md#interview-crank-nicolson) |
| CFL Condition and Stability | P4 | a. FDM core | [ch39 §a](ch39_interview_numerical_pde_transform.md#interview-cfl) |
| Boundary Conditions for FDM | P4 | a. FDM core | [ch39 §a](ch39_interview_numerical_pde_transform.md#interview-boundary-conditions) |
| PDE Grid Design | P4 | b. Grid & stabilization | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-fd-grid) |
| Upwind Schemes | P4 | b. Grid & stabilization | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-upwind) |
| Rannacher Smoothing | P4 | b. Grid & stabilization | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-rannacher) |
| Barriers: Boundary Handling | P8 | b. Grid & stabilization | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-barrier-numerics) |
| Richardson Extrapolation | P10 | b. Grid & stabilization (P10) | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-richardson) |
| ADI Schemes for 2D PDEs | P10 | b. Grid & stabilization (P10) | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-adi) |
| Convergence Tests | P10 | b. Grid & stabilization | [ch39 §b](ch39_interview_numerical_pde_transform.md#interview-convergence-tests) |
| FFT Pricing (Carr-Madan) | P4 | c. Transform pricing | [ch39 §c](ch39_interview_numerical_pde_transform.md#interview-fft) |
| COS Method (Fourier-Cosine) | P4 | c. Transform pricing | [ch39 §c](ch39_interview_numerical_pde_transform.md#interview-cos) |

### ch40 — Calibration & Production

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Calibration Workflow | P5 | a. Calibration workflow | [ch40 §a](ch40_interview_calibration_production.md#interview-calibration) |
| Calibration Objective Functions | P5 | b. Objective & weighting | [ch40 §b](ch40_interview_calibration_production.md#interview-calib-objective) |
| Vega Weighting | P5 | b. Objective & weighting | [ch40 §b](ch40_interview_calibration_production.md#interview-vega-weighting) |
| Bid-Ask Handling | P5 | b. Objective & weighting | [ch40 §b](ch40_interview_calibration_production.md#interview-bid-ask-handling) |
| Regularization (Tikhonov / Priors) | P5 | c. Regularization & continuity | [ch40 §c](ch40_interview_calibration_production.md#interview-regularization) |
| Parameter Bounds & Soft Constraints | P5 | c. Regularization & continuity | [ch40 §c](ch40_interview_calibration_production.md#interview-parameter-bounds) |
| Multi-Day Stability Monitoring | P5 | c. Regularization & continuity | [ch40 §c](ch40_interview_calibration_production.md#interview-calibration-stability) |
| Warm-Starting | P5 | c. Regularization & continuity | [ch40 §c](ch40_interview_calibration_production.md#interview-warm-starting) |
| Global vs Local Optimization | P5 | d. Optimization workflow | [ch40 §d](ch40_interview_calibration_production.md#interview-global-vs-local-opt) |
| Butterfly Arbitrage Checks (Convexity) | P5 | e. Arbitrage checks | [ch40 §e](ch40_interview_calibration_production.md#interview-butterfly-checks) |
| Calendar Arbitrage Checks | P5 | e. Arbitrage checks | [ch40 §e](ch40_interview_calibration_production.md#interview-calendar-arbitrage) |
| Diagnostic Plots & Residual Structure | P5 | f. Diagnostics & QA | [ch40 §f](ch40_interview_calibration_production.md#interview-model-diagnostics) |
| Surface QA Checklist | P5 | f. Diagnostics & QA | [ch40 §f](ch40_interview_calibration_production.md#interview-surface-qa) |
| Intraday Recalibration | P5 | g. Operational | [ch40 §g](ch40_interview_calibration_production.md#interview-intraday-recal) |
| Pin Risk into Expiry (Calibration) | P5 | g. Operational | [ch40 §g](ch40_interview_calibration_production.md#interview-pin-risk-calibration) |
| Model Risk Limits / Governance | P5 | g. Operational | [ch40 §g](ch40_interview_calibration_production.md#interview-model-risk-limits) |

### ch41 — American & Exotic Options

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| American Options & Early Exercise Boundary | P8 | a. American | [ch41 §a](ch41_interview_american_exotics.md#interview-american-exercise) |
| Longstaff-Schwartz (LSM) | P8 | a. American | [ch41 §a](ch41_interview_american_exotics.md#interview-lsm) |
| American Put-Call Parity Breakdown | P8 | a. American | [ch41 §a](ch41_interview_american_exotics.md#interview-american-parity) |
| Barrier Options | P8 | b. Path-dependent | [ch41 §b](ch41_interview_american_exotics.md#interview-barrier-options) |
| Asian Options | P8 | b. Path-dependent | [ch41 §b](ch41_interview_american_exotics.md#interview-asian) |
| Lookback Options | P8 | b. Path-dependent | [ch41 §b](ch41_interview_american_exotics.md#interview-lookback) |
| Forward Start Options | P8 | b. Path-dependent | [ch41 §b](ch41_interview_american_exotics.md#interview-forward-start) |
| Compound Options | P8 | c. Multi-asset | [ch41 §c](ch41_interview_american_exotics.md#interview-compound) |
| Exchange Options | P8 | c. Multi-asset | [ch41 §c](ch41_interview_american_exotics.md#interview-exchange) |
| Quanto Options | P8 | c. Multi-asset | [ch41 §c](ch41_interview_american_exotics.md#interview-quanto) |
| Digital / Binary Options | P8 | d. Discrete features | [ch41 §d](ch41_interview_american_exotics.md#interview-digital) |

### ch42 — Risk, Jumps & XVA

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Value at Risk (VaR) | P7 | a. VaR / ES core | [ch42 §a](ch42_interview_risk_jumps_xva.md#interview-var) |
| Expected Shortfall (CVaR) | P7 | a. VaR / ES core | [ch42 §a](ch42_interview_risk_jumps_xva.md#interview-cvar) |
| Component VaR (Euler) | P7 | b. VaR decomposition | [ch42 §b](ch42_interview_risk_jumps_xva.md#interview-component-var) |
| Marginal VaR | P7 | b. VaR decomposition | [ch42 §b](ch42_interview_risk_jumps_xva.md#interview-marginal-var) |
| Historical vs Parametric VaR | P7 | b. VaR decomposition | [ch42 §b](ch42_interview_risk_jumps_xva.md#interview-var-methods) |
| P&L Attribution ("Explain") | P7 | b. VaR decomposition | [ch42 §b](ch42_interview_risk_jumps_xva.md#interview-pl-explain) |
| Stress Testing | P7 | c. Stress | [ch42 §c](ch42_interview_risk_jumps_xva.md#interview-stress-testing) |
| Reverse Stress Testing | P7 | c. Stress | [ch42 §c](ch42_interview_risk_jumps_xva.md#interview-reverse-stress) |
| VaR with Jumps and Tail Risk | P7 | d. Jumps | [ch42 §d](ch42_interview_risk_jumps_xva.md#interview-var-jumps) |
| Compensated Poisson Process | P9 | d. Jumps | [ch42 §d](ch42_interview_risk_jumps_xva.md#interview-compensated-poisson) |
| Merton Jump-Diffusion Model | P9 | d. Jumps | [ch42 §d](ch42_interview_risk_jumps_xva.md#interview-merton-jd) |
| XVA Overview | P7 | e. XVA | [ch42 §e](ch42_interview_risk_jumps_xva.md#interview-xva) |
| CVA | P9 | e. XVA | [ch42 §e](ch42_interview_risk_jumps_xva.md#interview-cva-detail) |
| DVA | P9 | e. XVA | [ch42 §e](ch42_interview_risk_jumps_xva.md#interview-dva-detail) |
| FVA | P9 | e. XVA | [ch42 §e](ch42_interview_risk_jumps_xva.md#interview-fva-detail) |
| Wrong-Way Risk | P9 | e. XVA | [ch42 §e](ch42_interview_risk_jumps_xva.md#interview-wrong-way) |
| Basel / Market Risk Capital | P7 | f. Regulation & capital | [ch42 §f](ch42_interview_risk_jumps_xva.md#interview-basel) |
| FRTB | P7 | f. Regulation & capital | [ch42 §f](ch42_interview_risk_jumps_xva.md#interview-frtb) |
| Model Validation | P10 | f. Regulation & capital | [ch42 §f](ch42_interview_risk_jumps_xva.md#interview-model-validation) |
| Model Risk Capital | P10 | f. Regulation & capital | [ch42 §f](ch42_interview_risk_jumps_xva.md#interview-model-risk-capital) |
| SIMM (Standard Initial Margin Model) | P10 | f. Regulation & capital | [ch42 §f](ch42_interview_risk_jumps_xva.md#interview-simm) |

### ch43 — Rates, Cross-Asset & Desk Topics

| Title | Phase | Family | Lives in → |
| --- | --- | --- | --- |
| Hull-White Model | P9 | a. Rates models | [ch43 §a](ch43_interview_rates_cross_asset_desk.md#interview-hull-white) |
| CIR Model | P9 | a. Rates models | [ch43 §a](ch43_interview_rates_cross_asset_desk.md#interview-cir) |
| Vasicek Model | P9 | a. Rates models | [ch43 §a](ch43_interview_rates_cross_asset_desk.md#interview-vasicek) |
| Interest Rate Swap Pricing | P9 | b. Rates products | [ch43 §b](ch43_interview_rates_cross_asset_desk.md#interview-irs-pricing) |
| Swaption Pricing | P9 | b. Rates products | [ch43 §b](ch43_interview_rates_cross_asset_desk.md#interview-swaption) |
| Forward vs Futures (Convexity) | P10 | b. Rates products | [ch43 §b](ch43_interview_rates_cross_asset_desk.md#interview-forward-vs-future) |
| Variance Swaps | P6 | c. Vol trading P&L | [ch43 §c](ch43_interview_rates_cross_asset_desk.md#interview-variance-swap) |
| P&L Explain / Attribution (vol-trading) | P6 | c. Vol trading P&L | [ch43 §c](ch43_interview_rates_cross_asset_desk.md#interview-pnl-explain) |
| Optimal Hedging Frequency | P6 | d. Execution | [ch43 §d](ch43_interview_rates_cross_asset_desk.md#interview-optimal-hedging) |
| Transaction Costs and Optimal Hedging | P6 | d. Execution | [ch43 §d](ch43_interview_rates_cross_asset_desk.md#interview-transaction-costs) |
| Market Making and Inventory Management | P9 | d. Execution | [ch43 §d](ch43_interview_rates_cross_asset_desk.md#interview-market-making) |
| Correlation Trading and Dispersion | P9 | e. Desk topics | [ch43 §e](ch43_interview_rates_cross_asset_desk.md#interview-correlation-trading) |
| Overnight Risk | P10 | e. Desk topics | [ch43 §e](ch43_interview_rates_cross_asset_desk.md#interview-overnight-risk) |
| Autocallable Structures | P10 | e. Desk topics | [ch43 §e](ch43_interview_rates_cross_asset_desk.md#interview-autocallables) |
| Sharpe Ratio and Risk-Adjusted Returns | P10 | f. Performance | [ch43 §f](ch43_interview_rates_cross_asset_desk.md#interview-sharpe) |

All 175 numbered topics and 4 bonus identities are listed above; topics that share a destination entry are consolidated into a single row.

---

## Quick Reference: Formula Sheet

**Black-Scholes**:
- $C = S N(d_1) - K e^{-rT} N(d_2)$
- $d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$, $d_2 = d_1 - \sigma\sqrt{T}$
- $\Delta_C = N(d_1)$, $\Gamma = \frac{N'(d_1)}{S\sigma\sqrt{T}}$, $\nu = S\sqrt{T} N'(d_1)$

**Itô's Lemma**:
- $df(X_t,t) = [f_t + \mu f_x + \frac{1}{2}\sigma^2 f_{xx}]dt + \sigma f_x dW_t$

**Girsanov**:
- $\widetilde{W}_t = W_t + \int_0^t \theta_s ds$ is $\mathbb{Q}$-Brownian motion
- $Z_T = \exp(-\int \theta dW - \frac{1}{2}\int \theta^2 ds)$

**Heston**:
- $dS = rS dt + \sqrt{v} S dW^S$, $dv = \kappa(\theta - v) dt + \sigma_v \sqrt{v} dW^v$
- Feller: $2\kappa\theta \geq \sigma_v^2$

**Risk-Neutral Pricing**:
- $V_0 = e^{-rT} \mathbb{E}^\mathbb{Q}[\Phi(S_T)]$

**Monte Carlo**:
- Error: $\frac{\sigma_\Phi}{\sqrt{N}}$

**VaR/CVaR**:
- $\mathbb{P}(L \le \mathrm{VaR}\_\alpha) = \alpha$
- $\mathrm{CVaR}\_\alpha = \mathbb{E}[L \mid L \gt \mathrm{VaR}\_\alpha]$

---

## References

- Steven E. Shreve, *Stochastic Calculus for Finance II: Continuous-Time Models* — Itô calculus, martingales, Girsanov, Black–Scholes.
- Tomas Björk, *Arbitrage Theory in Continuous Time* — no-arbitrage pricing, FTAP, change of measure/numeraire, short-rate models.
- John C. Hull, *Options, Futures, and Other Derivatives* — Black–Scholes intuition, Greeks, hedging relationships (practitioner framing).
- Paul Glasserman, *Monte Carlo Methods in Financial Engineering* — Monte Carlo pricing, variance reduction, Greeks estimation.
- Jim Gatheral, *The Volatility Surface* — implied vol surfaces and model links (smile/skew, Heston/SABR context).

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 32](ch32_advanced_numerical_infrastructure.md) | [Ch 34 →](ch34_interview_foundations_stoch_calc.md)
