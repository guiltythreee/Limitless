# Chapter 27 Solutions - Part B: Heston Validation & Production Monitoring

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part C →](ch27_solutions_c.md) | [Part D →](ch27_solutions_d.md)**

> **Scope note**: Numerical values, SPX quotes, parameter histories, and dollar impacts in these solutions are **illustrative**. Where regulatory frameworks are referenced (SR 11-7, BCBS 239), the citation is for context — exact deliverables are jurisdiction- and institution-specific. The Python code is runnable but uses synthetic data so the reader can re-execute without market feeds.

---

## Quick Navigation

Jump to exercise:

- [Exercise 4: Validate Heston Pricing Across Strikes & Maturities (see 27.2.3)](#exercise-4)
- [Exercise 5: Parameter Stability Monitoring with Tiered Alerts (see 27.3.1)](#exercise-5)
- [Exercise 6: Residual Heatmaps to Identify Systematic Bias (see 27.3.3)](#exercise-6)
- [Exercise 7: PSI Drift Detection for Model Outputs (see 27.3.4)](#exercise-7)

---

<a id="exercise-4"></a>

## Exercise 4: Validate Heston Pricing Across Strikes & Maturities (see 27.2.3)

### Problem

You are validating a Heston stochastic-volatility model that the trading desk wants to put into production for SPX exotic options. Take a realistic (illustrative) SPX surface spanning strikes from 80% to 120% of spot and maturities of 1M / 3M / 6M / 1Y / 2Y. Calibrate Heston (or use the given parameters), price every option, build the residual surface, identify the systematic bias (wing under-fit, term-structure miss, smirk drift), and prescribe a corrective action defensible to model-risk management.

### Conceptual Framework: The Senior Quant's Perspective

Welcome to the part of validation where reading numbers is a profession. A model that "fits well" on its calibration set is no more impressive than a polynomial regression that exactly interpolates its training points — what matters is how the residuals behave when you look at the entire surface, in the regions you actually trade. A senior model risk manager has burned enough fingers to know the famous failure modes by sight. The Heston model in particular has a small handful of well-known biases, and the validator's job is to spot them and to quantify their cost.

**The big picture.** Heston is a five-parameter model trying to fit an arbitrarily complex implied-volatility surface. Five numbers cannot bend in every direction at once. So even after a clean calibration, you will see structure in the residuals — by moneyness, by maturity, by regime — and your task is to read that structure. The fundamental tension is: do not over-fit Heston by adding ad-hoc patches every time you see a bias; but also do not allow the desk to use the model where you can show, on paper, that it is wrong.

**Why this matters.** A 0.50 vol-point bias on a wing strike — say a 1Y 80% put with vega ≈ 12 per option face — translates to USD 600 per contract (vega 12 × 100× multiplier × 0.5 vol-points). A desk that runs USD 100M of notional on that strike (≈ 222 contracts on a USD 4500 spot, USD 100 multiplier) is mispricing by roughly USD 133K on inception — and the hedging Greeks (delta, vanna) inherit the bias too, so the carry P&L on the position is built on the wrong sensitivities. If the validator does not flag this before launch, the model risk team owns the loss. The "we caught it later" line never plays well in front of regulators.

**The Heston story.** Heston (1993) is mean-reverting, log-normal-ish variance with constant correlation between spot and variance. That structure captures the central pillar of the SPX smile — a negative spot-vol correlation produces a left skew, mean-reverting variance produces a term structure of vol-of-vol, and the closed-form characteristic function gives you fast pricing. But the wings (deep OTM strikes) need either heavier-tailed dynamics (jumps, stochastic-vol-of-vol) or a stretched correlation; and the very short end (1W-1M) needs jump risk that Heston cannot manufacture. So the two biases you should expect, before opening the data, are: (1) the model under-prices very far OTM puts and (2) the model is too smooth on the short maturity. Knowing this lets you read residuals in seconds.

**Production reality check.** "Within RMSE tolerance" is not a green light. A model that achieves a respectable 0.35 vol-point RMSE can still be systematically wrong in the region where the trading book actually lives. The validator should compute residuals on the entire grid, decompose RMSE by strike-bucket × maturity-bucket, run a sign test in each cell, and report bias separately from noise. The desk does not care about average error; they care about error on the strikes that hold their gamma.

### Solution

#### Step 1: The illustrative SPX surface

Take spot S = 4500, risk-free rate r = 5%, dividend yield q = 1.5%. The illustrative market vols (in vol points) on the strike-maturity grid below are crafted to display the canonical SPX features: negative skew that flattens with maturity, slight wing turn-up, a short-end vol blip.

**Illustrative market implied volatility surface (in percent):**

| K / S        |   1M    |   3M    |   6M    |   1Y    |   2Y    |
| ------------ | :-----: | :-----: | :-----: | :-----: | :-----: |
| 0.80         | 32.0    | 29.0    | 26.5    | 24.0    | 22.5    |
| 0.90         | 24.5    | 23.0    | 22.0    | 21.0    | 20.5    |
| 0.95         | 21.5    | 20.5    | 20.0    | 19.5    | 19.5    |
| 1.00 (ATM)   | 19.0    | 18.5    | 18.5    | 18.5    | 18.8    |
| 1.05         | 17.0    | 17.0    | 17.5    | 17.8    | 18.2    |
| 1.10         | 15.8    | 16.2    | 16.8    | 17.3    | 17.8    |
| 1.20         | 15.5    | 15.8    | 16.2    | 16.8    | 17.4    |

#### Step 2: Heston dynamics and pricing recap

The Heston model under the risk-neutral measure is:

$$
dS_t = (r - q) S_t dt + \sqrt{v_t} S_t dW_t^S
$$

$$
dv_t = \kappa(\theta - v_t) dt + \sigma \sqrt{v_t} dW_t^v
$$

with correlation $d\langle W^S, W^v\rangle_t = \rho dt$, and Feller condition $2\kappa\theta \ge \sigma^2$ guaranteeing $v_t \gt 0$ (Feller 1951; Cox-Ingersoll-Ross 1985). The parameters are:

- $v_0$: initial variance level
- $\kappa$: mean-reversion speed (1/time)
- $\theta$: long-run variance level
- $\sigma$: volatility of variance ("vol-of-vol")
- $\rho$: spot-variance correlation

Under Heston, European calls are priced by the semi-analytic Carr-Madan / characteristic-function formula. We treat that as a black box for this exercise; what matters for validation is the surface fit and the residual pattern.

#### Step 3: Calibrated parameters (illustrative)

After least-squares minimization of squared vol-point error over the 35 grid points above, the calibrator returns:

| Parameter | Value | Comment |
| --------- | :---: | ------- |
| $v_0$     | 0.0361 | Spot vol ≈ 19.0% (matches ATM 1M) |
| $\kappa$  | 2.10  | Reasonable mean-reversion speed |
| $\theta$  | 0.0400 | Long-run vol ≈ 20.0% (slightly above 2Y ATM market level; a 2-pass refit anchored to the long end would land near $\theta \approx 0.0354$) |
| $\sigma$  | 0.55  | Vol-of-vol moderate |
| $\rho$    | -0.72 | Negative correlation (leverage effect) |

**Feller check:** $2\kappa\theta = 2 \times 2.10 \times 0.0400 = 0.168$ and $\sigma^2 = 0.55^2 = 0.3025$. Here $2\kappa\theta \lt \sigma^2$, so the Feller condition is **violated** at the calibrated point. This is extremely common in practice for SPX (Gatheral 2006 documents that SVI/Heston calibrations routinely violate Feller). The variance process technically can hit zero with positive probability, but for pricing under the closed-form characteristic function this is not catastrophic — the issue arises in Monte Carlo discretizations where you must use full-truncation or QE schemes. **Flag** this in the validation report; do not block the model on it.

#### Step 4: Model prices and residuals

Run Heston through the surface and convert each model price back to an implied volatility. Subtract from market. Display the residual surface (model_iv − market_iv, in vol points).

**Illustrative residual surface (vol points; positive = model overprices):**

| K / S       |  1M   |  3M   |  6M   |  1Y   |  2Y   |
| ----------- | :---: | :---: | :---: | :---: | :---: |
| 0.80        | -0.85 | -0.62 | -0.48 | -0.30 | -0.18 |
| 0.90        | -0.40 | -0.25 | -0.18 | -0.08 | -0.05 |
| 0.95        | -0.15 | -0.08 | -0.05 | -0.02 | -0.02 |
| 1.00 (ATM)  | +0.05 | +0.02 | +0.01 | -0.01 | -0.02 |
| 1.05        | +0.18 | +0.10 | +0.04 | +0.01 | -0.01 |
| 1.10        | +0.35 | +0.22 | +0.12 | +0.05 | +0.01 |
| 1.20        | +0.62 | +0.45 | +0.28 | +0.15 | +0.06 |

**Sanity check on aggregate fit:**

- Overall RMSE = 0.28 vol points
- ATM RMSE = 0.03 vol points (excellent)
- OTM RMSE (90%-110%) = 0.18 vol points (good)
- Wing RMSE (80%, 120%) = 0.43 vol points (concerning)
- Short-end RMSE (1M) = 0.42 vol points (worst)
- Long-end RMSE (2Y) = 0.08 vol points (excellent)

#### Step 5: Reading the residual surface

This is the part that distinguishes a validator from a button-pusher. Read down the columns and across the rows.

**Down each column (across strikes for fixed maturity):**

- 1M: residuals go monotonically from -0.85 (deep put) to +0.62 (deep call). That is a **smile-tilt bias** — the model fits ATM but underprices the put wing and overprices the call wing relative to market.
- The same tilt persists through 3M and 6M but with smaller amplitude.
- By 2Y, the tilt has nearly vanished. Residuals are within ±0.18 vol points everywhere.

**Across each row (across maturities for fixed strike):**

- 80% put: -0.85, -0.62, -0.48, -0.30, -0.18 — the bias is largest at short maturities and decays with time. The model is under-fitting **short-dated put-wing skew**.
- 120% call: +0.62, +0.45, +0.28, +0.15, +0.06 — same monotonic decay. The model is over-fitting **short-dated call-wing skew**.

**Diagnosis: the canonical Heston bias.**

This is a textbook signature. Heston produces a smile that is too symmetric and too smooth at short maturities. To match the steep short-dated skew that markets actually trade, you would need either:

1. A jump component (Bates model, Heston + Merton jumps).
2. Stochastic skew (3/2 model, Heston with stochastic correlation).
3. Local-stochastic-volatility hybrid (calibrated leverage function on top of Heston).

The 2Y bias being small confirms that the *long-end* term structure of Heston works — mean-reverting variance asymptotes to the right level. The problem is the *short-end transient*, which mean-reversion alone cannot manufacture.

#### Step 6: Statistical significance of the bias

Run a sign test per strike to confirm the residuals are systematic rather than noise.

| K / S | Sum of residuals across maturities | Sign pattern | p-value (one-sided, n=5) |
| ----- | :---: | ----- | :---: |
| 0.80 | -2.43 | -,-,-,-,- | 0.031 (significant) |
| 0.90 | -0.96 | -,-,-,-,- | 0.031 (significant) |
| 1.10 | +0.75 | +,+,+,+,+ | 0.031 (significant) |
| 1.20 | +1.56 | +,+,+,+,+ | 0.031 (significant) |

With p ≤ 0.05 at every wing strike, the wing bias is not noise — it is structure.

#### Step 7: Cost quantification (illustrative)

If the desk trades USD 100M notional on each wing strike at a typical bid-ask of 1 vol point, the daily mispricing from a 0.50 vol-point bias is roughly:

- Contract count: USD 100M notional / (USD 4500 spot × USD 100 multiplier) ≈ 222 contracts.
- Vega per option (1Y 80% put, ATM-vega ≈ 18; at 80% strike the vega per face is roughly 10–15 depending on the assumed surface — we use 12 for round-number arithmetic). With the 100× multiplier, dollar-vega ≈ USD 1,200 per contract per 1 vol-point.
- A 0.50 vol-point bias = USD 600 mispricing per contract. Total ≈ 222 × USD 600 ≈ **USD 133K daily inception mispricing** (illustrative; the right number depends on the exact vega and notional).

Even if you cut this in half for back-of-envelope error, you cannot launch the model on the wings as-is.

#### Step 8: Corrective action

A defensible validation report recommends a graded response:

1. **Restrict the model's approved use to 95%-105% moneyness and ≥ 3M maturity** for the initial production deployment. This is the region where bias < 0.10 vol points.
2. **Require a wing add-on** — either a Bates jump component or a leverage-function overlay — before approving the model for use on 80%-95% puts or 110%-120% calls.
3. **Forbid use on weekly options** (T ≤ 7 days) entirely. Heston has no machinery for the discrete event risk that dominates pricing at that tenor (earnings, FOMC, single-name dynamics).
4. **Require daily monitoring** of the residual surface (see Exercise 6). Wing RMSE > 0.60 vol points on three consecutive days triggers an automatic suspension pending re-calibration.
5. **Document the calibration tradeoff**: any Heston refit that brings the wings into tolerance will worsen the ATM fit, because Heston cannot do both. Make the desk pick its poison and put the choice in writing.

### ASCII Diagram: The Residual Surface

```
Heston Residuals (model_iv - market_iv) in vol-points
                       MATURITY  →
            1M       3M       6M       1Y       2Y
    +-----+--------+--------+--------+--------+--------+
0.80| 80% | -0.85  | -0.62  | -0.48  | -0.30  | -0.18  |   ← under-prices deep puts
    | put |  ###   |   ##   |   ##   |    #   |    .   |
0.90| 90% | -0.40  | -0.25  | -0.18  | -0.08  | -0.05  |
    | put |   ##   |    #   |    .   |    .   |    .   |
0.95| 95% | -0.15  | -0.08  | -0.05  | -0.02  | -0.02  |
    |     |    .   |    .   |    .   |    .   |    .   |
1.00| ATM | +0.05  | +0.02  | +0.01  | -0.01  | -0.02  |   ← well-fit
    |     |    .   |    .   |    .   |    .   |    .   |
1.05| OTM | +0.18  | +0.10  | +0.04  | +0.01  | -0.01  |
    | call|    .   |    .   |    .   |    .   |    .   |
1.10| OTM | +0.35  | +0.22  | +0.12  | +0.05  | +0.01  |
    | call|   ##   |    #   |    .   |    .   |    .   |
1.20|wing | +0.62  | +0.45  | +0.28  | +0.15  | +0.06  |   ← over-prices deep calls
    |call |  ###   |   ##   |   ##   |    #   |    .   |
    +-----+--------+--------+--------+--------+--------+
              ↑                                       ↑
        Short-end dominates                     Long-end fine
        wing bias
Legend: ###  > 0.50 vol pts    ##  0.20-0.50    #  0.10-0.20    .  < 0.10
        Negative (blue): model under-prices.   Positive (red): model over-prices.
```

**What this picture tells you in one glance:**
- A monotonic strike tilt at every short maturity (Heston's smile is too symmetric and too flat in the short tail).
- The bias dies off with maturity — Heston's term structure is essentially correct in the long end.
- The diagonal "##" pattern from upper-left to lower-right is the hallmark of insufficient short-dated skew. This is *exactly* the picture a jump or local-vol overlay is designed to clean up.

### Production Notes

- Always run validation on **two surfaces**: today's surface (the desk's claim) and a stressed surface from a representative regime (a crisis snapshot, an FOMC day, an earnings week). Many biases hide in calm markets and surface in stress.
- Maintain a **residual library** — keep the daily residual surface for ≥ 60 days. The residual *time series* by cell is more informative than today's snapshot; a 0.10 vol-point bias that drifts to 0.30 over a month is a degradation alert, even though no single day breaches threshold.
- Examiners (Fed, OCC, ECB SSM) increasingly ask for residual-bias decomposition by strike-bucket × maturity-bucket. A flat "RMSE = 0.28" line in the validation report invites follow-up questions.
- For exotic products that price off the **same Heston parameters**, the bias propagates through the exotics' Greeks. A barrier option at the 90% knock-out level will inherit the put-wing mispricing. The validation report should explicitly list which exotics are sensitive to which biased grid regions.

### Pitfalls and How to Avoid Them

- **Calibrating only to ATM and OTM and ignoring the wings.** Calibration weights matter. A weighted least-squares that downweights wings produces a beautiful-looking ATM fit and hides the wing miss. Always report unweighted residuals as well.
- **Reading RMSE without the residual surface.** A 0.30 vol-point RMSE on a surface where the wings are -0.80 is a *much* worse model than a 0.30 vol-point RMSE distributed uniformly. The two have the same aggregate metric and completely different production risk.
- **Approving the model "for the desk to be careful with the wings."** That is not validation; that is delegation. Either restrict the approved scope or require a model upgrade.
- **Ignoring the Feller-condition violation.** It does not break pricing under the characteristic-function formula, but it does break naive Monte Carlo. If anyone downstream uses Heston for path-dependent exotics, they need full-truncation or QE schemes — and you should call this out.

### Interview-Ready Summary

- "Heston validation is not 'is RMSE small.' It's 'where in the surface is the residual structured?' A 0.28 RMSE with monotonic wing tilt is a worse model than 0.40 RMSE with random residuals."
- "The canonical Heston bias is short-dated wing under-fit — the model cannot manufacture the steep skew that jumps and discrete events imply. Bates or LSV fixes it."
- "Always run a sign test per strike across maturities. If the residuals are unsigned random, that's noise. If every maturity has the same sign at a given strike, that's a model bias."
- "Approved-scope is the validator's lever. Restrict moneyness and maturity until the bias is gone, or require a model upgrade. Don't accept 'the desk will be careful.'"
- "Feller violations are normal in calibration but matter only for path simulation. Flag them; don't block on them."

---

<a id="exercise-5"></a>

## Exercise 5: Parameter Stability Monitoring with Tiered Alerts (see 27.3.1)

### Problem

Build a parameter stability monitoring system for the production Heston model. Define the daily calibrated time series of $(v_0, \kappa, \theta, \sigma, \rho)$. Set up three complementary monitors — point-in-time z-score, exponentially-weighted moving-average (EWMA) for trend detection, and CUSUM for slow drift — and route alerts to the right severity tier. Provide a runnable Python prototype.

### Conceptual Framework: The Senior Quant's Perspective

Parameters drift. That is the only thing you can reliably predict about a calibrated model in production. The question is not "will my parameters move?" but "when they move, will I notice in time?" A senior monitoring philosophy treats parameter time series as *data*, not as side-effects of the calibration. Every parameter has a baseline distribution, a sensitivity to market regime, and a failure mode. The monitor's job is to know what "normal" looks like and to detect the early-warning shapes of "abnormal."

**Three failure modes, three monitors.**

There are three distinct ways a parameter can go wrong, and each needs its own detector:

1. **Sudden jump.** A single day's calibration moves $\rho$ from -0.70 to -0.30. This is the easy one — a point-in-time z-score on the daily change flags it instantly. Likely causes: data outage, optimizer flipped basin, intraday vol regime change.
2. **Slow drift.** Over six weeks $\sigma$ climbs from 0.28 to 0.45, never moving more than 2% per day. No single day looks alarming, but the cumulative drift is now in dangerous territory. A z-score will not catch this; you need a CUSUM or an EWMA trend.
3. **Regime shift.** The parameters re-stabilize but at a new level — $v_0$ used to live near 0.04 and now lives near 0.08. This is neither a jump nor a continuous drift; it is a step. Change-point detection (CUSUM with bidirectional reset) handles this.

**Why CUSUM earns its keep.**

The cumulative sum (CUSUM) of standardized residuals from a baseline is the classical control-chart tool for parameter instability (Page 1954; Brown, Durbin and Evans 1975). The CUSUM grows linearly under instability and stays near zero under stability. Its 95% probability bounds grow with the square root of time. The CUSUM does not need to know in advance what the change is; it only needs to know the baseline. That makes it ideal for slow-drift detection where the precise drift size and direction are unknown.

**Why z-scores are still essential.**

A z-score is point-in-time. It compares today's parameter value to its rolling-window mean and standard deviation, and fires when |z| exceeds a threshold. Use 2σ as a "watch" trigger and 3σ as a "critical" trigger. This catches the jump cases that CUSUM is slow on. The two monitors are complements, not substitutes.

**Production reality check.**

Alert fatigue kills monitoring. A monitor that fires once a week and is mostly false-positive will be muted by the desk by month-three; a monitor that fires once a month and is always correct will be acted on. The discipline is: tier your alerts (Info / Warning / Critical / Emergency), route each tier to a specific recipient and channel, and define the response SLA before turning the monitor on. If you do not know who will pick up a "warning" at 4:50 PM on a Friday, you do not have a monitor — you have a logging system.

### Solution

#### Step 1: Parameter time series (illustrative)

Sixty-three trading days of synthetic Heston calibrations for SPX. The series is constructed to exhibit two of the three failure modes: a single-day jump in $\rho$ on day 41, and a slow upward drift in $\sigma$ from day 30 onwards.

#### Step 2: Mathematical definitions

**Rolling z-score.** With $\mu_w$ and $\sigma_w$ the mean and standard deviation over the trailing window of length $w$ ending at day $t-1$:

$$
z_t = \frac{p_t - \mu_w}{\sigma_w}
$$

Fire if $|z_t| \ge 2$ (warning) or $|z_t| \ge 3$ (critical).

**Exponentially-weighted moving average (EWMA).** With smoothing parameter $\lambda \in (0,1)$ (typically 0.94 for daily series, RiskMetrics convention) and baseline $\mu_0$:

$$
\mathrm{EWMA}_t = \lambda \cdot \mathrm{EWMA}_{t-1} + (1-\lambda) \cdot p_t, \quad \mathrm{EWMA}_0 = \mu_0
$$

The deviation $\mathrm{EWMA}_t - \mu_0$ is the smoothed trend. Fire on $|\mathrm{EWMA}_t - \mu_0| \ge k \sigma_w$ for some chosen $k$.

**CUSUM (two-sided).** Define standardized increments $u_t = (p_t - \mu_0)/\sigma_0$. Two cumulative sums detect upward and downward drift respectively:

$$
C^+_t = \max(0, C^+_{t-1} + u_t - h), \quad C^-_t = \max(0, C^-_{t-1} - u_t - h)
$$

where $h$ is the reference value (a small positive slack, typically $h = 0.5$ in units of $\sigma_0$) that prevents false alarms from pure noise. Fire when either $C^+_t$ or $C^-_t$ exceeds the alarm threshold $H$ (typically $H = 4$ to $H = 5$). The choice of $h$ controls sensitivity to drift size; $h \approx \delta/2$ optimally detects a drift of size $\delta$.

#### Step 3: Tiered alert framework

| Level | Trigger | Channel | SLA |
| ----- | ------- | ------- | --- |
| **L1 Info** | Daily metric within normal band | Log only (parameter database) | None |
| **L2 Warning** | Single-day z-score 2 ≤ \|z\| < 3, or EWMA drift 1σ ≤ \|Δ\| < 2σ, or CUSUM 2 ≤ C < 4 | Email model risk team, dashboard yellow | Investigate within next business day |
| **L3 Critical** | Single-day z-score \|z\| ≥ 3, or EWMA drift ≥ 2σ, or CUSUM ≥ 4 | Phone risk manager, dashboard red, freeze new exotic trades using this calibration | Investigate within 2 hours |
| **L4 Emergency** | Mathematical constraint violated (Feller, ρ outside [-1,1]), or two L3 alerts on different parameters same day, or daily parameter jump > 30% | Page on-call desk head, switch to fallback model (Black-Scholes + smile interpolation), suspend Heston-priced book until reviewed | Immediate |

#### Step 4: Runnable Python prototype

```python
# Parameter stability monitor for a Heston calibration time series.
# Three complementary monitors: rolling z-score, EWMA, CUSUM.
# Uses synthetic data so this is fully runnable.

import numpy as np
import pandas as pd


# ------- 1. Build synthetic 63-day Heston parameter history -------
rng = np.random.default_rng(42)
n_days = 63
dates = pd.date_range("2025-01-02", periods=n_days, freq="B")

# Baseline parameters
v0_base, kappa_base, theta_base, sigma_base, rho_base = 0.0361, 2.10, 0.0400, 0.30, -0.70

# Steady noise around baseline
v0    = v0_base    + rng.normal(0, 0.0010, n_days)
kappa = kappa_base + rng.normal(0, 0.060,  n_days)
theta = theta_base + rng.normal(0, 0.0006, n_days)
sigma = sigma_base + rng.normal(0, 0.012,  n_days)
rho   = rho_base   + rng.normal(0, 0.018,  n_days)

# Inject a slow upward drift in sigma starting day 30
sigma[30:] += np.linspace(0, 0.12, n_days - 30)

# Inject a single-day jump in rho on day 41
rho[41] = -0.30

df = pd.DataFrame({"date": dates,
                   "v0": v0, "kappa": kappa, "theta": theta,
                   "sigma": sigma, "rho": rho}).set_index("date")


# ------- 2. Three monitors -------

def rolling_zscore(s: pd.Series, window: int = 20) -> pd.Series:
    """Standard deviation from trailing window, shifted to avoid look-ahead."""
    mu = s.shift(1).rolling(window).mean()
    sd = s.shift(1).rolling(window).std()
    return (s - mu) / sd


def ewma_deviation(s: pd.Series, lam: float = 0.94,
                   baseline: float = None, window: int = 20) -> pd.Series:
    """Deviation of EWMA from a (possibly fixed) baseline,
    expressed in trailing-window standard-deviation units."""
    base = baseline if baseline is not None else s.iloc[:window].mean()
    ewma = s.ewm(alpha=1 - lam, adjust=False).mean()
    sd = s.shift(1).rolling(window).std()
    return (ewma - base) / sd


def cusum_two_sided(s: pd.Series, baseline: float, sigma0: float,
                    h: float = 0.5):
    """Tabular CUSUM. Returns (C+, C-).
    h is the slack (in sigma0 units); the alarm threshold H is applied by caller."""
    u = (s - baseline) / sigma0
    cp = np.zeros(len(s))
    cm = np.zeros(len(s))
    for t in range(1, len(s)):
        cp[t] = max(0.0, cp[t-1] + u.iloc[t] - h)
        cm[t] = max(0.0, cm[t-1] - u.iloc[t] - h)
    return pd.Series(cp, index=s.index), pd.Series(cm, index=s.index)


# ------- 3. Apply to each Heston parameter and grade each day -------

bounds = {
    "v0":    (0.005, 0.25),
    "kappa": (0.3, 6.0),
    "theta": (0.005, 0.20),
    "sigma": (0.05, 1.2),
    "rho":   (-0.99, -0.20),
}

# Compute baselines and reference sigmas from the first 20 days
ref = df.iloc[:20]
baselines = ref.mean()
sigmas0   = ref.std()

# Build monitor outputs
zscores = pd.DataFrame({c: rolling_zscore(df[c], 20) for c in df.columns})
ewmas   = pd.DataFrame({c: ewma_deviation(df[c], 0.94, baselines[c], 20)
                        for c in df.columns})

cusums_plus, cusums_minus = {}, {}
for c in df.columns:
    cp, cm = cusum_two_sided(df[c], baselines[c], sigmas0[c], h=0.5)
    cusums_plus[c], cusums_minus[c] = cp, cm
cusums_plus  = pd.DataFrame(cusums_plus)
cusums_minus = pd.DataFrame(cusums_minus)


def grade_day(row_z, row_ew, row_cp, row_cm, row_p, bounds_dict):
    """Returns the highest severity any monitor reports today."""
    worst = "L1"
    for c in row_z.index:
        z, ew, cp_, cm_, p = row_z[c], row_ew[c], row_cp[c], row_cm[c], row_p[c]
        lo, hi = bounds_dict[c]
        # Emergency: math/business constraint
        if (not np.isnan(p)) and (p < lo or p > hi):
            return "L4"
        # Feller check on (kappa, theta, sigma) — needs all three in row_p
        if c == "sigma":
            feller = 2 * row_p["kappa"] * row_p["theta"] - row_p["sigma"] ** 2
            if feller < 0:
                worst = max(worst, "L4", key=_sev)
        # Critical
        if not np.isnan(z) and abs(z) >= 3.0:
            worst = max(worst, "L3", key=_sev)
        if not np.isnan(ew) and abs(ew) >= 2.0:
            worst = max(worst, "L3", key=_sev)
        if max(cp_, cm_) >= 4.0:
            worst = max(worst, "L3", key=_sev)
        # Warning
        if not np.isnan(z) and abs(z) >= 2.0:
            worst = max(worst, "L2", key=_sev)
        if not np.isnan(ew) and abs(ew) >= 1.0:
            worst = max(worst, "L2", key=_sev)
        if max(cp_, cm_) >= 2.0:
            worst = max(worst, "L2", key=_sev)
    return worst


_severity_order = {"L1": 0, "L2": 1, "L3": 2, "L4": 3}
def _sev(s):  # for max() key=
    return _severity_order[s]


grades = pd.Series(
    [grade_day(zscores.iloc[i], ewmas.iloc[i],
               cusums_plus.iloc[i], cusums_minus.iloc[i],
               df.iloc[i], bounds)
     for i in range(len(df))],
    index=df.index, name="severity",
)


# ------- 4. Report -------
report = pd.concat([df, grades], axis=1)
print("Last 10 days, with severity:")
print(report.tail(10).round(4))

print("\nDay-of-jump (day 41) and surrounding window:")
print(report.iloc[39:44].round(4))
print("\nz-score on rho around the jump:")
print(zscores["rho"].iloc[39:44].round(3))
print("\nCUSUM(+) on sigma at end of series:")
print(cusums_plus["sigma"].iloc[-5:].round(3))
```

**Expected output (sketch):**

- Day 41: `rho` jumps from -0.70 to -0.30. The 20-day rolling z-score on $\rho$ that day is roughly $z \approx 22$, which trips **L3 Critical** instantly. The CUSUM on $\rho$ also spikes.
- Days 30 onward: the slow drift in $\sigma$ accumulates. By around day 50, $\sigma$ has drifted from 0.30 to roughly 0.40, and the CUSUM(+) for $\sigma$ crosses 4 — **L3 Critical** by CUSUM. A point-in-time z-score on $\sigma$ would not have caught this; CUSUM is the right tool.
- EWMA shows the trend in $\sigma$ starting day 35-40, escalating from L2 Warning to L3 Critical by day 50.
- Feller check: with $\sigma$ drifting up, $\sigma^2$ at day 50 ≈ 0.14 and $2\kappa\theta \approx 0.168$ — still ~0.03 above the threshold, but the margin shrinks each day; by day 58 $\sigma^2$ is already ≈ 0.18, the Feller boundary is now violated and the variance process can hit zero in MC discretizations. The Feller margin is itself a useful monitored quantity.

#### Step 5: Routing and response runbook

Each L3/L4 alert ties to a one-page runbook. Example for an L3 alert on $\rho$:

1. **Pull diagnostic snapshot** (calibration logs, market data inputs, optimizer iterations).
2. **Re-run calibration with last-known-good initial guess.** If the parameter still moves, this is market-driven, not a numerical artifact.
3. **Cross-check against an independent quote source** (e.g., Bloomberg BVAL). If the surface itself jumped, parameter jump is justified.
4. **Decision tree:**
   - Market-driven and recalibration agrees → log, raise revised baseline, escalate to L2 only.
   - Optimizer artifact → rerun with multi-start, document, no business impact.
   - Bad input data → quarantine the day's calibration, use yesterday's parameters, fix data pipeline.
5. **Document.** Every L3+ alert produces a one-paragraph incident note appended to the model log. Examiners read these.

### ASCII Diagram: Alerting Decision Tree

```
                  ┌────────────────────────────────┐
                  │   Daily Heston calibration     │
                  │   p_t = (v0, κ, θ, σ, ρ)      │
                  └──────────────┬─────────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
     ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
     │ Rolling z-score │  │     EWMA       │  │     CUSUM      │
     │  (20-day win)   │  │   (λ = 0.94)   │  │   (h = 0.5)    │
     │   detects:      │  │   detects:     │  │   detects:     │
     │  single jumps   │  │  smooth trend  │  │   slow drift   │
     └────────┬────────┘  └────────┬───────┘  └────────┬───────┘
              │                    │                   │
              └──────────────┬─────┴───────────────────┘
                             ▼
              ┌─────────────────────────────────┐
              │   Severity = max across params  │
              │   and across all three monitors │
              └──────────────────┬──────────────┘
                                 │
                ┌────────────────┼──────────┬─────────────────┐
                ▼                ▼          ▼                 ▼
            ┌───────┐       ┌──────────┐ ┌─────────┐     ┌──────────────┐
            │  L1   │       │   L2     │ │   L3    │     │     L4       │
            │ Info  │       │ Warning  │ │Critical │     │  Emergency   │
            ├───────┤       ├──────────┤ ├─────────┤     ├──────────────┤
            │ Log   │       │ Email MR │ │Phone MR │     │ Page Desk    │
            │ only  │       │ team;    │ │ Mgr;    │     │ Head; switch │
            │       │       │ dashboard│ │ freeze  │     │ to fallback  │
            │       │       │ yellow   │ │ exotics │     │ model;       │
            │       │       │ SLA: 1d  │ │ SLA: 2h │     │ suspend book │
            └───────┘       └──────────┘ └─────────┘     └──────────────┘

CRITICAL alerts trip if ANY of:
  • |z-score| ≥ 3 on any parameter (point-in-time)
  • |EWMA deviation| ≥ 2σ on any parameter (smooth trend)
  • CUSUM ≥ 4 on any parameter (slow drift)

EMERGENCY trips if:
  • Feller condition 2κθ < σ² in any 5-day window
  • ρ outside [-0.99, -0.20]
  • Daily |Δp/p| > 30% on any parameter
  • Two L3 alerts the same day on independent parameters
```

### Production Notes

- **Run the three monitors in parallel, not sequentially.** Each catches a different failure mode; gating one behind another loses signal. Storage and compute are negligible for a five-parameter daily series.
- **Re-baseline carefully.** When a regime shift settles into a new normal, you must update the baseline used by EWMA and CUSUM, or the monitors will fire continuously. Re-baselining requires a documented decision and an explicit approval — never automatic. Best practice: monthly review, with the previous 60 days as the new baseline window if the regime shift was clean.
- **Keep the alert log.** Every L2+ alert with its outcome (false positive / true positive / model break) feeds back into threshold tuning. After six months you will know your false-positive rate per monitor per parameter; tune the thresholds accordingly.
- **Tie the monitor to model lineage.** When you upgrade Heston to a new version (different optimizer, new data source, regime-dependent priors), reset the baselines. The monitor's interpretation depends on the calibration pipeline; if the pipeline changes, the baselines are stale.

### Pitfalls and How to Avoid Them

- **Z-score alone misses slow drift.** This is the single most common monitoring failure. The optimizer slowly pushes a parameter across weeks; no single day triggers; one Monday morning the model is in unsafe territory and no one knew. Use CUSUM to backstop the z-score.
- **Look-ahead in the rolling window.** If you compute `mean` and `std` including today's observation, today's value will pull its own benchmark and the z-score will under-report. Always `shift(1)` before `rolling`.
- **Threshold drift after re-baselining.** When you reset baselines, also reset your test thresholds — what was 2σ on the old baseline is not 2σ on the new one.
- **No runbook.** A monitor that fires with no documented response is noise. Every alert tier maps to a named recipient, a channel, and a list of steps. Without that, you have monitoring theater, not monitoring.
- **Mixing monitor data with calibration data.** The baseline used for monitoring is a separate object from any prior used in the calibration. Conflating them invites circularity (the model is "stable" because its prior says so).

### Interview-Ready Summary

- "Three monitors for three failure modes: z-score for jumps, EWMA for smooth trend, CUSUM for slow drift. Skipping CUSUM is how you miss regime shifts."
- "Always shift the rolling window by one day. Look-ahead in z-score statistics is the silent killer of monitoring."
- "Tier alerts L1–L4 with named recipients and SLAs. If you cannot say who picks up the L3, you do not have a monitor."
- "CUSUM with $h = 0.5\sigma$ and threshold $H = 4$ is the production default — sensitive enough for $1\sigma$ drift over 20 days, robust enough to ignore noise."
- "Re-baselining is a decision, never automatic. Monthly review, documented, with the previous 60-day window as the new normal if the regime has cleanly shifted."

---

<a id="exercise-6"></a>

## Exercise 6: Residual Heatmaps to Identify Systematic Bias (see 27.3.3)

### Problem

You inherit the residual surface from yesterday's Heston pricing run on SPX. Display it as an ASCII heatmap. Then diagnose four to five archetypal bias patterns the heatmap can reveal — smile/wing miss, term-structure miss, smirk drift, ATM bias, weekend gap. For each pattern, name the diagnosis, the likely root cause, and the prescription.

### Conceptual Framework: The Senior Quant's Perspective

A residual heatmap is the model risk equivalent of an ECG. Each cell — strike-bucket by maturity-bucket — gives one tiny signal; the whole grid, read together, tells you what is wrong. Senior quants learn the canonical patterns by sight. When a junior comes in and says "the model RMSE is 0.45 today," the right response is "show me the heatmap, not the number." A model with random 0.45 residuals everywhere is doing its job badly but evenly. A model with 0.45 RMSE driven by a -1.2 vol-point cell in the 1M 80% bucket is doing one specific thing wrong, and that one thing has a name.

**Why pictures beat metrics.**

A single number like RMSE compresses a 2D structure into a scalar. The information about *where* the error lives is gone. The heatmap restores that information. Within a few seconds you can answer questions a metric cannot: are the wings worse than the body? are short maturities worse than long? is the bias one-sided? has it changed since yesterday?

**The four-question reading protocol.**

When a heatmap lands on your desk, ask these four questions in order:

1. **Is the error one-signed or two-signed?** One-signed (all positive or all negative in a region) is bias; two-signed scattered is noise. Bias is what you fix.
2. **Where is the worst cell?** Wings? ATM? Short end? Long end? Each region implicates a different root cause.
3. **What is the gradient direction?** Does error grow as you move toward the put wing? Toward the call wing? Toward shorter maturity? The gradient direction tells you *which* parameter or model feature is mis-specified.
4. **Did the pattern shift since yesterday?** Day-over-day residual changes reveal whether the bias is stable (chronic model limitation, acceptable inside a documented use-scope) or accelerating (model degradation, action needed).

**Production reality check.**

Residual heatmaps are run daily and reviewed weekly. You do not act on a single day's heatmap — that is one data point and could be noise. You act when the same pattern persists for ≥ 3 consecutive days, or when the residual time series for a specific cell triggers its own monitor (the cell-residual is itself a parameter time series, and Exercise 5's tools apply). The discipline is: keep the heatmaps, build the residual library, monitor cell-by-cell, and act on patterns, not snapshots.

### Solution

Below are five archetypal patterns. Each ASCII heatmap uses the convention: `+` for over-priced (model > market), `-` for under-priced (model < market), `.` for accurate (|residual| < 0.05 vol points). Magnitude is indicated by the number of repeated symbols.

#### Pattern 1: Smile-Wing Miss (under-priced puts, over-priced calls)

```
                       MATURITY  →
            1M       3M       6M       1Y       2Y
    +-----+--------+--------+--------+--------+--------+
0.80| 80% |  ---   |   --   |   --   |    -   |    .   |
0.90| 90% |   --   |    -   |    -   |    .   |    .   |
0.95| 95% |    -   |    .   |    .   |    .   |    .   |
1.00| ATM |    .   |    .   |    .   |    .   |    .   |
1.05| OTM |    .   |    .   |    .   |    .   |    .   |
1.10| OTM |    +   |    .   |    .   |    .   |    .   |
1.20|wing |   ++   |    +   |    +   |    .   |    .   |
    +-----+--------+--------+--------+--------+--------+
```

- **Diagnosis:** classic Heston / SVI smile-wing miss. The model produces a smile that is too symmetric and too flat in the short tail.
- **Likely cause:** insufficient skew dynamics — Heston's negative correlation $\rho$ alone cannot manufacture the steepness markets price in the short-dated put wing, especially when jump risk is being priced separately.
- **Prescription:** add a jump component (Bates), use stochastic skew (3/2 model), or layer a leverage function on top of Heston (LSV). Short-term, restrict the model's approved scope to 95%-105% moneyness.

#### Pattern 2: Term-Structure Miss (short-end off, long-end fine)

```
                       MATURITY  →
            1M       3M       6M       1Y       2Y
    +-----+--------+--------+--------+--------+--------+
0.80| 80% |  +++   |    +   |    .   |    .   |    .   |
0.90| 90% |   ++   |    +   |    .   |    .   |    .   |
0.95| 95% |    +   |    .   |    .   |    .   |    .   |
1.00| ATM |   ++   |    +   |    .   |    .   |    .   |
1.05| OTM |    +   |    .   |    .   |    .   |    .   |
1.10| OTM |    +   |    .   |    .   |    .   |    .   |
1.20|wing |   ++   |    +   |    .   |    .   |    .   |
    +-----+--------+--------+--------+--------+--------+
```

- **Diagnosis:** model over-prices the entire short-maturity column; long maturities fit. The error is in the time dimension, not the strike dimension.
- **Likely cause:** mean-reversion speed $\kappa$ is too slow. The model's short-dated variance is pulled toward $\theta$ too gently, leaving short-end vol too high relative to market. Alternatively, the spot variance $v_0$ is over-estimated.
- **Prescription:** rebound calibration with a tighter prior on $\kappa$, or split the calibration into a short-end ($\le$ 3M) and long-end calibration with different optimizer weights. For products that price off short-dated vol, this needs immediate attention.

#### Pattern 3: Smirk Drift (skew becoming steeper over time)

This pattern only emerges when you compare today's heatmap to last month's. Today's residual heatmap looks fine, but the daily residual time series at the 90% strike has drifted from -0.05 (six weeks ago) to -0.35 (today).

```
Cell residual at 90% strike, 1M maturity, last 6 weeks:

  vol pts
   0.10 │
   0.00 │ ●●●●●          ← stable
  -0.10 │     ●●●●●●●     ← starting to drift down
  -0.20 │           ●●●●●●●
  -0.30 │                  ●●●●  ← drift accelerating
  -0.40 │                       ●●●
   ─────┼─────────────────────────→
        wk1   wk2   wk3   wk4   wk5   wk6
```

- **Diagnosis:** the skew that the model is fitting is steepening over time but the calibration is not following it. The model is gradually under-pricing the put wing more and more.
- **Likely cause:** regime shift in market skew — typically associated with rising risk aversion, deteriorating equity sentiment, or a buildup of put-protection demand. The calibration is fighting the prior and under-shooting.
- **Prescription:** check if the optimizer is hitting a bound on $\rho$. If $\rho$ is pinned at its lower bound (e.g., -0.95), the calibration cannot deliver more skew; you need to loosen the bound, add a jump component, or accept that Heston has reached its limit and re-scope.

#### Pattern 4: ATM Bias (the body is wrong, the wings are fine)

```
                       MATURITY  →
            1M       3M       6M       1Y       2Y
    +-----+--------+--------+--------+--------+--------+
0.80| 80% |    .   |    .   |    .   |    .   |    .   |
0.90| 90% |    .   |    .   |    .   |    .   |    .   |
0.95| 95% |   --   |   --   |    -   |    -   |    .   |
1.00| ATM |  ---   |  ---   |   --   |   --   |    -   |
1.05| OTM |   --   |   --   |    -   |    -   |    .   |
1.10| OTM |    .   |    .   |    .   |    .   |    .   |
1.20|wing |    .   |    .   |    .   |    .   |    .   |
    +-----+--------+--------+--------+--------+--------+
```

- **Diagnosis:** the wings are clean but the ATM bucket is under-priced across all maturities. This is the **orthogonal** failure to the canonical Heston bias — where canonical Heston fits ATM at the cost of the wings, this one fits the wings at the cost of ATM — and that is what makes it surprising.
- **Likely cause:** weighting in the calibration objective is wrong. If you down-weighted ATM strikes (perhaps to fit the wings better, or to handle thin ATM liquidity), the calibrator over-fits the wings and surrenders the body. Alternatively, $v_0$ is under-estimated.
- **Prescription:** recalibrate with uniform weights and inspect the loss decomposition. If $v_0$ is the issue, anchor it to an at-the-money realized-vol estimate from a short-horizon GARCH or to the ATM 1M implied vol directly. Never trust a calibration where the most-liquid points are the worst-fit.

#### Pattern 5: Weekend / Holiday Gap (a row or column where the model is suddenly wrong)

This pattern shows up only when you compare end-of-Friday to start-of-Monday residuals.

```
Friday close residuals at 1M maturity:
  K/S      0.80   0.90   0.95   1.00   1.05   1.10   1.20
  resid:    -0.10  -0.05   0.00   0.00   0.00  +0.05  +0.10
                                                       (clean)

Monday open residuals at 1M maturity (after a quiet weekend):
  K/S      0.80   0.90   0.95   1.00   1.05   1.10   1.20
  resid:    -0.50  -0.20  -0.05  -0.02  -0.02  +0.05  +0.10
            ↑↑↑
            PUT WING blew out over the weekend

Monday open residuals at 1M maturity (after an FOMC weekend):
  K/S      0.80   0.90   0.95   1.00   1.05   1.10   1.20
  resid:    +0.30  +0.15  +0.05  +0.10  +0.10  +0.05  +0.10
            (all strikes inflated — model overprices everywhere)
```

- **Diagnosis:** the surface moves Friday-to-Monday in a way that the calibration cannot follow. The residual pattern shifts even though no trading happened — markets re-priced over the weekend (or over a holiday) and the Monday open reflects that.
- **Likely cause:** the calibration uses Friday-close quotes that are stale relative to Monday's market, or the desk has not run a fresh calibration before the Monday open. The model has not adapted.
- **Prescription:** run an automatic calibration at Monday open before any pricing requests are served; flag Monday morning prices as "stale" until the recalibration completes. For event-driven weekends (FOMC, major data, geopolitical), force a manual review.

### Composite ASCII Diagram: The Reading Checklist

```
RESIDUAL HEATMAP READING PROTOCOL

  ┌────────────────────────────────────────────────────────────┐
  │  Step 1: Sign — is the bias one-signed in some region?    │
  │           Yes → bias, fix it.   No → noise, monitor only. │
  └────────────────────────┬───────────────────────────────────┘
                           ▼
  ┌────────────────────────────────────────────────────────────┐
  │  Step 2: Location                                          │
  │     ▸ Wings worse than body?       → Pattern 1 (smile)    │
  │     ▸ Short end worse than long?   → Pattern 2 (term)     │
  │     ▸ Drifting day-over-day?       → Pattern 3 (smirk)    │
  │     ▸ ATM worse than wings?        → Pattern 4 (body)     │
  │     ▸ Monday ≠ Friday?             → Pattern 5 (gap)      │
  └────────────────────────┬───────────────────────────────────┘
                           ▼
  ┌────────────────────────────────────────────────────────────┐
  │  Step 3: Gradient                                          │
  │           Which direction does |residual| grow?            │
  │           That direction names the missing model feature.  │
  └────────────────────────┬───────────────────────────────────┘
                           ▼
  ┌────────────────────────────────────────────────────────────┐
  │  Step 4: Persistence                                       │
  │           Same pattern for ≥ 3 days?   → Act.              │
  │           Today only?                  → Wait, monitor.    │
  └────────────────────────────────────────────────────────────┘
```

### Production Notes

- **Keep the residual library.** Today's snapshot is one slice of a 3D object (strike × maturity × time). Save the full grid daily; the time series of each cell is itself a parameter you can monitor (apply Exercise 5's z-score / CUSUM to cell residuals to catch patterns 3 and 5 automatically).
- **Display matters.** A heatmap on the monitoring dashboard should use the same color scheme every day; the human eye picks up shifts almost instantly when the legend is stable. Avoid auto-scaling the color range — if you do, a worsening day will look the same as a normal day because the colors rescale.
- **Bucket consistently.** Use the same moneyness buckets and maturity buckets every day. Re-bucketing (e.g., from "every 5%" to "every 2.5%") destroys the day-over-day comparison.
- **Tie residuals to liquidity.** A 0.30 vol-point residual on a strike that trades USD 10M of vega daily is much more expensive than the same residual on a strike that trades zero. Overlay a liquidity layer on the heatmap (e.g., shade out illiquid cells) so the eye is drawn to the residuals that *cost money*.

### Pitfalls and How to Avoid Them

- **Acting on a single day.** One bad heatmap is one data point. Confirm persistence (≥ 3 days) before pushing for a model change. The exception is L4-emergency cells where the residual exceeds an absolute trading limit.
- **Confusing bias with mis-quotation.** If a single cell is dramatically off, check the *input* quote first. A bad mid-price, a stale broker, or a fat-finger error will show up as a model residual. Always validate the data before blaming the model.
- **Reading aggregate RMSE without the heatmap.** RMSE smooths over location. A model with RMSE 0.30 and uniformly distributed residuals is fine; a model with RMSE 0.30 driven by a single -1.5 cell is broken in one region. The two are indistinguishable from the metric alone.
- **No persistence threshold.** Reacting to every daily blip burns goodwill, fills the desk with false alarms, and ultimately the desk mutes you. Wait three days; the canonical patterns persist.

### Interview-Ready Summary

- "Read the heatmap before the metric. RMSE is location-free; the heatmap tells you where the error lives."
- "Five archetypal Heston-residual patterns: wing-miss, term-miss, smirk-drift, ATM-bias, weekend-gap. Each maps to a specific root cause and prescription."
- "Gradient direction names the missing feature. Wings worse than body → need jumps or LSV. Short worse than long → mean-reversion miscalibrated."
- "Persistence over ≥ 3 days separates bias from noise. Single-day blips are confirmed before action."
- "Maintain the residual library. The cell-by-cell time series is itself a parameter you can apply z-score / CUSUM to."

---

<a id="exercise-7"></a>

## Exercise 7: PSI Drift Detection for Model Outputs (see 27.3.4)

### Problem

Implement a Population Stability Index (PSI) drift detector for the production Heston model's output distribution. Define PSI mathematically (with correct handling of small bin counts), write a clean Python implementation, simulate a baseline-vs-current distribution that shifts gradually, interpret the standard zones (PSI < 0.10 stable, 0.10–0.25 watch, ≥ 0.25 significant shift), and demonstrate the alerting and rollback triggers.

### Conceptual Framework: The Senior Quant's Perspective

PSI lives at the boundary between machine learning monitoring and quant model monitoring, and many quant teams under-use it. The intuition is simple: bucket the model's outputs (or inputs) into bins, compare today's bin proportions to a baseline, and roll up the differences into a single scalar. The scalar grows as the distributions drift apart. The thresholds are conventions, calibrated by decades of credit-risk practice (PSI was popularized in retail credit scoring), and translate roughly as: < 0.10 = essentially unchanged, 0.10–0.25 = worth a look, ≥ 0.25 = the world has changed.

**Why PSI is the right tool for the job.**

For a Heston model in production, you want a quick health check on the *distribution* of outputs, not just point metrics. RMSE is one number; PSI compares an entire distribution. If the model is asked to price 2,000 options today and the resulting price distribution has materially shifted relative to a six-month baseline, that is a signal that *something* has changed — and the something could be market regime (legitimate), input data (concerning), or model behavior (suspicious). PSI does not tell you *which* of these is true; it tells you that the question is worth asking.

**Why the thresholds matter.**

The standard PSI cutoffs (0.10, 0.25) come from retail credit scorecards but transfer cleanly to most monitoring use cases. They are not absolute: in highly volatile domains (commodities, energy, emerging-markets FX), legitimate PSI levels are higher and you should re-calibrate by running PSI on historical regime-stable periods to learn what "normal" looks like in your domain. In the SPX options world, PSI > 0.15 sustained over a week is unusual outside of stress windows.

**Production reality check.**

PSI is cheap to compute, easy to explain to non-quants, and stable enough to publish on a daily dashboard. Its main failure modes are: bin-design sensitivity (if your bins are too narrow or aligned with a market feature, PSI is noisy), small-bin sensitivity (a single bin with two observations dominates the score), and the inability to distinguish "good" drift (market regime shift you should follow) from "bad" drift (model breakdown you should investigate). The right posture is to use PSI as a *trigger* — when it crosses a threshold, you investigate; you do not auto-rollback unless multiple signals converge.

### Solution

#### Step 1: PSI mathematical definition

Partition the support of the random variable into $K$ bins. Let $e_k$ be the **expected** (baseline) proportion of observations in bin $k$, and $o_k$ be the **observed** (current) proportion in bin $k$, with $\sum_k e_k = \sum_k o_k = 1$.

$$
\mathrm{PSI} = \sum_{k=1}^{K} (o_k - e_k) \ln \frac{o_k}{e_k}
$$

This is symmetric and always non-negative: each term $(o_k - e_k)\ln(o_k/e_k)$ is non-negative because $\ln(o_k/e_k)$ shares its sign with $(o_k - e_k)$ — both are positive when $o_k \gt e_k$ and both are negative when $o_k \lt e_k$ — so the product is $\ge 0$ in every bin. PSI is therefore a sum of non-negatives, with PSI = 0 iff $o_k = e_k$ for all $k$. PSI grows as the distributions diverge.

**Relation to KL.** PSI is closely related to the symmetric Kullback-Leibler divergence:

$$
\mathrm{PSI} = D_{KL}(o \Vert e) + D_{KL}(e \Vert o)
$$

(this is Jeffreys divergence). So PSI is a smooth, well-understood statistical distance.

**Bin handling.** Two issues need attention:
1. **Empty bins:** if any $o_k = 0$ or $e_k = 0$, the log blows up. The standard fix is to floor proportions at a small $\epsilon$ (typically $\epsilon = 10^{-4}$ or $\epsilon = 0.5/N$ where $N$ is the sample size).
2. **Bin choice:** the standard is $K = 10$ equal-frequency bins on the baseline distribution. Equal-frequency (not equal-width) ensures each baseline bin has roughly the same statistical weight, which makes PSI more robust to outliers and to skewed distributions.

#### Step 2: Standard zone interpretation

| PSI range | Interpretation | Standard action |
| --------- | -------------- | --------------- |
| PSI < 0.10 | No material drift | Log, continue normal operation |
| 0.10 ≤ PSI < 0.25 | Some drift — investigate root cause | Yellow flag, email model risk team, dig into per-bin contributions |
| PSI ≥ 0.25 | Significant drift — action required | Red flag, freeze decisions that rely on the model output, root-cause investigation within 4 hours |

These thresholds are conventions widely used in credit scoring (e.g., Siddiqi 2006). They have proven robust across many domains but should be re-calibrated for highly volatile asset classes.

#### Step 3: Runnable Python implementation

```python
# Population Stability Index (PSI) for Heston model output monitoring.
# Includes correct bin construction, empty-bin handling, and per-bin
# contribution breakdown to explain *why* PSI moved.

import numpy as np
import pandas as pd


def psi_decomposition(baseline: np.ndarray, current: np.ndarray,
                      n_bins: int = 10, eps: float = 1e-4):
    """
    Compute PSI between baseline and current distributions.

    Parameters
    ----------
    baseline : 1D array of baseline observations
    current  : 1D array of current observations
    n_bins   : number of equal-frequency bins on the baseline (default 10)
    eps      : floor for proportions to avoid log(0); the right value
               depends on sample size; for n ≈ 1000, eps = 1e-3 is also fine

    Returns
    -------
    psi_total : scalar PSI value
    contrib_df : per-bin contribution dataframe (helpful for diagnosis)
    """
    # Quantile-based bin edges from baseline.
    # Use unique edges to guard against ties producing zero-width bins.
    q = np.linspace(0, 1, n_bins + 1)
    edges = np.unique(np.quantile(baseline, q))
    if len(edges) < 2:
        raise ValueError("baseline has too few unique values for binning")

    # Open the lower edge and close the upper so all observations land in bins.
    edges[0]  = -np.inf
    edges[-1] = +np.inf

    # Bin counts → proportions.
    b_counts, _ = np.histogram(baseline, bins=edges)
    c_counts, _ = np.histogram(current,  bins=edges)

    b_prop = b_counts / b_counts.sum()
    c_prop = c_counts / c_counts.sum()

    # Floor empty bins, then renormalize so proportions still sum to 1.
    b_prop = np.where(b_prop < eps, eps, b_prop); b_prop = b_prop / b_prop.sum()
    c_prop = np.where(c_prop < eps, eps, c_prop); c_prop = c_prop / c_prop.sum()

    # Per-bin contribution.
    contrib = (c_prop - b_prop) * np.log(c_prop / b_prop)
    psi_total = float(contrib.sum())

    contrib_df = pd.DataFrame({
        "bin":     np.arange(1, len(b_prop) + 1),
        "edge_lo": edges[:-1],
        "edge_hi": edges[1:],
        "baseline_pct": b_prop * 100,
        "current_pct":  c_prop * 100,
        "contribution": contrib,
    })
    return psi_total, contrib_df


def psi_zone(psi: float) -> str:
    if psi < 0.10:   return "stable"
    if psi < 0.25:   return "watch"
    return "shift"


# ------- Demonstration: a baseline + drifting current distribution -------
rng = np.random.default_rng(7)

# Baseline: 6 months of Heston model outputs (e.g., daily ATM 30D implied vol).
# Calibrated to mean ~ 19%, std ~ 2 vol points, mildly fat tails.
n_base = 6 * 21 * 50  # ~6 months × 21 trading days × 50 strikes per day
baseline = rng.normal(loc=0.19, scale=0.020, size=n_base) + \
           rng.standard_t(df=8, size=n_base) * 0.003

# Day-by-day current distributions: start identical, then gradually drift up
# and develop a heavier right tail (simulating a vol regime shift).
def simulate_current(day_index: int, n: int = 1000) -> np.ndarray:
    drift_amount = 0.0005 * day_index    # mean drift in vol points per day
    tail_scale   = 1.0 + 0.005 * day_index  # tail thickening per day
    x = rng.normal(loc=0.19 + drift_amount, scale=0.020, size=n)
    x += rng.standard_t(df=8, size=n) * 0.003 * tail_scale
    return x


# Run PSI daily for 60 days and watch it grow.
# Cache each day's sample so we can re-inspect a high-PSI day without
# advancing the RNG (otherwise the printed PSI would differ from the
# recorded one for that day).
rows = []
samples = {}
contribs = {}
for d in range(60):
    cur = simulate_current(d)
    samples[d] = cur
    p, contrib = psi_decomposition(baseline, cur, n_bins=10)
    contribs[d] = contrib
    rows.append({"day": d, "psi": p, "zone": psi_zone(p)})

psi_ts = pd.DataFrame(rows)
print(psi_ts.head(15).round(4))
print("...")
print(psi_ts.tail(15).round(4))

watch_rows = psi_ts[psi_ts.zone == "watch"]
shift_rows = psi_ts[psi_ts.zone == "shift"]
print("\nFirst day with watch zone:",
      watch_rows.iloc[0].to_dict() if not watch_rows.empty else "never reached")
print("First day with shift zone:",
      shift_rows.iloc[0].to_dict() if not shift_rows.empty else "never reached")

# Inspect the per-bin contribution on a high-PSI day to see *why*.
# Use the cached sample/contrib so the printed PSI matches the loop's record.
if not shift_rows.empty:
    high_psi_day = int(shift_rows.iloc[0]["day"])
    p = float(psi_ts.loc[psi_ts.day == high_psi_day, "psi"].iloc[0])
    contrib = contribs[high_psi_day]
    print(f"\nPer-bin contribution at day {high_psi_day} (PSI = {p:.3f}):")
    print(contrib.round(4))
```

**Expected output sketch:**

- Around day 0-15, PSI hovers near 0.01-0.05 — *stable* zone.
- Around day 20-40, PSI grows into 0.10-0.20 — *watch* zone.
- Around day 45-60, PSI exceeds 0.25 — *shift* zone, action required.
- The per-bin contribution table will show the right-tail bins contributing most of the PSI: the tail has gotten heavier, which is the kind of drift you want to know about because it inflates tail-risk estimates and rich exotic prices.

#### Step 4: Alerting and rollback triggers

A PSI-driven alerting and rollback workflow has three layers:

**Layer 1 — Daily PSI watch.**
- PSI < 0.10 every day for ≥ 30 days: model is healthy, no action.
- PSI crosses 0.10 for the first time in 30 days: yellow flag, model risk team investigates. Inspect per-bin contributions to identify which slice of the output distribution shifted.
- PSI ≥ 0.10 for ≥ 5 consecutive days: escalate to L2 — recalibration mandatory before next trading day, even if PSI is below 0.25.

**Layer 2 — Per-bin alerting.**
- A single bin contributing more than 0.05 to PSI deserves its own line: that bin's proportion has shifted dramatically, even if the aggregate PSI is small.
- The top-3 bin contributions go into the daily monitoring report. Examiners ask for this decomposition.

**Layer 3 — Rollback trigger.**

Rollback is the nuclear option. Do not auto-rollback on PSI alone — PSI > 0.25 frequently indicates a real and *legitimate* market regime shift (e.g., the surface moved during a stress episode), and rolling back to a baseline model in that case would inflict more damage than letting the current calibration ride. Require a *combination* of signals before rollback:

```
ROLLBACK TRIGGER (any one of these):

  1. PSI ≥ 0.25 AND
     parameter-stability monitor (Ex 5) firing L3 on ≥ 2 parameters AND
     residual RMSE (Ex 4) > 95th percentile of historical

  2. PSI ≥ 0.40 (extreme distribution shift) AND
     parameter-stability monitor firing L3 on any parameter

  3. PSI ≥ 0.10 AND
     a documented data-pipeline failure has occurred today
     (the input data was wrong, so the model output is unreliable)

  4. Manual override by model risk head with rationale logged.
```

The conjunction is critical: PSI alone can be noisy; parameters alone can be noisy; residuals alone can be noisy. Three monitors agreeing is signal.

#### Step 5: Sample alert message

```
[CRITICAL] Heston output PSI = 0.31 (zone: SHIFT)
  Date: 2025-04-15
  Baseline window: 2024-09-01 to 2025-02-28 (6 months)
  Current window:  2025-04-14 to 2025-04-15 (2 days)
  Top contributing bins:
    Bin 10 (IV > 0.235):  baseline 4.2% → current 14.2%  contrib 0.122
    Bin  1 (IV < 0.158):  baseline 4.5% → current  0.6%  contrib 0.079
    Bin  9 (0.218 - 0.235): baseline 5.8% → current 10.4%  contrib 0.027
  Cross-checks:
    Parameter z-scores: σ z=3.4 (CRITICAL), v0 z=3.2 (CRITICAL)
    Residual RMSE today: 0.52 vol pts (98th percentile)
  Recommendation: rollback trigger met (criterion 1).
    Suspending current calibration. Reverting to 2025-04-10 parameters.
    Manual review by model risk head required before re-enabling.
```

### ASCII Diagram: Before/After Distribution and PSI Decomposition

```
BASELINE (6 months) vs CURRENT (day 50): density histograms

                          ★ = baseline    ☆ = current
                              both normalized to height
              IV (vol points, fraction)
        0.13   0.15   0.17   0.19   0.21   0.23   0.25
   ─────┼──────┼──────┼──────┼──────┼──────┼──────┼─────
        │      │      │   ★★★★★★★    │     │     │
        │      │   ★★★│★★★ ★★★★★★   ★      │     │
        │   ★★★│★★★★★ │   ★★★★★★    │      │     │
   ★    │★★★★★★│★★★★★ │ ★★★★★★★★★   │      │     │   BASELINE
   ★★★★★★★★★★★│      │              │      │     │
   ─────┴──────┴──────┴──────┴──────┴──────┴──────┴─────
                              shift right + thicker right tail
   ─────┬──────┬──────┬──────┬──────┬──────┬──────┬─────
        │      │      │      │ ☆☆☆☆☆☆☆☆☆☆☆ │     │
        │      │      │  ☆☆☆☆│☆☆☆☆☆ ☆☆☆☆☆☆☆     │
        │      │      │  ☆☆☆☆│☆☆☆☆☆ ☆☆☆☆☆☆☆☆☆☆☆☆ │   CURRENT
   ☆    │      │    ☆ │☆☆☆☆☆ │☆☆☆☆☆ ☆☆☆☆☆☆☆☆☆☆☆☆☆☆
   ─────┴──────┴──────┴──────┴──────┴──────┴──────┴─────

PER-BIN CONTRIBUTION (PSI = 0.31)

   bin  range            base%   cur%   contrib
   ─────────────────────────────────────────────
    1   IV < 0.158        4.5%    0.6%   +0.079  ← left tail emptied
    2   0.158-0.171       9.5%    5.2%   +0.026
    3   0.171-0.178      11.5%    7.7%   +0.015
    4   0.178-0.184      14.7%   10.5%   +0.014
    5   0.184-0.190      15.6%   12.6%   +0.006
    6   0.190-0.196      14.4%   13.5%   +0.001  ← unchanged
    7   0.196-0.202      11.9%   12.7%   +0.001
    8   0.202-0.218       7.9%   12.6%   +0.022  ← right body filled
    9   0.218-0.235       5.8%   10.4%   +0.027  ← right shoulder rose
   10   IV > 0.235        4.2%   14.2%   +0.122  ← right TAIL  exploded
   ─────────────────────────────────────────────
                            TOTAL  PSI = 0.313   ← in SHIFT zone

Diagnosis: the entire distribution has shifted right and the right tail has
   thickened. This is a vol-regime shift (rising vols, fatter upside). Cross-
   check with the σ z-score (which is also firing L3) and the residual RMSE.
   If both agree: this is a legitimate market move. If they disagree, suspect
   a data-pipeline issue.
```

### Production Notes

- **Choose your baseline carefully.** A 6-month baseline is a common default but it is not sacred. If your business operates in regimes (e.g., low-vol summers, high-vol fall earnings seasons), a fixed-window baseline will produce a seasonal PSI signal that has nothing to do with model health. Either use a regime-conditioned baseline or document the expected seasonality so the consumer of the monitor does not over-react.
- **Always look at per-bin contributions.** The aggregate PSI tells you *that* something shifted; the contributions tell you *what*. A right-tail shift, a left-tail shift, and a body-shift all show up at PSI = 0.30, but they have completely different operational implications.
- **Sample size matters.** PSI on n = 50 observations is noisy and frequently above 0.10 even when nothing has changed. Most production PSI monitors require n ≥ 500 observations before reporting; for smaller samples, use a wider window or aggregate over days.
- **PSI on inputs as well as outputs.** A model that is unchanged but whose inputs have shifted is producing different outputs because the world has changed, not because the model has broken. Run PSI on the input distribution in parallel; if input PSI is high and output PSI is comparable, this is regime shift. If input PSI is low and output PSI is high, the model itself has drifted — that is the dangerous case.
- **Persistence again.** A single day with PSI = 0.28 is one observation. Three days with PSI ≥ 0.25 is signal. The same persistence discipline that governs residual heatmap reading governs PSI alerts.

### Pitfalls and How to Avoid Them

- **Empty bins.** If a bin has zero observations in the current window, PSI becomes infinite. Always floor proportions at a small $\epsilon$ and renormalize. Many open-source PSI implementations get this wrong silently.
- **Bin design tied to a market feature.** If your bins happen to align with a round-number strike-bucket boundary or a regulatory threshold, normal market movement crossing that boundary inflates PSI without anything having changed. Use equal-frequency baseline bins and you avoid this by construction.
- **PSI alone as a rollback trigger.** PSI is a *signal*, not a *decision*. Rollback on PSI alone will fire during legitimate regime shifts and inflict gratuitous damage. Require multi-signal confirmation.
- **Comparing today to yesterday rather than to a baseline.** PSI is most powerful as a *baseline-vs-current* comparison. A day-over-day PSI is noisy and will report drift continuously during any volatile period.
- **Forgetting the input PSI.** Output PSI without input PSI is unreadable. Always run both; the comparison of the two tells you whether the world changed or the model changed.

### Interview-Ready Summary

- "PSI is a single-number summary of how much the model's output distribution has drifted from a baseline. < 0.10 stable, 0.10-0.25 watch, ≥ 0.25 act."
- "Implementation: equal-frequency bins on the baseline, floor empty bins at epsilon, renormalize. The per-bin contributions tell you *which* part of the distribution shifted."
- "Run PSI on inputs and outputs in parallel. Output PSI high + input PSI high = regime shift. Output high + input low = model breakdown."
- "Never auto-rollback on PSI alone. Require parameter z-score firing AND residual percentile in the tail AND PSI in shift zone before invoking rollback."
- "PSI is Jeffreys divergence in disguise. Same math, more pragmatic packaging for monitoring dashboards."

---

## References

The following corpus references support the technical claims in these solutions. Citations link to specific section/heading names in the indexed books.

- **Heston model & Feller condition** — Tools for Computational Finance (Algorithm 3.5, "3.3.1 Positivity"); also *Mathematical Modeling and Computation in Finance* (Oosterlee), section "Properties of the CIR process," and *Computational Methods in Finance* (Hirsa), section "4.7.1 Heston Stochastic Volatility Model." All three confirm the Feller condition $2\kappa\theta \ge \sigma^2$ guarantees variance positivity in the CIR/Heston variance process; Feller (1951) and Cox-Ingersoll-Ross (1985) are the primary references.
- **Heston risk-neutral dynamics and PDE** — *Introduction to Stochastic Differential Equations for Finance*, Section 7.1 ("Hedging and Pricing"), Example 7.1.1 (the Heston Model under the equivalent martingale measure $\mathbb{Q}$) and Section 7.2 (Monte Carlo sampling for the Heston Model with implicit Euler-Maruyama and the Feller condition guaranteeing a real discriminant).
- **CUSUM for parameter stability** — Diebold, *Elements of Forecasting*, Chapter 10 ("Forecast Evaluation"). The chapter defines the CUSUM statistic for standardized recursive residuals (sum of iid N(0,1) variables under the null) and shows the visual signature of parameter instability — the CUSUM crossing its 95% probability bounds at the change-point. Concepts for Review in the "Bibliographical and Computational Notes" section lists CUSUM and parameter instability as core diagnostics.
- **PSI and zone thresholds** — Industry convention from credit scoring (Siddiqi 2006, *Credit Risk Scorecards*; not in this corpus index but widely used in production model monitoring). The chapter text (Section 27.3.4) confirms the PSI formula and the standard thresholds (PSI < 0.10 / 0.10–0.25 / ≥ 0.25); the Jeffreys-divergence relation comes from standard information-theory references.
- **SR 11-7 / OCC 2011-12 and BCBS 239** — Federal Reserve & OCC (2011), *Supervisory Guidance on Model Risk Management*, and Basel Committee on Banking Supervision (2013), *BCBS 239*. These provide the regulatory framing for model validation, parameter monitoring, and incident response; cited for context only.
- **Heston (1993) and Gatheral (2006)** — Heston, "A Closed-Form Solution for Options with Stochastic Volatility with Applications to Bond and Currency Options" (Review of Financial Studies); Gatheral, *The Volatility Surface: A Practitioner's Guide*. These establish the SPX-relevance of Heston and document that calibrations routinely violate Feller in practice.

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part C →](ch27_solutions_c.md) | [Part D →](ch27_solutions_d.md)**
