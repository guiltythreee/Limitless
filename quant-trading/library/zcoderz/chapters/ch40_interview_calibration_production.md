# Chapter 40: Calibration & Production Engineering — Interview Topics

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 39](ch39_interview_numerical_pde_transform.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 41 →](ch41_interview_american_exotics.md)

---

## Overview

This chapter collects the 17 interview topics that cover the **calibration and
production-engineering** side of a quant-developer job: the work of turning a
model into a daily process that fits market quotes, stays arbitrage-free, runs
on schedule, and remains auditable. It follows the numerical-methods chapters
(ch38, ch39) because most calibration work is built on top of MC, FDM, or
transform pricers.

Sub-sections (in study order):

- **(a) Calibration workflow** — the end-to-end pipeline (quotes →
  weighting → optimizer → arbitrage check → diagnostics → archive).
- **(b) Objective & weighting** — what "match the market" means and how
  to scale errors across strikes/maturities/spreads.
- **(c) Regularization & continuity** — keeping fits stable across
  noise, bounds, and day-to-day moves.
- **(d) Optimization workflow** — global vs local optimizers and how
  they combine in production.
- **(e) Arbitrage checks** — butterfly/calendar tests on the fitted
  surface (with a cross-link to ch37 for the surface-side perspective).
- **(f) Diagnostics & QA** — residual analysis and the daily QA
  checklist.
- **(g) Operational** — intraday recalibration, near-expiry pin risk
  from a calibration angle, and model-risk governance.

Within each sub-section, entries are sorted by Phase ascending → Difficulty
ascending. All 17 entries are Phase 5 ("Calibration and Production"), so the
in-section ordering reduces to Difficulty.

---

## Table of Contents

