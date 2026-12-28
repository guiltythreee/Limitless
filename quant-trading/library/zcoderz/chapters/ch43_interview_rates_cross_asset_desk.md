# Chapter 43: Rates, Credit, Cross-Asset & Trading Desk

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 42](ch42_interview_risk_jumps_xva.md) | [Ch 33 Index →](ch33_interview_index.md)

---

## Overview

Asset-class breadth and trading-desk color: short-rate models (Vasicek, CIR, Hull-White), rates products (IRS, swaption, forward vs futures convexity), vol-trading P&L (variance swaps, P&L attribution), execution mechanics (optimal hedging frequency, transaction costs, market making), and desk-level topics (correlation/dispersion, autocallables, overnight risk, Sharpe).

Each entry carries a metadata block (Family / Phase / Difficulty / Deep dive). Phase labels follow the project convention: `P10` is read as **"Senior depth — study last"**.

**Scope notes (read once)**:

- Difficulty labels and "how often asked" language are heuristics, not measured statistics.
- Numeric P&L / cost / spread examples are illustrative, not desk KPIs.
- Regulatory / market-convention notes are jurisdiction- and regime-dependent; verify the current rule text or contract terms.

---

## Table of Contents

- [§43.a Rates Models](#section-43-a-rates-models)
- [§43.b Rates Products](#section-43-b-rates-products)
- [§43.c Vol Trading P&L](#section-43-c-vol-trading-pnl)
- [§43.d Execution](#section-43-d-execution)
- [§43.e Desk Topics](#section-43-e-desk-topics)
- [§43.f Performance](#section-43-f-performance)

---

## §43.a Rates Models {#section-43-a-rates-models}

<a id="interview-affine"></a>
### 43.1 Explain Hull-White Model {#interview-hull-white}

| Field | Value |
| --- | --- |
| Family | Rates Models — Hull-White |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.1: Hull-White](ch29_cross_asset_survey.md#hull-white-model-extended-vasicek) |

#### The Core Question

Why do we need yet another short-rate model when Vasicek and CIR already exist?

Both Vasicek and CIR carry only **three parameters** $(\kappa, \theta, \sigma)$, while a real yield curve has dozens of liquid points. So you cannot fit both the curve *and* the swaption volatility surface simultaneously — the model is over-constrained the moment you try.

**Hull-White** is the minimal upgrade that fixes this. Keep the affine (linear-in-rate) structure of Vasicek so all closed-form bond pricing survives, but replace the constant long-run level with a **function** $\theta(t)$ tuned to the market curve. That single move buys an infinite-dimensional knob — enough freedom to lock the curve **exactly** while leaving $a$ and $\sigma$ free to be calibrated against vol.

#### The SDE

$$
dr_t = [\theta(t) - a r_t] dt + \sigma dW_t
$$

Reading it left to right:

- **$\theta(t)$** — time-dependent drift target. Calibrated to today's forward curve. The only function-valued parameter; everything else is constant.

- **$a$** — mean-reversion speed. The **half-life** of a rate shock is $\ln 2 / a$ years, which is the most useful way to think about $a$ in practice: $a = 0.05$ gives a $\sim 14$-year half-life (slow), $a = 0.5$ gives a $\sim 1.4$-year half-life (fast). Calibrated values are regime-dependent; don't memorize a single "typical" number.

- **$\sigma$** — short-rate volatility, constant in the original specification; extensions allow piecewise time-dependent $\sigma(t)$. Sets the size of one-step noise. Calibrated to swaption volatilities; absolute scale is regime-dependent.

- **$dW_t$** — single Brownian motion. This is a **one-factor** model, so all yields are driven by the same shock and move together.

> **Reduces to Vasicek** when $\theta(t)$ is held constant. Hull-White is a strictly larger family.

#### Why It Works (Intuition)

Conditional on the rate $r_s$ at time $s$, the future short rate $r_t$ is **Gaussian**:

$$
r_t \mid \mathcal F_s \sim \mathcal N(m(s,t), v(s,t))
$$

with conditional mean

$$
m(s,t) = r_s e^{-a(t-s)} + \int_s^t \theta(u) e^{-a(t-u)} du
$$

and conditional variance

$$
v(s,t) = \frac{\sigma^2}{2a}(1 - e^{-2a(t-s)})
$$

Two takeaways from those formulas:

1. **The current rate's influence decays exponentially.** Past doesn't matter beyond a few half-lives — this is the Markov, mean-reverting nature of the process.

2. **The long-run variance is bounded** by $\sigma^2 / (2a)$. Higher mean reversion $a$ compresses the distribution; lower $a$ lets it spread.

Because the rate is Gaussian and the drift integrates linearly, **bond prices come out affine** in the short rate:

$$
P(t,T) = A(t,T) e^{-B(t,T) r_t}, \qquad B(t,T) = \frac{1 - e^{-a(T-t)}}{a}
$$

The function $A(t,T)$ does the curve-fitting work — it absorbs $\theta(t)$ so that $P(0,T) = P^M(0,T)$ for *every* $T$, **by construction**.

#### Calibrating the Drift Function to the Curve

This is the step every interviewer wants to hear about. The closed-form recipe is

$$
\theta(t) = \frac{\partial f^M(0,t)}{\partial t} + a f^M(0,t) + \frac{\sigma^2}{2a}(1 - e^{-2at})
$$

where $f^M(0,t)$ is the **market-implied instantaneous forward rate** at maturity $t$.

Term-by-term reading:

- $\partial_t f^M$ — tracks the **slope** of the forward curve. If forwards are rising, $\theta$ rises with them.

- $a f^M$ — drags toward the forward level. Without this term, the model would drift off the curve.

- $\frac{\sigma^2}{2a}(1 - e^{-2at})$ — a **convexity correction** for Jensen's inequality between rates and discount factors. Random rates discount more than expected rates because $e^{-x}$ is convex, so the model needs a slight upward push in $\theta$ to stay consistent with the market's bond prices.

In production, you don't tune $\theta(t)$ by hand. You optimize $a$ and $\sigma$ to match swaption **prices**; once those are fixed, $\theta(t)$ is **implicit** — pinned by the curve via the formula above.

#### Hull-White vs Cousins (Side-by-Side)

| Feature | Vasicek | CIR | Hull-White (1F) |
|---|---|---|---|
| Diffusion term | $\sigma$ | $\sigma\sqrt{r}$ | $\sigma$ |
| Drift target | constant $\theta$ | constant $\theta$ | **$\theta(t)$ calibrated** |
| Rates can go negative? | Yes | No (if Feller) | Yes |
| Fits initial curve exactly? | No | No | **Yes** |
| Affine bond prices? | Yes | Yes | Yes |
| Swaption smile? | Flat | Flat | Flat |

For richer dynamics — yield-curve twist (long rates moving against short rates), or swaption smile — go to **two-factor Hull-White (G2++)** or LMM. HW1F is the workhorse for *level* and *term-structure*, not *skew*.

#### Where It Lives in Production

- **Bermudan swaptions, callable bonds.** Multi-period rate model with consistent forward dynamics. HW1F on a trinomial tree (or PDE) is the desk standard.

- **CVA / XVA exposure profiles.** Stochastic future rates feed counterparty exposure. HW1F gives closed-form expectations for swap MtMs at future dates.

- **Mortgage prepayment models.** Refinancing depends on future rates; HW1F supplies a tractable rate-path generator.

- **What it's NOT used for**: swaption smile fitting, products with strong skew dependence (use SABR per swaption, or LMM with stochastic vol).

#### Limitations You Must Acknowledge

1. **Gaussian rate implies negative rates are possible.** Pre-2008 USD: viewed as a flaw. Post-2014 EUR/JPY: matches reality. Mitigation: **shifted Hull-White** — model $r_t + \alpha$ instead of $r_t$ for a positive shift $\alpha$, which restores positivity while keeping tractability.

2. **One factor implies all yields are perfectly correlated.** Cannot capture twist (front end up, long end down). Two-factor HW (G2++) adds a second mean-reverting factor that produces non-trivial yield-curve PCAs.

3. **Constant $\sigma$ implies a flat term structure of swaption vol.** Real markets have a vol term structure. Switch to **piecewise-constant $\sigma(t)$** (closed-forms still survive). For skew, you need stochastic vol or LMM-SV.

#### Memory Hooks

> Hull-White = Vasicek with a time-tunable drift: $\theta(t)$ fits the curve; $a, \sigma$ stay constant.

> Affine bond prices, semi-analytic swaptions, closed-form moments — but Gaussian and one-factor.

> The desk model for rate-only callable products. Not for swaption smile.

**Difficulty**: Mid (foundational rates model; appears in most rates-quant interviews).

**Follow-up questions**:

- **Q**: How do you calibrate $\theta(t)$ in practice?  
  **A**: Two-step procedure. First, fix $a$ and $\sigma$ by minimizing MSE against ATM swaption prices (Levenberg-Marquardt or Nelder-Mead). Second, $\theta(t)$ is automatically pinned by the formula above once you have fixed $a, \sigma$ and the market forward curve $f^M(0, \cdot)$ — no separate optimization for $\theta$. Production tip: use **piecewise-constant $\sigma(t)$** (3-5 segments) to fit the swaption term structure better; closed-forms still survive.

- **Q**: One-factor vs two-factor Hull-White — when does it matter?  
  **A**: One-factor is fine for products that depend on the *level* of rates (callable bonds, vanilla Bermudans). Two-factor (G2++) is needed when you have *yield-curve-shape* sensitivity — spread options, CMS spreads, products that pay on a 30Y vs 2Y spread. With one factor, those payoffs lose their shape risk because all yields are perfectly correlated.

- **Q**: Hull-White vs CIR — when do you prefer which?  
  **A**: HW: fits the curve exactly, easy calibration, Gaussian (allows negative rates). CIR: rates positive (if the Feller condition $2\kappa\theta \ge \sigma^2$ holds), but no clean way to fit the initial curve since $\theta$ is constant. In modern desks, HW (or shifted HW) wins for production rates work; CIR survives mainly as a pedagogical model and as the building block for the Heston variance process.

- **Q**: How do you price a Bermudan swaption with HW?  
  **A**: Trinomial tree (Hull and White, 1990) or a PDE solver. At each node, compare immediate-exercise value (intrinsic) with continuation value (discounted expected next-step value). LSM (regression-based Monte Carlo) is the alternative when path-dependence makes trees infeasible.

**Related**: [Vasicek](#interview-vasicek), [CIR](#interview-cir), [Swaption](#interview-swaption), [Affine models](#interview-affine)

---

### 43.2 Explain CIR Model {#interview-cir}

| Field | Value |
| --- | --- |
| Family | Rates Models — CIR |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.1: CIR Model](ch29_cross_asset_survey.md#cir-model-square-root-process), [Ch 21, §21.1: Heston Model](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions) |

#### The Core Question

Vasicek lets the short rate go negative — for many applications (pre-2008 USD rates, theoretical work, the Heston variance process) that's a deal-breaker.

**CIR** (Cox-Ingersoll-Ross, 1985) is the natural workaround. Replace Vasicek's *constant* diffusion with one that **shrinks as the rate approaches zero**, blocking the path to negative values. The square-root diffusion is the entire trick — and it carries CIR all the way from interest-rate modeling into the heart of equity stochastic-volatility models.

#### The SDE

$$
dr_t = \kappa(\theta - r_t) dt + \sigma\sqrt{r_t} dW_t
$$

Reading it left to right:

- **$\kappa(\theta - r_t)$** — same mean-reversion drift as Vasicek. Pulls $r_t$ toward the long-run level $\theta$ at speed $\kappa$.

- **$\sigma\sqrt{r_t}$** — the key change. Diffusion now scales with $\sqrt{r_t}$, so as $r_t \to 0$ the noise term vanishes. Only the upward drift $\kappa\theta$ remains, and it pushes the rate back into positive territory.

- **$dW_t$** — single Brownian motion. One-factor model.

The square-root scaling is what flips the model from Gaussian (Vasicek) to **non-Gaussian, strictly non-negative**.

#### Why the Square-Root Diffusion Works (Intuition)

Picture a rate near zero. With Vasicek's constant $\sigma$, a single big random shock could push $r_t$ negative — nothing in the math prevents it.

With CIR's $\sigma\sqrt{r_t}$:

- As $r_t \to 0^+$, the random component $\sigma\sqrt{r_t} dW_t$ shrinks to zero.

- The drift $\kappa(\theta - r_t) \to \kappa\theta$, which is **strictly positive** (since $\theta \gt 0$, $\kappa \gt 0$).

- So at the boundary the rate has zero noise and a positive deterministic push — the upward drift wins.

The model is *self-stabilizing* at zero. This is the same mechanism that keeps the Heston variance process non-negative.

#### The Feller Condition

The square-root scaling protects against **negative** rates, but not necessarily against **hitting** zero. Whether $r_t$ can touch zero depends on a parameter race between the drift (which pushes up) and the diffusion (which fluctuates).

The **Feller condition** is

$$
2\kappa\theta \ge \sigma^2
$$

Read as a tug-of-war: the left side $2\kappa\theta$ measures the strength of the upward drift; the right side $\sigma^2$ measures the variance of fluctuations. When the drift dominates, zero is unreachable.

- **If satisfied**: $r_t \gt 0$ almost surely, for all $t$.

- **If violated**: zero becomes an attainable boundary, but it is **strongly reflecting** (not absorbing). At the touch, the diffusion vanishes and the strictly positive drift $\kappa\theta dt$ pushes the rate immediately back into the interior — the rate visits zero only on a set of times of Lebesgue measure zero, so it never "sits" at zero in continuous time.

In practice, calibrated parameters often violate Feller — especially in low-rate or high-vol regimes. Production fix: truncate $\sqrt{r_t} \to \sqrt{\max(r_t, 0)}$ in simulations, or switch to a shifted/extended model.

#### Bond Prices: Closed-Form Affine

CIR is **affine** (drift and squared diffusion both linear in $r$), so bond prices have the same exponential-affine form as Vasicek:

$$
P(t,T) = A(t,T) e^{-B(t,T) r_t}
$$

The functions $A$ and $B$ solve a pair of **Riccati ODEs**, with a closed form specific to CIR:

$$
B(t,T) = \frac{2(e^{\gamma(T-t)} - 1)}{(\gamma + \kappa)(e^{\gamma(T-t)} - 1) + 2\gamma}, \quad \gamma = \sqrt{\kappa^2 + 2\sigma^2}
$$

$A(t,T)$ has a similar closed form (longer, involving the same $\gamma$). Bond yields under CIR are **non-central chi-squared distributed**, in contrast to Vasicek/Hull-White where they are Gaussian.

#### The Heston Connection (Why CIR Lives Beyond Rates)

The most important practical fact about CIR: it **is** the Heston variance process. In Heston's stochastic volatility model the variance $v_t$ follows

$$
dv_t = \kappa(\theta - v_t) dt + \sigma\sqrt{v_t} dW_t^v
$$

Identical SDE to CIR; just relabel $r_t \to v_t$.

Consequence — every CIR result transfers directly to Heston:

- The CIR bond-pricing formula $\to$ Heston characteristic function.

- The Feller condition $\to$ Heston's "variance hitting zero" criterion.

- CIR simulation schemes (Andersen QE) $\to$ Heston simulation schemes.

This is why CIR is taught even though Hull-White dominates production rates work — it is the building block for stoch-vol equity models.

#### CIR vs Cousins (Side-by-Side)

| Feature | Vasicek | CIR | Hull-White (1F) |
|---|---|---|---|
| Diffusion | $\sigma$ (constant) | $\sigma\sqrt{r}$ | $\sigma$ (constant) |
| Rate distribution | Gaussian | Non-central chi-squared | Gaussian |
| Rates can go negative? | Yes | No (if Feller) | Yes |
| Fits initial curve? | No | No | **Yes**, via $\theta(t)$ |
| Bond prices | Closed-form affine | Closed-form affine | Closed-form affine |
| Simulation | Exact (OU) | QE scheme (or careful Euler) | Exact (OU-like) |

#### Where CIR Lives in Production

- **Heston pricing engine** — every Heston library uses CIR-style logic for the variance path. This is CIR's *biggest* footprint in modern desks.

- **Theoretical benchmarks** — affine model textbook example, Riccati ODE intuition, positivity discussion.

- **Pre-1990s rates models / academic work** — CIR was the canonical positive-rate model before Hull-White ate the production share.

- **What it's NOT used for**: production rates pricing (HW dominates), products requiring exact curve fit (use HW), products with skew sensitivity (use SABR/SLV).

#### Limitations

1. **Cannot fit the initial yield curve exactly.** Three constant parameters $(\kappa, \theta, \sigma)$ vs dozens of curve points. Extension: **CIR++** adds a deterministic shift to recover curve fit (analogue of shifted Hull-White).

2. **Empirical Feller violation.** Calibrations to today's market often imply $2\kappa\theta \lt \sigma^2$. Need numerical safeguards (truncation, QE scheme).

3. **Non-trivial simulation.** Naive Euler discretization can produce negative paths despite the model's continuous-time positivity. Use **Andersen Quadratic-Exponential (QE)** scheme, the same scheme used for Heston.

4. **Single factor.** All yields driven by one shock — can't capture twist.

#### Memory Hooks

> CIR = Vasicek with $\sigma\sqrt{r}$ diffusion: noise vanishes at zero, drift wins, rates stay positive.

> Feller condition $2\kappa\theta \ge \sigma^2$ — drift vs variance tug-of-war for whether zero is reachable.

> Same SDE as the Heston variance process — every rates result transfers to vol.

**Difficulty**: Mid (theory-heavy; common in rates and stoch-vol interviews).

**Follow-up questions**:

- **Q**: What happens if the Feller condition is violated?  
  **A**: $r_t$ can hit zero in finite time, but the boundary is **strongly reflecting**, not absorbing. At the touch, $\sigma\sqrt{0} dW = 0$ — the diffusion shuts off — and the strictly positive drift $\kappa\theta dt \gt 0$ pushes the rate immediately back into the interior. The continuous-time process visits zero only on a set of times of Lebesgue measure zero. The practical worry is *discrete* simulation: naive Euler can produce $r_{t+\Delta t} \lt 0$ even though the SDE keeps $r_t \ge 0$. Production fix: truncate $\sqrt{r_t} \to \sqrt{\max(r_t, 0)}$ in simulations, or use Andersen's QE scheme designed to handle this.

- **Q**: CIR vs Vasicek — when do you prefer which?  
  **A**: **CIR**: when positivity matters (modeling default intensities, variance, pre-2008 USD rates). Cost: harder simulation, no clean curve fit. **Vasicek**: when negative rates are acceptable or even realistic (post-2014 EUR/JPY), and you want the simplicity of a Gaussian model. In most modern rates work, both lose to Hull-White (which adds curve-fitting on top of Vasicek).

- **Q**: How do you simulate CIR without producing negative paths?  
  **A**: Naive Euler discretization can produce $r_{t+\Delta t} \lt 0$ even though the continuous-time SDE keeps $r_t \ge 0$. Standard fix: **Andersen Quadratic-Exponential (QE)** scheme, which samples $r_{t+\Delta t}$ from a moment-matched distribution (chi-squared in the high-rate regime, exponential-quadratic near zero) that respects positivity. Truncation ($r \to \max(r, 0)$ inside $\sqrt{}$) is a cruder fix that introduces bias.

- **Q**: How does CIR's bond price connect to Heston pricing?  
  **A**: The CIR characteristic function (Fourier transform of $r_T$) is computed via the same Riccati ODEs that give bond prices. In Heston, the *option* characteristic function is built on top of the Heston variance characteristic function — which is exactly CIR's. So Heston option pricing (via Carr-Madan or Lewis Fourier inversion) reuses CIR machinery wholesale.

**Related**: [Vasicek](#interview-vasicek), [Hull-White](#interview-hull-white), [Heston](ch37_interview_vol_surface_models.md#interview-heston), [Feller condition](ch37_interview_vol_surface_models.md#interview-feller)

---

<a id="interview-mean-reversion"></a><a id="interview-ou"></a>
### 43.3 Explain Vasicek Model {#interview-vasicek}

| Field | Value |
| --- | --- |
| Family | Rates Models — Vasicek |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.1: Vasicek Model](ch29_cross_asset_survey.md#vasicek-model-gaussian) |

#### The Core Question

Before Vasicek (1977), interest-rate models were either too simple (constant rate) or too unstructured (general diffusions with no analytics).

**Vasicek's contribution** was the first mean-reverting short-rate model that admits **closed-form bond prices** — turning rates from a "messy random walk" into an object with the same level of mathematical infrastructure as Black-Scholes for stocks. It's also the simplest **affine term structure model**, the foundation that every modern rates model (CIR, Hull-White, multi-factor variants) is either an extension of or a contrast to.

#### The SDE

$$
dr_t = \kappa(\theta - r_t) dt + \sigma dW_t
$$

This is an **Ornstein-Uhlenbeck (OU)** process for $r_t$. Reading left to right:

- **$\kappa(\theta - r_t)$** — mean-reversion drift. When $r_t \gt \theta$, drift is negative (pulls down). When $r_t \lt \theta$, drift is positive (pulls up). Speed of pull is controlled by $\kappa$.

- **$\theta$** — long-run mean (constant). The level rates revert to.

- **$\sigma$** — volatility (constant, **additive**). Independent of the rate level — this is what allows negative rates.

- **$dW_t$** — Brownian noise.

The drift is **linear** in $r_t$, the diffusion is **constant**. That's the entire definition of an OU process — the simplest mean-reverting Gaussian process.

#### Why It's Gaussian (And Why That Matters)

Because the SDE is linear, $r_t$ given $r_s$ has a **closed-form solution**:

$$
r_t = r_s e^{-\kappa(t-s)} + \theta(1 - e^{-\kappa(t-s)}) + \sigma \int_s^t e^{-\kappa(t-u)} dW_u
$$

The integral $\int_s^t e^{-\kappa(t-u)} dW_u$ is a *deterministic-weight* sum of Gaussian increments — so the integral is itself Gaussian. Therefore $r_t \mid r_s$ is **Normal**:

$$
r_t \mid r_s \sim \mathcal N(\mu(s,t), v(s,t))
$$

with closed-form mean

$$
\mu(s,t) = \theta + (r_s - \theta) e^{-\kappa(t-s)}
$$

and closed-form variance

$$
v(s,t) = \frac{\sigma^2}{2\kappa}(1 - e^{-2\kappa(t-s)})
$$

Two takeaways:

1. **Mean is exponentially attracted to $\theta$.** Half-life of an excursion is $\ln 2 / \kappa$ years.

2. **Variance is bounded** by $\sigma^2 / (2\kappa)$ as $t \to \infty$. The OU process has a **stationary distribution**: $r_\infty \sim \mathcal N(\theta, \sigma^2/(2\kappa))$.

The Gaussian conditional law is the engine — it's why bond prices admit closed forms, and it's also exactly what allows rates to go negative (Gaussians don't respect bounds).

#### Bond Prices: The First Affine Closed-Form

Vasicek is **affine**: drift and squared diffusion are both linear in $r$. So bond prices have the form

$$
P(t,T) = A(t,T) e^{-B(t,T) r_t}
$$

with

$$
B(t,T) = \frac{1 - e^{-\kappa(T-t)}}{\kappa}
$$

$A(t,T)$ has a similar closed form (involving $B$, $\kappa$, $\theta$, $\sigma$ — see Brigo-Mercurio Ch. 3).

The takeaway: under Vasicek dynamics, you write down bond prices **without ever simulating**. This is the engineering miracle that made the model usable on early-1980s computers — and the template for Hull-White, which inherits this structure exactly, replacing $\theta$ with $\theta(t)$.

#### Why Mean Reversion Matters (Practical Reason)

Stocks drift — they have an *expected return* that compounds over time. Interest rates **don't drift in the same way** because central banks anchor them:

- Rate too high $\to$ CB cuts $\to$ rate falls back toward target.
- Rate too low $\to$ eventually CB hikes $\to$ rate rises back.

Vasicek captures this anchor via $\kappa(\theta - r_t)$. Without mean reversion, modelled rates would diffuse unboundedly over decades, which is qualitatively wrong. (Geometric Brownian motion is right for stocks because stocks *don't* have such an anchor — they compound, they don't mean-revert.)

#### Vasicek vs Cousins (Side-by-Side)

| Feature | Vasicek | CIR | Hull-White (1F) |
|---|---|---|---|
| Diffusion | constant $\sigma$ | $\sigma\sqrt{r}$ | constant $\sigma$ |
| Drift target | constant $\theta$ | constant $\theta$ | $\theta(t)$ (calibrated) |
| Rates can go negative? | Yes | No (if Feller) | Yes |
| Fits initial curve exactly? | No | No | **Yes** |
| Conditional law of $r_t$ | Gaussian | non-central chi-squared | Gaussian |
| Stationary distribution | $\mathcal N(\theta, \sigma^2/(2\kappa))$ | gamma-like | none ($\theta(t)$ time-varying) |

#### Where Vasicek Lives Today

- **Pedagogical / textbook example.** The first stop in any rates course; gives you OU intuition, closed-form bonds, and the affine framework in one model.

- **Theoretical benchmark.** Closed-form everything — perfect for Monte Carlo validation, model comparison, and analytic stress.

- **Retired from production rates work.** Hull-White — which is just Vasicek with $\theta(t)$ in place of constant $\theta$ — replaced it on every desk because curve-fitting is non-negotiable.

- **Still alive as the OU process.** Many spread-related models (mean-reverting log-prices, factor models for credit, time-series mean-reversion of futures bases) use OU dynamics directly.

- **What it's NOT used for**: any product requiring exact curve fit, any product where positivity matters, any product needing a vol smile.

#### Limitations (Why Hull-White Replaced It)

1. **Cannot fit the initial yield curve.** Three constant parameters $(\kappa, \theta, \sigma)$ are nowhere near enough to match dozens of market quotes. A Vasicek-fitted curve typically misses by tens of basis points across maturities — unacceptable for any pricing application.

2. **Rates can go negative.** Pre-2008 USD: bug. Post-2014 EUR/JPY: feature. Regime-dependent today, deal-breaker historically.

3. **Constant volatility.** No term structure of vol. Real markets have a vol smile in maturity that Vasicek can't reproduce.

4. **Single factor.** All yields driven by one shock — perfect correlation across maturities.

#### Memory Hooks

> Vasicek = OU process for rates: Gaussian, mean-reverting, closed-form everything.

> Stationary distribution $\mathcal N(\theta, \sigma^2/(2\kappa))$ — variance shrinks as mean reversion grows.

> Three parameters can't lock the curve. That's why Hull-White — which makes $\theta$ time-dependent — replaced it.

**Difficulty**: Mid (foundational rates model; appears in most rates-quant interviews).

**Follow-up questions**:

- **Q**: Why does mean reversion matter for rates but not for stock prices?  
  **A**: Stocks have an *expected return* — a permanent drift that compounds over time. Interest rates have an *anchor*: central banks target levels via policy. Above target $\to$ cut $\to$ rate falls. Below target $\to$ eventually hike $\to$ rate rises. Without mean reversion, modelled rates would diffuse unboundedly over decades, which is qualitatively wrong. Stocks don't have such an anchor, so geometric Brownian motion (no mean reversion) is the right baseline for them.

- **Q**: What is the Hull-White extension of Vasicek?  
  **A**: Replace the constant $\theta$ with a time-dependent function $\theta(t)$, calibrated to today's forward curve. With the standard Hull-White convention (mean-reversion speed denoted $a$, matching §43.1), the SDE becomes $dr_t = [\theta(t) - a r_t] dt + \sigma dW_t$. The single change buys an infinite-dimensional knob — enough to fit any initial curve exactly. All affine bond pricing survives because the SDE is still linear in $r_t$. Vasicek is the special case $\theta(t) \equiv$ constant (with $a$ playing Vasicek's $\kappa$ role).

- **Q**: How do you simulate Vasicek without discretization error?  
  **A**: Use **exact OU discretization**: $r_{t+\Delta t} = r_t e^{-\kappa\Delta t} + \theta(1 - e^{-\kappa\Delta t}) + \sigma\sqrt{(1 - e^{-2\kappa\Delta t})/(2\kappa)} Z$ with $Z \sim \mathcal N(0,1)$. This samples from the *exact* conditional distribution at each step — zero Euler error, regardless of step size. The same trick works for any Gaussian-affine model.

- **Q**: What are realistic parameter values for Vasicek?  
  **A**: Don't memorize single "typical" numbers — calibrated parameters depend on the regime (pre-2008 vs post-2014, USD vs EUR vs JPY, low-rate vs hiking cycle). Useful sanity checks: half-life $\ln 2 / \kappa$ should land in a few years (1-10 yrs is typical), and long-run vol $\sigma / \sqrt{2\kappa}$ should match the empirical scale of long-dated rate movements. If your calibration gives a 50-year half-life or implies the rate vol is several hundred basis points, something is wrong with the calibration target or numerical method.

**Related**: [CIR](#interview-cir), [Hull-White](#interview-hull-white), [Mean reversion](#interview-mean-reversion), [Ornstein-Uhlenbeck](#interview-ou)

---

## §43.b Rates Products {#section-43-b-rates-products}

<a id="interview-duration"></a><a id="interview-ois"></a>
### 43.4 Explain Interest Rate Swap Pricing {#interview-irs-pricing}

| Field | Value |
| --- | --- |
| Family | Rates Products — Swaps |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.1: Interest Rate Models](ch29_cross_asset_survey.md#section-29-1-interest-rate-models-2-3-pages) |

#### The Core Question

An **interest rate swap (IRS)** is the simplest non-trivial interest-rate derivative: two parties agree to exchange a stream of **fixed** payments for a stream of **floating** payments, on a notional principal that is *never exchanged*.

The interview question is: how do you price one? The answer reveals the entire toolkit of modern rates pricing — discount factors, the par-swap rate, telescoping floating legs, and the convention that "fair value at inception = zero."

#### The Setup (Mechanics)

Two legs, both on the same notional $N$, paying on a schedule $T_1 \lt T_2 \lt \dots \lt T_n$:

- **Fixed leg**: pays $N \cdot R_{\text{fix}} \cdot \Delta_i$ at each $T_i$, where $\Delta_i$ is the day-count fraction for the period $[T_{i-1}, T_i]$.

- **Floating leg**: pays $N \cdot L(T_{i-1}, T_i) \cdot \Delta_i$ at each $T_i$, where $L(T_{i-1}, T_i)$ is the **floating reference rate** (SOFR, €STR, etc.) fixed at $T_{i-1}$.

The party who pays fixed and receives floating is the **payer**; the other side is the **receiver**. The notional only sets payment sizes — it never changes hands.

#### Pricing — Fixed Leg PV

The fixed leg is a stream of known cashflows. Its present value is a sum of discounted payments:

$$
PV_{\text{fix}} = N \cdot R_{\text{fix}} \cdot \sum_{i=1}^n \Delta_i \cdot DF(T_i)
$$

where $DF(T_i) = P(0, T_i)$ is the **discount factor** to time $T_i$ (read off the discount curve).

The sum $A_0 = \sum_i \Delta_i DF(T_i)$ is called the **annuity factor** — the PV of receiving USD 1 per period on this schedule. It will reappear constantly in rates products (especially swaptions).

#### Pricing — Floating Leg PV (The Telescoping Trick)

The floating leg looks harder because future floating rates are unknown — but a beautiful identity collapses it.

For a forward rate $L(T_{i-1}, T_i)$ matching the discount curve, no-arbitrage gives:

$$
L(T_{i-1}, T_i) \cdot \Delta_i = \frac{DF(T_{i-1})}{DF(T_i)} - 1
$$

Multiply by $DF(T_i)$:

$$
L(T_{i-1}, T_i) \cdot \Delta_i \cdot DF(T_i) = DF(T_{i-1}) - DF(T_i)
$$

Now sum from $i = 1$ to $n$ — the right-hand side **telescopes**:

$$
\sum_{i=1}^n [DF(T_{i-1}) - DF(T_i)] = DF(T_0) - DF(T_n) = 1 - DF(T_n)
$$

Result:

$$
PV_{\text{float}} = N (1 - DF(T_n))
$$

**The entire floating leg is priced by two discount factors.** No model needed — the curve already contains all the information.

> *Mental image*: a floating-rate bond paying $L$ resets is equivalent to depositing the notional $N$ now and getting it back at $T_n$. Today's value of (cash now minus PV of return) is $N - N \cdot DF(T_n) = N(1 - DF(T_n))$. Same answer.

#### The Par Swap Rate

At inception, the fair fixed rate is the one that makes both legs equal in PV — no money changes hands. Setting the fixed-leg PV equal to the floating-leg PV and solving:

$$
R_{\text{swap}} = \frac{1 - DF(T_n)}{\sum_{i=1}^n \Delta_i \cdot DF(T_i)} = \frac{1 - DF(T_n)}{A_0}
$$

This is **the par swap rate** — the most-quoted observable in rates markets. It's a function only of the discount curve.

Read the formula structurally: numerator = "value of getting $1$ now and giving back $DF(T_n)$ at $T_n$"; denominator = "PV of receiving $1$ per period". The ratio is the constant fixed rate that has the same PV as the variable floating leg.

#### Mark-to-Market After Inception

A swap traded at $R_{\text{fix}} = 0.03$ (3 percent) — when the par rate later moves to $R_{\text{swap}}^{\text{new}} = 0.04$ (4 percent) — has value (for the **payer**):

$$
V_{\text{payer}} = N \cdot A_0^{\text{new}} \cdot (R_{\text{swap}}^{\text{new}} - R_{\text{fix}})
$$

Intuition: you locked in paying 3 percent; the market now pays 4 percent for the same fixed leg. So the swap is worth one extra percent per period to you, discounted via the new annuity. For the receiver, sign flipped.

**Sign rule**: rising rates favor the payer of fixed (you keep paying the cheap 3 percent fix). Falling rates favor the receiver of fixed.

#### Worked Example (5Y SOFR Swap)

Setup: USD 100 M notional, 5-year swap, quarterly payments ($n = 20$, $\Delta_i \approx 0.25$).

Suppose the discount curve gives $DF(5Y) = 0.86$ and $A_0 = \sum \Delta_i DF(T_i) \approx 4.66$.

Par swap rate:

$$
R_{\text{swap}} = \frac{1 - 0.86}{4.66} = \frac{0.14}{4.66} \approx 0.030
$$

That's about 3.00%.

DV01 (dollar value of 1 bp shift in $R_{\text{swap}}$):

$$
\text{DV01} \approx N \cdot A_0 \cdot 0.0001 = 100\text{M} \cdot 4.66 \cdot 0.0001 \approx \text{USD } 46{,}600
$$

So a 10 bp move in the par rate is roughly USD 466K on this trade. This is the basic risk number quoted on every swap blotter.

#### Where IRS Pricing Lives in Production

- **Discount curve construction.** Liquid swap rates are the *most-used input* to building the discount curve in major currencies. The curve is bootstrapped to reprice them exactly.

- **Hedging.** Every derivative book hedges its rate sensitivity in swaps (and futures). DV01 ladders are the standard risk metric.

- **Funding / XVA.** Internal funding rates are quoted in OIS (overnight indexed) swaps. FVA computations use OIS discounting.

- **Foundation for swaptions.** A swaption is an option *on* a swap; the annuity $A_0$ becomes the natural numéraire for swaption pricing under the **annuity measure**.

#### Common Pitfalls

1. **Wrong day-count**: USD swaps use Act/360, JPY/EUR vary; quoting the same fixed rate under different conventions changes PV by tens of bps.

2. **Discounting vs forecasting curves**: Post-2008, you forecast floating rates off one curve (e.g., the SOFR forecasting curve) and discount cashflows off another (the OIS curve). The telescoping identity holds *only* when forecasting and discounting use the same curve — for cross-currency or LIBOR-legacy trades, you need a more careful split.

3. **Notional in/out**: The notional is *never exchanged* in a vanilla IRS. Cross-currency swaps DO exchange notional; this is the main thing that makes them harder.

4. **Forgetting that the par rate is curve-derived**: $R_{\text{swap}}$ is not "the rate today" in any direct sense — it's a function of the entire sequence of discount factors $DF(T_0), DF(T_1), \dots, DF(T_n)$.

#### Memory Hooks

> Floating leg = $N(1 - DF(T_n))$ via telescoping — no model needed.

> Par swap rate = (1 minus terminal DF) / annuity. The fundamental identity of rates markets.

> DV01 of a swap $\approx N \cdot A_0 \cdot 10^{-4}$ — the annuity is the multiplier.

**Difficulty**: Mid (rates fundamentals; common in rates and risk interviews).

**Follow-up questions**:

- **Q**: Why does the floating leg equal $N(1 - DF(T_n))$?  
  **A**: Each period's floating cashflow $L(T_{i-1}, T_i) \cdot \Delta_i$, when valued under the same curve, equals $DF(T_{i-1})/DF(T_i) - 1$ (no-arbitrage). Multiplying by $DF(T_i)$ to PV the cashflow gives $DF(T_{i-1}) - DF(T_i)$. Summing from $i = 1$ to $n$ telescopes to $DF(T_0) - DF(T_n) = 1 - DF(T_n)$. Mental check: a floating-rate bond is equivalent to lending the notional now and receiving it back at maturity, so its PV is $N$ minus the PV of the terminal repayment, which is $N(1 - DF(T_n))$.

- **Q**: How do you delta-hedge a swap?  
  **A**: Hedge **DV01-against-DV01** with liquid instruments — typically **Eurodollar / SOFR futures** at the short end and **on-the-run treasury futures or swaps** at the long end. The total DV01 of the hedge book matches that of the swap, ladder by ladder. For a long-dated payer swap, you'd typically *receive* fixed in shorter swaps as the hedge, since being short the long-end rate is the position you want to neutralize.

- **Q**: What is a cross-currency basis swap, and why is it interesting?  
  **A**: Two floating legs in *different currencies* (e.g., USD SOFR vs EUR €STR) plus an exchange of notionals at start and end. Pre-2008, the basis spread was effectively zero (the two floats were considered fair against each other). Post-2008, persistent **non-zero cross-currency basis** emerged from funding costs, balance-sheet constraints, and dollar funding stress — it's now a separately quoted risk factor. Crucial for FX-hedged investors and any multi-currency derivatives book.

- **Q**: How did the LIBOR-to-SOFR transition affect swap pricing?  
  **A**: LIBOR was a *forward-looking* survey-based rate; SOFR is a *backward-looking* compound of overnight repo rates. Existing LIBOR swaps were converted via **fallback** mechanics (ISDA protocol): replace LIBOR fixings with compounded SOFR plus a fixed spread (the spread is the historical median LIBOR-OIS gap). Discounting also shifted (LIBOR-discounting $\to$ OIS/SOFR-discounting on cleared trades) — a multi-year operational lift across every rates book.

**Related**: [Swaption](#interview-swaption), [Hull-White](#interview-hull-white), [Duration](#interview-duration), [OIS discounting](#interview-ois)

---

<a id="interview-black-model"></a><a id="interview-lmm"></a><a id="interview-callable"></a>
### 43.5 Explain Swaption Pricing {#interview-swaption}

| Field | Value |
| --- | --- |
| Family | Rates Products — Swaptions |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.1: Swaption Pricing](ch29_cross_asset_survey.md#swaptions) |

#### The Core Question

A **swaption** is an option *on* a swap — the holder has the right (not the obligation) to enter a specified interest rate swap on a future date.

The interview question is twofold: (1) what does the payoff actually look like, and (2) how do you price it? The answer reveals the most important machinery in rates derivatives — the **annuity numéraire**, the **forward swap rate**, and **Black's formula** for forward-rate options.

#### Two Flavors

- **Payer swaption**: right to **pay fixed** in the underlying swap. Exercises when the future swap rate ends up **above** the strike (paying low fixed, receiving market floating is valuable).

- **Receiver swaption**: right to **receive fixed**. Exercises when the future swap rate ends up **below** the strike (receiving locked-in high fixed when market rates have fallen is valuable).

Equivalent to **calls and puts on the forward swap rate** $S_t$:

| Swaption | Payoff role | Acts like |
|---|---|---|
| Payer | $\max(S_T - K, 0)$ on swap rate | Call on $S$ |
| Receiver | $\max(K - S_T, 0)$ on swap rate | Put on $S$ |

#### Setup — The Underlying Swap

A swaption is parameterized by:

- **Expiry** $T$: when the option can be exercised.
- **Tenor**: length of the underlying swap (e.g., 5 years).
- **Strike** $K$: the fixed rate written into the swap if exercised.

A "5Y into 10Y payer swaption" (often written 5Y10Y) means: in 5 years, you have the right to enter a 10-year payer swap (paying $K$, receiving floating).

If exercised, you receive a swap with PV (using the par-swap formula):

$$
V_{\text{swap}}(T) = N \cdot A(T) \cdot (S_T - K)
$$

for a payer, where $S_T$ is the par swap rate at $T$ and $A(T) = \sum_i \Delta_i DF(T, T_i)$ is the annuity at $T$. Otherwise the swap is worth nothing — you exercise only when this PV is positive.

So the swaption payoff at $T$ is:

$$
\text{Payer payoff} = N \cdot A(T) \cdot \max(S_T - K, 0)
$$

#### The Annuity as Numéraire (The Pricing Trick)

The challenge: $S_T$ is the swap *rate*, but the payoff has $A(T)$ multiplying it — and **$A(T)$ is itself stochastic**. Naive Black-Scholes doesn't work because the natural underlying carries its own random multiplier.

The clean fix: use the **annuity** as numéraire. Under the **annuity measure** $\mathbb Q^A$ (the measure obtained by setting $A(t)$ as the numéraire), the **forward swap rate** $S_t$ is a **martingale**:

$$
\mathbb E^{\mathbb Q^A}[S_T \mid \mathcal F_0] = S_0
$$

That eliminates the random-annuity problem. The swaption price is:

$$
V_0 = N \cdot A(0) \cdot \mathbb E^{\mathbb Q^A}[\max(S_T - K, 0)]
$$

Notice what happened: the stochastic $A(T)$ disappeared, replaced by a deterministic $A(0)$ outside the expectation.

If you further assume $S_t$ is **lognormal** under $\mathbb Q^A$ (Black's model), the expectation reduces to a Black-Scholes-style formula.

#### Black's Formula for Swaptions

Under lognormal-rate assumption with volatility $\sigma$:

$$
V_{\text{payer}} = N \cdot A(0) \cdot [S_0 \cdot \Phi(d_1) - K \cdot \Phi(d_2)]
$$

with

$$
d_1 = \frac{\ln(S_0/K) + \tfrac{1}{2}\sigma^2 T}{\sigma\sqrt{T}}, \qquad d_2 = d_1 - \sigma\sqrt{T}
$$

Receiver swaption is symmetric: swap $S_0$ and $K$, swap $\Phi(d_1)$ and $\Phi(d_2)$, sign-flip — exactly the put-call parity relationship.

The market quotes implied $\sigma$ — the **swaption Black vol**. A vol surface is built across (expiry, tenor) grids: 1Y1Y, 1Y5Y, 5Y5Y, 10Y10Y, etc.

#### Worked Example

Setup: 5Y5Y payer swaption, notional USD 100 M, strike $K = 0.04$ (i.e., 4 percent), current forward swap rate $S_0 = 0.04$ (ATM), Black (lognormal) vol $\sigma = 0.20$ (20 percent annualized), $T = 5$, annuity $A(0) \approx 4.5$ (5Y annuity for quarterly swap).

ATM, so $d_1 = \tfrac{1}{2}\sigma\sqrt{T} \approx \tfrac{1}{2} \cdot 0.20 \cdot \sqrt{5} \approx 0.224$, $d_2 = -d_1 \approx -0.224$.

$\Phi(d_1) \approx 0.589$, $\Phi(d_2) \approx 0.411$.

$V_{\text{payer}} \approx 100\text{M} \cdot 4.5 \cdot (0.04 \cdot 0.589 - 0.04 \cdot 0.411)$
$\approx 100\text{M} \cdot 4.5 \cdot 0.04 \cdot 0.178 \approx \text{USD } 3.2\text{M}$.

Order of magnitude check: ATM Black for moderate $\sigma\sqrt T$ is approximately $A(0) \cdot S_0 \cdot \sigma\sqrt{T}/\sqrt{2\pi} \cdot N \approx 4.5 \cdot 0.04 \cdot 0.20 \cdot \sqrt{5} / \sqrt{2\pi} \cdot 100\text{M} \approx \text{USD } 3.2\text{M}$. ✓

Note: in market parlance, "80 bps swaption vol" usually means **Bachelier (basis-point) vol**, not Black lognormal vol. Quoted Black lognormal vols for ATM swaptions typically run 15-30 percent in normal regimes; the equivalent Bachelier vol is roughly $\sigma_N \approx S_0 \cdot \sigma_{\text{Black}}$ — here, 4 percent $\times$ 20 percent $\approx$ 80 bps.

#### Lognormal vs Normal (Black vs Bachelier)

In the original Black-76 model, $S_t$ is **lognormal** — fine when rates are well above zero. Post-2014, with rates at or below zero in EUR/JPY, the lognormal assumption broke (you cannot take $\ln$ of a non-positive rate).

**Bachelier (Normal) swaption pricing** replaced Black for low-rate regimes:

$$
V_{\text{payer}}^{\text{Bach}} = N \cdot A(0) \cdot [(S_0 - K) \cdot \Phi(d) + \sigma_N \sqrt{T} \cdot \varphi(d)]
$$

with $d = (S_0 - K)/(\sigma_N \sqrt{T})$, where $\sigma_N$ is the **Normal (basis-point) volatility**. The market now quotes both: lognormal Black vol or normal-bp vol, depending on regime and convention.

#### Why Swaptions Matter (Where They Live)

- **Callable bond hedging.** A callable bond has an *embedded receiver swaption* — the issuer can refinance if rates fall. Issuers buy receivers to short the issuer's option; investors sell receivers to monetize the spread.

- **Mortgage prepayment.** US homeowners can refinance when rates fall; this is structurally a giant short-receiver-swaption position for the mortgage book. MBS desks hedge this via long receiver swaptions.

- **Bermudan swaptions.** The American-style version: exercise at any of multiple dates. Pricing requires a term-structure model (typically Hull-White on a tree, or LMM via LSM). The European Black formula gives the *upper envelope* baseline.

- **Pure rate vol trading.** The cleanest expression of "long rate vol" — buy ATM straddles to be long volatility, delta-hedge into the underlying swap.

#### Pitfalls and Conventions

1. **Swaption $\ne$ sum of caplets.** A cap is a strip of independent caplets (one option per period). A swaption is one option on the *whole swap* — you exercise once. Mathematically, $V_{\text{cap}} = \sum V_{\text{caplet}}$, but $V_{\text{swaption}}$ is not the same sum (correlation between forwards matters).

2. **Annuity vs T-forward measure.** The natural measure for swaptions is the **annuity measure**, not the simple T-forward measure used for caplets. Mixing them up is a classic interview tell.

3. **ATM strike convention.** "ATM" means $K = S_0$ (the forward swap rate today), not "today's spot rate."

4. **Vega convention.** Black-vol vega and normal-vol vega scale differently; quoting vega without specifying the convention is ambiguous.

#### Memory Hooks

> Swaption = call/put on the forward swap rate, scaled by the (deterministic, today's) annuity.

> Annuity numéraire makes $S_t$ a martingale — that's why Black's formula works without a separate rate model.

> Black gives lognormal pricing; Bachelier (Normal) is the low-rate companion. Markets quote both.

**Difficulty**: Mid (rates options foundation; common in rates and options interviews).

**Follow-up questions**:

- **Q**: Why use Black's formula and not full Black-Scholes?  
  **A**: Black's formula is Black-Scholes *under the right numéraire*. The annuity numéraire turns $S_t$ into a martingale, eliminating the drift, so the only thing left is a lognormal terminal distribution — exactly the BS setup with $r = q = 0$. So Black is really BS specialized to forward-rate dynamics under the annuity measure. The choice of measure is what matters: the annuity makes the swap-rate problem clean; the spot measure would have a stochastic discount factor multiplying the payoff.

- **Q**: What is the annuity factor and why does it matter?  
  **A**: $A(t) = \sum_i \Delta_i DF(t, T_i)$ is the PV at time $t$ of receiving USD 1 per period on the swap schedule. It does two jobs: (1) it scales the swap payoff (turning a *rate* difference into a *dollar* PV), and (2) it serves as the **numéraire** under which the forward swap rate is a martingale — the foundation of Black's swaption formula. For a 5Y quarterly swap, $A \approx 4.5$ (20 payments × ~0.25 DF, with discount factors $\lt 1$).

- **Q**: How is a swaption different from a cap or floor?  
  **A**: A **cap** is a strip of independent caplets — one option on each forward LIBOR/SOFR rate $L(T_{i-1}, T_i)$. Each caplet exercises independently. A **swaption** is a single option on the entire swap — one decision at expiry, applied to all subsequent cashflows. Mathematically: a cap's value is the sum of its individual caplet values, but a swaption is NOT the sum of swaptions on each period — correlation between forwards matters (you exercise the whole swap or not). Caplets price via T-forward measure on each $L$; swaptions price via the annuity measure on $S$.

- **Q**: Why are swaptions practically important?  
  **A**: Three big reasons. (1) **Callable bond pricing**: a callable bond is a non-callable bond minus a receiver swaption (issuer's option to refinance). Pricing accuracy requires good swaption vols. (2) **Mortgage prepayment hedging**: US homeowners can prepay when rates fall — structurally a giant short-receiver-swaption position; MBS desks buy receiver swaptions to neutralize this. (3) **Pure rate-vol trading**: ATM swaption straddles are the cleanest long-vol position in rates, hedged with the underlying swap to neutralize delta.

**Related**: [IRS pricing](#interview-irs-pricing), [Black model](#interview-black-model), [LMM](#interview-lmm), [Callable bonds](#interview-callable)

---

### 43.6 Forward vs Futures (Convexity) {#interview-forward-vs-future}

| Field | Value |
| --- | --- |
| Family | Rates Products — Convexity |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 15, §15.4.3: Numeraires and Forward Measures](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-3-numeraires-and-forward-measures), [Ch 29, §29.1: Interest Rate Models](ch29_cross_asset_survey.md#section-29-1-interest-rate-models-2-3-pages) |

#### The Core Question

Forward contracts and futures contracts have what looks like the *same* economic role: lock in a price today for delivery later. So why do they trade at different prices?

The answer is one of the most-tested ideas in derivatives interviews — **daily mark-to-market** combined with **stochastic rates** generates a **covariance term** that survives even after no-arbitrage. The textbook statement is that forward = futures **only** when rates are deterministic (or independent of the underlying); the moment correlation enters, the two prices diverge by a **convexity adjustment**.

#### Setup — Forwards vs Futures Mechanics

| Feature | Forward | Future |
|---|---|---|
| Settlement | Once, at maturity $T$ | **Daily** (margin / variation) |
| Counterparty | OTC, bilateral | Central exchange, clearinghouse |
| Cashflow path | $S_T - F_0$ at $T$ only | $\Delta F_t$ each day, accruing |
| Default risk | Bilateral exposure builds | Margin posted daily, clean |

That difference in cashflow timing is the entire driver. A forward locks in your payoff at $T$; a future pays you the same total $S_T - F_0$ but **distributed across time** as daily $\Delta F_t$ marks. When you can earn (or pay) interest on those daily flows, the two contracts stop being equivalent.

#### Why It Matters — The Covariance Story

Suppose interest rates and the futures price move together (positive correlation):

- Futures price up $\to$ you receive variation margin (cash inflow) $\to$ but at the same time, rates went up, so you can reinvest the cash at a *higher* rate.

- Futures price down $\to$ you pay variation margin (cash outflow) $\to$ but rates went down, so you fund the loss at a *cheaper* rate.

Both daily moves work in your favor. Therefore the long futures position is *worth more* than the long forward — to make the long futures fair, $F_0^{\text{future}}$ must be **higher** than $F_0^{\text{forward}}$.

Symmetric argument for negative correlation: futures cheaper than forward.

#### The General Formula

Under the standard pricing framework, with $S_t$ the underlying and $r_t$ the short rate,

$$
F_0^{\text{future}} - F_0^{\text{forward}} \approx \mathrm{Cov}^{\mathbb Q}(S_T, R_{0,T})
$$

where $R_{0,T} = \int_0^T r_u du$ is the integrated short rate. The sign-of-correlation rule comes directly from this covariance.

For the special case of an Eurodollar / SOFR futures contract on a forward rate $L$, the leading-order **convexity adjustment** under a Hull-White short-rate model is:

$$
\text{Adj} \approx \frac{1}{2} \sigma^2 T_1 \tau
$$

where $T_1$ is the futures expiry, $\tau$ is the rate's accrual length (e.g., 0.25 yr for a 3-month rate), and $\sigma$ is the short-rate vol (basis-point / absolute). The full HW expression adds a mean-reversion correction; this simple form is what desks use to sanity-check the bootstrap. Numerically: for a 5-year-out Eurodollar future with $\sigma = 100$ bps annualized, the adjustment is several basis points — small per-contract but **systematically biased**, so it must be accounted for when using futures to bootstrap the swap curve.

#### Sign Rules to Remember

| Underlying | Correlation with rates | Future vs forward |
|---|---|---|
| Bond price | Negative (rates up $\to$ bond down) | Future $\lt$ Forward |
| Bond yield (Eurodollar) | Positive (yield up $\to$ rate up) | Future $\gt$ Forward |
| Equity index (mostly negative) | Mildly negative | Future $\lesssim$ Forward |
| Commodities | Variable | Variable |

The Eurodollar / SOFR futures convexity is **positive** and persistent — you can read it directly off the price difference between exchange-traded futures and OTC FRAs / swap rates of matching maturity.

#### When Does the Adjustment Bite?

- **Negligible**: short-dated futures (a few months), or when rate vol is low. The covariance term scales with $\sigma^2 T$.

- **Material**: long-dated rate futures (5+ years out), or in high-vol regimes. Eurodollar futures past 2-3 years out have noticeable adjustments — used as a **diagnostic** for rate vol if the basis is unusually wide.

- **Curve construction**: you cannot bootstrap the swap curve from raw Eurodollar prices without applying the convexity correction first. Otherwise the implied forward rates are biased high.

#### Common Pitfalls

1. **Assuming forward = futures**. Only correct if rates are deterministic OR independent of the underlying. Always sanity-check before applying forward-pricing formulas to futures.

2. **Wrong sign**. The trick: ask "if I'm long this future, do I get cash when rates rise (good for me) or fall?" If the daily flow correlates *positively* with rates, future is worth more, so future price is *higher*.

3. **Forgetting the integrated rate**. The covariance is between $S_T$ and the *integrated* short rate $\int_0^T r_u du$, not the spot rate $r_T$. For long maturities, the integrated rate has bigger variance than the terminal rate.

4. **Quoting Eurodollar futures without adjusting**. Standard interview red flag in rates teams.

#### Memory Hooks

> Forward = futures only if rates are deterministic (or rate-underlying covariance is zero).

> Sign of adjustment = sign of $\mathrm{Cov}(S_T, \int r_u du)$. Eurodollar futures: positive correlation $\to$ future $\gt$ forward.

> Magnitude scales like $\sigma^2 T$ — material for long-dated rate futures, negligible for short-dated equity ones.

**Difficulty**: Mid (rates / cross-asset; common in rates and quant developer interviews).

**Follow-up questions**:

- **Q**: What is the precise no-arbitrage relationship?  
  **A**: Under the risk-neutral measure $\mathbb Q$, the forward price is $F_0^{\text{fwd}} = \mathbb E^{\mathbb Q^T}[S_T]$ (expected spot under the **T-forward measure**), while the futures price is $F_0^{\text{fut}} = \mathbb E^{\mathbb Q}[S_T]$ (expected spot under the **risk-neutral measure**). The two measures differ by the Radon-Nikodym derivative involving the discount factor $DF(0,T)$; the difference between expectations under the two measures is exactly the covariance $\mathrm{Cov}^{\mathbb Q}(S_T, R_{0,T})$ to first order.

- **Q**: How big is the Eurodollar convexity adjustment in practice?  
  **A**: Order-of-magnitude: a few basis points for short-dated futures (less than 2 years), growing roughly quadratically in maturity to tens of basis points for the long end of the strip (5-10 years). It depends on the realized rate vol, so during calm rate regimes the adjustment narrows; during volatile periods (early 2008, 2022 hiking cycle) it widens. Modern desks apply a closed-form Hull-White correction during curve bootstrapping; using raw futures rates without correction systematically overstates the long-end forward curve.

- **Q**: When can you safely treat futures as forwards?  
  **A**: Three sufficient conditions: (1) deterministic rates (any short-dated equity option in a normal-rate world is well-approximated this way); (2) zero correlation between $S$ and $r$ (common assumption for equity-only books); (3) very short maturity ($T$ small enough that $\sigma^2 T$ is below your numerical precision). For long-dated rates products, none of these hold, and forward $\ne$ futures must be respected.

- **Q**: Why is the *integrated* short rate the relevant quantity?  
  **A**: Variation margin is paid *continuously* over $[0, T]$, so the cash you've accumulated at any time $u \in [0, T]$ earns interest from $u$ to $T$ at the prevailing rate $r_u$. Total interest carry on margin is $\int_0^T r_u du$ to leading order. The covariance that matters is between this integrated path and the terminal payoff $S_T$, not just between $r_T$ and $S_T$.

**Related**: [Convexity adjustments](ch35_interview_pricing_theory.md#interview-convexity-adjustments), [IR swap pricing](#interview-irs-pricing)

---

## §43.c Vol Trading P&L {#section-43-c-vol-trading-pnl}

<a id="interview-model-risk"></a>
### 43.7 Explain P&L Explain/Attribution {#interview-pnl-explain}

| Field | Value |
| --- | --- |
| Family | Vol Trading P&L — Attribution |
| Phase | P6 (Medium-High) |
| Difficulty | Mid |
| Deep dive | [Ch 26, §26.1: Multi-Factor P&L Attribution](ch26_hedging_backtests_execution.md#section-261-multi-factor-pl-attribution-cross-effe), [Ch 27, §27.4.3: Greeks P&L Attribution and Reconciliation](ch27_model_validation_monitoring_governance.md#section-27-4-3-greeks-pl-attribution-and-reconciliation) |

#### The Core Question

A trader closes for the day with a portfolio that gained some money. **Where did it come from?**

**P&L Explain** (also called **P&L attribution**) is the daily exercise of decomposing the realized P&L into contributions from individual risk factors — delta from spot moves, gamma from squared spot moves, vega from vol moves, theta from time, and so on. What's left over after attribution is called **unexplained**, and watching it is one of the most important risk-control disciplines on a derivatives desk.

The interview question tests two things: do you know the **Taylor expansion** of an option price, and do you understand **why a small unexplained matters more than a large explained one**?

#### The Setup — Taylor Expansion

A derivative's value $V$ depends on spot $S$, vol $\sigma$, time $t$, and rates $r$. Over one day, all of those change by small amounts $\Delta S$, $\Delta \sigma$, $\Delta t$, $\Delta r$. Taylor-expand $V$ to second order:

$$
\Delta V \approx \Delta \cdot \Delta S + \tfrac{1}{2} \Gamma \cdot (\Delta S)^2 + \nu \cdot \Delta \sigma + \Theta \cdot \Delta t + \rho \cdot \Delta r + \text{cross-terms}
$$

Each Greek labels its term:

- **Delta** $\Delta = \partial V / \partial S$ — first-order spot sensitivity. Dominates for short, well-defined moves.

- **Gamma** $\Gamma = \partial^2 V / \partial S^2$ — second-order spot sensitivity. Captures the convexity that delta misses on bigger moves.

- **Vega** $\nu = \partial V / \partial \sigma$ — vol sensitivity. Crucial for option books.

- **Theta** $\Theta = \partial V / \partial t$ — time decay. Always negative for long options.

- **Rho** $\rho = \partial V / \partial r$ — rate sensitivity. Matters for long-dated options and rates products; usually small for short equity options.

- **Cross-terms**: vanna ($\partial^2 V / \partial S \partial \sigma$), volga ($\partial^2 V / \partial \sigma^2$), charm ($\partial^2 V / \partial S \partial t$) — these matter when both factors move together (e.g., a spot crash *with* a vol spike).

#### The Reconciliation Equation

P&L Explain matches the **realized** daily change in book value against the **predicted** Taylor sum:

$$
\Delta V_{\text{actual}} = \underbrace{(\text{sum of Greek terms})}_{\text{explained}} + \underbrace{\text{residual}}_{\text{unexplained}}
$$

The unexplained residual is the diagnostic. Its size and sign over time tell you whether your *model* is faithful to the market.

#### Worked Daily Attribution (USD 100M Vol Book)

Suppose end-of-day you observe:

- Book gained: USD +1.20 M
- Spot moved up 2 percent ($\Delta S$)
- ATM vol up 1 vol-point ($\Delta \sigma$)
- One day passed ($\Delta t$)
- Rates up 5 bps

| Component | Contribution | Computation |
|---|---|---|
| Delta | USD +800 K | $\Delta \cdot \Delta S$ |
| Gamma | USD +150 K | $\tfrac{1}{2}\Gamma \cdot (\Delta S)^2$ |
| Vega | USD +200 K | $\nu \cdot \Delta \sigma$ |
| Theta | USD -50 K | $\Theta \cdot \Delta t$ |
| Vanna | USD +80 K | $\partial^2 V / (\partial S \partial \sigma) \cdot \Delta S \cdot \Delta \sigma$ |
| Rho | USD +5 K | $\rho \cdot \Delta r$ |
| **Explained** | **USD +1.185 M** | sum |
| **Unexplained** | **USD +15 K** | actual minus explained |

Unexplained is about 1 percent of total P&L — well within tolerance. If unexplained had come in at USD +200 K (15+ percent), that would trigger an investigation: a Greek is wrong, a price is stale, or there's an unmodeled factor (smile dynamics, jumps, illiquidity).

#### What "Good" Unexplained Looks Like

There is no single industry threshold; it's desk-, regulator-, and product-dependent. As a rule of thumb on a vanilla book, daily unexplained:

- **Below ~5 percent of total P&L (or a small absolute USD threshold)**: healthy. The model is matching the market.

- **5-20 percent**: noise band. Investigate if persistent or one-sided.

- **Above 20 percent or persistently one-sided**: red flag. Either the *model* is biased (misspecified vol surface, missing risk factor), the *positions* are mismarked, or there's a *data quality* issue.

The most damning pattern is **directionally biased unexplained** — say, always positive when spot moves up. That's not noise; that's a missing Greek.

#### Common Sources of Unexplained

1. **Smile / vol surface mis-specification.** Your model uses a flat vol or a sticky-strike rule, but the market actually moves sticky-delta. Net effect: vega is "wrong" on the day, and the residual lands in unexplained.

2. **Missing cross-Greeks.** Vanna, volga, and charm are always-on for any options book. Skipping them means $\Delta S \cdot \Delta \sigma$ moves go straight into unexplained.

3. **Discrete events.** Earnings, Fed announcements, central-bank policy changes — these create jumps that diffusion-based Taylor expansions cannot capture.

4. **Stale or wrong inputs.** A spot price snapped at the wrong time, a vol surface using yesterday's quotes, or a yield curve missing a recent tenor — silent killers in production.

5. **Higher-order terms.** For very large daily moves (5-sigma+ days), even second-order Taylor isn't enough; cubic gamma terms matter.

#### Where P&L Explain Lives in Production

- **Daily desk control.** Every options desk runs P&L Explain by close-of-day; large unexplained triggers manual review before the next session.

- **Model validation.** Risk and validation teams use P&L Explain over weeks-to-months as evidence that a pricing model is operating as intended.

- **Regulatory.** Frameworks like FRTB (the Basel market-risk overhaul) include **P&L attribution tests** as a gating criterion for using internal models — fail the test, lose internal-model approval, fall back to standardized capital.

- **Trader compensation.** Performance attribution (similar machinery, different purpose) breaks total P&L into "skill" (alpha vs. benchmark) versus "risk-factor exposure." Compensation often follows the alpha component.

#### Memory Hooks

> P&L Explain = Taylor expansion in $(\Delta S, \Delta \sigma, \Delta t, \Delta r)$ matched against actual P&L. Residual = unexplained = diagnostic.

> One-sided unexplained $\Rightarrow$ missing Greek or biased model. Random unexplained $\Rightarrow$ noise, OK.

> Vanna and volga are not optional for any book with vol exposure — skipping them dumps real P&L into unexplained.

**Difficulty**: Mid (desk operations essential; common in trader / quant developer / risk interviews).

**Follow-up questions**:

- **Q**: What counts as "good" unexplained P&L?  
  **A**: There is no single industry threshold; it's desk- and policy-dependent. As a heuristic: daily unexplained should be **a small fraction (single-digit percent) of total P&L**, or a small absolute USD figure relative to book size. The shape of the distribution matters more than the level: random, mean-zero unexplained is noise; consistently one-sided unexplained (e.g., always positive on big up days) signals a missing Greek or model bias and must be fixed.

- **Q**: How do you reduce unexplained P&L?  
  **A**: In order of typical impact: (1) add **cross-Greeks** that are missing (vanna, volga, charm); (2) re-mark positions to clean prices (kill stale data); (3) upgrade the **vol surface model** to one with realistic skew dynamics (SABR, SSVI); (4) extend Taylor to **third-order** gamma for fat-tailed days; (5) split out *event* days (earnings, Fed) from a normal-flow attribution.

- **Q**: What is the difference between P&L Explain and P&L Attribution?  
  **A**: They use the same Taylor decomposition machinery but for different purposes. **P&L Explain** = daily *reconciliation* — does the model's predicted P&L match what actually happened? Used for risk management and model validation. **P&L Attribution** = decomposing returns into drivers (factor exposures, alpha, etc.) for *performance measurement*. Same arithmetic, different audience: explain is the risk officer's tool, attribution is the PM's.

- **Q**: How does P&L Explain relate to VaR backtesting?  
  **A**: Both check whether your model is faithful to reality, but on different axes. **VaR backtest** checks the *tail*: does the actual loss exceed VaR no more than (say) 1 percent of days? It's about the *distributional* assumptions of your risk model. **P&L Explain** checks the *core*: does your Greeks-based decomposition match daily P&L? It's about the *first-and-second-order* sensitivities of your pricing model. Both can fail independently — a model can have correct VaR but bad explain (and vice versa).

**Related**: [Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks), [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna), [Model risk](#interview-model-risk), [VaR](ch42_interview_risk_jumps_xva.md#interview-var)

---

<a id="interview-realized-vol"></a><a id="interview-vol-swap"></a><a id="interview-vix"></a>
### 43.8 Explain Variance Swaps {#interview-variance-swap}

| Field | Value |
| --- | --- |
| Family | Vol Trading P&L — Variance Swaps |
| Phase | P6 (Medium-High) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.5: Variance Swaps](ch29_cross_asset_survey.md#section-29-5-exotic-options-volatility-products-3-4-pages) |

#### The Core Question

A trader wants to express a view on **how much the market will move** between now and some future date, without taking a directional bet on *which way* it moves.

A delta-hedged straddle does this in spirit, but it's messy: gamma changes as spot moves, vega changes with both spot and vol, and you have to rebalance constantly. Transaction costs eat the position.

The **variance swap** solves this cleanly. It pays the difference between **realized variance** and a strike, with **no spot exposure**, **constant vega**, and **no rehedging required**. It's the cleanest possible expression of a view on volatility — and the workhorse of institutional vol trading.

#### The Payoff

A variance swap pays at maturity:

$$
\text{Payoff} = N_{\text{var}} \cdot (\sigma_{\text{realized}}^2 - K_{\text{var}})
$$

where:

- **$N_{\text{var}}$** — the **variance notional**: dollars paid per unit of variance (i.e., per unit of $\sigma^2$). Quoting desks usually convert to a **vega notional** (dollars per vol point) via $N_{\text{vega}} = 2 K_{\text{vol}} \cdot N_{\text{var}}$, since $d(\sigma^2)/d\sigma = 2\sigma$ at $\sigma = K_{\text{vol}}$.

- **$\sigma_{\text{realized}}^2$** — annualized **realized variance** of log-returns over the swap's life. Computed as $\sigma_{\text{realized}}^2 = (252/n) \sum_{i=1}^n (\ln S_i - \ln S_{i-1})^2$ from daily closes.

- **$K_{\text{var}}$** — the **variance strike**, set at inception so the swap has zero PV.

Sign convention: the **buyer** of variance receives the payoff (long realized vol), the **seller** pays it (short realized vol).

#### Why It's Pure Vol Exposure (The Magic)

The key fact: a variance swap can be **statically replicated** by holding a portfolio of European options. The static portfolio is hedged by holding it; no dynamic rebalancing is needed for the vega.

The replication uses Carr-Madan's log-contract identity. For any $S_T$:

$$
\ln(S_T / F) = \frac{S_T - F}{F} - \int_0^F \frac{(K - S_T)^+}{K^2} dK - \int_F^\infty \frac{(S_T - K)^+}{K^2} dK
$$

Integrate the dynamics — Itô's lemma on $\ln S_t$ produces $-\tfrac{1}{2}\int_0^T \sigma_t^2 dt$ — and you find that the realized variance is replicable as a portfolio of puts (struck below forward) and calls (struck above forward), each weighted by $1/K^2$:

$$
K_{\text{var}} = \frac{2}{T} \left[ \int_0^F \frac{P(K)}{K^2} dK + \int_F^\infty \frac{C(K)}{K^2} dK \right]
$$

where $P(K)$ and $C(K)$ are European put and call prices, $F$ is the forward.

Two facts to internalize from that formula:

1. **The fair strike is a weighted sum of *all* OTM option prices.** No model needed beyond no-arbitrage; you read it directly off the option market.

2. **The weight is $1/K^2$.** OTM options get *more* weight than ATM options — a deep OTM put or call has a small price but a large $1/K^2$ multiplier. This is why variance swaps are so sensitive to **tail behavior** of the smile, and why a tail-event (Vol-mageddon, March 2020) blows out variance-swap P&L.

#### Why "Constant Vega" — Linearity in Variance

Look at the payoff $\sigma_{\text{realized}}^2 - K_{\text{var}}$. It's **linear** in $\sigma^2$. So $\partial V / \partial \sigma^2 = N_{\text{var}}$, a *constant*.

Compare a vanilla option, where $\partial V / \partial \sigma$ depends on spot, time, and the current vol level — vega is a moving target you have to manage. A variance swap's vega doesn't move; the position doesn't need to be rebalanced.

(One subtlety: vega in *vol* (not variance) is $\partial V / \partial \sigma = 2 \sigma \cdot N_{\text{var}}$ evaluated at the prevailing vol level — so it scales with the level of vol. But for incremental vol moves, the variance-swap exposure is much cleaner than any option-based proxy.)

#### Worked Example

Setup: long USD 1 M variance notional, $K_{\text{var}}$ struck at $0.20^2 = 0.04$ (i.e., 20-vol squared), realized vol over the life turns out to be 25-vol ($\sigma_{\text{realized}}^2 = 0.0625$).

Payoff:

$$
\text{Payoff} = 1{,}000{,}000 \cdot (0.0625 - 0.04) = 1{,}000{,}000 \cdot 0.0225 = \text{USD } 22{,}500
$$

Sanity check: **realized minus strike** in vol-points-squared, multiplied by variance notional. The 5-vol-point realized excess (25 vs 20) gives roughly $2 K_{\text{vol}} \cdot 5\text{-vol} = 2 \cdot 0.20 \cdot 0.05 = 0.02$ per dollar of variance notional, i.e., USD 20 K — close to USD 22.5 K (the difference is the convexity of squaring).

#### The Vol Swap and Its Convexity Adjustment

A close cousin: the **volatility swap**, which pays $N_{\text{vol}} \cdot (\sigma_{\text{realized}} - K_{\text{vol}})$ — *vol*, not *variance*. Cleaner accounting (linear in vol, not vol-squared) but with a catch: there is **no static replication** because $\sigma = \sqrt{\sigma^2}$ is not linear in option prices.

By Jensen's inequality, $\mathbb E[\sqrt{X}] \le \sqrt{\mathbb E[X]}$, so the fair vol strike is *strictly below* the square root of the variance strike:

$$
K_{\text{vol}} \approx \sqrt{K_{\text{var}}} - \frac{\mathrm{Var}(\sigma_{\text{realized}}^2)}{8 K_{\text{var}}^{3/2}}
$$

This **convexity adjustment** is one of the few formulas where Jensen's inequality has a directly tradable interpretation. Magnitude: 0.5-2 vol points typically.

#### Where Variance Swaps Live in Production

- **Pure vol expression.** The cleanest "long vol" or "short vol" position; no delta to manage, no rehedging.

- **Vega hedging on big books.** Easier to hedge a large book's vega with one variance swap than with a portfolio of vanillas.

- **Dispersion trading.** Long index variance, short single-name variance (or reverse). The structure is *additive in variance space*, so dispersion has clean math when expressed via variance swaps.

- **Correlation trading.** Implied correlation $\rho_{\text{imp}} \approx \sigma_{\text{index}}^2 / \sum w_i^2 \sigma_i^2$ is a function of variance swap rates — so you can express a correlation view via a basket of variance swaps without any single-name option exposure.

- **What they're NOT used for**: retail flow (too institutional), products requiring exact static replication when only a few strikes trade liquidly (then you accept some basis risk), or markets without a deep listed-option strip.

#### Common Pitfalls

1. **Confusing variance and vol notional.** Conventions vary. A USD 100 K vega notional is roughly USD 100 K / $(2 \sigma)$ of variance notional; getting this wrong is a 5-vol-point quoting error.

2. **Tail-strike replication problems.** The $1/K^2$ weighting wants strikes from $0$ to $\infty$. Real markets have a cutoff (lowest listed put, highest listed call). Below/above those cutoffs you have **truncation error**, which gets exposed by tail moves.

3. **Realized variance computation conventions.** Daily closes vs intraday, log-returns vs simple returns, business-day vs calendar-day annualization — every desk has its own convention. The contract documentation rules.

4. **Discrete vs continuous monitoring.** The static replication assumes continuous monitoring; daily monitoring introduces a small bias ("discretization bias") usually folded into pricing.

#### Memory Hooks

> Variance swap = portfolio of $1/K^2$-weighted OTM options. Static replication, no model needed.

> Linear in $\sigma^2 \Rightarrow$ constant vega in variance terms. The cleanest possible vol exposure.

> Vol swap convexity adjustment: $K_{\text{vol}} \lt \sqrt{K_{\text{var}}}$ by a correction term. Jensen says $\mathbb E[\sqrt{X}] \le \sqrt{\mathbb E[X]}$.

**Difficulty**: Senior (vol trading standard; common in vol-trader and vol-research interviews).

**Follow-up questions**:

- **Q**: Why does the replication formula have $1/K^2$ weighting?  
  **A**: It comes from the **Carr-Madan log-contract** identity: $\ln(S_T)$ can be expanded as a payoff that's linear in spot plus a $1/K^2$-weighted basket of OTM puts and calls. Itô's lemma on $\ln S_t$ contributes $-\tfrac{1}{2} \sigma_t^2 dt$ — exactly the realized variance, with the wrong sign — so realized variance equals (forward-paying minus log-contract), and the log-contract has a $1/K^2$ replication. Intuition: deep OTM options pay off only on tail moves, and a tail move contributes a *large* squared return, so they get extra weight.

- **Q**: Variance swap vs delta-hedged straddle — what's the difference?  
  **A**: **Straddle (delta-hedged)**: P&L is gamma rent on $(\Delta S)^2$, but gamma itself depends on $S$, $\sigma$, $T$ — so the rent is path-dependent and rehedging-cost-dependent. **Variance swap**: P&L is *exactly* realized variance minus strike — no path dependence, no rehedging, no gamma noise. The variance swap is what a delta-hedged straddle *aspires* to be in the limit of continuous rehedging and a flat surface; in reality, the variance swap is much cleaner.

- **Q**: How do dealers hedge a short variance-swap position?  
  **A**: Two complementary approaches. (1) **Static**: buy a $1/K^2$-weighted strip of OTM puts and calls (the Carr-Madan replication). This kills the vega exposure structurally, and the only residual is discretization and truncation error. (2) **Dynamic**: hold the static option strip, plus delta-hedge those vanillas dynamically to capture the realized gamma rent. The static piece does the heavy lifting; dynamic adjustment refines the hedge.

- **Q**: Why is there a convexity adjustment for vol swaps but not variance swaps?  
  **A**: Variance swap payoff is **linear** in $\sigma^2$ (which is what option prices linearly span), so its fair strike is just the no-arbitrage expectation $\mathbb E^{\mathbb Q}[\sigma_{\text{realized}}^2]$ — no convexity. Vol swap payoff is **concave** in $\sigma^2$ (since $\sqrt{\cdot}$ is concave), so by Jensen $\mathbb E[\sqrt{\sigma^2}] \le \sqrt{\mathbb E[\sigma^2]} = \sqrt{K_{\text{var}}}$, and the fair vol strike is correspondingly **lower**. The gap, $\sqrt{K_{\text{var}}} - K_{\text{vol}}$, is the **convexity adjustment**, and it grows with the vol of vol.

**Related**: [Volatility swaps](#interview-vol-swap), [VIX](#interview-vix), [Realized vol](#interview-realized-vol), [Vega](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

## §43.d Execution {#section-43-d-execution}

### 43.9 Optimal Hedging Frequency {#interview-optimal-hedging}

| Field | Value |
| --- | --- |
| Family | Execution — Hedging Frequency |
| Phase | P6 (Medium-High) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.2: Delta Hedging in Practice](ch12_option_greeks_hedging_strategies.md#section-12-2-delta-hedging-in-practice), [Ch 26, §26.2: Hedging Frequency vs Cost](ch26_hedging_backtests_execution.md#section-262-hedging-frequency-vs-cost-trade-offs-6) |

#### The Core Question

You sold a vanilla call. Black-Scholes tells you to delta-hedge **continuously** — but that's an idealized limit. In reality, every rehedge costs money (bid-ask spread, market impact, exchange fees). Hedging too often makes tracking tight but transaction costs eat the premium; hedging too rarely saves on costs but lets unhedged gamma exposure pile up.

**Optimal hedging frequency** is the answer to this trade-off — and the question is one of the most-asked practical interview questions for derivatives traders, because every desk faces it every day.

#### The Trade-Off — Two Costs in Tension

Decompose total cost over the life of the hedge:

- **Hedging error (tracking risk)**: between rehedges, gamma exposure produces P&L variance proportional to $\Gamma^2 S^4 \sigma^4 (\Delta t)^2$ on each interval. Over the hedge's life, this scales like $\Gamma^2 S^4 \sigma^4 \cdot T \cdot \Delta t$.

- **Transaction costs**: $\sim c \cdot |\Delta\delta| \cdot S$ per rebalance, summed over the number of rebalances. Number of rebalances $\sim T / \Delta t$, and per-step delta change $|\Delta\delta| \sim \Gamma S \sigma \sqrt{\Delta t}$. So total cost scales like $c \Gamma S^2 \sigma \cdot T / \sqrt{\Delta t}$.

Risk grows with $\Delta t$; cost shrinks with $\Delta t$. The optimum balances them.

#### The Square-Root Formula

Setting the marginal cost equal to the marginal risk and solving (Leland 1985, Whalley-Wilmott 1993, Toft 1996), the optimal interval between rehedges is:

$$
\Delta t^\ast \approx \sqrt{\frac{2 c}{\Gamma S^2 \sigma^2}}
$$

where $c$ is the proportional transaction cost per trade.

Read the formula:

- **$c$ up** $\Rightarrow$ $\Delta t^\ast$ up. More expensive hedging $\Rightarrow$ rebalance less often.

- **$\Gamma$ up** $\Rightarrow$ $\Delta t^\ast$ down. More convexity $\Rightarrow$ rebalance more often (gamma risk piles up faster).

- **$\sigma$ up** $\Rightarrow$ $\Delta t^\ast$ down. Higher vol $\Rightarrow$ delta drifts faster $\Rightarrow$ rebalance more often.

- **$S$ up** $\Rightarrow$ $\Delta t^\ast$ down. More dollar-gamma per unit move $\Rightarrow$ rebalance more often.

The square-root scaling matters: doubling costs only increases the optimal interval by $\sqrt{2}$, not $2$. So even highly liquid books (low $c$) shouldn't rehedge continuously — there's always *some* optimal interval.

#### Worked Example

ATM call on USD 100 stock, $\Gamma = 0.01$ (per dollar), $\sigma = 0.30$ (30 percent), transaction cost $c = 0.0001$ (1 bp proportional).

$$
\Delta t^\ast \approx \sqrt{\frac{2 \cdot 0.0001}{0.01 \cdot 100^2 \cdot 0.30^2}} = \sqrt{\frac{0.0002}{9}} \approx 0.0047 \text{ years}
$$

That's roughly $0.0047 \cdot 252 \approx 1.2$ trading days — **rehedge approximately daily**. Standard interview answer.

If costs were 10x higher ($c = 0.001$, 10 bps), $\Delta t^\ast$ scales by $\sqrt{10} \approx 3.2$, so rehedge every $\sim 4$ days. Still surprisingly frequent — the square-root dampens the cost sensitivity.

#### Time-Based vs Tolerance-Based Rehedging

The square-root formula gives a *time* interval, but in production, traders often use **delta tolerance** instead:

- **Time-based**: rehedge every $\Delta t^\ast$ regardless of where delta is.

- **Tolerance-based**: rehedge whenever $|\Delta_{\text{actual}} - \Delta_{\text{target}}| \gt \epsilon$, regardless of clock.

Tolerance-based has practical advantages:

- Adapts to **realized** vol — high-vol days trigger more rehedges automatically; quiet days save costs.
- Captures **path-dependent** gamma exposure (a fast move forces an immediate rehedge).

The downside: it can be gamed by adverse selection (a directional move triggers your rebalance right at the worst price).

Most production setups use a **hybrid**: rehedge whenever **either** (a) time interval $\Delta t^\ast$ has passed **or** (b) tolerance breached.

#### Beyond the Quadratic — Utility-Based Hedging

The square-root formula is a **mean-variance** result: balance expected cost against P&L variance. More sophisticated frameworks add **risk aversion**:

- **CARA utility hedging** (Hodges-Neuberger, 1989): maximize expected utility under exponential utility. The optimal hedge band depends on the trader's risk-aversion parameter.

- **Jump-aware hedging**: in a jump-diffusion model, frequent rehedging doesn't reduce jump-driven P&L variance (jumps are unhedgeable in a single asset). Optimal rule is to rehedge less, and complement with options to hedge tail risk.

These advanced frameworks are research-paper material; the square-root formula is the trader's heuristic.

#### Common Pitfalls

1. **Ignoring asymmetric costs.** Buying and selling don't cost the same in real markets; a one-sided spread (e.g., always selling delta to hedge a short call) systematically eats more cost than the symmetric formula suggests.

2. **Ignoring gamma's time-and-spot dependence.** $\Gamma$ is large near ATM and near expiry, small for OTM and long-dated. Using a single $\Gamma$ throughout the option's life over-hedges deep ITM/OTM regions and under-hedges ATM-near-expiry.

3. **Forgetting financing costs.** The hedge position requires capital. For long-dated options, financing the underlying (or futures rolling) is a non-trivial drag. Some optimal-frequency formulas extend to include this.

4. **Treating tolerance as a free parameter.** In tolerance-based hedging, $\epsilon$ should itself be derived from the cost-vs-risk trade-off — typically $\epsilon \sim \Gamma S \sigma \sqrt{\Delta t^\ast}$.

#### Memory Hooks

> Cost up $\Rightarrow$ rehedge less often (slowly: square root). Vol up $\Rightarrow$ rehedge more often (slowly: square root).

> ATM short-dated options: rehedge daily or intraday. OTM long-dated: weekly or less.

> Production: tolerance-based or hybrid; pure time-based is rare on real desks.

**Difficulty**: Mid (practical hedging; common in trader and quant developer interviews).

**Follow-up questions**:

- **Q**: How does jump risk change the optimal frequency?  
  **A**: Frequent rehedging only reduces *diffusion* P&L variance — it cannot capture jumps because jumps happen between rebalances no matter how often you rebalance. So when jump risk is material (earnings, central-bank meetings, single-name-event books), the optimal *diffusion* frequency stays roughly the same, but the marginal value of rehedging falls (jumps dominate the residual variance). Best practice: combine moderate-frequency delta hedging with **OTM-option overlays** to cap tail loss from jumps.

- **Q**: Why is the answer "rehedge daily" so often quoted?  
  **A**: Because the square-root formula plus typical liquid-equity inputs (1-2 bps cost, 20-30 percent vol, ATM gamma) gives $\Delta t^\ast$ in the range of half-a-day to two days. Round to "daily" and that's a robust answer for ATM short-dated vanillas. For thinly traded names or wider spreads, rehedge weekly; for very liquid futures-based hedges, intraday is sometimes optimal. The point is that the formula has a *closed form* — you don't have to memorize "daily," you can derive it.

- **Q**: Time-based vs tolerance-based — when do you prefer which?  
  **A**: **Time-based** (rehedge at fixed intervals): predictable cost, easy to schedule, easy to audit. Best when costs and gamma are roughly stable. **Tolerance-based** (rehedge when delta drifts out of band): adaptive — auto-throttles in quiet markets, auto-accelerates in volatile ones. Best when gamma is large (drift fast) and vol is regime-shifting. **Hybrid** (rehedge on either trigger) is the production standard for vanilla books.

- **Q**: How does this scale up to a real options book?  
  **A**: A single-option formula gives the *single-option* answer; a real book has many positions whose deltas can offset. The right object is the **net book gamma**, with rehedge based on net delta tolerance. This usually means a book rehedges **less often per trade** than a stand-alone option would suggest, because internal offsets reduce the net dollar-gamma. The savings can be material — half or more of the per-position transaction costs, depending on the book's structure.

**Related**: [Transaction costs](#interview-transaction-costs), [Delta hedging](ch36_interview_black_scholes_greeks.md#interview-delta-hedging), [Gamma](ch36_interview_black_scholes_greeks.md#interview-greeks), [Execution](#interview-market-making)

---

<a id="interview-market-impact"></a>
### 43.10 Explain Transaction Costs and Optimal Hedging Frequency {#interview-transaction-costs}

| Field | Value |
| --- | --- |
| Family | Execution — Transaction Costs |
| Phase | P6 (Medium-High) |
| Difficulty | Senior |
| Deep dive | [Ch 12, §12.2: Delta Hedging in Practice](ch12_option_greeks_hedging_strategies.md#section-12-2-delta-hedging-in-practice), [Ch 26, §26.3: Execution for Hedges](ch26_hedging_backtests_execution.md#section-263-almgren-chriss-execution-for-hedges-8-) |

#### The Core Question

The Black-Scholes model assumes hedging is **free**. Reality: every trade pays some cost — bid-ask spread, market impact, exchange fees, slippage. These costs shape how a real desk actually executes its hedges, and they're the difference between the textbook P&L and the realized P&L.

Q43.9 covered the *frequency* question (how often to rehedge given a single cost number $c$). This question goes deeper: **what is $c$ actually made of?**, **how do you measure each component?**, and **how do you mitigate them?**

#### The Five Costs of a Hedge Trade

Real-world transaction cost decomposes into five layers, in roughly decreasing order of magnitude for a vanilla equity hedge:

1. **Bid-ask spread (~1-10 bps for liquid stocks).** The biggest line for most rehedge sizes. Half the spread is paid on every market-order trade — that's the visible cost. For very small orders, this dominates.

2. **Market impact (5-100+ bps for large orders).** Your buying *moves* the price up; your selling moves it down. The temporary impact reverts; the permanent impact doesn't. Almgren-Chriss models this as a $\sqrt{\text{order size}}$ effect for institutional sizes.

3. **Exchange / clearing fees (sub-bp).** Per-share or per-trade fees from exchanges and clearinghouses. Negligible for most book sizes; matters for very-high-frequency strategies.

4. **Funding / financing costs (regime-dependent, often a few bps annualized).** Holding the hedge has an overnight financing carry: long delta in stock means borrow cost; short delta means stock-loan rate. For options, this shows up as the rho component.

5. **Slippage (variable).** Difference between the price you saw on screen and the price you actually got. Caused by latency, partial fills, queue position. Largest for retail and slow-execution institutional orders; tiny for co-located market makers.

The rough total for a typical institutional equity hedge runs **5-50 bps per round-trip**, depending on size, urgency, and liquidity. For small retail orders, can be much higher; for HFTs, can be near zero.

#### The Cost-Risk Trade-Off Revisited

From Q43.9 we have $\Delta t^\ast \approx \sqrt{2c / (\Gamma S^2 \sigma^2)}$. The same formula tells us how the cost components feed in:

$$
c_{\text{total}} \approx \tfrac{1}{2}(\text{bid-ask spread}) + \text{market impact}(|\Delta\delta| \cdot S) + \text{fees} + \text{financing}
$$

The first two are dominant for typical hedges. They scale differently:

- **Bid-ask** is *proportional* to dollar volume traded.
- **Market impact** is *super-linear* in order size — a 10x bigger order costs more than 10x in impact.

This non-linearity is why **batching** (combining multiple option positions into one hedge trade) often saves money: a single big order *does* cost more than a small one, but typically much less than the sum of many small orders, because impact has fixed-overhead components.

#### Production Mitigation Strategies

Real desks use multiple tactics in combination:

1. **Tolerance-based rehedging.** Rehedge only when $|\Delta_{\text{actual}} - \Delta_{\text{target}}| \gt \epsilon$, not on a fixed clock. The threshold $\epsilon$ is often set as a fraction of the position's expected daily delta drift — e.g., $\epsilon = 0.5 \cdot \Gamma \cdot S \cdot \sigma \cdot \sqrt{1/252}$.

2. **Limit orders rather than market orders.** Place at the bid (for buys) or offer (for sells); pay zero spread if filled, but bear queue risk if not. Suitable for non-urgent hedges; urgent hedges (gamma scalping after a big move) take the spread.

3. **Internalization (cross client flow).** A market-making desk that simultaneously sees buy and sell orders can match them internally and avoid paying external spread on either side. This is one of the largest hidden cost-saves on options market making.

4. **Use futures instead of stock.** Equity index futures usually have **tighter spreads and lower impact** than the underlying basket. Beta-adjusted futures hedging is standard for index option books.

5. **Rebalance at close.** Concentrating hedges into the closing auction often gets cleaner fills (deepest liquidity, narrowest spreads) than midday. Trade-off: you accumulate intraday gamma risk waiting for the close.

6. **Algorithmic execution (TWAP / VWAP / participation).** Slice the rebalance over time to minimize impact. Standard for sizes large enough that single-order execution would move the market.

#### Worked Example — Cost of Hedging an ATM Call

Setup: 100 ATM contracts (= 10,000 share-equivalents) on a USD 100 stock, 30-day, $\sigma = 0.30$ (30 percent). Black-Scholes premium $\approx$ USD 343 per contract, so total premium $\approx$ USD 34,300. Delta drifts 5 percentage points per day on average (so daily rehedge of 5 shares per contract = 500 shares total). Bid-ask: USD 0.02 (2 bps). Market impact (small order): negligible.

Cost per rehedge $\approx$ 500 shares $\times$ USD 0.01 (half-spread) $=$ USD 5 per day. Over the 30-day life: about USD 150 total hedging cost — about **0.4 percent of premium**. A small but non-zero drag for a liquid name.

Now widen the spread to USD 1.00 (100 bps, illiquid name): cost per rehedge becomes USD 250, 30-day total is USD 7,500 — about **22 percent of premium**. Push to a 200 bps spread (stress regime, very illiquid book) and the figure crosses **40 percent of premium**. For deep-OTM short-dated options, where the *premium* itself is small, hedging costs can rival or exceed theoretical premium even at moderate spreads.

This is why traders price options *with* hedging cost baked in, not at theoretical Black-Scholes value — and why option spreads on illiquid names are systematically wider than BS alone implies.

#### Common Pitfalls

1. **Quoting "transaction cost" without specifying the components.** "1 bp transaction cost" could mean half-spread, full-spread, or impact-only — every interview should clarify.

2. **Forgetting that impact is non-linear.** A 100x bigger order does not cost 100x in impact — typically much more. This is what destroys naive scaling-up of small-order strategies.

3. **Ignoring the asymmetry.** Buying and selling don't cost the same — the side you're crossing matters. A market-maker quoting widely on one side has built-in asymmetry.

4. **Over-fitting to recent costs.** Spreads widen during volatility regimes; assuming today's spread for tomorrow's hedge is a frequent calibration error.

#### Memory Hooks

> Five sources: spread, impact, fees, financing, slippage. Spread + impact dominate for vanilla hedges.

> Impact scales like $\sqrt{\text{size}}$ — batch orders to save money.

> Production: tolerance-based, internalization, futures-over-stock, close-auction rebalance.

**Difficulty**: Senior (practical hedging; common in trader and quant developer interviews).

**Follow-up questions**:

- **Q**: What are the components of transaction cost, in priority order?  
  **A**: (1) **Bid-ask spread** — the main visible cost on every trade. Roughly 1-10 bps for liquid stocks; wider for illiquid. (2) **Market impact** — the price moves *because* you trade. For institutional sizes this can be larger than the spread; for HFT-size orders it's near zero. (3) **Exchange / clearing fees** — typically sub-bp, negligible for most hedges. (4) **Financing / borrow** — the carry on the hedge position; matters for overnight or longer horizons, especially for hard-to-borrow stocks. (5) **Slippage** — difference between expected and realized fill price; latency-driven.

- **Q**: Delta tolerance vs time-based rehedging — production preference?  
  **A**: Most desks use **hybrid** — rehedge whenever *either* a fixed time has elapsed *or* the delta tolerance has been breached. Pure time-based misses sudden large moves; pure tolerance-based wastes premium when things are quiet. The hybrid captures the best of both. The tolerance $\epsilon$ should be calibrated from the same cost-vs-risk trade-off that drives the time interval — typically $\epsilon \sim \Gamma S \sigma \sqrt{\Delta t^\ast}$, the expected delta drift over an optimal rehedge interval.

- **Q**: Concrete tactics to reduce hedging cost on a real options book?  
  **A**: (1) **Batch hedges across positions** — net delta first, then trade; saves on per-order overhead and impact. (2) **Use futures** for index hedges — they're cheaper per delta dollar than basket trading. (3) **Internalize client flow** — if your desk sees both sides, match internally and avoid paying external spread on either. (4) **Limit orders for non-urgent rebalances** — pay no spread, but accept queue risk. (5) **Rebalance at the close** — deepest liquidity, narrowest spreads in the day. (6) **Algorithmic execution** for large rebalances — slice with TWAP / VWAP / participation algos to minimize impact.

- **Q**: How does jump risk interact with optimal rehedging?  
  **A**: Frequent rehedging only reduces *diffusion* P&L variance — it cannot capture jumps because jumps occur between rebalances no matter how often you rebalance. So in markets with large gap risk (single-name event books, central-bank-meeting days), the diffusion-optimal rehedge frequency stays the same, but the *marginal value* of frequent rehedging falls (jumps dominate residual variance). The right response is to combine moderate-frequency delta hedging with **option-based tail hedges** (long OTM puts to cap the jump-down loss). Trying to delta-hedge tail risk by trading more often is a cost-loss without a risk-reduction benefit.

**Related**: [Delta hedging](ch36_interview_black_scholes_greeks.md#interview-delta), [Gamma](ch36_interview_black_scholes_greeks.md#interview-greeks), [Bid-ask](#interview-bid-ask), [Market impact](#interview-market-impact)

---

<a id="interview-adverse-selection"></a><a id="interview-bid-ask"></a><a id="interview-hft"></a>
### 43.11 Explain Market Making and Inventory Management {#interview-market-making}

| Field | Value |
| --- | --- |
| Family | Execution — Market Making |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 29, §29.6: Microstructure](ch29_cross_asset_survey.md#section-29-6-market-microstructure-desk-operations-2-3-pages) |

#### The Core Question

A market maker continuously quotes **both a bid and an ask** on a security, standing ready to buy at the bid or sell at the ask. The business model looks simple — earn the spread on every round-trip — but two problems make it hard:

1. **Inventory risk**: when you buy at the bid, you now hold inventory that can move against you before you can sell.

2. **Adverse selection**: the people who *most* want to trade with your quote often know something you don't.

The interview question tests your understanding of both, and how a market maker actually manages them.

#### The Business Model — Spread Capture

Quote a symmetric two-sided market: **bid** $B$, **ask** $A$, with **mid** $M = (A + B)/2$ and **spread** $A - B$.

The fantasy round-trip:

- Time 1: a buyer hits your ask, you sell at $A$.
- Time 2: a seller hits your bid, you buy at $B$.
- Inventory net to zero, you book $A - B$ of P&L per share.

The reality has two failure modes that destroy the fantasy.

#### Failure Mode 1 — Inventory Drift

Reality: order flow is **not symmetric**. Often you buy ten times before you sell, or vice versa. Now you hold 1000 shares of inventory, and the next news event determines your P&L. You have **directional risk** that you didn't want.

**The mitigation: quote skewing.** Move both bid and ask in the direction that *discourages* the unwanted side and *encourages* the wanted side:

- **Long inventory** $\Rightarrow$ shift the **mid** down: lower the bid (fewer counterparties sell to you, so you stop adding to your long), lower the ask (more buyers lift your offer, so you offload inventory).
- **Short inventory** $\Rightarrow$ shift the **mid** up: raise the bid (more counterparties sell to you — exactly what you need, since you must buy to cover), raise the ask (fewer buyers hit your offer, so you stop adding to your short).

The textbook (Avellaneda-Stoikov, 2008) prescribes a quote skew proportional to inventory and to the trader's risk aversion:

$$
\text{mid}_{\text{quoted}} = M_{\text{fair}} - \gamma \sigma^2 (T - t) \cdot q
$$

where $q$ is current inventory, $\gamma$ is risk-aversion, $\sigma$ is the asset vol, and $T - t$ is time horizon. Bigger inventory $\Rightarrow$ bigger shift. Higher vol or longer horizon $\Rightarrow$ bigger shift.

#### Failure Mode 2 — Adverse Selection

Reality: the people who *most want* to trade against you often know something. An "informed trader" who knows the stock is about to jump up will hit your ask aggressively; you sell, and the price moves up against you. You took the spread but lost much more on the position.

The mitigation: **wider spread when informed flow is suspected.** This compensates for the asymmetric risk against informed counterparties.

Detecting informed flow is its own subfield:

- **VPIN** (Volume-synchronized Probability of Informed Trading): a real-time metric that increases when buy or sell pressure is one-sided.

- **Order size**: large orders are more often informed (institutional rather than retail).

- **Order speed / timing**: orders right before news are more often informed.

- **Pin risk on options expiry**: a counterparty hitting your bid/ask for options near a specific strike right before expiry is often *very* informed about the underlying's terminal value.

When toxicity is detected, the market maker **widens the spread**, **reduces quote size**, or **stops quoting** entirely until conditions normalize.

#### The Optimal Spread (In a Toy Model)

In the simplest setup, the optimal symmetric half-spread $\delta$ balances:

- **Wider** $\delta$: more profit per filled trade, fewer fills (reduces volume).
- **Narrower** $\delta$: more volume, less profit per trade, more inventory accumulation, more adverse selection exposure.

The Avellaneda-Stoikov closed form for the optimal spread, for a market maker maximizing terminal utility under exponential utility:

$$
\delta^\ast \approx \tfrac{1}{2} \gamma \sigma^2 (T - t) + \tfrac{1}{\gamma} \ln(1 + \gamma / \kappa)
$$

where $\kappa$ is the order-arrival intensity parameter. The first term is the **inventory risk premium** (you charge more for taking on more risk); the second is the **flow-vs-spread trade-off** (wider spread $\Rightarrow$ less flow, computed via the order-arrival assumption).

#### Worked Example — Skewing Quotes Around Inventory

Stock fair value $M$ at USD 100, baseline spread USD 1 (so bid USD 99.50, ask USD 100.50).

- **Inventory zero**: quote (USD 99.50 / USD 100.50). Symmetric.

- **Long 1000 shares** (you want to sell): skew mid down by, say, USD 0.50.

  - New bid: USD 99.00 (don't want more buys, less attractive to sellers).
  - New ask: USD 100.00 (more attractive to buyers; encourage selling).

- **Detected adverse flow** (large institutional buy orders incoming): widen spread to USD 1.50.

  - New bid: USD 99.25, new ask: USD 100.75. Your fair-value mid is unchanged, but you charge a fatter spread to compensate for expected losses against informed traders.

#### Where Market Making Lives in Production

- **HFT equity market making.** Top-of-book quoting at sub-millisecond latencies, profit from rebates plus spread, micro-managed inventory.

- **Options market making.** Multi-dimensional (strike, expiry, smile) — much harder than equities. Greek-driven inventory management; pin risk near expiry.

- **Bond / FX dealer markets.** Wider spreads, less central-limit-order-book activity, more bilateral RFQ flow. Same principles, very different microstructure.

- **Internalization desks.** Brokers who match client buy orders with client sell orders avoid public-market spread on both sides; this is one of the largest profit centers in retail brokerage.

#### Common Pitfalls

1. **Confusing inventory skew and spread widening.** *Skew* shifts the mid (asymmetric quotes); *widening* increases the spread (symmetric around mid). Different responses to different problems.

2. **Believing market making is risk-free.** It isn't — gross margins are thin, and one big adverse-selection event (or a fat-finger trade) can wipe out months of P&L.

3. **Ignoring the queue.** In a CLOB, *which* of multiple orders at your price level fills first depends on time priority. A market maker who's slower to refresh quotes after a price move ends up with stale quotes — a primary source of adverse selection.

4. **Applying equity-market-making intuition to options.** Options market making has its own taxonomy (vega risk, smile risk, pin risk, gamma scalping); naïve translation of equity heuristics fails.

#### Memory Hooks

> Two problems: inventory drift (mitigate by skewing mid), adverse selection (mitigate by widening spread).

> Quote skew $\propto$ inventory $\times$ vol-squared $\times$ remaining time $\times$ risk aversion. Avellaneda-Stoikov.

> Wider when toxic flow detected; narrower when symmetric retail flow. Spread = price of providing liquidity.

**Difficulty**: Mid (microstructure topic; common in market-making and execution interviews).

**Follow-up questions**:

- **Q**: How do you detect informed flow in real time?  
  **A**: Several signals, used in combination. (1) **VPIN** — Volume-synchronized Probability of Informed Trading; rising VPIN signals flow imbalance. (2) **Order size**: large orders relative to typical size are more often informed. (3) **Order timing**: orders clustered before news / earnings releases are more often informed. (4) **Cancel-to-fill ratio**: counterparties who hit and run (no cancels) are typically informed. (5) **Underlying-price-divergence on options**: someone aggressively trading an option whose implied is far from realized signals an informed view. Production market makers run all of these in real time and widen spread or pull quotes when toxicity rises.

- **Q**: What's the optimal inventory level for a market maker?  
  **A**: **Zero** — zero directional risk is the textbook ideal. In practice, market makers run a target inventory near zero with bands: a soft band where they start skewing aggressively, and a hard band where they stop quoting on the offending side until inventory normalizes. The size of the bands depends on the asset's vol, the desk's risk capital, and the realized toxicity of order flow. The reason zero isn't always achievable is that order flow is asymmetric — sometimes you accumulate inventory faster than you can offload it.

- **Q**: How do market makers actually make money?  
  **A**: Three streams, in roughly decreasing magnitude: (1) **Bid-ask spread capture** — the quoted edge times volume. The dominant source for slow-tape market makers. (2) **Maker-taker rebates** from exchanges — sub-bp rebates per share for providing liquidity. The dominant source for ultra-low-margin equity HFT. (3) **Adverse-selection-charged spread** — the spread compensates for *expected* losses to informed traders, but a well-calibrated market maker earns a positive expected value over flow as a whole. The precise mix varies by asset class and venue.

- **Q**: How is options market making different from stock market making?  
  **A**: Options are **multi-dimensional**: strike, expiry, vol, plus the underlying. Each of those is a separate inventory dimension. Greeks-based inventory management (delta, gamma, vega) is the natural framework. Plus options have **pin risk** (near-strike at expiry, the underlying's exact close determines who exercises), **gamma scalping** (you're paid to manage a long-gamma book by rehedging), and **smile dynamics** (a vol-surface change can mark your inventory P&L without any trade). Spreads tend to be wider per unit notional than equity spreads, but the management is much more complex.

**Related**: [Adverse selection](#interview-adverse-selection), [Pin risk](ch36_interview_black_scholes_greeks.md#interview-pin-risk), [Bid-ask spread](#interview-bid-ask), [HFT](#interview-hft)

---

## §43.e Desk Topics {#section-43-e-desk-topics}

<a id="interview-correlation-metrics"></a><a id="interview-index-options"></a><a id="interview-crisis"></a>
### 43.12 Explain Correlation Trading and Dispersion {#interview-correlation-trading}

| Field | Value |
| --- | --- |
| Family | Desk Topics — Correlation / Dispersion |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.5: Correlation Trading](ch29_cross_asset_survey.md#correlation-swaps) |

#### The Core Question

An equity index (SPX, EuroStoxx 50, Nikkei) is a basket of single names. So *index volatility* is mathematically a function of *single-name volatilities* and the *correlations* between them.

If implied correlation gets too high relative to where realized correlation will land, you can **sell index vol** and **buy single-name vol** — and profit when correlation comes in. This is called a **dispersion trade**, and it's the cleanest possible expression of a view on **correlation**.

The interview question tests two things: do you understand the index-vol decomposition, and do you understand why dispersion is a *short-correlation* position with **regime-shift risk**?

#### The Index-Vol Decomposition

For an index with weights $w_i$ on $n$ constituents, return $R_I = \sum_i w_i R_i$, and constituent vols $\sigma_i$, the **variance** of the index return is:

$$
\sigma_I^2 = \sum_i w_i^2 \sigma_i^2 + \sum_{i \ne j} w_i w_j \rho_{ij} \sigma_i \sigma_j
$$

Two terms:

- **Idiosyncratic**: $\sum_i w_i^2 \sigma_i^2$. The diagonal — independent of correlation.

- **Correlation-driven**: $\sum_{i \ne j} w_i w_j \rho_{ij} \sigma_i \sigma_j$. The off-diagonal — linear in average correlation.

Define an **average implied correlation** $\bar\rho$ as the value that makes the equation hold (assume all pairs equal for intuition):

$$
\sigma_I^2 \approx \sum_i w_i^2 \sigma_i^2 + \bar\rho \cdot \left(\left(\sum_i w_i \sigma_i\right)^2 - \sum_i w_i^2 \sigma_i^2 \right)
$$

This rearranges to give an explicit formula for $\bar\rho$ in terms of observed index and single-name vols — the **implied correlation index**.

#### The Dispersion Trade

**Long dispersion** (the most common direction):

- **Buy** variance swaps on a basket of constituents (notional $N$ each, weighted to match the index).
- **Sell** a variance swap on the index (notional $N$, scaled appropriately).

Payoff at maturity:

$$
\text{Payoff} \approx \sum_i w_i \cdot \sigma_{i, \text{realized}}^2 - \sigma_{I, \text{realized}}^2
$$

(Using a notional structure that makes this a clean "average single-name realized variance minus index realized variance" position.)

Substituting the index decomposition above:

$$
\text{Payoff} \approx (1 - \bar\rho_{\text{realized}}) \cdot \text{(off-diagonal term)}
$$

So the trade is **short correlation**: profitable when realized correlation comes in *lower* than implied correlation at trade inception.

#### Why Dispersion Has a Risk Premium (Why It "Works")

Two structural reasons traders observe a persistent edge for short-correlation (long-dispersion) positions:

1. **Hedging demand drives index-option prices.** Pension funds and institutional investors buy index puts to hedge their portfolios. This creates persistent **bid-side pressure on index vol** that does not have a matching demand on single-name vol. Result: implied index correlation runs above realized average correlation in calm regimes — exactly the inefficiency that dispersion trades arbitrage.

2. **Index variance has a tail-event premium.** Because index puts hedge crisis scenarios where everything moves together, they're priced with elevated implied vol that compensates for crisis correlation spikes. In normal times, that premium is unrealized — and harvested by the short-correlation position.

Trade-off: the harvested premium is exactly the price for taking the risk that a correlation spike *does* materialize. Dispersion is a "short-volatility-of-correlation" position structurally.

#### What Goes Wrong — Crisis Correlation Spike

In normal markets, single names move on idiosyncratic news (earnings, ratings, M&A). Correlations between names hover at moderate levels.

In a crisis (March 2020, October 2008, August 2007), **everything moves together** — sector flows reverse, deleveraging is uniform, "all correlations go to one." Index vol *converges to the weighted average single-name vol* rather than being well below it.

For a long-dispersion position, this is the **worst-case scenario**:

- Long single-name variance pays off (vols spike).
- Short index variance loses *more* (index vol spikes by even more, relative to where it was).
- Net: trade loses, often dramatically.

Most disasters in dispersion-trading hedge funds happen in crisis windows: the trade looks like a steady carry strategy in calm markets and then takes a 3-5 sigma loss when correlations regime-shift.

#### Worked Example

A 5-stock equally-weighted index ($w_i = 0.2$). Single-name vols all 30 percent ($\sigma_i = 0.3$). Implied (and assumed-realized at inception) pairwise correlation $\bar\rho_{\text{impl}} = 0.5$.

Implied index variance:

$$
\sigma_I^2 = 5 \cdot (0.2)^2 \cdot (0.3)^2 + 5 \cdot 4 \cdot (0.2)^2 \cdot 0.5 \cdot (0.3)^2 = 0.018 + 0.036 = 0.054
$$

So implied index vol $\sigma_I = \sqrt{0.054} \approx 0.232$ (23 percent). Average single-name variance is $0.09$, so the implied dispersion gap is $0.09 - 0.054 = 0.036$ per unit notional — the long-dispersion **strike** $K$ is set here so the swap has zero PV at inception.

Now suppose realized correlation comes in at $0.9$ (crisis), with single-name vols unchanged:

$$
\sigma_I^2 = 0.018 + 5 \cdot 4 \cdot 0.04 \cdot 0.9 \cdot 0.09 = 0.018 + 0.0648 = 0.0828
$$

Realized index vol $\sigma_I \approx 0.288$ (29 percent). The realized dispersion gap collapses to $0.09 - 0.0828 = 0.0072$, well below the strike of $0.036$. **Long-dispersion P&L** $\approx 0.0072 - 0.036 = -0.0288$ per unit notional — a loss of nearly 3 cents on every dollar of notional, exactly when other risk-on positions are also stressed.

#### Variance Dispersion vs Volatility Dispersion

There are two ways to express the same view:

- **Variance dispersion**: trade variance swaps. Payoff is **linear in correlation** through the variance-decomposition identity above. Clean math, easy hedging.

- **Volatility dispersion**: trade vol swaps. Payoff is **non-linear in correlation** (because $\sigma = \sqrt{\sigma^2}$ is concave). Messier math.

The market predominantly trades **variance dispersion** — both for the cleaner mathematical structure and for the static replicability of variance swaps.

#### Where Dispersion Lives in Production

- **Equity vol funds.** Dispersion is one of the canonical equity-vol strategies — paid for taking correlation risk, structurally short the index-vol-versus-singles spread.

- **Index options market making.** Index options market makers naturally accumulate inventory that's similar to a one-sided dispersion trade; understanding dispersion is essential for managing that book.

- **Tail hedging programs.** "Long correlation" via long-index-short-singles is a tail-hedging position — it pays off in crisis. Some institutional investors put this on as overlay.

- **What it's NOT for**: smooth carry strategies (it has fat tails), small accounts (notionals are large because the per-unit edge is small), or markets without a deep listed option strip on the constituents.

#### Common Pitfalls

1. **Notional matching.** "Long $N$ on each single name and short $N \cdot n$ on the index" is not always the right ratio — it depends on whether you're matching variance notionals, vega notionals, or weighted-average something. Mismatched notionals produce a trade that's not actually pure-correlation.

2. **Confusing implied and realized correlation.** Implied correlation is what's priced into option markets; realized correlation is what actually happens. Dispersion P&L is the difference. Mixing them up is a common interview error.

3. **Ignoring single-name liquidity.** Dispersion requires options on the constituents to be tradable. For broad-index dispersion (S&P 500 with 500 names), the lower-weight constituents may have illiquid option markets — material basis risk.

4. **Underestimating crisis correlation.** Mean-reversion of correlation is a common assumption that fails exactly when you need it not to. Calibrate dispersion sizing to a stress scenario, not the rolling average correlation.

#### Memory Hooks

> Index variance = idiosyncratic + correlation-driven. Dispersion isolates the second term.

> Long dispersion = short correlation. Profits when realized correlation is below implied.

> Crisis: correlations $\to 1$, index vol $\to$ average single-name vol. Long-dispersion takes a big loss exactly when other tail-risks materialize.

**Difficulty**: Senior (vol trading advanced; common in vol-fund and index-vol-trading interviews).

**Follow-up questions**:

- **Q**: Why does dispersion offer a risk premium?  
  **A**: Two compounding reasons. (1) **Hedging demand**: institutional buyers of index puts (pensions, insurance, market-neutral funds) bid up index vol relative to single-name vol — creating persistent implied-correlation overpricing in normal regimes. (2) **Tail-event premium**: index variance prices in the *possibility* of all-correlations-to-one events; in calm markets that premium is unrealized, and harvested by short-correlation positions. The premium is exactly the price for taking the risk that those tail events do materialize, when long-dispersion books take the worst-case loss.

- **Q**: What happens to dispersion in a crisis?  
  **A**: Correlations **spike toward 1**. All names move together, the off-diagonal correlation term in the index variance decomposition explodes, and index variance *outpaces* the rise in average single-name variance. A long-dispersion position (long singles, short index) takes a meaningful loss precisely when most other risk-on positions are also losing — making it a poor hedge to a broader market book and one of the textbook examples of a *negative-skew* strategy. Drawdowns can be 5-10x the rolling-Sharpe value of recent gains.

- **Q**: How do you hedge or limit risk on a dispersion trade?  
  **A**: Several layers. (1) **Position sizing** keyed to a crisis scenario, not normal-times correlation; size as if $\rho$ could go to 1 next month. (2) **Stop-loss** based on realized correlation breaching a threshold — exit the trade rather than ride out the regime shift. (3) **Long index puts** as tail overlay — small premium drag in calm markets, large payoff in the crisis exactly when the dispersion trade loses. (4) **Time-diversify** the entry — stagger trade initiations rather than putting on the whole notional at one correlation level. (5) **Liquid constituents only** — for sub-S&P-500 indices, restrict to the most-liquid 30-50 names.

- **Q**: Variance dispersion vs volatility dispersion — which does the market prefer?  
  **A**: **Variance dispersion**, by a wide margin. Two reasons. (1) Variance is **linear in correlation** through the decomposition formula, so the trade has a clean closed-form payoff that's easy to risk-manage and easy to hedge. Vol dispersion is non-linear (square-root) — messier risk. (2) Variance swaps have **static replication** through option strips (Carr-Madan); vol swaps need a model. Combining these, variance dispersion is the institutional standard.

**Related**: [Variance swaps](#interview-variance-swap), [Correlation](#interview-correlation-metrics), [Index options](#interview-index-options), [Crisis hedging](#interview-crisis)

---

### 43.13 Overnight Risk {#interview-overnight-risk}

| Field | Value |
| --- | --- |
| Family | Desk Topics — Overnight / Event Risk |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 26: Hedging, Backtests, Execution](ch26_hedging_backtests_execution.md) |

#### The Core Question

A trader closes their book delta-flat at Friday's bell. Monday morning, the futures gap up 3 percent on a weekend headline. Their book — supposedly hedged — is suddenly down by a noticeable amount.

**Where did the loss come from?** And **why couldn't it be hedged?**

This is the **overnight risk** question — the bundle of P&L exposures that accumulate between the close of one session and the open of the next, none of which can be fully hedged because the market is *closed*.

#### The Four Sources of Overnight P&L

Even on a "fully hedged" book, four distinct exposures bleed P&L overnight:

1. **Gamma** $\tfrac{1}{2} \Gamma (\Delta S)^2$. Delta-flat at close means *first-order* exposure is zero, but **second-order** convexity is not. Any overnight move $\Delta S$ produces a **quadratic** P&L from gamma — which can't be netted by a static delta hedge.

2. **Theta** $\Theta \cdot \Delta t$. Time decay accrues on **calendar days**, not trading days. So Friday-to-Monday is **three days of decay** (Sat + Sun + Mon), not one. Long-vol books pay this; short-vol books receive it.

3. **Vega / vanna / volga** from surface marks. Implied vol surface is re-marked at Monday's open. If the open vol is higher (or has a different smile), every position with vega exposure shifts in P&L — even with no spot move.

4. **Jump risk (gap risk)**. Brownian-motion models predict tiny moves over short intervals, but real markets gap. Earnings announcements, central-bank decisions, geopolitical shocks — all produce **discontinuous jumps** that no diffusion-based hedging can capture.

#### Worked Example — Friday Close to Monday Open

Setup: book is short 1000 ATM calls, delta-hedged at Friday close. $S = 100$, $\sigma = 0.30$ (30 percent), $T = 30$ days, gamma per option $\Gamma = 0.05$.

Total book gamma: $-50$ per share (short gamma). Theta gain: ~+USD 200 per calendar day (short-vol pays you to wait).

**Quiet weekend**: $\Delta S = 0$, no surface change. Theta receipt: 3 days times USD 200 per day equals USD +600. Net P&L: **USD +600**, all theta carry. The textbook outcome.

**Eventful weekend**: Monday open gaps to $S = 105$ ($\Delta S = +5$, 5 percent). Implied vol surface tightens at the front (typical for a relief-rally gap). 

- Gamma P&L: $-\tfrac{1}{2} \cdot 50 \cdot 5^2 = -\text{USD } 625$.
- Vega P&L (-USD 200 vega, vol drops 1 point): $+\text{USD } 200$.
- Theta gain: $+\text{USD } 600$.
- **Net: USD +175**, but with gamma loss now nearly killing the theta-vega gain.

**Bad gap weekend** ($\Delta S = -8$, 8 percent down with vol spike +3 points):

- Gamma P&L: $-\tfrac{1}{2} \cdot 50 \cdot 8^2 = -\text{USD } 1{,}600$.
- Vega P&L (vol up 3 points): $-\text{USD } 600$.
- Theta gain: $+\text{USD } 600$.
- **Net: USD -1,600**, several days of theta wiped out by one bad weekend.

This asymmetry — small gains on calm weekends, large losses on bad ones — is the structural risk of being **short overnight gamma**.

#### The Theta-Calendar-Day Convention (And Why It Matters)

Most pricing libraries calculate $\Theta$ as $\partial V / \partial t$ measured in *calendar* time. This means:

- **Monday $\to$ Tuesday**: 1 calendar day of decay.
- **Friday $\to$ Monday**: 3 calendar days of decay.
- **Around Christmas**: 4-5 calendar days over the holiday.

Some desks switch to a **business-day** convention for short-dated books, where weekends and holidays don't accrue theta. The argument is that the *informational* time-decay should match when traders can react, not the calendar.

Both conventions are defensible; what matters is **internal consistency**. A book using calendar theta and a hedge book using business-day theta produces unexplained P&L every Monday.

#### How Desks Manage Overnight Risk

Real-time overnight risk management combines several techniques:

1. **Trim gamma into the close.** If expected overnight $|\Delta S|$ is large (event ahead), reduce position size before the bell. The cost is foregone gamma rent on the calm tail; the benefit is bounded loss on the bad tail.

2. **Buy short-dated OTM wings around scheduled events.** For earnings, Fed meetings, ECB days: layered OTM put and call wings cap the worst-case overnight loss. The cost is the wing premium, paid every event.

3. **Reduce delta tolerance overnight.** Where intraday allows ±5 percent delta drift, overnight tightens to ±1 percent. Forces a more disciplined close-of-day hedge.

4. **Separate overnight VaR / stress limits** from intraday. Overnight VaR uses a fatter-tailed close-to-open distribution, often supplemented by a **gap-risk add-on** based on historical max overnight moves.

5. **Watch the close-to-open vol term structure**. The ratio of front-week to second-week implied vol carries information about expected event size; spikes in this ratio precede earnings and central-bank events.

#### Common Pitfalls

1. **Treating overnight as continuous time.** Brownian-motion intuition says variance scales with $\Delta t$; reality says overnight returns are **fatter-tailed** than the corresponding intraday vol times $\sqrt{\Delta t}$ would suggest. Using a continuous-time model to size overnight VaR understates tails.

2. **Forgetting weekend theta acceleration.** Friday's close-mark and Monday's open-mark differ by 3 days of theta on a calendar-day book. A short-vol position that "looked profitable" on Friday's screen has already been booked when Monday's mark hits.

3. **Underestimating event risk on small notional.** Even a small short-gamma position can produce large loss on a 5+ standard-deviation gap. Single-name short-vol books regularly experience 5-10 sigma overnight moves on earnings.

4. **Ignoring jump-driven smile re-mark.** A bad gap is usually accompanied by a vol surface re-pricing. Both effects compound: spot moves against your gamma, and vol spikes against your vega.

#### Memory Hooks

> Four sources: gamma on $(\Delta S)^2$, theta on calendar days, vega on surface re-mark, jumps on tail moves.

> Friday $\to$ Monday = 3 days of calendar theta. A short-gamma book pays for that comfort with worst-case gap risk.

> Manage overnight separately from intraday: tighter limits, dedicated VaR, event-specific wing hedges.

**Difficulty**: Mid (practical desk topic; common in trader and risk interviews).

**Follow-up questions**:

- **Q**: Why does theta hit harder over a weekend?  
  **A**: Most pricing libraries calculate $\Theta = \partial V / \partial t$ measured in **calendar time**, so Friday-to-Monday is **three days** of $\Theta$ accrual versus one day for a Tuesday-to-Wednesday roll. The Monday morning P&L print includes the full weekend decay. Some desks switch to a **business-day** convention for short-dated books to avoid mis-attributing the Monday drop, but the convention is desk-specific. The key is internal consistency between the position book and the hedge book.

- **Q**: How do you size an event hedge for earnings?  
  **A**: There is no single industry-standard formula. The common practitioner heuristic is to **back out the implied earnings move** from the ATM straddle (or the front-back vol term structure) — that's the market's view of the gap. Buy short-dated OTM wings sized to cap the worst-case gap above the implied move (e.g., wings struck at $\pm 1.5 \times$ the implied earnings move). Final sizing is set by the desk's existing gamma / vega exposures and overnight-VaR / stress-loss limits rather than by a closed-form rule.

- **Q**: How is overnight VaR different from intraday VaR?  
  **A**: **Distributional**: overnight returns have **fatter tails** than minute-bar returns scaled by $\sqrt{\Delta t}$. Overnight VaR computed from intraday volatility *understates* tail risk. **Event composition**: overnight includes scheduled events (earnings, central-bank, macro data) that don't occur intraday. Many desks compute a separate **gap-risk add-on**, often via stress scenarios rather than parametric VaR. **Regulatory**: FRTB and other frameworks treat overnight differently — some require a 10-day liquidity horizon for overnight risk, separate from the 1-day intraday number.

- **Q**: Why is overnight risk especially bad for short-vol books?  
  **A**: A short-gamma + short-vega book loses on **both** components of an overnight gap: (1) negative $\tfrac{1}{2} \Gamma (\Delta S)^2$ on the realized spot move (gamma loss), and (2) negative $\nu \cdot \Delta\sigma$ on the vol-surface re-pricing (vega loss when vol spikes). Both losses compound; there's no intraday hedging window to react. Meanwhile, long-vol books experience the *opposite* — they monetize gaps and surface re-marks. This is why "short vol" strategies look like cleanly carry-positive in calm markets and produce explosive drawdowns in crisis windows: the cumulative theta income is consumed by rare-but-large overnight gap losses.

**Related**: [Delta hedging](ch36_interview_black_scholes_greeks.md#interview-delta-hedging), [Optimal hedging frequency](#interview-optimal-hedging), [VaR with jumps](ch42_interview_risk_jumps_xva.md#interview-var-jumps), [P&L explain](#interview-pnl-explain)

---

### 43.14 Autocallable Structures {#interview-autocallables}

| Field | Value |
| --- | --- |
| Family | Desk Topics — Structured Products |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 29: Cross-Asset Survey](ch29_cross_asset_survey.md) |

#### The Core Question

Autocallables are the most-traded structured product in retail and private-bank channels in Europe and Asia. They look simple from the investor's side — *get an enhanced coupon as long as the market doesn't crash* — but on the dealer's side they pack the messiest higher-order Greek profile of any vanilla-derivative-based product.

The interview question tests whether you understand the **payoff structure**, the **economic position the investor takes** (and the mirror position the dealer takes), and **why the Greeks behave so badly** near the embedded barriers.

#### The Payoff Anatomy

A typical 5-year SPX autocall, monthly observations:

- **Coupon**: 8-12 percent annualized (the headline rate, often with a "memory" feature where missed coupons accrue).

- **Autocall barrier** (typically at 100 percent of initial spot): on each monthly observation, if spot is at or above the barrier, the note **redeems early** — investor gets back par plus accrued coupons, trade closes.

- **Knock-in (KI) barrier** (typically at 60-70 percent of initial spot): if $S$ ever drops below this level during the trade life, the **knock-in is activated** — meaning at maturity, the investor takes the downside.

- **Maturity payout** (if not autocalled and KI activated): investor takes the underlying's drawdown from the initial level $S_0$ — equivalently, the investor is structurally short a vanilla put struck at $S_0$ (initial spot), with a down-and-in trigger at the 60-70 percent KI barrier. (Some "softer" variants instead strike the put at the KI level itself, which caps the worst-case loss but pays a much lower coupon.)

In words: *"You earn a high coupon for as long as the market stays in a normal range. If it stays above the autocall barrier you get out early at par. If it crashes below the KI, you take the downside loss at maturity."*

#### The Investor Position (Economic Substance)

What is the investor *really* doing?

- **Long fixed coupon income** (the headline yield).
- **Short upside above autocall barrier** — the autocall caps gains.
- **Short downside below KI** — the KI activates a long-put position the investor is short.

Net: **investor is selling tail-risk insurance** to the dealer, in exchange for an above-market coupon.

In Greeks terms (from the *investor's* perspective):

- **Short vega** (a vol spike makes the embedded put more valuable, but the investor has sold the put).
- **Short skew** (steeper negative skew also raises the embedded put value).
- **Long correlation** (for worst-of baskets: a worst-of put is *more* valuable at low correlation, so the investor — short the put — *gains* when correlation rises; see below).

#### The Dealer Position (Mirror Image)

The dealer holds the mirror of the investor's exposures:

- **Long downside vol / vega** (long the embedded put).
- **Long skew** (longer-dated tail-risk hedging via OTM puts).
- **Short correlation** for worst-of structures (long the worst-of put, which gains when correlation drops).
- **Long short-dated barrier risk** near each autocall observation date.

But the actual **Greeks profile is non-monotonic** — that's what makes hedging hard. Specifically:

- **Vega is highly non-monotonic in spot** (dealer perspective). Far from any barrier, the position behaves like a long-vol exposure (long the embedded put). Near the **autocall** barrier, more vol means *higher probability of early redemption*, which *shortens* the trade life and *reduces* the put's option value — vega contracts and can flip sign locally. Near the **KI** barrier, more vol means *higher probability of KI activation*, sharply *increasing* the put's value — vega *spikes upward*. Same Greek, opposite directions, depending on which barrier you're near.

- **Gamma spikes at barriers**. A digital-like payoff at each observation date produces gamma spikes that are localized and large. The book has *huge* gamma right at the autocall and KI levels.

- **Vanna and volga dominate**. The crossed sensitivities to spot-and-vol moves (vanna) and to vol-of-vol (volga) are large because the barriers create sensitivity regions where smile dynamics matter as much as level dynamics.

#### Why Worst-of Adds Correlation Risk

Many autocallables are written on **worst-of baskets** (the minimum of 2-4 underlyings, e.g., SPX + EuroStoxx + Nikkei). The autocall and KI barriers apply to the *worst performer* of the basket.

This makes the structure **long correlation from the investor's side** (and short correlation from the dealer's side):

- Low correlation $\Rightarrow$ the worst performer drifts further below the average $\Rightarrow$ KI is more likely $\Rightarrow$ embedded put is worth more $\Rightarrow$ investor (short the put) loses, dealer (long the put) gains.

- High correlation $\Rightarrow$ all names move together $\Rightarrow$ worst-of looks more like a single-name or index $\Rightarrow$ KI is less likely $\Rightarrow$ embedded put is worth less $\Rightarrow$ investor gains, dealer loses.

So a worst-of autocall *buys correlation* for the investor. The dealer is **short correlation**: their correlation Greek loses when realized correlation **rises** — which is precisely what happens in crisis regimes when correlations spike toward 1, just as the rest of the dealer's book may also be stressed.

#### The Pricing Problem

Pricing autocallables requires a model that handles:

1. **Discrete barrier monitoring** (monthly observations, not continuous).
2. **Path dependence** (autocall trigger and KI both path-dependent).
3. **Realistic skew dynamics** (the embedded put's value is highly skew-sensitive).
4. **For worst-of**: realistic basket correlation dynamics.

Common production models:

- **Local Stochastic Volatility (LSV)**: combines local-vol's calibration to the smile with stoch-vol's smile dynamics. Standard for single-name and index autocalls.

- **Stochastic Local Volatility (SLV)**: similar idea, different parameterization. Used at some desks.

- **Multi-asset models with correlation skew**: for worst-of, the correlation surface itself has a "skew" — implied correlation rises in stress. Models that mark this separately are essential.

- **Monte Carlo, not PDE**: path-dependent payoffs with multiple barriers don't admit a clean PDE. Production engines use Monte Carlo with importance sampling near barriers.

#### The Hedging Problem

Hedging in production combines:

- **Static vanilla overlay**: a portfolio of European puts and call spreads that approximately replicates the smooth (non-barrier) part of the payoff.

- **Dynamic delta and vega rehedging**: daily, with intraday rehedge into events (earnings, central-bank meetings, observation dates).

- **Smile-aware re-marking**: when the vol surface changes, the static overlay's vega may not match the autocall's vega — requiring an update to the overlay.

- **Discrete digital problem**: at each observation date, if $S$ is right at the autocall barrier, delta is **unbounded** (digital payoff). Dealers spread the digital with a tight call spread (accepting basis risk) or accept the gap risk and trade through it.

This is one of the harder books to hedge in equity derivatives — even mature desks have material residuals after months of dynamic rehedging, especially in regime shifts.

#### Common Pitfalls

1. **Underestimating correlation skew on worst-of.** Implied correlation increases in stress; models calibrated only to ATM correlation systematically misprice worst-of autocallables in down markets.

2. **Treating the autocall as a vanilla early-exercise option.** It's not — autocall is *automatic* on the observation rule, not optional. The investor doesn't choose to exercise; the rule decides.

3. **Ignoring the "lifecycle" of Greeks.** A new autocall has very different Greeks from one that's three years in and approaching its KI. Books need lifecycle-aware risk reporting.

4. **Forgetting funding / discount risk.** Long-dated structures embed material rate risk; ignoring it during pricing produces a P&L hit when rates move.

#### Memory Hooks

> Autocall = early-redeem-at-par if above barrier on obs date; KI = downside-put-activation if drops below barrier.

> Investor position: long coupon, short upside, short downside-vol-and-skew. Dealer is the mirror.

> Worst-of adds short-correlation; vega/gamma profile is non-monotonic and barrier-driven. LSV-style model needed.

**Difficulty**: Senior (structured-products / exotics-trading topic; common in vol-trading and exotics-research interviews).

**Follow-up questions**:

- **Q**: Why is the dealer "short skew" on a long autocall position?  
  **A**: The investor's payoff is **concave** in the underlying — they give up upside (capped at coupon) and absorb downside below the KI. Replicating the dealer's mirror requires being **long OTM puts** (to hedge KI risk) financed by **short calls and short ATM vol** (to fund the put cost). This loads the dealer with **negative vega in the wings**: a steeper negative skew (where OTM puts are more expensive relative to ATM vol) prices the structure higher, exactly the position a "short skew" book has. So when actual market skew steepens, the dealer's mark-to-market position deteriorates — that's the structural exposure.

- **Q**: What is the discontinuous-payoff hedging problem at the autocall observation?  
  **A**: At each observation date, the autocall payoff has a **digital-like** structure: if spot is at or above the barrier the note redeems at par + coupon; if spot is below the barrier the note continues. That's a **discontinuous payoff in spot** at the observation moment — delta is unbounded right at the barrier, and small spot moves around the barrier produce huge P&L swings. Production solutions: (1) **call-spread the digital** (tight call spread approximating the digital, accepting basis risk that the spread's payoff doesn't exactly match the digital); (2) **accept the gap risk** and trade out of the position through the observation; (3) for liquid underlyings, use **micro-hedging right at the barrier** (sub-second-level delta adjustments). Discrete monitoring makes this strictly harder than a continuous barrier — there's no "flow over the barrier" averaging that smooths the digital.

- **Q**: Why does correlation matter so much for worst-of autocallables?  
  **A**: A worst-of pays on the **minimum** of $n$ underlyings. The probability that the worst falls below KI depends critically on the **joint distribution** of the underlyings — specifically on **correlation**. Lower correlation $\Rightarrow$ the worst performer drifts further below the average performer $\Rightarrow$ KI is more likely $\Rightarrow$ the embedded put is worth more (the dealer, who is long that put, gains; the investor, who is short, loses). Higher correlation $\Rightarrow$ all names move together $\Rightarrow$ worst-of behaves more like a single index $\Rightarrow$ KI is less likely $\Rightarrow$ the put is worth less (dealer loses, investor gains). So the dealer is **short correlation**: a correlation spike (often coincident with crisis, when the rest of the book is also stressed) is a P&L hit. Worse, this correlation risk is **non-linear and barrier-localized** — making it hard to hedge with a vanilla correlation swap.

- **Q**: What models are used to price autocallables in production?  
  **A**: The choice is desk- and product-specific. For single-name and index autocallables, **Local Stochastic Volatility (LSV)** is the standard — it calibrates to the vanilla vol surface (so the smooth part of the payoff prices correctly) while having stoch-vol-style dynamics for the skew (so the embedded put values move realistically when the surface changes). For **worst-of** structures, models extend with **correlation dynamics** — typically a Cholesky-decomposed multi-asset diffusion plus an extra factor for correlation skew. **Monte Carlo** is the engine because the payoff is path-dependent. The selection criterion across all options: the model must reprice vanillas and term-structure-of-skew jointly **without** re-calibration during the trade life — the cost of bad model is hedge slippage, paid every day for years.

**Related**: [Barrier options](ch41_interview_american_exotics.md#interview-barrier-options), [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna), [Volga](ch36_interview_black_scholes_greeks.md#interview-volga), [Correlation trading](#interview-correlation-trading)

---

## §43.f Performance {#section-43-f-performance}

<a id="interview-risk-adj"></a><a id="interview-sortino"></a><a id="interview-max-drawdown"></a><a id="interview-alpha"></a>
### 43.15 Explain Sharpe Ratio and Risk-Adjusted Returns {#interview-sharpe}

| Field | Value |
| --- | --- |
| Family | Performance — Sharpe / Risk-Adjusted |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Junior |
| Deep dive | [Ch 2, §2.5: Historical Volatility & Time Series Basics](ch02_statistical_foundations.md#section-2-5-historical-volatility-time-series-basics), [Ch 28, §28.3.9: Risk Budgeting & Capital Allocation](ch28_portfolio_risk_and_scenario_engine.md#section-28-3-9-risk-budgeting-capital-allocation) |

#### The Core Question

Two strategies both made 10 percent last year. One of them is *demonstrably better* than the other — but the headline number doesn't tell you which one.

The **Sharpe ratio** is the workhorse statistic for ranking returns by risk: how many units of return did you get per unit of volatility? It's the foundation of every risk-adjusted comparison in performance measurement, and it appears in nearly every interview that asks about strategies, hedge funds, or portfolio metrics.

But Sharpe is also one of the most-mis-applied numbers in finance. The interview question tests two things: (1) **the formula and interpretation**, and (2) **the limitations** that make it dangerous when used naively.

#### The Formula

$$
\text{Sharpe} = \frac{\mathbb E[R - R_f]}{\sigma(R)} = \frac{\text{excess return over risk-free}}{\text{volatility of returns}}
$$

where:

- **$R$** — the strategy's return (typically annualized).
- **$R_f$** — risk-free rate over the same period.
- **$\sigma(R)$** — standard deviation of the strategy's returns (typically annualized).

The numerator is **how much you beat cash** (the part of the return attributable to taking risk). The denominator is **how much risk you took** (measured as return volatility). The ratio is **return per unit of risk**.

#### Interpretation Bands (Heuristic)

| Sharpe | Meaning |
|---|---|
| $\lt 0$ | Losing money relative to cash. Skip. |
| $0$ to $0.5$ | Below typical equity-index baseline. |
| $0.5$ to $1.0$ | Around the long-run SPX baseline. |
| $1.0$ to $2.0$ | Institutional quality; well-run active strategy. |
| $2.0$ to $3.0$ | Excellent. Top hedge funds aim for the bottom of this range. |
| $\gt 3.0$ | Sustained $\gt 3$ Sharpe is rare and **suspicious** — investigate before believing. |

For reference: the SPX has delivered roughly 0.4-0.5 Sharpe over multi-decade horizons (around (8 percent - 2 percent) / 15 percent).

#### Worked Example

Strategy returns 15 percent annually with 10 percent annualized volatility. Risk-free 3 percent.

$$
\text{Sharpe} = \frac{0.15 - 0.03}{0.10} = \frac{0.12}{0.10} = 1.2
$$

Interpretation: 1.2 units of excess return for every unit of risk. Decent — better than most long-only strategies, weaker than top hedge funds.

#### The Annualization Trick

Sharpe is *unit-free* but the inputs (return, vol) must be annualized **consistently**. Common conventions:

- Daily returns $R_d$, annualize: $\mathbb E[R_d] \cdot 252$, $\sigma_d \cdot \sqrt{252}$, so Sharpe $= \mathbb E[R_d] \sqrt{252} / \sigma_d$.

- Monthly returns: same idea with 12 instead of 252.

The classical "Sharpe annualizes by $\sqrt{T}$" trick depends on **independent identically distributed** returns. If returns are autocorrelated, this $\sqrt{T}$ scaling **breaks** — see Limitation #2 below.

#### Why Sharpe Is Dangerous (Five Limitations)

This is the more important half of the interview.

##### 1. It Assumes Returns Are Roughly Normal

Standard deviation captures *symmetric* dispersion well. It captures **skew** and **kurtosis** terribly.

- A strategy with +1 percent daily returns most days but a single -30 percent day every two years can have a high Sharpe by mean / vol arithmetic.
- A symmetric long-vol strategy with the same mean and vol but no left tail looks identical by Sharpe.

These are wildly different strategies; Sharpe doesn't distinguish them. **Use Sortino, Calmar, or CVaR-based metrics for skewed strategies.**

##### 2. It's Distorted by Autocorrelation

The naive $\sqrt{T}$-annualization assumes IID returns. Real strategies often have:

- **Positive autocorrelation** (trend-following, mean-reversion that hasn't reverted yet) — *understates* the volatility, *inflates* Sharpe.

- **Smoothed valuations** in illiquid books (real estate, private credit) — same effect via stale marks.

Fix: use **Newey-West-corrected standard errors** for Sharpe ratio standard errors, or apply Lo's (2002) autocorrelation correction.

##### 3. It's Backward-Looking

Sharpe is computed on *past* returns. Past Sharpe is not a guarantee of future Sharpe — strategies can decay (alpha bleeds), regimes can change (carry-on-vol stops working in crisis), or the market structure can shift. **Compute and report standard errors and confidence intervals; don't quote a point estimate.**

##### 4. It Ignores Leverage

Sharpe is **scale-invariant** in leverage: a 1x strategy with Sharpe 1 has the same Sharpe as a 5x leveraged version of itself.

But the 5x version has 5x the drawdowns, 5x the volatility, and is 25x more likely to blow up against a margin limit. **Sharpe is necessary but not sufficient — pair it with max drawdown, leverage, and a tail metric.**

##### 5. It's Easy to Game

Selection bias (only show winners), survivorship bias (kill losers from the track record), backfill bias (start the track record after a good period), or returns-smoothing all produce inflated Sharpe. The "great" reported Sharpe can be 1.5x to 2x the *true* Sharpe in some sectors.

#### Sharpe-Family Cousins

When Sharpe falls short, try the appropriate cousin:

| Metric | Formula | Used When |
|---|---|---|
| **Sortino** | $(R - R_f) / \sigma_{\text{downside}}$ | Asymmetric returns; care about downside only |
| **Calmar** | Annual return / max drawdown | Concerned about worst loss, not vol |
| **Information Ratio** | $(R - R_{\text{bench}}) / \sigma(R - R_{\text{bench}})$ | Long-only managers vs benchmark |
| **Treynor** | $(R - R_f) / \beta$ | Diversified portfolio vs market beta |

Sortino is the most-cited Sharpe alternative for vol-selling and tail-strategy contexts.

#### When You See a Suspiciously High Sharpe

A reported Sharpe above 3 sustained over years should trigger a checklist:

1. **Is it leveraged?** A 3x leveraged 1.0-Sharpe strategy is still a 1.0-Sharpe strategy, even if the headline number gets re-quoted.

2. **Are returns autocorrelated or smoothed?** If yes, the *true* Sharpe is lower.

3. **What's the skew and kurtosis?** Negative skew + high kurtosis (the short-vol profile) means the headline Sharpe doesn't capture the tail.

4. **What's the max drawdown?** If the drawdown is much larger than expected for the headline volatility, returns are non-normal.

5. **What's the live track record?** Backtests dominated by survivorship and selection effects routinely show 3-5x the Sharpe of the live track record.

#### Memory Hooks

> Sharpe = (excess return) / (vol). Backward-looking, IID-assuming, leverage-invariant.

> High Sharpe + negative skew + fat tail = short-vol strategy. Sharpe lies; Sortino tells.

> Sustained Sharpe $\gt 3$ on a real money strategy is rare. When you see one, audit the inputs.

**Difficulty**: Junior (fundamental metric; appears in nearly every quant / portfolio interview).

**Follow-up questions**:

- **Q**: What is the Information Ratio and how is it different?  
  **A**: Information Ratio (IR) is the Sharpe ratio computed against a **benchmark** rather than cash: $\text{IR} = \mathbb E[R - R_{\text{bench}}] / \sigma(R - R_{\text{bench}})$. Used for **long-only active managers** evaluated against an index. The interpretation is *alpha per unit of tracking error*. A long-only manager beating SPX by 200 bps annually with 400 bps tracking error has IR = 0.5 — moderate. The denominator (tracking error) is often more stable than total volatility, so IR can be a more informative measure of skill than Sharpe for benchmarked products.

- **Q**: How do autocorrelation and smoothing distort Sharpe?  
  **A**: The standard "Sharpe annualizes by $\sqrt{T}$" formula assumes IID returns. Two failures of this assumption: (1) **Positive autocorrelation** — common in trend-following strategies and HFT — causes the realized rolling-window vol to *understate* the true return vol, *inflating* Sharpe. Mathematically, with autocorrelation $\rho$ between consecutive returns, the variance of $T$-period sum is $T \sigma^2 (1 + 2 \sum (1 - k/T) \rho_k)$, not $T \sigma^2$. (2) **Smoothing / stale marks** — common in private equity, real estate, distressed credit — produces the same effect because each reported return reflects partly the prior period. **Fix**: use **Newey-West**-corrected standard errors for the Sharpe estimate, or apply **Lo's (2002) autocorrelation adjustment**, which corrects $\sqrt{T}$ to a $T$-dependent factor.

- **Q**: What is a "realistic" maximum Sharpe?  
  **A**: There is no universal answer — Sharpe depends on horizon, strategy, leverage, return-measurement frequency, and market regime. **Rule of thumb**: sustained live Sharpe over multi-year periods above 2 is uncommon, above 3 is rare, above 4 is suspicious. When you see a high reported Sharpe, the right response is not to celebrate but to **audit the inputs**: leverage, autocorrelation/smoothing, selection / survivorship / backfill bias, and tail risk metrics (drawdown, skew, ES). The highest-Sharpe strategies in the academic literature are typically arbitrage strategies with capacity limits — i.e., they don't scale.

- **Q**: Why is Sharpe misleading for options strategies?  
  **A**: Many options strategies — especially **short-vol** strategies (sell straddles, sell strangles, sell variance swaps) — have high reported Sharpe (0.8 to 1.5 historically in calm regimes) but **deeply negative skew**. The return distribution looks like "small steady gains 95 percent of the time, large losses in the tail." Sharpe captures only the first two moments and is blind to the asymmetry — a strategy with reported Sharpe of 1.0 and 30 percent annual volatility might have a 1-in-20-year drawdown of 80 percent, while a symmetric strategy with the same Sharpe and vol has nothing comparable. **Use Sortino** (downside-only volatility) or **CVaR / max drawdown** to expose the asymmetry; Sharpe alone systematically over-rates these strategies.

**Related**: [Risk-adjusted returns](#interview-risk-adj), [Sortino](#interview-sortino), [Max drawdown](#interview-max-drawdown), [Alpha](#interview-alpha)

---

## References

- Hull, J., *Options, Futures, and Other Derivatives* — Hull-White, swaptions, IRS pricing, futures vs forwards convexity.
- Brigo, D. and Mercurio, F., *Interest Rate Models — Theory and Practice* — Vasicek, CIR, Hull-White, swaption Black model, T-forward measure.
- Andersen, L. and Piterbarg, V., *Interest Rate Modeling* (Vol I-III) — callable structures, Bermudan swaptions, autocallable / CLE pricing.
- Carr, P. and Madan, D., "Towards a Theory of Volatility Trading" — variance-swap replication via the log-contract.
- Avellaneda, M. and Stoikov, S., "High-Frequency Trading in a Limit Order Book" — market making and inventory management framework.
- Sharpe, W., "Mutual Fund Performance" (1966) and "The Sharpe Ratio" (1994) — original Sharpe ratio definition and revisions.

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 42](ch42_interview_risk_jumps_xva.md) | [Ch 33 Index →](ch33_interview_index.md)
