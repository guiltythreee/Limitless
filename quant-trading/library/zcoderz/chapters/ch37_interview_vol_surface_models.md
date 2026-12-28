# Chapter 37: Volatility Surface, Smile & Models — Interview Reference

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 36](ch36_interview_black_scholes_greeks.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 38 →](ch38_interview_numerical_mc.md)

---

## Overview

This chapter covers the **volatility surface** family of interview questions: implied
vol and smile basics, the canonical stochastic-vol models (Heston, SABR), Dupire local
volatility, surface parameterizations (SVI, SSVI), sticky-vs-floating dynamics, and the
production engineering of a vol surface (interpolation, extrapolation, Lee bounds, P&L
attribution, vol-of-vol). Senior-depth topics (rough vol, correlation smile, forward
vol, skew stickiness) sit at the end of sub-section (g).

**Family sub-sections** (study order):

- (a) Smile basics & IV solver
- (b) Heston (model + CF + Feller + QE)
- (c) SABR
- (d) Local vol (Dupire)
- (e) SVI / SSVI
- (f) Sticky dynamics (strike vs delta)
- (g) Surface engineering (interp, extrap, Lee bounds, leverage, vol-of-vol, smile P&L)

Per-question metadata block (Family / Phase / Difficulty / Deep dive)
appears immediately under each header.

---

## 37.1 Smile basics & IV solver