- [Fast Path](#fast-path-read-this-first)
- [(a) Calibration workflow](#section-40-a)
  - [Q40.1 — Calibration Workflow](#interview-calibration)
- [(b) Objective & weighting](#section-40-b)
  - [Q40.2 — Calibration Objective Functions](#interview-calib-objective)
  - [Q40.3 — Vega Weighting (Price → Vol Errors)](#interview-vega-weighting)
  - [Q40.4 — Bid–Ask Handling](#interview-bid-ask-handling)
- [(c) Regularization & continuity](#section-40-c)
  - [Q40.5 — Parameter Bounds and Soft Constraints](#interview-parameter-bounds)
  - [Q40.6 — Multi-Day Stability Monitoring](#interview-calibration-stability)
  - [Q40.7 — Warm-Starting and Parameter Continuity](#interview-warm-starting)
  - [Q40.8 — Regularization (Tikhonov / Priors)](#interview-regularization)
- [(d) Optimization workflow](#section-40-d)
  - [Q40.9 — Global vs Local Optimization Workflows](#interview-global-vs-local-opt)
- [(e) Arbitrage checks](#section-40-e)
  - [Q40.10 — Butterfly Arbitrage Checks (Convexity)](#interview-butterfly-checks)
  - [Q40.11 — Calendar Arbitrage Checks (Monotone in Maturity)](#interview-calendar-arbitrage)
- [(f) Diagnostics & QA](#section-40-f)
  - [Q40.12 — Diagnostic Plots and Residual Structure](#interview-model-diagnostics)
  - [Q40.13 — Surface QA Checklist](#interview-surface-qa)
- [(g) Operational](#section-40-g)
  - [Q40.14 — Intraday Recalibration](#interview-intraday-recal)
  - [Q40.15 — Pin Risk into Expiry (Calibration View)](#interview-pin-risk-calibration)
  - [Q40.16 — Model Risk Limits / Governance](#interview-model-risk-limits)
- [References](#references)

---

<a id="fast-path-read-this-first"></a>
## Fast Path

If you have only 30 minutes:

- Master Q40.1 (the workflow itself) and Q40.3 (vega weighting) — together
  they answer 80% of "walk me through how you'd calibrate Heston" questions.
- Skim Q40.10 and Q40.11 — interviewers expect you to name butterfly and
  calendar arbitrage and how you'd check each on a fitted surface.
- Have a one-line answer ready for Q40.7 (warm-starting): why it speeds
  things up and what its single biggest failure mode is.
- Q40.16 (model risk limits / governance) is the senior-track close: be
  ready to talk about validation, escalation, and reserves.

---

## (a) Calibration workflow {#section-40-a}

### Q40.1 Calibration Workflow {#interview-calibration}

| Field | Value |
| --- | --- |
| Family | Calibration — Workflow |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23: Calibration Playbooks](ch23_equity_model_calibration_playbooks.md#executive-summary) |

#### The Core Question

Today's option market gives you 50–100 quotes (strikes × maturities). Your model — Heston, SABR, local vol — has 5–8 parameters. **What numbers do you plug into the model so it reproduces the market?**

That is calibration: a daily inverse problem that turns observed quotes into model parameters. It is the bridge between *theoretical* models and a *production trading book*. Get it wrong and your Greeks lie, your hedges drift, and your PnL explain blows up. Get it right and downstream risk, hedging, and exotics all inherit a consistent view of the market.

In one phrase: **calibration is curve fitting under no-arbitrage constraints**.

#### The Pipeline at a Glance

```
  Market quotes ──► (1) Filter & weight ──► (2) Objective function
                                                       │
                                                       ▼
                            (4) Arbitrage QA ◄── (3) Optimizer
                                     │
                                     ▼
                            (5) Diagnostics & archive
```

Six steps that turn quotes into trusted parameters:

1. **Choose instruments** — pick liquid strikes/maturities (typically ATM ± wings).

2. **Define the objective** — minimize a weighted error between model and market.

3. **Pick weights** — vega-weighted or inverse-spread; *what does "good fit" mean?*

4. **Run the optimizer** — global search to find the basin, local refinement to polish.

5. **Regularize** — add a prior penalty so parameters do not whipsaw day-to-day.

6. **Validate** — arbitrage gates (butterfly, calendar), residual checks, day-on-day stability.

Each step is a design choice. Together they define *what calibration means* on your desk.

#### The Standard Objective Function

The most common form is weighted nonlinear least squares with a Tikhonov-style regularizer:

$$\min_{\theta} \sum_i w_i (C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}(\theta))^2 + \lambda \|\theta - \theta_{\mathrm{prior}}\|^2.$$

Three knobs you can turn:

- **Weights $w_i$** — control how strikes/maturities are prioritized. Vega-weighted is the default.

- **Loss function** — squared errors are the default; robust losses (Huber, $\ell^1$) protect against outliers.

- **Regularization $\lambda$** — penalizes drift away from $\theta_{\mathrm{prior}}$, usually yesterday's calibration. Higher $\lambda$ ⇒ smoother parameters but slower response to genuine regime moves.

The choice of weights is **the** key design decision. Equal weights ($w_i = 1$) let ATM dollar errors dominate; vega weights convert dollar errors into approximately "vol-points," giving short-dated and OTM strikes a fair voice in the optimization.

#### Step-by-Step Detail

**Step 1 — Instrument selection.**

Pick options that are *liquid* and *informative*:

- Tight bid-ask spreads.

- Sufficient open interest / volume.

- Range that spans the desk's risk (e.g., 0.8–1.2 spot moneyness for SPX).

- 1 week to 1 year maturities — short skips microstructure noise; long avoids dividend uncertainty.

Exclude: stale quotes, deep ITM/OTM strikes with near-zero vega, and the 30 minutes after open / before close where bid-ask spreads widen.

**Step 2 — Objective function.**

Decide whether to fit *prices* or *implied vols*:

- **Prices** are easier numerically (no inversion per quote) but ATM-dollar-dominated.

- **Vols** are interpretable and even-handed across strikes but require Black–Scholes inversion at every quote.

Production default: **prices with vega weights** — mathematically close to fitting vols (see Q40.3) but cheaper.

**Step 3 — Weights.**

The single most important calibration choice. The schemes below assume a **price-space squared-error loss** $\sum_i w_i (C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}})^2$:

| Scheme | $w_i$ | When to use |
| --- | --- | --- |
| Equal | $1$ | Toy / diagnostic only |
| Vega (vol-uniform) | $1 / \nu_i^2$ | Default for liquid markets — makes the loss approximate a vol-space fit (see Q40.3) |
| Inverse-spread | $1 / h_i^2$ | When data quality varies a lot ($h_i$ = bid-ask spread) |
| Hybrid | $1 / (\nu_i^2 \cdot h_i^2)$ | Production: respects both vega and quote quality |

Two conventions for "vega weighting" exist (Q40.3 explores both): the $1/\nu_i^2$ form above gives every quote roughly equal vol-point voice (vol-uniform), while the alternative $w_i = \nu_i$ on a *vol-space* loss prioritizes high-vega strikes (hedge-relevant). The vol-uniform form is the production default for price-space fits because it matches what the optimizer would do in vol-space without paying the per-quote inversion cost.

Always normalize so $\sum_i w_i = 1$ — keeps the loss scale comparable across days and underlyings.

**Step 4 — Optimizer.**

Most calibration objectives are non-convex. Standard production recipe:

- **Global pass** (differential evolution, simulated annealing, multi-start) → finds the right basin.

- **Local pass** (Levenberg–Marquardt, BFGS) → polishes the answer fast.

On calm days, warm-starting from yesterday's parameters often skips the global step entirely (see Q40.7).

**Step 5 — Regularization.**

Without it, calibration overfits noise: parameters jump erratically day-to-day even when the surface barely moves. The Tikhonov term $\lambda \|\theta - \theta_{\mathrm{prior}}\|^2$ pulls today toward yesterday with a tunable strength. Choose $\lambda$ via cross-validation or a rolling-window stability target (see Q40.8).

**Step 6 — Validation.**

Three gates a fitted surface must pass:

- **No-arbitrage**: butterfly $C(K-h) - 2 C(K) + C(K+h) \ge 0$, calendar $C(T_2) \ge C(T_1)$ for $T_2 \gt T_1$.

- **Fit quality**: residuals within bid-ask, no systematic structure across strike/maturity (see Q40.12).

- **Stability**: parameter drift smooth, not a step jump — unless market regime actually changed (see Q40.6).

If a gate fails → reject the calibration, fall back to last-known-good or trigger a manual review.

#### Two Approaches: Decoupled vs Joint

For multi-maturity models you have two choices:

| Approach | What it does | Pro | Con |
| --- | --- | --- | --- |
| **Decoupled** | Calibrate one slice ($T$ fixed) at a time → $\theta(T)$, then smooth across $T$ | Fast, stable, parallelizable | Parameters may not be self-consistent across $T$ |
| **Joint** | Calibrate all maturities simultaneously with time-dependent $\theta(t)$ | Theoretically correct | Slow, sensitive to noisy slices |

Production default: **decoupled with a smoothness penalty** linking adjacent maturities.

#### Worked Production Sketch

```
┌─────────────────────────────────────────────────────────┐
│  Daily calibration job                                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Inputs:                                                │
│    quotes_today  (mid, bid, ask) per (K, T)             │
│    theta_prior   = yesterday's parameters               │
│    lambda        = regularization strength              │
│                                                         │
│  Pipeline:                                              │
│    1. Filter quotes (liquidity, PCP, bid-ask sanity)    │
│    2. Compute weights w_i = vega_i / spread_i           │
│    3. Optimize:                                         │
│         theta* = argmin Σ w_i (C_mkt - C_mdl)²          │
│                       + lambda·||theta - theta_prior||² │
│         (LM / BFGS, warm-started from theta_prior)      │
│    4. Arbitrage gates:                                  │
│         butterfly  >= -tol                              │
│         calendar   >= -tol                              │
│    5. Diagnostics:                                      │
│         residual heatmap by (K, T)                      │
│         parameter time-series jump check                │
│    6. Archive:                                          │
│         theta*, residuals, QA flags, surface snapshot   │
│                                                         │
│  If any gate fails → raise alert, fall back to LKG.     │
└─────────────────────────────────────────────────────────┘
```

#### Common Pitfalls

- **Overfitting the wings.** Illiquid OTM quotes have huge bid-ask spreads but small vega; weighting them equally with ATM lets the optimizer chase noise. Floor the weights or filter the wings.

- **Ignoring the prior.** Without regularization (or with $\lambda$ set too low), parameters jump on any noisy day. Hedges feel jumpy; PnL explain breaks.

- **Over-regularizing.** Too much $\lambda$ and the calibration cannot react to genuine regime shifts. Balance via stability monitoring (Q40.6) and regime detection.

- **Local-only workflow.** From a bad warm start, LM finds a clean local minimum that is *not* the global one. The fitted parameters look fine; the surface is wrong.

- **No arbitrage check.** A "best-fit" surface that admits butterfly arbitrage is *worse than no calibration* — it produces nonsense Greeks.

#### Why This Matters in Practice

- **Hedging**: Greeks are derivatives of model prices; if parameters are unstable, so are hedges. Calibration stability *is* hedging stability.

- **Exotic pricing**: Exotic books are priced under the same calibrated model. Bad calibration silently mis-marks inventory.

- **PnL explain**: Daily PnL is decomposed via parameter and risk-factor moves. Calibration jumps masquerade as "unexplained" PnL.

- **Model risk**: Audit and validation expect a documented, repeatable calibration process. The workflow itself is the deliverable, not just the parameters.

#### One-Line Memory Hook

> **Calibration = quotes → weighted error → optimizer → arbitrage gates → archive.**
>
> *Vega weights make errors comparable across strikes; regularization makes parameters stable across days; arbitrage gates make the surface usable downstream.*
>
> *No gate, no surface — a fit that admits butterfly arbitrage is worse than no fit at all.*

---

**Difficulty**: Mid (production workflow, 70% of trader/quant developer interviews)

**Follow-up questions**:

- **Q**: Why vega-weighted?  
  **A**: High-vega options dominate PnL sensitivity, so calibration errors there matter most. Vega weighting also converts price errors into approximately "vol-point" errors, giving short-dated and OTM strikes a fair voice (see Q40.3).

- **Q**: How do you handle multiple maturities?  
  **A**: Two-stage. (1) Calibrate each maturity separately to get a term structure $\theta(T)$. (2) Smooth/interpolate across $T$ with a maturity-direction penalty. Joint calibration is theoretically cleaner but numerically harder and noisier.

- **Q**: What is regularization and why use it?  
  **A**: A penalty term $\lambda \|\theta - \theta_{\mathrm{prior}}\|^2$ added to the loss. Prevents extreme parameters that overfit noise. Choose $\lambda$ via cross-validation or by tracking parameter stability over a rolling window.

- **Q**: How do you check for arbitrage?  
  **A**: **Butterfly** (convexity in strike): $C(K-h) - 2 C(K) + C(K+h) \ge 0$. **Calendar** (monotone in maturity): $C(T_2) \ge C(T_1)$ for $T_2 \gt T_1$, holding strike and forward conventions fixed. Violations mean the fitted surface is not no-arbitrage and must be rejected or repaired.

**Deep dive**: [Ch 23: Calibration Playbooks](ch23_equity_model_calibration_playbooks.md#executive-summary)

**Related**: [Heston](ch37_interview_vol_surface_models.md#interview-heston), [SABR](ch37_interview_vol_surface_models.md#interview-sabr), [Vol surface](ch37_interview_vol_surface_models.md#interview-vol-smile), [Regularization](#interview-regularization)

---

## (b) Objective & weighting {#section-40-b}

### Q40.2 Calibration Objective Functions {#interview-calib-objective}

| Field | Value |
| --- | --- |
| Family | Calibration — Objective & Weighting |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.1: Calibration Objectives and Weighting Schemes](ch23_equity_model_calibration_playbooks.md#section-23-1-calibration-objectives-and-weighting-schemes) |

#### The Core Question

Calibration is "choose parameters that match market quotes." But what does "match" mean?

The **objective function** answers that question — and three different, equally reasonable answers (prices, vols, robust) give three different calibrated surfaces from the same data. This is not a technicality. The choice determines:

- *Which* strikes the optimizer prioritizes (ATM vs wings).
- *What kind* of error it tolerates (small vs large; in-spread vs out).
- *How* the resulting Greeks behave downstream.

#### The Three Canonical Objectives

**(a) Price-space loss**

$$\mathrm{Loss}_{\mathrm{price}}(\theta) = \sum_i w_i (C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}(\theta))^2.$$

- **Pros**: cheap (no inversion per quote); natural for the dollar-denominated PnL question.

- **Cons**: ATM options have much larger dollar prices than wings, so they dominate the loss without explicit weighting.

- **Use when**: you have liquid prices and you'll add vega weights anyway (the production default).

**(b) Vol-space loss**

$$\mathrm{Loss}_{\mathrm{vol}}(\theta) = \sum_i w_i (\sigma_i^{\mathrm{mkt}} - \sigma_i^{\mathrm{model}}(\theta))^2,$$

where each $\sigma_i$ is computed by inverting Black–Scholes against the corresponding price.

- **Pros**: vol errors are dimensionless and comparable across strikes/maturities. A 0.5 vol-point miss means the same thing at every strike.

- **Cons**: inversion at every quote on every iteration → expensive; in deep ITM/OTM where vega → 0, the inversion is ill-conditioned.

- **Use when**: you want a uniformly weighted fit, you can absorb the inversion cost, and your data is liquid enough that inversions are stable.

**(c) Robust / spread-aware loss**

$$\mathrm{Loss}_{\mathrm{robust}}(\theta) = \sum_i w_i \psi(C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}(\theta)),$$

where $\psi$ is either the Huber loss (quadratic for small errors, linear for large) or a bid-ask-aware loss that is zero when the model price lies inside the spread $[C_i^{\mathrm{bid}}, C_i^{\mathrm{ask}}]$ and quadratic outside.

- **Pros**: insensitive to outliers (stale prints, microstructure noise); respects the fact that there is no single "true" price inside a bid-ask quote.

- **Cons**: non-smooth at the kink, harder to optimize; you must choose the cutoff (usually the half-spread).

- **Use when**: data has occasional bad prints, or wide-spread wings dominate the noise budget.

#### Side-by-Side: The Three Objectives

| Objective | Loss form | Default strike weighting | Best for | Watch out for |
| --- | --- | --- | --- | --- |
| Price | $(C - C_{\mathrm{mdl}})^2$ | ATM-heavy (dollar dominance) | Cheap fits, dollar-PnL view | Wings ignored without explicit weights |
| Vol | $(\sigma - \sigma_{\mathrm{mdl}})^2$ | Roughly uniform | Interpretable; vol-trader-friendly | Inversion cost; blow-ups in deep OTM |
| Robust / spread-aware | $\psi(\cdot)$ or $0$ if in-spread | Bid-ask-driven | Noisy data, illiquid wings | Non-smooth optimization |

#### Intuition: What the Objective is Telling the Optimizer

Think of the objective as a **prioritization vote**. Each quote casts a "vote" on the parameters with strength proportional to its loss term:

- **Equal-weight price loss** ⇒ "ATM votes loudest because its price moves more in dollars."

- **Vega-weighted price loss** ⇒ "every quote gets one vol-equivalent vote."

- **Robust loss** ⇒ "if a quote looks like a bad print, throw away its vote."

The right objective is whichever vote-weighting matches the desk's risk distribution and the data's reliability. There is no universal "best" — it is a design choice you make and document.

#### Practical Defaults

- **Liquid equity vol surfaces (SPX, large-cap names)**: vega-weighted price loss. Cheap, well-behaved, close to vol-uniform.

- **FX with wide-skew wings**: robust loss with bid-ask half-spread tolerance.

- **Rates / illiquid markets**: spread-aware loss that returns $0$ inside bid-ask.

- **Quick prototyping or single-asset toy models**: equal-weight price loss → upgrade once the workflow stabilizes.

#### Common Pitfalls

- **Mixing units silently.** Some quotes contribute dollar errors, others vol errors — across days the loss numbers stop being comparable, and your fit-quality dashboards lie.

- **Equal-weight price loss in production.** Quietly chases ATM, ignores skew/wings. RMSE looks fine; wing Greeks are wrong; OTM hedges are jumpy.

- **Vol-loss with deep OTM strikes.** Implied vol inversion is unstable as vega → 0; one bad Newton iteration destroys the gradient and the whole optimizer step.

- **Hidden double-counting.** Multiplying inverse-spread *and* vega weights together can over-suppress wings entirely. Always print and inspect the effective $w_i$ before trusting the fit.

#### Why This Matters in Practice

- **Greeks stability**: an objective that ignores wings produces unstable wing-Greeks; that translates into jumpy hedges for OTM-heavy books.

- **PnL explain**: the objective tells you which quotes you're tracking. If those don't match your book's vega distribution, "unexplained PnL" balloons even when nothing is wrong upstream.

- **Audit / governance**: model risk wants the objective documented as a *deliberate* choice — "we chose vega-weighted price loss because X" — not "scipy default."

#### One-Line Memory Hook

> **The objective function is a prioritization vote — pick the one whose weighting matches your book's risk and your data's reliability.**
>
> *Vega-weighted price loss is the production default: cheap and roughly vol-uniform.*
>
> *Robust / spread-aware losses earn their keep in noisy or wide-spread markets.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why not always use vol-space loss?  
  **A**: Vol inversion is expensive (one Newton solve per quote per iteration) and unstable at near-zero vega. Vega-weighted price loss gets you ~95% of the way at a fraction of the cost.

- **Q**: How do you weight when fitting vol directly?  
  **A**: Often equal weights work well in vol space because vols are already comparable. Inverse-spread (in vol) handles data-quality variation; vega-of-vol weights are rarely needed.

- **Q**: What's a "spread-aware" loss?  
  **A**: A loss that is zero when the model price lies inside the bid-ask and quadratic (or linear) outside. Surfaces that fit "within spread everywhere" are considered acceptable even without exact mid-fits (see Q40.4).

**Deep dive**: [Ch 23, §23.1: Calibration Objectives and Weighting Schemes](ch23_equity_model_calibration_playbooks.md#section-23-1-calibration-objectives-and-weighting-schemes)

**Related**: [Vega weighting](#interview-vega-weighting), [Bid–ask handling](#interview-bid-ask-handling)

---

### Q40.3 Vega Weighting (Price Errors → Vol Errors) {#interview-vega-weighting}

| Field | Value |
| --- | --- |
| Family | Calibration — Objective & Weighting |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.1.2: Vega-Weighted Objectives](ch23_equity_model_calibration_playbooks.md#section-23-1-2-vega-weighted-objectives) |

#### The Core Question

You want to fit prices instead of vols (to skip the per-quote Black–Scholes inversion). But equal-weight price loss is dominated by ATM dollar errors — long-dated ATM options can carry prices 50–100× the size of short-dated wings. The optimizer hears them and ignores everything else.

**How do you make a price-space optimizer behave like a vol-space optimizer — without doing any inversions?**

The answer is **vega weighting**: divide each price error by vega before squaring.

#### The Derivation: Price Error → Vol Error

Black–Scholes implied volatility $\sigma_i$ is defined implicitly by

$$C^{\mathrm{BS}}(\sigma_i) = C_i^{\mathrm{mkt}}.$$

A small change in the model price moves the *equivalent implied vol* by the chain rule. Black–Scholes vega is the sensitivity of the price to the vol input,

$$\frac{\partial C^{\mathrm{BS}}}{\partial \sigma} = \nu,$$

so to first order

$$\Delta C \approx \nu \Delta \sigma \quad \Longleftrightarrow \quad \Delta \sigma \approx \frac{\Delta C}{\nu}.$$

A price error $\Delta C_i$ corresponds to a vol error of size $\Delta C_i / \nu_i$. Square and sum across strikes:

$$\sum_i \frac{(\Delta C_i)^2}{\nu_i^2} \approx \sum_i (\Delta \sigma_i)^2.$$

> **Vega-weighted price loss is a first-order approximation to vol-space loss — but no inversion is performed.**

#### The Production Form

In code, the weight is $w_i = 1/\nu_i^2$:

$$\mathrm{Loss}(\theta) = \sum_i \frac{(C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}(\theta))^2}{\nu_i^2}.$$

Some shops use $w_i = 1/\nu_i$ (linear instead of squared). The squared form is the cleanest mathematical match to vol-space loss; the linear form is a softer prioritization that still pulls the optimizer's attention away from ATM-dollar dominance.

#### Worked Example — SPX, 1-Month Options

Three quotes, all 1-month, with the same 5-cent price error. Compare equal-weight versus vega-weighted contributions:

| Strike | Vega $\nu$ | Market price | Equal-weight $(\Delta C)^2$ | Vega-weighted $(\Delta C / \nu)^2$ |
| --- | --- | --- | --- | --- |
| 95 (OTM put) | 5 | 1.20 | 0.0025 | 0.0001 |
| 100 (ATM) | 30 | 8.00 | 0.0025 | $\approx 2.8 \times 10^{-6}$ |
| 105 (OTM call) | 5 | 1.10 | 0.0025 | 0.0001 |

Equal-weight: each strike contributes $0.0025$ — the optimizer treats them identically. Vega-weighted: each wing contributes ~36× more than ATM, because the wings' lower vega makes the same price error correspond to a larger vol error. This is the right answer if you care about wing accuracy.

#### "Vega Weighting" Has Two Meanings — Be Careful

Practitioners use the phrase ambiguously:

| Setting | Loss form | What it prioritizes |
| --- | --- | --- |
| Fit *prices*, weight by $1/\nu_i^2$ | $\sum (\Delta C_i / \nu_i)^2$ | Vol-uniform: every strike gets equal "vol-point" voice |
| Fit *vols*, weight by $\nu_i$ | $\sum \nu_i (\Delta \sigma_i)^2$ | Hedge-relevant: high-vega (ATM, long-dated) strikes dominate |

Both are sensible. They prioritize *opposite* ends of the strike spectrum:

- Form (a) gives short-dated and OTM strikes (low vega) **more** relative voice.

- Form (b) gives ATM and longer-dated strikes (high vega) **more** voice.

Pick deliberately based on your desk's vega distribution. Document the choice — interviewers often ask "which one?" precisely to test whether you know there is a choice.

#### Common Pitfalls

- **Near-zero vega blow-up.** Deep ITM/OTM and very-short-dated options can have $\nu \to 0$. Then $1/\nu^2 \to \infty$ and a single noisy quote dominates the loss.  
  **Fix**: floor vega at $\nu_{\min}$ (1–5% of typical ATM vega) or filter the wings entirely.

- **Stale BS vega.** If you compute vega from yesterday's parameters, weights drift relative to today's market.  
  **Fix**: recompute BS vega from market implied vol once per calibration run.

- **Hidden multiplication.** If you also have inverse-spread weights, multiplying both into the loss can over-suppress wings beyond intent.  
  **Fix**: print effective $w_i$ and check the wing/ATM ratio matches your book's vega exposure.

- **Conflating the two conventions.** "Vega-weighted" without saying *which* form leaves your audience guessing. Be explicit: "fit prices with weight $1/\nu^2$" or "fit vols with weight $\nu$."

#### Why This Matters in Practice

- **Hedging**: a vega-weighted price fit produces vol-uniform Greeks, so wing-hedges are not noisier than ATM-hedges.

- **Cost**: vega-weighting buys ~95% of vol-space-loss accuracy at a small fraction of the compute (no per-quote inversion).

- **Stability**: prevents day-to-day calibration noise from being driven by one or two ATM quote prints with unusually large dollar moves.

#### One-Line Memory Hook

> **Vega weighting = price loss in disguise of vol loss.**
>
> Divide each price error by vega: $(\Delta C / \nu)^2 \approx (\Delta \sigma)^2$. Floor vega in the wings to prevent blow-ups.
>
> Two conventions: (a) fit prices with $w_i = 1/\nu_i^2$ — vol-uniform; (b) fit vols with $w_i = \nu_i$ — hedge-relevant. They prioritize opposite ends of the strike spectrum.

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why $1/\nu^2$ and not $1/\nu$?  
  **A**: From the chain rule, $\Delta \sigma \approx \Delta C / \nu$. Squaring gives $(\Delta \sigma)^2 \approx (\Delta C)^2 / \nu^2$, so the loss term is $(\Delta C)^2 / \nu^2$ — i.e., weight $1/\nu^2$. The linear form $1/\nu$ is a softer heuristic; the squared form is the rigorous first-order match to vol-space loss.

- **Q**: Which vega — Black–Scholes or model?  
  **A**: BS vega computed at market implied vol. It's fast, stable, and doesn't drift with model parameters during the optimization. Model vega is more theoretically consistent but expensive to differentiate at every iteration.

- **Q**: How do you handle near-zero vega in the wings?  
  **A**: Floor: $\nu_i^{\mathrm{eff}} = \max(\nu_i, \nu_{\min})$. Or filter quotes with vega below a threshold. Or switch to a bid-ask-aware loss in the wings (see Q40.4).

- **Q**: What if the model has its own smile (e.g., Heston) and BS doesn't price it exactly?  
  **A**: That's fine. Vega-weighting only relies on the *local sensitivity* of BS price to vol, which is well-defined for any BS-priced quote regardless of the model's underlying dynamics. The first-order approximation is to vol *measured under BS* — which is exactly what implied vol means.

**Deep dive**: [Ch 23, §23.1.2: Vega-Weighted Objectives](ch23_equity_model_calibration_playbooks.md#section-23-1-2-vega-weighted-objectives)

**Related**: [Implied vol solver](ch36_interview_black_scholes_greeks.md#interview-implied-vol-solver), [Calibration](#interview-calibration)

---

### Q40.4 Bid–Ask Handling (Calibrate to Bounds, Not Points) {#interview-bid-ask-handling}

| Field | Value |
| --- | --- |
| Family | Calibration — Objective & Weighting |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.1: Calibration Objectives and Weighting Schemes](ch23_equity_model_calibration_playbooks.md#section-23-1-calibration-objectives-and-weighting-schemes) |

#### The Core Question

Every market quote comes with a *bid* and an *ask*, not a single number. The "true" price is unknowable — it lives somewhere in the range $[C_i^{\mathrm{bid}}, C_i^{\mathrm{ask}}]$. Forcing the model to hit the mid exactly is fighting the data:

- The mid is a *convention*, not a market fact.

- ATM spreads can be pennies; deep OTM wings can be dollars.

- Some quotes are stale — the spread is wide because the market has not traded recently, not because there is genuine uncertainty.

**How should the loss function treat the spread?**

The cleanest answer: a surface that fits *inside the bid-ask everywhere* is acceptable, even if it does not hit any mid exactly.

#### Three Approaches

**(a) Deadzone residual (mid-centered).**

Fit the mid, but zero out the residual inside the half-spread $h_i/2$:

$$\mathrm{err}_i = \mathrm{sign}(C_i^{\mathrm{mid}} - C_i^{\mathrm{model}}) \cdot \max\big(0,\ |C_i^{\mathrm{mid}} - C_i^{\mathrm{model}}| - h_i/2\big),$$

then use $\mathrm{Loss}_i = \mathrm{err}_i^2$. The optimizer is rewarded the moment the model price lands within $h_i/2$ of the mid; outside that window the penalty grows quadratically with the *excess* over the half-spread.

**(b) Spread-aware (one-sided) loss.**

Penalize only when the model price leaves the bid-ask:

$$\mathrm{Loss}_i = \max(0, C_i^{\mathrm{model}} - C_i^{\mathrm{ask}})^2 + \max(0, C_i^{\mathrm{bid}} - C_i^{\mathrm{model}})^2.$$

Exactly zero inside the spread, quadratic outside. The optimizer is rewarded the moment the model price lands in $[C_i^{\mathrm{bid}}, C_i^{\mathrm{ask}}]$.

**(c) Inverse-spread weighting.**

Down-weight quotes with wide spreads:

$$\mathrm{Loss} = \sum_i \frac{(C_i^{\mathrm{mid}} - C_i^{\mathrm{model}})^2}{h_i^2}.$$

Tight quotes get heard loudly; wide quotes are muted. This is a smooth alternative to (b).

#### Side-by-Side: Three Approaches

| Approach | Behavior inside spread | Behavior outside spread | Strength | Weakness |
| --- | --- | --- | --- | --- |
| (a) Deadzone (mid-centered) | Exactly zero | Quadratic in the excess over $h/2$ | Symmetric around the mid; one tolerance per quote | Treats bid and ask symmetrically even when they're not equally trusted |
| (b) Spread-aware (one-sided) | Exactly zero | Quadratic | Honors actual bid and ask separately | Non-smooth Hessian at the boundary; needs careful optimizer |
| (c) Inverse-spread | Always nonzero, scaled by $1/h^2$ | Always nonzero | Smooth; cross-quote prioritization | Doesn't distinguish "in-spread" from "out-of-spread" |

Most production systems combine **(b) and (c)**: spread-aware loss for the *form* of the fit, inverse-spread weighting for cross-quote prioritization.

#### Intuition: The Spread Is the Market's Own Confession

A bid-ask range is the market saying: *"I don't know what this is worth more precisely than this."*

A calibration that **honors** that uncertainty is more robust than one that **fights** it. A surface that fits inside every bid-ask is production-acceptable; a surface that hits every mid exactly may *also* be honoring noise that propagates into hedging instability tomorrow.

This flips the usual "lower RMSE = better fit" intuition. A higher mid-RMSE that stays in-spread can be *better* than a tight mid-RMSE that bounces around with quote noise.

#### Practical Defaults

- **Liquid options (SPX ATM ± 20%)**: simple mid-price fit. Spreads are tight enough that mid is essentially truth.

- **FX with wide skew, single-name vol with low volume**: spread-aware loss with inverse-spread weighting.

- **Earnings / corporate-action / event days**: widen tolerance further. Bid-asks balloon for a reason; do not punish the model for it.

- **Wing extrapolation regions**: filter out quotes with spreads above a desk-set threshold rather than letting them mute the loss to nothing.

#### Common Pitfalls

- **Fitting mids in illiquid wings.** A "mid" is not a market fact when the spread is dollars wide. Forcing exact mid-fits in the wings introduces noise that propagates into Greek instability.

- **Constant cap across all strikes.** Using one half-spread for ATM and OTM ignores that wings can be 10× wider. Use *per-quote* spreads.

- **Stale quotes inflating spreads.** A quote not refreshed in 30 minutes shows an artificially wide spread; the spread-aware loss then ignores it entirely. **Fix**: filter stale quotes by age before applying spread-aware weighting.

- **Asymmetric spreads.** Sometimes the bid is soft (market makers won't take inventory). Treating bid and ask symmetrically mis-weights. Track and act on quote-skew explicitly.

- **Crossed quotes ($C^{\mathrm{bid}} \gt C^{\mathrm{ask}}$).** Drop them — corrupt feed, not real data.

#### Why This Matters in Practice

- **Robustness**: a surface that lives in the bid-ask is robust to feed quirks (snapshot timing, half-tick aggregator differences); mid-fits depend on which version of the data you read.

- **Surface stability**: bid-ask-aware fits are smoother day-to-day because they do not chase every penny of mid noise.

- **Audit reality**: validators ask "is the calibration consistent with market quotes?" — the answer "yes, within bid-ask everywhere" is more defensible than "RMSE on mids is 12 cents."

#### One-Line Memory Hook

> **Bid-ask says "there is no single true price." Honor that, don't fight it.**
>
> *Production default: spread-aware loss (zero inside, quadratic outside) plus inverse-spread weighting for cross-quote prioritization.*
>
> *Calibrate to the bid-ask range, not to the midpoint of an illiquid wing.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: How wide is "too wide" for a spread to trust?  
  **A**: Heuristic: if the half-spread exceeds a typical day's vol-driven price move at that strike, the quote is too noisy. SPX ATM: maybe 20–30 cents on a quiet day. OTM wings: several dollars. Filter or down-weight beyond that.

- **Q**: Is the spread-aware loss differentiable?  
  **A**: Yes, it is $C^1$ at each bid/ask boundary. At, say, $C^{\mathrm{model}} = C^{\mathrm{ask}}$, the loss equals zero on the in-spread side and equals $(C^{\mathrm{model}} - C^{\mathrm{ask}})^2$ on the outside; both the value (zero) and the first derivative (zero, since $2(C^{\mathrm{model}} - C^{\mathrm{ask}}) \to 0$) match across the boundary. Gradient methods handle it fine. The Hessian has a jump at the boundary, which can mildly slow Newton-type methods.

- **Q**: How do you set the inverse-spread weight when one quote has near-zero spread?  
  **A**: Floor the spread at the smallest plausible (e.g., one tick) before inverting. Otherwise that quote dominates the loss and you are back to "chasing one number."

**Deep dive**: [Ch 23, §23.1: Calibration Objectives and Weighting Schemes](ch23_equity_model_calibration_playbooks.md#section-23-1-calibration-objectives-and-weighting-schemes)

**Related**: [Vega weighting](#interview-vega-weighting), [Surface QA](#interview-surface-qa)

---

## (c) Regularization & continuity {#section-40-c}

### Q40.5 Parameter Bounds and Soft Constraints {#interview-parameter-bounds}

| Field | Value |
| --- | --- |
| Family | Calibration — Regularization & Continuity |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.3: Heston Calibration Tactics](ch23_equity_model_calibration_playbooks.md#section-233-heston-calibration-tactics-and-impleme) |

#### The Core Question

Model parameters must live in regions where:

- The model is **mathematically well-posed** (variance positive, correlation in $[-1, 1]$).

- The numerical pricer is **stable** (FFT integrand finite, MC variance not exploding).

- The fit is **economically reasonable** (no $|\rho| = 0.999$ "fits" that scream overfitting).

How do you encode all three in the optimization? Two flavors:

1. **Hard constraints** — the optimizer cannot leave the feasible set.

2. **Soft constraints** — penalties that you can violate, at a cost.

The choice is not just numerics; it shapes how the calibration behaves *at the edge of feasibility*, which is where many real-world calibration failures actually happen.

#### Hard Constraints — The Box

The fundamental no-go regions are non-negotiable. For Heston:

| Parameter | Bound | Why |
| --- | --- | --- |
| $v_0$ (initial variance) | $\gt 0$ | A variance must be positive |
| $\theta$ (long-run variance) | $\gt 0$ | Same |
| $\kappa$ (mean reversion) | $\gt 0$ | Reversion to a positive level |
| $\sigma_v$ (vol-of-vol) | $\gt 0$ | A volatility |
| $\rho$ (spot–vol correlation) | $\in [-1, 1]$ | A correlation |

Most production optimizers handle box constraints natively (e.g., `scipy.optimize.least_squares(bounds=...)`).

In practice, set bounds slightly *inside* theoretical limits — $\rho \in [-0.99, 0.99]$, $v_0 \in [10^{-4}, 4]$ — to avoid numerical issues at the edge.

#### Soft Constraints — The Penalty

Some constraints are not hard truths but *preferences* that should bend if data really insists. The classic example is the **Feller condition** for Heston:

$$2 \kappa \theta \ge \sigma_v^2.$$

If satisfied, the variance process $v_t$ stays strictly positive almost surely. Violations don't break the model — $v_t$ can touch zero and bounce — but Monte Carlo schemes get unstable, FFT integrands wobble, and many shops prefer to keep calibrations Feller-compliant unless data really demands otherwise.

You enforce this softly by adding a quadratic violation penalty:

$$\mathrm{Loss}_{\mathrm{total}} = \mathrm{Loss}_{\mathrm{data}} + \mu \cdot \max\big(0, \sigma_v^2 - 2 \kappa \theta\big)^2.$$

When the constraint is satisfied, the penalty is zero. When violated, it grows quadratically, pulling the optimizer back toward feasibility — but allowing a violation if the data error gain outweighs the penalty.

#### Hard vs Soft — Side-by-Side

| Aspect | Hard (box) | Soft (penalty) |
| --- | --- | --- |
| **Form** | Optimizer respects $\theta \in [\theta_{\mathrm{lo}}, \theta_{\mathrm{hi}}]$ | Penalty $\mu \cdot \mathrm{viol}^2$ added to loss |
| **At the boundary** | Stuck — optimizer hits the wall | Smooth — optimizer trades fit vs constraint |
| **Diagnostic value of "stuck"** | Clear: data wants outside | Hidden in loss decomposition |
| **Tuning** | Just set the bounds | Choose $\mu$ — not zero, not infinite |
| **Best for** | Fundamentals (positivity, $\lvert \rho \rvert \le 1$) | Preferences (Feller, smoothness) |

#### "Stuck at the Boundary" — A Diagnostic, Not a Result

When a hard-constrained optimizer parks a parameter exactly at a boundary, that's a signal — not a clean fit. Three questions to ask:

1. **Is the bound right?** Maybe the theoretical limit should be looser ($\rho = -0.99$ rather than $-0.95$).

2. **Is the data telling you something?** A $\rho$ pinned at $-0.99$ might mean the model is misspecified — perhaps the data really wants jumps (Bates) instead of pure Heston.

3. **Is the calibration overfitting noise?** A single bad print can drag a parameter to a boundary even when nothing fundamental changed.

Soft penalties give a smoother signal: you can read the *magnitude* of the violation in the loss decomposition, not just the binary "at-boundary or not."

#### Initialization Matters

Hard constraints pair well with **good initialization**. Start at a feasible point and the data is well-behaved, you stay feasible. Start near a boundary, you may park there immediately.

Production recipe:

- **Warm-start** from yesterday's parameters (Q40.7) — almost always feasible by construction.

- **Cold-start** from a robust default. For Heston that's typically $v_0 = \theta = \sigma_{\mathrm{ATM}}^2$, $\kappa = 2$, $\sigma_v = 0.3$, $\rho = -0.7$ — chosen to be safely interior.

#### Common Pitfalls

- **Bounds too tight.** Calibration parks at the boundary every day; you stop trusting the parameters. Loosen them or rethink the model.

- **Bounds too loose.** Optimizer wanders into numerically unstable regions ($v_0 = 10^{-8}$, $\sigma_v = 5$). Fits look great; prices are nonsense.

- **Hard-enforcing Feller.** Some equity surfaces genuinely violate Feller — there are days when the data wants $\sigma_v$ large relative to $\sqrt{2\kappa\theta}$. Hard enforcement produces a "stuck" fit that doesn't match the surface. Use a soft penalty and accept Feller violations on those days (with a flag).

- **Forgetting bounds need re-evaluation.** Bounds calibrated for SPX may be wrong for VIX or single-name surfaces. Use asset-specific bounds.

#### Why This Matters in Practice

- **Hedging**: a calibration parked at a $\rho$ boundary produces extreme cross-Greeks (vol-spot correlation Greeks) that are arbitrary, not data-driven.

- **Stability**: well-tuned bounds plus soft Feller make day-to-day parameter trajectories smooth.

- **Audit**: model risk asks "what bounds did you use, and why?" A documented choice beats "scipy default."

#### One-Line Memory Hook

> **Bounds keep the optimizer in the well-posed region. Soft penalties keep it in the *preferred* region without forbidding excursions.**
>
> Hard for fundamentals (positivity, $|\rho| \le 1$). Soft for preferences (Feller, smoothness).
>
> *A parameter pinned at a boundary is a diagnostic, not a result — investigate before trusting.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: When should I prefer hard bounds vs soft penalties?  
  **A**: Hard for things the model needs to be defined (positivity, correlation in $[-1,1]$). Soft for things you'd *prefer* but can live without (Feller, smoothness). Rule of thumb: if violating breaks the math, hard; if it just looks ugly, soft.

- **Q**: How do you tune the soft-penalty weight $\mu$?  
  **A**: Set $\mu$ so a unit violation contributes a similar amount to the loss as a typical data error. Tune via cross-validation: too small and the penalty does nothing; too large and you accidentally hard-enforce.

- **Q**: What if the optimizer hits the boundary every day?  
  **A**: Three causes — bounds too tight (loosen them), model misspecified (consider richer dynamics, e.g., add jumps), or data-quality issue dragging the parameter (improve filtering). Don't just shrug.

- **Q**: Is parameter transformation an alternative?  
  **A**: Yes — e.g., reparameterize $\rho = \tanh(\tilde\rho)$ so $\tilde\rho \in \mathbb R$ corresponds to $\rho \in (-1, 1)$. Useful for unconstrained optimizers but introduces nonlinearity in the gradient.

**Deep dive**: [Ch 23, §23.3: Heston Calibration Tactics](ch23_equity_model_calibration_playbooks.md#section-233-heston-calibration-tactics-and-impleme)

**Related**: [Feller condition](ch37_interview_vol_surface_models.md#interview-feller), [Calibration stability](#interview-calibration-stability)

---

### Q40.6 Multi-Day Stability Monitoring {#interview-calibration-stability}

| Field | Value |
| --- | --- |
| Family | Calibration — Regularization & Continuity |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.4.1: Drift Analysis and Diagnostics](ch23_equity_model_calibration_playbooks.md#section-23-4-1-parameter-drift-analysis-and-diagnostics) |

#### The Core Question

Calibration runs once a day (or more). Yesterday's $\theta$ becomes today's $\theta$. What does *normal* day-to-day movement look like? When should you worry?

Three normal categories of day-to-day move:

1. **Smooth drift** — gentle parameter changes tracking gentle market moves. *Trust it.*

2. **Coordinated regime shift** — large but explainable moves (vol shock, earnings, macro print). *Investigate first, then trust.*

3. **Erratic noise** — small absolute moves that flip parameter ordering or oscillate without market change. *Almost always a calibration problem, not a market problem.*

Day-to-day stability monitoring is the discipline of distinguishing these three within minutes of each calibration run, not days later.

#### Three Causes of a Big Parameter Jump

When you see "yesterday $\kappa = 2.1$, today $\kappa = 4.7$," there are three causes:

**(1) Real regime move.**
- *Drivers*: macro news, earnings, vol event, fast-moving market.
- *Symptoms*: spot moved meaningfully, surface shape changed, **all** parameters move together coherently, residual pattern is similar.
- *Action*: accept the move; possibly relax regularization for one day; document.

**(2) Data problem.**
- *Drivers*: bad print, stale quote, feed lag, missing dividend, wrong forward.
- *Symptoms*: residual spike at *specific* strikes; PCP violations; one or two big outliers driving the loss.
- *Action*: re-fetch data; rerun; flag the bad source for ops.

**(3) Calibration instability.**
- *Drivers*: ill-conditioned objective, bad warm start, optimizer found a different basin.
- *Symptoms*: parameters jump but RMSE looks similar to yesterday's; PnL explain blows up; Greeks shift in ways the market did not.
- *Action*: inspect optimizer trace; rerun from a smoother warm start; tighten regularization or add a stability penalty.

The whole point of monitoring is figuring out **which** of these you're seeing — fast.

#### What to Monitor (Daily Dashboard)

| Layer | What to track | Alert when |
| --- | --- | --- |
| Parameters | Each $\theta_j$ over rolling 30 days | Move $\gt 3\sigma$ from rolling history |
| Residuals | Heatmap by (strike, maturity) | Pattern emerges (no longer random) |
| Arbitrage | Butterfly + calendar flags | Any non-trivial breach |
| Surface metrics | ATM vol, slope, curvature | Daily change inconsistent with market |
| Explain | Daily PnL decomposition | "Residual" leg balloons |

Each layer answers a different question. Parameters tell you "did the calibration move?" Residuals tell you "did the *fit pattern* change?" Arbitrage tells you "is the surface usable?" Surface metrics tell you "did the *market view* change?" Explain ties everything to dollars.

#### Decision Tree: Drift vs Jump

```
Parameter move > 3σ from recent history?
├── No  → Normal drift; no action.
└── Yes → Cross-check the market.
         Did the market also move > ~3σ (vol shock, earnings, macro)?
         ├── Yes → Probably a regime shift.
         │        Verify: do residuals & explain still look clean?
         │        ├── Yes → Trust, log, continue.
         │        └── No  → Mixed signal; investigate before using.
         └── No  → Market quiet, parameters jumped.
                  Almost certainly a data or calibration issue.
                  Block the surface; rerun from smoother warm start;
                  if still jumping, escalate.
```

#### Worked Example — A Stealthy Calibration Bug

Yesterday: $\kappa = 2.1$, $\theta = 0.040$, $\sigma_v = 0.40$, $\rho = -0.72$, RMSE = 0.22 vol-pts. Surface and explain are clean.

Today: $\kappa = 4.7$, $\theta = 0.024$, $\sigma_v = 0.40$, $\rho = -0.78$, RMSE = 0.21 vol-pts. Spot moved 0.3%; ATM vol moved 0.5%; smile shape barely changed.

What's going on? RMSE looks fine, but $\kappa$ has more than doubled in a quiet market — and $\theta$ has dropped almost in lockstep. That co-movement is the tell. Heston's $\kappa$ (mean-reversion speed) and $\theta$ (long-run variance) are partially confounded: a faster pull toward a lower long-run level can produce nearly the same expected variance path as a slower pull toward a higher one, so the surface barely cares which combination you pick. The optimizer almost certainly found a *different basin* with comparable fit but very different parameter values. Action: tighten regularization, rerun from a smoother warm start, expect $\kappa$ to revert near $2.0$ and $\theta$ near $0.040$.

This is the kind of bug RMSE alone never catches.

#### Common Pitfalls

- **Looking only at RMSE.** Two calibrations can have the same RMSE and produce wildly different Greeks. Always check parameters *and* residual patterns *and* explain.

- **Monitoring without acting.** Dashboards no one looks at don't save you. Set thresholds + auto-alerts that page someone.

- **Treating every regime shift as instability.** Real market moves produce real parameter moves. Cross-check before "fixing" a calibration that is actually right.

- **No baseline.** "3σ moves" mean nothing without a recent rolling history. Maintain rolling parameter and residual statistics so "unusual" has a number.

- **Stability for its own sake.** Over-suppressing parameter moves with regularization makes the calibration *unable* to track real regime shifts. Stability is means, not end.

#### Why This Matters in Practice

- **Catches problems early**: a parameter alert at 9:31 AM is cheaper than wrong PnL explain at 5:00 PM.

- **Audit trail**: when validators ask "did you notice the calibration jump on March 14?" you want a record showing yes, you saw it, and here's what you did.

- **Trader trust**: if the desk thinks the surface is jumpy and you can't tell them why, they stop trusting Greeks. Stability monitoring is how you tell them why.

#### One-Line Memory Hook

> **Day-to-day stability is what separates calibration from `scipy.optimize.least_squares`.**
>
> *Three causes of a jump: regime shift, data problem, calibration instability — and the actions are completely different.*
>
> *Monitor parameters + residual patterns + arbitrage flags + unexplained PnL. RMSE alone is never enough.*

---

**Difficulty**: Senior (production)

**Follow-up questions**:

- **Q**: What's a useful summary statistic for "parameter stability"?  
  **A**: Rolling 30-day standard deviation of each parameter, plus the latest z-score: $z_t = (\theta_t - \mu_{30}) / s_{30}$, where $\mu_{30}$ and $s_{30}$ are the 30-day rolling mean and standard deviation. Anything with $|z| \gt 3$ is unusual; anything with $|z| \gt 5$ is almost always a problem.

- **Q**: How do you distinguish a regime shift from a calibration bug?  
  **A**: Coherence. In a regime shift, parameters move *together* and consistent with what the market did (e.g., $\sigma_v$ up + ATM vol up + skew steeper after a downside event). In a calibration bug, parameters move but residuals or explain don't agree.

- **Q**: How often should you recalibrate?  
  **A**: Daily is the floor. Liquid markets often recalibrate every 15 minutes intraday (see Q40.14). The faster you go, the more important monitoring becomes — bad fits propagate to live hedges in minutes, not hours.

- **Q**: Auto-block or escalate when QA fails?  
  **A**: Both. Auto-block when a hard gate fails (arbitrage, RMSE $\gt$ threshold, parameter jump $\gt 5\sigma$) **and** page a human within minutes. Auto-block alone leaves the desk without a surface; auto-allow leaks bad surfaces into risk. The combination is the only safe answer.

**Deep dive**: [Ch 23, §23.4.1: Drift Analysis and Diagnostics](ch23_equity_model_calibration_playbooks.md#section-23-4-1-parameter-drift-analysis-and-diagnostics)

**Related**: [Model diagnostics](#interview-model-diagnostics), [Surface QA](#interview-surface-qa)

---

### Q40.7 Warm-Starting and Parameter Continuity {#interview-warm-starting}

| Field | Value |
| --- | --- |
| Family | Calibration — Regularization & Continuity |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.4.2: Warm Start + Regime Detection](ch23_equity_model_calibration_playbooks.md#section-23-4-2-warm-start-strategies-and-regime-detection) |

#### The Core Question

On day $N$, you have today's quotes and a calibration loss. Where do you start the optimizer?

The mathematical answer is "anywhere feasible." The practical answer is **start from yesterday's parameters**. That is warm-starting, and it is often the single biggest speed gain in a production calibration pipeline.

Why? Because *most days, the market barely moves*. Yesterday's $\theta$ is already close to today's optimum, so a local optimizer converges in a handful of iterations.

The catch: warm-starting only helps when yesterday's parameters were *good*. If yesterday's calibration was flawed, warm-starting today inherits the flaw.

#### Why Warm-Starting Wins (Most Days)

Without warm-starting, the optimizer has to find the right basin from scratch — needing a global search (differential evolution, simulated annealing, multi-start) that is 10–100× slower than the local refinement that follows.

With warm-starting you are already near the right basin; a local optimizer (Levenberg–Marquardt, BFGS) converges in $\approx 5$–$20$ iterations.

| Setting | Iterations | Wall-clock (typical Heston) |
| --- | --- | --- |
| Cold-start (global + local) | 200–1000 | 1–10 minutes |
| Warm-start (local only) | 5–20 | 1–10 seconds |

For markets that recalibrate every 15 minutes, this is the difference between *feasible* and *infeasible*.

#### When Warm-Starting Fails

Three failure modes:

1. **Yesterday's calibration was bad.** A pinned-at-boundary $\rho$, a Feller violation, or a high RMSE. Today inherits the bug.

2. **The market regime changed overnight.** Earnings, macro print, vol shock — the optimal basin moved, and yesterday's parameters are now far from it. A local optimizer stays in the wrong basin.

3. **The model is misspecified.** Yesterday and today are *both* far from a valid fit. Warm-starting just locks you into the same wrong place.

The first is preventable (QA gate yesterday); the second is detectable (regime detector); the third is a deeper issue (consider a richer model).

#### The Production Pattern: Warm-Start with Tiered Fallback

```
def calibrate_today(quotes, yesterday_passed_QA):

    # Tier 1: warm start from yesterday (if good)
    if yesterday_passed_QA:
        theta_init = read_yesterday_parameters()
    else:
        theta_init = read_last_known_good()

    theta = local_optimize(loss, theta_init)

    if QA_check(theta) passes:
        return theta

    # Tier 2: cold start from robust defaults
    theta_init = robust_default()       # e.g. ATM vol-implied seed
    theta = global_optimize(loss, theta_init)

    if QA_check(theta) passes:
        return theta

    # Tier 3: human intervention
    ESCALATE()
    return last_known_good_surface()
```

Layered logic: warm-start → validate → fall back if needed → escalate as last resort. Each tier is slower and more disruptive; you only spend the extra time when faster options fail.

#### Continuity vs Adaptivity — A Tension

Warm-starting is one form of *continuity*. Regularization (Q40.8) is another. Together they keep day-to-day moves tame.

But continuity is in tension with **adaptivity** — when the market really does change, you need to follow. Too much continuity (heavy regularization, anchored warm-start) and you fight real moves; too little, and parameters whipsaw.

Production systems often run a **regime detector** that loosens continuity on event days:

| Trigger | Action |
| --- | --- |
| Spot move $\gt$ N-day rolling stdev | Reduce $\lambda$; consider cold-start |
| Scheduled event (earnings, FOMC) | Switch to event-aware warm-start point |
| Vol-of-vol shock (VIX up $\gt 20\\%$) | Reset to robust defaults |

#### Common Pitfalls

- **Warm-starting from yesterday without QA.** If yesterday's calibration was bad, you inherit it. Always check yesterday's QA flags before re-using its parameters.

- **No fallback logic.** "Just rerun from defaults" sounds simple, but cold defaults far from today's market take minutes to converge. Have a *tiered* fallback: last-known-good → robust defaults → escalation.

- **Locking in a regime change.** Earnings night → market completely different in the morning. Warm-starting from pre-earnings parameters keeps you in the wrong basin all morning. Detect the event and reset.

- **Forgetting to update the warm-start record.** If today's calibration didn't actually pass QA, do not write it as the new warm-start point. Otherwise tomorrow inherits the problem.

#### Why This Matters in Practice

- **Speed**: 10–100× faster on calm days. This is what makes intraday recalibration possible at all.

- **Stability**: smooth parameter trajectories reduce hedging churn and produce cleaner PnL explain.

- **Resilience**: a tiered fallback (warm → LKG → cold → escalate) survives bad days without a surface outage.

#### One-Line Memory Hook

> **Warm-start = yesterday's parameters as today's initial guess. 10–100× speed gain on calm days.**
>
> *But: yesterday's bad calibration becomes today's bad calibration unless you QA-gate it.*
>
> *Production = warm → last-known-good → cold-start → escalate. Detect regime changes and reset on event days.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: What's the right fallback when warm-start fails QA?  
  **A**: Hierarchy: last-known-good (most recent QA-passing surface) → robust cold-start defaults → manual intervention. Each tier is slower and more disruptive; escalate only when faster options fail.

- **Q**: How do you detect when warm-start is wrong?  
  **A**: Run QA gates after the warm-started fit. Failures (arbitrage, large RMSE, large parameter jump) trigger fallback. If QA passes but residual pattern is suspicious, flag for human review without auto-blocking.

- **Q**: Can you warm-start across regime changes?  
  **A**: Not safely. Pre-earnings $\sigma_v$ is in a different basin from post-earnings $\sigma_v$. Detect the event (calendar, news feed, large spot move) and switch to cold-start or an event-specific warm-start point.

- **Q**: How does warm-starting interact with regularization?  
  **A**: Both promote continuity. Warm-starting controls the *initialization*; regularization controls the *attraction strength* during optimization. Use both: warm-start from yesterday and regularize toward yesterday. They compound.

**Deep dive**: [Ch 23, §23.4.2: Warm Start + Regime Detection](ch23_equity_model_calibration_playbooks.md#section-23-4-2-warm-start-strategies-and-regime-detection)

**Related**: [Model diagnostics](#interview-model-diagnostics), [Regularization](#interview-regularization)

---

### Q40.8 Regularization (Tikhonov / Priors) {#interview-regularization}

| Field | Value |
| --- | --- |
| Family | Calibration — Regularization & Continuity |
| Phase | P5 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 23, §23.1.4: Regularization and Overfitting Prevention](ch23_equity_model_calibration_playbooks.md#section-23-1-4-regularization-and-overfitting-prevention) |

#### The Core Question

Calibration is an inverse problem. With ~50 quotes, ~5 parameters, and noise in the quotes, the *unregularized* solution is unstable — small changes in input quotes produce big changes in fitted parameters. Today's $\kappa = 2.1$ becomes tomorrow's $\kappa = 4.3$, even though the surface barely moved.

**How do you keep parameters stable without sacrificing fit quality?**

The answer is **regularization**: add a penalty term that pulls today's solution toward a prior — typically yesterday's parameters or a long-run average. Mathematically you are turning an *ill-posed* fit into a *well-posed* one.

#### The Tikhonov Form

The canonical regularized loss:

$$\mathrm{Loss}(\theta) = \underbrace{\sum_i w_i (C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}(\theta))^2}_{\text{data fit}} + \underbrace{\lambda \|\theta - \theta_{\mathrm{prior}}\|^2}_{\text{regularizer}}.$$

Two terms:

- **Data-fit term** — what you actually want minimized.

- **Regularizer** — a quadratic anchor that pulls $\theta$ toward $\theta_{\mathrm{prior}}$. The strength is controlled by the scalar $\lambda \ge 0$.

Limits:

- $\lambda = 0$: pure data fit; potentially unstable (overfits noise).

- $\lambda \to \infty$: $\theta = \theta_{\mathrm{prior}}$ regardless of data.

- $\lambda$ moderate: bias-variance trade-off — you give up a tiny bit of fit quality for a lot of stability.

#### The Bayesian Interpretation

Tikhonov regularization is exactly **maximum a posteriori (MAP) estimation** under a Gaussian prior:

$$p(\theta | \mathrm{data}) \propto p(\mathrm{data} | \theta) \cdot p(\theta),$$

with a Gaussian prior $\theta \sim \mathcal N(\theta_{\mathrm{prior}}, \Sigma_{\mathrm{prior}})$ and a Gaussian likelihood from the data fit. Taking $-\log$ recovers the regularized loss.

In this view:

- $\theta_{\mathrm{prior}}$ encodes what you *believed about parameters before seeing today's data*.

- $\lambda$ encodes *how strongly* you believed it (smaller $\Sigma_{\mathrm{prior}}$ → larger $\lambda$).

- The fitted $\theta$ is a compromise — closer to data when data is informative, closer to prior when data is noisy.

This isn't just rebranding — it's a useful frame for choosing $\theta_{\mathrm{prior}}$ and $\lambda$.

#### Common Choices for the Prior

| Prior $\theta_{\mathrm{prior}}$ | When to use | Trade-off |
| --- | --- | --- |
| Yesterday's parameters | Day-to-day continuity (default) | Inherits yesterday's bias if it was wrong |
| Rolling mean (e.g., 30-day) | Smooth slow drift | Lags real regime changes |
| Long-run "neutral" defaults | Cold-start fallback | Pulls toward arbitrary defaults |
| Per-parameter custom | Asymmetric weights (penalize $\sigma_v$ more, $\rho$ less) | Most flexible; most tuning required |

The most common production setting is **yesterday's parameters with a small $\lambda$** — combine with warm-starting (Q40.7) to enforce continuity from two angles.

#### Choosing the Regularization Strength

$\lambda$ is *the* knob. Three approaches:

**(a) Cross-validation.**
Hold out $k$ quotes, fit with the remaining ones for a grid of $\lambda$ values, compute out-of-sample error. Pick the $\lambda$ that minimizes OOS error. Robust, slow.

**(b) L-curve method.**
Plot data-fit residual vs regularizer norm on a log scale across $\lambda$. The "corner" of the L-shape is the sweet spot — past it, $\lambda$ kills fit; before it, parameters explode.

**(c) Stability-target rule.**
Choose $\lambda$ such that average daily parameter z-score over a rolling window stays within a target (e.g., $|z| \lt 2$ on quiet days). Practical, common.

In practice many shops just *try a few values* (e.g., $\lambda \in \{0.001, 0.01, 0.1, 1\}$ scaled by typical data-fit RMSE) and pick by feel — but document the choice.

#### When Regularization Hurts

Three failure modes to watch:

1. **Over-regularization on a regime-change day.** $\lambda$ too large prevents parameters from following a real move. Fix: regime detector that loosens $\lambda$ on event days (Q40.7).

2. **Wrong prior.** $\theta_{\mathrm{prior}}$ stale or biased — pulls today toward last week's regime. Fix: refresh the prior (rolling mean) or use yesterday's parameters explicitly.

3. **Hides model misspecification.** A misspecified model produces large residuals; if you crank up $\lambda$ to "stabilize," you mask the symptom but the model is still wrong. Fix: investigate residuals before reaching for the regularizer.

#### Common Pitfalls

- **Setting $\lambda$ once and forgetting.** Markets change; the right $\lambda$ in calm markets is too small in stressed ones. Re-tune periodically.

- **Equal weight across parameters.** $\|\theta - \theta_{\mathrm{prior}}\|^2$ treats all parameters identically. But $\rho$ moves on a $[-1,1]$ scale and $\sigma_v$ on a $[0, 5]$ scale. Use per-parameter weights:
  $\sum_j (\theta_j - \theta_{j,\mathrm{prior}})^2 / s_j^2$, where $s_j$ is each parameter's typical scale.

- **No diagnostics.** Without monitoring $\lambda$'s effect, you can't tell if it's helping or hiding. Track *both* data-fit RMSE *and* the regularizer term separately.

- **Confusing regularization with constraints.** Tikhonov is a *soft* anchor toward a prior. Bounds (Q40.5) are *hard* feasibility limits. They serve different roles; use both.

#### Why This Matters in Practice

- **Hedging stability**: Greeks are derivatives of model prices; if $\theta$ jumps daily, so do Greeks, and so do hedge requirements. Regularization makes Greeks usable.

- **PnL explain**: parameter jumps masquerade as "unexplained" PnL. A regularized calibration produces cleaner explain.

- **Audit / governance**: the regularization choice and tuning logic is a governance artifact. Document $\lambda$, the prior choice, and the tuning method.

#### One-Line Memory Hook

> **Regularization = quadratic anchor toward a prior. $\mathrm{loss} + \lambda \|\theta - \theta_{\mathrm{prior}}\|^2$.**
>
> Bayesian view: MAP estimation with a Gaussian prior. $\lambda$ encodes belief strength.
>
> Choose $\lambda$ via cross-validation, L-curve, or a stability target. Track its effect — don't set and forget.

---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: How do you choose $\lambda$ in practice?  
  **A**: Cross-validation is the gold standard but slow; L-curve is faster and visual; stability-target ("daily parameter z-score stays under 2 on quiet days") is the most common production choice. Tune on a rolling window, not once forever.

- **Q**: What's a good prior $\theta_{\mathrm{prior}}$?  
  **A**: Yesterday's parameters (the default) or a rolling mean (smoother). For asset classes with clear "neutral" defaults, you can use those as a fallback. Avoid stale, hand-coded priors.

- **Q**: Why per-parameter scaling?  
  **A**: Without it, $\|\theta - \theta_{\mathrm{prior}}\|^2$ over-penalizes the parameter with the largest absolute scale ($\sigma_v$) and under-penalizes small-scale ones ($\rho$). Use $\sum_j (\theta_j - \theta_{j,\mathrm{prior}})^2 / s_j^2$ with $s_j$ = typical move size.

- **Q**: Can $\lambda$ be negative?  
  **A**: No. A negative $\lambda$ pushes parameters *away* from the prior — the optimizer becomes unbounded. $\lambda \ge 0$ always.

- **Q**: What's the connection between regularization and warm-starting?  
  **A**: Warm-starting is *initialization* — where the optimizer begins. Regularization is *attraction* — where the optimizer is pulled toward as it runs. Both promote continuity; they compound. Production systems typically use both, with the same $\theta_{\mathrm{prior}}$.

**Deep dive**: [Ch 23, §23.1.4: Regularization and Overfitting Prevention](ch23_equity_model_calibration_playbooks.md#section-23-1-4-regularization-and-overfitting-prevention)

**Related**: [Warm-starting](#interview-warm-starting), [Model risk limits](#interview-model-risk-limits)

---

## (d) Optimization workflow {#section-40-d}

### Q40.9 Global vs Local Optimization Workflows {#interview-global-vs-local-opt}

| Field | Value |
| --- | --- |
| Family | Calibration — Optimization Workflow |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.3: Optimization Tactics](ch23_equity_model_calibration_playbooks.md#section-233-heston-calibration-tactics-and-impleme) |

#### The Core Question

The calibration loss for stochastic-vol models (Heston, SABR, Bates, …) is **non-convex**. There are multiple local minima — sometimes very different sets of parameters that all reproduce the data tolerably well, plus many spurious basins that look attractive locally but produce nonsense Greeks.

Two classes of optimizer to choose from:

- **Local** (Levenberg–Marquardt, BFGS, Newton): fast, accurate near a good starting point, but blind to the global landscape — once it descends into a basin, it stays there.

- **Global** (differential evolution, simulated annealing, basin-hopping, multi-start): explores the whole parameter space, escapes bad basins, but expensive — orders of magnitude slower.

How do you combine them?

#### The Standard Recipe — Hybrid

Production systems almost always use a **hybrid** workflow:

```
  Global pass         Local pass
  ───────────────► ───────────────►
   Find the right      Polish the
   basin               solution
  (coarse, slow)      (fine, fast)
```

**Step 1 — Global**: cover the parameter space coarsely with a global method. Get a rough answer that is in *the right basin*.

**Step 2 — Local**: from that warm start, run a fast local optimizer to high precision.

The split exploits the strengths of both: global gives you the right *region*, local gives you the right *number*.

#### Local Optimizers — Built for Speed Near a Good Start

| Method | Strength | Weakness |
| --- | --- | --- |
| Levenberg–Marquardt (LM) | Specialized for least-squares; fast Jacobian-based steps | Needs Jacobian; only for sum-of-squares loss |
| BFGS / L-BFGS | General-purpose; quasi-Newton; only needs gradient | A bit slower than LM for least-squares |
| Newton | Quadratic convergence | Needs Hessian; expensive per step |
| Trust-region | Robust against poor curvature estimates | More complex bookkeeping |

For calibration loss in least-squares form, **LM is the production default**. Combined with analytical or finite-difference Jacobians, it converges in 5–20 iterations from a good warm start.

#### Global Optimizers — Built to Explore

| Method | Style | Notes |
| --- | --- | --- |
| Multi-start | Run local optimizer from many random starts | Embarrassingly parallel; simplest "global" recipe |
| Differential evolution (DE) | Population-based; mutates and recombines candidates | Robust; good default for moderate dimensions |
| Simulated annealing (SA) | Accepts worse moves with decreasing probability | Slower; classical baseline |
| Basin-hopping | Random perturbation + local refinement | Effective for landscapes with many similar basins |
| Bayesian optimization | Builds a surrogate model of the loss | Excellent for expensive objectives; overkill for typical Heston |

For Heston/SABR with 5–8 parameters, **DE** is the de facto choice — it parallelizes well and handles non-convex landscapes robustly.

#### When You Don't Need a Global Pass

Most days, **warm-starting (Q40.7) makes the global pass unnecessary**. If yesterday's parameters are close to today's, local optimization from the warm start lands in the right basin in seconds.

| Situation | Workflow |
| --- | --- |
| Calm market, good warm start | Local only (5–20 iterations, seconds) |
| Cold-start required | Global → local (minutes) |
| Regime change detected | Global → local + tightened QA |
| Local fit fails QA | Fall back to global pass |

In practice, $\gt 90\\%$ of production calibrations are local-only. The global pass is reserved for cold-start, regime-change days, and QA fallback.

#### Choosing Step Sizes and Tolerances

Two knobs that determine when the optimizer stops:

- **Function tolerance**: declare convergence when the loss change between iterations is below $\epsilon_f$.

- **Parameter tolerance**: declare convergence when the parameter step size is below $\epsilon_x$.

Production defaults: $\epsilon_f \sim 10^{-6}$ in normalized loss, $\epsilon_x \sim 10^{-4}$ in normalized parameter scale.

Too tight (e.g., $\epsilon_f = 10^{-12}$) wastes time chasing noise; too loose (e.g., $\epsilon_f = 10^{-3}$) leaves you with a half-converged answer. Match tolerance to data noise — there's no point converging tighter than the data's signal-to-noise ratio.

#### Common Pitfalls

- **Local-only from a bad warm start.** LM finds a *clean* local minimum that is *not* the global one. Fitted parameters look fine; the surface is wrong. Always have a fallback global pass.

- **Global-only as a default.** Spending minutes per calibration when seconds would do. Wasteful and prevents intraday recalibration.

- **No restart on failure.** When QA gates fail, the right answer is a fallback workflow (Q40.7), not "try again with different settings." Workflow > optimizer choice.

- **Wrong tolerance.** Tight tolerance on noisy data is overconvergence; loose tolerance on clean data is underconvergence. Match data quality.

- **Ignoring the Jacobian.** LM with analytical Jacobian is 5–10× faster than with finite differences. Worth the implementation effort for production.

#### Why This Matters in Practice

- **Throughput**: hybrid global→local is the only way to recalibrate intraday on liquid books.

- **Reliability**: a tiered workflow (warm → local → fall back to global on QA failure) is robust to bad starts and regime changes.

- **Audit / governance**: validators want a documented optimizer choice and convergence criterion, not "scipy's default."

#### One-Line Memory Hook

> **Hybrid: global pass to find the basin; local pass to polish it.**
>
> Production reality: warm-start makes global unnecessary $\gt 90\\%$ of the time. Reserve global for cold-start, regime change, and QA fallback.
>
> *Levenberg–Marquardt is the production default for least-squares calibration. Differential evolution is the default global pass. Match tolerance to data SNR.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why is calibration loss non-convex?  
  **A**: Heston / SABR / Bates parameters can trade off against each other. For example, in Heston, $\kappa$ and $\theta$ partly compensate — large $\kappa$ + small $\theta$ can match data similarly to small $\kappa$ + large $\theta$. The loss surface has multiple basins.

- **Q**: When would you prefer BFGS over LM?  
  **A**: When the loss isn't a sum-of-squares (e.g., you're using Huber loss). LM is built for least-squares; BFGS is general-purpose. For calibration with squared errors, LM wins on speed.

- **Q**: How do you parallelize a global pass?  
  **A**: Multi-start is trivially parallel — N starts run independently. DE is also parallel — each generation can evaluate its population members in parallel. Bayesian optimization is harder to parallelize because each step depends on previous results.

- **Q**: Should you tune optimizer hyperparameters per asset?  
  **A**: Often yes. Heston for SPX has different curvature than for VIX or single-name. Per-asset tolerances and step sizes are worth the tuning effort for production.

**Deep dive**: [Ch 23, §23.3: Optimization Tactics](ch23_equity_model_calibration_playbooks.md#section-233-heston-calibration-tactics-and-impleme)

**Related**: [Warm-starting](#interview-warm-starting), [Regularization](#interview-regularization)

---

## (e) Arbitrage checks {#section-40-e}

*Surface-side perspective on butterfly arbitrage detection (CSV #30) lives in
ch37; see
[Q37 — Butterfly Arbitrage Detection](ch37_interview_vol_surface_models.md#interview-butterfly-arbitrage)
for the surface/density framing. This sub-section covers the
calibration-side convexity and calendar checks you run on the fitted
surface.*

### Q40.10 Butterfly Arbitrage Checks (Convexity) {#interview-butterfly-checks}

| Field | Value |
| --- | --- |
| Family | Calibration — Arbitrage Checks |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair) |

#### The Core Question

No-arbitrage forces a specific *shape* on call prices as a function of strike: **convexity**. If your fitted surface violates this, the implied probability distribution has *negative density* somewhere — which is impossible. Such surfaces produce nonsense Greeks and break hedging.

**The check**: take the second difference of call prices in strike and confirm it's non-negative everywhere. That's the butterfly arbitrage test, and it's the most basic post-fit QA gate.

#### The Math: Convexity ↔ Density ↔ No Arbitrage

Three equivalent statements:

**(1) Convexity in strike.**

For any fixed maturity $T$, call prices $C(K, T)$ must be a convex function of strike $K$:

$$\frac{\partial^2 C}{\partial K^2} \ge 0.$$

**(2) Non-negative state-price density (Breeden–Litzenberger).**

The risk-neutral probability density of $S_T$ at level $K$ is:

$$\phi(K, T) = e^{rT} \frac{\partial^2 C}{\partial K^2}.$$

A density must be non-negative ⇒ $\partial^2 C / \partial K^2 \ge 0$ ⇒ same as (1).

**(3) Long butterfly spread is non-negative.**

A *butterfly spread* is the position $+1$ call at $K-h$, $-2$ calls at $K$, $+1$ call at $K+h$. Its payoff at maturity is non-negative for any $S_T$ (it's a "tent"). So its price must also be non-negative:

$$C(K-h) - 2 C(K) + C(K+h) \ge 0.$$

This is the discrete second-difference of $C$ in strike — the discrete version of (1).

The three statements are mathematically equivalent. **Pick (3) for QA**: it works on any discrete grid of fitted prices.

#### The Production Test

For each (strike, maturity) triple in your grid:

$$\Delta_K^2 C := \frac{C(K-h) - 2 C(K) + C(K+h)}{h^2} \ge -\epsilon,$$

where $\epsilon$ is a small tolerance (typical: half the bid-ask spread at strike $K$). If $\Delta_K^2 C \lt -\epsilon$ at any strike, the surface fails butterfly QA.

The tolerance $\epsilon$ matters because:

- Small numerical violations from finite-precision pricing don't represent real arbitrage.

- Bid-ask uncertainty means very small negative values are within market noise.

- A strict $\ge 0$ rule would over-flag. A reasonable rule is "no violation larger than typical bid-ask half-spread."

#### Intuition: Why the Density Has to Stay Non-Negative

Take a healthy slice first — call prices strictly decreasing in strike, with the curve bending the right way: $C(95) = 5.50$, $C(100) = 2.30$, $C(105) = 0.50$.

$$C(95) - 2 C(100) + C(105) = 5.50 - 4.60 + 0.50 = 1.40 \ge 0 \quad \checkmark$$

Now suppose the calibration produced $C(100) = 3.50$ at the ATM strike instead, leaving the wings unchanged:

$$C(95) - 2 C(100) + C(105) = 5.50 - 7.00 + 0.50 = -1.00 \lt 0 \quad \times$$

What does $-1.00$ mean economically? The butterfly position (long 1 call at 95, short 2 at 100, long 1 at 105) costs $-1.00$ to put on — i.e., you receive $1.00$ in cash today. Its payoff at maturity is the "tent" $\max(S_T - 95, 0) - 2\max(S_T - 100, 0) + \max(S_T - 105, 0)$, which is non-negative for every $S_T$ and strictly positive between 95 and 105. Non-negative payoff plus positive cash today = riskless arbitrage. That cannot happen in equilibrium.

Equivalently, by Breeden–Litzenberger the implied risk-neutral density at $K = 100$ would be negative — impossible.

Either way, the conclusion: the surface is broken. Reject it.

#### What Causes Violations?

| Cause | Diagnostic | Fix |
| --- | --- | --- |
| Bad market quote (stale, fat-finger) | Single-strike outlier; PCP violated | Filter quote, refit |
| Bad interpolation | Smooth violation across multiple strikes | Use shape-preserving interpolation (PCHIP, monotone splines) |
| Calibration overfit | Violation at strikes where no quotes exist | Tighter regularization; smoother model |
| Misspecified model | Persistent violations regardless of fit | Consider richer dynamics (jumps, stoch vol of vol) |
| Numerical noise (FFT/PDE) | Tiny violations, $\lvert \Delta^2 C \rvert / C \lt 10^{-6}$ | Increase grid resolution; not a real violation |

The most common in production is **bad interpolation**, especially in the wings where quotes are sparse.

#### Repair, Not Tweak

A naïve "fix" — tweak one strike's price to satisfy the check — usually breaks adjacent strikes. Repair must be done **across the slice simultaneously**, e.g.:

- Solve a constrained QP: minimize change-from-fit subject to $\Delta_K^2 C \ge 0$ at all strikes.

- Use shape-preserving interpolation that *guarantees* convexity (PCHIP for splines on $C(K)$, or SVI in vol-space which is convexity-preserving by construction).

- Iteratively project the surface onto the convex feasible set.

#### Common Pitfalls

- **Checking only fitted strikes, not interpolated ones.** A surface used downstream is interpolated to many strikes; a violation at an *interpolated* strike is just as bad as one at a fitted strike. Check on a fine grid.

- **Wrong tolerance.** Too tight ⇒ false positives from numerical noise. Too loose ⇒ real violations slip through. Typical: half the local bid-ask spread.

- **Treating the violation as the problem.** The violation is a *symptom*. Fixing the violation without finding the cause means the next calibration produces another violation.

- **Checking only one slice.** Each maturity is its own butterfly check. A surface can pass at $T_1$ and fail at $T_2$.

#### Why This Matters in Practice

- **Greeks**: a non-convex surface produces *negative gamma* somewhere — meaning gamma hedging is qualitatively wrong, not just quantitatively off.

- **Probabilities**: you can compute risk-neutral expectations from the surface ($\mathbb E^{\mathbb Q}[\Phi(S_T)]$). Negative density makes those expectations meaningless.

- **Audit**: validators ask "is your surface arbitrage-free?" The answer must be "yes, butterfly check passes everywhere with documented tolerance."

#### One-Line Memory Hook

> **Butterfly check: $C(K-h) - 2 C(K) + C(K+h) \ge 0$ at every strike.**
>
> *Equivalent to convexity in strike, equivalent to non-negative implied density (Breeden–Litzenberger).*
>
> *Violation = surface broken. Don't tweak one strike — repair across the slice with shape-preserving interpolation or constrained smoothing.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: What's a typical tolerance $\epsilon$?  
  **A**: Half the local bid-ask spread, or about 2–5 basis points of $C(K)$. Strict zero produces false positives from numerical noise; loose tolerance lets real violations slip.

- **Q**: How does this connect to implied probability density?  
  **A**: By Breeden–Litzenberger, $\phi(K) = e^{rT} \partial^2 C / \partial K^2$. So convexity ↔ non-negative density. A butterfly violation literally is the surface implying a negative probability somewhere.

- **Q**: How do you fix a violation without breaking other strikes?  
  **A**: Joint repair across the slice — constrained QP, PCHIP interpolation, or SVI in vol-space (which is convexity-preserving by construction). One-strike tweaks usually create new violations elsewhere.

- **Q**: Does the check apply to vol or to price?  
  **A**: It's stated cleanly in *price* space (convexity of $C$ in $K$). Vol-space versions exist (e.g., SVI parameter constraints) but they're more involved. For QA, working in price space is robust.

- **Q**: What if the check fails only for very wide butterflies (large $h$)?  
  **A**: The convexity condition holds *locally*; with wide $h$ you're testing a coarser version. Use small $h$ (one strike grid spacing) for the most sensitive test.

**Deep dive**: [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair)

**Related**: [Butterfly arbitrage](ch37_interview_vol_surface_models.md#interview-butterfly-arbitrage), [Surface interpolation](ch37_interview_vol_surface_models.md#interview-surface-interp)

---

### Q40.11 Calendar Arbitrage Checks (Monotone in Maturity) {#interview-calendar-arbitrage}

| Field | Value |
| --- | --- |
| Family | Calibration — Arbitrage Checks |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair) |

#### The Core Question

Where butterfly arbitrage tests *strike-direction* shape (Q40.10), calendar arbitrage tests *time-direction* shape:

**More time should never make an option worth less.**

A longer-dated call at the same strike has at least as much option value as a shorter-dated one — because you can always replicate the shorter contract from the longer one (close it out at the earlier expiry). If your fitted surface violates this, you have constructed an arbitrage.

#### The Math: Monotonicity in Maturity

For a fixed strike $K$ and two maturities $T_1 \lt T_2$, on a non-dividend-paying underlying with deterministic rates:

$$C(K, T_2) \ge C(K, T_1).$$

**Caveat.** Discrete dividends or other carry events between $T_1$ and $T_2$ can break this fixed-strike form — the forward drops by the dividend amount on the ex-date, and a longer-dated call can be worth less than a shorter-dated one at the same nominal strike. The right invariant in the presence of carry is monotonicity of total implied variance at fixed log-moneyness $k = \ln(K/F(T))$, not at fixed nominal $K$.

#### The Carry-Adjusted Form

The cleanest formulation uses **total implied variance**. Define total variance at log-moneyness $k$ and maturity $T$:

$$w(k, T) = \sigma_{\mathrm{imp}}(k, T)^2 \cdot T,$$

with $\sigma_{\mathrm{imp}}$ read off the surface at fixed log-moneyness $k = \ln(K/F(T))$.

No-calendar-arbitrage requires $w$ to be non-decreasing in $T$ at each $k$:

$$w(k, T_2) \ge w(k, T_1) \quad \text{for } T_2 \ge T_1.$$

Equivalently, *forward-implied vol must be real (non-negative)*. Forward variance $w(k, T_2) - w(k, T_1)$ is the variance contribution of the period $[T_1, T_2]$ at that log-moneyness; it must be non-negative.

This carry-clean form is what surface validators use in practice. In what follows we drop the $k$ argument and write $w(K, T)$ when the moneyness convention is fixed; the monotonicity statement still applies "at each forward-adjusted slice."

#### Why It's Easy to Get Wrong

In raw price space $C(K, T)$, calendar checks are *fragile*. They depend on consistent:

- Discount curve (rates).

- Dividend assumptions (discrete vs continuous).

- Forward conventions (delivery date, holiday adjustments).

- Strike interpretation (fixed strike vs fixed moneyness).

A violation in price space could be a real arbitrage *or* a carry-convention mismatch. To diagnose, convert everything to total implied variance $w$ and re-check.

In **total-variance space**, the test is unambiguous: $w(K, T_2) \ge w(K, T_1)$. If this passes, the surface is calendar-arbitrage-free regardless of the carry curves used.

#### The Production Test

For each strike $K$ and consecutive maturities $T_j, T_{j+1}$:

$$w(K, T_{j+1}) - w(K, T_j) \ge -\epsilon,$$

where $\epsilon$ is a small tolerance reflecting bid-ask uncertainty (typical: a few bps in vol-points-squared).

If the check fails:

- A violation at the *same strike* across two maturities ⇒ likely carry-convention error (recompute forward).

- A violation at a *forward-adjusted moneyness* ⇒ real surface inconsistency requiring repair.

- A violation only at *interpolated* maturities ⇒ time-interpolation method is non-monotonic; switch to monotone-in-T interpolation (e.g., linear-in-total-variance).

#### Worked Example

Suppose at $K = 100$:

| Maturity (months) | Implied vol (annualized) | $T$ (years) | Total variance $w = \sigma^2 T$ |
| --- | --- | --- | --- |
| 1M | 0.20 | 0.083 | 0.00333 |
| 3M | 0.18 | 0.250 | 0.00810 |
| 6M | 0.17 | 0.500 | 0.01445 |
| 12M | 0.16 | 1.000 | 0.02560 |

Even though *implied vol decreases with maturity* (downward-sloping term structure — common in equity), *total variance still increases* with $T$. No calendar arbitrage. Good.

If 12M was at $\sigma = 0.10$, then $w_{12M} = 0.01000$, less than $w_{6M} = 0.01445$. That would be a calendar arbitrage: forward variance from 6M to 12M would be negative.

The lesson: **vol decreasing in T is fine; total variance decreasing in T is not.** This catches a lot of subtle calendar bugs.

#### Common Pitfalls

- **Mixing carry conventions.** A 1M quote with one dividend assumption and a 6M quote with a different one can produce a fake calendar violation. *Always run the check in carry-clean form (total variance).*

- **Time interpolation that isn't monotone.** Cubic splines on $\sigma(T)$ can be non-monotone even when the data points are. Use linear-in-total-variance or other monotone interpolation in $T$.

- **Fixed-strike vs fixed-moneyness.** Term structure of vol at a fixed strike isn't the same as at fixed moneyness. Make the comparison consistent.

- **Ignoring discrete dividends.** A dividend between $T_1$ and $T_2$ creates a price-space drop unrelated to vol; the carry-clean check absorbs this correctly, the price-space check doesn't.

- **Single-strike checks only.** Calendar arbitrage can hide in some strikes and not others. Check on a grid of strikes — at least ATM and several wing points per maturity pair.

#### Why This Matters in Practice

- **Forward vol pricing**: forward variance and forward vol are derivatives of $w(K, T)$ in $T$. Negative forward variance means forward vol is imaginary — you cannot price forward-starting options on the surface.

- **Time interpolation**: surface use cases (interpolating to a non-quoted maturity) require monotone $w$. A surface with calendar violations cannot be safely interpolated in time.

- **Audit**: validators check both butterfly and calendar; either failure blocks production.

#### One-Line Memory Hook

> **Calendar check: total variance $w(K, T) = \sigma^2(K, T) \cdot T$ must be non-decreasing in $T$ at each strike.**
>
> Vol can decrease with maturity; total variance cannot. If $w$ decreases, forward variance is negative — a real arbitrage.
>
> *Always check in carry-clean form. Price-space violations may just be carry-convention mismatches; total-variance violations are real.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why total variance and not implied vol?  
  **A**: Implied vol can legitimately decrease with maturity (downward-sloping term structure is common in equity). What can't decrease is *total* variance, because forward variance over $[T_1, T_2]$ is $w(T_2) - w(T_1)$ and must be non-negative.

- **Q**: What's "forward implied vol"?  
  **A**: $\sigma_{\mathrm{fwd}}(T_1, T_2) = \sqrt{(w(T_2) - w(T_1)) / (T_2 - T_1)}$. This is the implied vol of an option starting at $T_1$ and expiring at $T_2$. Calendar arbitrage means this is undefined (square root of a negative).

- **Q**: How is calendar interp usually done in production?  
  **A**: Linear-in-total-variance interpolation: between two maturities $T_1, T_2$ at fixed strike, $w(T) = \alpha w(T_1) + (1-\alpha) w(T_2)$ with $\alpha = (T_2 - T) / (T_2 - T_1)$. Monotone by construction.

- **Q**: What if my data violates calendar arbitrage?  
  **A**: Two cases. (1) The market quotes themselves violate it (rare but possible during dislocations) — treat the violating maturity as suspect data. (2) Your interpolation is non-monotone — switch to linear-in-$w$. Don't repair by brute-force capping; that creates discontinuities.

**Deep dive**: [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair)

**Related**: [Surface interpolation](ch37_interview_vol_surface_models.md#interview-surface-interp), [Vol surface](ch37_interview_vol_surface_models.md#interview-vol-smile)

---

## (f) Diagnostics & QA {#section-40-f}

### Q40.12 Diagnostic Plots and Residual Structure {#interview-model-diagnostics}

| Field | Value |
| --- | --- |
| Family | Calibration — Diagnostics & QA |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.4.1: Drift Analysis and Diagnostics](ch23_equity_model_calibration_playbooks.md#section-23-4-1-parameter-drift-analysis-and-diagnostics) |

#### The Core Question

Calibration finished. RMSE looks fine. **Are you done?**

No. RMSE is a *single* number compressing the entire fit into one summary. A surface can have RMSE = 0.20 vol-pts in two completely different ways:

- **Random residuals** scattered evenly across strikes and maturities — good.

- **Structured residuals** showing a clear pattern (e.g., short-dated wings systematically over-priced) — a model or data bug masquerading as a "decent fit."

Diagnostic plots reveal the *pattern* in residuals. **Random = good; structured = signal.** Each pattern points to a specific class of bug.

#### The Three Plots You Run Every Day

**(1) Residual heatmap by (strike, maturity).**

A 2D color map: rows = maturities, columns = strikes/moneyness, color = signed residual $C_i^{\mathrm{mkt}} - C_i^{\mathrm{model}}$ (or vol residual, since vol residuals are dimensionless).

What to look for:

- **Random scatter** of red and blue ⇒ healthy fit.

- **One row red, others fine** ⇒ that maturity's data or carry is wrong.

- **One column red across all maturities** ⇒ that strike's quote is bad, *or* the smile parameterization can't match the wing shape.

- **Diagonal pattern** ⇒ time-strike interaction not captured by the model.

**(2) Residuals vs moneyness, by maturity.**

Line plots: x-axis = moneyness ($K/F$ or $\ln(K/F)/\sigma\sqrt{T}$), y-axis = residual, one line per maturity.

What to look for:

- **Flat zero line** ⇒ healthy.

- **Smile shape in residuals** ⇒ model can't capture the smile (e.g., trying to fit Heston when SVI/SABR would do better).

- **Asymmetric shape (steeper on puts)** ⇒ skew not fully captured; consider a more flexible $\rho$ structure or jumps.

**(3) Residuals over time.**

For a fixed strike-maturity, plot residual day-by-day for a rolling 30-day window.

What to look for:

- **Centered around zero, no autocorrelation** ⇒ healthy.

- **Drift** (residuals trending up or down) ⇒ slow regime change the model isn't tracking; consider re-tuning regularization or refreshing the prior.

- **Sudden jump** ⇒ data event or calibration instability that day (cross-check with parameter dashboard).

#### Pattern → Cause Mapping

| Residual pattern | Likely cause |
| --- | --- |
| Random scatter | Healthy fit; nothing to fix |
| Smile-shaped residuals across all maturities | Model too rigid; wrong parameterization (try richer model) |
| Same sign at all wings, opposite at ATM | Wing extrapolation method wrong (e.g., not Lee-bound respecting) |
| One maturity systematically off | Wrong forward / discount / dividend at that maturity |
| Term-structure tilt (short over, long under) | Wrong rates or term-structure of vol mismatch |
| Spikes only at near-zero-vega strikes | Not a real residual — implied vol inversion noise; filter |
| Spike at one specific strike, all maturities | Bad market quote (stale, fat-finger); filter |
| Sudden change pattern day-over-day | Calibration instability or regime shift; cross-check parameters |
| Numerical noise at high $K$ (FFT/COS) | Pricer grid too coarse; refine |

The map isn't deterministic — patterns can have multiple causes — but it narrows the search dramatically.

#### Beyond RMSE: Useful Aggregate Stats

| Metric | What it tells you | Healthy threshold (typical SPX) |
| --- | --- | --- |
| RMSE (vol pts) | Overall fit quality | $\lt 0.30$ |
| Max abs residual | Worst-case quote miss | $\lt 1.0$ vol pt |
| RMSE by tenor bucket (1M, 3M, 6M, 1Y) | Where fit is weak | Each bucket $\lt 0.40$ |
| RMSE by delta bucket (25Δ, ATM, 75Δ) | Skew vs ATM accuracy | Each bucket $\lt 0.40$ |
| Fraction within bid-ask | Production sanity | $\gt 90\\%$ |
| Residual autocorrelation (1-day) | Stability over time | $\lvert \rho \rvert \lt 0.3$ |

A fit can have great overall RMSE but fail any of these. Production dashboards show all of them.

#### Common Pitfalls

- **One number, one decision.** RMSE alone is a compression that hides where the residuals live. Always disaggregate by maturity bucket, delta bucket, or strike range.

- **Plot once, look once.** Diagnostic plots are most useful in *time series*. Yesterday's heatmap was random; today's has a pattern → that's a signal. Save and review history.

- **Ignoring autocorrelation.** Day-to-day residuals at the same strike-maturity should look like noise. If yesterday's residual sign predicts today's, your model has a systematic bias accumulating.

- **Vol residuals when vols don't exist.** In deep wings or near zero-vega, implied vol is unstable. Stick to *price* residuals there, or filter the wings.

- **Confusing fit quality with model quality.** A perfectly fit surface using a bad model still produces wrong Greeks. Diagnostic plots catch model misspecification; arbitrage gates catch surface inconsistency. Run both.

#### Why This Matters in Practice

- **Bug detection**: residual patterns are the single most reliable early-warning system for data, model, and numerical bugs. They surface issues that RMSE hides.

- **Model selection**: when residuals show smile shape under a Heston fit but flatten under SVI, you have empirical evidence the model needs to change.

- **Audit / governance**: validators want documented residual diagnostics, not RMSE alone. "Residuals random across all buckets, max in any cell $\lt 0.4$ vol pt" beats "RMSE = 0.22."

#### One-Line Memory Hook

> **Random residuals = healthy. Structured residuals = signal.**
>
> *RMSE is a one-number summary that hides patterns. Always disaggregate: heatmap by (K, T), residuals vs moneyness per maturity, residuals over time per strike.*
>
> *Pattern → cause: smile-shaped residuals = model too rigid; one-row off = bad carry; spike at one strike = bad quote; growing autocorr = systematic bias.*

---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: How often should you look at diagnostic plots?  
  **A**: Every calibration run, automated. Visual review by a human at least daily for the production surface; on-demand whenever an alert fires (parameter jump, RMSE outlier, arbitrage breach).

- **Q**: What's the difference between a vol residual and a price residual?  
  **A**: Vol residuals ($\sigma_{\mathrm{mkt}} - \sigma_{\mathrm{mdl}}$) are dimensionless and comparable across strikes/maturities — good for the heatmap. Price residuals ($C_{\mathrm{mkt}} - C_{\mathrm{mdl}}$) preserve dollar magnitude — good for PnL impact. Show both.

- **Q**: How do you tell model misspecification from data noise?  
  **A**: Misspecification produces *systematic* residual patterns (smile shape, term-structure tilt). Data noise produces *random* residuals or single-cell spikes. The autocorrelation test helps: noise is uncorrelated day-to-day; misspecification produces persistent patterns.

- **Q**: When do residuals lie?  
  **A**: When you compute them in the wrong space. Vol residuals near zero-vega strikes are unstable; price residuals at deep ITM/OTM are dominated by intrinsic value. Check both, and filter the unreliable cells.

**Deep dive**: [Ch 23, §23.4.1: Drift Analysis and Diagnostics](ch23_equity_model_calibration_playbooks.md#section-23-4-1-parameter-drift-analysis-and-diagnostics)

**Related**: [FFT](ch39_interview_numerical_pde_transform.md#interview-fft), [COS](ch39_interview_numerical_pde_transform.md#interview-cos), [Surface QA](#interview-surface-qa)

---

### Q40.13 Surface QA Checklist (Production Hygiene) {#interview-surface-qa}

| Field | Value |
| --- | --- |
| Family | Calibration — Diagnostics & QA |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22: Surface QA and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair), [Ch 23: Production Readiness Checklist](ch23_equity_model_calibration_playbooks.md#production-readiness-checklist) |

#### The Core Question

A fitted surface gets used by **everyone downstream**: risk, hedging, exotic pricing, P&L explain, regulatory reporting. If the surface is bad, every downstream consumer is poisoned silently.

The cost of a bad surface going live can dwarf the cost of having no surface at all (which at least triggers a manual review). So before any surface flows downstream, it must clear a **disciplined, repeatable, automated checklist** — the *surface QA gate*.

This is the production equivalent of "pre-flight checks." Pilots don't skip them just because the plane looked fine yesterday.

#### The Five Layers of Surface QA

| Layer | What it checks | Tools | When it fires |
| --- | --- | --- | --- |
| **(1) No-arbitrage** | Butterfly + calendar shape constraints | Q40.10, Q40.11 | Before publishing surface |
| **(2) Fit quality** | Residuals vs bid-ask | Q40.12 | After every calibration |
| **(3) Greek sanity** | Gamma, vanna, volga spikes | Compare to yesterday | Before publishing |
| **(4) Stability** | Parameter and surface day-on-day moves | Q40.6 | After calibration |
| **(5) Explain** | PnL decomposition reasonableness | Reconciliation system | EOD; flags for next morning |

Each layer answers a different question. Skipping any one creates a blind spot.

#### Layer (1) — No-Arbitrage Gates

The hard floor. If butterfly or calendar checks fail anywhere on the *fitted grid* or on the *interpolation grid*, **block the surface from publishing**.

This is non-negotiable. A surface that admits arbitrage produces nonsense Greeks and corrupts risk reports. There is no "small violation we can live with."

#### Layer (2) — Fit Quality Within Bid-Ask

For each quote used in calibration:

- Is the model price within $[C^{\mathrm{bid}}, C^{\mathrm{ask}}]$?

Aggregate metric: **fraction of quotes inside spread**. Production target: $\gt 90\\%$ for liquid markets, $\gt 80\\%$ for less liquid.

A fit that has great mid-RMSE but most quotes outside spread is *worse* than one that fits within bid-ask everywhere with higher mid-RMSE.

#### Layer (3) — Greek Sanity Checks

Compute the same Greeks (delta, gamma, vega, vanna, volga) at standard test points (ATM, ±1σ, ±2σ wings) and compare to:

- Yesterday's Greeks (smooth day-over-day = good).

- Greeks computed under a fallback model (e.g., a simpler local-vol surface) — large divergence is a red flag.

- Closed-form Black–Scholes Greeks at ATM (should match within 5%).

**Watch for**: gamma spikes near a single strike (often indicates a fitted-density discontinuity), negative gamma anywhere (arbitrage hint), vega flipping sign across strikes.

#### Layer (4) — Stability vs Yesterday

Already covered in Q40.6, but the QA layer's job is to *block* if any of:

- Parameter z-score $\gt 5$ (extreme jump unexplained by market).

- Surface ATM-vol move $\gt 3 \times$ today's spot move (decoupling from market).

- New parameter pinned to boundary (Q40.5).

This catches calibration instability before it propagates.

#### Layer (5) — PnL Explain

After end-of-day, decompose the day's PnL:

$$\Delta \mathrm{PnL} = \Delta_{\mathrm{spot}} + \Delta_{\mathrm{vol}} + \Delta_{\mathrm{theta}} + \Delta_{\mathrm{cross}} + \Delta_{\mathrm{residual}}.$$

The "residual" leg should be small. A growing residual means the model and the market are diverging — **a surface QA failure manifesting as PnL noise**.

This layer catches issues the other four miss, like model misspecification accumulating slowly.

#### The Daily QA Gate (Production Form)

```
function surface_QA_gate(surface):
    # Layer 1 — no-arbitrage (BLOCKING)
    if not butterfly_check(surface):    return BLOCK("butterfly fail")
    if not calendar_check(surface):     return BLOCK("calendar fail")

    # Layer 2 — fit quality (BLOCKING if extreme)
    in_spread = fraction_within_bidask(surface)
    if in_spread < 0.70:                return BLOCK("fit quality")
    elif in_spread < 0.90:              FLAG("fit quality marginal")

    # Layer 3 — Greek sanity
    if greek_anomaly(surface):          FLAG("greek spike")

    # Layer 4 — stability
    if parameter_z_max > 5:             return BLOCK("instability")
    elif parameter_z_max > 3:           FLAG("parameter jump")

    # Layer 5 — explain (lagged, EOD)
    if pnl_residual_growing(history):   FLAG("explain drifting")

    return PUBLISH(surface)
```

Two outcomes: **BLOCK** (don't use the surface; fall back to last-known-good) or **FLAG** (publish but alert humans to review).

#### Common Pitfalls

- **Fit-quality fixation.** "RMSE was low" is not a complete answer. Surface QA is multi-layer; missing layers is missing risks.

- **No automated blocking.** If QA "raises an alert" but the surface still publishes, the alert is theater. Block first, alert second.

- **Same thresholds forever.** Markets change; thresholds calibrated in calm regimes are too tight in stressed ones. Periodically re-tune all five layers.

- **Manual override without trail.** When humans override a BLOCK, log it with a reason. "I checked, looks fine" is not a reason; "regime shift confirmed via news + spot move" is.

- **Skipping QA on intraday recalibrations.** Intraday runs have less time but the same risk. Maintain abbreviated but real QA on every run.

#### Why This Matters in Practice

- **Risk hygiene**: bad surfaces silently corrupt risk, hedging, exotic prices, and PnL. QA is the firewall.

- **Regulatory**: many jurisdictions require documented model validation. The QA gate, with its logged passes/fails, *is* the validation evidence.

- **Trader trust**: a desk that knows its surface comes with a five-layer QA stamp will trust the Greeks. Without QA, every surface is suspect.

#### One-Line Memory Hook

> **Surface QA = the pre-flight checklist before a surface flows downstream.**
>
> *Five layers: no-arbitrage, fit quality, Greek sanity, stability, PnL explain. Skip any layer = blind spot.*
>
> *Block first, alert second. Manual overrides require logged reasons. Automation isn't optional — bad surfaces poison every consumer silently.*

---

**Difficulty**: Senior (production)

**Follow-up questions**:

- **Q**: What's the highest-priority QA layer?  
  **A**: No-arbitrage. A surface with arbitrage produces nonsense Greeks; every other QA layer is moot if this fails. Always check butterfly + calendar first.

- **Q**: How do you set thresholds for the layers?  
  **A**: Empirically — backtest the historical distribution of each metric in calm conditions and set thresholds at 3σ–5σ above. Re-tune periodically (quarterly is typical) and during regime shifts.

- **Q**: What's the cost of false positives in QA?  
  **A**: Operational — humans have to review and override. Tolerable. The cost of false *negatives* (bad surface published) is much higher: corrupted hedges, wrong risk numbers, audit findings. Bias toward false positives.

- **Q**: How does QA interact with the calibration optimizer?  
  **A**: QA runs *after* the optimizer finishes. If QA fails, the workflow falls back (last-known-good, cold-restart, escalation per Q40.7). The optimizer doesn't need to know about QA; QA is the gatekeeper between optimizer output and downstream systems.

**Deep dive**: [Ch 22: Surface QA and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair), [Ch 23: Production Readiness Checklist](ch23_equity_model_calibration_playbooks.md#production-readiness-checklist)

**Related**: [P&L Explain](ch42_interview_risk_jumps_xva.md#interview-pl-explain), [Model risk limits](#interview-model-risk-limits)

---

## (g) Operational {#section-40-g}

### Q40.14 Intraday Recalibration (Event-Driven vs Scheduled) {#interview-intraday-recal}

| Field | Value |
| --- | --- |
| Family | Calibration — Operational |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 23, §23.4.2: Warm Start + Regime Detection](ch23_equity_model_calibration_playbooks.md#section-23-4-2-warm-start-strategies-and-regime-detection) |

#### The Core Question

Daily calibration is universal. But during the trading day, the market keeps moving. Should you re-calibrate intraday too?

**Yes, but how often?** That's the trade-off:

- **Recalibrating more frequently** keeps the surface in sync with current prices → tighter Greeks, better hedges.

- **Recalibrating less frequently** is operationally simpler and *avoids chasing noise* — every recalibration adds variance.

The answer is almost always a **hybrid**: scheduled runs at fixed intervals, plus event-driven triggers for genuinely large moves. Pure schedule wastes effort on calm hours; pure event-driven is fragile (events can be wrong); the hybrid is what production looks like.

#### The Two Triggering Modes

**(a) Scheduled (time-based).**

Recalibrate every $\Delta t$ minutes regardless of market activity:

| Frequency | Setting |
| --- | --- |
| EOD only | Lowest cost; surface stale during the day |
| Hourly | Reasonable for moderate-vol markets |
| Every 15 min | Common for active equity derivatives |
| Every 1–5 min | Liquid intraday markets (high-frequency vol books) |
| Every tick | Streaming surfaces (rare; very specialized) |

The cost grows roughly inversely with frequency. So does the noise.

**(b) Event-driven (trigger-based).**

Recalibrate when a specific signal fires, regardless of the schedule:

| Trigger | Why |
| --- | --- |
| Spot move $\gt N$-stdev | Probable regime/skew shift |
| ATM vol move $\gt N$ pts | Vol regime shift |
| Quote update on K key strikes | Surface input refreshed |
| Calendar event (FOMC, earnings opening) | Anticipated structural change |
| Manual desk request | Trader sees something unusual |

Triggers fire fast — when something *actually changed* — instead of running on a clock that might be too fast or too slow.

#### The Hybrid: Best of Both

Production systems combine the two:

```
every Δt minutes:
    if no_events_pending:
        run_scheduled_recalibration()

on event_trigger:
    if event_severity_above_threshold:
        run_event_driven_recalibration()
        reset_schedule_timer()
```

The schedule provides a *baseline freshness*. The triggers provide *responsiveness* when the market really moves.

#### When NOT to Recalibrate

Frequency isn't the only consideration. Sometimes you should *not* recalibrate even when scheduled:

| Condition | Reason |
| --- | --- |
| Market open / close ($\pm 30$ min) | Wide spreads, microstructure noise |
| Data outage / feed staleness | Bad inputs → bad outputs |
| Around scheduled events (e.g., $\pm 5$ min around FOMC) | Quotes are noisy and not informative; let it settle |
| QA gate just failed | Investigate first, don't churn |
| Spread widening event | Quote-quality dropped; recalibrating chases noise |

A surface that knows when to *stay still* is more robust than one that recalibrates eagerly.

#### Cost vs Benefit

The cost of an intraday recalibration:

- Compute (typically seconds with warm-start, Q40.7).

- Calibration noise (each fit moves parameters slightly even on calm data).

- Operational load (logs, alerts, monitoring).

The benefit:

- Tighter PnL explain (Greeks reflect current market).

- Faster reaction to genuine moves.

The break-even: how much value is *lost* by holding stale Greeks? For a hedging desk, holding Greeks across a 50bp spot move during fast markets can cost more than several recalibration noise events. For a low-frequency book, it doesn't matter.

**Choose your frequency by your book's gamma exposure**, not by what other shops do.

#### Common Pitfalls

- **Aggressive recalibration during stress.** When spreads widen and prints get noisy, recalibrating *more* makes you chase noise. Detect data quality and back off.

- **No "skip" logic.** Forcing recalibration through a data outage produces a bad surface, not a fresh one.

- **Triggers too sensitive.** Every 5bp spot move triggering a full recalibration creates churn. Set thresholds at $\sim 3 \sigma$ of typical intraday moves.

- **No QA on intraday runs.** Every recalibration runs through the same surface QA gate (Q40.13). Skipping QA "because it's just intraday" defeats the purpose.

- **Stale warm-start across long gaps.** If the previous calibration is hours old (lunch, network gap), the warm-start may be far from current; either run a global pass or accept slower convergence.

#### Why This Matters in Practice

- **Hedging tightness**: stale Greeks during fast markets cost real PnL. Active books recalibrate every 5–15 min during the day.

- **Robustness**: knowing when to *not* recalibrate is as important as knowing when to. Smart skip logic prevents bad surfaces during data outages.

- **Trader trust**: a desk that sees the surface following the market in real time builds trust. A surface that lags or churns erodes it.

#### One-Line Memory Hook

> **Intraday recalibration is a hybrid: scheduled $\Delta t$ + event-driven triggers.**
>
> *More frequent ⇒ tighter Greeks but more noise. Match frequency to the book's gamma exposure and the market's typical intraday move.*
>
> *Skip recalibration when data quality is poor (outages, wide spreads, around scheduled events). Every run goes through the same QA gate.*

---

**Difficulty**: Senior (production operations)

**Follow-up questions**:

- **Q**: What's a typical intraday recalibration interval?  
  **A**: 5–15 minutes for liquid equity vol; hourly for less active markets; tick-level only for streaming surfaces (rare). The choice is set by gamma exposure, market liquidity, and infrastructure cost — not by uniform best practice.

- **Q**: How do you set event triggers?  
  **A**: Calibrate to historical intraday move distributions. Trigger thresholds at $\sim 3\sigma$ of typical 5-minute moves. Re-tune quarterly. Always include scheduled-event triggers (FOMC, earnings) regardless of move size.

- **Q**: Should intraday calibrations replace EOD?  
  **A**: No — EOD is the official "snapshot" for risk reporting, audit, regulatory. Intraday provides *operational* surfaces for hedging; EOD provides *governance* surfaces. Both run.

- **Q**: How does intraday QA differ from EOD?  
  **A**: Same five layers (Q40.13) but with potentially looser thresholds for fit quality (intraday data is noisier) and stability (parameters expected to move). No-arbitrage gates remain hard. PnL explain is EOD-only.

**Deep dive**: [Ch 23, §23.4.2: Warm Start + Regime Detection](ch23_equity_model_calibration_playbooks.md#section-23-4-2-warm-start-strategies-and-regime-detection)

**Related**: [Calibration stability](#interview-calibration-stability), [Data QA](#interview-surface-qa)

---

### Q40.15 Pin Risk into Expiry (Calibration View) {#interview-pin-risk-calibration}

| Field | Value |
| --- | --- |
| Family | Calibration — Operational |
| Phase | P5 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 12, §12.3: Gamma and Convexity](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity), [Ch 27: Governance and Operational Controls](ch27_model_validation_monitoring_governance.md#section-27-5-governance-documentation-audit) |

#### The Core Question

On expiry day, with spot $S$ near strike $K$, the option's behavior changes dramatically:

- **Gamma** spikes — a small spot move can flip delta from near-zero to near-one (or vice versa).

- **Theta** crashes — time value vanishes in hours.

- **Implied vol** becomes a noisy fitting target — model price is dominated by intrinsic, not by vol.

This is **pin risk**: the operational and modeling risk of holding option positions whose payoff depends on whether spot finishes one penny above or below a specific strike.

From a calibration perspective, pin risk creates two distinct problems:

1. **The model itself struggles** near expiry — implied vol becomes ill-defined as $\nu \to 0$.

2. **Calibration noise has outsized P&L impact** — a tiny vol error at a near-expiry strike can flip your delta hedge, generating large slippage.

#### Why Gamma Spikes Near Expiry

Black–Scholes gamma:

$$\Gamma_{\mathrm{BS}} = \frac{\phi(d_1)}{S \sigma \sqrt{T}}.$$

As $T \to 0$ at-the-money, the denominator vanishes and $\Gamma \to \infty$. Concretely, ATM gamma scales like $1/\sqrt{T}$, so:

| Time to expiry | ATM gamma (relative to 1Y) |
| --- | --- |
| 1 year | 1 |
| 1 month | $\approx 3.5$ |
| 1 week | $\approx 7.2$ |
| 1 day | $\approx 19$ |
| 1 hour | $\approx 94$ |

(Using a 365-day calendar-time convention for consistency: $1/\sqrt{T}$ with $T$ in years gives $\sqrt{365 \cdot 24} \approx 93.6$ for one hour. Trading-time conventions — 252 days, 6.5 hours/day — give $\sqrt{252 \cdot 6.5} \approx 40$, so the right number depends on what your model calls "year." Pick a convention and stick to it.)

Hedging a position whose gamma is $\sim 100\times$ normal in the final hour is operationally extreme.

#### Why Calibration Becomes Brittle

Three calibration-specific problems near expiry:

**(1) Vega goes to zero.**

For very-short-dated options, $\nu = S \sqrt{T} \phi(d_1) \to 0$. Vega-weighted calibration (Q40.3) gives these options huge weights *unless* you floor vega or filter the wings.

**(2) Implied vol becomes unstable.**

Inverting BS price to vol when vega is tiny gives noisy answers — a one-cent price error implies a multi-vol-point shift. Vol residuals near expiry are not informative.

**(3) Discrete dividends dominate.**

If a dividend falls inside the next few days of the option's life, the forward jumps. Calibration without dividend-aware forwards produces large near-expiry residuals from a real cause.

Production response: **near-expiry options are typically *down-weighted* or *excluded* from the calibration**. Their implied vol contributes little signal; their numerics contribute a lot of noise.

#### The Pin Risk Lifecycle (from a calibration standpoint)

| Days to expiry | Calibration treatment |
| --- | --- |
| $\gt 14$ | Standard inclusion |
| 7–14 | Standard inclusion; monitor residuals |
| 2–7 | Down-weight; tighter vega floor |
| $\le 1$ | Often *excluded* from calibration; price by intrinsic + small vol value |
| Hours to expiry | Surface frozen; manual hedging logic dominates |

The transition from "model" to "operational" governance of these positions is gradual but real.

#### Operational Mechanics That Modeling Can't Fix

Even a perfect calibration doesn't solve the operational issues:

- **Settlement style** — cash-settled vs physically-settled: if the holder of an ITM call exercises, the writer must deliver shares. The risk of being assigned exists *until* expiry settles.

- **Exercise style** — American options can be exercised early; European cannot. Both have pin risk at expiry, but American has *additional* assignment risk earlier.

- **Settlement price determination** — the official settlement price (often a special averaging window or auction) can differ from continuous market price. Pinning at the settlement *number* matters more than pinning at the close.

- **Liquidity collapse into the close** — trying to delta-hedge a 100×-gamma position in the last 15 minutes when liquidity is thin is its own problem.

Models help quantify the risk; they don't make it go away. **Pin risk is fundamentally an operational risk** that calibration can prepare for but not eliminate.

#### Calibration-Side Best Practices

1. **Filter or down-weight near-expiry quotes** — they contribute noise, not information.

2. **Use a dedicated short-dated parameterization** — for $T \lt 1$ week, switch to a flexible local-vol slice rather than fitting Heston dynamics that don't matter at this horizon.

3. **Forward-aware pricing** — if dividends fall in the option's life, use the *correct* forward, not a continuous-yield approximation.

4. **Hedging governance, not just modeling** — pin-risk positions get manually-supervised hedging, with documented escalation when gamma exceeds desk limits.

5. **Settlement-aware Greeks** — at expiry, Greeks against *settlement price* matter more than Greeks against last trade. Compute both.

#### Common Pitfalls

- **Treating pin risk as just gamma.** Pin risk is gamma + assignment mechanics + liquidity + settlement quirks. Modeling only the first underestimates the whole.

- **Including near-expiry quotes in main calibration.** They drag the optimizer into noisy regions; the surface gets worse for *every* maturity.

- **Using continuous-yield dividends near expiry.** A USD 2 discrete dividend in two days is a USD 2 forward shift — a continuous yield model misses this.

- **Forgetting timezone / settlement window.** Pin risk doesn't end at the last trade; it ends at the *settlement determination*, which can be a 30-minute averaging window.

- **No manual oversight in the final hour.** Automated hedging of $100\times$-gamma positions in the close is a known way to lose money. Have humans involved.

#### Why This Matters in Practice

- **PnL impact**: pin risk events can cost more in a single afternoon than a month of normal hedging slippage.

- **Audit / governance**: pin-risk policies (limits, escalation, manual oversight) are explicit components of model risk frameworks. The calibration team owns the modeling layer; the desk owns the operational layer.

- **Surface integrity**: keeping near-expiry quotes out of the main fit prevents pin-risk noise from corrupting the rest of the surface.

#### One-Line Memory Hook

> **Pin risk = high gamma + assignment uncertainty + liquidity collapse, all in the final hours.**
>
> Gamma scales like $1/\sqrt{T}$ — relative to a 1-year baseline, ATM gamma is ~19× at 1 day and ~94× at 1 hour (calendar-time convention).
>
> *From a calibration standpoint: down-weight or filter near-expiry quotes; their vol is noise. The risk itself is operational — modeling helps but doesn't solve it.*

---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why filter near-expiry options from calibration?  
  **A**: Their vega is small, so vol inversion is unstable, and any vol error has outsized impact on the loss. Including them either (a) corrupts the rest of the surface (if equally weighted), or (b) requires aggressive vega-flooring (which then mutes their contribution anyway). Either way, easier to filter.

- **Q**: How is pin risk hedged?  
  **A**: Three layers: (1) avoid the position if possible (close out before expiry), (2) widen delta-hedge bands so you don't churn through tiny moves, (3) manual oversight in the last 15–60 minutes. There's no purely automated solution.

- **Q**: What about cash-settled vs physically-settled?  
  **A**: Cash-settled (e.g., SPX, VIX index options) eliminates assignment risk — you simply receive/pay the cash difference. Physically-settled (single-name equity options) creates real share-delivery obligations. Pin risk exists for both but is more operationally complex for physical.

- **Q**: Does the model framework matter for pin risk?  
  **A**: Less than you'd think. At $T \to 0$, all reasonable models converge to intrinsic value plus small time-value. Pin risk is dominated by the *deterministic* payoff structure near expiry, not by vol model choice.

**Deep dive**: [Ch 12, §12.3: Gamma and Convexity](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity), [Ch 27: Governance and Operational Controls](ch27_model_validation_monitoring_governance.md#section-27-5-governance-documentation-audit)

**Related**: [Gamma](ch36_interview_black_scholes_greeks.md#interview-greeks), [Hedging frequency](ch43_interview_rates_cross_asset_desk.md#interview-optimal-hedging)

---

### Q40.16 Model Risk Limits / Governance {#interview-model-risk-limits}

| Field | Value |
| --- | --- |
| Family | Calibration — Operational |
| Phase | P5 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 27, §27.7: Model Risk Limits & Controls](ch27_model_validation_monitoring_governance.md#section-27-7-model-risk-limits-controls) |

#### The Core Question

A pricing model is just a function from market quotes to model parameters to model prices. *Of course* it's wrong (all models are). But how wrong? In which direction? Under which conditions does the wrongness become *material*?

These questions are not academic. **Model wrongness propagates silently into:**

- Hedge ratios → daily PnL slippage.

- Risk metrics (VaR, ES) → capital and limits.

- Exotic prices → mark-to-model PnL.

- Reserves → official accounting.

**Model risk governance** is the framework for limiting, monitoring, and adjusting for this wrongness. It's the institutional answer to *"how do we keep model error from compounding into a real loss?"*

It is *not* paperwork. Good governance is operational: clear owners, measurable thresholds, fast escalation paths when things go wrong.

#### The Four Pillars of Model Risk Governance

**(1) Independent Validation.**

Every production model is reviewed by a *separate* team — model validation, model risk management (MRM), or quantitative risk. The reviewer is not the developer.

What they check:

- Is the model conceptually appropriate for the use case?

- Are calibration choices defensible?

- How does the model behave under stress / out of sample?

- Are documented limits and assumptions still valid?

Independent validation catches issues that developers — too close to their own work — systematically miss.

**(2) Parameter Stress Tests and Sensitivity Bounds.**

For each parameter, document:

- The historical range observed in calibration.

- The plausible range under stress (e.g., 2008-style move).

- The model's *response* to parameter perturbations (sensitivity tables).

A model whose hedge ratios change by 30% under a 1σ parameter shift is dangerous; one whose hedges change by 5% is robust. Both *exist*; you need to *know which yours is*.

**(3) Reserves and Adjustments.**

When a model is known to be wrong in a specific direction (e.g., Black–Scholes systematically misprices wings), banks set aside **model reserves** — cash adjustments held against potential future loss from model error.

Common reserve types:

| Reserve | What it covers |
| --- | --- |
| Bid-ask | Spread between mid and the worst case in liquidation |
| Model uncertainty | Difference between model price and a worst-case alternative model |
| Calibration uncertainty | Range of model prices across plausible parameter sets |
| Liquidity | Ability to actually execute the implied hedge |

Reserve methodology is policy-dependent (governance committee decision), but every production model has documented reserves.

**(4) Escalation Procedures.**

When QA gates fail or stress thresholds are breached, *what happens next*?

A typical escalation ladder:

```
QA breach detected
        │
        ▼
   Auto-block surface ──► Use last-known-good
        │
        ▼
   Page on-call quant ◄── Within 5 min
        │
        ▼
   Notify desk ──► Within 15 min
        │
        ▼
   Notify MRM ──► Within 1 hour for material breaches
        │
        ▼
   Daily incident review ──► Document; root cause; remediation plan
        │
        ▼
   Quarterly model review ──► If recurring or systemic
```

The procedure is the *contract* between modeling, trading, validation, and risk. It works best when written down, signed off, and *practiced* (drills).

#### What "Model Risk Limits" Actually Mean

Concrete limit types you'd see on a real desk:

| Limit | Example | Trigger action |
| --- | --- | --- |
| Parameter range | $\rho \in [-0.95, 0.95]$ | If outside: hard block |
| Daily parameter move | $\lvert z \rvert \le 5$ | If exceeded: review before publishing |
| RMSE | $\lt 0.5$ vol pts | If exceeded: surface flagged |
| Greek change | $\lvert \Delta\Gamma \rvert / \Gamma \lt 30\\%$ DoD | If exceeded: investigate |
| Reserve coverage | Reserve $\ge$ 1% of inventory MV | If under: increase reserve |
| Validation expiry | $\le 12$ months since last review | If overdue: model use suspended |

Some limits are *hard* (block surface use). Some are *soft* (flag and review). Some are *governance* (validation paperwork). All are documented; all have measurable thresholds; all have owners.

#### The Common Failure Mode: "Pretty But Wrong"

The most dangerous calibration outcome isn't a *visibly* bad surface — it's a *plausibly* good one that's quietly biased.

Examples:

- Surface fits all RMSE metrics but produces wrong wing Greeks (over-fits ATM).

- Parameters look stable but only because regularization is suppressing real moves (Q40.8).

- Daily PnL explain looks fine but residual is creeping (model misspecification accumulating).

- Reserves were sized for a regime that has shifted; current reserves are inadequate.

Governance catches these because *somebody other than the developer is looking*. Without independent validation, "pretty but wrong" surfaces survive for months before failing in the wild.

#### Common Pitfalls

- **Governance as paperwork.** A binder full of validation reports nobody reads is theater. Operational governance has dashboards, alerts, escalations.

- **Slow escalation.** "Notify MRM within 24 hours" is meaningless if the desk loses a million dollars in an hour from a bad surface. Match escalation speed to actual harm potential.

- **No drill culture.** Procedures that have never been tested fail when they're needed. Run incident drills periodically.

- **Validation captured by development.** When validators report to the same chain as developers, they implicitly approve. Independent reporting line is essential.

- **Reserves that don't move.** Reserves sized in 2019 conditions may be too small in 2026 conditions. Re-evaluate quarterly at minimum.

- **No model retirement plan.** Every model eventually outlives its usefulness. Document the conditions under which the model should be replaced — and act when they're met.

#### Why This Matters in Practice

- **Capital efficiency**: well-governed models can use lower reserves; poorly governed ones get penalized with higher capital charges (regulatory and internal).

- **Audit / regulatory**: this entire framework *is* what regulators (SR 11-7 in the US, similar frameworks in EU/UK) require. It's not optional for banks.

- **Continuity**: a desk where governance is operational survives the inevitable model-failure event without a crisis. One without governance turns the same event into headline news.

#### One-Line Memory Hook

> **Model risk governance = the institutional contract for keeping model error from becoming a real loss.**
>
> *Four pillars: independent validation, stress / sensitivity bounds, reserves, escalation.*
>
> *Operational, not paperwork. Clear owners, measurable limits, drilled escalation. The biggest danger is "pretty but wrong" — surfaces that pass internal RMSE checks but quietly drift. Independent eyes catch what developers miss.*

---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: What's the difference between model risk and market risk?  
  **A**: Market risk is *what the position loses if markets move*. Model risk is *what the position loses if the model is wrong about the market*. They're complementary; both need separate frameworks and reserves.

- **Q**: Who owns model risk?  
  **A**: Three layers: developers (front-line responsibility), independent validation (challenge function), and governance committees (policy and escalation). Day-to-day, the calibration team owns operational QA; MRM owns periodic deep review; senior management owns the framework itself.

- **Q**: What's a "model performance metric" you'd report monthly?  
  **A**: A panel: RMSE distribution, fraction-in-spread, parameter z-score history, arbitrage-breach count, fallback-usage frequency, reserve coverage, and validation-expiry tracking. Trends over time matter more than point-in-time values.

- **Q**: When does a model get retired?  
  **A**: Pre-defined triggers: (a) recurring QA failures despite refits, (b) market regime where the model's assumptions break (e.g., negative-rates breaking certain models), (c) a clearly superior alternative is validated, (d) governance committee mandates retirement. Retirement is a process, not an event — old and new run in parallel during transition.

- **Q**: How does this connect to SR 11-7 / regulatory frameworks?  
  **A**: SR 11-7 (US) and similar frameworks codify exactly the four pillars: independent validation, ongoing monitoring, governance, and documentation. The internal framework satisfies regulatory expectations *and* protects the firm — they're not separate goals.

**Deep dive**: [Ch 27, §27.7: Model Risk Limits & Controls](ch27_model_validation_monitoring_governance.md#section-27-7-model-risk-limits-controls)

**Related**: [Stress testing](ch42_interview_risk_jumps_xva.md#interview-stress-testing), [Surface QA](#interview-surface-qa)

---

## References {#references}

- Jim Gatheral, *The Volatility Surface* — smile shape, no-arbitrage
  constraints, and what well-calibrated surfaces look like.
- Paul Wilmott, *Paul Wilmott on Quantitative Finance* — practitioner
  framing of calibration objectives, weighting, and stability.
- Damiano Brigo & Fabio Mercurio, *Interest Rate Models — Theory and
  Practice* — calibration tactics, parameter bounds, and warm-start
  recipes for derivatives models.
- Bloomberg / OpenGamma engineering write-ups on production surface
  construction — bid–ask handling, intraday recalibration, and QA
  gates as they run on real desks.
- Local cross-references in this book: Ch 22 (Volatility Surface
  Engineering — no-arbitrage repair), Ch 23 (Equity Model Calibration
  Playbooks — objectives, weighting, regularization, drift analysis),
  Ch 27 (Model Validation, Monitoring & Governance — limits, escalation,
  reserves).

---

**End of Chapter 40 — Calibration & Production Engineering Interview Topics**

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 39](ch39_interview_numerical_pde_transform.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 41 →](ch41_interview_american_exotics.md)
