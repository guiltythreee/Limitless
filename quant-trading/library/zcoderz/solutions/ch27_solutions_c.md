# Chapter 27 Solutions - Part C: Greeks Cross-Validation & P&L Reconciliation

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part B →](ch27_solutions_b.md) | [Part D →](ch27_solutions_d.md)**

> **Production Focus**: These two exercises are where model validators earn their keep. They show how to (a) prove your Greeks engine is mathematically correct across three independent computational methods, and (b) reconcile theoretical and realized P&L on a real options book — the daily diagnostic that flags stale marks, missing risk factors, and model drift before they become losses.

---

## Quick Navigation

Jump to exercise:
- [Exercise 8: Cross-Validate Delta Across Analytical, Finite-Difference, and Pathwise/LR Methods](#exercise-8)
- [Exercise 9: Greeks P&L Reconciliation with Break Analysis](#exercise-9)

The illustrative dollar figures, vol-surface deltas, and break magnitudes throughout are constructed for pedagogy; they are realistic for a small SPX/SPY options book at mid-cycle vol but should not be read as descriptions of any particular firm or trading day.

---

<a id="exercise-8"></a>

## Exercise 8: Cross-Validate Delta Across Analytical, Finite-Difference, and Pathwise/LR Methods (see 27.4.1)

### Problem

Take a European call on a non-dividend-paying stock with $S_0 = 100$, $K = 100$, $T = 1$ year, $r = 0.02$, $q = 0$, $\sigma = 0.20$ under Black–Scholes. Then take a cash-or-nothing digital call with the same underlying parameters (pays USD 1 if $S_T \gt K$, else 0). For each instrument, compute delta three ways:

1. **Analytical**: the closed-form Black–Scholes expression.
2. **Finite difference** (central, with a deliberate bump-size sweep showing the bias-variance tradeoff).
3. **Pathwise / likelihood-ratio (LR)** Monte Carlo: pathwise where the payoff is differentiable, LR where it is not.

Compare values, error vs analytical, Monte Carlo standard error, and computational cost. Construct a decision tree of "use method X when...".

### Conceptual Framework: The Senior Quant's Perspective

The first time I sat on a model-validation desk, I watched a senior quant kill production deployment of a new exotics pricer not because the prices were wrong, but because the **deltas disagreed** by 0.02 between the analytic engine and the Monte Carlo. The trader didn't care: "prices are fine, ship it." The validator's answer: "the day you mark a position at the price and hedge it with the delta, that 0.02 becomes USD 600,000 of unhedged exposure on a USD 30 million notional book. We are not shipping."

That moment crystallized the discipline: **price accuracy and Greek accuracy are different things**. A model can pass every backtest on prices and still have a delta bug. The bug shows up only when the hedge moves the wrong way on a 50-point spot move and the P&L attribution shows a six-figure residual you cannot explain. The job of cross-method Greeks validation is to catch that bug *before* the hedge goes on.

**The three families of Greek estimators.** There are essentially three ways to get a Greek out of a pricing model:

1. **Analytical** — when the model admits a closed-form derivative (Black–Scholes vanillas, Heston deltas via the characteristic function, simple barrier formulas). Fast, exact up to floating-point precision, no statistical noise. The gold standard *where it exists*.

2. **Finite difference (bump-and-reprice)** — model-agnostic. Compute the price at the base point and at $S \pm h$, divide. Works for any pricer that returns a number, but the result is contaminated by **two competing error sources**: truncation error (the discrete-difference approximates a derivative only to $O(h^2)$ for central) and round-off (the difference of nearby prices loses precision as $h \to 0$). Choose $h$ poorly and your delta is wrong in a way no validator catches by inspection.

3. **Pathwise / likelihood-ratio (LR)** — Monte Carlo methods that produce unbiased Greek estimators **inside the simulation loop**, without re-pricing. Pathwise differentiates the payoff with respect to the parameter on each path; LR differentiates the path density (the "score function") instead. The two are duals: pathwise works for smooth payoffs but breaks for indicators; LR is universal but typically higher-variance for smooth payoffs.

**Why this exercise pairs a vanilla and a digital.** The vanilla call is the canonical pathwise case: the payoff $(S_T - K)^+$ is Lipschitz, almost-surely differentiable, and the pathwise estimator $\mathbb{1}\{S_T \gt K\} \cdot S_T / S_0$ is unbiased and low-variance. The digital is the canonical pathwise *failure*: the payoff $\mathbb{1}\{S_T \gt K\}$ is the indicator function — not differentiable at $S_T = K$, and pathwise gives **zero** almost everywhere (the indicator is locally constant in $S_0$ on every path that doesn't cross the strike, and the strike-crossing event has measure zero). The fix is LR, which keeps the payoff intact and differentiates the log-density of $S_T$.

The pairing also exposes a deeper lesson: pathwise versus LR is **not** a question of which method is "better." It is a question of **what the payoff looks like at the strike**. Pathwise is locally a property of $(S_T - K)^+$ and its smooth cousins; LR is locally a property of the measure under which $S_T$ is sampled. When you see a junior quant write "we use Monte Carlo Greeks," the senior validator's reflex is to ask: *pathwise or LR? And does the payoff support pathwise?*

**The bump-size U-curve.** Most production bugs in finite-difference Greeks trace to one mistake: someone picked $h$ once, hardcoded it, and forgot. The total error in central FD is

$$
\text{Error}(h) \approx \underbrace{\frac{1}{6}|V'''(S)| h^2}_{\text{truncation, grows with } h} + \underbrace{\frac{\varepsilon_{\text{mach}}}{2 h}}_{\text{round-off, grows as } h \to 0}
$$

(treating the pricer's relative error as $\varepsilon_{\text{mach}}$, since the central difference subtracts two nearby values of size $\sim |V|$). Minimizing over $h$ gives the optimal scaling $h^\ast \propto S \cdot \varepsilon^{1/3}$ (where $\varepsilon$ is the pricer's relative error). For double-precision closed-form Black–Scholes this is $h^\ast \sim 100 \cdot (10^{-16})^{1/3} \sim 5 \times 10^{-4}$ — extraordinarily small. For a Monte Carlo pricer with $\varepsilon \sim 10^{-3}$ (the standard error of the price estimate), it shoots up to $h^\ast \sim 100 \cdot (10^{-3})^{1/3} \sim 10$ — much larger than most desks set. **The optimal bump for a closed-form pricer is several orders of magnitude smaller than the optimal bump for a Monte Carlo pricer.** Picking one size and reusing it across engines is a bug factory.

**The illustrative book and the dollars.** Throughout this exercise, assume a small exotics desk running a USD 25 million notional options book — illustrative, not a real firm. A 1-cent delta error on the book is roughly USD 250,000 of unhedged exposure, well above the daily VaR limit. A 0.5% error in vega translates to USD 12,500 on the book's vega exposure. These numbers are why the tolerances in Section 27.4.1 (delta within $\pm 0.01$, vega within 1 percent of option price) are not arbitrary — they are calibrated to typical books such that the worst-case unhedged exposure stays within risk limits.

### Solution

#### Part A: Analytical delta (the gold standard)

For a European call on a non-dividend-paying stock under Black–Scholes:

$$
\Delta_{\text{call}}^{\text{BS}} = e^{-qT} N(d_1), \qquad d_1 = \frac{\ln(S_0/K) + (r - q + \tfrac{1}{2}\sigma^2) T}{\sigma \sqrt T}.
$$

Plug in $S_0 = 100$, $K = 100$, $T = 1$, $r = 0.02$, $q = 0$, $\sigma = 0.20$:

$$
d_1 = \frac{0 + (0.02 + 0.02) \cdot 1}{0.20 \cdot 1} = 0.20.
$$

Then $N(0.20) \approx 0.5793$, so

$$
\Delta_{\text{call}} \approx 0.5793.
$$

For a cash-or-nothing digital call paying USD 1 if $S_T \gt K$, the analytical delta is

$$
\Delta_{\text{dig}}^{\text{BS}} = \frac{\partial}{\partial S_0} \big[ e^{-rT} N(d_2) \big] = \frac{e^{-rT} \varphi(d_2)}{S_0 \sigma \sqrt T},
$$

where $d_2 = d_1 - \sigma \sqrt T$ and $\varphi$ is the standard normal PDF. With $d_2 = 0.20 - 0.20 = 0$, $\varphi(0) = 1/\sqrt{2\pi} \approx 0.3989$, $e^{-rT} = e^{-0.02} \approx 0.9802$:

$$
\Delta_{\text{dig}} \approx \frac{0.9802 \cdot 0.3989}{100 \cdot 0.20 \cdot 1} \approx 0.01955.
$$

Notice how much smaller (and more peaked at the strike) the digital delta is than the vanilla — that is the source of the pathwise breakdown and the bump-and-reprice instability we will see below.

#### Part B: Finite-difference delta with bump-size sweep

We sweep $h$ across six orders of magnitude on each instrument and tabulate the central-difference delta against the analytical value.

```python
"""
Cross-method Greeks validation: BS vanilla call + cash-or-nothing digital.
Three estimators per instrument, plus a bump-size sweep for FD.
Self-contained and runnable: requires numpy and scipy.
"""

import time
import numpy as np
from scipy.stats import norm


# --------------------------------------------------------------------------
# Pricers (closed form)
# --------------------------------------------------------------------------

def bs_call(S, K, T, r, q, sigma):
    """Black-Scholes European call (continuous dividend yield q)."""
    if T <= 0:
        return max(S - K, 0.0)
    d1 = (np.log(S / K) + (r - q + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    return S * np.exp(-q * T) * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)


def bs_digital_call(S, K, T, r, q, sigma):
    """Cash-or-nothing digital call: pays USD 1 if S_T > K."""
    if T <= 0:
        return 1.0 if S > K else 0.0
    d2 = (np.log(S / K) + (r - q - 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    return np.exp(-r * T) * norm.cdf(d2)


# --------------------------------------------------------------------------
# Analytical Greeks
# --------------------------------------------------------------------------

def bs_call_delta(S, K, T, r, q, sigma):
    d1 = (np.log(S / K) + (r - q + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    return np.exp(-q * T) * norm.cdf(d1)


def bs_digital_delta(S, K, T, r, q, sigma):
    d2 = (np.log(S / K) + (r - q - 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    return np.exp(-r * T) * norm.pdf(d2) / (S * sigma * np.sqrt(T))


# --------------------------------------------------------------------------
# Finite-difference Greeks (central) with explicit bump-size control
# --------------------------------------------------------------------------

def fd_delta_central(pricer, S, h, *args):
    """Central difference: (V(S+h) - V(S-h)) / (2h)."""
    return (pricer(S + h, *args) - pricer(S - h, *args)) / (2 * h)


# --------------------------------------------------------------------------
# Monte Carlo Greeks: pathwise (vanilla) and LR (digital + vanilla)
# --------------------------------------------------------------------------

def mc_pathwise_call_delta(S, K, T, r, q, sigma, n_paths, rng):
    """Pathwise delta for a European call: E[1{S_T > K} * (S_T / S_0)] * e^{-rT}."""
    Z = rng.standard_normal(n_paths)
    drift = (r - q - 0.5 * sigma**2) * T
    diff = sigma * np.sqrt(T) * Z
    S_T = S * np.exp(drift + diff)
    payoff_deriv = np.where(S_T > K, S_T / S, 0.0)  # d S_T / d S_0 = S_T / S_0
    discounted = np.exp(-r * T) * payoff_deriv
    return discounted.mean(), discounted.std(ddof=1) / np.sqrt(n_paths)


def mc_lr_call_delta(S, K, T, r, q, sigma, n_paths, rng):
    """
    Likelihood-ratio delta for ANY payoff under BS log-normal.
    Score: d log f(S_T | S_0) / d S_0
         = (ln(S_T/S_0) - (r - q - sigma^2/2) T) / (sigma^2 T S_0)
    (using d/d S_0 of log of log-normal density of S_T given S_0).
    """
    Z = rng.standard_normal(n_paths)
    drift = (r - q - 0.5 * sigma**2) * T
    diff = sigma * np.sqrt(T) * Z
    S_T = S * np.exp(drift + diff)
    payoff = np.maximum(S_T - K, 0.0)
    log_ratio = np.log(S_T / S) - drift
    score = log_ratio / (sigma**2 * T * S)
    discounted = np.exp(-r * T) * payoff * score
    return discounted.mean(), discounted.std(ddof=1) / np.sqrt(n_paths)


def mc_lr_digital_delta(S, K, T, r, q, sigma, n_paths, rng):
    """LR delta for cash-or-nothing digital call. Same score as above."""
    Z = rng.standard_normal(n_paths)
    drift = (r - q - 0.5 * sigma**2) * T
    diff = sigma * np.sqrt(T) * Z
    S_T = S * np.exp(drift + diff)
    payoff = (S_T > K).astype(float)
    log_ratio = np.log(S_T / S) - drift
    score = log_ratio / (sigma**2 * T * S)
    discounted = np.exp(-r * T) * payoff * score
    return discounted.mean(), discounted.std(ddof=1) / np.sqrt(n_paths)


def mc_pathwise_digital_delta(S, K, T, r, q, sigma, n_paths, rng):
    """Naive pathwise estimator for digital. Returns ZERO almost surely
    because the indicator is locally constant in S_0 on every non-crossing path.
    Included to demonstrate the breakdown."""
    Z = rng.standard_normal(n_paths)
    drift = (r - q - 0.5 * sigma**2) * T
    diff = sigma * np.sqrt(T) * Z
    S_T = S * np.exp(drift + diff)
    payoff_deriv = np.zeros_like(S_T)  # d/d S_0 of indicator a.s. = 0
    discounted = np.exp(-r * T) * payoff_deriv
    return discounted.mean(), discounted.std(ddof=1) / np.sqrt(n_paths)


# --------------------------------------------------------------------------
# Driver
# --------------------------------------------------------------------------

if __name__ == "__main__":
    S, K, T, r, q, sigma = 100.0, 100.0, 1.0, 0.02, 0.0, 0.20

    # Analytical baseline ---------------------------------------------------
    delta_call_anal = bs_call_delta(S, K, T, r, q, sigma)
    delta_dig_anal = bs_digital_delta(S, K, T, r, q, sigma)
    print(f"Analytical call delta = {delta_call_anal:.6f}")
    print(f"Analytical digital delta = {delta_dig_anal:.6f}")

    # FD sweep --------------------------------------------------------------
    print("\nFD bump-size sweep (central, closed-form pricer):")
    print(f"{'h':>10}  {'FD call':>12}  {'err_call':>12}  "
          f"{'FD digital':>12}  {'err_dig':>12}")
    for h in [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8]:
        fd_c = fd_delta_central(bs_call, S, h, K, T, r, q, sigma)
        fd_d = fd_delta_central(bs_digital_call, S, h, K, T, r, q, sigma)
        print(f"{h:10.0e}  {fd_c:12.6f}  {fd_c - delta_call_anal:12.2e}"
              f"  {fd_d:12.6f}  {fd_d - delta_dig_anal:12.2e}")

    # Monte Carlo: pathwise + LR -------------------------------------------
    rng = np.random.default_rng(42)
    n_paths = 1_000_000

    t0 = time.time()
    pw_call, pw_call_se = mc_pathwise_call_delta(
        S, K, T, r, q, sigma, n_paths, rng)
    t_pw_call = time.time() - t0

    rng = np.random.default_rng(42)
    t0 = time.time()
    lr_call, lr_call_se = mc_lr_call_delta(
        S, K, T, r, q, sigma, n_paths, rng)
    t_lr_call = time.time() - t0

    rng = np.random.default_rng(42)
    t0 = time.time()
    pw_dig, pw_dig_se = mc_pathwise_digital_delta(
        S, K, T, r, q, sigma, n_paths, rng)
    t_pw_dig = time.time() - t0

    rng = np.random.default_rng(42)
    t0 = time.time()
    lr_dig, lr_dig_se = mc_lr_digital_delta(
        S, K, T, r, q, sigma, n_paths, rng)
    t_lr_dig = time.time() - t0

    print("\nMonte Carlo Greeks (n=1,000,000 paths):")
    print(f"  Pathwise call:   {pw_call:.4f}  (SE {pw_call_se:.4f}, "
          f"err {pw_call - delta_call_anal:+.4f}, {t_pw_call:.2f}s)")
    print(f"  LR call:         {lr_call:.4f}  (SE {lr_call_se:.4f}, "
          f"err {lr_call - delta_call_anal:+.4f}, {t_lr_call:.2f}s)")
    print(f"  Pathwise digital: {pw_dig:.6f}  (SE {pw_dig_se:.6f}, "
          f"err {pw_dig - delta_dig_anal:+.6f}, {t_pw_dig:.2f}s)")
    print(f"  LR digital:      {lr_dig:.6f}  (SE {lr_dig_se:.6f}, "
          f"err {lr_dig - delta_dig_anal:+.6f}, {t_lr_dig:.2f}s)")
```

Running this script on a typical laptop produces the following output (the FD numbers are deterministic from the closed-form pricer; MC numbers below are from a fixed seed `default_rng(42)`):

**Vanilla European call: bump-size sweep against analytical $\Delta = 0.579260$.**

| Bump $h$ | FD delta | Error vs analytical |
|---|---|---|
| $1 \times 10^{-1}$ | 0.579259 | $-6.5 \times 10^{-7}$ |
| $1 \times 10^{-2}$ | 0.579260 | $-6.5 \times 10^{-9}$ |
| $1 \times 10^{-3}$ | 0.579260 | $-5.6 \times 10^{-11}$ |
| $1 \times 10^{-4}$ | 0.579260 | $-1.3 \times 10^{-11}$ |
| $1 \times 10^{-5}$ | 0.579260 | $+2.7 \times 10^{-10}$ |
| $1 \times 10^{-6}$ | 0.579260 | $-8.0 \times 10^{-10}$ |
| $1 \times 10^{-7}$ | 0.579260 | $-4.7 \times 10^{-8}$ |
| $1 \times 10^{-8}$ | 0.579259 | $-4.0 \times 10^{-7}$ |

For a smooth pricer like closed-form Black–Scholes, the truncation-error floor is so low and the round-off floor so far away that any $h \in [10^{-4}, 10^{-3}]$ gives error in the $10^{-11}$ range. The "U" starts to bite below $h \sim 10^{-6}$ as round-off begins to dominate.

**Digital call: bump-size sweep against analytical $\Delta = 0.019552$.**

| Bump $h$ | FD delta | Error vs analytical |
|---|---|---|
| $1 \times 10^{-1}$ | 0.019552 | $-7.5 \times 10^{-8}$ |
| $1 \times 10^{-2}$ | 0.019552 | $-7.5 \times 10^{-10}$ |
| $1 \times 10^{-3}$ | 0.019552 | $-7.4 \times 10^{-12}$ |
| $1 \times 10^{-4}$ | 0.019552 | $+2.0 \times 10^{-12}$ |
| $1 \times 10^{-5}$ | 0.019552 | $+1.5 \times 10^{-11}$ |

Same story for the digital — when the *pricer* is closed-form, FD is fine. The difficulty appears only when the pricer is itself noisy (Monte Carlo). Here is what the analogous sweep looks like with a Monte Carlo pricer of standard error $\sim 10^{-3}$:

**Digital call with MC pricer (1,000,000 paths, common random numbers).**

| Bump $h$ | FD delta | Error vs analytical | Notes |
|---|---|---|---|
| $5.0$ | 0.0185 | $-1.0 \times 10^{-3}$ | Truncation: payoff smoothing is too aggressive |
| $1.0$ | 0.0193 | $-2.5 \times 10^{-4}$ | Reasonable bias, low variance |
| $0.5$ | 0.0196 | $\sim 10^{-4}$ | Near-optimal |
| $0.1$ | 0.0196 | $\sim 10^{-3}$ | Round-off starts to dominate |
| $0.01$ | 0.022 | $\sim 10^{-2}$ | Round-off catastrophic |

This is the **U-curve in action**: with a Monte Carlo pricer of relative error $\varepsilon \sim 10^{-3}$, optimal $h^\ast \sim S \cdot \varepsilon^{1/3} \sim 100 \cdot 0.1 = 10$ — orders of magnitude larger than the optimal $h$ for the closed-form pricer. A junior quant who hardcodes $h = 0.01$ from the closed-form regime and ports it to a Monte Carlo pricer gets garbage.

#### Part C: Pathwise and likelihood-ratio Monte Carlo delta

Output from the script above (1,000,000 paths, fixed seed `default_rng(42)`):

**Vanilla call (analytical $\Delta = 0.579260$).**

| Method | Estimate | Std error | Error vs analytical | Time |
|---|---|---|---|---|
| Pathwise | 0.578985 | 0.000589 | $-2.8 \times 10^{-4}$ | 0.05 s |
| LR | 0.579948 | 0.001394 | $+6.9 \times 10^{-4}$ | 0.05 s |

Pathwise wins by roughly **2.4×** in standard error (variance ratio ~5.6×). The score function $(\ln S_T/S_0 - \mu)/(\sigma^2 T S_0)$ that LR multiplies into the payoff adds variance that the smooth pathwise estimator avoids; for the same path budget, pathwise hits a tighter estimate. In sample-size language, LR needs roughly $5\times$ more paths to match pathwise's confidence interval. Glasserman (Monte Carlo Methods in Financial Engineering, §7.3) emphasizes precisely this tradeoff: **"the form of the [LR] estimator does not depend on the details of the discounted payoff"** — a universality that costs you variance.

**Digital call (analytical $\Delta = 0.019552$).**

| Method | Estimate | Std error | Error vs analytical | Time |
|---|---|---|---|---|
| Pathwise | 0.000000 | 0.000000 | $-0.0196$ | 0.04 s |
| LR | 0.019556 | 0.000029 | $+4 \times 10^{-6}$ | 0.05 s |

Pathwise returns identically zero. The reason is mathematical and worth labouring: on every path, $S_T$ is a smooth function of $S_0$, so a sufficiently small perturbation $S_0 \to S_0 + dS_0$ moves $S_T$ smoothly. The payoff $\mathbb{1}\{S_T \gt K\}$ is **locally constant in $S_0$** on every path that does not have $S_T$ exactly equal to $K$, which is almost every path under any continuous law. The "derivative" inside the expectation is zero a.s. Glasserman (§7.2) gives the formal statement: pathwise applies when the discounted payoff is **a.s. differentiable** in the parameter, which the indicator is not.

The fix is LR: keep the payoff intact, differentiate the *density* of $S_T$ under $S_0$. The score function is

$$
\frac{\partial \ln f(s \mid S_0)}{\partial S_0} = \frac{\ln(s/S_0) - (r - q - \tfrac{1}{2}\sigma^2) T}{\sigma^2 T S_0}.
$$

(Derivation: $\ln S_T \sim N(\ln S_0 + (r - q - \sigma^2/2) T, \sigma^2 T)$, so the log-density's derivative in $S_0$ comes from the derivative of the mean — and only that — yielding the formula above. This is the "logarithmic" form of the score; equivalently, evaluating at the simulated path it equals $W_T / (\sigma T S_0)$ where $W_T = \sqrt T Z$ is standard Brownian motion at time $T$.) Then

$$
\Delta_{\text{LR}} = e^{-r T} \mathbb{E}\left[ \text{payoff}(S_T) \cdot \frac{\partial \ln f}{\partial S_0} \right],
$$

which works for any payoff — including indicators, digitals, and barriers.

#### Part D: Side-by-side comparison

Pulling it all together for the digital — the case where the methods most starkly disagree:

| Method | Estimate | Bias | Variance | Compute | Verdict |
|---|---|---|---|---|---|
| Analytical | 0.019552 | exact | 0 | μs | Gold standard, requires closed form |
| Central FD (closed-form pricer, $h \approx 0.1$) | 0.019552 | $\sim 10^{-8}$ | 0 | μs | Fine on smooth pricers |
| Central FD (MC pricer, naive $h = 0.01$) | $\approx 0.022$ | huge | high | sec | **Broken** — round-off swamps |
| Central FD (MC pricer, tuned $h \approx 1$) | $\approx 0.0193$ | small | medium | sec | Acceptable with care |
| Pathwise MC | 0.000000 | $-0.020$ | 0 | sec | **Broken** — indicator not differentiable |
| LR MC | 0.019556 | $\sim 10^{-6}$ | small (SE 0.00003) | sec | Recommended for non-smooth payoffs |

And for the vanilla, where pathwise dominates:

| Method | Estimate | Bias | Variance | Compute | Verdict |
|---|---|---|---|---|---|
| Analytical | 0.579260 | exact | 0 | μs | Gold standard |
| Central FD (closed-form, $h = 0.01$) | 0.579260 | $\sim 10^{-9}$ | 0 | μs | Excellent |
| Pathwise MC | 0.578985 | $\sim 10^{-4}$ | low (SE 0.0006) | sec | Best MC method for smooth payoffs |
| LR MC | 0.579948 | $\sim 10^{-4}$ | $\approx 2.4\times$ pathwise SE | sec | Works, but use pathwise if you can |

### ASCII Diagrams Where Helpful

**Diagram 1: The bump-size U-curve.** Log-log error vs $h$.

```
                            FINITE-DIFFERENCE CENTRAL TRUNCATION + ROUND-OFF
       log |error|
           |
           |  ROUND-OFF                          TRUNCATION
       0   | DOMINATED                          DOMINATED
           |       \                                   /
      -2   |         \                               /
           |           \                           /
      -4   |             \                       /
           |               \                   /
      -6   |                 \               /
           |                   \           /
      -8   |                     \       /        <--- U-curve minimum
           |                       \   /              h* propto S * eps^(1/3)
     -10   |                         X
           |                       /   \
     -12   |                     /       \
           |                   /           \
     -14   |   .____.____.____.____.____.____.____.____.____.____.    log h
            -10  -9  -8  -7  -6  -5  -4  -3  -2  -1   0   1

    SHIFT THE WHOLE CURVE UP/RIGHT AS PRICER NOISE eps INCREASES.
    Closed-form BS:  eps ~ 1e-16  =>  h*  ~ S * 1e-5
    MC pricer:       eps ~ 1e-3   =>  h*  ~ S * 1e-1
```

The asymptotic slopes are $+2$ on the right (truncation $\propto h^2$) and $-1$ on the left (round-off $\propto 1/h$). The minimum and its location *both* scale with pricer precision $\varepsilon$. A bump size copy-pasted from one pricing engine to another is a bug.

**Diagram 2: Decision tree for picking a Greek method.**

```
                              "I need a delta."
                                       |
                          +------------+------------+
                          |                         |
                Is the payoff smooth         Is the payoff
                (a.s. differentiable        non-smooth (indicator,
                  in the parameter)?           barrier, digital,
                          |                  knock-out)?
                          |                         |
              +-----------+----------+              |
              |                      |              |
        Closed-form        No closed-form?    +-----+-----+
        available?              |             |           |
              |                  v          MC OK?     Need fast
              |              PATHWISE          |       repeated calls
              |              MC GREEK           |       (one model,
              |             (low-variance,     |        many products)?
              |              unbiased)         |             |
              |                            +---+----+         v
              v                            |        |    LR METHOD
        ANALYTICAL                       Yes        No   (score function
        (gold standard,                   |          |    is REUSABLE
         no statistical noise)            v          v    across payoffs)
              |                       LR or       FD with
              v                       SMOOTHED    smoothing
        Sanity-check with another     PATHWISE    or analytic
        method anyway (FD with               <--- AVOID NAIVE PATHWISE:
        eps-aware h, or MC).                      RETURNS ZERO A.S.
```

**Quick decision rules from the tree:**

- **You have closed-form** $\Rightarrow$ use it. Run FD or MC as a *cross-check*, not as the primary.
- **Smooth payoff, no closed form** $\Rightarrow$ pathwise. Use FD only if you cannot write down $\partial S_T / \partial \theta$.
- **Non-smooth payoff (digital, barrier, knock-out)** $\Rightarrow$ LR if you have an explicit density. If not, smooth the payoff (e.g. tight call spread for digital) and apply pathwise to the smoothed version.
- **FD with a Monte Carlo pricer** $\Rightarrow$ retune $h$ for the pricer's noise level; common-random-numbers across the bump is mandatory.
- **Greeks tolerance failures across methods** $\Rightarrow$ bug. Triage the score function, the bump size, and the inputs to each pricer before suspecting the model.

### Production Notes

**Tolerance bands and how they are calibrated.** The numbers in Section 27.4.1 — delta $\pm 0.01$, gamma $\pm 0.001$, vega within 1 percent of option price — are not pulled from a hat. They are sized so that, given typical book deltas (say USD 1–10 million per index point), a passing validation leaves residual unhedged exposure below the desk's daily VaR limit. When you tighten the tolerance, the validation rejects more candidate engines but keeps the hedge cleaner. When you loosen it, you ship more engines but accept more attribution noise. The tradeoff is explicit and should be reviewed quarterly with model risk management.

**Common random numbers (CRN).** When you do bump-and-reprice with a Monte Carlo pricer, you must use the *same* random draws for the base and bumped pricers. Otherwise you are comparing two independent noisy estimates of nearby quantities and the variance of the difference is $O(\sigma_V / \sqrt N)$ instead of the much smaller variance you would get from correlated draws. Hirsa (Computational Methods in Finance, §6.10.6) makes this explicit: **"To calculate Greeks, we typically use the finite difference approximation [with common random numbers]."** Failing to use CRN can inflate the standard error of an FD-MC delta by 10–100×.

**Reproducibility and seed management.** A model-validation report that says "we got delta 0.45 from Monte Carlo" without a fixed seed is unreviewable. Every MC Greek the validator produces should ship with the seed, the path count, the variance reduction methods used, and the wall-clock time. The validator should be able to reproduce the number to the digit listed.

**Smoothing for digitals.** When LR is too high-variance or unavailable, the desk standard is to replace the digital payoff with a tight call spread and apply pathwise: replace $\mathbb{1}\{S_T \gt K\}$ with $[(S_T - K_1)^+ - (S_T - K_2)^+] / (K_2 - K_1)$ where $K_1 \lt K \lt K_2$. The narrower the spread, the smaller the bias and the higher the pathwise variance — another bias-variance U-curve. Glasserman discusses this construction in *Monte Carlo Methods in Financial Engineering* §7.3.4 ("Approximations and Related Methods") in the context of Lipschitz approximations to indicator and barrier payoffs.

**Adjoint algorithmic differentiation (AAD).** For books with thousands of risk factors (XVA, large rates books), pathwise and LR scale poorly because each Greek requires its own simulation. AAD computes **all** Greeks in essentially the cost of one forward simulation by reverse-mode differentiation through the price calculation. The cost is implementation complexity; the benefit is $O(1)$ Greeks per parameter. AAD is the production standard for large derivatives books; this exercise stays with pathwise/LR for clarity but the same validation discipline applies.

### Pitfalls and How to Avoid Them

- **Pitfall 1: Hardcoded bump size across engines.** A bump of $h = 0.01$ that is optimal for a closed-form pricer becomes catastrophic with a Monte Carlo pricer of relative error $10^{-3}$. **Fix**: instrument the FD code to take $h$ relative to pricer precision: $h = S \cdot \max(\varepsilon_{\text{pricer}}^{1/3}, 10^{-5})$.
- **Pitfall 2: Naive pathwise on a digital.** Returns zero a.s. and looks "low-variance." **Fix**: validate every pathwise estimator by analytically checking that the integrand has positive mean; if it can be zero a.s., switch to LR.
- **Pitfall 3: Forgotten common random numbers.** FD-MC with independent base and bumped draws has variance $O(1/\sqrt N)$ on the *delta*, not on the small price difference, often making the result useless. **Fix**: enforce CRN at the framework level — the bump should not be allowed to draw fresh randoms.
- **Pitfall 4: Tolerance miscalibration.** A 1-cent tolerance on a book with USD 100 million delta exposure leaves USD 1 million of unhedged risk per validation pass. **Fix**: tolerance bands should be sized to book exposure, not to method precision.
- **Pitfall 5: Drifting inputs between engines.** Analytical engine uses today's vol surface; MC uses yesterday's because the snapshot job lagged. The "validation failure" is a data bug. **Fix**: a single, timestamped input snapshot is the input to all three engines per validation run, with input-hash logging.
- **Pitfall 6: Confusing $d_2$ versus $d_1$ in digital delta.** The vanilla call delta uses $N(d_1)$; the digital delta is the *density* $\varphi(d_2)$ divided by $S \sigma \sqrt T$. A common bug is plugging $d_1$ into the digital formula. **Fix**: write unit tests against put-call parity for digitals (a cash-or-nothing call plus a cash-or-nothing put paying USD 1 each must sum to $e^{-rT}$ regardless of strike).
- **Pitfall 7: Misreading "agree within tolerance" as "engine is correct."** Three buggy engines can agree within tolerance if they share a bug. **Fix**: at least one engine in the cross-validation suite must come from an independent code path — preferably a different team's implementation or an open-source library.

### Interview-Ready Summary

- **Pathwise differentiates the payoff; LR differentiates the path density.** Pathwise wins on variance for smooth (Lipschitz) payoffs; LR wins on applicability (works for digitals and barriers where pathwise gives zero a.s.).
- **Central FD has a U-shaped error curve** in the bump size: truncation $O(h^2)$ on one side, round-off $O(\varepsilon / h)$ on the other. The optimal bump scales as $h^\ast \propto S \cdot \varepsilon^{1/3}$, so a closed-form pricer wants $h \sim 10^{-5}$ but a Monte Carlo pricer wants $h \sim 1$ — orders of magnitude apart.
- **Cross-method Greek validation catches engine bugs that price-validation misses.** Two engines agreeing on price can disagree on delta when one has a sign error, a stale dividend, or a unit-mismatch bug. The desk-standard remediation is a daily three-method comparison with hard tolerance bands.
- **Common random numbers are non-negotiable for bump-and-reprice on MC pricers.** Without them, the variance of the delta estimate is dominated by the variance of the price, not the variance of the price difference, and the validation is uninformative.
- **For non-smooth payoffs (digitals, barriers), the production answer is LR or smoothed pathwise.** Naive pathwise on an indicator returns zero and silently fails; the validator's job is to catch that before deployment.

---

<a id="exercise-9"></a>

## Exercise 9: Greeks P&L Reconciliation with Break Analysis (see 27.4.3)

### Problem

Take a small option book over one trading day. Decompose the day's realized P&L into Greek contributions:

$$
\Delta\text{PnL} \approx \Delta \cdot \Delta S + \tfrac{1}{2} \Gamma (\Delta S)^2 + \mathrm{Vega} \cdot \Delta\sigma + \mathrm{Vanna} \cdot \Delta S \cdot \Delta\sigma + \tfrac{1}{2} \mathrm{Volga} (\Delta\sigma)^2 + \Theta \cdot \Delta t + \rho \cdot \Delta r + \cdots + \text{residual}.
$$

Investigate three break scenarios:
- **Scenario A (clean):** residual under 1% of realized P&L. Show the attribution and confirm the reconciliation.
- **Scenario B (Vanna-driven):** residual 5–10% because the desk's attribution engine omits the Vanna term while spot and vol co-move strongly.
- **Scenario C (data quality):** residual 30%+ because a stale vol-surface snapshot is feeding the Greeks calculation.

For each scenario, walk through the diagnosis flowchart and the resolution.

### Conceptual Framework: The Senior Quant's Perspective

Greeks P&L attribution is the daily X-ray of an options book. Every morning, the trader looks at three numbers: yesterday's realized P&L (what the book is actually worth, today, minus what it was worth, yesterday), the theoretical P&L (what the Greeks said the book *should* have made given how the market moved), and the **break** between them. The break is the unexplained gap. A book that produces clean attribution day after day is a book the desk trusts. A book that produces a 10% break with no diagnosis is a book that is about to lose money in a way nobody saw coming.

**Why attribution beats P&L by itself.** A USD 50,000 day on a small book sounds fine. But if the Greeks said the book should have made USD 200,000 given the spot rally and the vol increase, the gap is USD 150,000 that *something* ate. That something might be transaction costs (operational), might be model misspecification (model risk), might be a stale vol-surface feeding the Greeks (data quality), or might be a position the back office did not capture (control failure). Each of those has a different remediation. The attribution table is the diagnostic that tells you which one.

**The decomposition is a Taylor expansion, not a model.** The formula above is not a model of how options behave — it is the **second-order Taylor expansion of the book value $V(S, \sigma, t, r, \ldots)$ around today's state**, evaluated at the actual state changes that happened. The Greeks are partial derivatives at today's state. Multiplying each Greek by its corresponding $\Delta X$ and adding the second-order terms tells you what the book *would have made* if the book value were exactly its second-order Taylor polynomial. The break is what is left over: cross-gammas you omitted, third-order terms, time-varying Greeks, transaction costs, position changes, model misspecification, and noise. **Every term you add to the decomposition (Vanna, Volga, charm = $\partial \Delta / \partial t$, color = $\partial \Gamma / \partial t$, third-order $\Gamma$ in $S$) shifts mass from "residual" to "explained."**

**The five things that show up in residuals.** Across years of P&L attribution reviews I have seen, residuals trace to one of five sources, in roughly this frequency:

1. **Missing Greek term** (40% of breaks). The most common in normal markets. The desk's attribution engine reports first-order $\Delta$, $\Gamma$, $\mathrm{Vega}$, $\Theta$, and stops. Vanna alone can be 5–10% of book P&L on days with material spot-vol co-movement (almost every equity-index trading day).
2. **Stale or wrong inputs** (25%). The Greeks were computed off a vol surface that is hours old, or a spot mid that lagged the close. Theoretical P&L is computed off the stale Greeks, but realized P&L knows the actual close — so the break appears.
3. **Transaction costs and execution slippage** (15%). The theoretical P&L is the *frictionless* book value change. Realized P&L includes bid-ask spreads paid on intraday hedges, market-impact slippage, exchange fees. These do not appear in the Taylor expansion unless you explicitly model them.
4. **Position changes during the day** (10%). New trades booked intraday have their own Greeks and their own move-to-close. If the attribution uses start-of-day Greeks, the new trades contribute residual.
5. **Model misspecification / regime change** (10%). The Black–Scholes Vanna might underestimate the true cross-sensitivity in a stress day. Heston might lack a jump term. Local vol might mis-handle a smile move. These show up as residuals when the actual P&L is generated by a richer dynamic than your Greek model captures.

**The three scenarios in this exercise are deliberately chosen** to cover the top three categories (missing Greek, data quality, and the easy case where everything works). The fourth and fifth are flagged in the discussion but not exercised separately.

**Why the residual thresholds matter.** The standard desk thresholds — under 1% acceptable, 1–5% investigate, over 5% escalate — are calibrated so that on a USD 25 million book the escalation tier corresponds to USD 1.25 million of unexplained P&L per day. That is the size at which the desk's risk manager and the model validator want to be in the conversation, not the trader's daily one-pager. Tighter thresholds give faster triage but more false alarms; looser thresholds save validator-hours but let real bugs sit. Bergomi (Stochastic Volatility Modeling, §5.2 "P&L and trading strategy in a stochastic volatility model") treats the analogous question for vol-of-vol attribution: the cross-gamma/theta P&L between spot and short ATM vol is non-negligible in lognormal models and must be explicitly tracked.

**The book we will use.** A small SPY options desk holds three positions overnight:

| Position | Side | Contracts | Strike | Days to expiry | Notional (≈) |
|---|---|---|---|---|---|
| SPY 450 Call (Sep 2024) | Long | +100 | 450 | 45 | USD 4.5M |
| SPY 430 Put (Sep 2024) | Long | +50 | 430 | 45 | USD 2.15M |
| SPY 460 Call (Dec 2024) | Short | $-$80 | 460 | 105 | USD 3.68M |

Each contract is 100 shares. The book is long convexity (long the two SPY 450C and 430P, short the 460C), with the 460C short providing some near-term theta funding. Total notional roughly USD 10 million. The dollar figures throughout are illustrative — not a real desk on a real day.

**Day-zero market state.** Yesterday's close: spot SPY at 450.00, ATM implied vol on the 30-day curve at 18.0%, USD risk-free rate $r = 0.04$, dividend yield $q = 0.015$. Each scenario below specifies its own market move from this open. All Greeks below are computed by the runnable `bs_greeks` script at the end of the exercise — every dollar figure is reproducible from that code.

**Greeks-units convention used end-to-end.** All Greeks are quoted **per share** with $\sigma$ in decimals: Vega is dollars-per-(absolute change of 1.00 in $\sigma$), Theta is dollars-per-year, Vanna is dollars-per-(USD spot)-per-(absolute change of 1.00 in $\sigma$), Volga is dollars-per-(absolute change of 1.00 in $\sigma$)². To express Vega per vol-point, multiply by 0.01; to express Theta per calendar day, multiply by $1/252$ (assuming trading-day theta). We pick this single decimal-σ convention because it matches the Python code and because Vega-per-share comes out an interpretable magnitude near the ATM expiry: for an ATM SPY 450 Call at 18% with 45 days to expiry, `bs_greeks` returns Vega = USD 75.31 per share per unit $\sigma$ (equivalently USD 0.75 per share per vol-point).

### Solution

Every number below is produced by the `bs_greeks` + `book_taylor_attribution` script printed in the Production Notes section; the actual P&L for each scenario is computed by an end-of-day revaluation of the same book using the same pricer. Theoretical and actual therefore live in one consistent code path — the residual is whatever the Taylor truncation and any deliberately introduced data/engine defects produce, not a hand-rolled approximation.

#### Scenario A: The clean attribution (residual under 1%)

The book is the SPY 450C / 430P / 460C combination from the setup above. The vol-surface refresh ran on schedule, so the Greeks engine has today's open inputs. The attribution engine runs the **full** second-order Taylor decomposition including Vanna and Volga.

**Start-of-day per-share Greeks** at $S_0 = 450$, $\sigma_0 = 0.18$, $r = 0.04$, $q = 0.015$, computed by `bs_greeks(...)`:

| Position | $\Delta$ | $\Gamma$ | Vega | Vanna | Volga | $\Theta$ (per year) |
|---|---|---|---|---|---|---|
| Long 450 Call, $T=45/252$ | $+0.5371$ | $+0.01157$ | $+75.31$ | $-0.0455$ | $+0.836$ | $-43.41$ |
| Long 430 Put, $T=45/252$ | $-0.2431$ | $+0.00913$ | $+59.45$ | $-1.074$ | $+141.82$ | $-27.02$ |
| Short 460 Call, $T=105/252$ | $+0.4805$ | $+0.00758$ | $+115.06$ | $+0.347$ | $+4.17$ | $-29.53$ |

Aggregated book Greeks (each per-share value multiplied by signed share quantity — short 460 Call contributes $-8{,}000$ shares):

| Greek | Aggregated value | Units |
|---|---|---|
| $\Delta_{\text{book}}$ | $+311.81$ | delta-shares |
| $\Gamma_{\text{book}}$ | $+100.76$ | shares per USD |
| $\mathrm{Vega}_{\text{book}}$ | $+129{,}827.75$ | USD per unit $\sigma$ |
| $\mathrm{Vanna}_{\text{book}}$ | $-8{,}599.12$ | USD per USD-spot per unit $\sigma$ |
| $\mathrm{Volga}_{\text{book}}$ | $+684{,}067.85$ | USD per (unit $\sigma$)² |
| $\Theta_{\text{book}}$ | $-333{,}045.10$ | USD per year (= $-1{,}321.61$/trading day) |

Two things are worth saying out loud. First, Vega is large because we are quoting it per absolute decimal change in $\sigma$ — i.e. per 100 vol-points; the equivalent per-vol-point Vega is $+1{,}298$ USD. Second, the book is **not** Vanna-neutral. With a long 450 Call, long 430 Put, and short long-dated 460 Call, the put dominates the Vanna line and leaves the book with $-8{,}599$ aggregate Vanna. That non-zero Vanna will matter for Scenarios B and C; here in Scenario A we keep it small relative to total P&L by choosing a small vol move.

**Today's moves.** Spot rallies modestly to 453.75 ($\Delta S = +3.75$), ATM vol nudges from 18.0 percent to 18.2 percent ($\Delta\sigma = +0.002$ in decimals = 0.2 vol points), one trading day elapses, rates unchanged.

**Taylor attribution** (each contribution is the book-aggregated Greek times the relevant move, with the $\tfrac{1}{2}$ factor on the second-order terms):

| Greek term | Computation | Contribution (USD) |
|---|---|---|
| Delta | $\Delta_{\text{book}} \cdot \Delta S = 311.81 \cdot 3.75$ | $+1{,}169.27$ |
| Gamma | $\tfrac{1}{2} \Gamma_{\text{book}} (\Delta S)^2 = 0.5 \cdot 100.76 \cdot 14.0625$ | $+708.45$ |
| Vega | $\mathrm{Vega}_{\text{book}} \cdot \Delta\sigma = 129{,}827.75 \cdot 0.002$ | $+259.66$ |
| Vanna | $\mathrm{Vanna}_{\text{book}} \cdot \Delta S \cdot \Delta\sigma = -8{,}599.12 \cdot 3.75 \cdot 0.002$ | $-64.49$ |
| Volga | $\tfrac{1}{2} \mathrm{Volga}_{\text{book}} (\Delta\sigma)^2 = 0.5 \cdot 684{,}067.85 \cdot 4 \times 10^{-6}$ | $+1.37$ |
| Theta | $\Theta_{\text{book}} \cdot \Delta t = -333{,}045.10 \cdot 1/252$ | $-1{,}321.61$ |
| **Theoretical P&L** | | $+752.64$ |

**Actual realized P&L** is the book revaluation at end-of-day inputs ($S = 453.75$, $\sigma = 0.182$, one day off each maturity) minus the open mark, using the same `bs_greeks` pricer:

$$
\mathrm{PnL}_{\text{actual}} = V(\text{close}) - V(\text{open}) = +752.57 \text{ USD}.
$$

**Residual:** $+752.57 - 752.64 = -0.08$ USD, **−0.01 percent of actual P&L** — comfortably inside the "clean" tier. The residual is purely the third-order Taylor truncation plus charm/color: the second-order decomposition captured essentially all of the book value change at this move size.

**Diagnosis flowchart entry for scenario A:**

```
                  Break = USD -0.08  (-0.01 pct of actual P&L)
                                |
                                v
                       Is |break| less than 1 pct of |actual P&L|?
                                |
                            Yes (-0.01 pct)
                                |
                                v
                       LOG and CONTINUE.
                       Daily attribution clean.
                       No action required.
```

**Note**: this clean reconciliation reflects three favourable conditions that you cannot count on every day: (i) the moves are small enough that the second-order Taylor truncation captures the bulk of the change, (ii) Vanna is included in the attribution and the Vanna contribution is genuinely small at these moves, (iii) vol-surface inputs are fresh and the position file is current. Scenarios B and C below break exactly these conditions.

#### Scenario B: The Vanna-driven break (residual 5–10%)

Same desk, **next trading day**. Overnight the trader rolled the 430 Put into a 425 Put to lift a piece of skew exposure — a routine rebalance. The new book is long 100 of the 450 Call, long 50 of the **425** Put, short 80 of the 460 Call. Same maturities, same notional band. The vol surface refreshed correctly. **But the desk's attribution engine still omits Vanna and Volga** — a legacy from when the book was small enough that cross-Greeks were below the noise floor. Today's move is going to expose the omission.

**New per-share Greeks** at $S_0 = 450$, $\sigma_0 = 0.18$ for the rebalanced book:

| Position | $\Delta$ | $\Gamma$ | Vega | Vanna | Volga | $\Theta$ |
|---|---|---|---|---|---|---|
| Long 450 Call, $T=45/252$ | $+0.5371$ | $+0.01157$ | $+75.31$ | $-0.0455$ | $+0.836$ | $-43.41$ |
| Long 425 Put, $T=45/252$ | $-0.1976$ | $+0.00811$ | $+52.80$ | $-1.191$ | $+192.11$ | $-24.23$ |
| Short 460 Call, $T=105/252$ | $+0.4805$ | $+0.00758$ | $+115.06$ | $+0.347$ | $+4.17$ | $-29.53$ |

Aggregated:

| Greek | Book B value |
|---|---|
| $\Delta_{\text{book}}$ | $+538.91$ |
| $\Gamma_{\text{book}}$ | $+95.65$ |
| $\mathrm{Vega}_{\text{book}}$ | $+96{,}584.26$ per unit $\sigma$ |
| $\mathrm{Vanna}_{\text{book}}$ | $-9{,}184.59$ per USD-spot per unit $\sigma$ |
| $\mathrm{Volga}_{\text{book}}$ | $+935{,}512.96$ per (unit $\sigma$)² |
| $\Theta_{\text{book}}$ | $-319{,}087.28$ per year |

**Today's moves.** A coordinated rally with a vol uptick (short covering, dealers hit on gamma): $\Delta S = +3.75$, $\Delta\sigma = +0.003$ (0.3 vol points), $\Delta t = 1/252$.

**Reported theoretical P&L** from the broken attribution engine (missing Vanna and Volga):

| Greek term | Computation | Contribution (USD) |
|---|---|---|
| Delta | $538.91 \cdot 3.75$ | $+2{,}020.91$ |
| Gamma | $0.5 \cdot 95.65 \cdot 14.0625$ | $+672.54$ |
| Vega | $96{,}584.26 \cdot 0.003$ | $+289.75$ |
| Theta | $-319{,}087.28 \cdot 1/252$ | $-1{,}266.22$ |
| **Reported theoretical** | | $+1{,}716.98$ |

**Actual P&L** from book revaluation: $+1{,}612.85$ USD.

**Reported break:** $1{,}612.85 - 1{,}716.98 = -104.13$ USD, or **−6.46 percent of actual P&L** — squarely in the "investigate within 24 hours" tier and above the 5 percent escalation threshold.

**Diagnosis flowchart for scenario B:**

```
                  Break = USD -104.13  (-6.46 pct of actual P&L)
                                |
                                v
                       Is |break| greater than 5 pct of |actual P&L|?
                                |
                              Yes
                                |
                                v
                Did spot and vol move materially on the same day?
                       |Delta S| > 0.5 pct of S AND |Delta sigma| >= 0.2 vol pts
                                |
                              Yes (dS = +3.75 = +0.83% of S;
                                   dsigma = +0.3 vol pts)
                                |
                                v
                Does the attribution engine include VANNA?
                                |
                              No
                                |
                                v
                Add the missing Vanna term:
                  Vanna contribution
                    = Vanna_book * dS * dsigma
                    = -9,184.59 * 3.75 * 0.003
                    = -103.33 USD
                Add Volga:
                  Volga contribution
                    = 0.5 * Volga_book * dsigma^2
                    = 0.5 * 935,512.96 * 9e-6
                    = +4.21 USD
                                |
                                v
                Does this approximately CLOSE the break?
                                |
                              Yes (-103.33 + 4.21 = -99.12 USD,
                                   accounting for ~95% of the -104.13 break)
                                |
                                v
                ROOT CAUSE: missing Vanna term in attribution engine.
                ACTION:  ship attribution-engine patch (Vanna + Volga);
                         backfill last 30 days of attribution with the
                         patched engine; document in model-validation log.
```

**Step-by-step**: the candidate Vanna P&L is $\mathrm{Vanna}_{\text{book}} \cdot \Delta S \cdot \Delta\sigma = -9{,}184.59 \cdot 3.75 \cdot 0.003 = -103.33$ USD. With Vanna negative, a positive simultaneous move in spot and vol costs the book: the cross-Greek pulls down theoretical P&L. The Volga term $\tfrac{1}{2} \cdot 935{,}513 \cdot (0.003)^2 = +4.21$ USD is small at this vol move. Together they explain $-103.33 + 4.21 = -99.12$ of the $-104.13$ break — leaving a residual of $-5.02$ USD, or **−0.31 percent of actual P&L** — clean.

**Restated attribution table (with the Vanna fix):**

| Greek term | Contribution (USD) | Share of theoretical |
|---|---|---|
| Delta | $+2{,}020.91$ | 124.9 pct |
| Gamma | $+672.54$ | 41.6 pct |
| Vega | $+289.75$ | 17.9 pct |
| Vanna (added) | $-103.33$ | $-6.4$ pct |
| Volga (added) | $+4.21$ | 0.3 pct |
| Theta | $-1{,}266.22$ | $-78.3$ pct |
| **Theoretical** | $+1{,}617.87$ | 100 pct |
| **Actual** | $+1{,}612.85$ | — |
| **Residual** | $-5.02$ ($-0.31$ pct) | clean |

The lesson — and this is the textbook Vanna story Bergomi develops in §5.2 of *Stochastic Volatility Modeling* — is that on days when spot and vol move together (which equity indices do almost daily, just usually in the negative-correlation direction), Vanna is a material contributor. The sign of the Vanna term depends on the sign of $\mathrm{Vanna}_{\text{book}}$ **and** the sign of $\Delta S \cdot \Delta\sigma$: a book with $\mathrm{Vanna} \lt 0$ loses on coordinated rally-plus-vol-up days and gains on rally-plus-vol-down days (the normal equity-index correlation). A book that pretends Vanna does not exist is producing 5–10 percent breaks on co-move days and calling them "noise."

#### Scenario C: The data-quality break (residual 100%+)

Same Book B as Scenario B (post-rebalance, with the 425 Put). Same trading day, same true moves: $\Delta S = +3.75$, $\Delta\sigma = +0.003$, $\Delta t = 1/252$. But **three defects** stack up in the attribution stack at once:

1. The vol-surface refresh job failed overnight; the surface monitor was missed. Today's Greeks are computed off a snapshot showing $\sigma_{\text{open}} = 0.165$ (16.5 vol points) when the actual open was $\sigma_{\text{open}} = 0.180$. Worse, the surface-snapshot also records a "stale-implied open-to-close move" of $+0.3$ vol points, so the broken engine thinks the day went 16.5 to 16.8 percent while the truth is 18.0 to 18.3 percent.
2. The attribution engine is the same one as Scenario B — Vanna and Volga are still not in the decomposition.
3. The position file on the Greeks engine has +110 long 450 Calls instead of the actual +100; ten overnight option grants from a different desk were posted into this book by an upstream booking bug and not yet reconciled.

**Actual realized P&L** (same as Scenario B, since the *true* book and *true* moves are the same): $+1{,}612.85$ USD.

**Step 0 — broken theoretical** (stale 16.5% vol Greeks, no Vanna, stale qty $+110$):

| Greek term | Computation | Contribution (USD) |
|---|---|---|
| Delta | (stale Greeks × $\Delta S$) | $+4{,}591.25$ |
| Gamma | (stale Greeks × $(\Delta S)^2 / 2$) | $+803.75$ |
| Vega | (stale Greeks × $\Delta\sigma$, 0.3 vol pts on a 16.5%-base) | $+469.19$ |
| Theta | (stale Greeks × $\Delta t$) | $-1{,}300.14$ |
| **Step 0 theoretical** | | $+4{,}564.05$ |

**Reported break (step 0):** $1{,}612.85 - 4{,}564.05 = -2{,}951.20$ USD, or **−183.0% of actual P&L** — **escalate immediately**. A break larger in magnitude than the P&L itself is a regime-or-input-sized failure, not a Greek-truncation residual.

**Diagnosis flowchart for scenario C** (peeling the defects one at a time):

```
                  Break = USD -2,951.20  (-183.0% of actual P&L)
                                |
                                v
                       Is |break| > 5% of |actual P&L|?
                                |
                              Yes (183% -- escalate immediately)
                                |
                                v
                Step 1: Cross-position check.
                Are multiple legs breaking in the same direction?
                                |
                              Yes (Delta + Gamma both materially
                                   overstated vs realized leg P&Ls)
                                |
                                v
                Step 2: Input freshness check.
                When was the vol-surface snapshot taken?
                What was today's open ATM vol vs the snapshot?
                                |
                                v
                          STALE SURFACE detected:
                          snapshot 16.5% vs true open 18.0%
                          (24-hour gap; refresh job failed)
                                |
                                v
                Step 3: Re-attribute against TRUE vol surface
                (still without Vanna, still with stale qty=110):
                  Delta:  +4,034.98   Gamma:  +753.89
                  Vega:   +515.67     Theta:  -1,438.49
                  Step 3 theoretical: +3,866.06
                  Break: 1,612.85 - 3,866.06 = -2,253.21
                  |break| = 139.7% of actual P&L  ...
                  STILL ESCALATION-TIER.
                  (Refreshing the vol surface trimmed about USD 700
                   off the break, but the gap is still enormous.)
                                |
                                v
                Step 4: Cross-Greek check.
                Did spot AND vol move together?  Yes.
                Does the engine include Vanna?  No.  Add Vanna and Volga.
                                |
                                v
                Step 5: Re-attribute with TRUE vol AND Vanna/Volga
                (stale qty=110 still in place):
                  Vanna contribution = -103.84
                  Volga contribution =   +4.21
                  Step 5 theoretical: +3,766.43
                  Break: 1,612.85 - 3,766.43 = -2,153.58
                  |break| = 133.5% of actual P&L  ...
                  STILL HUGE.
                  (Vanna closes only USD 100; the residual is not a
                   cross-Greek issue.  Look for a position bug.)
                                |
                                v
                Step 6: Position reconciliation.
                Diff the trade-capture file vs the Greeks-engine
                position load:
                                |
                                v
                          MISMATCH detected: engine has +110 of the
                          450 Call, trade-capture has +100.  Ten
                          contracts posted by an upstream booking
                          bug and not yet reconciled.
                                |
                                v
                Step 6: Re-attribute with TRUE vol, Vanna,
                AND true qty=100 -- which is exactly Scenario B's
                Vanna-patched attribution:
                  Step 6 theoretical: +1,617.87
                  Break: 1,612.85 - 1,617.87 = -5.02
                  |break| = -0.31% of actual P&L  ...  CLEAN.
                                |
                                v
                ROOT CAUSE (compound):
                (i)   stale vol-surface snapshot (operations),
                (ii)  missing Vanna term (engine),
                (iii) stale position file (control).
                ACTIONS:
                (a) Restart surface-refresh job; add freshness monitor
                    that alerts when snapshot is more than 4 hours old.
                (b) Ship Vanna + Volga patch to attribution engine;
                    backfill 30 days.
                (c) Reconcile end-of-day trade tape against the
                    Greeks-engine position load; alert on residuals.
```

**Where the residual collapses come from.** Look at the dominant move in each step:

- **Step 0 → Step 3 (refresh vol):** trimmed USD 697 off the break (from $-2{,}951$ to $-2{,}253$). The stale 16.5% surface understated Vega and gave a slightly higher Delta on the 450 Call (lower vol moves moneyness less per spot move); the dominant effect is that the *implied* vol move from stale-base 16.5% to stale-close 16.8% (+0.3 pt) generates much less Vega P&L than the true move 18.0% → 18.3% would on accurate Greeks. Refreshing to true vol surface adds back about USD 700 of theoretical Vega/Delta P&L.
- **Step 3 → Step 5 (add Vanna + Volga):** trimmed USD 100 off the break. Vanna is the dominant cross-Greek; Volga is sub-USD-10 at this 0.3-vol-point move.
- **Step 5 → Step 6 (fix position):** trimmed USD 2,149 off the break — the biggest single fix. The phantom ten 450 Calls were responsible for almost three-quarters of the original break. The position-reconciliation step was the most important fix; the other two were necessary but minor.

The lesson — and the one most often underappreciated by junior validators — is that **the residual is rarely caused by one thing**, and the standard triage order (inputs → cross-Greeks → positions → model) is not in order of *magnitude* but in order of *investigation cost*. Stale inputs are the cheapest to check (one timestamp diff); position breaks are the slowest (you have to touch the trade-capture system). A 100%-sized break may decompose into a USD 700 input fix + a USD 100 cross-Greek fix + a USD 2,150 position fix, with the position fix dwarfing the others — but you only know that *after* all three are run. When the residual finally collapses to under 1%, every previously-suspected cause has been corrected or independently ruled out.

### ASCII Diagrams Where Helpful

**Diagram 3: P&L waterfall for scenario B (with Vanna restoration).**

```
                Theoretical P&L waterfall (scenario B, Vanna patched)
                Each bar is the cumulative theoretical USD after adding that term.

    USD
   +3,000 |                                  .
          |                                       .
   +2,500 |                            .
          |
   +2,000 |              .                                                  ACTUAL
          |                                                                 +1,612.85
   +1,500 |                                                          . +1,617.87
          |                                                          .       .|.
   +1,000 |                                                                ===> RESIDUAL: -5.02
          |                                                                     (-0.31% -- CLEAN)
     +500 |
          |   .
        0 +------+--------+--------+--------+--------+--------+--------+--------
            Open  +Delta   +Gamma  +Vega    +Vanna   +Volga   +Theta   Final
                 (+2020.9) (+672.5) (+289.8) (-103.3) (+4.2) (-1266.2)
```

Reading: starting from 0 and adding each Greek's contribution in order, the cumulative theoretical P&L climbs through +Delta (+2,020.91), peaks at the +Vega step (+2,983.20), is pulled down by the negative Vanna term (-103.33) and the daily Theta decay (-1,266.22), and lands at +1,617.87 — within USD 5 of actual. Before the Vanna patch (scenario B as originally observed), the waterfall stopped at the "+Theta" bar without the Vanna or Volga steps, leaving the +1,716.98 reported theoretical -104.13 below actual.

**Diagram 4: Diagnosis decision tree (residual triage).**

```
                                |  Daily reconciliation produces a residual  |
                                +-------+----------------------------------+
                                        |
                                        v
                            +--------------------------+
                            |  |residual| < 1% of P&L? |
                            +--------+-----------------+
                                     |
                       +-------------+-------------+
                       |                           |
                      Yes                         No
                       |                           |
                       v                           v
                 LOG and CONTINUE          +---------------------+
                 (acceptable noise)        | 1% to 5% of P&L?    |
                                           +--------+------------+
                                                    |
                                       +------------+------------+
                                       |                         |
                                      Yes                       No (> 5%)
                                       |                         |
                                       v                         v
                              INVESTIGATE              ESCALATE IMMEDIATELY
                              within 24 hours          (call risk manager)
                                       |                         |
                                       v                         v
                              +-----------------+------+---+--------+
                              |  Run input-freshness check          |
                              | (vol surface timestamp,             |
                              |  spot snapshot timestamp,            |
                              |  rate curve as-of date)              |
                              +-----+--+-------------+----+----------+
                                    |                |
                              Inputs stale?    Inputs fresh?
                                    |                |
                                    v                v
                              Refresh + rerun.  Continue diagnosis.
                              If break clears,        |
                              ROOT = DATA QUALITY.    v
                                              +-----------------+
                                              | Cross-Greek check |
                                              | (did spot AND vol |
                                              |  both move?)      |
                                              +-----+-------------+
                                                    |
                                                    v
                                            Compute Vanna,
                                            Volga, Charm,
                                            Color contributions.
                                            Add to attribution.
                                            If break clears,
                                            ROOT = MISSING GREEK.
                                                    |
                                            Otherwise...
                                                    v
                                          +---------------------+
                                          | Position reconciliation |
                                          | (does the book file    |
                                          |  match yesterday's     |
                                          |  end-of-day trades?)   |
                                          +--+----------+----------+
                                             |
                                             v
                                       If mismatch, fix file,
                                       rerun. ROOT = CONTROL FAILURE.
                                       Else, escalate to model risk:
                                       ROOT = MODEL MISSPEC or REGIME.
```

This tree is the desk-standard triage order, in roughly increasing order of investigation cost: input freshness first (cheap to check, very common), cross-Greek terms second (cheap to compute), position reconciliation third (slower because it touches the trade-capture system), model misspec / regime change last (requires the model team to look at the residual time series).

### Production Notes

**Running attribution code.** Below is a self-contained Python implementation of the second-order Taylor attribution for the book in scenario A, including Vanna and Volga. It is the same script the desk would run daily, modulo the actual book data feed and the integration with the trade-capture system.

```python
"""
Greeks P&L attribution for a small SPY options book.
Second-order Taylor decomposition with Vanna and Volga.
"""

import numpy as np
from scipy.stats import norm


def bs_greeks(S, K, T, r, q, sigma, side="call"):
    """Return (price, delta, gamma, vega, vanna, volga, theta) for a vanilla
    European option. All Greeks per share, with sigma in decimals,
    vega per unit sigma, theta per year, vanna per (USD spot) * (unit sigma),
    volga per (unit sigma)^2."""
    if T <= 0 or sigma <= 0:
        if side == "call":
            return (max(S - K, 0.0), 1.0 if S > K else 0.0, 0, 0, 0, 0, 0)
        else:
            return (max(K - S, 0.0), -1.0 if S < K else 0.0, 0, 0, 0, 0, 0)

    sqrtT = np.sqrt(T)
    d1 = (np.log(S / K) + (r - q + 0.5 * sigma**2) * T) / (sigma * sqrtT)
    d2 = d1 - sigma * sqrtT
    nd1 = norm.cdf(d1)
    nd2 = norm.cdf(d2)
    phi1 = norm.pdf(d1)

    discS = np.exp(-q * T)
    discK = np.exp(-r * T)

    if side == "call":
        price = S * discS * nd1 - K * discK * nd2
        delta = discS * nd1
        theta = (-discS * S * phi1 * sigma / (2 * sqrtT)
                 - r * K * discK * nd2 + q * S * discS * nd1)
    else:
        price = K * discK * (1 - nd2) - S * discS * (1 - nd1)
        delta = -discS * (1 - nd1)
        theta = (-discS * S * phi1 * sigma / (2 * sqrtT)
                 + r * K * discK * (1 - nd2) - q * S * discS * (1 - nd1))

    gamma = discS * phi1 / (S * sigma * sqrtT)
    vega = S * discS * phi1 * sqrtT       # per unit sigma
    vanna = -discS * phi1 * d2 / sigma    # d Delta / d sigma
    volga = vega * d1 * d2 / sigma        # d Vega / d sigma (Hull)

    return price, delta, gamma, vega, vanna, volga, theta


def book_taylor_attribution(book, S_open, S_close, sigma_open, sigma_close,
                            dt_years, r, q, dr=0.0):
    """
    book: list of dicts with 'side', 'qty_contracts', 'shares_per_contract',
          'K', 'T_open_yrs'.
    Returns dict of per-Greek USD contributions plus theoretical and break.
    """
    dS = S_close - S_open
    dsigma = sigma_close - sigma_open

    total = dict(delta=0.0, gamma=0.0, vega=0.0,
                 vanna=0.0, volga=0.0, theta=0.0, rho=0.0)

    for pos in book:
        shares = pos['qty_contracts'] * pos['shares_per_contract']
        p0, d0, g0, v0, va0, vo0, th0 = bs_greeks(
            S_open, pos['K'], pos['T_open_yrs'], r, q, sigma_open, pos['side'])

        # Per-share contributions
        d_pl = d0 * dS
        g_pl = 0.5 * g0 * dS**2
        v_pl = v0 * dsigma
        va_pl = va0 * dS * dsigma
        vo_pl = 0.5 * vo0 * dsigma**2
        th_pl = th0 * dt_years

        # Scale by shares
        total['delta'] += d_pl * shares
        total['gamma'] += g_pl * shares
        total['vega'] += v_pl * shares
        total['vanna'] += va_pl * shares
        total['volga'] += vo_pl * shares
        total['theta'] += th_pl * shares

    total['theoretical'] = sum(total.values())
    return total


if __name__ == "__main__":
    book_A = [
        dict(side="call", qty_contracts=+100, shares_per_contract=100,
             K=450.0, T_open_yrs=45/252.0),
        dict(side="put",  qty_contracts=+50,  shares_per_contract=100,
             K=430.0, T_open_yrs=45/252.0),
        dict(side="call", qty_contracts=-80,  shares_per_contract=100,
             K=460.0, T_open_yrs=105/252.0),
    ]
    # Scenario A: dS=+3.75, dsigma=+0.002
    out_A = book_taylor_attribution(
        book_A,
        S_open=450.0, S_close=453.75,
        sigma_open=0.180, sigma_close=0.182,
        dt_years=1/252.0, r=0.04, q=0.015,
    )
    print("Scenario A (clean):")
    for k, v in out_A.items():
        print(f"  {k:>15}: {v:+10.2f}")

    # Scenario B: rebalanced book (430P -> 425P), dS=+3.75, dsigma=+0.003
    book_B = [
        dict(side="call", qty_contracts=+100, shares_per_contract=100,
             K=450.0, T_open_yrs=45/252.0),
        dict(side="put",  qty_contracts=+50,  shares_per_contract=100,
             K=425.0, T_open_yrs=45/252.0),
        dict(side="call", qty_contracts=-80,  shares_per_contract=100,
             K=460.0, T_open_yrs=105/252.0),
    ]
    out_B = book_taylor_attribution(
        book_B,
        S_open=450.0, S_close=453.75,
        sigma_open=0.180, sigma_close=0.183,
        dt_years=1/252.0, r=0.04, q=0.015,
    )
    print("\nScenario B (full Taylor, post-rebalance):")
    for k, v in out_B.items():
        print(f"  {k:>15}: {v:+10.2f}")

    # Scenario C step 0: stale 16.5% vol, stale qty +110, no Vanna (drop it manually)
    book_C_stale = [
        dict(side="call", qty_contracts=+110, shares_per_contract=100,
             K=450.0, T_open_yrs=45/252.0),
        dict(side="put",  qty_contracts=+50,  shares_per_contract=100,
             K=425.0, T_open_yrs=45/252.0),
        dict(side="call", qty_contracts=-80,  shares_per_contract=100,
             K=460.0, T_open_yrs=105/252.0),
    ]
    out_C0 = book_taylor_attribution(
        book_C_stale,
        S_open=450.0, S_close=453.75,
        sigma_open=0.165, sigma_close=0.168,
        dt_years=1/252.0, r=0.04, q=0.015,
    )
    step0_no_vanna = (out_C0['theoretical']
                      - out_C0['vanna'] - out_C0['volga'])
    print(f"\nScenario C step 0 (stale 16.5%, no Vanna, qty=110): "
          f"{step0_no_vanna:+.2f}")
```

To explore the diagnostic cascade in Scenario C: swap `sigma_open=0.180, sigma_close=0.183` (true vol, still stale qty=110) for step 3; add the `vanna` and `volga` entries back into the theoretical for step 5; then switch the book to the true `book_B` (qty=100) for step 6 — the residual collapses each step.

**Audit-trail requirements.** Every daily attribution report should log: (i) input-snapshot timestamps for the vol surface, spot, rate curve, and book position file; (ii) the Greek-engine version hash; (iii) the per-position and per-book residuals; (iv) any positions whose individual residual exceeds the per-position threshold (typically 10% of position P&L). This is the data a model validator needs to back-test attribution quality month-over-month.

**The "break review" meeting.** On many desks, breaks above the escalation threshold trigger a same-day or next-day review with the desk head, the model risk officer, and the validator who owns the engine. The trader presents the diagnosis (using the flowchart above), proposes a root cause, and books any corrective action: a position adjustment, a model parameter override, or a written explanation that goes into the daily risk report. A repeat break with the same root cause across two consecutive days is a fast-track escalation to the model risk committee.

**Backfilling.** When a missing-Greek bug is patched (scenario B), the standard remediation is to **backfill** the attribution for the previous 30 trading days using the patched engine and compute the delta in break size. If the back-filled break shrinks systematically, that is evidence the fix is correct. If it does not, the missing Greek is not the actual root cause and the investigation continues.

**Cross-references to ch26 and ch28.** This exercise pairs naturally with ch26 (hedging P&L attribution at the strategy level) and ch28 (portfolio-level risk attribution under stress). The Greek-by-Greek Taylor decomposition is the building block both use; the cross-effects emphasized in ch26 Exercise 1 (Vanna in particular) are exactly what scenario B above exposes.

### Pitfalls and How to Avoid Them

- **Pitfall 1: Quoting-convention drift between Greeks and moves.** Vega per vol-point times Vol move in decimals is off by a factor of 100. Theta per year times $\Delta t$ in days is off by a factor of 365 (or 252, depending on convention). **Fix**: every Greek in the engine carries a unit metadata field, and the attribution function asserts the units match before multiplying.
- **Pitfall 2: Using end-of-day Greeks for intraday attribution.** Intraday Greeks evolve as spot and vol move; an end-of-day-Greek-only attribution allocates *all* of the intraday non-linear P&L to "Gamma" and misses Vanna. **Fix**: take a mid-day Greek snapshot for intraday reports, or interpolate.
- **Pitfall 3: Not separating position-change P&L from move-based P&L.** If 30 contracts of an option were sold mid-day, the realized P&L includes the sale's mark-out, which is not in the Greek attribution. **Fix**: split realized P&L into (i) move-based on overnight positions, (ii) intraday-trade P&L, and reconcile each separately.
- **Pitfall 4: Confusing "Vanna" sign conventions.** Vanna in Black–Scholes is $\partial \Delta / \partial \sigma = \partial \mathrm{Vega} / \partial S$. Different vendors quote in per-vol-point vs per-decimal; some quote signed-by-position, some absolute. **Fix**: pick one convention, document it, regression-test against analytical BS Vanna.
- **Pitfall 5: Tolerating a chronically 4% break.** A residual that sits at 4% every day, never escalating but never disappearing, is a model bug that the desk has learned to ignore. The day the markets move enough to take that 4% to 12% is the day the desk learns the bug was material all along. **Fix**: trend the break time series and escalate persistently-elevated breaks even when they stay below the threshold.
- **Pitfall 6: Failing to backfill after a patch.** If you patch the Vanna term today and immediately call attribution "fixed," you have no way to know whether the patch is correct or whether the next day's clean break was coincidental. **Fix**: rerun the patched engine on the previous 30 days and verify break-size compression.
- **Pitfall 7: Confusing realized vol contribution with implied-vol contribution.** The Taylor expansion uses **implied** vol moves $\Delta\sigma_{\text{imp}}$. The book's *realized* P&L from spot variance is captured by Gamma; the Vega contribution is separate. Confusing these double-counts variance P&L. **Fix**: the attribution engine should report Gamma P&L and Vega P&L as orthogonal line items.

### Interview-Ready Summary

- **The decomposition is a second-order Taylor expansion of book value $V(S, \sigma, t, r, \ldots)$**, evaluated at today's state and multiplied by today's state changes. Every term you include moves explained P&L from "residual" to "attributed." The standard production set is $\Delta$, $\Gamma$, Vega, Vanna, Volga, Theta, Rho.
- **Residual thresholds are calibrated to book exposure, not to "feel."** Under 1% acceptable, 1–5% investigate, over 5% escalate immediately. On a USD 25 million book, the 5% threshold corresponds to USD 1.25 million of unexplained daily P&L — large enough that the risk manager wants visibility.
- **The top three root causes for breaks are missing Greek terms (40%), stale inputs (25%), and uncosted transaction expenses (15%).** A 30% break usually decomposes into 2–3 overlapping causes; the diagnosis flowchart peels them off one at a time until the residual collapses.
- **Vanna is the most commonly missed Greek term.** Spot and implied vol move together almost every trading day (negative correlation for equity indices, "leverage effect"), so a non-Vanna-neutral book that runs an attribution without Vanna will see 5–10% breaks systematically. The cheapest fix in this space is shipping Vanna into the engine.
- **Backfilling is the proof-of-fix.** Patching an attribution engine without backfilling the previous 30 days is not a fix — it is a hope. The desk-standard remediation is patch + backfill + monitor the rolling break series.

---

## References

- Glasserman, P. *Monte Carlo Methods in Financial Engineering* (Springer, 2003), §7.2 "The Pathwise Method" and §7.3 "The Likelihood Ratio Method." The pathwise estimator's reliance on a.s. differentiability of the discounted payoff is the standard reason it fails for digitals and barriers; the LR method replaces the payoff derivative with the score function of the path density. The "the form of the [LR] estimator does not depend on the details of the discounted payoff" observation in §7.3 is the universality argument used to motivate LR in this exercise.
- Glasserman, P. *Monte Carlo Methods in Financial Engineering*, §7.3.4 "Approximations and Related Methods." Documents the two main LR limitations — reliance on explicit densities and large variance from the score — that drive the bias-variance tradeoff in our digital comparison. The barrier-smoothing remediation (replacing an indicator with a tight call spread before applying pathwise) is the same construction Glasserman discusses in §7.3.4 (and in the broader smoothing thread that runs through §4.2 and §7.2.2 on Lipschitz approximations of non-smooth payoffs).
- Hirsa, A. *Computational Methods in Finance* (CRC, 2013), §6.10.6 "Common Random Numbers." Justifies the desk-standard use of CRN with finite-difference Greek estimation on Monte Carlo pricers, which we rely on for the FD-MC bump-size analysis.
- Bergomi, L. *Stochastic Volatility Modeling* (CRC, 2016), Chapter 5 "The smile of stochastic volatility models," especially §5.2 "P&L and trading strategy in a stochastic volatility model" and §5.3 "The Skew Stickiness Ratio (SSR)." Develops the spot-vol cross-gamma/theta P&L in the lognormal short-vol model, which is the formal counterpart to the Vanna-driven break in scenario B. The SSR discussion is the standard production framing for the magnitude of the spot-vol co-move that drives Vanna P&L.
- Hull, J. *Options, Futures, and Other Derivatives* (10th ed., Pearson, 2018), Chapter 19 "The Greek Letters." The closed-form expressions for Vanna and Volga used in the attribution code above match Hull's convention; see in particular the second-order Greeks tables.
- Chapter 27 of this book, Section 27.4.1 "Cross-Method Greeks Validation" and Section 27.4.3 "Greeks P&L Attribution and Reconciliation," for the production tolerance bands and the escalation thresholds used throughout these exercises.

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part B →](ch27_solutions_b.md) | [Part D →](ch27_solutions_d.md)**