<a id="interview-vol-smile"></a><a id="interview-skew"></a>
### 37.1 Explain Implied Volatility and Smile {#interview-implied-vol}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Smile basics |
| Phase | P3 (High Priority) |
| Difficulty | Junior |
| Deep dive | [Ch 18, §18.3.1: Implied Vol Inversion](ch18_greeks_transform_methods_calibration.md#section-18-3-1-implied-volatility-inversion-3-pages), [Ch 22, §22.2: SVI Surface Engineering](ch22_volatility_surface_engineering.md#section-22-2-svi-parameterizations-raw-natural-jw) |

### The Core Question

Black–Scholes (BS) is a formula that maps (spot, strike, rate, maturity, volatility) to a call price. In the market, prices are quoted live on screens — but the volatility input is invisible. So we run BS in reverse: given a market price, what value of $\sigma$ makes the formula reproduce it?

That number is the **implied volatility** $\sigma_{\mathrm{imp}}(K, T)$.

If BS were the true model, $\sigma_{\mathrm{imp}}$ would be a single constant, identical across every strike $K$ and maturity $T$. It isn't. The two-dimensional shape

$$
\sigma_{\mathrm{imp}} : (K, T) \longmapsto \text{a number}
$$

is called the **volatility surface**, and its non-flatness is the **smile**.

---

### Definition — Vol as an Inverse Map

Implied vol is defined implicitly by

$$
C_{\mathrm{market}}(K, T) = C_{BS}\big(S, K, r, T, \sigma_{\mathrm{imp}}\big).
$$

The map $\sigma \mapsto C_{BS}(\sigma)$ is **strictly increasing** — vega $\nu = \partial C_{BS}/\partial \sigma \gt 0$ for all $\sigma \gt 0$ — so a unique $\sigma_{\mathrm{imp}}$ exists for any market price inside the no-arbitrage band.

**Intuition — vol is language, not physics.** Implied vol is a *quote convention*, not a measured property of the underlying. Traders quote vol because vol numbers compare cleanly across strikes, maturities, and underlyings — dollar premiums don't. A 25-vol option is "expensive" the same way whether the spot is at USD 50 or USD 5,000.

**Analogy — yield-to-maturity.** YTM is the constant rate that makes a bond's discounted-cashflow PV match its price. The market doesn't actually use a flat curve, but YTM is the universal *quoting* device. Implied vol plays the same role for options: a single number that summarizes the market price under a deliberately oversimplified model.

---

### The Smile — What's Actually Observed

Plot $\sigma_{\mathrm{imp}}(K)$ at fixed $T$ versus strike $K$ — equivalently, against log-moneyness $k = \ln(K/F)$. Five canonical shapes by asset class:

| Asset class | Smile shape | Primary driver |
| --- | --- | --- |
| Equity index (SPX) | Downward-sloping **skew** | Leverage effect plus crash hedging demand |
| Single-name equity | Skew with mild U-curve | Leverage plus idiosyncratic vol |
| FX (G10 majors) | Symmetric **U-shape** | Stochastic vol, roughly no directional bias |
| Rates / swaptions | One-sided **smirk** | Zero-bound asymmetry |
| Commodities (oil, ags) | Reverse skew (calls expensive) | Supply shocks, squeeze risk |

The shape itself encodes *which* BS assumption the market thinks is most violated for that asset.

---

### Why the Smile Exists — Three Drivers

The smile is the market's vote of no-confidence in the three pillars of Black–Scholes. Each pillar's violation generates a distinct smile feature.

**1. Stochastic volatility.** BS assumes $\sigma$ is constant. Real vol moves randomly. The unconditional return density becomes a *mixture of Gaussians* over the random vol path, and a non-trivial mixture has fatter tails than the single Gaussian with the same total variance. Equivalently, the BS call price is convex in $\sigma$ in the wings (volga $\gt 0$), so by Jensen $\mathbb{E}[C_{BS}(\sigma)] \gt C_{BS}(\mathbb{E}[\sigma])$ — random vol lifts OTM prices above the constant-vol benchmark. The result is a **symmetric U-shaped** smile.

**2. Jumps.** BS assumes continuous paths. Real markets jump (earnings, central-bank meetings, gaps). Discrete jumps fatten *both* tails of the return distribution → **fat wings**.

**3. Leverage effect.** For equities, the correlation between spot moves and vol moves is *negative*: when $S$ falls, leverage (debt over equity) rises, which raises riskiness, which raises vol. This is **asymmetric** — only the downside tail fattens — so it generates a **negative skew**, not a symmetric smile.

| Driver | Effect on smile | Where it dominates |
| --- | --- | --- |
| Stoch vol alone | Symmetric U | FX |
| Jumps alone | Symmetric fat wings | Single-name around earnings |
| Leverage alone | Negative skew | Equity index |

In equities all three coexist: SPX has skew (leverage) plus wing curvature (stoch vol plus jumps). FX has roughly no leverage effect, so its smile is roughly symmetric.

---

### Computing Implied Vol — Newton-Raphson

The inversion has no closed form. Newton-Raphson on the residual $f(\sigma) = C_{BS}(\sigma) - C_{\mathrm{market}}$:

$$
\sigma_{n+1} = \sigma_n - \frac{C_{BS}(\sigma_n) - C_{\mathrm{market}}}{\nu(\sigma_n)},
$$

where vega $\nu$ is known in closed form and is always positive.

**Why it converges fast.** $C_{BS}$ is monotone in $\sigma$ and well-behaved over the relevant range, so Newton gives **quadratic convergence**: typically 3–5 iterations to a $10^{-6}$ tolerance.

**Practical recipe**:

- **Initial guess**: $\sigma_0 \approx 0.20$ for equity indices, $0.10$ for G10 FX, $0.40$+ for crypto.
- **Failure mode**: vega $\nu \to 0$ for deep ITM/OTM options → Newton becomes unstable or oscillates.
- **Production fallback**: **Brent's method** combines bisection's robustness with the secant method's speed. This is what real IV solvers use for wing strikes.
- **Good intra-iteration check**: clamp $\sigma$ to $[10^{-4}, 5.0]$ to prevent runaway.

---

### Wings — Where Tail Risk Lives

The far OTM strikes — left wing (puts) and right wing (calls) — have low vega and tiny premia, but they are how the market expresses **tail-risk views**:

- **Cheap left wing** → no perceived downside risk (e.g., 2007 pre-crisis SPX, where the 25-delta put vol was barely above ATM).
- **Expensive left wing** → crash-hedging demand (post-2008 SPX has carried a multi-vol-point premium for 25-delta puts ever since).
- **Asymmetric wings** → directional tail bias (commodities, crypto).

A flat wing means the market believes in thin (Gaussian) tails. A steep wing means the market expects fat tails that BS cannot generate.

---

### Why This Matters in Practice

| Use | Why implied vol is the right object |
| --- | --- |
| **Quoting** | Universal language across strikes, maturities, assets |
| **Calibration** | Stoch-vol / local-vol models are calibrated to the implied surface, not to dollar prices |
| **Risk** | Vega, vanna, volga are all measured in vol units |
| **Trading** | Vol relative-value: buy cheap vol, sell rich vol on the same underlying |
| **Hedging** | Under perfect continuous delta-hedging, your realized P&L equals the gamma-weighted spread between *implied* variance and *realized* variance |

---

### One-Line Memory Hooks

- *Implied vol = the BS vol that matches market price. It's a quote, not a parameter.*
- *Smile = "BS is wrong." The shape encodes which BS assumption is most violated.*
- *Equity skew = leverage effect. FX U-smile = stoch vol. Wings = tail risk.*
- *Newton-Raphson with vega; Brent's method when vega dies (deep ITM/OTM).*

**Deep dive**: [Ch 18, §18.3.1: Implied Vol Inversion](ch18_greeks_transform_methods_calibration.md#section-18-3-1-implied-volatility-inversion-3-pages), [Ch 22, §22.2: SVI Surface Engineering](ch22_volatility_surface_engineering.md#section-22-2-svi-parameterizations-raw-natural-jw)

**Related**: [Vol smile](#interview-vol-smile), [Stochastic vol](#interview-stoch-vol), [Calibration](ch40_interview_calibration_production.md#interview-calibration), [Vega](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

### 37.2 Volatility Smile Economics {#interview-smile-economics}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Smile basics |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 22: Smile/Surface Definitions](ch22_volatility_surface_engineering.md#volatility-surface-smile-skew-definitions) |

### The Core Question

Why isn't $\sigma_{\mathrm{imp}}(K)$ flat? Black–Scholes assumes log-returns are Gaussian; the smile is the market's price-implied confession that this is false.

The interesting question is not *that* the smile exists but *what shape it takes*, because the shape encodes **which feature of the true return distribution differs from a Gaussian**.

---

### The Setup — Smile as a Departure from Gaussianity

Under Black–Scholes, log-returns $\ln(S_T/S_0)$ are normal with mean $(r - \tfrac{1}{2}\sigma^2)T$ and variance $\sigma^2 T$. A Gaussian has three defining features:

- **Constant variance** — vol doesn't change.
- **Thin tails** — 5-sigma moves are essentially impossible.
- **Symmetry** — positive and negative tails are identical.

The empirical return distribution violates **all three**. Each violation generates a distinct smile feature:

| BS assumption | Empirical violation | Smile feature it generates |
| --- | --- | --- |
| Constant vol | Vol clusters and mean-reverts | Symmetric U-curvature (excess kurtosis) |
| Continuous paths | Markets jump | Fat wings |
| Symmetric returns | Crashes worse than rallies | Negative skew |

---

### Driver 1 — Stochastic Volatility (the U-shape)

**Empirical fact**: realized vol is itself volatile. Vol regimes cluster — VIX rarely jumps from 15 to 30 without intermediate values, and vol mean-reverts over weeks-to-months.

**Mechanism**: replace the constant $\sigma$ in BS with a process $\sigma_t$. The unconditional return density becomes a *mixture* of Gaussians weighted across vol regimes. Mixtures of Gaussians always have **fatter tails** than the single Gaussian with the same overall variance — this is Jensen's inequality applied to the option payoff $\max(S - K, 0)$, which is convex in $\sigma$.

**Smile geometry**: vol-of-vol fattens *both* tails symmetrically (a vol spike makes both up-moves and down-moves more likely), so the smile gets a **symmetric U-shape**.

**Where it dominates**: G10 FX. No structural directional bias (the dollar can rise or fall), so the leverage effect is weak and the smile is approximately the pure stoch-vol shape.

---

### Driver 2 — Jumps (Fat Wings)

**Empirical fact**: returns have heavier tails than any Gaussian. A Gaussian assigns probability about $10^{-7}$ to a 5-sigma daily move; equity indices see them every few years, single names far more often.

**Mechanism**: a jump-diffusion adds Poisson-arrival jumps to BS:

$$
\frac{dS_t}{S_t} = \mu dt + \sigma dW_t + (J_t - 1) dN_t,
$$

where $N_t$ is a Poisson process and $J_t$ are random jump multipliers. Even rare jumps lift far-OTM prices because they put **mass where the Gaussian density is essentially zero**.

**Smile geometry**: jumps with a roughly symmetric distribution fatten *both* tails → both wings tilt up. On top of stoch vol's U-shape, the wings become *steeper* than stoch vol alone would produce.

**Where it dominates**: short-dated single-name equity around earnings (idiosyncratic jump risk), commodities around supply events, FX around central-bank meetings.

---

### Driver 3 — Leverage Effect (Negative Skew)

**Empirical fact**: in equity markets, vol rises when prices fall *more than it falls when prices rise*. The asymmetric vol response is the single most important driver of equity index skew.

**Two stories** for why this happens:

1. **Mechanical leverage** (Black, 1976). When $S$ falls, the firm's debt-to-equity ratio rises mechanically; equity becomes a more leveraged claim on the same assets, so equity vol rises.
2. **Fear / hedging demand** (modern view). Crashes raise investor anxiety, lift demand for downside protection, push put prices up. Even with zero physical leverage, the hedging-flow story produces the same pattern.

Both stories likely contribute; the data don't cleanly separate them.

**Model implementation**: in a stochastic-vol model, set $\mathrm{Corr}(dW^S, dW^v) = \rho \lt 0$. Empirically $\rho \approx -0.7$ for SPX. Mechanism: when $S$ falls, $v$ rises, the *next* move is more violent, so probability mass piles up in the *left* tail.

**Smile geometry**: the third moment (skewness) of $\ln(S_T)$ becomes **negative**, which tilts the symmetric U into a **downward-sloping skew**.

**Where it dominates**: equity indices. SPX has been "permanently negatively skewed" since the 1987 crash — before 1987 the smile was nearly symmetric; after 1987 it has never flattened.

---

### Reading a Surface — Reverse-Engineering the Drivers

You can almost diagnose which drivers dominate from the surface itself:

| Surface looks like | Dominant driver | Asset class |
| --- | --- | --- |
| Symmetric U | Stoch vol | FX (G10) |
| Symmetric U with steep wings | Stoch vol plus jumps | Short-dated single-name |
| Downward skew, mild U | Leverage plus stoch vol | Equity index (SPX) |
| Downward skew, very steep left wing | Leverage plus crash-jump risk | Single-name plus crash hedging |
| One-sided smirk | Boundary asymmetry | Rates (zero floor), commodities |

This is why "explain the smile" is a litmus-test interview question — a strong answer demonstrates understanding of *all three* moments of the return distribution (variance, skewness, kurtosis) and how each maps onto an observable smile feature.

---

### Why This Matters in Practice

- **Model selection**. Heston (stoch vol plus leverage) fits equity index smiles. SABR (stoch vol, no mean reversion, CEV backbone) is tuned for swaption smiles. Add jumps when short-dated wings are too steep.
- **Risk decomposition**. Skew risk and vol-of-vol risk hedge differently. The dominant driver tells you which cross-Greek (vanna vs volga) is leading.
- **Signal extraction**. A surface that suddenly *steepens* its skew is signaling rising leverage / crash fear — sometimes before realized vol responds.
- **Trading**. "Buying skew" (long puts vs short calls) is a directional trade on leverage / crash risk. "Buying smile" (long wings vs short ATM) is a vol-of-vol trade.

---

### One-Line Memory Hooks

- *Smile = the price-implied claim that returns are not Gaussian.*
- *Three deviations → three smile features: variance (level), kurtosis (curvature), skewness (slope).*
- *Stoch vol → symmetric U. Jumps → fat wings. Leverage → negative skew.*
- *FX = U-shape (stoch vol). Equity = skew (leverage). Single-name = skew plus steep wings (leverage plus jumps).*
- *Read the smile like an X-ray of the return distribution.*

**Deep dive**: [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 22: Smile/Surface Definitions](ch22_volatility_surface_engineering.md#volatility-surface-smile-skew-definitions)

**Related**: [Stochastic vol](#interview-stochastic-vol), [Jumps](ch42_interview_risk_jumps_xva.md#interview-merton-jd), [Leverage effect](#interview-leverage-effect), [Skew](#interview-skew)

---

### 37.3 Butterfly Arbitrage Detection {#interview-butterfly-arbitrage}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Smile basics |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair), [Ch 23: Production Readiness Checklist](ch23_equity_model_calibration_playbooks.md#production-readiness-checklist) |

### The Core Question

Given the observed call price function $C(K, T)$, what mathematical structure does **no-arbitrage** impose?

Two structural constraints are unavoidable:

- **Butterfly inequality** (convexity in strike): $\partial^2 C / \partial K^2 \ge 0$.
- **Calendar inequality** (monotonicity in maturity, no dividends): $\partial C / \partial T \ge 0$.

This is the production-engineering version of arbitrage theory: not "does an arbitrage exist abstractly?" but *"how do I detect one on a noisy real surface?"*

---

### From a Trade to an Inequality

The **butterfly spread**:

- **Long** one call at $K - h$,
- **Short** two calls at $K$,
- **Long** one call at $K + h$.

has payoff at expiry equal to the **tent function** with apex at $K$:

$$
\mathrm{Payoff}_T(S) = (S - (K - h))^+ - 2(S - K)^+ + (S - (K + h))^+ \ge 0.
$$

Since the payoff is non-negative path-by-path, no-arbitrage forces today's PV to be non-negative:

$$
C(K - h) - 2 C(K) + C(K + h) \ge 0.
$$

Divide by $h^2$ and let $h \to 0$:

$$
\frac{\partial^2 C}{\partial K^2} \ge 0.
$$

So $C$ must be **convex in $K$**, full stop. This is a *price-level* statement, but it has a much deeper interpretation.

---

### Breeden–Litzenberger — Convexity *Is* Density Positivity

The second derivative of the call price with respect to strike is, up to discounting, **the risk-neutral density** of $S_T$:

$$
\phi^{\mathbb{Q}}_T(K) = e^{rT} \cdot \frac{\partial^2 C(K, T)}{\partial K^2}.
$$

So convexity of $C$ in $K$ is the *same statement* as positivity of the risk-neutral density. A negative butterfly literally means a **negative implied probability** — which is impossible.

**Trade interpretation**: if the butterfly were to trade at a negative price, you'd *receive cash* up front for a non-negative payoff at maturity. Riskless profit.

---

### Discrete Implementation

In production you don't have a continuous $K$; you have listed strikes $\{K_i\}$. Approximate the second derivative with a finite difference:

$$
\widehat{C''}(K_i) \approx \frac{C(K_{i-1}) - 2 C(K_i) + C(K_{i+1})}{(\Delta K)^2}.
$$

The QA check is

$$
\widehat{C''}(K_i) \ge -\epsilon,
$$

where $\epsilon$ is a tolerance for bid-ask noise (typically 2–5 bps of vega-equivalent). A hard zero on noisy data would flag false positives every day.

**Implied-vol space check** (more useful in practice): the equivalent in implied-vol space involves both vega and vanna; production code usually checks both representations and flags any strike that fails either.

---

### Calendar Arbitrage — the Time Direction

Beyond the strike direction, no-arbitrage also constrains the maturity direction. For a non-dividend asset:

$$
C(K, T_2) \ge C(K, T_1) \quad \text{for } T_2 \gt T_1.
$$

**Trade behind it**: if a longer-dated call were cheaper, you'd buy the long, sell the short, and at $T_1$ either let the short expire worthless or exercise it — and still hold optionality out to $T_2$. Free time-value.

In **total-variance** coordinates $w(k, T) = \sigma^2_{\mathrm{imp}}(K, T) \cdot T$ at fixed log-moneyness $k = \ln(K/F)$:

$$
\partial_T w(k, T) \ge 0.
$$

This is the cleanest production form of the constraint: total variance should never *decrease* with maturity at any moneyness slice.

---

### Why Real Surfaces Develop "Arbitrage"

Real-world surfaces violate these constraints all the time, for benign reasons:

- **Bid-ask noise** on illiquid wing strikes creates spurious negative butterflies.
- **Stale quotes** — equity options trade at different times than rates or FX, so the surface "as of" timestamp is inconsistent across maturities.
- **Differential liquidity** — the 5-delta strike has wide spreads; tiny mid-quote errors there get amplified by the discrete second derivative.
- **Smoothing artifacts** — naive interpolation across maturities can introduce calendar arbs *between* maturities that were both individually arb-free.

These violations are "data noise," not "model is wrong." Production handles them by **smoothing and repair**, not by trading.

---

### Production QA Checklist

| Check | Direction | Failure mode it catches |
| --- | --- | --- |
| Discrete butterfly $\ge -\epsilon$ | Strike (within slice) | Negative density on wing |
| Total-variance non-decreasing | Maturity (at fixed moneyness) | Calendar arb between expiries |
| Implied-density integrates to about 1 | Whole slice | Mass loss/gain in smoothing |
| Wing slope vs Lee bound | Far OTM | Tail so heavy that moments are infinite |
| Vol bounds $0 \lt \sigma_{\mathrm{imp}} \lt \sigma_{\max}$ | Sanity | Solver output garbage |

A clean surface passes all of these *and* its calibrated model parameters are stable day-over-day. Any single failure flags the strike for repair (re-fit, re-weight, or exclude).

---

### Why This Matters

- **Calibration garbage-in**. A model fit to an arb-violating surface produces nonsense parameters. Hedge ratios computed on top will be wrong.
- **PnL attribution lies**. Risk reports implicitly assume the surface is consistent. An arb feeds through as phantom "skew P&L" or "vega P&L" from a strike that was never tradable.
- **Exotic pricing fails worse**. Any structure that integrates against the implied density (variance swaps, log contracts, replication portfolios) explodes if the density goes negative.
- **It's the gating step before any quant work**. "Did the surface pass arbitrage QA?" is the first question on any model committee.

---

### One-Line Memory Hooks

- *Convexity in strike = density positivity. Negative butterfly = negative probability = arbitrage.*
- $\phi^{\mathbb{Q}}(K) = e^{rT} \cdot C''(K)$ — the Breeden–Litzenberger bridge between price geometry and probability.
- Calendar arb: total variance must never decrease in $T$ at fixed moneyness.
- Allow a small $\epsilon$ tolerance for bid-ask noise. Flag, don't trade, on apparent violations.

**Deep dive**: [Ch 22, §22.3: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair), [Ch 23: Production Readiness Checklist](ch23_equity_model_calibration_playbooks.md#production-readiness-checklist)

**Related**: [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage), [State prices](ch35_interview_pricing_theory.md#interview-arrow-debreu), [Vol surface](#interview-vol-smile), [Calibration](ch40_interview_calibration_production.md#interview-calibration)

---

## 37.2 Heston

<a id="interview-stoch-vol"></a><a id="interview-stochastic-vol"></a>
### 37.4 Explain Heston Model {#interview-heston}

| Field | Value |
| --- | --- |
| Family | Stochastic Volatility — Heston |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 21, §21.1: Heston Model and Characteristic Functions](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions) |

### The Core Question

Black–Scholes assumes vol is a constant. Real vol moves: it spikes during crashes, mean-reverts during calm periods, and has a randomness of its own. So the natural fix is to make $\sigma$ a stochastic process — but **which** process?

Heston (1993) proposes a specific elegant answer: model the **variance** $v_t = \sigma_t^2$ as a mean-reverting **CIR** (Cox–Ingersoll–Ross) process, with the innovations correlated with the spot. The model has only five parameters and admits a **closed-form characteristic function**, which is what made it the industry default.

---

### The SDE System

Under the risk-neutral measure $\mathbb{Q}$:

$$
\begin{aligned}
dS_t &= r  S_t  dt + \sqrt{v_t}  S_t  dW^S_t, \\
dv_t &= \kappa(\theta - v_t)  dt + \sigma_v \sqrt{v_t}  dW^v_t,
\end{aligned}
$$

with correlation

$$
d\langle W^S, W^v \rangle_t = \rho  dt, \quad \rho \in [-1, 1].
$$

Note carefully: $v_t$ is the **variance**, not the volatility. The $\sqrt{v_t}$ in the spot SDE is the instantaneous vol; the $\sqrt{v_t}$ in the variance SDE is what makes the variance process **CIR**. Because the diffusion coefficient vanishes at the boundary $v = 0$, the SDE keeps $v_t \ge 0$ pathwise; whether zero is *attainable* (vs a reflecting boundary) is governed by the Feller condition $2\kappa\theta \ge \sigma_v^2$ — see Q 37.5.

---

### The Five Parameters

| Symbol | Name | What it controls | Typical SPX value |
| --- | --- | --- | --- |
| $v_0$ | Initial variance | Today's level → ATM spot vol | About 0.04 ($\sigma \approx 20\\%$) |
| $\theta$ | Long-run variance | Mean-reversion target | About 0.04–0.06 |
| $\kappa$ | Mean-reversion speed | Half-life of vol shocks | About 1–5 per year |
| $\sigma_v$ | Vol-of-vol | Smile **curvature** (wings) | About 0.5–1.5 |
| $\rho$ | Spot–vol correlation | Smile **slope** (skew) | About $-0.7$ for SPX |

**Memory mnemonic**: $v_0$ sets the level, $\kappa, \theta$ set the term structure, $\sigma_v$ sets the curvature, $\rho$ sets the slope.

---

### Why CIR for the Variance

Several reasons, each one a serious modeling choice on its own:

- **Non-negativity by design.** A process $dx = \alpha  dt + \beta  \sqrt{x}  dW$ stays in $[0, \infty)$ under appropriate conditions, so $v_t$ never goes negative — no artificial floor needed.
- **Mean reversion.** The drift $\kappa(\theta - v_t)$ pulls $v_t$ toward $\theta$, capturing the empirical fact that vol does not random-walk to zero or infinity.
- **Closed-form transform.** The characteristic function of $\ln S_T$ admits an explicit form involving CIR moment-generating functions. This is the property that enables fast Fourier pricing.
- **Connects to short-rate intuition.** CIR is also the canonical model for the short rate, so financial engineers were already comfortable with its calibration and behavior.

---

### Feller Condition — When Does the Process Hit Zero?

The CIR variance process can touch zero unless

$$
2\kappa\theta  \ge  \sigma_v^2.
$$

This is the **Feller condition**. Intuitively:

- LHS = strength of upward drift near zero,
- RHS = strength of noise near zero.

If drift dominates ($2\kappa\theta \ge \sigma_v^2$), the variance is bounced up before it reaches zero.

If noise dominates ($2\kappa\theta \lt \sigma_v^2$), the variance can hit zero — not catastrophic mathematically (the SDE remains well-posed), but **disastrous numerically** for naive Euler discretizations, which produce negative variance.

In production for SPX, the Feller condition is **routinely violated** (vol-of-vol is too high). The fix is the **simulation scheme**, not the model — use the QE scheme (Q 37.7), not Euler with floor.

See Q 37.5 for a deeper look.

---

### Smile Geometry — How Each Parameter Shapes the Surface

This is the practical heart of Heston:

| Parameter | What you see on the smile | Why |
| --- | --- | --- |
| $\rho \lt 0$ | Negative skew (left wing up) | Negative covariance: spot down → vol up → fatter left tail |
| $\rho \to 0$ | Symmetric U-smile | Spot and vol nearly independent → both wings symmetric |
| $\sigma_v$ large | Steeper U-curvature | More vol-of-vol → fatter both tails |
| $\kappa$ large | Faster term-structure flattening | Strong mean reversion → long-dated smile flattens |
| $\theta$ | Long-dated vol level | Long-dated ATM vol $\approx \sqrt{\theta}$ |
| $v_0 - \theta$ | Term-structure tilt | If $v_0 \gt \theta$, term structure slopes down |

A senior calibrator can read a Heston surface and roughly invert the parameters by eye.

---

### Pricing — The Characteristic Function Trick

Heston's killer feature: the characteristic function of $X_T = \ln S_T$,

$$
\varphi_T(u) = \mathbb{E}^{\mathbb{Q}}\big[e^{i u X_T}\big],
$$

is known **in closed form** as $\exp(C(u, T) + D(u, T) v_0 + i u \ln S_0)$ where $C, D$ solve a pair of Riccati ODEs with explicit solutions.

**Why this matters**: by Carr–Madan FFT or the COS method, you can recover European call prices for **all strikes simultaneously** by a single Fourier inversion. Pricing 50 strikes costs roughly the same as pricing one. Calibration becomes feasible.

**The "Little Heston Trap"**: the standard CF formula has branch-cut issues that cause discontinuities in some parameter regions. Always use a numerically stable formulation (Albrecher et al., 2007); a naive implementation will produce nonsense at long maturities or extreme parameters. See Q 37.6.

---

### Simulation — Why Euler Breaks

Naive Euler on the variance SDE:

$$
v_{t + \Delta t} \approx v_t + \kappa(\theta - v_t)\Delta t + \sigma_v \sqrt{v_t}  \sqrt{\Delta t}  Z, \quad Z \sim N(0, 1).
$$

This easily produces $v_{t + \Delta t} \lt 0$ when $v_t$ is small and $Z$ is sufficiently negative. Common fixes:

| Scheme | What it does | Trade-off |
| --- | --- | --- |
| Full truncation | Set negative values to 0 in next step | Biased, but acceptable for many uses |
| Reflection | Take $|v|$ | Biased, loses CIR moments |
| Milstein | Add a second-order correction | Less biased, still can be negative |
| **QE (Andersen 2007)** | Match conditional moments with quadratic / exponential approximation | **Industry standard**: nearly unbiased and stable near zero |

QE is the production choice — see Q 37.7.

---

### Calibration

A typical Heston calibration:

1. Start from rough guesses by reading the surface. $v_0$ from ATM vol; $\rho$ from skew sign and magnitude; $\sigma_v$ from wing curvature; $\theta$ from long-dated ATM; $\kappa$ from term-structure roll-off speed.
2. Minimize squared error between Heston implied vols and market implied vols, weighted by vega (or by liquidity).
3. Use the closed-form CF and FFT to compute model prices (no Monte Carlo).

Heston calibrates well to **ATM and near-money** strikes and term structure. It typically **misses very short-dated wings** (no jumps) and very long-dated stability (single regime). For short-dated wings, you add jumps (Bates 1996). For long-dated, you add stochastic interest rates or a second factor.

---

### Limitations

- **Short-dated skew too flat.** The diffusive nature of $\sqrt{v_t}$ produces a $T^{1/2}$-decaying skew at short maturities, but markets show a steeper $T^{H - 1/2}$ decay with $H \approx 0.1$. This is the empirical motivation for **rough volatility** (Q 37.25).
- **No jumps.** Earnings, central-bank surprises, and crashes generate discontinuous moves that Heston cannot.
- **Single factor.** One driver $v_t$ cannot fit all maturities simultaneously. Multi-factor extensions help.
- **Feller is often violated.** Production simulation must use schemes that handle it.

These are not reasons to abandon Heston — they're reasons it's the **starting point** rather than the final model.

---

### Why This Matters in Practice

- **Equity exotics pricing.** Heston (or Heston with jumps) is the workhorse for cliquets, autocallables, variance options.
- **Vol relative-value.** The five-parameter parameterization gives a low-dimensional summary of the surface that's stable enough for time-series modeling.
- **Skew-decomposition trades.** Reading the calibrated $\rho$ vs $\sigma_v$ separates "leverage-driven" from "vol-of-vol-driven" smile shifts — the basis of many vol relative-value trades.

---

### One-Line Memory Hooks

- *Heston = stoch vol with CIR variance and an explicit characteristic function.*
- Five knobs: $v_0$ (level), $\theta$ (long-run), $\kappa$ (speed), $\sigma_v$ (curvature), $\rho$ (slope).
- Feller: $2\kappa\theta \ge \sigma_v^2$ keeps $v$ positive. Routinely violated for SPX, fix via QE simulation.
- *Closed-form CF → FFT pricing → fast calibration. The reason Heston is the industry default.*
- *Misses short-dated wings (no jumps) and very-short-dated skew (no roughness).*

**Deep dive**: [Ch 21, §21.1: Heston Model](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions)

**Related**: [Stochastic volatility](#interview-stoch-vol), [Vol smile](#interview-vol-smile), [FFT pricing](ch39_interview_numerical_pde_transform.md#interview-fft), [SABR](#interview-sabr)

---

### 37.5 Feller Condition (CIR Variance) {#interview-feller}

| Field | Value |
| --- | --- |
| Family | Stochastic Volatility — Heston |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 21: Feller Condition Discussion](ch21_stochastic_volatility_models.md#section-21-3-feller-condition-heston) |

### The Core Question

The CIR variance process

$$
dv_t = \kappa(\theta - v_t)  dt + \sigma_v \sqrt{v_t}  dW_t
$$

has a non-negativity feature *built into the SDE* — the $\sqrt{v_t}$ noise vanishes as $v_t \to 0$. But "non-negative" and "strictly positive" are different questions. Does $v_t$ ever **touch zero**? And if it does, does the simulation break?

Feller (1951) gave a sharp answer: there's a clean inequality on the parameters that decides whether zero is reachable.

---

### The Inequality

The variance stays **strictly positive** ($v_t \gt 0$ for all $t \gt 0$, almost surely) if and only if

$$
2\kappa\theta  \ge  \sigma_v^2.
$$

Equivalently — zero is an **unattainable boundary** when this holds, and **attainable** otherwise.

---

### Intuition — A Tug of War at the Boundary

Look at the SDE near $v_t = 0$:

- **Drift** pulls *up*: $\kappa(\theta - 0) = \kappa\theta$. This is positive and pulls the variance back toward $\theta$.
- **Diffusion** pulls in either direction: noise scales like $\sigma_v \sqrt{v_t}$. As $v_t \to 0$, the noise also shrinks — but more slowly than the drift in some regimes.

The Feller inequality is the precise statement of when the drift wins this tug-of-war.

| Regime | Drift vs noise near 0 | Behavior |
| --- | --- | --- |
| $2\kappa\theta \ge \sigma_v^2$ | Drift wins | Variance bounces off zero before reaching it |
| $2\kappa\theta \lt \sigma_v^2$ | Noise wins | Variance touches zero; immediately reflected back (zero is **instantaneously reflecting**) |

In neither case is the SDE ill-posed — variance stays non-negative either way. The distinction is whether $v_t = 0$ is a value the path actually visits.

---

### Why It Doesn't Matter Theoretically — and Does Matter Numerically

**Theoretical pricing**: The Heston SDE remains well-defined under either regime. The closed-form characteristic function still exists. European option prices are well-defined. Model is fine.

**Numerical simulation**: Here Feller becomes critical. Naive Euler-Maruyama:

$$
v_{t + \Delta t} = v_t + \kappa(\theta - v_t)\Delta t + \sigma_v \sqrt{v_t}  \sqrt{\Delta t}  Z, \quad Z \sim N(0,1).
$$

When $v_t$ is small and $Z$ is sufficiently negative, the right side goes **negative** — and now the next step's $\sqrt{v_t}$ is undefined. Even *with* Feller satisfied, the discretization can produce values the continuous process wouldn't.

If the Feller condition is **violated** in your calibration, you're guaranteed to hit this regime in long simulations.

---

### Production Reality — Feller Is Routinely Violated

For SPX-calibrated Heston, typical numbers are:

- $\kappa \approx 2$, $\theta \approx 0.04$, $\sigma_v \approx 0.5$ — gives $2\kappa\theta = 0.16$ and $\sigma_v^2 = 0.25$. **Violated.**
- For sharper smiles, $\sigma_v$ goes higher. Violation gets worse.

Industry response: don't reject the calibration — fix the **simulation scheme**.

| Wrong fix | Why it's wrong |
| --- | --- |
| "Re-calibrate to satisfy Feller" | Forces poorer fit to market smiles. Refusing to fit reality is worse than violating Feller. |
| "Clip variance to zero in Euler" | Biases option prices (especially convex payoffs). Hidden P&L errors. |
| "Use absolute value reflection" | Distorts CIR moments. Subtle but provable bias. |

| Right fix | Why it works |
| --- | --- |
| **QE scheme** (Andersen 2007) | Matches conditional moments by quadratic / exponential approximation. Stable near zero, no bias. **Industry default.** |
| Exact / approx transition density | Sample directly from the conditional distribution of $v_{t+\Delta t} \mid v_t$ (non-central chi-squared). Slow but unbiased. |
| Drift-implicit Euler | Helps but doesn't fully solve the negative-variance issue. |

See Q 37.7 for QE scheme details.

---

### Why This Matters

- **Calibration**: Don't reject calibrations just because Feller is violated. The market doesn't care about your simulation scheme.
- **Pricing**: Closed-form Fourier pricing is unaffected by Feller — use it for vanilla calibration.
- **Simulation**: Use a Feller-aware scheme (QE) regardless of whether the condition holds. Defensive programming.
- **Interview tell**: Naming the Feller inequality and immediately following with "we use QE in production because Feller is usually violated for equity smiles" demonstrates you've worked with this in practice, not just from a textbook.

---

### One-Line Memory Hooks

- Feller: $2\kappa\theta \ge \sigma_v^2$ keeps the CIR variance strictly positive.
- *Drift wins → zero unreachable. Noise wins → zero touched but reflected.*
- *Violation does NOT make the model ill-posed. It makes naive simulation ill-posed.*
- *Production for SPX: Feller is usually violated. Use QE scheme, not Euler-with-floor.*

**Deep dive**: [Ch 21: Feller Condition Discussion](ch21_stochastic_volatility_models.md#section-21-3-feller-condition-heston)

**Related**: [QE scheme](#interview-qe-scheme), [Milstein](ch38_interview_numerical_mc.md#interview-milstein)

---

### 37.6 Heston Characteristic Function (Transform Pricing) {#interview-heston-cf}

| Field | Value |
| --- | --- |
| Family | Stochastic Volatility — Heston |
| Phase | P3 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 21, §21.1: Heston Model and Characteristic Functions](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions) |

### The Core Question

Why is Heston the industry default when there are richer stochastic-volatility models? Because of one structural property: the characteristic function (CF) of the log-price has a **closed-form expression**. Closed-form CF + Fourier inversion = pricing 50 strikes for the cost of pricing 1.

This question is about that machinery: what the CF *is*, why it matters, and the numerical trap that bites every junior implementer.

---

### What Is a Characteristic Function?

For any random variable $X$, its **characteristic function** is

$$
\varphi_X(u) = \mathbb{E}\big[e^{i u X}\big], \quad u \in \mathbb{R}.
$$

Think of it as the **Fourier transform of the density** of $X$. It encodes the full distribution. Two key properties:

- **Inversion**: knowing $\varphi_X$ recovers the density via Fourier inversion.
- **Composition**: if $X$ is a sum / mixture / Markov process, $\varphi_X$ often has a clean structure even when the density doesn't.

**Intuition — the density's fingerprint.** A density is hard to write down; its Fourier transform is often just an exponential of a polynomial in $u$ and $T$. For affine models (Heston, Bates, OU), the CF satisfies a Riccati ODE with explicit solutions.

---

### The Heston CF — Affine Structure

Let $X_T = \ln S_T$. Under Heston dynamics,

$$
\varphi_T(u) = \mathbb{E}^{\mathbb{Q}}\big[e^{i u X_T}\big] = \exp\big(C(u, T) + D(u, T) v_0 + i u \ln S_0\big),
$$

where $C(u, T)$ and $D(u, T)$ are explicit functions of the parameters $(\kappa, \theta, \sigma_v, \rho)$ involving complex square roots and exponentials. The "affine" name comes from the *linear* dependence on the state $v_0$ in the exponent.

You don't memorize the formula — you memorize that **it's closed-form and computable in $O(1)$ per evaluation**.

---

### From CF to Prices — The Fourier Toolbox

Once you have $\varphi_T(u)$, multiple inversion methods give option prices:

| Method | Idea | Best for |
| --- | --- | --- |
| **Carr–Madan (1999)** | Express damped call price as inverse Fourier transform of damped CF | Equity calls; FFT for many strikes at once |
| **COS (Fang–Oosterlee 2008)** | Expand density in cosine series; coefficients are CF values at integer multiples | Faster than FFT for moderate strike grids; cleaner truncation error |
| **Lewis (2001)** | Contour-integral formula | Robust at extreme strikes |

All share the common structure: **one CF evaluation → many strike prices**. This turns calibration into an FFT call inside an optimizer, which is fast enough to run at every market tick.

---

### The "Little Heston Trap" — Branch Cuts of Complex Square Roots

The closed-form CF involves a complex square root $\sqrt{\cdot}$ inside an exponential. Complex square roots have **branch cuts** — discontinuous lines where the function jumps by $2\pi i$ in the argument. Naive implementations cross these branch cuts and produce **discontinuous prices** as $u$ or $T$ varies.

**Symptom**: pricing is fine for short maturities but goes nuts at long maturities or near-resonance parameter regions. Wing prices oscillate; calibrations diverge.

**The trap (Albrecher, Mayer, Schoutens, Tistaert 2007)**: there are two algebraically equivalent ways to write the CF, but only one is numerically stable across all parameter regions. The "trap" is the textbook formula; the "stable" one rearranges the same expression to avoid branch crossings. Always use the stable formulation.

**Sanity test in production**: as you increase $T$ from 1 month to 10 years, plot $|\varphi_T(u)|$ for fixed $u$. It should be smooth and monotone-decaying. Discontinuities indicate the trap.

---

### Sanity Checks for Any CF Implementation

1. **BS limit**: as $\sigma_v \to 0$, the CF should reduce to the Black-Scholes log-normal CF $\exp\big(i u \ln S_0 + i u (r - \tfrac{1}{2}v_0) T - \tfrac{1}{2} v_0 u^2 T\big)$ — the same $i u \ln S_0$ initial-state term that appears in the general Heston form above.
2. **Zero correlation**: with $\rho = 0$, prices should be symmetric in moneyness around the forward.
3. **Long maturity**: as $T \to \infty$, the CF magnitude should decay smoothly; short-rate-style explicit formulas often help here.
4. **Self-consistency**: pricing a call by FFT and by Monte Carlo should agree (use QE for the MC simulation).

---

### Why This Matters in Practice

- **Calibration speed**. CF + FFT lets you re-fit the model every market tick. Without this, Heston wouldn't be the desk standard.
- **Multi-strike pricing**. One FFT prices an entire smile slice. Local volatility (which has no CF) requires either PDE solvers per maturity or Monte Carlo per strike — orders of magnitude slower.
- **Affine extensions**. The same affine machinery extends to Bates (Heston + jumps), Heston with stochastic interest rates, multi-factor variance, etc. CF + FFT is the central abstraction of structured-product pricing.
- **Interview tell**: mentioning "the Little Heston Trap" without prompting marks you as someone who has actually implemented this, not just read the paper.

---

### One-Line Memory Hooks

- Heston's edge: closed-form CF for $\ln S_T$, even though the density isn't tractable.
- *CF + Fourier inversion (Carr–Madan, COS) → all-strikes pricing in one transform.*
- *"Little Heston Trap": naive square-root branch-cut handling breaks long-maturity prices. Use the stable formulation.*
- *Affine models (Heston, Bates, OU) all share this CF + FFT pattern. It's the industry abstraction, not just a Heston feature.*

**Deep dive**: [Ch 21, §21.1: Heston Model and Characteristic Functions](ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions)

**Related**: [Heston](#interview-heston), [Carr–Madan FFT](ch39_interview_numerical_pde_transform.md#interview-fft), [COS](ch39_interview_numerical_pde_transform.md#interview-cos)

---

### 37.7 QE Scheme (Robust Variance Simulation) {#interview-qe-scheme}

| Field | Value |
| --- | --- |
| Family | Stochastic Volatility — Heston |
| Phase | P3 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 21: QE Scheme](ch21_stochastic_volatility_models.md#method-4-qe-scheme-andersen-practical-compromise) |

### The Core Question

How do you simulate the Heston variance process $dv_t = \kappa(\theta - v_t)  dt + \sigma_v \sqrt{v_t}  dW_t$ when:

- The Feller condition is **violated** (so $v_t$ can touch zero), and
- Naive Euler produces **negative variance** (which makes the next $\sqrt{v_t}$ undefined), and
- You need **unbiased** prices (so ad-hoc clipping is unacceptable)?

Andersen (2007) gave a clean answer: the **Quadratic–Exponential (QE)** scheme. It is the production default for Heston Monte Carlo.

---

### The Idea — Match the Conditional Distribution, Not Just the SDE

The Euler scheme tries to discretize the **SDE** locally. The QE scheme instead approximates the **conditional distribution** of $v_{t + \Delta t}$ given $v_t$ — directly.

Why this matters: the *true* conditional distribution of CIR variance is a **non-central chi-squared** (a known closed form), but sampling it exactly is expensive. QE matches the **first two moments** and the **left tail** (where Feller violation matters) using one of two parametric families, depending on the regime.

---

### Two Regimes — Switching by Variance Magnitude

Andersen observed: the conditional distribution of $v_{t + \Delta t}$ has **two qualitatively different shapes**:

- **High variance** ($v_t$ moderate or large): distribution is roughly Gaussian-shaped with positive support. Approximate by a **shifted chi-squared (quadratic in a normal)**.
- **Low variance** ($v_t$ near zero): distribution is heavily right-skewed with a spike at zero. Approximate by an **exponential mixed with a point mass at zero**.

QE picks the regime by computing a single statistic $\psi$ — the squared coefficient of variation of $v_{t + \Delta t}$ given $v_t$ — and switching at a threshold $\psi^* \approx 1.5$.

| Condition | Approximation | Why |
| --- | --- | --- |
| $\psi \le \psi^*$ | $v_{t+\Delta t} = a (b + Z)^2$, $Z \sim N(0,1)$ | Quadratic-in-Gaussian; smooth |
| $\psi \gt \psi^*$ | $v_{t+\Delta t} \sim$ exponential with point mass at zero | Captures left-tail spike |

Both formulas use **closed-form expressions** for the moment-matching constants $a$, $b$, and the threshold parameters — no expensive special functions per step.

---

### The Algorithm in One Slide

For each time step $\Delta t$:

1. Compute the conditional mean $m = \theta + (v_t - \theta) e^{-\kappa \Delta t}$ and variance $s^2$ (closed form from CIR).
2. Compute $\psi = s^2 / m^2$.
3. **If $\psi \le \psi^*$** (high variance regime): solve for $a, b$ matching moments, sample $Z$, set $v_{t+\Delta t} = a(b + Z)^2$.
4. **If $\psi \gt \psi^*$** (low variance regime): solve for the exponential scale and atom mass, sample $U \sim \mathrm{Uniform}(0,1)$, invert.

Both branches **guarantee non-negative output** by construction.

---

### Coupling Spot and Variance — Don't Botch the Correlation

The variance update is only half the problem. The **spot update** must be coupled to the variance update with the right correlation $\rho$. Andersen's QE paper specifies the **Broadie–Kaya inspired** spot update:

$$
\ln S_{t+\Delta t} = \ln S_t + \mu_S \Delta t + K_0 + K_1 v_t + K_2 v_{t+\Delta t} + K_3 \sqrt{v_t \Delta t}  Z_S,
$$

where $Z_S \sim N(0,1)$ independent of the variance increment, and $K_0, K_1, K_2, K_3$ are closed-form constants encoding the integrated drift and the Cholesky decomposition of the spot–variance correlation.

**The trap**: it is tempting to use Euler for spot and QE for variance. This silently **breaks the correlation structure**. Always use the matched spot update.

---

### Why QE Works — Properties

- **Non-negative variance** by construction. No floor, no clipping, no bias.
- **First two moments exact.** Higher moments approximate but very close.
- **Computationally cheap.** Each step is a uniform sample plus arithmetic. No special-function calls.
- **Works under Feller violation.** This is the key advantage.

Comparison to alternatives:

| Scheme | Bias near zero | Cost / step | Verdict |
| --- | --- | --- | --- |
| Euler (full truncation) | Significant | Cheap | Use only if Feller satisfied |
| Euler (reflection) | Subtle but real | Cheap | Loses CIR moments |
| Milstein | Less than Euler | Slightly more | Still can go negative |
| Exact (non-central $\chi^2$) | Zero | Expensive | Reference; rarely used in production |
| **QE (Andersen)** | Tiny | Cheap | **Production default** |

---

### Common Pitfalls

- **Using QE for variance, Euler for spot.** Breaks the correlation structure → wrong skew P&L in MC.
- **Forgetting to match the joint distribution.** Spot update must use $K_0, K_1, K_2, K_3$ as specified, not a shortcut.
- **Skipping the regime threshold $\psi^*$.** Using only the high-variance branch fails when $v_t$ approaches zero.
- **Validating only marginal moments.** Test the **joint** $(S_T, v_T)$ moments and the implied correlation $\mathrm{Corr}(\ln S_T, v_T)$; that catches the pitfalls above.

---

### Why This Matters in Practice

- **Exotic pricing.** Cliquets, autocallables, lookbacks — anything path-dependent — needs Monte Carlo. Wrong variance simulation produces wrong P&L by hundreds of bps.
- **Model committee credibility.** Using QE shows you understand the SDE and the simulation issue. Using Euler-with-floor without explanation will fail review.
- **Calibration consistency.** Vanilla calibration uses CF + FFT (no MC). Exotic pricing uses QE MC. The QE moments must match the CF prices on vanillas — this is a key sanity check.

---

### One-Line Memory Hooks

- QE = sample the **conditional distribution** of $v_{t + \Delta t}$, not the SDE.
- Two regimes: quadratic-in-Gaussian (moderate $v$) vs exponential-with-atom (small $v$). Switch by $\psi$.
- *Non-negative by construction. Industry default for Feller-violated Heston.*
- *Watch the spot update — coupling matters more than the variance update alone.*

**Deep dive**: [Ch 21: QE Scheme](ch21_stochastic_volatility_models.md#method-4-qe-scheme-andersen-practical-compromise)

**Related**: [Feller condition](#interview-feller), [Discretization](ch38_interview_numerical_mc.md#interview-milstein)

---

## 37.3 SABR

### 37.8 Explain SABR Model {#interview-sabr}

| Field | Value |
| --- | --- |
| Family | Stochastic Volatility — SABR |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 21, §21.3: SABR Model](ch21_stochastic_volatility_models.md#section-21-3-sabr-model), [Ch 23, §23.6.2: SABR vs SVI (FX)](ch23_equity_model_calibration_playbooks.md#section-23-6-2-fx-volatility-surfaces---sabr-vs-svi) |

### The Core Question

In rates markets (swaptions, caps/floors), the underlying isn't a stock — it's a **forward rate**. Forward rates have qualitatively different behavior: they can be near zero, have CEV-style backbones, and don't mean-revert in the way equity vol does. So the equity-friendly Heston model doesn't fit naturally.

Hagan, Kumar, Lesniewski, and Woodward (2002) introduced **SABR** (Stochastic Alpha Beta Rho) — a model purpose-built for forward rates with two killer features:

- An **asymptotic formula** giving implied BS vol directly from the parameters (no FFT, no PDE).
- A **CEV-style backbone** that lets the user choose how vol scales with rate level.

This is why SABR is the **rates-desk standard**, the way Heston is the equity-desk standard.

---

### The SDE System

Under the $T$-forward measure (so $F_t$ is a martingale):

$$
\begin{aligned}
dF_t &= \sigma_t F_t^{\beta}  dW^F_t, \\
d\sigma_t &= \alpha  \sigma_t  dW^{\sigma}_t,
\end{aligned}
$$

with correlation

$$
d\langle W^F, W^{\sigma}\rangle_t = \rho  dt.
$$

Compare to Heston: there are **only four parameters** ($\alpha, \beta, \rho, \sigma_0$) and **no mean reversion**. The volatility process is a *martingale* (geometric Brownian motion in $\sigma$, no drift).

---

### The Four Parameters — Each One a Geometric Lever

| Symbol | Role | What it controls |
| --- | --- | --- |
| $\sigma_0$ | Initial volatility | Overall ATM level |
| $\beta \in [0, 1]$ | **Backbone** | How vol moves with $F$ (CEV exponent) |
| $\alpha$ | Vol-of-vol | Smile **curvature** (U-shape strength) |
| $\rho \in [-1, 1]$ | Spot–vol correlation | Smile **slope** (skew direction) |

**The backbone $\beta$** is the unique thing about SABR. It chooses how implied vol moves when the forward moves:

| $\beta$ | Backbone | Use case |
| --- | --- | --- |
| $0$ | **Normal** (Bachelier-style) | Quoted ATM vol stays roughly fixed in basis points as $F$ moves |
| $1$ | **Lognormal** (Black-style) | Quoted ATM vol stays roughly fixed in percentage as $F$ moves |
| $\tfrac{1}{2}$ | **CIR-like** | Compromise; common default for rates |
| $0.7$–$0.8$ | Empirical equity choice | Used in some equity SABR variants |

Calibrators usually **fix $\beta$** based on market convention (typically $\beta = 0$ in negative-rate Europe, $\beta = \tfrac{1}{2}$ in USD swaptions) and calibrate the remaining three.

---

### Hagan's Asymptotic Formula

The decisive feature: SABR has an **explicit closed-form** approximation for the BS implied vol it produces:

$$
\sigma_{BS}(K, F_0, T) \approx \frac{\sigma_0}{(F_0 K)^{(1-\beta)/2}  [ 1 + \cdots ]} \cdot \frac{z}{\chi(z)} \cdot \big[ 1 + (\cdots)  T + O(T^2) \big],
$$

where $z = \frac{\alpha}{\sigma_0} (F_0 K)^{(1-\beta)/2} \ln(F_0/K)$ and $\chi(z) = \ln\big(\frac{\sqrt{1 - 2\rho z + z^2} + z - \rho}{1 - \rho}\big)$.

You don't memorize this. You memorize:

- It is **closed-form** — one function evaluation per strike.
- The **skew** of the smile is approximately *linear* in $\rho$ for small log-moneyness.
- The **curvature** of the smile is approximately *quadratic* in $\alpha$.
- The **backbone** comes from $(F_0 K)^{(1-\beta)/2}$ — sets how the smile shifts when $F_0$ moves.

**Why this is the killer feature**: calibrating SABR to a swaption smile is *seconds* — even by hand, sometimes. No FFT, no PDE, no Monte Carlo. Just plug in, compute, optimize.

---

### Reading the Smile from (α, β, ρ)

| Knob | Geometric effect on smile |
| --- | --- |
| $\sigma_0$ up | Smile shifts upward overall (level) |
| $\beta$ down (toward 0) | Backbone steepens; ATM vol becomes more bp-stable |
| $\rho$ down (more negative) | Negative skew; left wing rises |
| $\alpha$ up | Wings curl up symmetrically (smile gets curvier) |

A senior rates calibrator can read $(\beta, \rho, \alpha) \approx (0.5, -0.3, 0.4)$ off a swaption smile by eye, then tune.

---

### Calibration Recipe

1. **Fix $\beta$** by market convention (e.g., $\beta = 0$ for negative-rate EUR, $\beta = 0.5$ for USD).
2. **Calibrate $\sigma_0$** from ATM implied vol.
3. **Calibrate $\rho$** from the skew (sign and slope at ATM).
4. **Calibrate $\alpha$** from the wings (smile curvature).

For each maturity $T$ on the swaption grid, you fit a separate $(\sigma_0, \rho, \alpha)$. Then the term structure is a curve of $\alpha(T)$, $\rho(T)$, $\sigma_0(T)$ values that you smooth.

---

### Limitations and Pitfalls

- **No mean reversion.** $\sigma_t$ is a martingale, so it can drift to extreme values over long horizons. Calibrations on long-dated maturities can degrade.
- **Hagan's formula is asymptotic.** It can violate no-arbitrage (negative densities) for extreme parameters or far-OTM strikes. The fix is **arbitrage-free SABR variants** (Hagan-Kumar 2014, Antonov 2015) which use exact CDF formulas.
- **Negative rates require $\beta = 0$.** With $\beta \gt 0$, $F^{\beta}$ is undefined for $F \lt 0$. Post-2014 EUR markets forced the desk to switch to free-boundary SABR or the Bachelier-style $\beta = 0$ variant.
- **Wings need re-calibration.** The asymptotic formula loses accuracy for very far OTM strikes; in production, the wings are re-fit using the exact arbitrage-free CDF.

---

### SABR vs Heston — the Comparison

| Feature | SABR | Heston |
| --- | --- | --- |
| Native asset | Forward rate / FX | Equity / index |
| Pricing engine | **Closed-form asymptotic vol** | CF + FFT |
| Mean reversion of vol | None | Yes ($\kappa$) |
| Vol distribution | Lognormal (martingale) | Square-root (CIR) |
| Backbone control | $\beta$ (CEV exponent) | None (fixed at lognormal) |
| Number of params | 4 | 5 |
| Arbitrage-free out of the box | No (Hagan formula approximate) | Yes (closed-form CF is exact) |
| Industry default for | Rates, FX | Equity, index |

The two are **complementary**, not competing. A rates desk uses SABR; an equity desk uses Heston. A multi-asset desk implements both.

---

### Why This Matters in Practice

- **Rates trading.** Every G7 swaption desk runs SABR. The $\alpha, \beta, \rho$ surface is the live state of the rates vol market.
- **FX volatility.** Many FX desks use SABR variants (some with $\beta$ ≈ 0.5–0.7) for FX forward smiles.
- **Calibration speed.** Hagan's formula is fast enough that SABR re-calibration is **per-tick**, supporting market-making in swaptions.
- **Interview tell**: distinguishing SABR from Heston by saying "no mean reversion, has backbone, asymptotic formula" beats just naming the SDE.

---

### One-Line Memory Hooks

- SABR = stoch-vol forward-rate model with CEV backbone $\beta$ and **closed-form asymptotic vol formula**.
- Four knobs: $\sigma_0$ (level), $\beta$ (backbone), $\rho$ (skew), $\alpha$ (curvature).
- *Hagan's formula is the killer feature — calibrates in seconds, no FFT or PDE.*
- *No mean reversion, so vol is a martingale. SABR is the rates standard, Heston is the equity standard.*
- *Arbitrage-free SABR (Antonov, Hagan 2014+) is the production fix for far-OTM strikes.*

**Deep dive**: [Ch 21, §21.3: SABR Model](ch21_stochastic_volatility_models.md#section-21-3-sabr-model), [Ch 23, §23.6.2: SABR vs SVI (FX)](ch23_equity_model_calibration_playbooks.md#section-23-6-2-fx-volatility-surfaces---sabr-vs-svi)

**Related**: [Heston](#interview-heston), [Vol smile](#interview-vol-smile), [Calibration](ch40_interview_calibration_production.md#interview-calibration), [Skew](#interview-skew)

---

## 37.4 Local volatility (Dupire)

### 37.9 Dupire Local Volatility (From Call Surface) {#interview-local-vol}

| Field | Value |
| --- | --- |
| Family | Local Volatility — Dupire |
| Phase | P3 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 22: Dupire Local Volatility](ch22_volatility_surface_engineering.md#dupire-local-volatility-a-useful-diagnostic), [Ch 21, §21.2: Local Volatility (Dupire)](ch21_stochastic_volatility_models.md#section-21-2-local-volatility-dupire), [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md) |

### The Core Question

Stochastic-vol models (Heston, SABR) take a *parametric* view of how vol moves and then fit those parameters to the surface — usually with residual error. Dupire (1994) asked the dual question:

> Given the entire observed call surface $C(K, T)$ today, can we find a **deterministic** function $\sigma_{\mathrm{loc}}(S, t)$ that reproduces every vanilla price exactly?

The answer is **yes** — and Dupire's formula gives $\sigma_{\mathrm{loc}}$ explicitly in terms of the partial derivatives of $C(K, T)$.

This is the "fit vs dynamics" duality: local vol fits *today's surface perfectly*, at the cost of imposing a possibly-unrealistic deterministic dynamics on tomorrow's surface.

---

### The Local-Vol SDE

A local-volatility model assumes the underlying follows

$$
dS_t = (r_t - q_t) S_t  dt + \sigma_{\mathrm{loc}}(S_t, t)  S_t  dW_t,
$$

where $\sigma_{\mathrm{loc}}(\cdot, \cdot)$ is a **deterministic function** of state $(S, t)$ — not a stochastic process. The randomness is only in $W_t$; the volatility itself is fully determined by where $S$ is and what $t$ is.

Think of local vol as a 2D height map: $\sigma_{\mathrm{loc}}(S, t)$ assigns each $(S, t)$ point a vol number. The price evolves on this fixed map.

---

### Dupire's Formula

For a call surface $C(K, T)$ with deterministic rates $r(T)$ and dividends $q(T)$:

$$
\sigma_{\mathrm{loc}}^2(K, T) = 2  \frac{\partial_T C + q(T) C + K\big(r(T) - q(T)\big) \partial_K C}{K^2  \partial_{KK} C}.
$$

Without dividends or rates ($r = q = 0$), this simplifies to

$$
\sigma_{\mathrm{loc}}^2(K, T) = \frac{2  \partial_T C}{K^2  \partial_{KK} C}.
$$

**Reading the formula**:

- **Numerator** $\partial_T C$: how the call price grows with maturity → that growth comes from variance accumulation.
- **Denominator** $\partial_{KK} C$: the risk-neutral density at $K$ (Breeden–Litzenberger).
- **Ratio**: variance per unit density at $(K, T)$ — exactly local vol squared.

The extra terms in the full formula adjust for the drift of the forward.

---

### Derivation Sketch (Why It Works)

Two ingredients:

1. **Forward Kolmogorov (Fokker–Planck) for the density** $\phi(K, T) = e^{rT} \partial_{KK} C(K, T)$:

$$
\partial_T \phi = -\partial_K\big[(r - q) K \phi\big] + \tfrac{1}{2}  \partial_{KK}\big[\sigma_{\mathrm{loc}}^2 K^2 \phi\big].
$$

2. **Breeden–Litzenberger** identity: $\partial_{KK} C = e^{-rT} \phi$.

Substituting and integrating, the time derivative of the call price becomes an algebraic equation in $\sigma_{\mathrm{loc}}^2$. Solve for it. That's Dupire's formula.

The deeper insight: the call price *as a function of strike and maturity* satisfies the **forward Kolmogorov equation** (in $K, T$), not the backward heat equation (in $S, t$). Dupire inverts the forward equation.

---

### Why Local Vol Always "Fits Perfectly" — and Why This Is Suspicious

By construction, Dupire's formula produces a $\sigma_{\mathrm{loc}}$ that **exactly reprices** every vanilla on the surface. There is zero calibration error. This sounds like a feature.

It isn't, fully. The reason: local vol *imposes* deterministic dynamics. It says "tomorrow, when $S$ moves and time advances, the vol will be exactly $\sigma_{\mathrm{loc}}(S_{\text{tomorrow}}, t_{\text{tomorrow}})$." That deterministic claim is empirically false. Vol is random.

So local vol fits today's surface but produces **wrong forward smile dynamics** — the smile flattens too fast as time advances (the "smile flattening problem"), which under-prices forward-skew-sensitive products like cliquets and forward-start options.

This is the *fit vs dynamics* trade-off — see Q 37.10 for the full comparison with stochastic vol.

---

### Production Pitfalls — Why Naive Implementation Fails

Dupire's formula requires computing **two partial derivatives** of $C(K, T)$. On real market data this is a minefield:

- **Bid-ask noise** in the call price gets *amplified* by differentiation. The denominator $\partial_{KK} C$ is especially fragile — small noise can make it nearly zero, blowing up $\sigma_{\mathrm{loc}}^2$.
- **Discrete strikes / maturities**. You need a continuous surface to differentiate. Naive interpolation creates artifacts that the formula reads as real local-vol features.
- **Extrapolation tails**. Far OTM, $\partial_{KK} C$ is small and noisy. Local vol blows up unless you smoothly extrapolate.

**Production recipe**:

1. **Fit a smooth, arbitrage-free surface** to market quotes — typically SVI per slice + calendar-consistent SSVI (see Q 37.11–12).
2. **Compute derivatives analytically from the smoothed surface**, not from raw quotes.
3. **Cap and floor** $\sigma_{\mathrm{loc}}$ at sensible bounds (e.g., 1% to 200%) to catch numerical pathologies.
4. **Validate by re-pricing** vanillas with the local-vol PDE — should match input within tight tolerance.

---

### When to Use Local Vol — and When Not To

| Use case | Local vol verdict |
| --- | --- |
| **Vanilla pricing** | Trivially exact; not interesting |
| **Path-dependent payoffs (knock-out barriers, lookbacks)** | Often acceptable; widely used |
| **Forward-start options, cliquets, spread options** | **Bad** — misses forward smile dynamics |
| **Hedging vega risk** | Misleading — sticky-strike dynamics hide stoch-vol moves |
| **Diagnostic for surface shape** | **Excellent** — local vol tells you where smile features come from |

**The hybrid solution**: in production, equity desks often use **local-stochastic vol (LSV)** models, which combine a stochastic factor for realistic dynamics with a local-vol leverage function that calibrates to the surface exactly. Best of both worlds, at the cost of more parameters and more numerical work.

---

### Why This Matters in Practice

- **Surface diagnostics**. Plot $\sigma_{\mathrm{loc}}(S, t)$ and you can read which strikes and maturities have unstable smiles. Bumps in local vol = problem strikes.
- **Vanilla calibration is automatic**. If your goal is just to price vanillas exactly, local vol does it by definition.
- **Pricing exotics is dangerous without dynamics check**. Pricing a cliquet under pure local vol typically under-prices it by 20–40% versus a stoch-vol benchmark.
- **Local vol is the "exact-fit baseline"**. Any model you propose for exotics should at least match local vol's vanilla prices.

---

### One-Line Memory Hooks

- Dupire: there's a deterministic $\sigma_{\mathrm{loc}}(S, t)$ that exactly reproduces today's entire vanilla surface.
- Formula: $\sigma_{\mathrm{loc}}^2 = 2  \partial_T C / (K^2 \partial_{KK} C)$ (zero-rate version).
- Derived from the forward Kolmogorov equation in $(K, T)$, not the backward equation in $(S, t)$.
- *Perfect fit, but imposes deterministic dynamics → wrong forward smiles → bad for cliquets / forward-starts.*
- *Production: differentiate a smoothed arbitrage-free surface, never raw quotes.*

**Deep dive**: [Ch 22: Dupire Local Volatility](ch22_volatility_surface_engineering.md#dupire-local-volatility-a-useful-diagnostic)

**Related**: [Butterfly arbitrage](#interview-butterfly-arbitrage), [Sticky dynamics](#interview-sticky-dynamics), [Local vs stochastic vol](#interview-local-vs-stoch-vol)

---

### 37.10 Local vs Stochastic Vol (Fit vs Dynamics) {#interview-local-vs-stoch-vol}

| Field | Value |
| --- | --- |
| Family | Local Volatility — Dupire |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics) |

### The Core Question

If you had to choose between two equity vol models:

- **Local vol** — fits today's smile *exactly* (zero calibration error), but tomorrow's smile evolves deterministically.
- **Stochastic vol** — has unavoidable calibration error today, but tomorrow's smile evolves *randomly*, with realistic dynamics.

Which is "correct"? **Neither**, on its own. The choice is a trade-off between two goals — *fit quality* and *hedging quality* — that pull in opposite directions. Knowing which goal matters for your product is the desk skill.

---

### The Trade-Off in One Picture

| Aspect | Local vol | Stochastic vol |
| --- | --- | --- |
| **Today's vanilla fit** | **Perfect** (by construction) | Approximate (typically a few vol points residual) |
| **Tomorrow's smile dynamics** | Deterministic (sticky-strike-ish) | Random (sticky-delta-ish, leverage effect) |
| **Hedging quality** | Misleading vega/vanna | Realistic vega/vanna |
| **Forward smile** | Flattens too fast | Persistent (matches market) |
| **Number of parameters** | Surface (very many) | 4–5 |
| **Pricing speed** | Slow (PDE per maturity) | Fast (CF + FFT) |
| **Calibration speed** | Trivial (closed-form) | Optimization required |
| **Path-dependent products** | OK if no forward smile | Required for cliquets, forward-starts |

The slogan: **local vol is a curve fit to *today*; stochastic vol is a model of *how the smile moves tomorrow*.**

---

### Why Fit and Dynamics Are Different Goals

- **A vanilla trader** cares about the today-fit. If a model misprices a 25-delta call by 0.5 vol points, it's misquoting the market.
- **An exotic trader** cares about dynamics. The cliquet's value depends on *forward* smile shapes that haven't been observed yet — only the model's claimed dynamics determine its price.
- **A delta-hedger** cares about vega and vanna stability. Local vol's deterministic dynamics make vega unrealistic — the hedger ends up over- or under-rebalancing.

Each model is "correct" for its task and "wrong" for the others.

---

### Why Local Vol's Forward Smile Flattens

This is the most important consequence of using local vol for forward-sensitive products. Under local vol dynamics, the smile **flattens out** as the start date moves into the future:

- Today's $T = 1Y$ smile is steep.
- Local vol's *implied* $T_1 = 6M, T_2 = 1Y$ forward smile (the smile of a 6M option starting in 6 months) is much flatter than today's $6M$ smile.
- Empirically, the realized forward smile is **much closer to today's smile** — i.e., persistent, not flattening.

So local vol systematically **under-prices** forward-skew-sensitive products like cliquets, forward-start options, and ratchet-style structures by 20–40%.

---

### Why Stochastic Vol Can't Fit Today's Surface Exactly

Stoch-vol models like Heston have only a handful of parameters (5 for Heston, 4 for SABR). The market surface has hundreds of points (every listed strike × every maturity). With that few free parameters, you can't possibly fit every quote.

In practice, the calibration residual is typically:

- **A few tenths of a vol point** for ATM strikes and near-the-money.
- **One to two vol points** for far-OTM wings, especially short-dated.
- **Larger errors** for very short maturities (where Heston's diffusive nature can't reproduce empirical short-dated skew).

Some of these errors matter (wings on a put-spread book), some don't (ATM on a calendar-spread book). The desk decides where to invest precision.

---

### The Hybrid: Local-Stochastic Volatility (LSV)

In production, equity desks often use **LSV** models to combine the fit-by-construction property of local vol with realistic dynamics from stoch vol:

$$
dS_t = (r - q) S_t  dt + L(S_t, t)  \sqrt{v_t}  S_t  dW^S_t,
$$

where $v_t$ follows a Heston-like SDE and $L(S, t)$ is a **leverage function** chosen to make the model exactly reproduce vanilla prices (a "Dupire correction" to the stoch-vol model).

The leverage $L$ is computed from the surface and the stoch-vol component:

$$
L^2(K, T) = \frac{\sigma_{\mathrm{Dupire}}^2(K, T)}{\mathbb{E}^{\mathbb{Q}}\big[v_T \mid S_T = K\big]}.
$$

LSV is the production default for equity exotics on most major banks. It's expensive computationally (requires a calibration loop) but gives you both fit and dynamics.

---

### Hedging Implications — "Stickiness"

The two models predict different smile dynamics:

| Model | Smile dynamics | Sticky regime |
| --- | --- | --- |
| Pure local vol | $\sigma_{\mathrm{imp}}(K)$ approximately fixed as $S$ moves | **Sticky-strike** |
| Pure stoch vol | $\sigma_{\mathrm{imp}}(\Delta)$ approximately fixed as $S$ moves | **Sticky-delta** |
| LSV (production) | In between, tunable | Hybrid |

In equity index markets, empirical behavior is **closer to sticky-delta** (about 60–70% sticky-delta). So pure local vol is the wrong dynamics for hedging — its vega is wrong by a factor that depends on the smile slope. See Q 37.13–16.

---

### When to Use Which — Quick Heuristic

| Product | First-choice model |
| --- | --- |
| Vanilla European option | Either; LSV in production |
| American option | LSV or stoch vol with PDE |
| Single-barrier option (knock-out, knock-in) | LSV |
| Forward-start option / cliquet | **Stoch vol or LSV** (never pure local vol) |
| Variance swap | Replication via vanillas — model-independent |
| Autocallable | LSV with jump extension |
| Worst-of basket | Stoch-vol-correlation model |
| Short-dated wing pricing (very short $T$) | Stoch vol + jumps |

---

### Why This Matters in Practice

- **Don't pick a model by today's fit alone.** A surface that fits perfectly might be the worst model for tomorrow's hedging P&L.
- **Forward-skew products are the gating test.** Any equity exotic desk's first model-validation question: how does it price a forward-start option vs the market?
- **Hedge-stability matters more than re-marking.** A model with 0.3 vol points calibration error and stable Greeks beats a perfect-fit model with vega oscillations every day.
- **LSV is the working compromise.** Production at major equity desks runs LSV; pure local or pure stoch are educational tools or first cuts.

---

### One-Line Memory Hooks

- *Local vol = fit today. Stoch vol = move tomorrow. Choose by which one your product depends on.*
- *Local vol's forward smile flattens — kills cliquet pricing.*
- *Stoch vol can't fit every strike — accept residual to gain dynamics.*
- LSV (local-stochastic vol) = stoch-vol dynamics with a leverage function $L(S, t)$ chosen to fit vanillas exactly. Production default.
- *Sticky-strike ≈ local vol. Sticky-delta ≈ stoch vol. Real markets sit in between.*

**Deep dive**: [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics)

**Related**: [Local vol](#interview-local-vol), [Leverage effect](#interview-leverage-effect)

---

## 37.5 SVI / SSVI

### 37.11 SVI Parameterization (Smile by Total Variance) {#interview-svi}

| Field | Value |
| --- | --- |
| Family | Vol Surface — SVI / SSVI |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.2: SVI Parameterizations](ch22_volatility_surface_engineering.md#section-22-2-svi-parameterizations-raw-natural-jw) |

### The Core Question

You have implied vol quotes at a discrete set of strikes. To use the surface for pricing or risk, you need a **continuous, smooth, interpolable** representation. Several choices exist (cubic splines, Gaussian processes, polynomial fits) but each has problems:

- Splines easily violate no-arbitrage (negative density between knots).
- Polynomials misbehave at the wings (vol going to zero or negative far from ATM).
- Pure interpolation can't extrapolate beyond observed strikes.

Gatheral's **SVI** (Stochastic Volatility Inspired) parameterization, introduced in 2004, is the industry default for modeling a single-maturity smile slice because it's:

- **Five parameters** — small enough to fit reliably.
- **Linear-in-wings** (asymptotic linearity in $|k|$) — matches Lee's moment-formula bound.
- **Interpretable** — each parameter has a geometric meaning.
- **Easy to enforce no-arbitrage** — explicit conditions on the parameters.

---

### The Formula (Raw SVI)

For a fixed maturity $T$, SVI parameterizes the **total implied variance** $w(k) = \sigma_{\mathrm{imp}}^2(k) \cdot T$ as a function of log-moneyness $k = \ln(K/F)$:

$$
w(k) = a + b\Big[  \rho_S  (k - m) + \sqrt{(k - m)^2 + \sigma^2}  \Big].
$$

The five parameters are:

| Symbol | Role | Intuition |
| --- | --- | --- |
| $a$ | Vertical shift | Sets the **overall level** of total variance |
| $b$ | Slope coefficient | Sets the **wing steepness** |
| $\rho_S \in [-1, 1]$ | Tilt | Sets the **skew direction** (negative for equity index) |
| $m$ | Horizontal shift | Where the smile **bottoms out** along moneyness |
| $\sigma \gt 0$ | Curvature scale | How sharp the **U-bottom** is |

Note: the $\rho_S$ here is *not* spot–vol correlation — it's the SVI tilt parameter. Re-using a Greek letter is a Gatheral choice; in some papers it's written $\eta$ or $\beta$ to avoid confusion.

---

### Why Total Variance, Not Vol

SVI fits $w(k) = \sigma_{\mathrm{imp}}^2 \cdot T$, not $\sigma_{\mathrm{imp}}$. Two reasons:

1. **Calendar arbitrage** is naturally a constraint on $w$: $\partial_T w(k) \ge 0$. Fitting $w$ slice-by-slice makes this constraint easy to enforce.
2. **Wing asymptotics**. As $|k| \to \infty$, $w(k) \sim \text{linear in }|k|$ — the SVI form is exactly linear in $|k - m|$ at infinity (slope $b(1 \pm \rho_S)$ on each wing). This matches Lee's moment-formula upper bound (Q 37.23).

So SVI's geometry is built around no-arbitrage, not just curve-shape aesthetics.

---

### Wing Asymptotics — Connecting to Lee Bounds

As $k \to +\infty$ (right wing): $w(k) \approx b(1 + \rho_S)(k - m) + a$.
As $k \to -\infty$ (left wing): $w(k) \approx b(1 - \rho_S)(m - k) + a$.

So the **right-wing slope** is $b(1 + \rho_S)$ and the **left-wing slope** is $b(1 - \rho_S)$. These are direct, interpretable handles on the asymptotic behavior — useful for:

- **Lee bound check**: total-variance wing slope must satisfy $\le 2$. So $b(1 + \rho_S) \le 2$ and $b(1 - \rho_S) \le 2$.
- **Skew control**: $\rho_S$ determines the asymmetry of the wings.

---

### No-Arbitrage Conditions on Parameters

Raw SVI is **not automatically arbitrage-free**. Roger Lee (2004) and later Gatheral–Jacquier (2014) gave explicit conditions:

- **No-butterfly condition** (density positivity per slice): a set of inequalities on $(a, b, \rho_S, m, \sigma)$ ensuring $w$ is "convex enough" — the formal condition involves the implied density derived from $w$.
- **No-calendar condition** (between slices): $w_T(k)$ must be non-decreasing in $T$ for every $k$.

A naive least-squares fit will sometimes produce parameters that violate these. Production fits **add the no-arb conditions as constraints** in the optimizer.

---

### Equivalent Parameterizations — Raw, Natural, JW

SVI has three common parameterizations, each emphasizing different aspects:

| Form | Parameters | Best for |
| --- | --- | --- |
| **Raw** | $(a, b, \rho_S, m, \sigma)$ | Original; simple algebra |
| **Natural** | $(\Delta, \mu, \rho_S, \omega, \zeta)$ | Maps cleanly to ATM level / skew / curvature |
| **Jump-Wings (JW)** | ATM vol, ATM slope, left/right wing slopes, smile minimum | **Trader-friendly**: each parameter is observable on the smile |

JW is what calibrators use when communicating with traders ("the 6M smile has 22 ATM vol, –12 ATM skew, 35 left-wing, 8 right-wing"). The transformations between forms are algebraic.

---

### Calibration Recipe

For a single maturity:

1. Compute total variance $w_i = \sigma_{\mathrm{imp}, i}^2 \cdot T$ at each observed strike $K_i$.
2. **Initialize** parameters from rough estimates: $a \approx \min(w)$, $m$ near $k$ where $w$ is minimized, $b$ from wing slope, $\rho_S$ from asymmetry, $\sigma$ from curvature.
3. **Minimize** $\sum_i (w_{\mathrm{SVI}}(k_i) - w_i)^2$ subject to the no-butterfly constraints.
4. **Validate** by computing the implied density $\phi(K) \propto \partial_{KK} C(K)$ — should be everywhere non-negative.

For multi-maturity, fit each slice independently, then **calendar-correct** by re-fitting any slice that violates $\partial_T w \ge 0$. Or use SSVI from the start (Q 37.12).

---

### Pitfalls

- **Fitting each slice independently and declaring victory.** You still need calendar consistency and arbitrage QA across maturities. Per-slice fits can have $\partial_T w \lt 0$ even if every slice is individually arb-free.
- **Wings dominated by the slope** with insufficient curvature. Watch the JW parameters — if left-wing slope and right-wing slope are very different, the implied tail asymmetry may not be supported by data.
- **Local minima** in least squares. Use multiple starts, especially with the JW parameterization for sensible initials.
- **Negative density** at wings even with no-butterfly satisfied at fitted strikes. Always check density on a fine grid.

---

### When to Use SVI vs Alternatives

| Surface | First choice |
| --- | --- |
| Equity index, listed maturities (SPX) | SVI per slice + SSVI for surface |
| FX surface (G10) | SABR per slice + interp |
| Swaption surface | SABR per maturity-tenor |
| Single-name equity, illiquid | SVI with regularization or fewer parameters |

SVI is dominant for equity indices because:

- Listed strikes are dense → least-squares fit works well.
- The five-parameter family is rich enough for the U-shape with skew.
- It admits calendar-consistent surface extensions (SSVI).

---

### Why This Matters in Practice

- **It's the canonical smoothing tool**. Differentiating raw vol quotes (e.g., for Dupire, butterfly checks) is unstable; differentiating SVI is trivial.
- **Trade quoting**. SVI parameters are stable enough day-over-day that traders can quote in JW parameters: "my mark is 22 vol, -12 skew, 35 left, 8 right." This is more informative than per-strike marks.
- **Risk reporting**. Bucketing surface risk into the five SVI parameters gives a low-dimensional risk view (level, slope, curvature, etc.).
- **Pricing pipeline**. Many production exotic-pricing libraries take an SVI surface as input, then build local vol or LSV from it.

---

### One-Line Memory Hooks

- SVI fits **total implied variance** $w(k) = \sigma^2 T$ as a function of log-moneyness $k$.
- Five parameters $(a, b, \rho_S, m, \sigma)$ — level, wing slope, tilt, center, curvature.
- Built around Lee-bound asymptotics: linear-in-$|k|$ wings.
- *Three parameterizations (raw, natural, JW). JW is trader-friendly.*
- *Fit each slice, then enforce calendar consistency. Or use SSVI for surface-level fit.*

**Deep dive**: [Ch 22, §22.2: SVI Parameterizations](ch22_volatility_surface_engineering.md#section-22-2-svi-parameterizations-raw-natural-jw)

**Related**: [Surface interpolation](#interview-surface-interp), [Wing sanity checks](#interview-lee-bounds)

---

### 37.12 SSVI (Surface SVI) {#interview-ssvi}

| Field | Value |
| --- | --- |
| Family | Vol Surface — SVI / SSVI |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 22: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair) |

### The Core Question

SVI fits each maturity *slice* well, but it has one structural weakness: **per-slice fits don't talk to each other**. If you fit five maturities independently, you might end up with a surface that has *calendar arbitrage* between them — total variance decreasing in $T$ at some moneyness — even though each slice is individually arb-free.

Gatheral and Jacquier (2014) introduced **SSVI** (Surface SVI) to fix this. SSVI ties all maturities together with a small set of *surface-level* parameters and a maturity function $\theta(T)$, such that the surface is **arbitrage-free by construction** (both butterfly and calendar, under explicit constraints).

This is the "surface-level" answer to the per-slice SVI fit.

---

### The Formula

SSVI parameterizes total variance over the entire surface as

$$
w(k, T) = \frac{\theta(T)}{2}\Big[  1 + \rho  \varphi(\theta(T))  k + \sqrt{(\varphi(\theta(T)) k + \rho)^2 + (1 - \rho^2)}  \Big],
$$

where:

- **$\theta(T)$** is the **ATM total variance** at maturity $T$ — a non-decreasing curve in $T$ (the term-structure of variance).
- **$\rho \in [-1, 1]$** is the surface-level skew correlation.
- **$\varphi(\theta)$** is a function controlling smile curvature, parameterized by 1–2 parameters.

So SSVI's degrees of freedom are: a maturity-dependent ATM term structure $\theta(T)$, a skew $\rho$, and a curvature function $\varphi$.

---

### What's Happening Geometrically

Compare SVI (per slice) to SSVI (whole surface):

- **SVI per slice**: 5 parameters per slice. With $N$ slices, total is $5N$ parameters.
- **SSVI**: $N$ values of $\theta(T)$ + 2 or 3 surface-level parameters. Roughly $N + 3$ total.

SSVI gives up some per-slice flexibility to gain **automatic calendar consistency** and a much smaller parameter count.

The trade-off is that any **surface-level constraint** ($\rho$, $\varphi$ shape) applies to *every* maturity. If short-dated and long-dated smiles really do have qualitatively different curvature, SSVI's single $\varphi$ may underfit.

---

### Why SSVI Is Calendar-Consistent

Because $\theta(T)$ is the ATM total variance, calendar consistency is *built in* if and only if $\theta(T)$ is non-decreasing in $T$ — a one-dimensional constraint that's trivial to enforce. Compare to per-slice SVI, where calendar consistency is checked across all $k$ at every pair of maturities.

And the no-butterfly condition reduces to a simple inequality on $\varphi$ and $\theta$: the surface is butterfly-arbitrage-free if (sufficient condition)

$$
\theta  \varphi(\theta)  (1 + |\rho|) \le 4 \quad \text{for all } \theta \in \mathrm{Range}(\theta(T)).
$$

So SSVI lets you encode no-arbitrage as **bound checks on parameters**, not point-by-point density checks.

---

### Common $\varphi$ Choices

The curvature function $\varphi$ has been parameterized several ways:

| Parameterization | Form | Comment |
| --- | --- | --- |
| Power-law | $\varphi(\theta) = \eta / \theta^{\gamma}$ | Two parameters $\eta, \gamma$. Common default. |
| Heston-like | Inspired by Heston ATM skew | Connects SSVI to stoch-vol intuition |
| Constant | $\varphi(\theta) = \mathrm{const.}$ | Underfits curvature; rarely used |

Power-law is the most-used in practice; the parameter $\gamma \approx 0.5$ is a typical fit for SPX surfaces.

---

### Calibration Recipe

1. **Calibrate $\theta(T)$** from ATM implied vols: $\theta(T) = \sigma_{\mathrm{ATM}}^2(T) \cdot T$. Smooth across $T$.
2. **Choose** a $\varphi$ family (e.g., power-law) and fit $\eta, \gamma$ + global $\rho$ to minimize the surface-fit error.
3. **Check** the no-arbitrage bound on the calibrated parameters.
4. **Iterate** if calibration error is too large in a region — possibly switch to a richer $\varphi$ family or relax to per-slice SVI with calendar repair.

The whole calibration is a few-parameter optimization — substantially faster than SVI per slice with calendar checks.

---

### When SSVI Wins, When It Doesn't

| Situation | SSVI verdict |
| --- | --- |
| Surfaces with smooth maturity behavior (SPX, large-cap equity index) | **Excellent fit**, calendar-arb-free by construction |
| Surfaces with sharp maturity-specific features (event vol, earnings spikes) | **Underfits**; per-slice SVI better |
| Calendar-spread risk reporting | **Cleaner** — global parameters give global risk |
| Cross-maturity interpolation (forward smile, term structure of skew) | **Designed for this** |
| Wings far OTM | Linear in $|k|$ asymptotics inherited from SVI |

---

### Pitfalls

- **Constraints that are too tight underfit wings**. If the surface really has heavy left wings at all maturities, the global $\rho$ might force a compromise. Watch the JW-style residuals.
- **Forced common curvature**. Single $\varphi$ across all $T$ assumes the smile shape evolves smoothly with $T$. If the surface has sharp short-dated curvature that long-dated lacks, you need a richer $\varphi$.
- **Don't equate fit error with model failure**. A small fit residual that's stable day-over-day is preferable to a perfect fit that wobbles.

---

### Why This Matters in Practice

- **Surface modeling for equity exotics**. SSVI is one of the standard parameterizations feeding into Dupire's formula or LSV calibration.
- **Calendar-spread quoting**. Trader can quote calendar spreads in $\theta(T)$ language: "I'm bid the 1Y vs 6M calendar."
- **Stable risk reporting**. Surface risk reduces to $\theta(T)$ Greek + a few global parameters.
- **A bridge between SVI and stoch-vol**. SSVI's $\theta(T)$ structure has a Heston-like interpretation (mean-reverting variance term structure).

---

### One-Line Memory Hooks

- SSVI = surface-level SVI: ties all maturities together via $\theta(T)$ (ATM term structure) plus global skew/curvature.
- Calendar consistency is automatic: just need $\theta(T)$ non-decreasing.
- *No-butterfly condition reduces to a global inequality on parameters.*
- *Trade-off: fewer parameters, automatic no-arb, but less flexibility per slice.*
- Common $\varphi$: power-law $\varphi(\theta) = \eta / \theta^{\gamma}$ with $\gamma \approx 0.5$.

**Deep dive**: [Ch 22: No-Arbitrage Constraints and Repair](ch22_volatility_surface_engineering.md#section-22-3-no-arbitrage-constraints-and-repair)

**Related**: [SVI](#interview-svi), [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage)

---

## 37.6 Sticky dynamics (strike vs delta)

### 37.13 Sticky Dynamics (Strike vs Delta) {#interview-sticky-dynamics}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Sticky Dynamics |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike) |

### The Core Question

Black–Scholes is a **single-vol** model, but the market gives a *whole smile*. So if spot moves overnight from $S_0$ to $S_1$, what happens to the smile?

There are two extreme idealizations — neither of them literally true, but they bound the realistic behavior:

- **Sticky-strike**: the smile is anchored to *absolute strikes*. The vol of the $K = 4500$ option stays the same when SPX moves from 4500 to 4600.
- **Sticky-delta** (or **sticky-moneyness**): the smile is anchored to *moneyness*. The vol of the *25-delta put* stays the same — but the strike of that 25-delta put has changed.

These are not just academic distinctions: they predict **different Greeks** for the same option, and so they imply **different hedge ratios**. Getting stickiness wrong over-hedges or under-hedges by amounts that compound across thousands of contracts.

---

### Two Pictures, Same Smile, Different Dynamics

Imagine the smile as a curve $\sigma_{\mathrm{imp}}(K)$ today.

**Sticky-strike**: tomorrow, $\sigma_{\mathrm{imp}}(K)$ is the same function of $K$. As spot moves, the *moneyness* of fixed strikes changes, so the option's implied vol *moves along the curve*.

**Sticky-delta**: tomorrow, $\sigma_{\mathrm{imp}}(\Delta)$ is the same function of $\Delta$ — equivalently, $\sigma_{\mathrm{imp}}(k)$ is the same function of log-moneyness $k = \ln(K/F)$. The whole curve **shifts horizontally** with spot.

| Regime | What's invariant | Smile dynamics |
| --- | --- | --- |
| Sticky-strike | $\sigma_{\mathrm{imp}}(K)$ at each fixed strike $K$ | Smile stays put; option moves along it |
| Sticky-delta | $\sigma_{\mathrm{imp}}(\Delta)$ at each fixed delta | Smile moves with spot |
| Sticky-moneyness | $\sigma_{\mathrm{imp}}(K/F)$ at each fixed moneyness | Equivalent to sticky-delta to first order |

---

### The Greeks Are Different

This is the trader's reason to care. Compute the **total** delta of an option, accounting for vol moves:

$$
\Delta_{\mathrm{total}} = \frac{\partial V}{\partial S} = \frac{\partial V}{\partial S}\bigg|_{\sigma} + \nu \cdot \frac{\partial \sigma_{\mathrm{imp}}}{\partial S},
$$

where the first term is BS delta, the second is the "skew correction" via vega.

**Under sticky-strike**: $\partial \sigma_{\mathrm{imp}} / \partial S = 0$ (vol at fixed strike doesn't depend on $S$). Total delta = BS delta.

**Under sticky-delta**: $\sigma_{\mathrm{imp}}(K)$ shifts when $F$ moves. For SPX with negative skew, when $S$ falls the vol at this fixed strike rises (because the strike is now a higher-delta put). So $\partial \sigma_{\mathrm{imp}} / \partial S \lt 0$, and the skew correction reduces the BS delta of a call. Total delta is smaller.

For a 25-delta SPX call, the difference between sticky-strike and sticky-delta delta can be **5–10 percentage points** of delta — a huge hedging error if you get it wrong.

---

### Which Is Empirically Right?

Neither — but they bracket the realistic behavior. The empirical question is the **Skew Stickiness Ratio (SSR)** — see Q 37.16 for the full treatment.

| Market | Approximate behavior |
| --- | --- |
| **Equity index (SPX)** | Closer to sticky-delta (about 60–70%) |
| **Single-name equity** | Mixed; depends on idiosyncratic vol and event risk |
| **FX (G10)** | Closer to sticky-delta but more variable |
| **Rates / swaptions** | Often sticky-strike at short maturities, drifts toward sticky-delta long-dated |

A useful approximation: real markets sit at a **convex combination** of the two regimes, and the weights vary by maturity, regime, and product.

---

### Connection to Models — Local Vol vs Stoch Vol

The two stickiness regimes are not just heuristics — they correspond to model assumptions:

- **Pure local vol**: the model imposes $\sigma_{\mathrm{loc}}(S, t)$ as a deterministic function of state. This produces **sticky-strike-like** dynamics — the implied vol at a fixed strike *stays put* (approximately) as spot moves.
- **Pure stoch vol** (Heston, SABR): $\sigma_t$ is random and tends to move with spot via leverage. This produces **sticky-delta-like** dynamics — the smile shape moves with spot.

So choosing a model is, in part, choosing a stickiness regime. That's why "sticky-strike" and "sticky-delta" are treated as proxies for "local-vol-like" and "stoch-vol-like" model behavior.

---

### Beyond Two Regimes — Sticky-Local-Vol

A finer notion: **sticky-local-vol** says the local-vol surface $\sigma_{\mathrm{loc}}(S, t)$ stays put as spot moves. This is *almost* sticky-strike but accounts for time-decay. It's the regime that pure local vol (Dupire) actually imposes.

In production, traders sometimes specify dynamics by saying: "I'm pricing under sticky-local-vol-plus-overlay" — meaning local vol's dynamics with a hand-tuned correction.

---

### How to Diagnose Your Surface's Stickiness

A simple empirical check on historical SPX data:

1. Compute the **ATM implied vol** $\sigma_{\mathrm{ATM}}(t)$ over time.
2. Regress $\Delta \sigma_{\mathrm{ATM}}$ on $\Delta \ln S$.
3. The slope, divided by the ATM skew $\partial \sigma / \partial \ln K$ at the money, gives the **Skew Stickiness Ratio**.

Empirical SSR for SPX is **regime-dependent** (typically smaller in calm markets, larger in volatile markets) and tends to be larger at shorter maturities. There's no single canonical number across all conditions.

---

### Why This Matters in Practice

- **Hedging.** Wrong stickiness → wrong delta → wrong hedge → P&L bleed even if you mark accurately.
- **Risk reporting.** Vanna and gamma reports look very different under different stickiness assumptions. The desk must agree on which one is being used.
- **Model selection.** Sticky regime preference often dictates whether to use local-vol-like or stoch-vol-like models for hedging.
- **Trader vocabulary.** "I'm long sticky-delta vega" is shorthand for a specific risk position. Knowing the lingo is a junior-level interview tell.

---

### One-Line Memory Hooks

- Sticky-strike: smile fixed at absolute $K$. Sticky-delta: smile fixed at $\Delta$ (or moneyness).
- *Local vol → sticky-strike-like. Stoch vol → sticky-delta-like.*
- *Total delta = BS delta + skew correction. The correction is zero under sticky-strike, nonzero under sticky-delta.*
- *Empirically SPX is about 60–70% sticky-delta; varies by regime and maturity.*
- *Wrong stickiness = wrong hedge. Vanna and total delta both depend on it.*

**Deep dive**: [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike)

**Related**: [Vol smile](#interview-implied-vol), [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna), [Local vol](#interview-local-vol), [Stochastic vol](#interview-stochastic-vol)

---

### 37.14 Sticky-Strike Dynamics (Local-Vol Intuition) {#interview-sticky-strike}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Sticky Dynamics |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike) |

### The Core Question

Sticky-strike says: **the implied vol at a fixed strike $K$ doesn't depend on spot $S$**. As spot moves, the smile stays put — but each strike's moneyness changes, so each option moves *along* the smile curve.

This is the dynamics you get from **pure local volatility** reasoning. Q 37.13 introduces both regimes; this question zooms in on sticky-strike specifically: what it means, how it changes Greeks, and when it's the wrong assumption.

---

### Mathematical Statement

In sticky-strike,

$$
\frac{\partial \sigma_{\mathrm{imp}}(K, T)}{\partial S} = 0,
$$

at every fixed $K$ and $T$. The implied-vol *function of strike* is regime-invariant under spot moves.

**Equivalent picture**: today's implied vol surface $\sigma_{\mathrm{imp}}(K, T)$ is locked in absolute-strike coordinates. If SPX is at 4500 today and the 4500-strike has 18-vol, then a week from now (with SPX at 4600) the 4500-strike still has 18-vol. The 4500-strike is now 2.2% OTM rather than ATM, so the *same option* has different moneyness and different BS sensitivities, but its implied vol number is unchanged.

---

### Why Local Vol Implies Sticky-Strike (Approximately)

A local-vol model has a deterministic vol function $\sigma_{\mathrm{loc}}(S, t)$. Future implied vols are computed by solving the local-vol PDE. The result, **at fixed $K$**, is approximately stable under spot moves over short horizons — because the local-vol surface near $K$ doesn't change just because spot bumped.

This is the technical reason "local vol = sticky-strike" is a common shorthand. It's not exact (local vol has small dynamic effects beyond pure sticky-strike), but it's a good first-order approximation.

---

### Greeks Under Sticky-Strike

Recall the total delta decomposition:

$$
\Delta_{\mathrm{total}} = \Delta_{BS} + \nu \cdot \frac{\partial \sigma_{\mathrm{imp}}}{\partial S}.
$$

Under sticky-strike, the second term vanishes:

$$
\Delta_{\mathrm{total}}^{\mathrm{sticky-strike}} = \Delta_{BS}.
$$

So **sticky-strike's delta IS the BS delta**. No skew correction. This is why the BS Greeks are sometimes called "sticky-strike Greeks" — they assume implied vol is constant in spot.

For a 25-delta SPX put, the BS delta is about $-0.25$. Under sticky-strike, that's the hedge ratio. Under sticky-delta, the total delta is more negative (around $-0.30$ to $-0.35$ for typical SPX skew).

---

### Why Sticky-Strike Is the Wrong Default for Equity

In equity index markets, **sticky-strike systematically under-hedges** call options on a downside move:

- Spot falls → SPX skew effect: vol rises at *every* strike, but it rises more at the lower strikes.
- Under sticky-strike, you said "the vol of this strike doesn't change" — wrong.
- The actual move of vol contributes additional vega P&L.

So if you delta-hedge an SPX call under sticky-strike when the market is closer to sticky-delta, your hedge is biased — you're effectively short vega on the way down and long on the way up.

**Empirical SSR ≈ 1.5–2 for SPX** (see Q 37.16) means equity index markets are *closer to sticky-delta* than sticky-strike, so BS delta over-hedges calls / under-hedges puts.

---

### When Sticky-Strike Is Approximately Right

Some markets and conditions are closer to sticky-strike than sticky-delta:

- **Short-dated rates / swaptions**, where the underlying rate is mean-reverting in absolute terms.
- **Calm markets** with low realized vol — the vol surface tends to stay put as spot drifts.
- **Single-name equity around persistent levels** (not earnings).
- **Index options far from major news** — SSR drifts toward 1 (i.e., halfway).

Sticky-strike is a useful first-order approximation; it just shouldn't be the *blanket* assumption for equity index hedging.

---

### Coordinate System Pitfall

"Sticky strike" can mean different things depending on coordinates:

- **Absolute strike $K$** (the literal sense): vol fixed at each $K$.
- **Strike-as-percent-of-spot $K/S$**: this is actually sticky-moneyness, *not* sticky-strike.
- **Strike-as-percent-of-forward $K/F$**: same — sticky-moneyness.
- **Log-moneyness $k = \ln(K/F)$**: sticky-moneyness in log space.

When traders say "sticky strike," they usually mean the *absolute* version. But pricing-system conventions vary, and confusion here is a common source of errors. Always specify the coordinate.

---

### Production Use of Sticky-Strike

Sticky-strike is sometimes used **deliberately** in production:

- **Vanilla risk reports** often default to sticky-strike (BS Greeks), with sticky-delta Greeks computed as a separate "skew adjustment."
- **End-of-day re-marking** under sticky-strike is the simplest convention if the surface didn't move much.
- **Stress tests** under sticky-strike give a clean lower-bound vega scenario.

But for **active delta-hedging**, the desk must use realistic stickiness — often a regime-blended sticky-delta with regime weights from historical regression.

---

### Why This Matters in Practice

- **BS delta is sticky-strike delta.** Knowing this clarifies what BS Greeks actually represent.
- **Naive hedging assumes sticky-strike implicitly.** If you take BS delta and hedge daily, you're assuming sticky-strike — possibly wrong.
- **Local vol = sticky-strike-like.** Choosing local vol for hedging means accepting these dynamics.
- **Coordinate system matters.** "Sticky strike" without specification is ambiguous; production code must define it.

---

### One-Line Memory Hooks

- Sticky-strike: $\partial \sigma_{\mathrm{imp}} / \partial S = 0$ at fixed strike. Smile stays put.
- *Sticky-strike delta = BS delta. No skew correction.*
- *Local vol implies sticky-strike (approximately) → why local vol is bad for equity hedging.*
- *Equity reality is closer to sticky-delta. Sticky-strike under-prices the skew correction.*
- Always specify the coordinate (absolute $K$, or $K/F$, or $K/S$). Confusion here breaks code.

**Deep dive**: [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike)

**Related**: [Local vol](#interview-local-vol), [Sticky delta](#interview-sticky-delta)

---

### 37.15 Sticky-Delta Dynamics (Stoch-Vol Intuition) {#interview-sticky-delta}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Sticky Dynamics |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike) |

### The Core Question

Sticky-delta says: **the implied vol at a fixed delta (or fixed moneyness) doesn't depend on spot $S$**. As spot moves, the *whole smile shifts horizontally* with it — the vol of "a 25-delta put" stays the same, even though the absolute strike of that 25-delta put has changed.

This is the dynamics that **stochastic-volatility** models (Heston, SABR with leverage) naturally produce. Q 37.13 introduces both regimes; this question zooms in on sticky-delta specifically.

---

### Mathematical Statement

Two equivalent formulations:

**In delta coordinates**:

$$
\frac{\partial \sigma_{\mathrm{imp}}(\Delta, T)}{\partial S} = 0,
$$

at fixed delta $\Delta$ and maturity $T$.

**In log-moneyness coordinates** $k = \ln(K/F)$:

$$
\frac{\partial \sigma_{\mathrm{imp}}(k, T)}{\partial \ln S} = 0,
$$

at fixed log-moneyness $k$ (the two are equivalent to first order).

**Picture**: today's smile $\sigma_{\mathrm{imp}}(K)$ has a certain shape. Tomorrow when spot moves from $S_0$ to $S_1$, the smile is *the same shape*, just **horizontally shifted** so that ATM remains ATM.

---

### Why Stoch-Vol Implies Sticky-Delta (Approximately)

Stochastic-vol models like Heston have a single "moneyness" structure: the smile is a function of how far the strike is from the current forward, not from an absolute level. As the forward moves, the smile shape goes with it — relative to the new forward.

This isn't a theorem (Heston has corrections), but to first approximation, stoch-vol surfaces are **homogeneous in spot**, which is the formal version of sticky-delta.

So "stoch vol = sticky-delta" is a useful shorthand, just like "local vol = sticky-strike."

---

### Greeks Under Sticky-Delta

The total delta becomes:

$$
\Delta_{\mathrm{total}}^{\mathrm{sticky-delta}} = \Delta_{BS} + \nu \cdot \frac{\partial \sigma_{\mathrm{imp}}}{\partial S}.
$$

Now the second term is **not zero**. Compute it:

Sticky-delta says $\sigma_{\mathrm{imp}}(K, S) = f(K/S)$ — a function of relative moneyness. Differentiate:

$$
\frac{\partial \sigma_{\mathrm{imp}}}{\partial S} = -\frac{K}{S^2}  f'(K/S) = -\frac{1}{S}  \frac{\partial \sigma_{\mathrm{imp}}}{\partial \ln K}\bigg|_{S  \text{fixed}}.
$$

For SPX (negative skew), $\partial \sigma / \partial \ln K \lt 0$. Plugging into the formula gives $\partial \sigma_{\mathrm{imp}}/\partial S \gt 0$ at fixed strike: under pure sticky-moneyness — the smile rigid in $K/S$ — the vol of a fixed near-ATM strike rises with spot. That is only the smile-translation component, and at fixed strike its sign is opposite to the empirical leverage effect.

The realised "sticky-delta" regime in equity index combines sticky-moneyness with a leverage shift in the overall vol level: as spot falls, ATMF vol rises, lifting the whole smile. The combined response is what Bergomi's Skew Stickiness Ratio (Q 37.16) measures; SPX sits near $\mathcal{R} _ T \approx 1.5\text{–}2$, with the leverage piece dominating the translation piece at fixed strike. With those dynamics included, $\partial \sigma _ {\mathrm{imp}}/\partial S \lt 0$ for SPX at fixed near-ATM strikes.

Using the empirical sign, the skew correction is **negative for calls** (their delta is reduced relative to BS) and **drives put deltas more negative in magnitude** (more underlying needs to be sold to delta-hedge a long put).

For a 25-delta put on SPX with skew $\partial \sigma / \partial \ln K \approx -0.4$ in the wing, the correction can be 5–10 percentage points of delta.

---

### Why It's the Empirical Default for Equity Index

**Leverage effect**: in equities, when $S$ falls, vol rises. The smile shifts up *and* moves with spot. This is exactly what sticky-delta predicts for the *moneyness-based* part of the move.

**Hedging stability**: traders find that sticky-delta-based hedge ratios produce more stable P&L than pure BS delta. The skew correction is meaningful and consistent.

**SSR ≈ 1.5–2 for SPX** — meaning realized SPX is *more sticky-delta than sticky-strike*, but not 100% sticky-delta. The hybrid behavior is captured by the Skew Stickiness Ratio (Q 37.16).

---

### When Sticky-Delta Is the Wrong Assumption

- **Single-name equity around earnings**. The vol surface has a sharp event-vol component that doesn't move with spot. After the event passes, vol collapses irrespective of spot's path.
- **Crisis regimes**. When the smile is being driven by a flight-to-quality flow rather than spot, sticky-delta fails.
- **Range-bound markets in rates**. Short-dated rates options are often closer to sticky-strike.
- **Markets with absolute-level features** (e.g., commodities near a supply-shock level, FX near a peg).

---

### Coordinate System Variants

"Sticky-delta" has several common variants:

| Variant | Invariant under spot moves |
| --- | --- |
| Sticky-delta (literal) | $\sigma_{\mathrm{imp}}(\Delta)$ |
| Sticky-moneyness | $\sigma_{\mathrm{imp}}(K/F)$ |
| Sticky log-moneyness | $\sigma_{\mathrm{imp}}(k = \ln(K/F))$ |
| Sticky delta (Bergomi) | More precise version with stoch-vol corrections |

These agree to first order but diverge for far OTM strikes. Production systems typically use sticky-log-moneyness or sticky-delta interchangeably.

---

### Sticky-Delta in Practice — Computing Skew-Adjusted Greeks

Many production systems compute Greeks **twice**:

1. **BS Greeks** (sticky-strike implicit) — the raw Black–Scholes computation.
2. **Skew-adjusted Greeks** — additional term $\nu \cdot \partial \sigma_{\mathrm{imp}} / \partial S$ for sticky-delta or hybrid stickiness.

The desk reports both, and the trader uses sticky-delta for hedging while sticky-strike for marking.

---

### Why This Matters in Practice

- **Realistic hedging.** Sticky-delta is the closer-to-empirical-truth assumption for equity index, so it gives better hedge ratios.
- **Stoch-vol-like models produce it automatically.** Choosing Heston/SABR for hedging implicitly accepts sticky-delta dynamics.
- **The "skew correction" to delta is a real number.** It's not a bookkeeping artifact; it's the actual difference between hedging that works and hedging that bleeds.
- **Trader vocabulary.** "Sticky-delta vega" or "moneyness-based vega" appear in risk reports; knowing what they mean is mid-level interview material.

---

### One-Line Memory Hooks

- Sticky-delta: $\partial \sigma_{\mathrm{imp}} / \partial S = 0$ at fixed delta. Smile moves with spot.
- *Stoch vol → sticky-delta-like dynamics (homogeneous in spot, leverage effect).*
- *Sticky-delta delta = BS delta + skew correction. The correction is real money.*
- *Empirically the closer-to-truth assumption for SPX, but not 100% — regime-blended in practice.*
- Same idea expressible in delta, log-moneyness, or $K/F$ — all agree to first order.

**Deep dive**: [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike)

**Related**: [Leverage effect](#interview-leverage-effect), [Sticky strike](#interview-sticky-strike)

---

### 37.16 Skew Stickiness {#interview-skew-stickiness}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Sticky Dynamics |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics) |

### The Core Question

Sticky-strike and sticky-delta are *idealizations*. Real markets sit somewhere in between, and the position depends on regime, maturity, and product. The question is: **how do we quantify *where* on the spectrum a given market sits?**

Bergomi's answer is the **Skew Stickiness Ratio (SSR)**, denoted $\mathcal{R}_T$. It captures how much the ATM-forward (ATMF) vol moves per unit move in spot, *expressed in units of the ATMF skew*.

The SSR is the empirical measurement that tells you which sticky regime is closer to truth — and how much.

---

### Definition — The SSR Formula

Let $\sigma_T$ denote the ATMF implied vol for maturity $T$, and let $s_T = \partial \sigma_{\mathrm{imp}}(k, T) / \partial k \big|_{k=0}$ denote the ATMF skew (slope of the smile in log-moneyness at the money). Then

$$
\mathcal{R}_T = \frac{1}{s_T} \cdot \frac{\partial \sigma_T}{\partial \ln S}.
$$

Reading the formula:

- **Numerator $\partial \sigma_T / \partial \ln S$**: how much ATMF vol changes per unit log-spot move.
- **Denominator $s_T$**: the ATMF skew (a negative number for SPX).
- **Ratio**: dimensionless, says "vol moves are this many skew-units per spot move."

---

### Interpretation — The Two Limits

The SSR has two reference values that pin down the regimes:

| Regime | $\mathcal{R}_T$ value | Behavior |
| --- | --- | --- |
| **Pure sticky-strike** | $\mathcal{R}_T = 1$ | Vol shifts by exactly the skew amount as spot moves |
| **Pure sticky-delta** | $\mathcal{R}_T = 2$ | Vol shifts by twice the skew amount |

(The factor of 2 between the two pure regimes is a Bergomi result; the algebra comes from how skew transforms under change of moneyness coordinates.)

So:

- **$\mathcal{R}_T = 1$**: market is sticky-strike. Vol at fixed strike doesn't move with spot.
- **$\mathcal{R}_T = 2$**: market is sticky-delta. Vol at fixed delta doesn't move; the smile shifts with spot.
- **$\mathcal{R}_T \in (1, 2)$**: hybrid. Most realistic markets land here.
- **$\mathcal{R}_T \gt 2$**: "super-sticky-delta" — vol overshoots the sticky-delta prediction. Common in stress.

---

### Empirical SSR for SPX — Regime and Term-Structure Dependent

There is **no canonical number** for SSR across all conditions. The literature reports values in roughly the $(1.0, 2.5)$ range for SPX, depending on:

- **Sample window** (calm vs volatile regime).
- **Estimator** (high-frequency vs daily; OLS vs Kalman).
- **Maturity** (typically larger for short maturities, smaller for long-dated).
- **Whether returns are positive or negative** (asymmetry: SSR rises in down markets).

Any specific number quoted should be **qualified by regime**, not treated as a property of the surface.

A practitioner who says "the 1M SSR is 1.6 right now" is making a **regime-specific point estimate**, not stating a fact about the model.

---

### Why It Matters on a Desk

**Vanna and the cross-Greek**:

$$
\mathrm{Vanna} = \frac{\partial \Delta}{\partial \sigma} = \frac{\partial^2 V}{\partial S  \partial \sigma}.
$$

Vanna captures how delta responds to vol moves. The *expected* vanna P&L over a small spot move is

$$
\Delta\text{PnL from vanna} = \mathrm{Vanna} \cdot \Delta S \cdot \Delta \sigma_{\mathrm{ATM}},
$$

and $\Delta \sigma_{\mathrm{ATM}} \approx \mathcal{R}_T \cdot s_T \cdot \Delta \ln S$.

So **SSR directly multiplies the vanna P&L** in a delta-hedged book. Mispricing SSR by a factor of 2 directly mis-states this term.

**P&L explain**: the spot-vol cross-term in your daily P&L explain depends on SSR. If your desk reports use sticky-strike but the market is sticky-delta, you'll see a persistent "unexplained" P&L that is actually the SSR correction.

**Forward-skew dynamics**: forward-starting structures (cliquets, ratchets) have payoffs that depend on the *future* skew — which the SSR controls.

---

### How to Estimate SSR — Quick Recipe

1. Take historical SPX (or your underlying) with daily implied vol surface data.
2. Compute $\Delta \sigma_{\mathrm{ATM}, T} = \sigma_{\mathrm{ATM}, T}(\text{today}) - \sigma_{\mathrm{ATM}, T}(\text{yesterday})$.
3. Compute $\Delta \ln S$ similarly.
4. Compute the ATM skew $s_T$ at the start of the day from the smile slope.
5. Regression: $\Delta \sigma_{\mathrm{ATM}, T} = \beta \cdot s_T \cdot \Delta \ln S + \epsilon$. Then $\mathcal{R}_T = \beta$.

Production teams update SSR estimates **rolling**, often weekly or monthly, with regime-detection logic to switch between calm-market and stressed-market estimates.

---

### Term Structure of SSR

A typical pattern for equity index:

| Maturity | Typical SSR (calm regime) |
| --- | --- |
| 1 week | $\sim 2.0$–$2.5$ (close to or above sticky-delta) |
| 1 month | $\sim 1.7$–$2.0$ |
| 3 months | $\sim 1.5$–$1.8$ |
| 1 year | $\sim 1.2$–$1.5$ |
| 2 years | Approaches sticky-strike ($\mathcal{R} \to 1$) |

The decay with maturity is intuitive: long-dated vol is anchored by mean reversion, so it doesn't co-move with spot as aggressively.

---

### Pitfalls

- **Using a single SSR across maturities.** Always use a term structure.
- **Estimating in calm regime, applying in stress.** SSR rises sharply in volatile periods — pre-Lehman SSR estimates were useless during 2008.
- **Forgetting the asymmetry.** SSR can be different on up days vs down days. Some desks use two SSRs.
- **Confusing SSR with leverage correlation $\rho$.** They're related (both control how vol co-moves with spot), but they are **different objects**: $\rho$ is a model-internal correlation, SSR is a market-observable ratio.

---

### Why This Matters in Practice

- **Hedging adjustment.** Delta hedge ratios under sticky-delta become $\Delta_{BS} + \nu \cdot s_T \cdot \mathcal{R}_T / S$, a precise formula.
- **Forward-skew pricing.** Under stoch vol, forward smile shapes follow SSR-implied dynamics. Calibrating SSR is calibrating forward-skew dynamics.
- **Risk reporting.** Vanna P&L attribution requires SSR. Pure BS vanna without SSR adjustment is wrong.
- **Vol-of-vol hedging.** In a vol-of-vol position (long volga), SSR governs the path-dependence of vega.

---

### One-Line Memory Hooks

- *SSR = (vol-move per spot-move) / skew. Dimensionless, regime-dependent.*
- Sticky-strike: $\mathcal{R} = 1$. Sticky-delta: $\mathcal{R} = 2$. Hybrid in between.
- *Term structure: large for short maturities, decays toward 1 long-dated.*
- *Vanna P&L is proportional to SSR. Mispricing SSR directly mis-prices the cross-Greek.*
- *No single canonical SSR — always regime- and maturity-specific.*

**Deep dive**: [Ch 22, §22.5: Sticky-Delta vs Sticky-Strike](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics)

**Related**: [Sticky dynamics](#interview-sticky-dynamics), [Sticky strike](#interview-sticky-strike), [Sticky delta](#interview-sticky-delta), [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna), [Smile P&L attribution](#interview-smile-pnl-attrib)

---

## 37.7 Surface engineering

### 37.17 Leverage Effect (Return/Vol Correlation) {#interview-leverage-effect}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P3 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics) |

### The Core Question

In equity markets, there is a strong, persistent **negative correlation** between price moves and volatility moves: when stocks fall, vol rises. When stocks rally, vol drifts down. The asymmetric vol response is named the **leverage effect** and it is the single most important driver of the equity smile's shape.

This is so consistent across equity indices that it's effectively a stylized fact, on par with autocorrelation in $|r_t|$ or fat tails. It also has a clean mechanism (or two), and a clean modeling implementation (negative $\rho$ in stoch vol).

---

### The Empirical Pattern

Plot $\Delta \sigma_{\mathrm{ATM}, T}$ against $\Delta \ln S$ for any equity index over any reasonable window:

- **Negative slope** in every regime.
- **Steeper slope in bear markets**: a $-2\\%$ day in 2020-March moved VIX more than a $-2\\%$ day in 2017.
- **Asymmetric**: positive 2% days move vol *less* than negative 2% days move it (the curve is convex in $\Delta \ln S$).

This pattern is so robust that it predates BS itself — Black documented it in the 1970s.

---

### Two Stories, Both Probably True

**Story 1 — Mechanical leverage** (Black, 1976).

A firm's equity is a leveraged claim on its assets. Equity value $E = A - D$ where $A$ is asset value and $D$ is debt. When $A$ falls (asset value drops), $D$ stays roughly fixed (debt is contractual), so $E/A$ falls — equity becomes a *more leveraged* claim. Mechanical leverage on the same asset volatility raises equity volatility.

**Math sketch** (book-value version): with $E = A - D$, $\sigma_E = \sigma_A \cdot (A/E)$. As $A$ falls toward $D$ the leverage ratio $A/E$ rises sharply, so a fixed asset vol $\sigma_A$ produces a rising equity vol $\sigma_E$ — without any change in the underlying business.

**Story 2 — Fear / hedging demand** (modern view).

Crashes raise investor anxiety. Demand for downside protection (puts) rises. Put prices rise. Implied vol rises. Realized vol also rises because options-related hedging flows amplify spot moves.

This story works *even with no leverage* — pure hedging-demand asymmetry produces the same observed pattern.

**The data don't cleanly separate them**: both probably contribute. Single-name stocks with leverage close to zero (cash-rich tech firms) still show the leverage effect, suggesting the fear/demand story matters. Stocks with high leverage show stronger effects, suggesting Black's mechanical story also matters.

---

### Model Implementation — the ρ Parameter

In a stochastic-vol model with two correlated Brownians:

$$
d\langle W^S, W^v\rangle_t = \rho  dt,
$$

setting **$\rho \lt 0$** captures the leverage effect. Empirical fits typically give:

| Asset | Calibrated $\rho$ |
| --- | --- |
| SPX | $-0.6$ to $-0.85$ |
| Single-name large cap | $-0.5$ to $-0.8$ |
| FX (USD/G10 majors) | Roughly 0 (no leverage effect) |
| Commodities | Mixed; can be positive or negative |

The model $\rho$ controls **two different things at once**:

1. **Smile shape** at $T = 0$ (skew is approximately linear in $\rho$ for short maturities).
2. **Smile dynamics** under spot moves, via the spot–vol covariance term $\mathrm{Cov}(dS, dv)$.

This is why "the calibrated $\rho$" is not literally the realized correlation of daily returns and daily vol changes — it's a modeling knob that has to fit *both* shape and dynamics.

---

### Key Pitfall — Don't Confuse Model ρ with Realized Correlation

A common interview trap: equating model $\rho$ with the empirical correlation of $\Delta S$ and $\Delta \sigma$.

These are **different objects**:

- **Model $\rho$** is the instantaneous correlation between two Brownian motions. It's a parameter.
- **Realized correlation** between daily price changes and daily ATM vol changes is a sample statistic.

The two are *related* but not identical:

- Model $\rho$ controls the **conditional** dynamics of vol given spot.
- Realized correlation also picks up scheduled events, vol-of-vol shocks, and microstructure.

A well-calibrated Heston usually has $\rho$ that's somewhat *more negative* than the realized correlation, because Heston has to fit the steady-state smile shape too.

---

### Other Markets — Where Leverage Doesn't Apply

- **FX (G10)**: roughly zero leverage effect. Currencies are bidirectional — there's no inherent reason a USD/EUR fall should raise vol any more than a rise. FX smiles are thus close to symmetric (U-shape, see Q 37.2).
- **Commodities**: complicated. Oil supply shocks can raise vol regardless of direction (with calls expensive in some regimes — "reverse skew"). Agricultural commodities have weather-driven vol that's not directional.
- **Rates**: weak negative correlation in some regimes; zero-bound effects dominate at low rates.
- **Single-name equity around earnings**: dominated by *event* vol, not leverage. Leverage matters between events.

---

### Time Variation — Leverage Is Stronger in Stress

The realized leverage effect (and the calibrated $\rho$) becomes **more negative in crisis regimes**:

- **2008-Q4**: $\rho_{\mathrm{SPX}} \approx -0.85$ to $-0.9$.
- **2020-March (COVID)**: similar.
- **Calm 2017**: $\rho_{\mathrm{SPX}} \approx -0.6$.

The same $\rho$ that fit SPX in 2017 doesn't fit it in 2020. This is part of why **regime-aware calibration** is important for risk management.

---

### Why This Matters in Practice

- **It explains the equity skew.** The most important geometric feature of the equity surface comes directly from this empirical fact.
- **It drives most of the cross-Greeks.** Vanna and the skew correction to delta both depend on $\rho$ (or the equivalent sticky-delta parameter).
- **It anchors stochastic-vol model selection.** Heston's $\rho$, SABR's $\rho$, rough Bergomi's correlation — all are calibrated to capture this effect.
- **Trade implications.** The leverage effect is the basis for "long skew" / "short skew" trades and dispersion strategies.

---

### One-Line Memory Hooks

- *Leverage effect: in equities, vol and returns are negatively correlated. Spot down → vol up.*
- *Two stories: mechanical leverage (Black 1976) and fear / hedging demand (modern). Both probably contribute.*
- Model $\rho \lt 0$ in stoch-vol captures it. SPX typically calibrates to $\rho \approx -0.7$.
- Model $\rho$ ≠ realized return-vol correlation, but they're related.
- *FX has roughly zero leverage effect → symmetric smile. Equity has strong negative → skew.*
- Stronger in crises: $\rho$ becomes more negative as vol regimes intensify.

**Deep dive**: [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics)

**Related**: [Stochastic vol](#interview-stochastic-vol), [Smile economics](#interview-smile-economics)

---

### 37.18 Vol-of-Vol (Volga / Convexity in Vol) {#interview-vol-of-vol}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P3 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 21: Stochastic-Vol Parameter Effects](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 22: Surface Dynamics and Sticky Rules](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike) |

### The Core Question

Vol is the *first moment* of randomness — it tells you how much things move. But vol *itself* moves. The randomness of vol — the **vol-of-vol** — is the *second moment* of randomness, and it's a separate, tradable quantity.

You can be **long volatility** (you profit when vol rises) without being **long vol-of-vol** (you profit when vol becomes more unstable). Conversely, vol-of-vol trades aim to profit specifically from vol *moving*, not from its level.

This question is about the second-order vol risk — the convexity in vol, captured by the Greek **volga** — and the family of trades that target it.

---

### Definitions — Vol, Vol-of-Vol, Volga

| Concept | Symbol | Meaning |
| --- | --- | --- |
| **Volatility** | $\sigma$ | Magnitude of randomness in $S$ |
| **Vol-of-vol** | $\sigma_v$ (or $\alpha$ in SABR) | Magnitude of randomness in $\sigma$ |
| **Vega** | $\nu = \partial V / \partial \sigma$ | Linear sensitivity of option price to vol |
| **Volga** | $\partial^2 V / \partial \sigma^2$ | Second-order: convexity in vol |
| **Vanna** | $\partial^2 V / \partial S  \partial \sigma$ | Cross-sensitivity to spot and vol |

**Volga** is to vol what gamma is to spot. If vol moves around, an option's vega is not constant — and the *non-constancy* is volga.

Higher vol-of-vol means **fatter wings** on the smile (more vol regimes mixed in) and **more volga-driven P&L** (vol moves create non-linear pricing changes).

---

### How Vol-of-Vol Shows Up in Models

**Heston**: vol-of-vol is the parameter $\sigma_v$ in $dv_t = \kappa(\theta - v_t) dt + \sigma_v \sqrt{v_t}  dW_t$.

- Larger $\sigma_v$ → fatter wings, larger volga.
- Smaller $\sigma_v$ → narrower smile, more BS-like.

**SABR**: vol-of-vol is $\alpha$ in $d\sigma_t = \alpha  \sigma_t  dW_t$.

- Larger $\alpha$ → more curvature in the smile (smile gets more U-shaped).
- $\alpha = 0$ → BS limit (smile flattens to a single number).

**Empirical SPX calibration**: $\sigma_v \approx 0.5$ to $1.5$ for Heston, $\alpha \approx 0.3$ to $0.6$ for SABR (rates units). These are **not** small — vol-of-vol is a leading-order effect on the surface.

---

### Volga — the Greek

The volga of an option:

$$
\mathrm{Volga} = \frac{\partial^2 V}{\partial \sigma^2} = \frac{\partial \nu}{\partial \sigma}.
$$

Volga is **largest at the money** and **decays toward the wings** for short-dated options — opposite to vega's all-strike sensitivity.

**Sign of volga**:

- **Positive volga**: option price is convex in vol. You profit when vol moves *either direction* (like positive gamma in spot).
- **Negative volga**: option price is concave in vol. Vol moves hurt you.

For most vanilla options, volga is positive — vega is increasing in vol. So owning the option means being long volga (and long vol-of-vol).

---

### Vol-of-Vol Trading — What It Means

**Long vol-of-vol position**: a portfolio that benefits when vol becomes more turbulent.

The cleanest expression: a **straddle on a straddle** (or, more formally, an option on the implied vol itself) — but those are exotic. In practice, traders approximate vol-of-vol exposure through:

1. **Long-dated ATM options + delta-hedge + vega-hedge**. Net position is approximately long volga.
2. **Variance swaps** vs **vol swaps**. The convexity adjustment between them is approximately the integrated vol-of-vol.
3. **Dispersion trades**. Long single-name straddles, short index straddle. The basis is the implied correlation, but the trade is **short index volga, long single-name volga** (because each volga depends on the smile shape).
4. **Strangle vs straddle**. A long strangle (OTM put + OTM call) pays more than long straddle if vol becomes turbulent.

---

### Volga Sensitivity to the Smile

The relationship between the smile and volga:

- **Steeper smile (higher convexity at ATM)** → **higher volga** → market is "implying" more vol-of-vol.
- **Flatter smile** → **lower volga** → market is "implying" less vol-of-vol.

So one way to read the smile shape: the **curvature of the smile near ATM** is approximately a forward-looking measure of vol-of-vol.

In SABR, this is direct: the vol-of-vol parameter $\alpha$ controls precisely this curvature.

---

### Common Pitfalls

- **Confusing vol with vol-of-vol**. They're different knobs:
  - Vol level = $\sigma$ → moves *vega*.
  - Vol-of-vol = $\sigma_v$ or $\alpha$ → moves *volga*.
  - Long vol does *not* automatically mean long vol-of-vol.
- **Forgetting volga is non-zero only because vol is random**. In BS (constant vol), volga is just an algebraic Greek but it has no economic meaning — vol can't actually move.
- **Volga sign at the wings**. For very far OTM, volga can become small or even negative depending on the model. Always validate by direct computation.
- **Mixing volga with the realized smile P&L**. Realized smile P&L decomposes into level + skew + curvature; volga corresponds approximately to the "curvature" piece (Q 37.20).

---

### Where Vol-of-Vol Matters Most

| Product / Trade | Why vol-of-vol matters |
| --- | --- |
| Long-dated ATM options | Volga is large; vol-of-vol P&L is leading order |
| Variance swaps | Convexity adjustment vs vol swaps is integrated vol-of-vol |
| Dispersion trading | Index volga vs basket volga is the residual P&L |
| Cliquet pricing | Forward smile shape depends on vol-of-vol term structure |
| Autocallables | Path-dependent volga exposure |
| VIX options | Direct view on vol-of-vol (VIX itself is vol; VIX options are vol-of-vol) |

VIX options are the cleanest expression: they pay on the level of VIX, which is the implied vol of SPX. So a VIX option is a derivative on a vol — i.e., a vol-of-vol product.

---

### Why This Matters in Practice

- **Risk management**. Books with directional vol exposure must also report volga to capture nonlinear P&L on vol moves.
- **Calibration validation**. If your model has zero vol-of-vol (or far too little) but the market clearly prices wing curvature, your volga is wrong.
- **Trading P&L**. Many vol relative-value trades depend on vol-of-vol. Misvaluing it leaks P&L.
- **Cross-Greek attribution**. P&L explain often has a "vol convexity" line — that's volga, driven by vol-of-vol.

---

### One-Line Memory Hooks

- *Vol-of-vol = the randomness of vol itself. Distinct from vol level.*
- Volga = $\partial^2 V / \partial \sigma^2$. The vol analogue of gamma.
- Heston's $\sigma_v$ and SABR's $\alpha$ are vol-of-vol knobs. Empirical values are large.
- *Smile curvature near ATM is a forward-looking measure of vol-of-vol.*
- *Long vol-of-vol = long convexity in vol. Trades: long-dated ATM, dispersion, VIX options.*

**Deep dive**: [Ch 21: Stochastic-Vol Parameter Effects](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 22: Surface Dynamics and Sticky Rules](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike)

**Related**: [Volga](ch36_interview_black_scholes_greeks.md#interview-volga), [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna)

---

### 37.19 Vol-of-Vol Pointer (CSV #170) — cross-reference

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |

CSV row #170 ("Vol-of-Vol (VolVol)") is the **same family** as #125: it points at the
SABR $\alpha$ and Heston $\sigma_v$ knobs that govern smile dynamics and convexity in
vol. There is no separate entry in this chapter — see
[Vol-of-Vol (entry from #125)](#interview-vol-of-vol) for the full body.

---

### 37.20 Smile P&L Attribution (Level/Skew/Convexity) {#interview-smile-pnl-attrib}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22: Sticky Rules and Scenario P&L](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike) |

### The Core Question

Yesterday's vol surface had a thousand points. Today's vol surface has a thousand points. The book's mark-to-market value changed by some amount $\Delta V$. *Where did that change come from?*

If you're a vol trader, you cannot accept "the smile moved" as an answer. You need to decompose the smile move into **interpretable factors**:

- How much of the P&L was from a parallel **level** shift in vols?
- How much from a **skew** rotation?
- How much from **curvature** changes (wings widening/tightening)?
- How much from **calendar** moves (term structure)?

This is **smile P&L attribution** — and it's the bridge between "the surface model" and "risk you can hedge against."

---

### The Goal — Project the Surface Move onto a Few Factors

Instead of treating the surface as a thousand independent points, project its move onto a small number of basis factors. Then attribute P&L to each factor.

A common decomposition for a single maturity:

| Factor | What it captures | Trade interpretation |
| --- | --- | --- |
| **Level** | Parallel shift of $\sigma_{\mathrm{ATM}}$ | Long vega P&L |
| **Skew** | Rotation of the smile around ATM | Long skew (long puts/short calls) P&L |
| **Curvature** (smile / convexity) | Change in U-curvature | Long volga (long wings) P&L |

For a multi-maturity surface, add term-structure factors: the same level/skew/curvature at each maturity, plus terms for how they evolve in $T$.

---

### A Concrete Decomposition

Suppose today's smile minus yesterday's smile is a function $\Delta \sigma(k, T)$. Decompose it as

$$
\Delta \sigma(k, T) \approx L(T) + S(T) \cdot k + C(T) \cdot k^2 + \text{residual},
$$

where:

- $L(T)$ = level component at maturity $T$ (the constant term).
- $S(T)$ = skew component (the linear-in-$k$ term).
- $C(T)$ = curvature component (the quadratic-in-$k$ term).

Then the option's P&L from the smile move is

$$
\Delta V \approx \nu \cdot L + \nu_S \cdot S + \nu_C \cdot C + \mathrm{residual},
$$

where $\nu_S$ and $\nu_C$ are vega-weighted moments of the option against the linear and quadratic basis. These are the **factor sensitivities**.

---

### Choice of Factor Definition

This is where attribution can go wrong. Several choices for the "skew factor":

| Skew factor definition | Strengths | Weaknesses |
| --- | --- | --- |
| **ATM slope** $\partial \sigma / \partial k \big|_{k=0}$ | Easy to compute | Sensitive to numerical differentiation |
| **25-delta call vs put difference** | Trader-friendly, market-convention | Strike depends on day; not a constant basis |
| **SVI parameter $\rho_S$** | Stable; interpretable | Depends on an SVI fit |
| **Regression slope** of $\sigma$ against $k$ | Stable, fits noise tolerantly | Can blur with curvature |

A common production choice: **fit SVI** to each slice, then track changes in the SVI parameters. The level is $a$, the skew is approximately $b \cdot \rho_S$, and the curvature is approximately $b  \sigma$ (from the SVI parameterization). This gives stable parameter-level attribution.

---

### Connection to Greeks

The factor sensitivities are linear combinations of the standard Greeks:

| Factor | Underlying Greek |
| --- | --- |
| Level (parallel vega) | Sum of all-strike vega |
| Skew (slope) | Vanna, plus rotation-weighted vega |
| Curvature | Volga, plus quadratic-weighted vega |
| Calendar (term-structure shift) | Theta-vega cross |

So smile-factor P&L attribution is consistent with — but more interpretable than — pure Greek P&L attribution. Greeks tell you "the option is sensitive to $\sigma$"; factor attribution tells you "this trade is short skew and long curvature, and today skew rotated up while curvature flattened, so we lost on skew and gained on curvature."

---

### Production Implementation — Day 1

1. **Choose a parameterization** (SVI per slice + SSVI, or factor regression).
2. **Daily**: fit the parameterization to today's surface and yesterday's surface. Compute parameter changes.
3. **Project** the book's vega exposure onto each parameter (sensitivities computed offline).
4. **Compute** P&L per factor as sensitivity × change.
5. **Validate** that the sum reconciles to the total mark-to-market change. The residual should be small.

Risk reports show a **stack** of factor P&L:

```
Daily P&L Explain: $1,250,000

  Spot delta  :  +320,000
  Spot gamma  :  +180,000
  Vol level (parallel)  :  +480,000
  Vol skew (rotation)  :  -210,000
  Vol curvature  :  +95,000
  Term structure  :  +12,000
  Cross-effects  :  -32,000
  Theta  :  -85,000
  Residual / unexplained  :  +90,000
```

The "unexplained" line is the desk's diagnostic: if it's persistently large, the factor model is missing a basis vector.

---

### Pitfalls

- **Skew without specification**. "We made money on skew" is meaningless without saying *which* skew factor (SVI $\rho_S$? 25-delta R-R?). Always specify.
- **Confusing vol-level vega with vol-of-vol P&L**. They're separate. Volga lives in the curvature factor, not the level factor.
- **Ignoring cross-effects**. Spot moves *and* vol moves — the cross term (vanna) is a separate line in good reports.
- **Forgetting term-structure**. A vega-stacked book with calendar exposure can have material P&L from term-structure moves, separate from per-slice level moves.

---

### Why This Matters in Practice

- **It is the desk's daily P&L explain framework**. Every vol desk produces a smile P&L attribution report at end of day.
- **Risk reports project onto factors**. If a trader is "short skew," that means short the skew factor — quantified.
- **Hedging decisions follow factor exposure**. The desk hedges by factor (vega, vanna, volga), not by individual strike.
- **Audit and capital reporting**. Regulators ask for a P&L explain that ties to the model's factor structure. Smile factors are part of that.

---

### One-Line Memory Hooks

- *Smile P&L attribution: project surface moves onto a few interpretable factors (level, skew, curvature, calendar).*
- Always specify the skew factor (SVI $\rho_S$? 25-delta R-R? SSVI parameter?).
- *Factor P&L = sensitivity × change. Factor sensitivities = linear combinations of Greeks.*
- *Persistent unexplained P&L means the factor basis is missing something — fix the model, not the report.*
- *Hedging decisions are made in factor space, not strike-by-strike.*

**Deep dive**: [Ch 22: Sticky Rules and Scenario P&L](ch22_volatility_surface_engineering.md#section-22-5-sticky-delta-vs-sticky-strike)

**Related**: [Vanna](ch36_interview_black_scholes_greeks.md#interview-vanna), [Volga](ch36_interview_black_scholes_greeks.md#interview-volga)

---

### 37.21 Surface Interpolation (Variance, Not Vol) {#interview-surface-interp}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P5 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 22, §22.4: Surface Interpolation](ch22_volatility_surface_engineering.md#section-22-4-cross-sectional-fit-surface-interpolation) |

### The Core Question

You have implied vol quotes at a discrete set of strikes and maturities. To price an option at a *non-listed* strike $K$ or maturity $T$, you need a **continuous surface**.

Naive choice: interpolate $\sigma_{\mathrm{imp}}(K, T)$ directly. **This is wrong**, and it's wrong in a specific way that creates **calendar arbitrage** even when the input quotes are arb-free.

The production rule: **interpolate total variance $w = \sigma^2 \cdot T$, not vol.** Why? Because variance has the right time-aggregation behavior, but vol doesn't.

---

### Why Total Variance, Not Vol

**The fundamental fact**: variance is *additive in time* under independence:

$$
\mathrm{Var}\big[\ln(S_{T_2}/S_{T_1})\big] = \sigma^2 \cdot (T_2 - T_1)
$$

so total variance over $[0, T]$ is the integral of instantaneous variance. Vol is the *square root* of this — and square root has none of the additive properties.

**Consequence for interpolation**: between two maturities $T_1$ and $T_2$, total variance grows linearly with $T$ (under flat instantaneous variance). Vol grows as $\sqrt{T}$. So:

- **Linear interpolation in $w$**: the right time-shape under flat instantaneous variance.
- **Linear interpolation in $\sigma$**: implies *decreasing* total variance over part of the interval if $\sigma$ decreases — calendar arbitrage.

Interpolating in $w$ avoids the calendar arbitrage automatically.

---

### A Concrete Failure Example

Suppose 6M vol is 22% and 1Y vol is 20%. Total variances: $w_{6M} = 0.22^2 \cdot 0.5 = 0.0242$ and $w_{1Y} = 0.20^2 \cdot 1.0 = 0.0400$.

**Linear in vol**: at 9M, vol = (22 + 20)/2 = 21%. Total variance at 9M = $0.21^2 \cdot 0.75 = 0.0331$.
Total variance at 1Y = 0.0400.
**OK**: $0.0331 \lt 0.0400$. No calendar arb at this point — but the slope is wrong.

But: total variance at 6M was 0.0242 and at 9M is 0.0331. Implied "instantaneous variance" between 6M and 9M is $(0.0331 - 0.0242)/0.25 = 0.0356$ — that's *higher* than the implied 6M-1Y instantaneous variance of $(0.0400 - 0.0331)/0.25 = 0.0276$. Inconsistent.

**Linear in $w$**: at 9M, $w = (0.0242 + 0.0400)/2 = 0.0321$. Vol = $\sqrt{0.0321/0.75} \approx 0.207$. Forward variance is $(0.0321 - 0.0242)/0.25 = 0.0316$; from 9M to 1Y it's $(0.0400 - 0.0321)/0.25 = 0.0316$. **Consistent**.

So linear-in-$w$ produces a **flat forward-variance** structure between observed maturities, which is the maximum-entropy / least-arbitrage assumption.

---

### Calendar Arbitrage from Naive Interpolation

The strict no-arb condition (Q 37.3) is

$$
\partial_T w(k, T) \ge 0,
$$

at every fixed log-moneyness $k$.

Linear-in-vol interpolation can violate this even between two arb-free input slices. Example: if the 6M smile and 1Y smile are both arb-free, but the 6M skew is steeper than the 1Y skew at moneyness $k = -0.1$, naive vol interpolation can produce a 9M slice where total variance at $k = -0.1$ is *less* than the 6M total variance — calendar arbitrage.

---

### Strike-Direction Interpolation

For interpolating *across strikes* at a fixed maturity (within a slice), the standard choice is also total variance — but more importantly, you want to use a **parametric** form (SVI, SSVI) rather than splines. Why:

- Splines can violate butterfly no-arb (negative density between knots).
- SVI has built-in linear-in-$|k|$ wing asymptotics.
- SVI parameters are bounded by no-arb conditions.

So in production, the strike interpolation is "fit SVI to the slice," not "spline through the points."

---

### Two-Dimensional Interpolation

For a surface, interpolate in both directions:

1. **Strike direction**: SVI fit per maturity.
2. **Maturity direction**: linear-in-$w$ between fitted slices, or SSVI for global fit.

**Order matters**: fit per-slice SVI first (so each slice is arb-free in strike), then interpolate in time. Reversing this can create butterfly arbitrage at intermediate maturities.

A cleaner alternative: use **SSVI** from the start (Q 37.12). SSVI is parameterized by ATM total variance $\theta(T)$, and you only need to interpolate that 1D curve smoothly — the surface structure is automatic.

---

### Practical Choices

| What you're interpolating | Recommended method |
| --- | --- |
| ATM term structure | Linear in $w_{\mathrm{ATM}}(T)$; piecewise-linear or monotonic spline |
| Single-slice smile | SVI fit (don't interpolate raw vol quotes) |
| Whole surface | SVI per slice + linear-in-$w$ across maturities; or SSVI |
| Wing extrapolation | Lee-bound-respecting (Q 37.22) |

---

### Pitfalls

- **Interpolating in vol directly**. Even short-strike vol interpolation can create butterfly issues.
- **Cubic splines through vol quotes**. Convexity is not preserved; density goes negative.
- **Interpolating before arbitrage check**. Always check both endpoints for arb, then check intermediate after interpolating.
- **Mixing methods**. If your Friday close uses SVI and Monday open uses spline, you'll have day-over-day P&L noise from the interpolation method, not the market.

---

### Why This Matters in Practice

- **Pricing non-listed options**. Every option whose strike/maturity isn't a market quote needs interpolation. This is most options in production.
- **Arbitrage QA**. Bad interpolation creates spurious arb violations that distract from real ones.
- **Local vol stability**. Local vol's $\sigma_{\mathrm{loc}}(K, T)$ requires *differentiating* the surface twice. Interpolation noise is amplified by differentiation.
- **Forward-vol calculations**. Forward variance computed across maturities depends on the maturity interpolation choice. Linear-in-$w$ gives clean forward variance.

---

### One-Line Memory Hooks

- Interpolate in **total variance** $w = \sigma^2 T$, not in vol $\sigma$.
- *Reason: variance is additive in time; vol isn't.*
- *Linear-in-vol can create calendar arbitrage between arb-free endpoints.*
- *Strike direction: parametric (SVI) fit, not spline.*
- Maturity direction: linear-in-$w$ or SSVI for surface-level consistency.

**Deep dive**: [Ch 22, §22.4: Surface Interpolation](ch22_volatility_surface_engineering.md#section-22-4-cross-sectional-fit-surface-interpolation)

**Related**: [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage), [Butterfly arbitrage](#interview-butterfly-arbitrage)

---

### 37.22 Surface Extrapolation (Wings) {#interview-surface-extrap}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P5 (High Priority) |
| Difficulty | Senior |
| Deep dive | [Ch 22, §22.4.2: Wing Extrapolation](ch22_volatility_surface_engineering.md#section-22-4-2-wing-extrapolation-far-otm) |

### The Core Question

Markets quote a finite set of strikes. Beyond those — the *wings* — there is no liquid quote. But you still need a vol number for any strike, including far OTM, because:

- Replication portfolios for variance swaps and log contracts integrate against the wings.
- Stress tests probe what happens to your book under extreme moves.
- Risk reports for tail-VaR depend on far-OTM densities.

So you need to **extrapolate** the surface beyond the last liquid strike. This is where surfaces most often become **unphysical** — wings that imply negative densities, tails too heavy for the moments to exist, or wing slopes inconsistent with no-arbitrage.

Wing extrapolation is a risk-control problem, not a curve-fitting problem.

---

### What a Good Wing Extrapolation Must Do

Three constraints, each non-negotiable:

| Constraint | What it means | Failure mode |
| --- | --- | --- |
| **Smooth at the join** | Match price and first derivative at the last liquid strike | Discontinuous wings → sudden risk gaps |
| **No-arbitrage** | Density non-negative everywhere; calendar consistent | Negative implied probabilities |
| **Lee-bound respecting** | Asymptotic wing slope $\le 2$ in total variance | Implied tails too heavy → moments diverge |

A good wing scheme satisfies all three; a bad one satisfies one or two.

---

### Why You Cannot Just Extend Linearly in Vol

The naive approach: extend the wing linearly in $\sigma_{\mathrm{imp}}(K)$. This usually fails:

- **Negative density**: linear-in-vol implies a specific functional form for $C(K)$ that often violates $C''(K) \ge 0$ at moderate distances from the last liquid strike.
- **Wing slope explodes**: the corresponding total-variance wing slope can exceed 2, violating Lee's bound.
- **Forward smile breaks**: in the extrapolated region, the implied forward-vol structure can become impossible.

The right approach: work in **log-moneyness $k$** and **total variance $w$**, and constrain the wing slope.

---

### The Lee-Bound Constraint

Roger Lee (2004) proved a sharp asymptotic result connecting the wing slope of total variance to the moments of the underlying:

$$
\limsup_{k \to +\infty} \frac{w(k, T)}{|k|} \le 2 \quad \text{(right wing)},
$$

with the analogous bound on the left. The right-wing limit slope $\beta_R$ is related to the largest finite moment $p^{\ast} = \sup\{p \ge 0 : \mathbb{E}^{\mathbb{Q}}[S_T^{1+p}] \lt \infty\}$ of $S_T$ via Lee's moment formula

$$
\beta_R = 2 - 4\Big(\sqrt{p^{\ast}(p^{\ast} + 1)} - p^{\ast}\Big),
$$

decreasing from $\beta_R = 2$ at $p^{\ast} = 0$ (no moments above the first) toward $\beta_R = 0$ as $p^{\ast} \to \infty$ (all moments finite). The derivation and inverse relation are spelled out in Q 37.23; with similar relations for the left wing.

**Practical implication**: if you extrapolate the wing at slope $\gt 2$ in total variance per unit $|k|$, you're claiming the underlying has *no* finite moments — which means option prices on certain payoffs would be infinite. Inconsistent.

So the wing slope is **bounded above by 2**, and a sensible extrapolation respects this.

---

### SVI's Built-in Linear-in-$|k|$ Wings

A reason SVI is popular: the SVI form

$$
w(k) = a + b\big[\rho_S  (k - m) + \sqrt{(k - m)^2 + \sigma^2}\big]
$$

has **exactly linear wings** at $|k| \to \infty$:

- Right-wing slope: $b(1 + \rho_S)$
- Left-wing slope: $b(1 - \rho_S)$

So *fitting* SVI to the liquid strikes already gives an extrapolation that's linear in $|k|$ in total variance — matching Lee asymptotics. Just fit and let the SVI tail go to infinity. As long as $b(1 \pm \rho_S) \le 2$, you're Lee-bound-respecting.

This is one of the main practical reasons SVI is the production default.

---

### When SVI's Built-in Wings Aren't Enough

For very far OTM (5-delta or smaller), even SVI may not give the right tail behavior because:

- The wing slope from fitting only liquid strikes might be too steep or too shallow.
- The Lee bound is *asymptotic* — at moderately far OTM, finite-strike effects matter.
- Density positivity needs to hold *everywhere*, not just asymptotically.

Production fixes:

| Fix | Approach |
| --- | --- |
| **Capped wing slope** | Add an upper bound on the SVI wing slope as a calibration constraint |
| **Hand-tuned wings** | Override the SVI tails with a separate scheme (e.g., constant or capped vol beyond a wing-strike threshold) |
| **Stable SABR / Antonov SABR** | Use exact arbitrage-free SABR formulas in the wings |
| **Density-positivity repair** | Compute implied density on a fine grid; mass-conservatively adjust where it goes negative |

---

### Hand-Tuned Wings — A Common Production Pattern

Many desks use a hybrid: SVI fit on the **liquid** strikes, with **hand-tuned** parameters on the wings. The pattern:

1. Fit SVI to liquid strikes.
2. Beyond the wing-anchor strike (e.g., 5-delta), override with a function that:
  - Matches SVI's value and first derivative at the anchor.
  - Has a flat or slightly increasing slope going further out.
  - Respects Lee bounds.
3. Validate density on a fine grid.

This gives **liquid fit + safe wings** at the cost of an arbitrary wing-anchor choice.

---

### Pitfalls

- **Linear-in-vol extrapolation in $K$**. Almost always violates density positivity or Lee bounds at sufficient distance.
- **Polynomial extrapolation**. Polynomials grow; far OTM, the implied density goes negative.
- **Constant-vol extrapolation**. Mathematically OK (no Lee violation), but discontinuous at the join unless you match derivatives, which usually means a much more complex piecewise scheme.
- **Forgetting density check**. Always integrate the implied density on a fine grid post-extrapolation. Mass should be approximately 1 (or exactly $e^{-rT}$ for forward density).

---

### Why This Matters in Practice

- **Variance swap pricing**. The replication portfolio for a variance swap weights $1/K^2$ across all strikes — sensitive to the far wings.
- **Tail-VaR / stress tests**. Quantitatively probe the wings.
- **Density-based products**. Anything that integrates against the implied density (log contracts, capped variance) depends on extrapolation.
- **Model committee questions**. "What happens beyond the last quoted strike?" is a routine question. The answer should be the wing-extrapolation scheme, not a shrug.

---

### One-Line Memory Hooks

- *Wing extrapolation is risk control, not curve fitting.*
- *Three constraints: smooth at join, density positive, Lee bound respected.*
- Lee bound: total-variance wing slope $\le 2$ (or moments diverge).
- SVI's wings are linear in $|k|$ by construction → automatic Lee-respect if $b(1 \pm \rho_S) \le 2$.
- *In production: SVI fit + hand-tuned wings + density positivity check.*

**Deep dive**: [Ch 22, §22.4.2: Wing Extrapolation](ch22_volatility_surface_engineering.md#section-22-4-2-wing-extrapolation-far-otm)

**Related**: [Lee bounds](#interview-lee-bounds), [SVI](#interview-svi)

---

### 37.23 Lee Bounds / Moment Formula (Wing Sanity Checks) {#interview-lee-bounds}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 22, §22.4.2: Wing Extrapolation](ch22_volatility_surface_engineering.md#section-22-4-2-wing-extrapolation-far-otm) |

### The Core Question

How fast can the implied volatility surface grow at the wings? You can't answer "as fast as you like" — there's a deep mathematical bound, derived from the simple requirement that **$S_T$ is a non-negative random variable with finite expectation**.

Roger Lee (2004) gave the sharp answer: the **moment formula** that links the asymptotic wing slope of total variance to the highest finite moment of $S_T$ under $\mathbb{Q}$. It's the most important theoretical constraint on what wing shapes are admissible — and it's what every production wing extrapolator validates against.

---

### The Setup — Total Variance Wings

Total variance $w(k, T) = \sigma_{\mathrm{imp}}^2(K, T) \cdot T$ as a function of log-moneyness $k = \ln(K/F)$. Define the wing slope coefficients

$$
\beta_R = \limsup_{k \to +\infty} \frac{w(k, T)}{|k|},
$$

$$
\beta_L = \limsup_{k \to -\infty} \frac{w(k, T)}{|k|}.
$$

These measure how steeply total variance grows in the right and left wings respectively.

---

### The Bound — Moment Formula

Lee's result connects the right-wing slope $\beta_R$ to the highest finite *positive* moment of $S_T$:

$$
\beta_R = 2 - 4\Big(\sqrt{p^{\ast} + (p^{\ast})^2} - p^{\ast}\Big),
$$

where $p^{\ast} = \sup\{p \ge 0 : \mathbb{E}^{\mathbb{Q}}[S_T^{1+p}] \lt \infty\}$ (the largest moment that's finite, beyond the first).

Similarly for the left wing, with $q^{\ast}$ the largest finite negative moment.

Equivalently, the inverse direction: given $\beta_R$, you can deduce $p^{\ast}$. As a special case, $\beta_R \le 2$ always (corresponding to $p^{\ast} \ge 0$), and the upper bound is reached when no moments above the first exist.

**Key takeaway**: $\beta_R \le 2$ is a hard ceiling. Wing slopes cannot exceed 2 in total variance per unit log-moneyness — that would imply $S_T$ has *no* finite moments above the first.

---

### Intuition — Why the Bound Has This Form

The connection between wing slopes and moments comes from the option-price representation of moments:

$$
\mathbb{E}^{\mathbb{Q}}[S_T^{1+p}] = \int_0^\infty K^{1+p}  \phi^{\mathbb{Q}}(K, T)  dK,
$$

where $\phi^{\mathbb{Q}}$ is the risk-neutral density. By Breeden–Litzenberger, $\phi^{\mathbb{Q}} \propto \partial^2 C / \partial K^2$. So the moment is convergent if and only if call prices decay fast enough at large $K$ — which is controlled by the implied vol behavior at large $K$.

Lee's formula makes this connection sharp. Steeper wings → fatter tails → fewer finite moments. Shallower wings → thinner tails → more finite moments.

---

### Practical Use — a QA Gate, Not a Fit Target

Lee's bound is a **necessary** condition for a sensible extrapolation, not a *sufficient* one. The right way to use it:

| Use case | How to apply Lee |
| --- | --- |
| **Validate extrapolation** | Compute SVI's wing slope $b(1 \pm \rho_S)$; check $\le 2$ |
| **Cap calibration** | Add the $\beta \le 2$ inequalities as constraints |
| **Diagnose bad fits** | If a slice has wing slope $\gt 2$, the fit is implying impossible tails |
| **Cross-check with replication** | Variance swap replication weights $1/K^2$; if $\beta \to 2$, the integral diverges → infinite var swap price |

What Lee's bound is **not**:

- Not a tight constraint at moderate strikes — it's an *asymptotic* statement.
- Not a recipe for fitting — it says what's impossible, not what's most accurate.
- Not a substitute for density positivity — wings can satisfy Lee but still produce negative densities at moderate strikes.

---

### Why It Matters for Production

- **Variance swaps**: the replication portfolio is sensitive to the wings. If $\beta \ge 2$, the var swap's "fair strike" is infinite — the model is inconsistent.
- **Capped variance products**: explicitly capped, but the cap level depends on wing behavior near the cap.
- **Stress / tail-VaR**: scenarios with extreme moves probe the wing region. Lee-violating wings give bogus stress numbers.
- **Calibration sanity**: a calibration that fits liquid strikes well but produces $\beta \gt 2$ is a red flag.

---

### Connection to Other Wing-Tail Concepts

| Concept | What it controls |
| --- | --- |
| **Lee bound** | Asymptotic wing slope; finite moments of $S_T$ |
| **Cumulant generating function $\kappa(p)$** | Equivalent characterization in moment-space |
| **Mass under density** | Necessary global condition; Lee is a wing-specific condition |

A surface that satisfies Lee + density-positive + arb-free is well-posed for all standard payoffs.

---

### Why This Matters in Practice

- **An objective sanity check**. Numerical wing slope vs 2 is a binary pass/fail.
- **It governs replication-based pricing**. Variance swaps and log contracts depend on wing tails.
- **It signals calibration problems before they manifest as P&L errors**.
- **Senior-level interview tell**: knowing the moment formula and its consequences distinguishes vol-surface specialists.

---

### One-Line Memory Hooks

- Lee's moment formula: total-variance wing slope $\le 2$, equivalently $S_T$ has at least the first moment finite.
- *Steeper wings = fatter tails = fewer finite moments.*
- *Use Lee as a QA gate on extrapolation, not a fit target on liquid strikes.*
- SVI's $b(1 \pm \rho_S) \le 2$ is the SVI-specific Lee bound.
- Wing slope $\to 2$ = variance swap fair strike $\to \infty$. Don't go there.

**Deep dive**: [Ch 22, §22.4.2: Wing Extrapolation](ch22_volatility_surface_engineering.md#section-22-4-2-wing-extrapolation-far-otm)

**Related**: [SVI](#interview-svi), [Butterfly arbitrage](#interview-butterfly-arbitrage)

---

### 37.24 Forward Volatility {#interview-forward-vol}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering (Senior depth) |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics) |

### The Core Question

Today's vol surface gives implied vols for options starting today and expiring at $T$. But many products start in the future: cliquets, forward-start options, ratchet-style structures. They depend on the **vol of the interval $[T_1, T_2]$** — the **forward volatility**.

The first question is whether forward vol is even *implied* by today's surface (it is, by no-arbitrage). The deeper question is what the **forward smile** looks like — and the answer depends on the model's dynamics, not just today's quotes.

This is the single most important practical reason "fit today's surface" doesn't automatically give "right model for tomorrow's products."

---

### Forward Vol from the Term Structure — the Easy Part

Total variance is additive in time. So the variance over $[T_1, T_2]$ at the same moneyness $k$ is

$$
\widehat{w}(k; T_1, T_2) = w(k, T_2) - w(k, T_1),
$$

and the **forward volatility** for that interval is

$$
\widehat{\sigma}^2_{T_1, T_2} = \frac{w(k, T_2) - w(k, T_1)}{T_2 - T_1}.
$$

For ATM forward vol (ATMF, $k = 0$):

$$
\widehat{\sigma}_{T_1, T_2}^2 \cdot (T_2 - T_1) = \sigma^2_{\mathrm{ATM}, T_2} \cdot T_2 - \sigma^2_{\mathrm{ATM}, T_1} \cdot T_1.
$$

If this comes out **negative**, you have calendar arbitrage in your surface — total variance went *down* between $T_1$ and $T_2$. Production surfaces always satisfy $\widehat{\sigma}^2 \ge 0$.

So computing forward vol *level* is straightforward arithmetic. The hard part is the *shape*.

---

### The Forward Smile — Where Model Matters

A forward-start call struck at $S_{T_1}$ with payoff at $T_2$ has price that depends on the implied vol of an option starting at $T_1$ with $T_2 - T_1$ to expiry. Mathematically, this is the **forward smile** at $T_1$ with maturity $T_2 - T_1$.

What does that forward smile look like? **Different models give different answers**:

| Model | Forward smile at $T_1$ |
| --- | --- |
| **Local vol (Dupire)** | Tends to **flatten** in time. For $T_1$ on the order of a few months, the smile loses most of its skew. |
| **Stochastic vol (Heston, SABR)** | **Persistent**: the forward smile retains the same qualitative shape as today's spot smile. |
| **Rough vol (rough Bergomi)** | Even more persistent — the forward skew matches the empirical "1/sqrt(T)" decay |
| **LSV** | Hybrid; depends on local-vol vs stoch-vol blend |

The qualitative claim — **"local vol flattens; stoch vol preserves"** — is robust. The quantitative details depend on calibration regime and model specifics, but the ranking is consistent.

---

### Why This Matters — Cliquets and Forward-Starts

Cliquet pricing depends critically on forward-skew dynamics:

- A **cliquet** is a series of forward-start options. Each leg's payoff depends on the *forward* smile at its start date, *not* on today's spot smile.
- Local vol's flattening forward smile **under-prices** cliquets by 20–40% versus market.
- Stoch vol's persistent forward smile **prices** cliquets close to market (with appropriate calibration).

This is the textbook example of "model fit ≠ model accuracy." Local vol fits today's vanilla surface perfectly, but its forward smile is wrong, and so its cliquet prices are wrong.

---

### Forward Skew vs Spot Skew

A more concrete diagnostic. Define:

- **Spot skew** at $T$: $\partial \sigma_{\mathrm{imp}} / \partial k$ at $k = 0$, $T$.
- **Forward skew** at $T_1$ for maturity $T_2 - T_1$: same derivative, but in the forward smile.

Local vol predicts forward skew $\to 0$ as $T_1 \to T_2$. Stoch vol and rough vol predict forward skew $\sim$ today's spot skew at maturity $T_2 - T_1$. The empirical realized forward skew is much closer to the latter.

---

### Forward-Vol Products

Products whose pricing depends on forward vol (and forward smile):

| Product | Forward-vol dependence |
| --- | --- |
| **Forward-start option** | Forward vol level + forward smile shape |
| **Cliquet** | Sequence of forward-start options |
| **Ratchet** | Path-dependent forward smile |
| **Knock-out forward-start** | Forward smile + barrier |
| **Variance swap (forward)** | Forward variance level only (no smile-shape dependence) |
| **Calendar spread** | Difference of two spot vols |
| **Time spread on volga** | Forward volga structure |

Variance swaps are special — they depend only on the *level* of forward variance, not the smile shape. This is one reason var swaps are model-independent (replicable from vanillas).

---

### Pitfalls

- **Assuming forward smile = today's smile at maturity $T_2 - T_1$**. False under local vol. Roughly true under stoch vol with appropriate $T$-scaling.
- **Forgetting the dynamics-vs-fit dimension**. A model can match today's $\widehat{\sigma}^2_{T_1, T_2}$ and still be wrong about forward smiles.
- **Quoting forward vol at one moneyness when the smile is the issue**. Forward-skew-sensitive products care about the *whole* forward smile.
- **Neglecting the SSR**. Forward-skew dynamics interact with SSR (Q 37.16) — both control the spot/vol covariance term.

---

### Why This Matters in Practice

- **Forward-vol products are the gating test for model selection**. If a model misprices a forward-start option by a meaningful amount, it can't be the model for cliquets or autocallables.
- **Calendar-spread P&L**. Buying long-dated vol and selling short-dated vol is a forward-vol position. Mark-to-market depends on forward vol consistency.
- **Term-structure trading**. Vol curve trades (e.g., 1Y-3M vol) are forward-vol trades.
- **Calibration validation**. Standard sanity check: forward vol implied by the calibrated model should match today's forward-vol curve from the surface.

---

### One-Line Memory Hooks

- Forward vol = vol over interval $[T_1, T_2]$. From total variance: $\widehat{\sigma}^2_{T_1, T_2} = (w_2 - w_1) / (T_2 - T_1)$.
- *Forward vol *level* is arithmetic. Forward smile *shape* is model-dependent.*
- *Local vol flattens the forward smile (bad for cliquets). Stoch vol preserves it (good).*
- *Forward-start options and cliquets pay on the forward smile, not today's spot smile.*
- *Var swaps depend only on forward variance level — model-independent.*

**Deep dive**: [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md), [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics)

**Related**: [Forward Start (ch41)](ch41_interview_american_exotics.md#interview-forward-start), [Calendar arbitrage](ch40_interview_calibration_production.md#interview-calendar-arbitrage), [Local vs stochastic vol](#interview-local-vs-stoch-vol), [Vol-of-vol](#interview-vol-of-vol)

---

### 37.25 Rough Volatility {#interview-rough-vol}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering (Senior depth) |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 29: Cross-Asset Survey](ch29_cross_asset_survey.md), [Ch 30: Stochastic Calculus & Probability Foundations (a)](ch30_stochastic_calculus_probability_foundations_a.md) |

### The Core Question

Classical stochastic-vol models (Heston, SABR) drive volatility by *standard* Brownian motion. Empirically, this produces a **short-dated ATM skew** that is too flat compared to what equity markets show. The pattern in markets is

$$
\frac{\partial \sigma_{\mathrm{ATM}}}{\partial \log K}\bigg|_T \sim T^{-1/2 + H}
$$

with $H$ roughly 0.05 to 0.15 (a steep $T^{-0.4}$-ish decay), whereas a Heston model produces a much flatter $T^{-1/2}$-ish decay at very short maturities and a *constant* asymptotic skew at moderate maturities.

Gatheral, Jaisson, and Rosenbaum (2018) proposed a fix: drive volatility by **fractional Brownian motion** instead of standard BM. The Hurst parameter $H \in (0, 1)$ controls the path roughness; choosing $H \lt 1/2$ gives "rough" paths and matches the empirical short-dated skew.

This is the **rough volatility** literature. It's a senior-level topic, niche in production but increasingly important for short-dated equity options.

---

### Fractional Brownian Motion in 30 Seconds

A fractional Brownian motion (fBm) $B^H_t$ is a Gaussian process with

$$
\mathrm{Cov}(B^H_t, B^H_s) = \tfrac{1}{2}\big(t^{2H} + s^{2H} - |t - s|^{2H}\big),
$$

parameterized by $H \in (0, 1)$:

| Hurst $H$ | Path behavior | Increments |
| --- | --- | --- |
| $H = 1/2$ | Standard Brownian motion | Independent |
| $H \gt 1/2$ | Smoother than BM (positive autocorrelation) | Persistent |
| $H \lt 1/2$ | Rougher than BM (negative autocorrelation) | Anti-persistent |

For variance, $H \approx 0.1$ (very rough) gives the empirically right behavior.

---

### Why "Rough" Fixes the Short-Dated Skew

Heuristically: rough variance has *anti-persistent* increments — a vol move up tomorrow is more likely to be reversed the next day. This produces a more chaotic, shorter-memory variance path, which:

- Gives **more local mixing** of vol levels at short horizons → fatter conditional return distribution over short windows → **steeper short-dated skew**.
- Gives **less long-term mixing** → preserves smile shape over long horizons better than classical models.

The resulting term structure of skew is

$$
\frac{\partial \sigma_{\mathrm{ATM}}}{\partial \log K}\bigg|_T \sim T^{-1/2 + H},
$$

which with $H \approx 0.1$ gives a power-law decay of $T^{-0.4}$ — exactly what equity markets show.

By contrast, Heston gives $T^{-1/2}$ at very short maturities (asymptotic) and a flat (independent of $T$) skew at moderate-to-long maturities — neither matches.

---

### Common Rough-Vol Models

| Model | Spec |
| --- | --- |
| **Rough Bergomi (rBergomi)** | Variance = exponential of $\eta  B^H_t - \tfrac{1}{2}\eta^2 t^{2H}$. Two parameters: $\eta$, $H$. |
| **Rough Heston** | Heston's CIR variance with fBm driving. Affine Volterra structure. |
| **Volterra Heston / quadratic rough Heston** | Generalizations with explicit characteristic function machinery |
| **Multi-factor rough vol** | Adds a stochastic spot–vol correlation factor for SSR realism |

rBergomi is the most popular for parsimony (just two parameters beyond initial variance term structure).

---

### Why It's Numerically Hard

Fractional Brownian motion has **non-independent increments** — and crucially, the variance process driven by fBm is **non-Markovian at every horizon**. This breaks every standard tool:

| Tool | Why it breaks |
| --- | --- |
| **PDE methods** | Need Markovian state; fBm has infinite-dimensional state |
| **Standard Monte Carlo (Euler)** | Independent increments don't apply |
| **CF + FFT** | Only works for affine-Markovian; rough Bergomi isn't affine |
| **Naive transition densities** | Don't exist in closed form |

The fix: simulate the *whole path* of $B^H_t$ via Cholesky decomposition or hybrid schemes (Bayer–Friz–Gatheral 2016). It's $O(n^2)$ in path length (vs $O(n)$ for standard MC) — or $O(n \log n)$ with FFT-accelerated schemes.

For rough Heston, there's an alternative: an affine Volterra structure that allows a "characteristic function via fractional ODE" approach (El Euch–Rosenbaum). It's faster but specific to the rough-Heston form.

---

### Empirical Evidence — How Rough Is Real Vol?

Gatheral–Jaisson–Rosenbaum (2018) showed that on SPX realized variance, the scaling exponent of the variation of $\log V$ is roughly $H \approx 0.1$. Subsequent papers found:

- $H$ varies modestly across markets (US equity, EUR equity, FX, commodities).
- $H$ varies somewhat across sample windows.
- Estimators (scaling of moments, MLE, Whittle) give values in roughly $0.05$–$0.15$.

The headline value $H \approx 0.1$ is a **representative midpoint**, not a measured constant. Any specific number in an interview should be qualified.

But the *qualitative* claim — vol is much rougher than Brownian motion, $H \ll 1/2$ — is robust across estimators and markets.

---

### Where Rough Vol Wins / Loses

| Use case | Rough-vol verdict |
| --- | --- |
| Short-dated equity skew | **Wins** by a wide margin. Heston cannot fit; rBergomi can. |
| Long-dated equity smile | Roughly equivalent to stoch-vol models |
| FX | Marginal benefit over SABR; FX skew is less pronounced |
| Rates | Mixed; SABR is well-entrenched |
| Production exotic pricing | Slow; some banks use it for short-dated structures, hybrid otherwise |
| Calibration speed | Slower than Heston due to MC requirement |

For SPX short-dated, rough vol has become a serious production candidate at the largest banks. For longer-dated or for less skew-sensitive markets, the cost-benefit is less clear.

---

### Common Pitfalls

- **"Rough = non-Markovian only at long horizons."** False: rough vol is non-Markovian at *every* horizon. Naive Markovian schemes don't work.
- **Confusing $H \lt 1/2$ with $H \gt 1/2$**. $H \lt 1/2$ is rough (anti-persistent). $H \gt 1/2$ would be smooth (persistent) — used in some contexts but not for vol.
- **Treating $H$ as a sharp number**. Always qualify; sample-dependent.
- **Assuming rough vol fixes everything**. It fixes short-dated skew. It doesn't automatically fix long-dated dynamics, vol-of-vol structure, or correlation smile.

---

### Why This Matters in Practice

- **Short-dated skew calibration**. Heston can't fit it; rBergomi can with two parameters. Equity desks dealing in short-dated structures benefit most.
- **Realized variance modeling**. Rough vol matches the long-memory and roughness of historical realized vol time series — useful for variance-swap risk management.
- **Senior-level interview signal**. Knowing rough vol exists, what $H$ is, and why short-dated skew is the motivation marks a candidate as current with the literature.
- **Theoretical credibility**. A model committee with a sophisticated audience will expect the candidate to articulate the limitation of Heston that rough vol addresses.

---

### One-Line Memory Hooks

- Rough vol = drive variance by fractional Brownian motion with $H \approx 0.1$ (rougher than BM).
- Fixes the empirical $T^{-1/2 + H}$ short-dated skew that Heston can't match.
- *Non-Markovian at every horizon → no PDE, no naive Markovian MC. Use Cholesky / hybrid schemes or affine Volterra (rough Heston).*
- Two-parameter rBergomi is the most common form. $H$ is the roughness, $\eta$ is the vol-of-vol scale.
- $H \approx 0.1$ is a representative midpoint, not a measured constant.

**Deep dive**: [Ch 21, §21.4: Volatility Surface Dynamics](ch21_stochastic_volatility_models.md#section-21-4-volatility-surface-dynamics), [Ch 29: Cross-Asset Survey](ch29_cross_asset_survey.md), [Ch 30: Stochastic Calculus & Probability Foundations (a)](ch30_stochastic_calculus_probability_foundations_a.md)

**Related**: [Heston](#interview-heston), [Vol-of-vol](#interview-vol-of-vol), [Smile economics](#interview-smile-economics), [Leverage effect](#interview-leverage-effect)

---

### 37.26 Correlation Smile {#interview-correlation-smile}

| Field | Value |
| --- | --- |
| Family | Vol Surface — Surface Engineering (Senior depth) |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 29: Cross-Asset Survey — Index vs Single-Name Vol](ch29_cross_asset_survey.md), [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md) |

### The Core Question

Index volatility $\sigma_{\mathrm{index}}$ depends not only on the volatilities of the index components but also on how those components move *together* — their **correlation**. So index vol carries embedded information about implied correlation between names.

By comparing index implied vol to the weighted-average single-name implied vol, you can back out an **implied correlation**. And just like vol, this implied correlation has a **smile** — it depends on strike. That's the correlation smile.

This question is about decomposing index vol into single-name vol and implied correlation, and what the strike-dependence of that correlation tells you.

---

### Implied Correlation — the Decomposition

For an index of $N$ names with weights $w_i$ and single-name vols $\sigma_i$:

$$
\sigma^2_{\mathrm{index}} = \sum_{i=1}^{N} w_i^2  \sigma_i^2 + \sum_{i \ne j} w_i w_j  \sigma_i  \sigma_j  \rho_{ij}.
$$

Approximate with a single average correlation $\rho$:

$$
\sigma^2_{\mathrm{index}} \approx \sum_i w_i^2  \sigma_i^2 + \rho \cdot \sum_{i \ne j} w_i w_j  \sigma_i  \sigma_j.
$$

Solve for $\rho$:

$$
\rho_{\mathrm{imp}} \approx \frac{\sigma^2_{\mathrm{index}} - \sum_i w_i^2 \sigma_i^2}{\sum_{i \ne j} w_i w_j \sigma_i \sigma_j}.
$$

In the large-$N$ limit (with weights $w_i = O(1/N)$ and bounded $\sigma_i$) the diagonal $\sum w_i^2 \sigma_i^2 = O(1/N)$ vanishes and the cross-term collapses to $(\sum w_i \sigma_i)^2$, giving

$$
\rho_{\mathrm{imp}} \approx \frac{\sigma^2_{\mathrm{index}}}{\big(\sum_i w_i \sigma_i\big)^2}.
$$

For an equally-weighted index this is $\sigma^2_{\mathrm{index}} / \bar{\sigma}^2$ where $\bar{\sigma} = \tfrac{1}{N}\sum \sigma_i$ is the *average* single-name vol — note it is the **square of the mean vol**, not the mean of the squared vols (the two differ by a Jensen factor that vanishes only when single-name vols are identical). So **implied correlation is approximately the ratio of index variance to the squared weighted-average single-name vol**.

---

### The Correlation Smile

Now compute $\rho_{\mathrm{imp}}$ at *each strike*: use the index implied vol at strike $K$ and the average single-name implied vol at the same moneyness. The result is **strike-dependent**:

| Strike region | Implied correlation | Why |
| --- | --- | --- |
| Low strikes (OTM puts) | High, often $\to 1$ | Crisis correlation: everything sells off together |
| ATM | Moderate (typically 0.4–0.7 for SPX) | Average correlation regime |
| High strikes (OTM calls) | Lower | Idiosyncratic upside; less synchronized |

This is the **correlation smile**. It encodes the fact that *correlations rise in stress* — a stylized fact of equity markets, sometimes called "diversification fails when you need it."

---

### A Key Consequence — Index Skew Exceeds Single-Name Skew

Because correlation is *higher* in the left wing (downside), the index variance is amplified there relative to a constant-correlation prediction. This makes:

$$
\text{index skew} \gt \text{average single-name skew}.
$$

The extra index skew (beyond what the single-name skew would predict at constant correlation) is the **skew of the implied-correlation surface itself**.

This is a robust empirical pattern: SPX skew is steeper than the average constituent's skew. Trading the difference is the foundation of **dispersion trading**.

---

### Why Implied Correlation Is Lifted Above Realized

Implied correlation tends to be **higher than realized correlation** — typically by 5–15 correlation points in calm regimes, more in stress. Why?

**Structured-product flow.** Dealers sell autocallables, worst-of, and other multi-asset structured products to retail and institutional buyers. These products typically have **short correlation** payoffs (they pay more when correlations are low). When dealers sell them, they end up **short correlation** in their books. To hedge, they must buy correlation in liquid form (index vega vs single-name vega). This persistent buying lifts implied correlation above the fair (realized) level.

It's a flow-driven anomaly. The size of the gap depends on the size of the structured-product flow.

---

### Implied Correlation vs Correlation Swap Strike

There are *two* common measures of implied correlation:

| Measure | What it pays | What it implies |
| --- | --- | --- |
| **Vega-weighted dispersion trade** | Index variance vs basket of single-name variances, vega-weighted | Average correlation as priced by vol mismatch |
| **Correlation swap** | Realized correlation directly (linear payoff) | Linear average realized correlation |

These two are **not** the same number. The dispersion-implied correlation is typically a few points *higher* than the correlation-swap strike — the gap reflects the vol-of-vol exposure of the dispersion trade (which is short vol-of-vol, while a correlation swap is not).

**Typical magnitudes** (regime-dependent):

- Correlation swap (SPX 1Y): ~50–60% in calm, ~70–80% in crisis.
- Dispersion-implied correlation: typically a few points higher.
- Realized SPX correlation: typically a few points lower than implied.

The exact gaps depend on index composition, vol regime, and structured-product flow at any given moment.

---

### Trading the Correlation Smile

| Trade | Position | Bet |
| --- | --- | --- |
| **Long dispersion** | Long single-name straddles, short index straddle | Implied correlation falls toward realized (or below) |
| **Short dispersion** | Reverse | Implied correlation stays high or rises |
| **Correlation swap** | Direct exposure to realized correlation | Linear correlation move |
| **Index-vs-basket skew** | Long index put, short basket put | Correlation smile flattens |

Dispersion is the dominant correlation trade in equity markets. Its P&L is driven by the spread between *implied* and *realized* correlation — earned over the trade's life as theta if the spread persists.

---

### Pitfalls

- **Treating implied correlation as a clean physical quantity**. It's an *implied* parameter that mixes correlation, vol structure, and flow effects.
- **Confusing dispersion-implied with correlation-swap level**. Different exposures, different numbers.
- **Forgetting structured-product flow.** It's the dominant driver of the implied/realized gap.
- **Assuming correlation is a single number**. The smile means correlation is strike-dependent — and your trade has a specific strike-region exposure.

---

### Why This Matters in Practice

- **Dispersion P&L**. The dominant correlation trade. P&L = implied minus realized correlation, integrated over the trade's life.
- **Structured-product hedging**. Worst-of, best-of, and autocallable books require correlation hedging. Mispricing the correlation smile leaks P&L.
- **Index option pricing under stress**. Crisis correlations rise — so far-OTM index put pricing must reflect the correlation smile, not just the average correlation.
- **Cross-asset interview tell.** Knowing the correlation-smile/index-skew connection is a senior signal; "implied correlation lifts index skew above the average single-name skew" is a phrase to know.

---

### One-Line Memory Hooks

- Implied correlation $\approx$ index variance / average single-name variance.
- Correlation smile: implied correlation is strike-dependent. Higher in the left wing (crisis correlation $\to 1$).
- *Extra index skew vs single-name skew = the skew of the correlation surface itself.*
- Implied correlation $\gt$ realized correlation, driven by structured-product flow leaving dealers short correlation.
- *Dispersion-implied correlation and correlation-swap strike differ by a few points (vol-of-vol exposure). Don't equate them.*

**Deep dive**: [Ch 29: Cross-Asset Survey — Index vs Single-Name Vol](ch29_cross_asset_survey.md), [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md)

**Related**: [Correlation trading and dispersion (ch43)](ch43_interview_rates_cross_asset_desk.md#interview-correlation-trading), [Variance swaps (ch43)](ch43_interview_rates_cross_asset_desk.md#interview-variance-swap), [Smile economics](#interview-smile-economics)

---

## 37.8 References

- Bergomi, *Stochastic Volatility Modeling* — §3.1 forward smile and forward volatility; §2.5.2 Skew Stickiness Ratio; long-maturity discussion in §6.7.
- Derman & Miller, *The Volatility Smile* — sticky-strike, sticky-moneyness, and sticky-local-vol regimes; "Stickiness in the Real World".
- Bennett, *Trading Volatility* — implied correlation, dispersion trading, "correlation lifts index skew above single-stock skew", forward-starting variance swaps.
- Gatheral, *The Volatility Surface: A Practitioner's Guide* — local volatility, SVI, forward smile under local-vol vs stochastic-vol dynamics; cliquet sensitivity to forward skew.
- Hull, *Options, Futures, and Other Derivatives* — fractional Brownian motion construction (Cholesky), introduction to rough-volatility models.
- Lawler, *Stochastic Calculus: An Introduction* — fractional Brownian motion definition (Hurst $H$, covariance $\frac{1}{2}[t^{2H}+s^{2H}-|t-s|^{2H}]$).
- Tankov & Cont, *Financial Modelling with Jump Processes* — long-range dependence in fBm increments.

---

**End of Chapter 37**.

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 36](ch36_interview_black_scholes_greeks.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 38 →](ch38_interview_numerical_mc.md)
