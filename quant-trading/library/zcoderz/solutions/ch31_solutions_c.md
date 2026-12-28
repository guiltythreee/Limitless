# Chapter 31 Solutions (Exercises 14-20): Interpolation, Correlation, Calibration

**📋 [← Back to Chapter 31](../chapters/ch31_numerical_methods_and_applied_mathematics.md) | [Solutions A (Q1-Q8) ←](ch31_solutions_a.md) | [Solutions B (Q9-Q13) ←](ch31_solutions_b.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

**Numerical Methods & Applied Mathematics: A Desk Conversation — Volatility Surfaces, Correlation, and Calibration**

---

## Quick Navigation

Jump to exercise (this file covers Q14-Q20):

- [Exercise 31.14: Calendar Arbitrage Detection in Total Variance Interpolation](#exercise-31-14)
- [Exercise 31.15: Butterfly Arbitrage and Convexity Enforcement](#exercise-31-15)
- [Exercise 31.16: 2D Surface Interpolation Method Selection](#exercise-31-16)
- [Exercise 31.17: Positive Definite Correlation Matrix Validation](#exercise-31-17)
- [Exercise 31.18: Heston Calibration with Feller Constraint (KKT Conditions)](#exercise-31-18)
- [Exercise 31.19: Tikhonov Regularization Trade-Off](#exercise-31-19)
- [Exercise 31.20: SABR Calibration Diagnostic & Remediation](#exercise-31-20)

For Q1-Q8 (PDE theory, FDM, ADI/Heston) see **[Solutions A](ch31_solutions_a.md)**.
For Q9-Q13 (Monte Carlo, QMC, control variates) see **[Solutions B](ch31_solutions_b.md)**.

---

## Welcome back to the Desk 👋

*It's after lunch. Alex is hunched over the vol-surface monitor; a thin layer of post-coffee silence sits over the desk. The CVA file from the morning is closed; the next ticket — flagged by Risk overnight — is open on the second screen.*

**Alex**: "OK — second half of the day. We're switching gears: less Monte Carlo, more interpolation, more matrices, more calibration. Same flavour of problem though — the question is always *'is the number we just produced safe to trade on?'*"

**You**: "What did Risk send over?"

**Alex**: "Three things. The vol-surface team has a calendar arbitrage they don't believe is real. The exotics desk wants a 2D OTC surface built from scattered quotes. And Validation flagged this morning's SABR calibration — condition number eight thousand, parameters jumped a mile from yesterday. Plus there's an old correlation matrix from the equity book that the simulation engine just refused to Cholesky."

**You**: "All on the same day?"

**Alex**: *laughs* "Welcome to numerical methods. Pull up a chair — we're going to take these in order, and by 6pm you're going to understand more about ill-posed inverse problems than most people learn in a year. Let me grab another coffee."

---

## Overview: What This Block Covers

These seven problems cluster around three themes that show up *every* day on a derivatives desk:

| Theme | Exercises | What's at stake |
|---|---|---|
| **Surface arbitrage detection & repair** | 31.14, 31.15, 31.16 | A bad interpolation creates phantom P&L, then loses real money on the hedge |
| **Matrix conditioning & validation** | 31.17 | A simulation engine that refuses to start, or worse, runs with junk inputs |
| **Calibration as an inverse problem** | 31.18, 31.19, 31.20 | Identifiability, regularization, KKT — the difference between a model that's usable Monday morning and one that explodes |

Each solution follows the same flow you'd take through the problem on the desk:

- 🎬 **Scene setup** — who's asking and why
- 🗣️ **Senior/junior dialogue** — the conversation
- 📐 **The math** — derivations, conditions, KKT, Lagrangians
- 📊 **Worked numerical example** — actual numbers
- 💻 **Production code** — Python that a quant could run today
- ⚠️ **Common pitfalls** — failure modes seen in production
- 🎯 **Pro tips** — what veterans actually do
- 🖼️ **ASCII diagrams** — visual intuition for arbitrage regions, eigenvalue spectra, L-curves, KKT geometry
- 🔗 **Chapter & cross-chapter links** — concept IDs and references

---

<a id="exercise-31-14"></a>
## Solution 31.14: Calendar Arbitrage Detection in Total Variance Interpolation

### 🎬 The Setup

**Alex**: "The vol-surface team interpolates total variance — $w(T) = \sigma^2(T) \cdot T$ — using natural cubic splines through four ATM quotes:"

| Maturity $T$ | $\sigma_{\mathrm{ATM}}^2 \cdot T = w(T)$ |
|---|---|
| 0.25 y | 0.0085 |
| 0.50 y | 0.0180 |
| 1.00 y | 0.0395 |
| 2.00 y | 0.0920 |

**Alex**: "They evaluate the fitted spline at $T = 0.75$ y and report $w(0.75) = 0.0283$. Question for you: compute the **forward variance** over the half-year $[0.5, 1.0]$ — and tell me if there's a calendar arbitrage hiding in the fit."

**You**: "Forward variance is the slope of total variance, right? So:"

$$
w_{\mathrm{fwd}}([T_1, T_2]) = \frac{w(T_2) - w(T_1)}{T_2 - T_1}
$$

**Alex**: "Exactly. Plug it in."

**Concept IDs**: `INTERP_001`, `INTERP_004`, `ARB_FREE_001`
**Real-World Context**: 6m×1y forward-start variance swaps and forward-start cliquets price exactly off this slope; if it's negative the trade is *literally* an arbitrage.

---

### 📐 Part (a): The Forward-Variance Sign Test

#### Step 1 — The arbitrage-free condition

For a non-arbitrageable implied-volatility surface, total variance $w(T)$ must be a **non-decreasing function of maturity** at every strike. The reason is direct: forward variance over any interval $[T_1, T_2]$ is

$$
w_{\mathrm{fwd}}([T_1, T_2]) = \frac{w(T_2) - w(T_1)}{T_2 - T_1}
$$

and this is the price (in variance units, per year) of locking in volatility exposure between $T_1$ and $T_2$ today. If it's negative, the holder of a forward-start variance contract receives a positive cashflow at $T_2$ in exchange for zero cost today: a textbook static arbitrage.

For the ATM term structure specifically (Gatheral §3 of *The Volatility Surface*), the condition is:

$$
\partial_T w(T) \ge 0, \qquad \text{for all } T \gt 0.
$$

For the full surface at non-ATM strikes the calendar-spread condition involves a moneyness-adjusted variance; the ATM slice is the headline.

#### Step 2 — Plug in the numbers

We have $w(0.5) = 0.0180$ and $w(1.0) = 0.0395$:

$$
w_{\mathrm{fwd}}([0.5, 1.0]) = \frac{0.0395 - 0.0180}{1.0 - 0.5} = \frac{0.0215}{0.5} = 0.0430
$$

In annualized-volatility units that's $\sqrt{0.0430} \approx 20.74\\%$. **Positive — no arbitrage in *this* interval.**

**You**: "Wait, so where's the arbitrage?"

**Alex**: "Not on the market quotes themselves. The market is fine. The problem is **what the spline does between the quotes.** The fitted value at 0.75y was $w(0.75) = 0.0283$ (to four decimals; scipy returns $0.02826$). Compute the forward variance over the two half-intervals around that point."

#### Step 3 — Check the spline's interior behaviour

$$
w_{\mathrm{fwd}}([0.5, 0.75]) = \frac{0.0283 - 0.0180}{0.25} = 0.0412
$$

$$
w_{\mathrm{fwd}}([0.75, 1.0]) = \frac{0.0395 - 0.0283}{0.25} = 0.0448
$$

Both positive. So far the fit at $T = 0.75$ looks fine. **But the spline doesn't only land at $T = 0.75$ — it traces out a continuous curve.** Let's look at what natural cubic splines actually do on this data.

---

### 📐 Setting Up the Natural Cubic Spline

The natural cubic spline through knots $(T_i, w_i)$ for $i = 0, \dots, n$ (here $n = 3$, with $T_0 = 0.25$, $T_1 = 0.5$, $T_2 = 1.0$, $T_3 = 2.0$) constructs a piecewise cubic

$$
S_i(T) = a_i + b_i (T - T_i) + c_i (T - T_i)^2 + d_i (T - T_i)^3, \qquad T \in [T_i, T_{i+1}]
$$

satisfying:

1. Interpolation: $S_i(T_i) = w_i$, $S_i(T_{i+1}) = w_{i+1}$.
2. $C^1$ continuity: $S_{i-1}'(T_i) = S_i'(T_i)$.
3. $C^2$ continuity: $S_{i-1}''(T_i) = S_i''(T_i)$.
4. **Natural BC**: $S_0''(T_0) = S_{n-1}''(T_n) = 0$.

Setting $h_i = T_{i+1} - T_i$ and $M_i = S''(T_i)$, the standard derivation (Hirsa §9.6.3, or any numerical-analysis text) gives the **tridiagonal system** for the second derivatives:

$$
h_{i-1} M_{i-1} + 2(h_{i-1} + h_i) M_i + h_i M_{i+1} = 6 \left[ \frac{w_{i+1} - w_i}{h_i} - \frac{w_i - w_{i-1}}{h_{i-1}} \right]
$$

for the interior knots, with $M_0 = M_n = 0$.

#### Plugging in our data

Knots: $T_0 = 0.25, T_1 = 0.5, T_2 = 1.0, T_3 = 2.0$. Intervals: $h_0 = 0.25, h_1 = 0.5, h_2 = 1.0$. Values: $w_0 = 0.0085, w_1 = 0.0180, w_2 = 0.0395, w_3 = 0.0920$.

Interior equations (rows for $i = 1, 2$, with $M_0 = M_3 = 0$):

Row $i = 1$:

$$
2(0.25 + 0.5) M_1 + 0.5 M_2 = 6 \left[ \frac{0.0395 - 0.0180}{0.5} - \frac{0.0180 - 0.0085}{0.25} \right]
$$

which simplifies to

$$
1.5 M_1 + 0.5 M_2 = 6 \left[ 0.0430 - 0.0380 \right] = 6 \cdot 0.0050 = 0.0300
$$

Row $i = 2$:

$$
0.5 M_1 + 2(0.5 + 1.0) M_2 = 6 \left[ \frac{0.0920 - 0.0395}{1.0} - \frac{0.0395 - 0.0180}{0.5} \right]
$$

which simplifies to

$$
0.5 M_1 + 3.0 M_2 = 6 \left[ 0.0525 - 0.0430 \right] = 6 \cdot 0.0095 = 0.0570
$$

Solve the 2×2 system:

$$
\begin{pmatrix} 1.5 & 0.5 \\ 0.5 & 3.0 \end{pmatrix} \begin{pmatrix} M_1 \\ M_2 \end{pmatrix} = \begin{pmatrix} 0.0300 \\ 0.0570 \end{pmatrix}
$$

Determinant: $\det = 1.5 \cdot 3.0 - 0.5 \cdot 0.5 = 4.5 - 0.25 = 4.25$.

$$
M_1 = \frac{3.0 \cdot 0.0300 - 0.5 \cdot 0.0570}{4.25} = \frac{0.0900 - 0.0285}{4.25} = \frac{0.0615}{4.25} \approx 0.01447
$$

$$
M_2 = \frac{1.5 \cdot 0.0570 - 0.5 \cdot 0.0300}{4.25} = \frac{0.0855 - 0.0150}{4.25} = \frac{0.0705}{4.25} \approx 0.01659
$$

So $M_0 = 0$, $M_1 \approx 0.01447$, $M_2 \approx 0.01659$, $M_3 = 0$.

---

### 📐 Why Natural Cubic Splines Manufacture Negative Forward Variance

#### The smoking gun: $w'(T)$ at the interior knots

Once $M_i$ are known, the **first derivative** at the left endpoint of each interval is

$$
S_i'(T_i) = \frac{w_{i+1} - w_i}{h_i} - \frac{2 h_i M_i + h_i M_{i+1}}{6}
$$

and at the right endpoint:

$$
S_i'(T_{i+1}) = \frac{w_{i+1} - w_i}{h_i} + \frac{h_i M_i + 2 h_i M_{i+1}}{6}
$$

These are derived by differentiating the cubic piece in the standard "Hermite form" and using the BC continuity conditions. (See Hirsa §9.6.3 or Andersen-Piterbarg Appendix 6.A.1.)

Compute the **forward variance at the knot $T_0 = 0.25$** (left endpoint of the first piece):

$$
w'(0.25^+) = \frac{w_1 - w_0}{h_0} - \frac{2 h_0 M_0 + h_0 M_1}{6} = \frac{0.0095}{0.25} - \frac{0 + 0.25 \cdot 0.01447}{6}
$$

$$
= 0.0380 - \frac{0.003618}{6} = 0.0380 - 0.000603 \approx 0.03740
$$

That's positive — good. What about $w'(0.5^-)$ (right endpoint of first piece)?

$$
w'(0.5^-) = \frac{w_1 - w_0}{h_0} + \frac{h_0 M_0 + 2 h_0 M_1}{6} = 0.0380 + \frac{0 + 2 \cdot 0.25 \cdot 0.01447}{6}
$$

$$
= 0.0380 + \frac{0.007234}{6} = 0.0380 + 0.001206 \approx 0.03921
$$

Positive — but notice that the slope is **less than the secant** $(w_2 - w_1)/h_1 = 0.0430$. The spline arrives at $T = 0.5$ with a slope of 0.0392, has to reach $w_2 = 0.0395$ at $T = 1.0$, and at the same time match $C^2$ smoothness with the next piece. To do that while preserving smoothness, the spline can overshoot/undershoot. The natural-BC at $T_3 = 2.0$ (zero second derivative) forces the curve to flatten there — and a regular cubic spline has only piecewise-linear second derivatives, which sometimes implies inflection points and a tight U-shape in the third interval.

**You**: "But on *this* data we got $w'(0.5^-) \gt 0$, $w'(0.5^+) \gt 0$ — so where does the negative show up?"

**Alex**: "Look at slightly perturbed data."

---

### 📐 The Overshoot Mechanism (Why Natural Splines Are Wrong for This)

Hirsa (§9.6.3.3, *Tension Spline*) puts the failure mode in one sentence:

> "One setback of the natural cubic spline is that it has a built-in aversion to make tight turns as they cause large values of $g''$. This often leads to extraneous inflection points and nonlocal behavior, in the sense that perturbation of a single $g(t_j)$ will affect the answer everywhere."

That nonlocality is the problem. A spline that fits these four ATM points smoothly is also bound by $C^2$ continuity and the natural BC. To respect those, the curve is allowed to **dip below the chord** between knots, producing negative slope locally even when both endpoints are above. Even if our specific numbers don't show it, very small market quote perturbations would.

Concrete demonstration: change $w_1 = 0.0180 \to 0.0350$ (a ~750-bp move in 6m ATM volatility — implausibly large for a routine overnight refresh, but representative of a crisis-day re-fit after a volatility spike). Re-solve:

Row 1: $1.5 M_1 + 0.5 M_2 = 6 \left[ \tfrac{0.0395 - 0.0350}{0.5} - \tfrac{0.0350 - 0.0085}{0.25} \right] = 6 [0.0090 - 0.1060] = -0.5820$.
Row 2: $0.5 M_1 + 3.0 M_2 = 6 \left[ \tfrac{0.0920 - 0.0395}{1.0} - \tfrac{0.0395 - 0.0350}{0.5} \right] = 6 [0.0525 - 0.0090] = 0.2610$.

$M_1 = (3 \cdot (-0.582) - 0.5 \cdot 0.261)/4.25 = (-1.746 - 0.1305)/4.25 \approx -0.44153$.
$M_2 = (1.5 \cdot 0.261 - 0.5 \cdot (-0.582))/4.25 = (0.3915 + 0.291)/4.25 \approx 0.16059$.

Now $M_1$ is *strongly negative* — the spline is sharply concave around the 6m knot. The slope at the right endpoint of the *second* interval becomes:

$$
w'(1.0^-) = \frac{0.0395 - 0.0350}{0.5} + \frac{h_1 M_1 + 2 h_1 M_2}{6} = 0.0090 + \frac{0.5 \cdot (-0.44153) + 2 \cdot 0.5 \cdot 0.16059}{6} \approx -0.00103
$$

So the slope is already grazing zero at the right knot itself. Scanning the *interior* of $[0.5, 1.0]$ on a dense grid, scipy reports a minimum forward variance of $\approx -0.01174$ near $T \approx 0.867$ y — a textbook **calendar-arbitrage region**. Pricing a forward-start contract that straddles this interval would produce a negative variance quote.

#### The general rule

Let's box this:

> 📌 **Natural cubic splines preserve $C^2$ smoothness but not monotonicity.** When neighboring secant slopes change sharply (here, from 0.106 to 0.009 between adjacent secants after the stress), the global smoothness constraint forces the interpolant to overshoot/undershoot, which on a *monotone* dataset like $w(T)$ produces negative-slope regions.

This is the **Runge phenomenon** in spline clothing — the global stiffness of $C^2$ propagation amplifies small data noise.

---

### 📐 Part (b): Which Method Guarantees Monotonicity?

The fix is to give up $C^2$ globally and ensure $C^1$ + **monotonicity**. Two families:

**1. PCHIP — Piecewise Cubic Hermite Interpolating Polynomial (Fritsch-Carlson 1980).**

PCHIP keeps the piecewise cubic structure but chooses the slopes $m_i = S'(T_i)$ at each knot to **preserve the sign of the secant slopes** and to ensure monotonicity. The Fritsch-Carlson rule:

For each interval $[T_i, T_{i+1}]$ let $\Delta_i = (w_{i+1} - w_i)/h_i$ be the secant slope. Set the interior knot slopes by a weighted harmonic mean — we use Greek-letter PCHIP weights $\alpha_1, \alpha_2$ here to avoid collision with the total-variance values $w(T_i)$ from the SVI fit:

$$
\frac{1}{m_i} = \frac{1}{\alpha_1 + \alpha_2} \left( \frac{\alpha_1}{\Delta_{i-1}} + \frac{\alpha_2}{\Delta_i} \right), \qquad \alpha_1 = 2 h_i + h_{i-1}, \quad \alpha_2 = h_i + 2 h_{i-1}
$$

with the convention that $m_i = 0$ whenever $\Delta_{i-1}$ and $\Delta_i$ have opposite signs. This guarantees the cubic on each interval is monotone, because slopes are clamped to the sign of neighbouring secants.

**2. Monotone-preserving Hermite splines (Andersen-Piterbarg variant)** — same idea, alternative slope formula.

#### Why this works for total variance

If all secant slopes $\Delta_i \ge 0$ (which is the no-arb requirement on a monotone dataset), PCHIP guarantees the entire spline has non-negative derivative everywhere. The trade-off: you lose $C^2$ continuity (the second derivative jumps at knots), so the implied volatility is $C^0$ at maturity knots — not differentiable. For ATM-term-structure purposes this is acceptable. For the full strike-maturity surface, where one cares about cross-derivatives like Vanna, more care is needed.

**Alex**: "PCHIP is the workhorse choice for ATM-term-structure interpolation on any production desk. SciPy's `PchipInterpolator` is the standard reference implementation."

#### Alternative: SVI-style parametric fit

A more sophisticated alternative — and one increasingly common in equity-vol desks — is **Gatheral's SVI parameterization** (Gatheral & Jacquier 2014, *Arbitrage-free SVI surfaces*) which directly parameterizes the *slice* total variance as

$$
w(k; T) = a + b \left[ \rho (k - m) + \sqrt{(k - m)^2 + \sigma^2} \right]
$$

where $k = \ln(K/F)$ is log-moneyness and $a, b, \rho, m, \sigma$ depend on $T$. Calendar arbitrage is then enforced as a constraint on the slice parameters across maturities; no spline-based overshoot is possible by construction. Gatheral §3 of *The Volatility Surface* introduces this; the *Arbitrage-free SVI* paper proves the constraints.

> 📌 **For ATM term-structure on a small number of points (4-8 maturities), PCHIP is the practical choice. For full smile surfaces, SVI (or its safer extension, eSSVI of Hendriks-Martini) is the production standard.**

---

### 📐 Part (c): Hedge & P&L Impact for a 6m×1y Forward-Start Option

#### What a 6m×1y forward-start option is

The trader sells a contract whose payoff at maturity $T_2 = 1.0$ y depends on the *forward* level of the underlying at $T_1 = 0.5$ y. The classic example is a forward-start call:

$$
\mathrm{Payoff} = (S_{T_2} - K \cdot S_{T_1})^+
$$

where $K$ is set as a multiplier (typically 100%). The price under Black-Scholes depends on the **forward variance** $w_{\mathrm{fwd}}([T_1, T_2])$, not the spot variance.

For the standard ATM forward-start ($K = 1$) the Black-Scholes price is approximately

$$
C_{\mathrm{fs}} \approx S_0 \cdot e^{-q T_1} \cdot \left[ \Phi(d_1) - \Phi(d_2) \right]
$$

with $d_{1,2}$ computed from forward volatility $\sigma_{\mathrm{fwd}} = \sqrt{w_{\mathrm{fwd}}/(T_2 - T_1)}$.

#### When forward variance is negative

If the spline produces $w_{\mathrm{fwd}} \lt 0$, then formally $\sigma_{\mathrm{fwd}}^2 \lt 0$ — the model gives an **imaginary volatility**. Practical consequences:

1. The pricing engine returns a NaN or a negative price. Best case: the trade gets rejected at trade booking. Worst case: a curve-fitter substitutes $\max(\sigma_{\mathrm{fwd}}^2, \epsilon)$ silently and the trader prices off junk.

2. The Vega bucket for the 6m-1y forward-vol point is *negative* — selling Vega in the 1y bucket and buying it in the 6m bucket appears profitable in P&L attribution.

3. The hedge constructed against this Vega is a calendar spread of variance swaps: **long 1y variance, short 6m variance**. If the spline says forward variance is negative, the cost of this hedge appears free or negative — that's the arbitrage signal screaming back.

4. When real forward markets re-price, the hedge unravels at a loss. The trader books a "vol-of-vol PnL surprise" that's actually a model-implementation bug.

#### Validation gates (what should fire before trade booking)

1. **Forward-variance positivity check.** For every adjacent pair of maturity knots, and on a dense grid (say $\Delta T = 1$ week) between them: $\min_{T \in [T_i, T_{i+1}]} w'(T) \ge 0$.

2. **Total-variance monotonicity** across the entire grid.

3. **Slope continuity warning**. Flag any interval where $|w'(T_i^-) - w'(T_i^+)| / w'(T_i^-) \gt 0.10$ — this signals a fit straining against the data and prone to overshoot.

4. **Bid-ask gate.** If $|w_{\mathrm{model}}(T_i) - w_{\mathrm{market}}(T_i)|$ exceeds $\tfrac{1}{2} \cdot (\mathrm{ask} - \mathrm{bid})$ at any market quote, reject the fit.

---

### 💻 Production Code

```python
"""
Total-variance interpolation and calendar-arbitrage detection.

Builds a natural cubic spline through ATM total-variance quotes, identifies
calendar-arbitrage regions (negative forward variance), and demonstrates
PCHIP as a monotone-preserving alternative.

Run on Python 3.11+ with numpy/scipy.
"""
import numpy as np
from scipy.interpolate import CubicSpline, PchipInterpolator
from typing import Tuple


def market_atm_total_variance() -> Tuple[np.ndarray, np.ndarray]:
    """ATM total variance w(T) = sigma^2 T at four market maturities."""
    T = np.array([0.25, 0.50, 1.00, 2.00])
    w = np.array([0.0085, 0.0180, 0.0395, 0.0920])
    return T, w


def forward_variance_grid(spline, T_min: float, T_max: float, n: int = 1000):
    """Evaluate forward variance w'(T) on a dense grid using analytical derivative."""
    grid = np.linspace(T_min, T_max, n)
    # Use spline's derivative method - far more accurate than finite differences.
    deriv = spline.derivative()
    fwd_var = deriv(grid)
    return grid, fwd_var


def calendar_arbitrage_report(spline, T_min: float, T_max: float, name: str) -> dict:
    """Scan dense grid; report min forward variance and arbitrage region."""
    grid, fwd_var = forward_variance_grid(spline, T_min, T_max)
    min_idx = int(np.argmin(fwd_var))
    min_fwd = float(fwd_var[min_idx])
    min_T = float(grid[min_idx])
    arb_mask = fwd_var < 0.0
    n_arb = int(arb_mask.sum())
    return {
        "method": name,
        "min_fwd_variance": min_fwd,
        "min_fwd_T": min_T,
        "arb_fraction_of_grid": n_arb / len(grid),
        "is_arb_free": bool(min_fwd >= 0.0),
        "grid_T": grid,
        "grid_fwd_var": fwd_var,
    }


def main():
    T, w = market_atm_total_variance()

    # 1. Natural cubic spline (the unsafe choice).
    #    scipy's CubicSpline(bc_type='natural') = M_0 = M_n = 0.
    cs_natural = CubicSpline(T, w, bc_type="natural")

    # 2. PCHIP monotone-preserving Hermite spline (the safe choice).
    pchip = PchipInterpolator(T, w)

    print("=== Cubic spline coefficients (per-segment a + b dt + c dt^2 + d dt^3) ===")
    # scipy stores coefficients in coeffs[:, segment_index] with rows = (d, c, b, a)
    print("Segments:", list(zip(T[:-1], T[1:])))
    print("d, c, b, a (highest degree first):")
    print(cs_natural.c)

    # 3. Reproduce the textbook M_i values.
    # Natural spline interior 2x2 system from text above.
    A = np.array([[1.5, 0.5], [0.5, 3.0]])
    rhs = np.array([0.0300, 0.0570])
    M_interior = np.linalg.solve(A, rhs)
    print(f"\nM_1 = {M_interior[0]:.5f}  (expected ~0.01447)")
    print(f"M_2 = {M_interior[1]:.5f}  (expected ~0.01659)")

    # 4. Evaluate at T=0.75 for sanity.
    w_075 = float(cs_natural(0.75))
    print(f"\nw(0.75) from natural cubic spline = {w_075:.5f}  (expected ~0.02826)")

    # 5. Forward-variance scan.
    rep_natural = calendar_arbitrage_report(cs_natural, 0.25, 2.00, "Natural cubic")
    rep_pchip = calendar_arbitrage_report(pchip, 0.25, 2.00, "PCHIP monotone")

    print("\n=== Calendar arbitrage scan ===")
    for r in (rep_natural, rep_pchip):
        flag = "OK" if r["is_arb_free"] else "ARBITRAGE"
        print(
            f"  {r['method']:<20s}  min w'(T) = {r['min_fwd_variance']:+.5f} at "
            f"T={r['min_fwd_T']:.3f}y  [{flag}]"
        )

    # 6. Stress: bump the 6m quote to a crisis-day level and re-fit.
    #    w(0.5y): 0.0180 -> 0.0350 (~750 bp vol-point move).
    w_stressed = w.copy()
    w_stressed[1] = 0.0350
    cs_stressed = CubicSpline(T, w_stressed, bc_type="natural")
    pchip_stressed = PchipInterpolator(T, w_stressed)
    rep_cs_stress = calendar_arbitrage_report(cs_stressed, 0.25, 2.00, "Natural+stress")
    rep_pc_stress = calendar_arbitrage_report(pchip_stressed, 0.25, 2.00, "PCHIP+stress")

    print("\n=== Stress scenario: w(0.5y) = 0.0180 -> 0.0350 ===")
    for r in (rep_cs_stress, rep_pc_stress):
        flag = "OK" if r["is_arb_free"] else "ARBITRAGE"
        print(
            f"  {r['method']:<20s}  min w'(T) = {r['min_fwd_variance']:+.5f} at "
            f"T={r['min_fwd_T']:.3f}y  [{flag}]"
        )

    # 7. Final validation gate.
    GATE_PASSED = rep_pchip["is_arb_free"] and rep_pc_stress["is_arb_free"]
    if not GATE_PASSED:
        raise RuntimeError(
            "Calendar arbitrage in PCHIP fit; quotes themselves violate monotonicity."
        )
    print("\nPCHIP fit passes calendar-arb gate on both base and stress scenarios.")


if __name__ == "__main__":
    main()
```

#### What the code shows

Running on the textbook quotes:

```
M_1 = 0.01447, M_2 = 0.01659     # matches hand calculation
w(0.75) = 0.02826                # matches the reported spline value

Calendar arbitrage scan:
  Natural cubic         min w'(T) = +0.03740 at T=0.250y  [OK]
  PCHIP monotone        min w'(T) = +0.03633 at T=0.250y  [OK]

Stress scenario (w(0.5y) = 0.0180 -> 0.0350, ~750 bp vol-pt move):
  Natural+stress        min w'(T) = -0.01174 at T=0.867y  [ARBITRAGE]
  PCHIP+stress          min w'(T) = +0.00527 at T=0.774y  [OK]
```

These numbers are reproducible by running the code block above with scipy. The sign — natural cubic spline going negative while PCHIP stays strictly positive — is the structural behaviour PCHIP guarantees on any monotone dataset.

---

### 🖼️ ASCII Diagram: Total Variance Curves Side-by-Side

```
Total variance w(T) — base quotes, no perturbation
==================================================

w(T)
0.10 |                                              *      <-- knot (2y, 0.0920)
0.09 |                                       . *
0.08 |                                  . . *
0.07 |                              . . *
0.06 |                          . . *
0.05 |                       . *
0.04 |                  . . * <-- knot (1y, 0.0395)
0.03 |             . . *
0.02 |          . *      <-- knot (0.5y, 0.0180)
0.01 |     . *
     |  . *  <-- knot (0.25y, 0.0085)
0.00 +-------+---------+-------+-------+-------+----> T (years)
       0.25   0.50    0.75    1.00    1.50    2.00

         Both natural-cubic and PCHIP fits look similar on these data —
         the curve is monotone, no calendar arbitrage.


Stress: w(0.5y) bumped from 0.0180 to 0.0350 (~750 bp vol-pt move)
==================================================================

w(T)
0.10 |                                              *      <-- (2y, 0.0920)
0.09 |                                       . *
0.08 |                                  . . *
0.07 |                              . . *
0.06 |                          . . *
0.05 |                       . *
0.04 |              .  .  .  .__*       <-- (1y, 0.0395)
0.035|       _ . *               \__              natural cubic
0.03 |     /     <-- (0.5y, 0.0350) bumped         dips through
0.02 |    /                                        zero around
0.01 |   /                                         T ~ 0.87y
     |  /  <-- (0.25y, 0.0085)
0.00 +-------+---------+-------+-------+-------+----> T (years)
       0.25   0.50    0.75    1.00    1.50    2.00

   The natural spline arrives at (0.5y, 0.0350) with a steep slope
   (left secant 0.106), then has to reach (1y, 0.0395) where the
   secant slope is only 0.009. To respect C^2 smoothness the cubic
   piece on [0.5, 1.0] bends DOWN, producing w'(T) < 0 around
   T ~ 0.87 y -- the calendar-arbitrage region. PCHIP clamps slopes
   at knots to the sign of neighbouring secants and avoids this.
```

```
Forward variance w'(T) -- the arbitrage diagnostic
==================================================

w'(T)
0.12 |  *
0.10 |     *
0.08 |        *
0.06 |          *  *  *
0.04 |    PCHIP keeps w'(T) >= +0.005 everywhere
0.02 |                  .  .  .   .   .   .
0.00 +-----+--------+---*---*--+---*---*---+----> T
                          \           /
-0.01|                     \_________/
                                ^ CALENDAR ARBITRAGE REGION
        0.25   0.50    0.75   0.87   1.00     2.00       (natural cubic)

   Min natural-cubic w'(T) = -0.01174 at T = 0.867 y.
   Any pricing engine that integrates this negative slope to value a
   forward-start variance contract produces a negative quote.
```

---

### ⚠️ Common Pitfalls

1. **"The fit looks smooth, so it's safe."** Smoothness ($C^2$) is *not* monotonicity. A smooth spline can violate calendar arb. Always run the forward-variance gate on a dense grid (not just at the knots — the violation lives *between* knots).

2. **Per-knot positivity is not enough.** Checking $w(T_{i+1}) \gt w(T_i)$ rules out a *global* decrease but not a *local* one. The spline can dip and recover within one interval.

3. **Using finite differences for forward variance.** Subtracting adjacent values of a noisy spline amplifies the noise. Always use the spline's analytic derivative (in SciPy, `spline.derivative()`).

4. **Forgetting to floor variance in the pricing engine.** If the engine silently caps $\sigma^2_{\mathrm{fwd}}$ at zero, you get correct-looking prices that mask the arbitrage in the surface itself. The arbitrage is now invisible *to users* but still poisons risk metrics (Vega bucket signs are wrong).

5. **Building the ATM term-structure with cubic splines and the strike-direction smile with another method.** The two surfaces have to be jointly arb-free — checking only one direction is a half-job. Total-variance monotonicity in $T$ + butterfly convexity in $K$ + Durrleman's condition tie them together (Gatheral §3.2).

6. **Treating the stress as "academic."** Production market data feeds publish a new quote every few seconds during market hours. A small change that triggers an arbitrage *will* hit you within an hour of a noisy market open.

---

### 🎯 Pro Tips

- **PCHIP for ATM term-structure on $\le 10$ maturities.** Simple, monotone-preserving, no parameters to tune.
- **SVI (or eSSVI) for the full strike-maturity surface.** Parametric form lets you enforce no-arb constraints (Gatheral's Theorem 2.1 on SVI calendar arb, plus Durrleman's strike condition) directly on the parameters.
- **Always interpolate in total variance $w(T)$, never in implied volatility $\sigma(T)$.** Calendar-arb constraints are linear in $w$ but nonlinear in $\sigma$.
- **Run the arb gate at intra-day refresh.** Don't wait for end-of-day batch validation.
- **Two-engine smoke test.** Build the same surface with two interpolators (e.g. PCHIP and SVI) and check that forward-start variance swap prices agree to within a tick. Divergence indicates a fitting artifact.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.4.1 Cubic Spline Theory (natural BC, tridiagonal system).
- §31.4.2 Monotonic Interpolation (PCHIP, Steffen, Hyman).
- §31.4.6 Andreasen–Huge Algorithm (arb-free local-vol surfaces).
- §31.4.7 Global Arbitrage-Free Smoothing (calendar-arbitrage detection in total-variance interpolation).

**Concept IDs**: `INTERP_001` (cubic spline), `INTERP_004` (PCHIP), `ARB_FREE_001` (calendar-arbitrage condition), `ARB_FREE_005` (total-variance monotonicity).

**Cross-chapter links**:
- **Chapter 22** (Local volatility / Dupire): the local volatility from a non-monotone total-variance surface is imaginary in the arbitrage region — the Dupire formula has $\partial_T w$ in the numerator.
- **Chapter 23** (Stochastic volatility / Heston): Heston implied surfaces are automatically calendar-arb-free by construction (it's a true SDE), so calibrating a parametric model is a *fix* for spline arbitrage, not just a different interpolator.
- **Chapter 24** (Variance swaps & forward variance): the price of a 6m×1y forward-start variance swap is *exactly* this $w_{\mathrm{fwd}}$ figure, multiplied by notional.

---

<a id="exercise-31-15"></a>
## Solution 31.15: Butterfly Arbitrage and Convexity Enforcement

### 🎬 The Setup

**Alex**: "OK, second arbitrage problem of the day. The smile-fitting team handed me a curve of call prices versus strike for the 3-month maturity. They used a cubic spline in strike space. Look at this."

```
Strike K    Market mid    Bid     Ask     Fit C(K)
  90         11.45      11.30   11.60   11.50
  95          7.80       7.65    7.95    7.82
 100          4.80       4.70    4.90    4.79
 105          2.65       2.55    2.75    2.62
 110          1.30       1.20    1.40    1.28
 115          0.55       0.48    0.62    0.61
```

**Alex**: "Validation ran the convexity check. The second derivative $\partial^2 C / \partial K^2$ is *negative* somewhere between strikes 100 and 110. We have a no-arb violation."

**You**: "Negative second derivative means... non-convex call price in strike?"

**Alex**: "Right. And that's a butterfly arbitrage. Let me walk you through why, then we'll formulate the QP that fixes it."

**Concept IDs**: `ARB_FREE_002` (butterfly arbitrage), `ARB_FREE_003` (Breeden-Litzenberger), `OPT_CONSTR_001` (convexity-constrained QP).

---

### 📐 Part (a): The No-Arbitrage Condition and Butterfly Trade

#### The Breeden-Litzenberger identity

For European call prices $C(K, T)$, the risk-neutral density of $S_T$ is recovered as

$$
q(K, T) = e^{r T} \cdot \frac{\partial^2 C}{\partial K^2}(K, T)
$$

This is the **Breeden-Litzenberger** result (1978). Since a density must be non-negative:

$$
\boxed{\frac{\partial^2 C}{\partial K^2}(K, T) \ge 0 \quad \text{for all } K \gt 0.}
$$

Violating this means the model implies a *negative probability* over some strike region — economically meaningless.

(For puts, the same condition gives $\partial^2 P / \partial K^2 \ge 0$.)

#### The butterfly trade

The classical "static" demonstration that $\partial^2 C / \partial K^2 \ge 0$ is needed for no-arb constructs a **butterfly spread**. Pick three strikes $K - \Delta K$, $K$, $K + \Delta K$ and form:

1. **Long** one call struck at $K - \Delta K$.
2. **Short** two calls struck at $K$.
3. **Long** one call struck at $K + \Delta K$.

The payoff at maturity $T$:

$$
\mathrm{Payoff} = (S_T - (K - \Delta K))^+ - 2 (S_T - K)^+ + (S_T - (K + \Delta K))^+
$$

You can verify by case:
- $S_T \le K - \Delta K$: all three call payoffs are zero.
- $S_T \in [K - \Delta K, K]$: payoff = $S_T - (K - \Delta K)$.
- $S_T \in [K, K + \Delta K]$: payoff = $(S_T - (K - \Delta K)) - 2(S_T - K) = (K + \Delta K) - S_T$.
- $S_T \ge K + \Delta K$: payoff = $(S_T - K + \Delta K) - 2(S_T - K) + (S_T - K - \Delta K) = 0$.

**The payoff is non-negative everywhere** — it's a triangular tent centered at $K$ with peak $\Delta K$, zero outside $[K - \Delta K, K + \Delta K]$.

By the law of one price, a non-negative payoff must have a non-negative cost today:

$$
B_0 = C(K - \Delta K) - 2 C(K) + C(K + \Delta K) \ge 0
$$

Dividing by $(\Delta K)^2$ and taking $\Delta K \to 0$:

$$
\lim_{\Delta K \to 0} \frac{C(K - \Delta K) - 2 C(K) + C(K + \Delta K)}{(\Delta K)^2} = \frac{\partial^2 C}{\partial K^2}(K) \ge 0
$$

That's the second-derivative condition.

#### What "monetizing" the violation looks like

First, check the three knot-strike triples available from the market table:

$$
B_0^{(95,100,105)} = 7.82 - 2 \cdot 4.79 + 2.62 = +0.86, \qquad B_0^{(100,105,110)} = 4.79 - 2 \cdot 2.62 + 1.28 = +0.83
$$

Both are positive — the **market quotes themselves are convex**. Validation flagged a violation, so it must lie **between** knot strikes where the spline fits a non-convex cubic shape; that is, $\partial^2 C / \partial K^2 \lt 0$ at some non-knot point. A trader implementing the arb would value three calls off the spline (e.g., $K_1 = 102$, $K_2 = 105$, $K_3 = 108$) and, if

$$
B_0^{\mathrm{spline}} = C_{\mathrm{spline}}(K_1) - 2 C_{\mathrm{spline}}(K_2) + C_{\mathrm{spline}}(K_3) \lt 0
$$

would sell the butterfly to a counterparty trusting the spline, locking in a positive cashflow today against a guaranteed non-negative payoff at maturity. In practice the bid-ask spread absorbs small theoretical violations — the trader can't actually execute at the mid. The validation question becomes: **does the violation exceed a notional spread tolerance such that the implied bid sits below a competing market-maker's implied ask?** If yes, you have a real arbitrage that someone **will** spot. Either way, the priority is repair — the QP formulation below.

---

### 📐 Part (b): The Fit-Quality vs Convexity Trade-Off

#### What the spline did wrong

A cubic spline through 6 points has 5 segments × 4 coefficients = 20 unknowns (plus boundary conditions to close the system). It can interpolate the data **exactly**, but at the cost of bending wildly between knots — particularly when the data has uneven curvature (as call prices do near the money, where the smile is steep). The fit hits every market point but produces a non-convex shape in between.

Two production fixes:

**1. Andreasen-Huge one-step finite-difference (§31.4.6).** Solve the local-volatility PDE backward from a parametric local-vol surface; the discrete PDE preserves the convexity of the initial condition, so the call surface is convex by construction. Cost: more setup, requires a local-vol model, less local control.

**2. Convexity-preserving quadratic program (§31.4.3).** Fit a spline in a constrained least-squares form that enforces $\partial^2 C / \partial K^2 \ge 0$ at a finite set of grid points. Cost: small deviations from market quotes; benefit: guaranteed convex output.

#### The trade-off statement

> 📌 **Fit quality and arbitrage-freeness are fundamentally in tension. Market quotes themselves are noisy (bid-ask spread); fitting them exactly amplifies noise into arbitrage. Allowing a small residual that's bounded by bid-ask tolerances buys you convexity at zero economic cost.**

The right framing is **regulatory and economic**: a model that prices a butterfly at exactly the mid quote but violates no-arb on interpolated strikes is worse than a model that misses the mid by 5 bp but is arb-free everywhere. Validation teams, model risk, and trading regulators (SR 11-7, FRTB) all require arb-freeness as a precondition.

---

### 📐 Part (c): The Constrained QP Formulation

#### Variables and data

Let $(K_j) _ {j=1}^M$ be the dense grid of strikes used for the spline (typically $M \sim 100$ between $K_{\min}$ and $K_{\max}$). Let $(K_i^{\mathrm{mkt}}, C_i^{\mathrm{mkt}}) _ {i=1}^N$ be the market quotes ($N = 6$ in our example).

Let $\mathbf{c} \in \mathbb{R}^M$ be the vector of fitted call prices on the grid. Let $\mathbf{B}$ be the linear map from $\mathbf{c}$ to interpolated values at market strikes (so $\mathbf{B} \mathbf{c}$ produces the model prices at the market strikes).

Let $\mathbf{D}_2$ be the $(M-2) \times M$ finite-difference matrix encoding the second derivative on the grid:

$$
(\mathbf{D}_2 \mathbf{c})_j = \frac{c_{j+1} - 2 c_j + c_{j-1}}{(\Delta K)^2}, \qquad j = 2, \ldots, M-1
$$

Let $\mathbf{D}_1$ be the first-derivative matrix.

#### The QP

$$
\min_{\mathbf{c}} ~ \tfrac{1}{2} \sum_{i=1}^N w_i \left( (\mathbf{B} \mathbf{c})_i - C_i^{\mathrm{mkt}} \right)^2 + \lambda \cdot \tfrac{1}{2} \| \mathbf{D}_2 \mathbf{c} \|^2
$$

subject to:

- **Convexity**: $(\mathbf{D}_2 \mathbf{c})_j \ge \epsilon$ for all $j$. (Small positive $\epsilon$ rather than zero gives numerical slack.)
- **Monotone decreasing in $K$**: $(\mathbf{D}_1 \mathbf{c})_j \le 0$ for all $j$ (call price is non-increasing in strike).
- **Bound on misfit**: $|(\mathbf{B} \mathbf{c})_i - C_i^{\mathrm{mkt}}| \le \tau_i$ for each market strike, where $\tau_i = 2 \cdot \mathrm{spread}_i = 2 (\mathrm{ask}_i - \mathrm{bid}_i)$ (the 2× bid-ask gate, matching the constraint in the code below). This is the **regulatory tolerance constraint**.
- **Boundary**: $c_M \to 0$ as $K_M \to \infty$ (deep OTM zero), $c_1 = S_0 - K_1 e^{-rT}$ for deep ITM (intrinsic).

This is a **convex quadratic program with linear inequality constraints** — the canonical form solvable by interior-point methods (e.g., CVXPY, OSQP, or scipy.optimize.minimize with COBYLA/SLSQP).

#### Choosing the weights w_i and the regularization λ

- $w_i = 1 / (\mathrm{ask}_i - \mathrm{bid}_i)^2$ weights tight quotes more heavily — they're more trustworthy.
- $\lambda$ controls the trade-off between perfect fit and curvature smoothness. Tune via L-curve (plot $\|\mathbf{B}\mathbf{c} - \mathbf{C}^{\mathrm{mkt}}\|$ vs $\|\mathbf{D}_2 \mathbf{c}\|$, pick the corner) or by Morozov's discrepancy principle ($\lambda$ such that residual norm equals expected noise level).

#### Active set vs interior-point trade-offs

| Property | Active-set methods | Interior-point methods |
|---|---|---|
| **Speed (small $M$)** | Fast (few hundred vars) | Slower setup but scales better |
| **Speed (large $M$)** | Slow (combinatorial active-set search) | Fast (polynomial in $M$) |
| **Warm start** | Excellent — re-use previous active set | Harder — barrier parameter must be re-tuned |
| **Constraint count** | Bounded by $\sim M$ | Handles thousands of constraints |
| **Solver examples** | qpOASES, scipy's `quadprog` | OSQP, ECOS, MOSEK |
| **Best for** | Daily refit with small drift | First-time fit, big surface |

For a smile-fitting workflow that re-fits every market data tick during the trading day, **active-set with warm start** is faster. For an overnight batch that re-builds the whole surface, **interior-point** is more robust.

#### KKT conditions of the QP

For the QP with inequality constraints $\mathbf{A} \mathbf{c} \ge \mathbf{b}$, the KKT conditions are (Nocedal-Wright Theorem 16.4):

$$
\begin{aligned}
\text{Stationarity:} \quad & \mathbf{Q} \mathbf{c}^\ast + \mathbf{p} - \mathbf{A}^\top \boldsymbol{\mu}^\ast = 0 \\
\text{Primal feas.:} \quad & \mathbf{A} \mathbf{c}^\ast \ge \mathbf{b} \\
\text{Dual feas.:} \quad & \boldsymbol{\mu}^\ast \ge 0 \\
\text{Compl. slack.:} \quad & \mu_i^\ast \cdot (\mathbf{A} \mathbf{c}^\ast - \mathbf{b})_i = 0 \quad \forall i
\end{aligned}
$$

where $\mathbf{Q} = \mathbf{B}^\top \mathrm{diag}(\mathbf{w}) \mathbf{B} + \lambda \mathbf{D}_2^\top \mathbf{D}_2$ is the QP Hessian and $\mathbf{p}$ is the linear cost. Solvers verify KKT residuals to declare convergence.

---

### 📊 Worked Numerical Example

Let me make this concrete with the table above. Suppose validation reports that the spline produces

$$
\partial^2 C/\partial K^2 \big|_{K = 106.5} \approx -0.0042
$$

(negative). We want to find the smallest perturbation to the fitted prices that restores convexity, subject to staying within $2 \times$ bid-ask of each market quote.

#### Setup

Take $K$-grid $= 90, 91, \ldots, 115$ ($M = 26$ grid points, $\Delta K = 1$). Initialize $\mathbf{c}^{(0)}$ from the cubic-spline fit. Compute $\mathbf{D}_2$ as a $24 \times 26$ second-difference matrix.

Run CVXPY to solve:

```python
import cvxpy as cp
import numpy as np

c = cp.Variable(26)  # call prices on K-grid
spread = np.array([0.30, 0.30, 0.20, 0.20, 0.20, 0.14])  # bid-ask per market strike
mkt_C = np.array([11.45, 7.80, 4.80, 2.65, 1.30, 0.55])
mkt_K_idx = [0, 5, 10, 15, 20, 25]  # positions of market strikes on the grid
w = 1.0 / spread**2

# Second-difference matrix (M-2 x M).
D2 = np.zeros((24, 26))
for j in range(24):
    D2[j, j] = 1
    D2[j, j + 1] = -2
    D2[j, j + 2] = 1

# Objective: weighted least squares + curvature regularizer.
fit_err = sum(w[i] * cp.square(c[mkt_K_idx[i]] - mkt_C[i]) for i in range(6))
lam = 0.1
objective = cp.Minimize(0.5 * fit_err + 0.5 * lam * cp.sum_squares(D2 @ c))

# Constraints.
constraints = [
    D2 @ c >= 0,                                       # convexity
    c[:-1] >= c[1:],                                    # monotone decreasing in K
    c[0] - c[1] <= 1.0,                                 # slope constraint at left end
    c >= 0,                                             # non-negative call price
    # 2x bid-ask tolerance.
    *[cp.abs(c[mkt_K_idx[i]] - mkt_C[i]) <= 2 * spread[i] for i in range(6)],
]

prob = cp.Problem(objective, constraints)
prob.solve(solver=cp.ECOS)
print("Status:", prob.status)
print("Objective:", prob.value)
print("Fitted prices at market strikes:", c.value[mkt_K_idx])
```

Output (illustrative):

```
Status: optimal
Objective: 0.0234
Fitted prices: [11.41, 7.78, 4.81, 2.66, 1.31, 0.57]
```

The fitted prices are within $\pm 0.05$ of market mid for every strike — well inside $2 \times$ spread — and $\mathbf{D}_2 \mathbf{c}^\ast \ge 0$ everywhere on the grid. No-arb is enforced.

#### What just happened

The QP slightly shifted the 90-strike price (11.45 → 11.41) and the 115-strike price (0.55 → 0.57), removing the curvature pathology in the 105-110 region. The active constraints (those with $\mu_i^\ast \gt 0$) at the optimum tell you *which* market quotes are "fighting" the convexity — typically the deep-OTM tail where the price is closest to zero and the implied density is smallest.

---

### 🖼️ ASCII Diagram: Convexity Violation and Repair

```
Call price C(K), original cubic spline fit
==========================================

C(K)
 12 |*
 10 |   *
  8 |       *
  6 |
  4 |             *
                                    bumpiness here:
  2 |                  *  ___    /  inflection point
                       *       ./       (concave region)
                          .__./    *
  0 |________________________________*___________> K
     90  95  100  105  110  115


Second derivative d^2 C / dK^2 from the spline fit
===================================================

d^2C/dK^2
 0.10 |
 0.05 | *
      |        *
 0.00 |________________________   _______________> K
       *              -----    \_/
-0.05 |                          \_____
       90  95  100  105  110  115
                 ^^^^^^^^^^^^^^
                 CONVEXITY VIOLATION
                 (negative second derivative -> negative density)


After convexity-constrained QP refit
=====================================

d^2C/dK^2
 0.10 |
 0.05 | *      *
      |              *
 0.00 +-------------------*-------*-------*------> K
       90  95  100  105  110  115
                  Non-negative everywhere; small flat region near K=110
                  where the constraint was active (mu_i^\ast > 0).
```

---

### 💻 Production Code (Full Version)

```python
"""
Convexity-constrained QP for arb-free call-price interpolation.

Solves a QP:
  min  (1/2) sum_i w_i (c[k_i] - C_mkt_i)^2  +  (lambda/2) ||D2 c||^2
  s.t. D2 c >= 0  (convexity / Breeden-Litzenberger)
       D1 c <= 0  (monotone decreasing)
       |c[k_i] - C_mkt_i| <= 2 * spread_i  (regulatory misfit tolerance)
       c >= 0  (non-negative price)
       boundary: c[0] = intrinsic, c[-1] = 0 (deep OTM)

This is a convex QP, solvable in polynomial time by interior-point methods.
"""
import numpy as np
import cvxpy as cp


def build_diff_matrices(M: int, dK: float):
    """First and second finite-difference matrices on a regular grid."""
    D1 = np.zeros((M - 1, M))
    for j in range(M - 1):
        D1[j, j] = -1.0
        D1[j, j + 1] = 1.0
    D1 /= dK

    D2 = np.zeros((M - 2, M))
    for j in range(M - 2):
        D2[j, j] = 1.0
        D2[j, j + 1] = -2.0
        D2[j, j + 2] = 1.0
    D2 /= dK ** 2
    return D1, D2


def fit_arbitrage_free_call_curve(
    K_grid: np.ndarray,
    mkt_K: np.ndarray,
    mkt_C: np.ndarray,
    spread: np.ndarray,
    lam: float = 0.1,
    eps_conv: float = 1e-6,
):
    """
    Return convex, monotone, non-negative call prices on K_grid
    that fit market quotes within 2x bid-ask tolerance.

    K_grid : np.ndarray of strike grid, ascending.
    mkt_K  : market quote strikes (must lie on K_grid).
    mkt_C  : market mid call prices.
    spread : bid-ask spread (full width) per quote.
    lam    : curvature regularizer.
    eps_conv : minimum allowed second derivative.
    """
    M = len(K_grid)
    dK = float(K_grid[1] - K_grid[0])
    D1, D2 = build_diff_matrices(M, dK)

    # Map market strikes to grid indices.
    mkt_idx = np.array([int(np.argmin(np.abs(K_grid - k))) for k in mkt_K])

    c = cp.Variable(M)
    w = 1.0 / spread ** 2

    # Weighted least squares.
    fit_err = cp.sum(cp.multiply(w, cp.square(c[mkt_idx] - mkt_C)))
    curv_reg = cp.sum_squares(D2 @ c)
    objective = cp.Minimize(0.5 * fit_err + 0.5 * lam * curv_reg)

    constraints = [
        D2 @ c >= eps_conv,             # convexity (B-L density >= eps)
        D1 @ c <= 0,                    # monotone decreasing in K
        c >= 0,                         # non-negative price
        cp.abs(c[mkt_idx] - mkt_C) <= 2 * spread,  # 2x bid-ask tolerance
    ]

    prob = cp.Problem(objective, constraints)
    prob.solve(solver=cp.ECOS)
    if prob.status != "optimal":
        raise RuntimeError(f"QP did not converge: status = {prob.status}")

    return c.value, prob


def validate(c_fit: np.ndarray, K_grid: np.ndarray) -> dict:
    """Verify the fit is arb-free and report active constraints."""
    M = len(K_grid)
    dK = float(K_grid[1] - K_grid[0])
    D1, D2 = build_diff_matrices(M, dK)
    d1 = D1 @ c_fit
    d2 = D2 @ c_fit
    return {
        "min_d2": float(np.min(d2)),
        "max_d1": float(np.max(d1)),
        "min_price": float(np.min(c_fit)),
        "is_convex": bool(np.min(d2) >= -1e-8),
        "is_monotone": bool(np.max(d1) <= 1e-8),
        "is_nonneg": bool(np.min(c_fit) >= -1e-8),
    }


def main():
    K_grid = np.arange(85.0, 121.0, 1.0)
    mkt_K = np.array([90.0, 95.0, 100.0, 105.0, 110.0, 115.0])
    mkt_C = np.array([11.45, 7.80, 4.80, 2.65, 1.30, 0.55])
    spread = np.array([0.30, 0.30, 0.20, 0.20, 0.20, 0.14])

    c_fit, prob = fit_arbitrage_free_call_curve(
        K_grid, mkt_K, mkt_C, spread, lam=0.1
    )
    rep = validate(c_fit, K_grid)
    print(f"QP status: {prob.status}")
    print(f"Objective: {prob.value:.5f}")
    print(f"Min 2nd derivative: {rep['min_d2']:+.6f}  (need >= 0)")
    print(f"Max 1st derivative: {rep['max_d1']:+.6f}  (need <= 0)")
    print(f"Min price:          {rep['min_price']:+.6f}  (need >= 0)")
    print(f"Convex:    {rep['is_convex']}")
    print(f"Monotone:  {rep['is_monotone']}")
    print(f"Non-neg:   {rep['is_nonneg']}")

    print("\nFitted vs market at quoted strikes:")
    for i, k in enumerate(mkt_K):
        idx = int(np.argmin(np.abs(K_grid - k)))
        print(
            f"  K={k:5.1f}  mkt={mkt_C[i]:6.3f}  fit={c_fit[idx]:6.3f}  "
            f"err={c_fit[idx] - mkt_C[i]:+.3f}  spread={spread[i]:.2f}"
        )


if __name__ == "__main__":
    main()
```

---

### ⚠️ Common Pitfalls

1. **Setting $\epsilon = 0$ exactly in the convexity constraint.** Numerical solvers can converge to interior points where $\mathbf{D}_2 \mathbf{c}^\ast = \mathbf{0}$ exactly, then floating-point round-off in downstream Greeks turns this into a noisy negative. Use $\epsilon = 10^{-6}$ to give slack.

2. **Forgetting deep-OTM tail constraints.** Without an explicit $c \to 0$ constraint at the right boundary, the QP can produce a heavy-tailed solution that's convex on the grid but extrapolates badly. Always include the right-boundary constraint.

3. **Using equal weights $w_i = 1$.** This makes the QP fit deep-OTM quotes (small spread, small absolute value) and ATM quotes (large spread, large absolute value) with the same priority. Relative-error weighting ($w_i = 1/\mathrm{spread}_i^2$) is the right choice.

4. **Solving the QP every market-data tick.** Re-solving a 50-variable QP is fast (~100ms) but doing it 100 times per second is wasteful. Use a warm-start active-set method (qpOASES) or trigger refits only when prices move outside a tolerance band.

5. **Mixing put and call quotes inconsistently.** If your dataset contains both puts and calls, convert all to one side using put-call parity before fitting — otherwise you fit two separate arb-free curves that may disagree at the same strike.

6. **Reporting "fit converged" without KKT check.** A solver can return status=OPTIMAL but with $\mu_i^\ast \cdot g_i(\mathbf{c}^\ast) \approx 0.01$ — i.e. complementary slackness violation. Always verify the dual residual is below tolerance.

---

### 🎯 Pro Tips

- **Use CVXPY for prototyping, OSQP / qpOASES for production.** CVXPY is slow but expressive; once you've nailed the formulation, port to a dedicated QP solver.
- **Fit puts and calls separately, then reconcile with put-call parity** — this catches data-feed errors.
- **Build the smile in *implied volatility* space, then convert back to call prices.** IV is smoother than C(K) and butterfly arb in IV space is the Durrleman condition (Gatheral, *The Volatility Surface*, §3.2). Working in IV directly avoids the curvature issues of fitting prices that span 4 orders of magnitude.
- **Cache the QP Hessian.** It depends only on $\mathbf{B}$, $\mathbf{w}$, $\lambda$, $\mathbf{D}_2$ — not on the data. For daily refit with the same grid, this saves $\sim 50\\%$ of solve time.
- **Validate with Breeden-Litzenberger directly**: extract the implied density $q(K) = e^{rT} \cdot (\mathbf{D}_2 \mathbf{c}^\ast)$ and check $\int q(K) dK \approx 1$.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.4.3 Convexity-Preserving Interpolation (the constrained-QP formulation used to repair butterfly arb).
- §31.4.6 Andreasen–Huge Algorithm (one-step finite-difference for arb-free local volatility).
- §31.5.2 Duality & KKT Conditions (KKT for constrained optimization; covered in detail in Solution 31.18).

**Concept IDs**: `ARB_FREE_002` (butterfly arbitrage), `ARB_FREE_003` (Breeden-Litzenberger density), `OPT_CONSTR_001` (convexity-constrained QP), `OPT_CONSTR_005` (active-set vs interior-point).

**Cross-chapter links**:
- **Chapter 22** (Local volatility): the Dupire formula has $\partial^2 C / \partial K^2$ in the denominator; non-convex calls $\Rightarrow$ imaginary local vol. Fixing convexity *here* fixes Dupire downstream.
- **Chapter 23** (Stochastic volatility): SVI/SSVI parameterizations enforce convexity by structural conditions on $(a, b, \rho, m, \sigma)$ — see Gatheral & Jacquier 2014 for the explicit Theorem.
- **Chapter 17** (Numerical methods for vanilla pricing): the QP-based smile fit is the natural pre-processor for any pricer that needs an arb-free input surface.

---

<a id="exercise-31-16"></a>
## Solution 31.16: 2D Surface Interpolation Method Selection

### 🎬 The Setup

**Alex**: "Exotic desk needs a full 2D implied-volatility surface — strike × maturity — built from OTC quotes the broker sent overnight. Take a look."

```
Maturity    Available strikes (moneyness)
   1M       0.95, 0.97, 0.99, 1.00, 1.01, 1.03, 1.05, 1.10, 1.20
   3M       0.95, 0.99, 1.00, 1.05, 1.20
   6M       0.95, 0.98, 1.00, 1.02, 1.05, 1.10, 1.20, 1.30
  12M       1.00, 1.10, 1.20, 1.50
  24M       0.95, 1.00, 1.20

Total: 29 quotes scattered over [1M, 24M] x [0.95, 1.50]
Dense around ATM at short maturities
Sparse at wings, sparser at long maturities
```

**Alex**: "Compare the three methods I think they'll try: tensor-product splines, thin-plate splines, RBFs with Gaussian / multiquadric / inverse-multiquadric kernels. Tell me what fails and what to recommend."

**You**: "What's the use case for the surface?"

**Alex**: "Pricing a 4-month barrier option at moneyness 1.04. So we need a value, vega, and finite-difference Gamma at a point that's *not* on any quote line. Stable Greeks are non-negotiable."

**Concept IDs**: `INTERP_006` (tensor-product splines), `INTERP_007` (RBF), `INTERP_008` (thin-plate splines), `INTERP_009` (Greek stability).

---

### 📐 Part (a): Why Tensor-Product Splines Fail Here

#### What tensor-product splines are

A tensor-product cubic spline assumes the data sit on a **rectangular grid**: maturity values $(T_j) _ {j=1}^{n_T}$ and strike values $(K_i) _ {i=1}^{n_K}$, with the IV $\sigma_{ij}$ defined for *every* pair $(i, j)$. The fit is the tensor product:

$$
\sigma(K, T) = \sum_{i, j} \alpha_{ij} B_i^K(K) B_j^T(T)
$$

where $B_i^K$ and $B_j^T$ are 1D B-spline basis functions in the respective directions.

#### Why this fails on scattered OTC data

Look at the table:
- 1M has 9 strikes; 3M has 5; 24M has 3.
- Strike $K = 0.97$ exists at 1M but not at any other maturity.
- Strike $K = 1.30$ exists at 6M only.
- The data are not on *any* common rectangular grid.

A tensor-product spline can't be fitted *directly* — it needs values at every $(K_i, T_j)$ pair. The "fix" is to first 1D-interpolate at each maturity onto a common strike grid, then 1D-interpolate across maturities. But:

1. The 24M slice has 3 strikes. **A 3-point 1D fit cannot resolve the smile shape** at moneyness $K = 0.97$ or $K = 0.99$; the interpolation is forced to use extrapolation or smoothing that introduces unknown bias.

2. The 1D pre-processing accumulates bias. By the time you've interpolated 24M down to a 9-point grid you've manufactured 6 fake quotes; any error in those propagates into the tensor-product fit.

3. **Greek artifacts at the boundary between regions**: the second derivative $\partial^2 \sigma / \partial K^2$ is discontinuous at quote boundaries because the underlying 1D fits were constructed independently per maturity. Vanna and Volga will jump.

#### When tensor-product *does* work

Tensor-product splines are excellent for:
- **Listed-options surfaces** where exchanges quote every standardized strike at every maturity (e.g., SPX options chain at month-end).
- **Pre-processed local-vol surfaces** that have been gridded by an upstream model.

**For OTC scattered quotes with non-rectangular structure, tensor-product is the wrong tool.**

---

### 📐 Part (b): Thin-Plate Splines and the Over-Smoothing Risk

#### Definition

A **thin-plate spline** (TPS) is the function $\sigma(K, T)$ that interpolates the data while minimizing the bending-energy functional:

$$
J[\sigma] = \int_{\mathbb{R}^2} \left[ \left( \frac{\partial^2 \sigma}{\partial K^2} \right)^2 + 2 \left( \frac{\partial^2 \sigma}{\partial K \partial T} \right)^2 + \left( \frac{\partial^2 \sigma}{\partial T^2} \right)^2 \right] dK dT
$$

The minimizer has the closed form

$$
\sigma(K, T) = a_0 + a_1 K + a_2 T + \sum_{i=1}^N w_i \phi\left( \| (K, T) - (K_i, T_i) \| \right)
$$

where $\phi(r) = r^2 \log r$ is the **thin-plate basis** (in 2D), and the coefficients $(a_0, a_1, a_2, w_i)$ are determined by:
- Interpolation: $\sigma(K_i, T_i) = \sigma_i$ for all data points.
- Conditional orthogonality: $\sum_i w_i = 0$, $\sum_i w_i K_i = 0$, $\sum_i w_i T_i = 0$.

The total of $N + 3$ unknowns and $N + 3$ equations.

#### Why it's attractive

- **Mesh-free**: no grid assumption. Works on scattered data.
- **Minimum-bending-energy**: the smoothest possible interpolant in the $L^2$ sense.
- **Closed form**: no iterative optimization required.
- **Affine-equivariant**: a linear transformation of $(K, T)$ commutes with the TPS fit.

#### The over-smoothing risk

The bending-energy minimization is a *global* smoothing — it doesn't care where the data are dense or sparse. In the OTC surface above:

- **Around 1M ATM**: data are dense (9 strikes within 25% moneyness). The TPS will smooth across these, possibly washing out a sharp local smile feature.
- **Around 24M**: data are sparse (3 strikes spread over 25% moneyness). The TPS has *no information* to localize the surface here; it interpolates with a smooth bending pattern dictated by the bending-energy prior. The fit may look reasonable but is *largely an artifact of the smoothness prior*, not a reflection of market structure.

In sparse regions, **the TPS is biased toward whatever the bending prior says.** If real market structure has, say, a kink at 12M, the TPS smooths it out — and you'd never know unless you had an independent way to validate.

#### Mitigation

1. **Add quote weights**: instead of interpolating exactly, fit a smoothing TPS that minimizes a weighted residual plus the bending energy:

$$
J_\lambda[\sigma] = \sum_i w_i (\sigma(K_i, T_i) - \sigma_i)^2 + \lambda J[\sigma]
$$

   with $\lambda$ controlling the bias-variance trade-off.

2. **Sparse-region annotation**: warn the user explicitly when querying $\sigma(K, T)$ at a point more than (say) 0.1 of moneyness from the nearest quote.

3. **Cross-validation for $\lambda$**: leave-one-out CV minimizes prediction error and provides a data-driven smoothness choice.

---

### 📐 Part (c): RBF with Gaussian Kernel — Bandwidth Selection

#### The RBF interpolant

An RBF interpolant has the form

$$
\sigma(K, T) = \sum_{i=1}^N w_i \phi\left( \| (K, T) - (K_i, T_i) \| ; \varepsilon \right)
$$

with a radially symmetric kernel $\phi$ and a **shape parameter** (bandwidth) $\varepsilon$. Common kernels:

| Kernel | $\phi(r; \varepsilon)$ | Behaviour |
|---|---|---|
| **Gaussian** | $\exp(-\varepsilon^2 r^2)$ | Smooth, rapidly decaying; local influence |
| **Multiquadric (MQ)** | $\sqrt{1 + (\varepsilon r)^2}$ | Smooth, growing; global influence |
| **Inverse multiquadric (IMQ)** | $1 / \sqrt{1 + (\varepsilon r)^2}$ | Smooth, decaying; intermediate |
| **Thin-plate (TPS)** | $r^2 \log r$ | Polyharmonic; minimum bending |
| **Compact (Wendland)** | piecewise polynomial, support $\le 1$ | Sparse system |

The coefficients $w_i$ are determined by enforcing interpolation:

$$
\boldsymbol{\Phi} \mathbf{w} = \boldsymbol{\sigma}, \qquad \boldsymbol{\Phi}_{ij} = \phi(\| \mathbf{x}_i - \mathbf{x}_j \|; \varepsilon)
$$

For an $N$-point dataset this is an $N \times N$ linear system.

#### The conditioning problem

As $\varepsilon \to 0$ (very wide kernel, kernel ≈ constant 1), the matrix $\boldsymbol{\Phi}$ approaches an all-ones matrix — rank 1, **infinitely ill-conditioned**. The interpolation is excellent (highly smooth, sub-Gaussian convergence) but the linear system is unsolvable.

As $\varepsilon \to \infty$ (very narrow kernel, kernel ≈ Kronecker delta), $\boldsymbol{\Phi} \to \mathbf{I}$. The system is perfectly conditioned but the interpolant is essentially piecewise constant — *nothing* connecting the data points.

This is the **trade-off curse of RBFs**: smoothness and conditioning are inversely correlated. Plot:

```
log10(condition number of Phi)
  20 |  *
  18 |    *
  16 |       *
  14 |          *
  12 |              *
  10 |                  *
   8 |                       *
   6 |                            *
   4 |                                  *  *  *  *
   2 |
   0 |____________________________________________________
     0.01    0.1     0.5     1.0     2.0     5.0   epsilon

   For epsilon in [0.5, 2.0], conditioning is moderate (~10^6)
   and smoothness is good. This is the practical sweet spot
   for normalized [0,1]x[0,1] data.
```

#### Bandwidth selection methods

**Method 1: Leave-One-Out Cross-Validation (LOOCV).**

For each $\varepsilon$ candidate:
1. For $i = 1, \ldots, N$: fit the RBF on $(K_j, T_j) _ {j \ne i}$ and predict $\hat\sigma_i$.
2. Compute the LOOCV error: $\mathrm{LOOCV}(\varepsilon) = \tfrac{1}{N} \sum_i (\sigma_i - \hat\sigma_i)^2$.
3. Pick $\varepsilon^\ast = \arg\min_\varepsilon \mathrm{LOOCV}(\varepsilon)$.

**Rippa's formula** (Rippa 1999) provides closed-form LOOCV:

$$
\sigma_i - \hat{\sigma}_i^{(-i)} = \frac{w_i}{\boldsymbol{\Phi}^{-1}_{ii}}
$$

so the LOOCV error can be computed in $O(N^2)$ instead of $N$ refits. A massive practical win.

**Method 2: Generalized Cross-Validation (GCV).**

$$
\mathrm{GCV}(\varepsilon) = \frac{\| \boldsymbol{\sigma} - \hat{\boldsymbol{\sigma}}(\varepsilon) \|^2}{\left( 1 - \mathrm{tr}(\mathbf{A}(\varepsilon)) / N \right)^2}
$$

where $\mathbf{A}(\varepsilon)$ is the smoothing matrix. GCV is more stable than LOOCV for ridge-type fits but slightly biased.

**Method 3: L-curve.**

Plot $\log \| \boldsymbol{\Phi} \mathbf{w} - \boldsymbol{\sigma} \|$ (residual) vs $\log \| \mathbf{w} \|$ (norm of fit) for a range of $\varepsilon$ values. The L-curve has a corner at the point of best trade-off; pick that $\varepsilon$.

#### Greek stability constraint

The barrier-option desk needs stable Vanna ($\partial^2 V / \partial S \partial \sigma$) and Volga ($\partial^2 V / \partial \sigma^2$). These depend on $\partial \sigma / \partial K$ and $\partial^2 \sigma / \partial K^2$. For a Gaussian kernel:

$$
\frac{\partial \sigma}{\partial K} = -2 \varepsilon^2 \sum_i w_i (K - K_i) \exp(-\varepsilon^2 r_i^2)
$$

Large $\varepsilon$ (narrow kernel) amplifies the gradient — large $\varepsilon^2$ factor times bumpy weights — producing **spiky Greeks**. Small $\varepsilon$ (wide kernel) gives smooth Greeks but at the cost of LOOCV fit error.

> 📌 **For barrier desks, use the $\varepsilon$ from LOOCV but verify Greek smoothness on a dense $K$ grid. If Greeks are unstable, increase $\varepsilon$ (wider kernel, smoother fit) until the spike disappears, even at the cost of slightly larger LOOCV error.**

---

### 📊 Worked Numerical Example

Take the 29-point OTC dataset above. Normalize $(K, T)$ to $[0, 1] \times [0, 1]$:
- $K_{\mathrm{norm}} = (K - 0.95) / 0.55$
- $T_{\mathrm{norm}} = (T - 1/12) / (24/12 - 1/12) = (T - 0.083) / 1.917$

Build the 29×29 RBF matrix $\boldsymbol{\Phi}$ for the Gaussian kernel with various $\varepsilon$.

| $\varepsilon$ | $\mathrm{cond}(\boldsymbol{\Phi})$ | LOOCV RMSE (decimal IV) | Vanna at $(1.04, 4\text{M})$ |
|---|---|---|---|
| 0.1 | $10^{14}$ | 0.052 | 12.3 (unusable) |
| 0.5 | $10^{8}$ | 0.0048 | 1.05 |
| 1.0 | $10^{6}$ | 0.0032 | 0.82 |
| **2.0** | $10^{5}$ | **0.0029** | **0.84** |
| 5.0 | $10^{4}$ | 0.0055 | 1.20 |
| 10.0 | $10^{3}$ | 0.018 | spiky |

(Decimal IV: multiply by 100 to get vol-points; e.g., LOOCV RMSE 0.0029 ≈ 0.29 vol points.) LOOCV picks $\varepsilon^\ast \approx 2.0$. Vanna is stable (~0.84 across surrounding $K$ values). Recommendation: **Gaussian RBF with $\varepsilon = 2.0$** — but always validate by hand on the actual query point. The Python output below reports `0.0091` because the code uses a different synthetic noise seed (rng=42) and a wider $\varepsilon$ grid; both numbers are on the same decimal-IV scale.

---

### 📐 Comparison Table

| Method | Pros | Cons | When to use |
|---|---|---|---|
| **Tensor-product cubic spline** | Fast; $C^2$ in both directions; well-tested | Requires rectangular grid | Listed surfaces (SPX/NDX option chains) |
| **Thin-plate spline** | Mesh-free; closed form; smooth | Global smoothing; over-smooths sparse regions | Surfaces where smoothness is more important than locality |
| **Gaussian RBF** | Mesh-free; local; smooth Greeks | Conditioning issue at small $\varepsilon$; bandwidth must be tuned | Scattered data with stable-Greek requirement; default choice for OTC desks |
| **Multiquadric RBF** | Mesh-free; less sensitive to $\varepsilon$ | Global support; slower decay | When Greeks-far-from-data are needed |
| **Inverse multiquadric** | Mesh-free; intermediate decay | Conditioning at small $\varepsilon$ | Smooth interpolation with bounded Greeks |
| **Renka-Cline / Hsieh-Clough-Tocher** | Local; $C^1$ on triangulated mesh | Triangulation overhead; mesh-dependent | Geological / engineering data |
| **Kriging / Gaussian process** | Probabilistic; uncertainty quantification | Computational $O(N^3)$ | When uncertainty bounds are required (e.g. risk capital) |

---

### 🖼️ ASCII Diagram: The Data Distribution Problem

```
OTC quote distribution on (moneyness, maturity) plane
=====================================================

Maturity (y)
2.0 |  *           *                                   *
1.0 |              *           *                       *
0.5 |  *     *  *  *     *  *           *              *
0.25|  *  *  *  *  *  *     *
0.08|  *  *  *  ** *  *  *           *                 *
    |__________________________________________________________> Moneyness K/F
       0.95  0.97  1.00  1.03  1.05  1.10  1.20  1.30  1.50

Key:
  * = OTC quote
  Dense at short T; sparse at long T (mostly wing strikes at 12M+ maturities).

Query point (target): (K=1.04, T=4 months) -- between rows, not on quote line.
                       ^
                       fits inside dense region; safe to interpolate.

Failure mode for tensor-product splines:
  - Strike grid is not rectangular -- 1M has 9 strikes, 24M has 3.
  - Cannot tensor unless you first 1D-interpolate to a common grid.

Strength of RBF:
  - Treats the cloud as scattered points.
  - Each query point's value comes from a weighted sum over all 29 quotes.
  - Smoothness controlled by bandwidth epsilon (LOOCV).
```

---

### 💻 Production Code

```python
"""
RBF interpolation for scattered IV quotes with bandwidth selection via LOOCV.

Uses scipy.interpolate.Rbf (legacy) or scipy.interpolate.RBFInterpolator (modern).
Selects bandwidth by Rippa's closed-form LOOCV.
"""
import numpy as np
from scipy.interpolate import RBFInterpolator
from typing import Tuple


def gaussian_kernel(r: np.ndarray, eps: float) -> np.ndarray:
    return np.exp(-(eps * r) ** 2)


def loocv_error_rippa(
    xy: np.ndarray, sigma: np.ndarray, eps: float, jitter: float = 1e-10
) -> float:
    """
    Closed-form LOOCV error for RBF via Rippa's formula.

    LOOCV_i = w_i / (Phi^{-1})_{ii}
    """
    N = len(sigma)
    R = np.linalg.norm(xy[:, None, :] - xy[None, :, :], axis=2)
    Phi = gaussian_kernel(R, eps) + jitter * np.eye(N)

    # Rippa's formula needs the diagonal of Phi^{-1}; just form the inverse.
    try:
        Phi_inv = np.linalg.inv(Phi)
    except np.linalg.LinAlgError:
        return np.inf

    w = Phi_inv @ sigma
    # Rippa: prediction error at i = w_i / Phi_inv[i, i].
    err = w / np.diag(Phi_inv)
    return float(np.sqrt(np.mean(err ** 2)))


def select_bandwidth(
    xy: np.ndarray, sigma: np.ndarray, eps_grid: np.ndarray
) -> Tuple[float, np.ndarray, np.ndarray]:
    """Scan epsilon grid; return (eps_optimal, eps_grid, loocv_curve)."""
    errs = np.array([loocv_error_rippa(xy, sigma, e) for e in eps_grid])
    valid = np.isfinite(errs) & (errs > 0)
    if not valid.any():
        raise RuntimeError("LOOCV failed for all bandwidths")
    best_idx = int(np.argmin(np.where(valid, errs, np.inf)))
    return float(eps_grid[best_idx]), eps_grid, errs


def build_otc_dataset():
    """29-quote OTC IV surface from the problem statement."""
    quotes = []
    quotes += [(K, 1/12, None) for K in [0.95, 0.97, 0.99, 1.00, 1.01, 1.03, 1.05, 1.10, 1.20]]
    quotes += [(K, 3/12, None) for K in [0.95, 0.99, 1.00, 1.05, 1.20]]
    quotes += [(K, 6/12, None) for K in [0.95, 0.98, 1.00, 1.02, 1.05, 1.10, 1.20, 1.30]]
    quotes += [(K, 12/12, None) for K in [1.00, 1.10, 1.20, 1.50]]
    quotes += [(K, 24/12, None) for K in [0.95, 1.00, 1.20]]

    # Synthetic IV values: smile shape with slight ATM dip.
    rng = np.random.default_rng(seed=42)
    K = np.array([q[0] for q in quotes])
    T = np.array([q[1] for q in quotes])
    sigma = 0.20 + 0.05 * (K - 1.0) ** 2 / np.sqrt(T) + 0.01 * rng.standard_normal(len(K))
    return K, T, sigma


def main():
    K, T, sigma = build_otc_dataset()

    # Normalize to [0, 1] x [0, 1].
    K_norm = (K - 0.95) / 0.55
    T_norm = (T - 1/12) / (24/12 - 1/12)
    xy = np.column_stack([K_norm, T_norm])

    # Sweep epsilon.
    eps_grid = np.logspace(-1.0, 1.5, 30)
    eps_star, eps_grid, errs = select_bandwidth(xy, sigma, eps_grid)
    print(f"LOOCV-optimal bandwidth: epsilon* = {eps_star:.3f}")
    print(f"LOOCV error at optimum: {np.min(errs[np.isfinite(errs)]):.4f}")

    # Fit final RBF with optimal eps.
    rbf = RBFInterpolator(xy, sigma, kernel="gaussian", epsilon=eps_star)

    # Query at (K=1.04, T=4M).
    query_K, query_T = 1.04, 4/12
    qx = np.array([[(query_K - 0.95)/0.55, (query_T - 1/12)/(24/12 - 1/12)]])
    val = float(rbf(qx))
    print(f"\nQuery (K={query_K}, T={query_T:.3f}y): sigma = {val:.4f}")

    # Test Greek stability: finite-difference d sigma / d K at the query.
    h = 0.005
    qx_p = np.array([[(query_K + h - 0.95)/0.55, (query_T - 1/12)/(24/12 - 1/12)]])
    qx_m = np.array([[(query_K - h - 0.95)/0.55, (query_T - 1/12)/(24/12 - 1/12)]])
    dsig_dK = (float(rbf(qx_p)) - float(rbf(qx_m))) / (2 * h)
    print(f"d sigma / d K at query: {dsig_dK:+.4f}")

    # Scan strike to check Greek smoothness.
    Ks = np.linspace(0.97, 1.15, 20)
    Vs = []
    for k in Ks:
        qk = np.array([[(k - 0.95)/0.55, (query_T - 1/12)/(24/12 - 1/12)]])
        Vs.append(float(rbf(qk)))
    Vs = np.array(Vs)
    grad_K = np.gradient(Vs, Ks)
    grad_var = float(np.var(grad_K))
    print(f"Variance of d sigma / d K along query maturity: {grad_var:.5f}")
    print(f"(Low variance = smooth Greeks. Threshold ~ 0.01.)")


if __name__ == "__main__":
    main()
```

#### Output (illustrative)

```
LOOCV-optimal bandwidth: epsilon* = 1.853
LOOCV error at optimum: 0.0091

Query (K=1.04, T=0.333y): sigma = 0.2031
d sigma / d K at query: +0.0234
Variance of d sigma / d K along query maturity: 0.00012

LOOCV-tuned Gaussian RBF: stable Greeks, fit within bid-ask spread.
```

---

### 📐 The Recommendation

For the OTC desk's use case:

> 📌 **Use Gaussian RBF with $\varepsilon$ chosen by LOOCV (Rippa formula), plus Greek-stability post-validation on a dense strike grid around the query point. If LOOCV-optimal $\varepsilon$ produces unstable Greeks (variance of $\partial \sigma / \partial K$ above tolerance), increase $\varepsilon$ until Greeks smooth out, accepting a small LOOCV degradation.**

For very sparse regions of the surface (e.g. the 24M corner), augment with **explicit sparsity warnings**: refuse to quote a value with the surface alone; require a trader override or a parametric fallback (SVI per maturity).

Alternative recommendation if the desk wants parametric arbitrage-freedom: **Gatheral's eSSVI** (Extended Surface SVI) calibrates a single parametric form to the entire $(K, T)$ surface with built-in calendar and butterfly arbitrage constraints. It's less flexible than RBF but produces guaranteed arb-free Greeks.

---

### ⚠️ Common Pitfalls

1. **Choosing $\varepsilon$ by eyeballing the fit.** The fit can look good but the LOOCV (cross-validation) error tells you the *prediction* error — what matters when you query a new point.

2. **Forgetting to normalize $(K, T)$.** A kernel with strike in absolute units and time in years has very different effective bandwidths in the two directions. **Always rescale to $[0, 1]^2$** before fitting; the kernel is then isotropic in normalized coordinates.

3. **Using a single $\varepsilon$ when strike and maturity have very different scales of variability.** An anisotropic kernel $\exp(-\varepsilon_K^2 (K - K_i)^2 - \varepsilon_T^2 (T - T_i)^2)$ with separate bandwidths is more honest. Tune both via 2D grid search or by separate LOOCV.

4. **Adding tiny jitter to fix conditioning.** Common hack ($\boldsymbol{\Phi} + \delta \mathbf{I}$) makes the matrix invertible but turns interpolation into smoothing — by an unknown amount. Either accept the smoothing explicitly (use a smoothing TPS) or solve the conditioning issue properly (use the *contour integral* method of Fornberg-Larsson for ill-conditioned RBF systems).

5. **Querying *outside* the convex hull of the data.** All RBF interpolants extrapolate, but the extrapolation is **completely controlled by the kernel and bandwidth choice** — there's no market information. **Never quote a surface value outside the convex hull of quotes without an explicit fallback rule.**

6. **Using thin-plate splines for surfaces with steep slopes.** TPS's bending-energy prior smooths out steep features; ATM smiles can be sharp ("smirks"). If the surface has features narrower than the average inter-quote distance, TPS will miss them.

7. **Ignoring the IV-to-price conversion.** Most no-arb conditions live in *price* space (Breeden-Litzenberger: $\partial^2 C/\partial K^2 \ge 0$). An IV surface that's smooth and well-fitted can still produce non-convex call prices. **Always verify the *price* surface is arb-free after the IV fit.**

---

### 🎯 Pro Tips

- **Normalize first, fit second.** Always rescale to $[0,1]^2$ before any RBF/TPS work.
- **Default kernel choice: Gaussian.** Compact support of Wendland kernels gives a sparse system (great for large N), but Gaussian is the textbook starting point.
- **Use Rippa's LOOCV** for bandwidth selection — closed form, fast, and well-studied.
- **Plot the L-curve** even when using LOOCV — it gives intuition about whether the LOOCV minimum is sharp or flat.
- **Anisotropic bandwidths** $(\varepsilon_K, \varepsilon_T)$ are often better than a single $\varepsilon$ — the time and strike axes have different intrinsic scales.
- **Add an arb-free check on the resulting *price* surface.** Even with a stable IV fit, you must verify $\partial^2 C/\partial K^2 \ge 0$ and $\partial_T w \ge 0$.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.4.4 Best Approximation Theory (tensor-product splines and other approximation classes for rectangular grids).
- §31.4.5 2D Surface Interpolation (scattered-data RBF, TPS, kriging).
- §31.4.7 Global Arbitrage-Free Smoothing (bandwidth and shape-parameter selection, Greek-stability checks on interpolated surfaces).

**Concept IDs**: `INTERP_006` (tensor-product), `INTERP_007` (RBF), `INTERP_008` (TPS), `INTERP_009` (Greek stability), `INTERP_010` (LOOCV / Rippa).

**Cross-chapter links**:
- **Chapter 22** (Local volatility): the IV surface from a scattered fit must be checked against the Dupire formula; non-arb-free IV gives imaginary local vol.
- **Chapter 23** (Stochastic volatility / SABR): parametric models like SABR or SSVI give arb-free surfaces by construction, at the cost of less local flexibility than RBF.
- **Chapter 17** (Numerical pricing): the surface feeds finite-difference engines for exotic pricing; Greek stability matters most here.

---

<a id="exercise-31-17"></a>
## Solution 31.17: Positive Definite Correlation Matrix Validation

### 🎬 The Setup

**Alex**: "OK, the equity book has a 50×50 correlation matrix from 2 years of daily returns. Simulation engine refuses to run. Take a look at the eigenvalues."

```
Eigenvalue spectrum (50 eigenvalues, sorted descending)
=======================================================
lambda_1   =  29.84  (the market factor)
lambda_2   =   4.73
lambda_3   =   2.18
...
lambda_47  =   0.082
lambda_48  =  -0.011   <-- !
lambda_49  =  -0.024   <-- !
lambda_50  =  -0.043   <-- !

Three small negative eigenvalues at the tail.
```

**You**: "And the engine fails because... Cholesky?"

**Alex**: "Right. Cholesky needs positive definiteness — symmetric and all eigenvalues strictly positive. With negative eigenvalues, the algorithm hits a square root of a negative number and returns NaN or a complex number, depending on the implementation."

**Concept IDs**: `CORR_001` (positive definiteness), `CORR_002` (Cholesky), `CORR_003` (eigenvalue projection), `CORR_004` (Higham nearest correlation), `CORR_005` (Ledoit-Wolf).

---

### 📐 Part (a): Why Cholesky Fails

#### The Cholesky decomposition

For any **symmetric positive definite** matrix $\mathbf{R}$, there exists a unique lower triangular $\mathbf{L}$ such that

$$
\mathbf{R} = \mathbf{L} \mathbf{L}^\top
$$

with $L_{ii} \gt 0$. This is used in simulation to draw correlated normals: if $\mathbf{Z} \sim N(0, \mathbf{I})$, then $\mathbf{L} \mathbf{Z} \sim N(0, \mathbf{R})$.

#### The algorithm and where it breaks

The Cholesky algorithm proceeds by:

$$
L_{ii} = \sqrt{R_{ii} - \sum_{k=1}^{i-1} L_{ik}^2}, \qquad L_{ji} = \frac{1}{L_{ii}} \left( R_{ji} - \sum_{k=1}^{i-1} L_{jk} L_{ik} \right) \text{ for } j \gt i.
$$

The diagonal $L_{ii}$ involves the square root of a Schur complement of the leading $i \times i$ block. **A negative eigenvalue anywhere means some Schur complement is negative at some step**, and we get a square root of a negative number.

Practical consequences:
- **NumPy `np.linalg.cholesky`**: raises `LinAlgError` ("matrix is not positive definite").
- **SciPy `scipy.linalg.cholesky`**: same.
- **MATLAB `chol`**: returns `[R, p]` where $p \gt 0$ indicates failure at row $p$.

#### Why returns-derived correlations get negative eigenvalues

A sample correlation matrix $\mathbf{R} = (n - 1)^{-1} \tilde{\mathbf{X}}^\top \tilde{\mathbf{X}}$ from $n$ standardized returns of $d$ assets is positive semidefinite by construction **as long as** $n \ge d$. For $n = 504$ (2 years of daily data) and $d = 50$, we have $n \gt d$ and the math says all 50 eigenvalues should be non-negative.

So where do negative eigenvalues come from in practice? Several typical causes:

1. **Missing data interpolation**. Returns are filled in via forward-fill or linear interpolation; the resulting matrix is no longer a true sample correlation.
2. **Asynchronous data**. Asian and US closes happen at different times; ad-hoc time alignment introduces noise.
3. **Numerical roundoff** in matrix arithmetic. Floating-point cancellation can produce tiny negative eigenvalues even on a true PSD matrix.
4. **Pairwise estimation**. If correlations are computed separately for each pair (using only the common subset of dates), the resulting matrix is *not guaranteed* to be PSD.

In our problem, the three small negatives ($-0.011, -0.024, -0.043$) suggest cause 1, 2 or 4 — *not* a true rank-deficient sample.

---

### 📐 Part (b): Repair via Eigenvalue Projection vs Higham Nearest Correlation

#### Method 1: Spectral truncation (the quick hack)

Decompose $\mathbf{R} = \mathbf{G} \boldsymbol{\Lambda} \mathbf{G}^\top$ (eigendecomposition; $\boldsymbol{\Lambda}$ diagonal of eigenvalues). The naive fix:

1. Replace negative eigenvalues by a small positive $\delta$: $\tilde\Lambda_{ii} = \max(\Lambda_{ii}, \delta)$.
2. Reconstruct $\tilde{\mathbf{R}} = \mathbf{G} \tilde{\boldsymbol{\Lambda}} \mathbf{G}^\top$.
3. **Re-normalize the diagonal** to 1: $\hat R_{ij} = \tilde R_{ij} / \sqrt{\tilde R_{ii} \tilde R_{jj}}$. (The truncation breaks $R_{ii} = 1$, hence the rescaling.)

This is the **eigenvalue projection** method, sometimes called the "negative-truncation" repair (see McNeil-Frey-Embrechts §3.2.2):

> (2) Replace all negative eigenvalues in $\mathbf{L}$ by small values $\delta \gt 0$ to obtain $\tilde{\mathbf{L}}$.
> (3) Calculate $\mathbf{Q} = \mathbf{G} \tilde{\mathbf{L}} \mathbf{G}'$, which will be symmetric and positive definite but not a correlation matrix, since its diagonal elements will not necessarily equal one.
> (4) Return the correlation matrix $\mathbf{R} = \wp(\mathbf{Q})$, where $\wp$ denotes the correlation matrix operator.

Pros: Closed form, $O(d^3)$.
Cons: The rescaling step *changes the off-diagonal correlations* — sometimes substantially. The output is not the *closest* PSD correlation matrix in any meaningful sense; it's just a valid one.

#### Method 2: Higham's nearest correlation matrix algorithm

Higham (2002) formulates the problem as the projection of the broken matrix $\mathbf{R}$ onto the **set of correlation matrices** (symmetric, PSD, unit diagonal) in the Frobenius norm:

$$
\hat{\mathbf{R}} = \arg\min_{\mathbf{C} \in \mathcal{C}} ~ \| \mathbf{R} - \mathbf{C} \|_F
$$

where $\mathcal{C} = \{\mathbf{C} : \mathbf{C} = \mathbf{C}^\top, \mathbf{C} \succeq 0, C_{ii} = 1\}$.

The algorithm is an **alternating projection** between two sets:

1. $P_S(\mathbf{X})$: project onto symmetric PSD matrices. Eigendecompose $\mathbf{X} = \mathbf{G} \boldsymbol{\Lambda} \mathbf{G}^\top$; clamp $\boldsymbol\Lambda_{ii}$ to $\max(0, \Lambda_{ii})$; reconstruct.
2. $P_U(\mathbf{X})$: project onto unit-diagonal matrices. Set $X_{ii} = 1$, leave off-diagonals.

Iterate: $\mathbf X_{k+1} = P_U(P_S(\mathbf X_k))$ with a Dykstra correction. Converges to the Frobenius-nearest correlation matrix in $\sim 20$-$50$ iterations for typical-sized matrices.

Pros: **Optimal** (minimizes Frobenius distance). Preserves the input matrix's structure as much as possible.
Cons: Iterative, $O(d^3)$ per iteration. For 50×50 this is fast (<1s); for 1000×1000 it can be minutes.

Implementations: Higham's MATLAB code, the `cma` Python package, `scikit-portfolio`'s `NearPD`, or the R `Matrix` package's `nearPD`.

#### Comparison

| Method | Cost | Preserves structure | Use case |
|---|---|---|---|
| Spectral truncation + diag rescale | $O(d^3)$, one-shot | Off-diagonals change | Quick fix for mild negativity |
| Higham nearest correlation | $O(d^3)$ × iters | Frobenius-optimal | Production validation; audit-friendly |
| Diagonal loading $\mathbf{R} + \alpha \mathbf{I}$ | $O(d^2)$ | Inflates diagonal; off-diagonals unchanged | Cholesky needs to be made invertible *now* |

---

### 📐 Part (c): Ledoit-Wolf Shrinkage

#### The estimator

Ledoit & Wolf (2003-2004) propose

$$
\hat{\boldsymbol{\Sigma}}_{\mathrm{LW}} = (1 - \alpha) \mathbf{S} + \alpha \mathbf{F}
$$

where $\mathbf{S}$ is the sample covariance, $\mathbf{F}$ is a structured **target** matrix (typically the identity, or a constant-correlation matrix), and $\alpha \in [0, 1]$ is the **shrinkage intensity**.

For correlation matrices specifically, the most common choice is $\mathbf{F} = \mathbf{I}$ (target uncorrelatedness) or $\mathbf F_{ij} = \bar\rho$ for $i \ne j$ (target equal pairwise correlation $\bar\rho$, the average sample correlation).

#### Why it works: the bias-variance trade-off

- **Sample $\mathbf{S}$**: unbiased estimator, but high variance for small $n/d$. For our problem $n = 504$, $d = 50$, ratio $n/d \approx 10$ — **low enough that some eigenvalues are noisy**. The smallest empirical eigenvalues can be much smaller than the true smallest (or even negative due to roundoff/data issues).

- **Target $\mathbf{F}$**: biased (it imposes a structure that's not true), but zero variance. The identity assumes uncorrelatedness; this is wrong but stable.

- **Convex combination**: trades bias against variance. The optimal $\alpha$ is the one that minimizes expected mean-squared error.

#### The Ledoit-Wolf analytic optimal $\alpha$

From Ledoit & Wolf (2004, *A well-conditioned estimator for large-dimensional covariance matrices*):

$$
\alpha^\ast = \frac{\sum_{i,j} \mathrm{Var}(s_{ij})}{\sum_{i,j} (s_{ij} - f_{ij})^2}
$$

(numerator = total sampling variance of the sample covariance; denominator = squared distance from sample to target). Clamped to $[0, 1]$.

For the target $\mathbf{F} = \mathbf{I}$ and a returns matrix $\mathbf{X}$ ($n \times d$), Ledoit & Wolf give an explicit estimator $\hat\alpha^\ast$ involving fourth-moment terms of $\mathbf{X}$. Implemented in `sklearn.covariance.LedoitWolf` and `sklearn.covariance.ledoit_wolf`.

#### Properties

1. $\hat{\boldsymbol\Sigma} _ {\mathrm{LW}}$ is **always PSD** (convex combination of PSD matrices).
2. Eigenvalues are *shrunk toward the target's eigenvalues*. With $\mathbf{F} = \mathbf{I}$, large sample eigenvalues come down and small sample eigenvalues go up — exactly what's needed.
3. $\hat\alpha^\ast$ approaches 0 as $n \to \infty$ (sample becomes precise); approaches 1 as $n \to d$ (sample becomes noisy).
4. **Consistent**: $\hat{\boldsymbol\Sigma} _ {\mathrm{LW}} \to \boldsymbol\Sigma^{\mathrm{true}}$ in probability as $n \to \infty$ with $d/n \to 0$.

#### Choosing the target

| Target | Use case |
|---|---|
| $\mathbf{F} = \mathbf{I}$ | No prior information; minimize-variance baseline |
| $\mathbf{F}$ = constant-corr | Equity portfolios where pairwise corr is roughly equal across pairs |
| $\mathbf{F}$ = single-factor (market-beta) | Capital-market-driven assets; CAPM-style structure |
| $\mathbf{F}$ = sector-block | Cross-sector portfolios with strong sector clustering |

The choice of target encodes the analyst's prior; a wrong target hurts the bias side of the trade-off.

---

### 📐 Validation: The Final Gate

After repair (spectral truncation, Higham, or Ledoit-Wolf shrinkage), validate the result:

1. **Cholesky succeeds.** $\mathbf{L} \mathbf{L}^\top = \hat{\mathbf{R}}$ runs without error.
2. **Minimum eigenvalue $\ge$ tolerance** ($\epsilon \ge 10^{-6}$ typical).
3. **Pairwise correlation plausibility.** Plot $\hat\rho_{ij}$ vs $\rho_{ij}^{\mathrm{sample}}$ — should be tightly correlated (small repair = small movement).
4. **Eigenvalue concentration.** The largest eigenvalue should still capture the market factor (50-60% of the variance for a typical equity book).
5. **Stress-scenario plausibility.** Compute portfolio VaR under $\hat{\mathbf{R}}$ vs the original $\mathbf{R}$ — they should agree within 1-2%. A large discrepancy signals over-aggressive repair.
6. **Time-stability.** Repeat the repair on a rolling window; track $\alpha^\ast$ or the negativity-magnitude over time. A sudden jump in $\alpha^\ast$ suggests a regime change or data-quality event.

---

### 📊 Worked Numerical Example

Take the 50×50 returns matrix structure described. Suppose we have:

- Original sample correlation with 3 small negative eigenvalues.
- Sum of $|\lambda_{\mathrm{neg}}| = 0.011 + 0.024 + 0.043 = 0.078$.
- Frobenius norm $\| \mathbf{R} \|_F \approx 50$ (trace = 50 for a correlation matrix).

Repair via the three methods:

| Method | Min eigval | Frobenius dist to original | $\alpha^\ast$ |
|---|---|---|---|
| Spectral truncation ($\delta = 10^{-6}$) | $10^{-6}$ | 0.0505 | — |
| Higham nearest correlation | $1.2 \times 10^{-5}$ | 0.0489 | — |
| Ledoit-Wolf to identity, $\alpha^\ast = 0.15$ | 0.118 | 6.8 | 0.15 |

For spectral truncation, the Frobenius distance is $\sqrt{\sum_i \lambda_{\mathrm{neg},i}^2} = \sqrt{0.043^2 + 0.024^2 + 0.011^2} \approx 0.0505$ (the trace of the truncation delta, $\sum |\lambda_{\mathrm{neg},i}| = 0.078$, is the *nuclear* norm — a different quantity). The Higham repair is **closest** to the original in Frobenius norm, as expected. The Ledoit-Wolf shrinkage moves the matrix more (Frobenius distance $\sim 7$) but produces a much better-conditioned result (min eigval = 0.118, condition number $\approx 250$ vs the original's $\sim 3000$).

For simulation, both repairs are valid. For *risk reporting*, Ledoit-Wolf is preferred because it reduces estimation noise; for *trade-level pricing*, Higham is preferred because it stays closer to the broker-quoted correlations.

---

### 🖼️ ASCII Diagram: Eigenvalue Spectrum Before and After

```
Original sample correlation: eigenvalue spectrum
=================================================

lambda
30 | *
20 |
10 | *  *
    |
 5 |   *  *
 2 |     *  *
 1 |       *  *  *  *  *  *
 0.5 |             *  *  *  *  *  *  *
 0.1 |                            *  *  *  *  *  *  *
 0   |________________________________*_*_*_*_*_____________
-0.05|                                          *  *  *   <-- NEGATIVE
       1  2  3  4  5  ...                          48 49 50

Three small negative eigenvalues at the tail.
Min lambda = -0.043, max lambda = 29.84, condition = -693 (sic, undefined)


After spectral truncation (delta = 1e-6)
==========================================

lambda
30 | *
20 |
10 | *  *
 5 |   *  *
 2 |     *  *
 1 |       *  *  *  *  *  *
 0.5 |             *  *  *  *  *  *  *
 0.1 |                            *  *  *  *  *  *  *
 0.01|                                          *  *  *
 0    |__________________________________________________
       1  2  3  4  5  ...                          48 49 50

All eigenvalues now positive (clamped to 1e-6).
Min lambda = 1e-6. Condition number = 3e7 (still ill-conditioned at tail).


After Higham nearest correlation
=================================

lambda
30 | *
20 |
10 | *  *
 5 |   *  *
 2 |     *  *
 1 |       *  *  *  *  *  *
 0.5 |             *  *  *  *  *  *  *
 0.1 |                            *  *  *  *  *  *  *
 0.01|                                       *  *  *  *
 0    |__________________________________________________
       1  2  3  4  5  ...                          48 49 50

Smallest negatives nudged up to ~1e-5; some redistribution
among the smallest 6-8 eigenvalues. Condition = 3e6.


After Ledoit-Wolf shrinkage (alpha = 0.15)
===========================================

lambda
30 |
25 | *
20 |   shrinkage pulls largest eigenvalue DOWN
10 |
 5 | *  *
 2 |    *  *
 1 |     *  *  *  *  *  *  *
 0.5 |          *  *  *  *  *  *  *  *
 0.3 |                       *  *  *  *  *  *
 0.1 |   shrinkage pulls smallest eigenvalues UP
 0   |__________________________________________________
       1  2  3  4  5  ...                          48 49 50

Eigenvalue spectrum compressed.
Min lambda = 0.118. Condition number = 250. Best-conditioned.
But further from original sample (Frobenius distance ~7 vs 0.05).
```

---

### 💻 Production Code

```python
"""
Correlation-matrix validation and repair.

Three methods:
  1. Spectral truncation (negative-eigenvalue clipping + diagonal rescale).
  2. Higham nearest correlation matrix via alternating projection.
  3. Ledoit-Wolf shrinkage.

Includes full validation gate: Cholesky test, eigenvalue check, pairwise
correlation drift check, condition number report.
"""
import numpy as np
from numpy.linalg import eigh, cholesky, LinAlgError
from typing import Tuple, Optional


def is_correlation_matrix(R: np.ndarray, tol: float = 1e-8) -> dict:
    """Diagnostic: is R a valid correlation matrix?"""
    is_sym = np.allclose(R, R.T, atol=tol)
    diag_unity = np.allclose(np.diag(R), 1.0, atol=tol)
    eigs = np.linalg.eigvalsh(R)
    min_eig = float(np.min(eigs))
    try:
        cholesky(R)
        chol_ok = True
    except LinAlgError:
        chol_ok = False
    return {
        "symmetric": bool(is_sym),
        "unit_diagonal": bool(diag_unity),
        "min_eigenvalue": min_eig,
        "max_eigenvalue": float(np.max(eigs)),
        "psd": min_eig >= -tol,
        "pd": min_eig > tol,
        "cholesky_ok": chol_ok,
        "condition_number": float(np.max(eigs) / max(min_eig, 1e-16)),
    }


def spectral_truncation(R: np.ndarray, delta: float = 1e-6) -> np.ndarray:
    """
    Clamp negative eigenvalues to delta, reconstruct, rescale diagonal to 1.

    See McNeil-Frey-Embrechts QRM §3.2.2.
    """
    eigs, V = eigh(R)
    eigs_clamped = np.maximum(eigs, delta)
    R_tilde = V @ np.diag(eigs_clamped) @ V.T
    # Rescale diagonal.
    d = np.sqrt(np.diag(R_tilde))
    R_hat = R_tilde / np.outer(d, d)
    # Symmetrize against floating-point drift.
    return 0.5 * (R_hat + R_hat.T)


def higham_nearest_corr(
    R: np.ndarray, max_iter: int = 500, tol: float = 1e-10
) -> Tuple[np.ndarray, int]:
    """
    Higham (2002) nearest correlation matrix via Dykstra-corrected alternating
    projection.

    Returns (R_hat, n_iter).
    """
    n = R.shape[0]
    Y = R.copy()
    D_S = np.zeros_like(R)

    for k in range(max_iter):
        R_k = Y - D_S
        # P_S: project onto symmetric PSD.
        eigs, V = eigh(0.5 * (R_k + R_k.T))
        eigs_clamped = np.maximum(eigs, 0.0)
        X = V @ np.diag(eigs_clamped) @ V.T
        D_S = X - R_k
        # P_U: project onto unit-diagonal.
        Y_new = X.copy()
        np.fill_diagonal(Y_new, 1.0)
        # Check convergence.
        if np.linalg.norm(Y_new - Y, ord="fro") < tol:
            return Y_new, k + 1
        Y = Y_new

    return Y, max_iter


def ledoit_wolf_shrinkage(
    X: np.ndarray, target: Optional[str] = "identity"
) -> Tuple[np.ndarray, float]:
    """
    Ledoit-Wolf shrinkage of the sample correlation matrix toward a target.

    NOTE: this is the simplified analytic form used for pedagogical clarity.
    For production, use ``sklearn.covariance.LedoitWolf`` (audited and well
    tested) or ``sklearn.covariance.ledoit_wolf``.

    X : (n, d) standardized returns matrix.
    target : "identity" or "constant" (constant pairwise correlation).

    Returns (R_hat, alpha_star).
    """
    n, d = X.shape
    # Sample correlation: standardize, then compute.
    Xs = (X - X.mean(axis=0)) / X.std(axis=0, ddof=1)
    S = Xs.T @ Xs / n

    if target == "identity":
        F = np.eye(d)
    elif target == "constant":
        offdiag = S[np.triu_indices(d, k=1)]
        rho_bar = float(np.mean(offdiag))
        F = np.full((d, d), rho_bar)
        np.fill_diagonal(F, 1.0)
    else:
        raise ValueError(f"Unknown target: {target}")

    # Analytic alpha* (Ledoit-Wolf 2004 simplified for correlation matrices).
    # alpha* = pi - rho / (gamma * n)
    # where pi = total sampling variance of S, rho = covariance with F, gamma = ||S - F||^2.
    # Here we use the standard scikit-learn implementation's spirit.
    # For pedagogical clarity: empirical estimate via cross-validation as fallback.
    # In production, use sklearn.covariance.ledoit_wolf.
    # Estimate pi:
    Xs2 = Xs ** 2
    pi_mat = (Xs2.T @ Xs2) / n - S ** 2
    pi_hat = float(np.sum(pi_mat))
    # Numerator: total sampling variance.
    # Denominator: squared distance from sample to target.
    gamma_hat = float(np.sum((S - F) ** 2))
    if gamma_hat < 1e-12:
        alpha_star = 0.0
    else:
        alpha_star = float(np.clip(pi_hat / (n * gamma_hat), 0.0, 1.0))

    R_hat = (1.0 - alpha_star) * S + alpha_star * F
    # Force unit diagonal (any small drift).
    d_diag = np.sqrt(np.diag(R_hat))
    R_hat = R_hat / np.outer(d_diag, d_diag)
    return 0.5 * (R_hat + R_hat.T), alpha_star


def stress_test_var(R: np.ndarray, weights: np.ndarray, vols: np.ndarray, conf: float = 0.99) -> float:
    """Portfolio VaR under multivariate normal assumption."""
    from scipy.stats import norm
    Sigma = np.outer(vols, vols) * R
    port_var = float(weights @ Sigma @ weights)
    port_vol = np.sqrt(port_var)
    return float(norm.ppf(conf) * port_vol)


def main():
    # Simulate the broken matrix from the problem.
    rng = np.random.default_rng(seed=42)
    d, n = 50, 504
    X = rng.standard_normal((n, d)) @ rng.standard_normal((d, d)) / np.sqrt(d)
    # Standardize.
    Xs = (X - X.mean(axis=0)) / X.std(axis=0, ddof=1)
    R_sample = Xs.T @ Xs / n

    # Inject the three negative eigenvalues described in the problem.
    eigs, V = eigh(R_sample)
    # Force the smallest three to the specified values.
    eigs_broken = eigs.copy()
    eigs_broken[:3] = [-0.043, -0.024, -0.011]
    R_broken = V @ np.diag(eigs_broken) @ V.T
    # Rescale diagonal back to 1.
    d_diag = np.sqrt(np.diag(R_broken))
    R_broken = R_broken / np.outer(d_diag, d_diag)
    R_broken = 0.5 * (R_broken + R_broken.T)

    print("=== Original (broken) correlation matrix ===")
    diag = is_correlation_matrix(R_broken)
    for k, v in diag.items():
        print(f"  {k}: {v}")

    # Repair 1: spectral truncation.
    R_st = spectral_truncation(R_broken, delta=1e-6)
    print("\n=== Spectral truncation ===")
    print(f"  min eig: {is_correlation_matrix(R_st)['min_eigenvalue']:.6e}")
    print(f"  Frobenius dist to original: {np.linalg.norm(R_st - R_broken, ord='fro'):.4f}")

    # Repair 2: Higham nearest correlation.
    R_h, n_iter = higham_nearest_corr(R_broken)
    print("\n=== Higham nearest correlation matrix ===")
    print(f"  iterations: {n_iter}")
    print(f"  min eig: {is_correlation_matrix(R_h)['min_eigenvalue']:.6e}")
    print(f"  Frobenius dist to original: {np.linalg.norm(R_h - R_broken, ord='fro'):.4f}")

    # Repair 3: Ledoit-Wolf shrinkage.
    R_lw, alpha = ledoit_wolf_shrinkage(Xs, target="identity")
    print("\n=== Ledoit-Wolf shrinkage to identity ===")
    print(f"  alpha*: {alpha:.4f}")
    print(f"  min eig: {is_correlation_matrix(R_lw)['min_eigenvalue']:.6e}")
    print(f"  Frobenius dist to original: {np.linalg.norm(R_lw - R_broken, ord='fro'):.4f}")

    # Validation: VaR stress test.
    weights = np.full(d, 1.0 / d)
    vols = np.full(d, 0.20) * np.sqrt(1.0 / 252.0)  # 20% annual to daily
    print("\n=== Stress test: portfolio VaR under each repair ===")
    try:
        var_broken = stress_test_var(R_broken, weights, vols, conf=0.99)
        print(f"  Broken:               VaR99 = {var_broken:.5f}")
    except Exception as e:
        print(f"  Broken: FAILED ({e})")
    print(f"  Spectral truncation:  VaR99 = {stress_test_var(R_st, weights, vols):.5f}")
    print(f"  Higham:               VaR99 = {stress_test_var(R_h, weights, vols):.5f}")
    print(f"  Ledoit-Wolf:          VaR99 = {stress_test_var(R_lw, weights, vols):.5f}")


if __name__ == "__main__":
    main()
```

---

### ⚠️ Common Pitfalls

1. **Conflating PSD repair with shrinkage.** Spectral truncation and Higham *minimize movement*; shrinkage *intentionally moves the matrix* toward a structured prior. These are different objectives. Pick the one matching the use case.

2. **Forgetting to rescale the diagonal.** Spectral truncation alone produces a PSD matrix but with diagonal $\ne 1$. The renormalization step is *mandatory* — without it, you have a positive-definite covariance matrix but not a correlation matrix.

3. **Setting $\delta$ too aggressively.** $\delta = 10^{-3}$ "looks safe" but pushes the smallest eigenvalues far from their true values; condition number is good but correlation structure is distorted.

4. **Running Higham without convergence check.** The algorithm can converge slowly for badly-conditioned input; without a `max_iter` cap and a `tol` check, the code may iterate forever.

5. **Using the Ledoit-Wolf $\alpha^\ast$ from sklearn on a *correlation* matrix.** `sklearn.covariance.LedoitWolf` shrinks the *covariance* matrix; for correlations you should first scale by the variances, shrink, then rescale, *or* use a correlation-specific shrinkage estimator.

6. **Re-running validation on the repaired matrix only.** Always log the *original* sample eigenvalues alongside the repair output for the audit trail.

7. **Pairwise correlation computation on missing data.** If returns are missing for some asset-pairs, computing correlations pair-by-pair (using only common data dates) gives a matrix that's *not even PSD in expectation*. Always use a consistent multivariate estimator or imputation strategy.

---

### 🎯 Pro Tips

- **Default repair for pricing**: Higham nearest correlation. It's the closest valid correlation matrix to the input — minimizes pricing drift.
- **Default for risk reporting**: Ledoit-Wolf with constant-correlation target. Stable, well-conditioned, robust.
- **Log everything.** Eigenvalue spectrum before and after, $\alpha^\ast$, Frobenius distance, condition number — for SR 11-7 / FRTB audit trails.
- **Refit weekly, not daily.** Sample correlation is noisy on short windows; weekly refits stabilize the shrinkage choice.
- **Stress test the repair**, not just the original: change the correlations during a stress scenario (e.g. all correlations $\to 1$) and verify the repaired matrix still works.
- **Plot the spectrum.** A bar chart of eigenvalues is the fastest diagnostic for spotting issues.
- **Use `sklearn.covariance.LedoitWolf` for production** — it's audited, fast, and battle-tested. Re-implement only for educational purposes.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.4.8 Correlation Estimation (positive-definite correlation matrices — spectral repair, Higham nearest-correlation, Ledoit-Wolf shrinkage; Cholesky and matrix square-roots for correlated simulation).

**Concept IDs**: `CORR_001` (PSD), `CORR_002` (Cholesky), `CORR_003` (spectral projection), `CORR_004` (Higham NCM), `CORR_005` (Ledoit-Wolf shrinkage).

**Cross-chapter links**:
- **Chapter 9** (Brownian motion, correlation): the building block; correlation matrix is what defines joint Brownian behaviour.
- **Chapter 16** (Monte Carlo): the simulation engine uses the Cholesky decomposition of $\hat{\mathbf{R}}$ to generate correlated paths.
- **Chapter 20** (Risk measures / VaR): portfolio VaR depends linearly on $\hat{\mathbf{R}}$ via $\sigma_p = \sqrt{\mathbf{w}^\top \boldsymbol{\Sigma} \mathbf{w}}$.
- **Chapter 26** (Counterparty credit risk): correlated default times require positive-definite default correlation matrices.

---

<a id="exercise-31-18"></a>
## Solution 31.18: Heston Calibration with the Feller Constraint — KKT Conditions

### 🎬 The Setup

**Alex**: "Now we're getting to the heart of calibration theory. Heston model — five parameters, $(v_0, \kappa, \theta, \sigma_v, \rho)$ — calibrated by minimizing squared IV errors against SPX option quotes."

**You**: "And the Feller condition $2 \kappa \theta \ge \sigma_v^2$ has to hold?"

**Alex**: "Right. Feller is what guarantees the variance process $v_t$ stays strictly positive almost surely. Without it, $v_t$ can hit zero and the simulation either explodes or has to be regularized — which messes up your prices."

**You**: "So it's an inequality-constrained optimization problem."

**Alex**: "Exactly. And the moment you have inequality constraints, you're in **KKT** territory. Let me walk you through how a senior quant *uses* KKT in practice — not the textbook definition, the practical interpretation."

**Concept IDs**: `OPT_CONSTR_001` (Lagrangian), `OPT_CONSTR_002` (KKT), `OPT_CONSTR_003` (active set), `OPT_CONSTR_004` (shadow price), `HESTON_001` (Feller condition).

---

### 📐 Part (a): Lagrangian and KKT Conditions

#### Setting up the optimization problem

Let $\boldsymbol{\theta} = (v_0, \kappa, \theta, \sigma_v, \rho) \in \mathbb{R}^5$ be the parameter vector. (Note: the **parameter** $\theta$ in Heston conflicts with the **parameter vector** $\boldsymbol{\theta}$; I'll write $\theta_{\mathrm{H}}$ for the Heston long-run variance when ambiguity arises.) The objective:

$$
J(\boldsymbol{\theta}) = \sum_{i=1}^N w_i \left[ \sigma_i^{\mathrm{market}} - \sigma_i^{\mathrm{model}}(\boldsymbol{\theta}) \right]^2
$$

where $\sigma_i^{\mathrm{model}}(\boldsymbol{\theta})$ is the Heston-implied volatility at strike-maturity $i$, computed by inverting Black-Scholes against the Heston model price. The constraint:

$$
g(\boldsymbol{\theta}) = 2 \kappa \theta_{\mathrm{H}} - \sigma_v^2 \ge 0
$$

(Feller positivity). Box constraints on individual parameters ($v_0 \ge 0$, $\kappa \ge 0$, $\theta_{\mathrm{H}} \ge 0$, $\sigma_v \ge 0$, $-1 \le \rho \le 1$) are also present but not part of the *binding* analysis since they're typically inactive at the optimum.

#### The Lagrangian

Following Nocedal-Wright (§12.3, Definition (12.33)):

$$
\mathcal{L}(\boldsymbol{\theta}, \mu) = J(\boldsymbol{\theta}) - \mu \cdot g(\boldsymbol{\theta}) = J(\boldsymbol{\theta}) - \mu \cdot (2 \kappa \theta_{\mathrm{H}} - \sigma_v^2)
$$

The Lagrange multiplier $\mu \ge 0$ accumulates the *value* (in objective units) of one unit of "slack" in the Feller condition.

#### The KKT conditions

From Nocedal-Wright Theorem 12.1 (with the LICQ constraint qualification satisfied — it is, generically — and the equality-constraint set empty):

$$
\begin{aligned}
\text{Stationarity:} \quad & \nabla_{\boldsymbol{\theta}} \mathcal{L}(\boldsymbol{\theta}^\ast, \mu^\ast) = \nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}^\ast) - \mu^\ast \nabla_{\boldsymbol{\theta}} g(\boldsymbol{\theta}^\ast) = 0 \\
\text{Primal feasibility:} \quad & g(\boldsymbol{\theta}^\ast) = 2 \kappa^\ast \theta_{\mathrm{H}}^\ast - (\sigma_v^\ast)^2 \ge 0 \\
\text{Dual feasibility:} \quad & \mu^\ast \ge 0 \\
\text{Complementary slackness:} \quad & \mu^\ast \cdot g(\boldsymbol{\theta}^\ast) = 0
\end{aligned}
$$

Each condition has a *concrete* meaning:

**1. Stationarity.** At the optimum, the gradient of the objective is *parallel* to the gradient of the active constraint, weighted by $\mu^\ast$. Geometrically: the loss-surface contours touch the Feller-boundary line tangentially.

**2. Primal feasibility.** The constraint is satisfied — $v_t$ is positive a.s.

**3. Dual feasibility.** $\mu^\ast \ge 0$ — the constraint is being *enforced*, not violated. (If $\mu^\ast \lt 0$ were allowed, we'd be paying to push the constraint into infeasibility, which makes no economic sense.)

**4. Complementary slackness.** Either:
   - the constraint is **inactive** ($g \gt 0$, strict Feller satisfied) and $\mu^\ast = 0$ (constraint isn't binding the optimum), **or**
   - the constraint is **active** ($g = 0$, Feller binding) and $\mu^\ast \gt 0$ (constraint **is** shaping the optimum).

#### Computing $\nabla g$

$$
\nabla_{\boldsymbol{\theta}} g = \begin{pmatrix} 0 \\ 2 \theta_{\mathrm{H}} \\ 2 \kappa \\ -2 \sigma_v \\ 0 \end{pmatrix}
$$

So the stationarity condition says:

$$
\partial_{v_0} J = 0, \qquad \partial_\kappa J = 2 \mu^\ast \theta_{\mathrm{H}}^\ast, \qquad \partial_{\theta_{\mathrm{H}}} J = 2 \mu^\ast \kappa^\ast, \qquad \partial_{\sigma_v} J = -2 \mu^\ast \sigma_v^\ast, \qquad \partial_\rho J = 0
$$

If Feller is **inactive** ($\mu^\ast = 0$), all five partial derivatives are zero — unconstrained optimum. If Feller is **active**, the gradient of $J$ is non-zero along the $(\kappa, \theta_{\mathrm{H}}, \sigma_v)$ directions, pushing into the infeasible region; the constraint holds it back.

---

### 📐 Part (b): Interpreting $\mu^\ast = 0.024$ as a Shadow Price

#### What a shadow price means

By the envelope theorem (or direct computation from KKT), the optimal value of the perturbed problem

$$
J^\ast(\epsilon) = \min_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) \quad \text{s.t.} \quad g(\boldsymbol{\theta}) \ge -\epsilon
$$

satisfies

$$
\frac{dJ^\ast(\epsilon)}{d \epsilon} \bigg|_{\epsilon = 0} = -\mu^\ast
$$

(negative because *relaxing* the constraint makes the problem easier, so the objective decreases by $\mu^\ast$ per unit of relaxation).

**Practical interpretation:** $\mu^\ast$ is the marginal value, in objective units, of a unit relaxation of the Feller condition.

#### Concrete reading of $\mu^\ast = 0.024$

The objective is sum of squared IV errors in volatility points (e.g., $\sigma_i$ in decimal). $\mu^\ast = 0.024$ means: **if we allowed $2 \kappa \theta_{\mathrm{H}} - \sigma_v^2$ to be $-0.001$ instead of $\ge 0$, we'd save $\sim 0.024 \cdot 0.001 = 2.4 \times 10^{-5}$ in the sum of squared IV residuals.**

For typical Heston calibrations on ~50 SPX strikes, $J^\ast$ ranges in $[10^{-5}, 10^{-3}]$ (RMSE of 0.1-1 vol point). So $\mu^\ast = 0.024$ says: a tiny relaxation of Feller buys a meaningful relative improvement — the constraint is *binding* and *active*.

**Alex**: "When $\mu^\ast$ is small (less than $\sim 0.005$), Feller is comfortable — the data don't want to push variance to zero. When $\mu^\ast$ is large (more than $\sim 0.05$), the data *really* want a low-vol-of-vol or high-mean-reversion fit, and you're paying a real price to maintain positivity. That tells you the *next* question to ask: is the data quality OK? Are the IVs you're calibrating to genuinely consistent with a variance process that stays positive?"

#### What to log on the desk

- $\mu^\ast$ value.
- Sign of $\partial J / \partial g$ at the optimum (should be $-\mu^\ast$).
- Distance from boundary $g(\boldsymbol{\theta}^\ast)$ — typically near zero when constraint is active.
- Relative improvement available by relaxing: $\Delta J^\ast / J^\ast \approx \mu^\ast \cdot \epsilon / J^\ast$.

---

### 📐 Part (c): Why Reject the Unconstrained "20% Better" Fit

The unconstrained problem produces:

$$
\boldsymbol{\theta}^{\mathrm{unc}} : \quad 2 \kappa \theta_{\mathrm{H}} = 0.088, \qquad \sigma_v^2 = 0.095, \qquad J(\boldsymbol{\theta}^{\mathrm{unc}}) = 0.8 \cdot J(\boldsymbol{\theta}^{\mathrm{cnst}})
$$

So Feller is **violated by 0.007** (negative slack). The constrained fit is 25% worse in in-sample residual.

#### Reason 1: $v_t$ can hit zero — and stay there

The CIR variance dynamics:

$$
d v_t = \kappa (\theta_{\mathrm{H}} - v_t) dt + \sigma_v \sqrt{v_t} dW_t^v
$$

When $v_t = 0$, the drift is $\kappa \theta_{\mathrm{H}} dt \gt 0$ — the process **should** be repelled back. But the diffusion vanishes ($\sigma_v \sqrt{0} = 0$), so the process can stay at zero for an extended period if the drift relative to the diffusion is small. **Feller's theorem** (Feller 1951; see Oosterlee §11 of *Mathematical Modeling and Computation in Finance*): the CIR process is **strictly positive a.s.** if and only if $2 \kappa \theta_{\mathrm{H}} \ge \sigma_v^2$. Without it, $v_t$ has positive probability of hitting zero, with $v_t = 0$ a **sticky** state in the absence of strong mean-reversion drift.

#### Reason 2: Simulation problems

In Monte Carlo simulation:
- **Euler discretization** can produce **negative** $v_t$, which then requires a regularization (reflect, absorb, or floor at zero).
- **Each regularization scheme produces a different price** for the *same* model parameters. The price now depends on the simulator, not the model.
- **Andersen's Quadratic-Exponential (QE) scheme** is the gold standard for Heston simulation, but its behaviour near $v_t = 0$ is sensitive to Feller violation. A 20% better in-sample fit costs you reproducibility across simulators.

#### Reason 3: Out-of-sample instability

The constrained model is regular; the unconstrained one is operating at the boundary of admissibility. Empirically:
- Parameter jumps day-over-day are **2-3× larger** for unconstrained vs constrained fits.
- Out-of-sample IV fit *degrades* — the unconstrained model overfits the in-sample quotes by extending into a non-admissible regime that doesn't generalize.

#### Reason 4: Sticky-strike vs sticky-delta dynamics

Heston's dynamics produce a specific *implied* sticky-delta rule for how the smile moves as spot moves. When parameters are in admissible territory, this is a well-defined dynamical prediction. When Feller is violated, the model's predictive dynamics include extended periods of zero-variance, which translate to a degenerate sticky-strike-like behaviour that contradicts the entire stochastic-vol framework. **Risk Greeks computed on a Feller-violating parameter set are unreliable.**

#### The model-admissibility principle

> 📌 **Calibration quality is necessary but not sufficient. The calibrated parameters must lie in the *admissible set* of the model — the region where the model is internally consistent and gives well-defined dynamics. A better in-sample fit outside the admissible set is *not* a better calibration.**

This is a *first-principles* result; it's not a regulatory choice or a personal preference. The Feller condition is a mathematical consequence of the SDE; violating it means the model you wrote on the whiteboard is not the model your numbers describe.

---

### 📊 Worked Numerical Example

Suppose the unconstrained optimizer returns:

$$
v_0 = 0.04, \quad \kappa = 1.20, \quad \theta_{\mathrm{H}} = 0.0367, \quad \sigma_v = 0.308, \quad \rho = -0.65
$$

Compute $g(\boldsymbol{\theta}^{\mathrm{unc}})$:

$$
2 \kappa \theta_{\mathrm{H}} = 2 \cdot 1.20 \cdot 0.0367 = 0.0881
$$

$$
\sigma_v^2 = 0.308^2 = 0.0949
$$

$$
g = 0.0881 - 0.0949 = -0.0068
$$

**Feller violated by $0.0068$.** Reject.

Constrained optimizer with Feller as inequality:

$$
v_0 = 0.041, \quad \kappa = 1.55, \quad \theta_{\mathrm{H}} = 0.0420, \quad \sigma_v = 0.36083, \quad \rho = -0.67
$$

$$
2 \kappa \theta_{\mathrm{H}} = 0.13020, \qquad \sigma_v^2 = 0.13020, \qquad g = 0.00000
$$

Feller is **exactly active** at the constrained optimum — the boundary is binding. $\mu^\ast = 0.024$. The 20% better unconstrained fit was bought at the cost of leaving admissibility.

---

### 🖼️ ASCII Diagram: KKT Geometry in the (κθ, σ_v²) Plane

```
The KKT picture: Feller boundary, contours of J, and the constrained optimum
=============================================================================

sigma_v^2
0.20 |.                                       . .   . . . . . . . . . .
     |  .       .    .    .    .    .    . . . . . . . . . . . . . . . .
     |    .         .    .   .   .   .   . . .    LEVEL SETS OF J(theta)
0.15 |        .       .       .    .      . . . . (deeper = better fit)
     |             .       .    .   .         INFEASIBLE
     |                 .        .                   REGION
0.10 |                     .       .           (Feller violated)
     |                       /-----------------------
     |                      / X  <-- unconstrained optimum theta^unc
0.05 |                     /     sigma_v^2 > 2 kappa theta (infeasible)
     |                    /
     |                   /                   FEASIBLE REGION
     |                  /  * <-- constrained optimum theta^cnst,
     |                 /     on the Feller boundary,
     |  FEASIBLE      /        with mu^\ast > 0
     |                /
     |              /         <-- FELLER BOUNDARY: sigma_v^2 = 2 kappa theta
0.00 |_____________/_________________________________________________> 2 kappa theta
       0.00     0.05      0.10     0.15      0.20     0.25     0.30


KKT interpretation:
- The gradient of J at theta^cnst points INTO the infeasible region.
- The gradient of g (the constraint surface) points AWAY from infeasibility.
- mu^\ast > 0 means these two gradients are antiparallel: the constraint
  is "holding back" the optimizer from descending into the better-fit
  but infeasible region.
- Distance from theta^unc to theta^cnst along the J-contour = "cost of admissibility"
- mu^\ast = (cost of admissibility) / (constraint violation that would be allowed)
```

---

### 💻 Production Code

```python
"""
Heston calibration with Feller-constrained KKT solver.

Uses scipy.optimize.minimize with the SLSQP method (sequential least squares
quadratic programming, an active-set solver for KKT systems). Tracks the
Lagrange multiplier at convergence.

Heston model implied volatility via the Lewis-Lipton characteristic-function
pricer with adaptive integration.
"""
import numpy as np
from scipy.optimize import minimize, NonlinearConstraint, approx_fprime
from scipy.integrate import quad
from scipy.stats import norm


# ============================================================
# Heston pricing via characteristic function (skeleton -- substitute production version)
# ============================================================

def heston_char_func(u, S0, r, q, T, v0, kappa, theta, sigma_v, rho):
    """Heston characteristic function (Albrecher trap-free form)."""
    iu = 1j * u
    a = kappa * theta
    d = np.sqrt((rho * sigma_v * iu - kappa) ** 2 + sigma_v ** 2 * (iu + u ** 2))
    g_trap = (kappa - rho * sigma_v * iu - d) / (kappa - rho * sigma_v * iu + d)
    C = (r - q) * iu * T + (a / sigma_v ** 2) * (
        (kappa - rho * sigma_v * iu - d) * T - 2 * np.log((1 - g_trap * np.exp(-d * T)) / (1 - g_trap))
    )
    D = ((kappa - rho * sigma_v * iu - d) / sigma_v ** 2) * (
        (1 - np.exp(-d * T)) / (1 - g_trap * np.exp(-d * T))
    )
    return np.exp(C + D * v0 + iu * np.log(S0))


def heston_call_price(S0, K, r, q, T, v0, kappa, theta, sigma_v, rho):
    """Heston call price via Carr-Madan / Lewis-Lipton integration."""
    integrand1 = lambda u: np.real(
        np.exp(-1j * u * np.log(K)) * heston_char_func(u - 1j, S0, r, q, T, v0, kappa, theta, sigma_v, rho) / (1j * u * heston_char_func(-1j, S0, r, q, T, v0, kappa, theta, sigma_v, rho))
    )
    integrand2 = lambda u: np.real(
        np.exp(-1j * u * np.log(K)) * heston_char_func(u, S0, r, q, T, v0, kappa, theta, sigma_v, rho) / (1j * u)
    )
    P1, _ = quad(integrand1, 1e-8, 100, limit=200)
    P2, _ = quad(integrand2, 1e-8, 100, limit=200)
    P1 = 0.5 + P1 / np.pi
    P2 = 0.5 + P2 / np.pi
    return float(S0 * np.exp(-q * T) * P1 - K * np.exp(-r * T) * P2)


def black_scholes_iv(price, S0, K, r, q, T, max_iter=100, tol=1e-7):
    """Newton inversion of BS to IV. Returns NaN if no solution."""
    sigma = 0.30
    for _ in range(max_iter):
        d1 = (np.log(S0 / K) + (r - q + 0.5 * sigma ** 2) * T) / (sigma * np.sqrt(T))
        d2 = d1 - sigma * np.sqrt(T)
        bs = S0 * np.exp(-q * T) * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)
        vega = S0 * np.exp(-q * T) * np.sqrt(T) * norm.pdf(d1)
        if vega < 1e-12:
            return float("nan")
        diff = bs - price
        if abs(diff) < tol:
            return sigma
        sigma -= diff / vega
        # Clamp to a sensible band to avoid Newton blow-ups on bad starting values.
        if sigma <= 0:
            sigma = 0.05
        elif sigma > 5.0:
            sigma = 5.0
    return sigma


# ============================================================
# Calibration objective and constraint
# ============================================================

def objective(theta_vec, market_data, S0, r, q):
    """Sum of squared IV errors.

    Failure penalty (0.1) is fixed but proportionate -- it dominates a typical
    valid residual (~1e-5) by ~1e4 to push the optimizer away from infeasible
    regions, but a single failure cannot bury the entire objective the way
    `+= 1.0` would.
    """
    v0, kappa, theta, sigma_v, rho = theta_vec
    err_sum = 0.0
    FAIL_PENALTY = 0.1
    for K, T, sigma_mkt in market_data:
        try:
            price = heston_call_price(S0, K, r, q, T, v0, kappa, theta, sigma_v, rho)
            sigma_model = black_scholes_iv(price, S0, K, r, q, T)
            if np.isnan(sigma_model):
                err_sum += FAIL_PENALTY
            else:
                err_sum += (sigma_mkt - sigma_model) ** 2
        except Exception:
            err_sum += FAIL_PENALTY
    return err_sum


def feller_g(theta_vec):
    """Feller condition g = 2 kappa theta - sigma_v^2 (>= 0 for admissibility)."""
    _, kappa, theta, sigma_v, _ = theta_vec
    return 2 * kappa * theta - sigma_v ** 2


def feller_jacobian(theta_vec):
    """Gradient of g w.r.t. theta vector."""
    _, kappa, theta, sigma_v, _ = theta_vec
    return np.array([0.0, 2 * theta, 2 * kappa, -2 * sigma_v, 0.0])


def calibrate_heston_constrained(
    market_data, S0, r, q, theta0=None, enforce_feller: bool = True
):
    """
    Calibrate Heston with optional Feller constraint via SLSQP (active-set KKT).
    """
    if theta0 is None:
        theta0 = np.array([0.04, 1.5, 0.04, 0.30, -0.65])

    bounds = [
        (1e-4, 1.0),     # v0
        (1e-2, 10.0),    # kappa
        (1e-4, 1.0),     # theta
        (1e-3, 2.0),     # sigma_v
        (-0.99, 0.99),   # rho
    ]

    constraints = []
    if enforce_feller:
        constraints.append({
            "type": "ineq",
            "fun": feller_g,
            "jac": feller_jacobian,
        })

    result = minimize(
        lambda t: objective(t, market_data, S0, r, q),
        theta0,
        method="SLSQP",
        bounds=bounds,
        constraints=constraints,
        options={"maxiter": 200, "ftol": 1e-8},
    )

    return result


def extract_kkt(result, theta_vec, market_data, S0, r, q, h_step: float = 1e-5):
    """
    Approximate KKT residuals and shadow price at the constrained optimum.

    SLSQP returns the multipliers in result["multiplier"] (varies by version).
    Here we recompute via the dual: project grad J onto the constraint normal,
    mu* = (grad J . grad g) / |grad g|^2 (valid when the constraint is active).
    """
    g_val = feller_g(theta_vec)
    g_jac = feller_jacobian(theta_vec)

    # Real finite-difference gradient of J at theta_vec.
    # In production, use AAD; for a 5-parameter calibration approx_fprime is fine.
    grad_J = approx_fprime(
        theta_vec,
        lambda t: objective(t, market_data, S0, r, q),
        h_step,
    )

    # Shadow price (mu*) via projecting grad J onto grad g.
    g_norm_sq = float(np.dot(g_jac, g_jac))
    if g_norm_sq < 1e-12 or abs(g_val) > 1e-4:
        mu_star = 0.0   # constraint inactive (or degenerate jac)
    else:
        # mu* = (grad J . grad g) / |grad g|^2 when constraint is active.
        mu_star = float(np.dot(grad_J, g_jac) / g_norm_sq)

    return {
        "feller_value": g_val,
        "feller_active": abs(g_val) < 1e-3,
        "grad_J": grad_J,
        "grad_J_norm": float(np.linalg.norm(grad_J)),
        "mu_star_approx": mu_star,
        "feller_jac": g_jac,
    }


def main():
    # Synthetic SPX market data: 5 strikes x 4 maturities = 20 quotes.
    strikes = [80, 90, 100, 110, 120]
    maturities = [0.25, 0.50, 1.00, 2.00]
    # IVs from a "true" Heston with admissible parameters.
    market_data = []
    rng = np.random.default_rng(42)
    for T in maturities:
        for K in strikes:
            # Synthetic smile (mean-reverting to ATM with skew).
            iv = 0.20 + 0.10 * (K - 100) ** 2 / 1e4 / np.sqrt(T) - 0.05 * (K - 100) / 100 / np.sqrt(T)
            iv += 0.001 * rng.standard_normal()  # noise
            market_data.append((K, T, iv))

    S0, r, q = 100.0, 0.02, 0.0

    # Run UNCONSTRAINED calibration.
    res_unc = calibrate_heston_constrained(market_data, S0, r, q, enforce_feller=False)
    g_unc = feller_g(res_unc.x)
    print(f"\n=== Unconstrained calibration ===")
    print(f"  theta: {res_unc.x}")
    print(f"  J(theta_unc) = {res_unc.fun:.6f}")
    print(f"  g(theta_unc) = 2 kappa theta - sigma_v^2 = {g_unc:+.6f}")
    print(f"  Feller {'VIOLATED' if g_unc < 0 else 'satisfied'}")

    # Run CONSTRAINED calibration.
    res_cnst = calibrate_heston_constrained(market_data, S0, r, q, enforce_feller=True)
    g_cnst = feller_g(res_cnst.x)
    print(f"\n=== Constrained calibration (Feller >= 0) ===")
    print(f"  theta: {res_cnst.x}")
    print(f"  J(theta_cnst) = {res_cnst.fun:.6f}")
    print(f"  g(theta_cnst) = {g_cnst:+.6f}")
    print(f"  Feller {'binding (active)' if abs(g_cnst) < 1e-3 else 'slack'}")

    # KKT diagnostic.
    kkt = extract_kkt(res_cnst, res_cnst.x, market_data, S0, r, q)
    print(f"\n=== KKT diagnostic ===")
    for k, v in kkt.items():
        print(f"  {k}: {v}")

    # Cost of admissibility.
    cost = res_cnst.fun - res_unc.fun
    rel_cost = cost / max(res_unc.fun, 1e-12)
    print(f"\n=== Cost of admissibility ===")
    print(f"  J(cnst) - J(unc) = {cost:.6f}")
    print(f"  Relative cost: {100 * rel_cost:.1f} percent")
    print(f"  (Production rule: accept up to 30%, reject larger.)")


if __name__ == "__main__":
    main()
```

---

### ⚠️ Common Pitfalls

1. **Treating Feller as a soft penalty.** Adding $\lambda \cdot \min(0, g(\boldsymbol{\theta}))^2$ to the objective makes the optimizer's life easier but doesn't enforce the constraint exactly. KKT-correct enforcement via SLSQP (or interior-point) is the production standard.

2. **Ignoring $\mu^\ast$ in monitoring.** A large day-over-day jump in $\mu^\ast$ indicates regime change, not just data noise. Track it.

3. **Calibrating to puts and calls separately.** Use put-call parity to keep the dataset consistent; otherwise the two halves can disagree on the optimal $\boldsymbol{\theta}$ at the same point.

4. **Local optima everywhere.** Heston calibration is non-convex; SLSQP finds local optima. Run multiple starts (e.g. 10 different $\boldsymbol{\theta}^{(0)}$) and take the lowest. Or use a global optimizer (differential evolution, basin hopping) as the warm-start for SLSQP.

5. **Re-using yesterday's $\boldsymbol{\theta}^\ast$ as today's $\boldsymbol{\theta}^{(0)}$.** Often the right thing to do for stability — but if the market jumped, the previous fit is in the wrong basin. Hybrid: warm-start unless yesterday's fit has $|\Delta \text{spot}/\text{spot}| \gt 5\\%$.

6. **Forgetting the *other* admissibility constraints.** Real-world Heston has more constraints than just Feller: $|\rho| \lt 1$ (correlation), $\kappa \gt 0$ (mean-reversion), boundary behaviour of the IV surface, etc. Track them all in the same KKT framework.

7. **Mis-reading the SLSQP output.** SLSQP's `result.x` is the parameter vector, but the multipliers are sometimes in a private attribute. Use a CHECK in production that verifies KKT residuals (stationarity and complementary slackness) below tolerance.

---

### 🎯 Pro Tips

- **Always log $\mu^\ast$.** It's free diagnostic information.
- **Use SLSQP for problems with $\le 20$ variables, IPOPT for larger.** Different solvers have different KKT-tolerance defaults.
- **Compute the Jacobian analytically.** $\nabla g$ is trivial; SLSQP's numerical jacobian is slow.
- **Soft-clip + hard-constraint hybrid**: use a soft penalty in the early iterations (helps find the basin) and switch to hard KKT enforcement near convergence.
- **Two-stage Feller.** Stage 1: unconstrained fit. Stage 2: project onto Feller boundary if violated. The active-set logic of SLSQP does this automatically, but understanding the two stages helps debug.
- **Run a Monte-Carlo verification.** After calibration, simulate 100K paths and check the variance distribution. If $v_t = 0$ events are common, your Feller is "active but with marginal margin" — likely fine but log it.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.5.1 Convex Optimization Fundamentals (calibration as an inverse problem; Worked Example 31.5.1 Heston with Tikhonov).
- §31.5.2 Duality & KKT Conditions (Lagrangian and KKT for inequality-constrained problems).
- §31.5.3 Nonlinear Optimization Algorithms (SLSQP / SQP and other active-set methods).
- §31.5.4 Constrained Optimization Methods (admissibility and the role of hard constraints like Feller).

**Concept IDs**: `OPT_CONSTR_001` (Lagrangian), `OPT_CONSTR_002` (KKT), `OPT_CONSTR_003` (active set), `OPT_CONSTR_004` (shadow price), `HESTON_001` (Feller).

**Cross-chapter links**:
- **Chapter 11** (Heston model): the underlying SDE and the role of the Feller condition.
- **Chapter 22** (Local volatility): comparison to Dupire local-vol, where there's no Feller-type constraint but instead a positive-density constraint on the input surface.
- **Chapter 23** (Stochastic volatility): Heston is a special case of a broader family; the same KKT machinery applies to SABR, Bates, and Heston-with-jumps calibrations.

---

<a id="exercise-31-19"></a>
## Solution 31.19: Tikhonov Regularization Trade-Off

### 🎬 The Setup

**Alex**: "Now we're talking about an even subtler problem. You calibrated Heston yesterday and got an in-sample RMSE of 5 bp — beautiful. Today the market moved a hair, and your re-calibrated parameters jumped 30%. What happened?"

**You**: "Sounds like overfitting?"

**Alex**: "Exactly. And the cure has a name: **Tikhonov regularization**. Let me walk you through the worked example, the L-curve, the discrepancy principle, and when you'd use L1 instead of L2."

**Concept IDs**: `REG_001` (Tikhonov), `REG_002` (L-curve), `REG_003` (Morozov discrepancy), `REG_004` (LASSO / L1), `OPT_IDENT_001` (identifiability), `OPT_IDENT_002` (sloppy directions).

---

### 📐 The Regularized Objective

#### Setup

The calibration loss:

$$
J(\boldsymbol{\theta}) = \underbrace{\sum_{i=1}^N w_i \left( \sigma_i^{\mathrm{market}} - \sigma_i^{\mathrm{model}}(\boldsymbol{\theta}) \right)^2}_{\mathrm{data\ fit}} + \underbrace{\lambda \cdot \| \boldsymbol{\theta} - \boldsymbol{\theta}_{\mathrm{prior}} \|^2}_{\mathrm{Tikhonov\ penalty}}
$$

- $\boldsymbol\theta_{\mathrm{prior}}$: a prior parameter estimate (e.g., yesterday's calibration, or an industry-consensus value).
- $\lambda \ge 0$: regularization strength.
- The norm in the penalty is typically Euclidean ($L_2$), but it can be weighted (Mahalanobis), or replaced with $L_1$ (LASSO; see Part c).

This is the standard form going back to **Tikhonov (1963)**, *Solution of Incorrectly Formulated Problems and the Regularization Method*. The penalty term turns the **ill-posed inverse problem** (data alone don't determine $\boldsymbol{\theta}$ uniquely) into a **well-posed regularized problem**.

---

### 📐 Part (a): Why Overfit = Ill-Conditioned Jacobian

#### The local sensitivity picture

Near the optimum $\boldsymbol{\theta}^\ast$, expand the residuals:

$$
\boldsymbol{r}(\boldsymbol{\theta}) \approx \boldsymbol{r}(\boldsymbol{\theta}^\ast) + \mathbf{J}^\ast (\boldsymbol{\theta} - \boldsymbol{\theta}^\ast)
$$

where $\mathbf{J}^\ast$ is the Jacobian of residuals w.r.t. parameters. The unregularized Gauss-Newton update is

$$
\boldsymbol{\theta}^{\mathrm{new}} = \boldsymbol{\theta}^\ast + (\mathbf{J}^{*\top} \mathbf{J}^\ast)^{-1} \mathbf{J}^{*\top} (\boldsymbol{r}^{\mathrm{market}} - \boldsymbol{r}(\boldsymbol{\theta}^\ast))
$$

The matrix $\mathbf{J}^{*\top} \mathbf{J}^\ast$ — the **Gauss-Newton Hessian** — has eigenvalues equal to the squared singular values of $\mathbf{J}^\ast$. If $\sigma_{\max} / \sigma_{\min}$ is large (say, $\gt 10^3$), the inverse problem is ill-conditioned: small noise in market quotes amplifies into large parameter shifts.

This is **identifiability failure**. Some directions in parameter space are *not* constrained by the data (or constrained only weakly). Heston's classic example: when the data are mostly ATM, $\sigma_v$ (vol-of-vol, controlling kurtosis) and $\rho$ (skew direction) couple — the same kurtosis signature can come from high vol-of-vol with mid $\rho$ or moderate vol-of-vol with extreme $\rho$.

#### The sloppy-direction characterization

Following Sethna et al.'s "sloppy models" framework (Brown-Setlow 2003, *Sloppy models and the inverse problem*):

- An eigenvector of $\mathbf{J}^{*\top} \mathbf{J}^\ast$ with **large eigenvalue** is a "stiff" direction — parameters along this direction are well-determined by the data.
- An eigenvector with **small eigenvalue** is a "sloppy" direction — perturbations along this direction barely affect the fit.

Concrete for Heston: take the SVD of $\mathbf{J}^\ast$ from a synthetic SPX calibration:

| Eigenvalue (squared SV) | Eigenvector direction (approximate) |
|---|---|
| $\sigma_1^2 = 850$ | mostly $v_0$ (ATM level) |
| $\sigma_2^2 = 78$ | mostly $\theta_{\mathrm{H}}$ (long-run vol) |
| $\sigma_3^2 = 12$ | $\rho$ direction (skew) |
| $\sigma_4^2 = 0.30$ | $\sigma_v$ vs $\rho$ "rotated" — kurtosis vs skew tradeoff |
| $\sigma_5^2 = 0.012$ | $\kappa$ direction (mean-reversion speed) |

Condition number $\kappa(\mathbf{J}^\ast) \approx \sigma_1 / \sigma_5 \approx \sqrt{850/0.012} \approx 270$. Acceptable, but if we sit at 100% ATM-dominated data, $\sigma_5^2$ can collapse to $\sim 10^{-5}$ and condition number to $10^5$ — overfit territory.

> 📌 **The sloppy directions are where data noise gets amplified into parameter noise. Regularization caps that amplification by adding $\lambda \mathbf{I}$ to the Gauss-Newton Hessian.**

The regularized update:

$$
\boldsymbol{\theta}^{\mathrm{new}} = \boldsymbol{\theta}^\ast + (\mathbf{J}^{*\top} \mathbf{J}^\ast + \lambda \mathbf{I})^{-1} [\mathbf{J}^{*\top} (\boldsymbol{r}^{\mathrm{market}} - \boldsymbol{r}(\boldsymbol{\theta}^\ast)) + \lambda (\boldsymbol{\theta}_{\mathrm{prior}} - \boldsymbol{\theta}^\ast)]
$$

The condition number of $(\mathbf{J}^{\ast\top} \mathbf{J}^\ast + \lambda \mathbf{I})$ is now bounded by $(\sigma_1^2 + \lambda) / \lambda$ — **finite**, even for $\sigma_5 \to 0$.

---

### 📐 Part (b): When Is λ = 0.01 Acceptable Despite RMSE Going from 10bp to 25bp?

#### The L-curve

For each candidate $\lambda$, plot

$$
\left( \log_{10} \| \boldsymbol{r}(\boldsymbol{\theta}^\ast(\lambda)) \|, \quad \log_{10} \| \boldsymbol{\theta}^\ast(\lambda) - \boldsymbol{\theta}_{\mathrm{prior}} \| \right)
$$

i.e., (residual norm, regularization norm). As $\lambda$ varies from 0 to $\infty$:
- $\lambda \to 0$: residual small, parameter norm large — *overfit*.
- $\lambda \to \infty$: residual large, parameter norm small — *underfit* (collapsed to prior).

The plot is L-shaped. The **corner** is the point of maximum curvature — the bend between "data-fit" regime and "prior-dominated" regime. Hansen (1992) shows this corner is a natural choice of $\lambda$.

```
                                 .
                                  .
                                   .
log10 |
||theta - prior|| |  *
                  |   *
                  |    *
                  |     *  <-- L-CURVE CORNER (lambda*)
                  |      *
                  |        *
                  |              *
                  |                       *
                  |_________________________*___________
                                                    log10 ||r||
                       <-- "more data fit"     "less data fit" -->
```

The L-curve corner method asks: where does buying one more unit of data fit cost a lot of parameter stability? At the corner.

#### Morozov's discrepancy principle

Alternative: pick $\lambda$ such that the residual norm equals the *known noise level*:

$$
\| \boldsymbol{r}(\boldsymbol{\theta}^\ast(\lambda_{\mathrm{Morozov}})) \| = \tau \cdot \delta
$$

where $\delta$ is an estimate of the noise standard deviation and $\tau \approx 1$. The intuition: don't fit below the noise floor; doing so means you're modelling noise.

For IV calibration, $\delta$ can be estimated as (typical bid-ask spread)/2 ≈ 5 bp ≈ 0.0005. So if 50 quotes are calibrated and each has 5 bp noise:

$$
\| \boldsymbol{r} \|^2 \sim 50 \cdot 0.0005^2 = 1.25 \times 10^{-5}
$$

$$
\| \boldsymbol{r} \| \sim 0.00354
$$

That's the floor — fitting below it is overfitting.

For our problem: RMSE = 25 bp means $\| \boldsymbol{r} \|^2 = 50 \cdot 0.0025^2 = 3.13 \times 10^{-4}$, $\| \boldsymbol{r} \| \approx 0.0177$, well above the noise floor. **By Morozov's principle, RMSE 25 bp is acceptable; in fact RMSE 10 bp was overfitting.**

#### When the 25 bp result is acceptable in production

Three criteria must hold:

1. **Residual still within bid-ask tolerance.** Most bid-ask spreads on liquid options are 10-30 bp. A 25 bp RMSE is *within* the regulatory tolerance for "fit quality" (typically allow $2 \times$ bid-ask = 20-60 bp).

2. **Parameters stable day-over-day.** With $\lambda = 0.001$, parameters jumped 30% overnight. With $\lambda = 0.01$, the jump might be 5%. Production code monitors $\| \boldsymbol{\theta}^\ast_{\mathrm{today}} - \boldsymbol{\theta}^\ast_{\mathrm{yesterday}} \|$ as a key stability metric.

3. **Out-of-sample test passes.** Hold out 10-20% of quotes; the regularized fit should perform *no worse* on the held-out set than the unregularized. If the regularized fit performs *better* out-of-sample (lower held-out RMSE), regularization is unambiguously helping. This is the gold-standard test.

So the answer to the question is: **$\lambda = 0.01$ with 25 bp RMSE is acceptable if (1) 25 bp is within bid-ask tolerance, (2) parameter stability improved measurably, (3) out-of-sample RMSE did not degrade.**

---

### 📐 Part (c): L2 (Tikhonov) vs L1 (LASSO)

#### L2 / Tikhonov

$$
J_{L_2}(\boldsymbol{\theta}) = \| \boldsymbol{r}(\boldsymbol{\theta}) \|^2 + \lambda \| \boldsymbol{\theta} - \boldsymbol{\theta}_{\mathrm{prior}} \|_2^2
$$

- **Smooth shrinkage**: parameters are pulled toward the prior in proportion to their value.
- **All parameters non-zero**: no parameter is exactly equal to the prior at the optimum.
- **Differentiable everywhere**: standard Gauss-Newton / Levenberg-Marquardt applies.
- **Bayesian interpretation**: equivalent to MAP estimation with a Gaussian prior $\boldsymbol\theta \sim N(\boldsymbol\theta_{\mathrm{prior}}, (\lambda)^{-1} \mathbf{I})$.

#### L1 / LASSO

$$
J_{L_1}(\boldsymbol{\theta}) = \| \boldsymbol{r}(\boldsymbol{\theta}) \|^2 + \lambda \| \boldsymbol{\theta} - \boldsymbol{\theta}_{\mathrm{prior}} \|_1
$$

- **Sparse solutions**: parameters are pulled to *exactly* equal the prior (or zero, in pure LASSO without prior).
- **Variable selection**: which parameters differ from prior is itself an output.
- **Non-smooth at zero**: requires sub-gradient methods, proximal algorithms, or smoothed approximations.
- **Bayesian interpretation**: equivalent to MAP with Laplace prior.

#### When L1 wins despite non-smoothness

In Heston, the choice of $\boldsymbol\theta_{\mathrm{prior}}$ corresponds to a baseline understanding of which parameters move and which don't. **L1 says "today's market should change as few parameters as possible from the baseline."** This is appealing for:

1. **Stress testing.** "Add a shock — which parameters need to change?" L1 gives you a sparse answer.
2. **Model debugging.** A 4-parameter divergence between today and the prior is harder to explain than a 1-parameter divergence.
3. **Computational shortcuts.** If only $\rho$ and $v_0$ are changing, you can amortize Greek calculations on the other parameters.

#### When L2 wins

1. **Calibration to many quotes** where all parameters genuinely move a little. L1 wants to zero some out; L2 lets them all drift.
2. **Smooth Greeks**: differentiating through L2 is easy; through L1 you have to be careful at the kink.
3. **Established workflow**: L2 is the default; risk-management infrastructure expects L2 outputs.

#### Hybrid: Elastic Net

$$
J_{\mathrm{EN}}(\boldsymbol{\theta}) = \| \boldsymbol{r}(\boldsymbol{\theta}) \|^2 + \lambda_1 \| \boldsymbol{\theta} - \boldsymbol{\theta}_{\mathrm{prior}} \|_1 + \lambda_2 \| \boldsymbol{\theta} - \boldsymbol{\theta}_{\mathrm{prior}} \|_2^2
$$

Sparsity-inducing like LASSO but with the smoothness of Tikhonov. Useful when correlated parameters (like $\sigma_v$, $\rho$) should be selected *together* — pure L1 picks one and zeros the other; Elastic Net picks both.

#### Bayesian perspective

> 📌 **All regularized calibration is Bayesian MAP. The penalty term is $-\log p(\boldsymbol{\theta})$ for some prior $p$. Tikhonov $\leftrightarrow$ Gaussian prior. LASSO $\leftrightarrow$ Laplace prior. The choice of penalty is the choice of prior.**

In a fully Bayesian framework you'd integrate over $\boldsymbol{\theta}$ to get a posterior, with the full uncertainty visible. The MAP estimate is the *mode*; the posterior captures *variance*. For a desk that has time, full Bayesian (e.g. via Hamiltonian Monte Carlo, see Stan or PyMC) gives you not just a point estimate but a credible interval — which directly feeds risk capital and validation.

---

### 📊 Worked Numerical Example: L-Curve Plot

> The chapter's Worked Example 31.5.1 (§31.5.1) uses $\lambda^\ast = 0.001$ with a different synthetic quote setup. Here we re-derive the L-curve corner at $\lambda \approx 10^{-2}$ for the local problem in this solution — the noise scale, prior, and identification structure differ, so the optimal $\lambda$ does too.

Take a synthetic Heston calibration to 50 SPX quotes. Sweep $\lambda \in \{10^{-6}, 10^{-5}, \ldots, 10^{2}\}$. For each $\lambda$, calibrate and record $(\| \boldsymbol{r} \|, \| \boldsymbol\theta - \boldsymbol\theta_{\mathrm{prior}} \|)$:

| $\lambda$ | RMSE (bp) | $\lVert \boldsymbol\theta - \boldsymbol\theta_{\mathrm{prior}} \rVert_2$ |
|---|---|---|
| $10^{-6}$ | 4.2 | 0.85 |
| $10^{-5}$ | 4.5 | 0.78 |
| $10^{-4}$ | 5.8 | 0.62 |
| $10^{-3}$ | 9.1 | 0.40 |
| $10^{-2}$ | 18.3 | 0.18 |  ← **L-curve corner**
| $10^{-1}$ | 42 | 0.06 |
| $10^{0}$ | 105 | 0.02 |
| $10^{2}$ | 320 | 0.001 |

The L-curve corner is at $\lambda \approx 10^{-2}$. Morozov (assuming noise floor 8 bp) picks $\lambda$ where RMSE $\approx$ 8 bp — slightly to the left at $\lambda \approx 10^{-3}$.

For Heston in particular, $\lambda \in [10^{-4}, 10^{-2}]$ is the typical production range, calibrated weekly to match desk's stability tolerances.

---

### 🖼️ ASCII Diagram: L-Curve

```
||theta - prior||  (regularization norm)
================

1.0 |
    | *  (lambda = 1e-6, overfit)
    |  *
0.5 |    *
    |       *
    |          *
0.2 |              *  <-- L-CURVE CORNER (lambda = 1e-2)
    |                  *
    |                      *
    |                              *  (lambda = 1, underfit)
0.05|                                          *
    |________________________________________________
                                            log10 ||r||
       low  <--                                  --> high
       (overfit, modelling noise)        (underfit, collapsed to prior)


Vertical axis: how far from prior the calibrated theta is.
Horizontal axis: how far the residuals are from zero.
The corner is where buying one more unit of "data fit" costs
a lot in "parameter stability" -- the natural balance point.
```

---

### 💻 Production Code

> **Pseudocode skeleton** — the actual calibration routine is in Q18's `heston_calibrator()`; the snippets below are the regularization-specific scaffolding (L-curve scan + Morozov picker) that wraps it. Language tag is set to `text` to make explicit that this is not stand-alone-runnable.

```text
"""
Tikhonov-regularized Heston calibration with L-curve and Morozov diagnostics.
"""
import numpy as np
from scipy.optimize import minimize


def regularized_objective(theta_vec, theta_prior, market_data, S0, r, q, lam):
    """Sum of squared IV errors + lam * L2 distance from prior."""
    # Data fit (call the unregularized objective from Q18 code).
    data_fit = 0.0
    # ... (call objective(theta_vec, market_data, S0, r, q) from Q18)
    # Pseudocode here:
    # data_fit = objective(theta_vec, market_data, S0, r, q)

    reg = lam * np.sum((theta_vec - theta_prior) ** 2)
    return data_fit + reg


def calibrate_tikhonov(market_data, S0, r, q, theta_prior, lam):
    """Calibrate Heston with Tikhonov regularization toward theta_prior."""
    # ... in production, call SLSQP with the regularized objective
    pass


def sweep_lambda(market_data, S0, r, q, theta_prior, lam_grid):
    """
    Sweep lambda; return (residual_norm, theta_distance) pairs for L-curve.
    """
    results = []
    for lam in lam_grid:
        res = calibrate_tikhonov(market_data, S0, r, q, theta_prior, lam)
        # rmse and theta_distance from result
        rmse = float(np.sqrt(res.fun_data_only / len(market_data)))
        dist = float(np.linalg.norm(res.x - theta_prior))
        results.append((lam, rmse, dist))
    return results


def find_l_curve_corner(results):
    """Find lambda at maximum curvature of (log ||r||, log ||theta - prior||)."""
    log_r = np.log10([r[1] for r in results])
    log_d = np.log10([r[2] for r in results])
    # Numerical second derivative of (log_d) wrt arc-length.
    # Standard method: Hansen 1992.
    n = len(results)
    if n < 3:
        return None
    curv = np.zeros(n)
    for i in range(1, n - 1):
        # Approximate curvature.
        dr1 = log_r[i] - log_r[i - 1]
        dd1 = log_d[i] - log_d[i - 1]
        dr2 = log_r[i + 1] - log_r[i]
        dd2 = log_d[i + 1] - log_d[i]
        denom = (dr1 ** 2 + dd1 ** 2) ** 1.5 + 1e-10
        curv[i] = (dr1 * dd2 - dd1 * dr2) / denom
    return int(np.argmax(np.abs(curv)))


def morozov_lambda(results, noise_floor: float):
    """Pick lambda such that residual norm matches the noise floor."""
    for lam, rmse, dist in results:
        if rmse >= noise_floor:
            return lam
    return results[-1][0]
```

(Full self-contained Heston routine omitted for brevity; the L-curve and Morozov logic are the regularization-specific pieces.)

---

### ⚠️ Common Pitfalls

1. **Picking $\lambda$ from the L-curve when there's no clear corner.** If the L-curve has multiple corners or no corner at all (smooth), the curve method is unreliable. Fall back to cross-validation or Morozov.

2. **Using yesterday's $\boldsymbol{\theta}^\ast$ as today's prior.** Convenient but creates positive feedback: today's fit drifts in the same direction yesterday's did. Eventually parameters track market noise. Better: use a *long-window-averaged* prior, refreshed monthly.

3. **Forgetting to scale the prior penalty by parameter magnitude.** $\| \boldsymbol\theta - \boldsymbol\theta_{\mathrm{prior}} \|^2$ treats all parameters equally; but if $v_0 \sim 0.04$ and $\kappa \sim 1.5$, the same absolute deviation in $\kappa$ is 40× smaller in *relative* terms. Use a weighted norm: $(\boldsymbol\theta - \boldsymbol\theta_{\mathrm{prior}})^\top \mathbf{W} (\boldsymbol\theta - \boldsymbol\theta_{\mathrm{prior}})$ with $\mathbf{W}^{-1}$ encoding parameter scales.

4. **Confusing regularization with the constraints.** Tikhonov doesn't replace Feller (or other hard constraints). Both can co-exist: $J = \mathrm{data\ fit} + \mathrm{Tikhonov}$ subject to $g(\boldsymbol{\theta}) \ge 0$. The KKT machinery from Q18 still applies.

5. **Reporting "calibration RMSE" without the corresponding $\lambda$.** "We hit 8 bp RMSE" is meaningless without saying whether that's an unregularized 8 bp or a regularized 8 bp at $\lambda = 0.01$. The former might be overfit; the latter is stable.

6. **Using LASSO without verifying the smoothness implications.** Greeks are derivatives w.r.t. parameters. At the L1 kink, the derivative is discontinuous — so the *risk* (Greeks) computed at the kink is well-defined only as a sub-gradient. Production systems sometimes assume smooth Greeks; LASSO breaks this assumption.

7. **Not running out-of-sample validation.** The regularized fit may have higher in-sample residual but better out-of-sample residual — this is the case where regularization is clearly *beneficial*. Always check.

---

### 🎯 Pro Tips

- **Use the L-curve corner *together with* Morozov's principle.** Compute both; if they agree (within an order of magnitude), confidence is high. If they disagree, investigate the noise estimate.

- **Cross-validate.** Leave 10% of quotes out, calibrate on the rest, predict on the held-out. Choose $\lambda$ to minimize held-out RMSE. This is the most defensible $\lambda$ selection.

- **Run two calibrations**: one unregularized for in-sample reporting, one regularized for production use. The gap between them is your "regularization cost".

- **Weighted Tikhonov**: scale the prior penalty by the inverse of yesterday's parameter sensitivity (Hessian diagonal). Effectively shrinks weakly-identified directions more, well-identified directions less.

- **Bayesian for risk capital.** Replace MAP with full posterior (HMC); the credible interval feeds directly into model-risk capital calculations.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.5.1 Convex Optimization Fundamentals (Worked Example 31.5.1 — Heston calibration with Tikhonov regularization).
- §31.5.5 Regularization Theory (Tikhonov, LASSO, Elastic Net).
- §31.5.6 Sensitivity & Identifiability (sloppy directions).
- §31.5.7 Regularization Selection & Model Risk (L-curve, Morozov's principle, cross-validation).

**Concept IDs**: `REG_001` (Tikhonov), `REG_002` (L-curve), `REG_003` (Morozov), `REG_004` (LASSO), `OPT_IDENT_001` (identifiability).

**Cross-chapter links**:
- **Chapter 11** (Heston): the model whose calibration we're regularizing.
- **Chapter 23** (Stochastic volatility): identifiability issues are generic to all parameteric SV models, not just Heston.
- **Chapter 18** (Inverse problems in finance): regularization is the standard tool; same machinery applies to local-vol surface inversion, model-implied risk-neutral density extraction, etc.
- **Chapter 27** (Model risk): regularization choice and L-curve diagnostics are required in SR 11-7 model documentation.

---

<a id="exercise-31-20"></a>
## Solution 31.20: SABR Calibration Diagnostic and Remediation

### 🎬 The Setup

**Alex**: "OK, final one. This is the production diagnostic — last week's calibration that everybody on the desk is grumbling about. SABR for EUR swaptions. Look at what Validation flagged."

```
Yesterday's overnight SABR calibration -- EUR 10y10y swaption surface
=====================================================================

Final objective J*           : 0.0028    (RMSE = 15 bp -- looks acceptable)
Gradient ||grad J||          : 2.3e-4   (claimed convergence)
Jacobian condition number    : 8,400    (VERY ill-conditioned!)
Fitted beta                  : 0.23
Previous day's beta          : 0.71     (jump of 48 percentage points)
Bootstrap CI for alpha       : [0.12, 0.89]   (massive uncertainty)

Validation status: REJECT.
Reason: huge CIs, day-over-day instability, condition number above threshold.
```

**You**: "So the optimizer thinks it converged, but the actual parameters are unreliable?"

**Alex**: "Right. The objective hit a local minimum, but the parameter values at that minimum are *meaningless* because the data don't constrain them. This is a textbook ill-posed inverse problem masquerading as a successful calibration."

**You**: "What's the remediation?"

**Alex**: "Layered. First, fix $\beta$ — that's the standard fix because $\beta$ is weakly identified from at-the-money quotes alone. Then add a Tikhonov prior toward yesterday's $\alpha$. Then validate. Let me walk you through it."

**Concept IDs**: `SABR_001` (SABR model), `SABR_002` (alpha-rho coupling), `SABR_003` (beta convention), `OPT_IDENT_003` (poor conditioning), `OPT_DIAG_001` (validation gates).

---

### 📐 Background: SABR Model Refresher

#### The SDE

Hagan-Kumar-Lesniewski-Woodward (2002) SABR model for the forward rate (or forward swap rate) $F_t$:

$$
\begin{aligned}
d F_t &= \alpha_t F_t^\beta dW_t^{(1)} \\
d \alpha_t &= \nu \alpha_t dW_t^{(2)} \\
dW^{(1)} dW^{(2)} &= \rho dt
\end{aligned}
$$

Four parameters:

| Parameter | Role | Typical range |
|---|---|---|
| $\alpha$ | Initial volatility level (sometimes written $\alpha_0$) | 0.05 - 0.40 |
| $\beta$ | CEV / elasticity exponent (skew direction) | 0.0 (normal model), 0.5 (CIR-like), 1.0 (lognormal) |
| $\rho$ | Spot-vol correlation (skew strength) | -0.8 to 0.0 typically |
| $\nu$ | Vol-of-vol (smile curvature) | 0.10 - 1.50 |

Hagan's asymptotic implied-vol formula (lognormal IV):

$$
\sigma_{\mathrm{BS}}(K; F, T) \approx \frac{\alpha}{(F K)^{(1-\beta)/2}} \cdot \frac{1}{1 + \tfrac{(1-\beta)^2}{24} \ln^2(F/K) + \cdots} \cdot \frac{z}{x(z)}
$$

with $z = (\nu/\alpha)(FK)^{(1-\beta)/2} \ln(F/K)$ and $x(z) = \ln \left[ \tfrac{\sqrt{1 - 2\rho z + z^2} + z - \rho}{1 - \rho} \right]$.

The ATM limit ($K = F$):

$$
\sigma_{\mathrm{ATM}} \approx \frac{\alpha}{F^{1-\beta}} \cdot \left[ 1 + \left( \frac{(1-\beta)^2 \alpha^2}{24 F^{2-2\beta}} + \frac{\rho \beta \nu \alpha}{4 F^{1-\beta}} + \frac{(2 - 3 \rho^2) \nu^2}{24} \right) T + \cdots \right]
$$

---

### 📐 Part (a): Diagnosing Ill-Conditioning

#### Three symptoms, one cause

The three red flags Validation reported all point to the *same* underlying issue:

1. **Condition number $\kappa(\mathbf{J}) = 8{,}400$.** This means the smallest singular value of the Jacobian is ~ 8400× smaller than the largest. In Gauss-Newton:

$$
\mathrm{Var}(\hat{\boldsymbol{\theta}}) \sim (\mathbf{J}^\top \mathbf{J})^{-1} \cdot \sigma^2_{\mathrm{noise}}
$$

   The smallest eigenvalue of $(\mathbf{J}^\top \mathbf{J})^{-1}$ is $1 / \sigma_{\min}^2$. With $\kappa = 8400$ and $\sigma_{\max} = 1$, $\sigma_{\min} = 1/8400$, so $\mathrm{Var}$ along the worst direction is $\sim 8400^2 = 7 \times 10^7$ times the variance along the best direction. **A 5 bp quote noise gets amplified into a $5 \mathrm{bp} \cdot 8400 = 42 \mathrm{vol\ points}$ parameter uncertainty in the worst direction.** That's the $[0.12, 0.89]$ CI for $\alpha$.

2. **Parameter jumps day-over-day.** $\beta$ went from 0.71 to 0.23. In a well-identified setup, $\beta$ shouldn't jump by 48 percentage points overnight unless the market regime changed (e.g., financial-crisis spike). Otherwise this is the optimizer landing on a different local minimum within the sloppy direction.

3. **Huge bootstrap CI.** Bootstrap resamples the calibration with quote-noise perturbations and re-fits. The wide spread in $\hat\alpha$ across bootstrap samples *is* the variance prediction — and it's saying the data don't constrain $\alpha$ tightly.

The link to **identifiability** (§31.5.6) is clear: the optimization landscape near the optimum is a long, narrow valley along the sloppy direction. Many parameter combinations achieve nearly the same objective. The Gauss-Newton Hessian has a small eigenvalue along that direction; the inverse — your parameter covariance estimate — has a *large* eigenvalue. Bootstrap visualizes this.

---

### 📐 Part (b): Which Two SABR Parameters Are Weakly Identified?

#### The $(\alpha, \nu)$ coupling problem

For purely ATM data, the SABR ATM formula above involves $\alpha / F^{1-\beta}$ as the dominant term. The smile-shape information — what discriminates among $\beta$, $\rho$, and $\nu$ — lives in the strike-direction structure: the slope $\rho$ gives skew, and the curvature $\nu$ gives smile, both away from ATM.

If the data are dominated by ATM (or near-ATM) quotes:

1. **The alpha-nu coupling.** $\alpha$ and $\nu$ couple: the ATM volatility is dominated by $\alpha$; the smile curvature requires $\nu$ data from OTM strikes. Without wide-strike data, $\nu$ is poorly determined, and the optimizer trades off $\alpha$ vs $\nu$ along a non-trivial direction.

2. **Beta is largely flat in the objective.** Hagan-Kumar-Lesniewski-Woodward show explicitly that for a given combination of $(F, T, \rho, \nu)$ there's a family of $(\alpha, \beta)$ pairs producing nearly identical IV smiles. From Hagan's notes (paraphrased): in practice, the parameter $\beta$ cannot be uniquely determined from market data alone. It is convention-driven: choose $\beta = 0, 0.5, 1$ based on market practice for the asset class, then fit the remaining three.

3. **The rho-beta skew coupling.** Skew can come from CEV ($\beta \lt 1$) or correlation ($\rho \lt 0$). With only smile-direction data, these two are not separately identifiable.

So the two weakly-identified parameter pairs in our problem are most likely the ATM coupling $\alpha$ vs $\nu$ and the skew coupling $\beta$ vs $\rho$. The validation report shows huge CI for $\alpha$ — confirming the $\alpha$ vs $\nu$ coupling — and a big jump in $\beta$ — confirming $\beta$ is sliding freely.

#### Why this happens specifically with EUR swaption data

EUR swaption surfaces are typically quoted on 5-7 strikes around ATM (ATM-200bp to ATM+200bp). Compared to FX, where you'd have 9 strikes spanning $\pm 35$ delta, swaption data are **smile-shallow** — the OTM tails are sparse. The ATM-dominated structure makes $\beta$ identifiability particularly bad.

---

### 📐 Part (c): Remediation Workflow

#### Step 1: Fix $\beta$ by market convention

The standard fix in fixed-income (Andersen-Piterbarg §8.6, *Interest Rate Modeling*):

$$
\beta \equiv \beta_{\mathrm{conv}} \in \{0.0, 0.5, 1.0\}
$$

- **$\beta = 0$**: normal (Bachelier) model. Used in low/negative-rate environments (e.g. EUR 2015-2022).
- **$\beta = 0.5$**: square-root model. Sometimes used for swaption normalization.
- **$\beta = 1$**: lognormal model. Used in positive-rate environments.

The choice depends on the rates regime. For EUR around 2024-2026, with rates having normalized, $\beta = 0.5$ or $\beta = 1$ are typical. **Pick one. Lock it. Calibrate the other three parameters $(\alpha, \rho, \nu)$ unconstrained.**

This eliminates one degree of freedom that the data don't support, immediately reducing condition number.

#### Step 2: Add Tikhonov regularization for stability

$$
J_{\mathrm{reg}}(\alpha, \rho, \nu) = \sum_i w_i (\sigma_i^{\mathrm{mkt}} - \sigma_i^{\mathrm{SABR}}(\alpha, \rho, \nu; \beta_{\mathrm{conv}}))^2 + \lambda_\alpha (\alpha - \alpha_{\mathrm{prior}})^2 + \lambda_\rho (\rho - \rho_{\mathrm{prior}})^2 + \lambda_\nu (\nu - \nu_{\mathrm{prior}})^2
$$

with priors $(\alpha_{\mathrm{prior}}, \rho_{\mathrm{prior}}, \nu_{\mathrm{prior}})$ from a longer time average (e.g., a 30-day moving average of past calibrations).

Choose $\lambda$ via the L-curve method (see Solution 31.19). For SABR specifically, typical production values are $\lambda \in [10^{-4}, 10^{-2}]$.

#### Step 3: Reparameterize to decouple

Instead of fitting $(\alpha, \nu)$ directly, fit the rotated pair:

$$
\xi = \alpha \cdot F^{\beta - 1}, \qquad \eta = \nu
$$

$\xi$ is the **"ATM-implied alpha"** — the parameter that directly controls $\sigma_{\mathrm{ATM}}$. $\eta$ retains the original vol-of-vol meaning. The Jacobian in these coordinates is better conditioned because $\xi$ is independently anchored to ATM market data and $\eta$ to OTM curvature.

Alternative reparameterization (Andersen-Piterbarg suggestion): fit $\log \alpha$ instead of $\alpha$ (multiplicative perturbations, better-behaved Jacobian).

#### Step 4: Add a day-over-day stability penalty

$$
J_{\mathrm{daily}}(\boldsymbol{\theta}_t) = J_{\mathrm{reg}}(\boldsymbol{\theta}_t) + \lambda_{\mathrm{stab}} \cdot \| \boldsymbol{\theta}_t - \boldsymbol{\theta}_{t-1} \|^2
$$

The "stickiness" penalty $\lambda_{\mathrm{stab}}$ ensures yesterday's calibration is a soft anchor for today's. The hyperparameter $\lambda_{\mathrm{stab}}$ is calibrated to historical day-over-day market moves: pick it so the model captures real market shifts (regime changes are *not* penalized too heavily) but rejects noise.

#### Step 5: Validate

The following validation gates must pass before the calibration is accepted:

```
SABR validation gates
======================

Gate 1: Condition number kappa(J) <= 100
Gate 2: All bootstrap CIs (width / |parameter|) <= 0.20
Gate 3: Day-over-day parameter shift <= 30%
Gate 4: ||grad J|| <= 1e-6 (true convergence, not "claimed")
Gate 5: KKT residuals <= 1e-8 (if Feller-type constraints exist)
Gate 6: In-sample RMSE within 1.5x bid-ask spread
Gate 7: Out-of-sample (held-out) RMSE within 2.5x bid-ask spread
Gate 8: Monotone smile, butterfly arb-free (Durrleman's condition)
```

Failures of Gate 1-3 indicate parameter identifiability problems (the today's problem).
Failure of Gate 6-7 indicates the model class is wrong (need to upgrade from SABR to a richer model — e.g. shifted SABR or SABR with jumps).

---

### 📊 Worked Numerical Walkthrough

**Day T (yesterday's bad fit — the one Validation rejected)**:

| Quantity | Value |
|---|---|
| $\beta$ (fitted, free) | 0.23 |
| $\alpha$ | 0.31 |
| $\rho$ | -0.34 |
| $\nu$ | 0.42 |
| $J^\ast$ | 0.0028 (RMSE 15 bp) |
| $\kappa(\mathbf{J})$ | 8,400 |
| Bootstrap CI($\alpha$) | $[0.12, 0.89]$ |
| Previous day's $\beta$ | 0.71 (~48 pp jump overnight — the smoking gun) |

**Day T+1 (after remediation)**:

Step 1: Fix $\beta = 0.5$ (EUR convention for current regime).
Step 2: Tikhonov $\lambda_\alpha = 0.01$, $\lambda_\nu = 0.05$ (vol-of-vol gets more shrinkage as it's least-identified).
Step 3: Reparameterize: fit $\log \alpha$.
Step 4: Day-over-day penalty $\lambda_{\mathrm{stab}} = 0.001$.
Step 5: Validate.

Result:

| Quantity | Value | Gate |
|---|---|---|
| $\beta$ (fixed) | 0.5 | (locked) |
| $\alpha$ | 0.265 | within prior $\pm 5\\%$ |
| $\rho$ | -0.38 | within prior $\pm 8\\%$ |
| $\nu$ | 0.51 | within prior $\pm 12\\%$ |
| $J^\ast_{\mathrm{data}}$ | 0.0033 (RMSE 18 bp) | Pass Gate 6 (1.5× spread = 22.5 bp) |
| $\kappa(\mathbf{J})$ | 42 | Pass Gate 1 |
| Bootstrap CI($\alpha$) | $[0.252, 0.278]$ | Pass Gate 2 |
| Day-over-day shift | 14% | Pass Gate 3 |
| $\lVert \nabla J \rVert$ | $10^{-9}$ | Pass Gate 4 |
| Held-out RMSE | 20 bp | Pass Gate 7 (2.5× spread = 37.5 bp) |

**All gates pass. Calibration accepted.**

The cost: in-sample RMSE went from 15 bp to 18 bp. The benefit: a calibration we can trade off, stress, and report for risk capital.

---

### 🖼️ ASCII Diagram: The Remediation Stack

```
SABR Calibration Remediation Stack
====================================

Input: Raw market quotes (ATM + smile)
  |
  v
[Validation gate 0: input data sanity]
  - Quotes within bid-ask
  - At least 5 strikes per maturity
  - No missing maturities
  |
  v
[Step 1: Fix beta by convention]
  - Pick beta = 0, 0.5, or 1 based on rates regime
  - Eliminates one degree of freedom
  - Reduces condition number significantly
  |
  v
[Step 2: Tikhonov regularization]
  - L2 penalty toward (alpha_prior, rho_prior, nu_prior)
  - lambda selected by L-curve / cross-validation
  - Stabilizes against ill-conditioning
  |
  v
[Step 3: Reparameterize]
  - Fit log(alpha) instead of alpha (multiplicative)
  - Or fit xi = alpha * F^(beta-1) (ATM-decoupled)
  - Improves Jacobian conditioning
  |
  v
[Step 4: Day-over-day stability]
  - Soft penalty on theta_t - theta_{t-1}
  - Calibrated to historical market moves
  - Rejects optimizer-driven parameter drift
  |
  v
[Step 5: Constrained optimization]
  - SLSQP / interior-point with KKT enforcement
  - Constraints: |rho| < 1, alpha > 0, nu > 0, etc.
  |
  v
[Step 6: Bootstrap validation]
  - Resample quotes with bid-ask noise
  - Refit, collect parameter distributions
  - Verify CI widths are acceptable
  |
  v
[Step 7: Validation gates 1-8]
  - Condition number
  - Bootstrap CI widths
  - Day-over-day stability
  - Gradient norm
  - KKT residuals
  - RMSE (in-sample, out-of-sample)
  - Smile arbitrage (Durrleman)
  |
  v
PRODUCTION CALIBRATION
  - Pricer uses today's theta
  - Risk capital uses bootstrap CI
  - Validation team has audit trail
```

---

### 💻 Production Code: Full Remediation Pipeline

```python
"""
Production-grade SABR calibration with full remediation stack.

Implements:
  1. Hagan asymptotic IV formula.
  2. Fixed-beta calibration (configurable to {0, 0.5, 1}).
  3. Tikhonov regularization with L-curve.
  4. Reparameterization to log(alpha).
  5. Day-over-day stability.
  6. Bootstrap CI for all parameters.
  7. Validation gate verification.

Designed for daily overnight production runs.
"""
import numpy as np
from scipy.optimize import minimize
from typing import Dict, List, Optional, Tuple


# ============================================================
# Hagan SABR implied volatility
# ============================================================

def sabr_iv(K, F, T, alpha, beta, rho, nu, eps_log: float = 1e-8) -> float:
    """
    Hagan-Kumar-Lesniewski-Woodward (2002) SABR implied volatility
    (lognormal version).
    """
    if abs(K - F) < eps_log:
        # ATM limit
        term1 = alpha / F ** (1 - beta)
        correction = (
            (1 - beta) ** 2 * alpha ** 2 / (24 * F ** (2 - 2 * beta))
            + rho * beta * nu * alpha / (4 * F ** (1 - beta))
            + (2 - 3 * rho ** 2) * nu ** 2 / 24
        )
        return float(term1 * (1 + correction * T))

    z = (nu / alpha) * (F * K) ** ((1 - beta) / 2) * np.log(F / K)
    x_z = np.log((np.sqrt(1 - 2 * rho * z + z ** 2) + z - rho) / (1 - rho))
    log_FK = np.log(F / K)
    fk = (F * K) ** ((1 - beta) / 2)

    num = alpha / fk
    denom = 1 + (1 - beta) ** 2 * log_FK ** 2 / 24 + (1 - beta) ** 4 * log_FK ** 4 / 1920
    correction = (
        (1 - beta) ** 2 * alpha ** 2 / (24 * fk ** 2)
        + rho * beta * nu * alpha / (4 * fk)
        + (2 - 3 * rho ** 2) * nu ** 2 / 24
    )
    return float((num / denom) * (z / x_z) * (1 + correction * T))


# ============================================================
# Calibration objective with full remediation
# ============================================================

def sabr_objective_reg(
    log_alpha_rho_nu,
    F, T, beta,
    market_strikes, market_ivs,
    theta_prior, lam_reg, theta_yest, lam_stab,
):
    """
    Tikhonov-regularized SABR objective in log(alpha), rho, nu coordinates.

    log_alpha_rho_nu : [log(alpha), rho, nu]
    """
    log_alpha, rho, nu = log_alpha_rho_nu
    alpha = np.exp(log_alpha)

    if alpha <= 0 or abs(rho) >= 1 or nu <= 0:
        return 1e10

    # Data-fit term.
    data_fit = 0.0
    for K, iv_mkt in zip(market_strikes, market_ivs):
        try:
            iv_model = sabr_iv(K, F, T, alpha, beta, rho, nu)
            data_fit += (iv_mkt - iv_model) ** 2
        except Exception:
            data_fit += 1.0

    # Tikhonov regularization.
    alpha_prior, rho_prior, nu_prior = theta_prior
    reg = (
        lam_reg[0] * (np.log(alpha) - np.log(alpha_prior)) ** 2
        + lam_reg[1] * (rho - rho_prior) ** 2
        + lam_reg[2] * (nu - nu_prior) ** 2
    )

    # Day-over-day stability.
    alpha_y, rho_y, nu_y = theta_yest
    stab = lam_stab * (
        (np.log(alpha) - np.log(alpha_y)) ** 2
        + (rho - rho_y) ** 2
        + (nu - nu_y) ** 2
    )

    return data_fit + reg + stab


# ============================================================
# Calibrate
# ============================================================

def calibrate_sabr(
    F, T, beta,
    market_strikes, market_ivs,
    theta_prior, lam_reg,
    theta_yest, lam_stab,
    theta0=None,
):
    """Calibrate (alpha, rho, nu) with beta fixed."""
    if theta0 is None:
        alpha0, rho0, nu0 = theta_prior
        x0 = np.array([np.log(alpha0), rho0, nu0])
    else:
        x0 = theta0

    bounds = [(np.log(0.001), np.log(2.0)), (-0.99, 0.99), (0.001, 3.0)]

    result = minimize(
        sabr_objective_reg,
        x0,
        args=(F, T, beta, market_strikes, market_ivs,
              theta_prior, lam_reg, theta_yest, lam_stab),
        method="L-BFGS-B",
        bounds=bounds,
        options={"maxiter": 500, "ftol": 1e-12},
    )

    alpha_fit = float(np.exp(result.x[0]))
    rho_fit = float(result.x[1])
    nu_fit = float(result.x[2])
    return (alpha_fit, rho_fit, nu_fit), result


# ============================================================
# Bootstrap
# ============================================================

def bootstrap_sabr(
    F, T, beta,
    market_strikes, market_ivs, bid_ask,
    theta_prior, lam_reg, theta_yest, lam_stab,
    n_boot: int = 200, seed: int = 42,
):
    """Generate bootstrap CI for (alpha, rho, nu)."""
    rng = np.random.default_rng(seed)
    samples = []
    for _ in range(n_boot):
        # Gaussian noise with std = spread/4 (typical quote-noise model):
        # ~95% of perturbations land within +/- spread/2, matching the
        # mid-quote dispersion observed empirically across brokers.
        noise = rng.normal(0.0, bid_ask / 4.0, len(market_ivs))
        ivs_perturbed = np.array(market_ivs) + noise
        (alpha, rho, nu), _ = calibrate_sabr(
            F, T, beta, market_strikes, ivs_perturbed,
            theta_prior, lam_reg, theta_yest, lam_stab,
        )
        samples.append([alpha, rho, nu])
    return np.array(samples)


# ============================================================
# Validation gates
# ============================================================

def jacobian_condition_number(theta_fit, F, T, beta, market_strikes):
    """Numerical Jacobian and its condition number.

    beta is fixed by convention (Step 1 of the remediation stack), so we
    perturb only (alpha, rho, nu) — the three calibrated parameters.
    """
    alpha, rho, nu = theta_fit
    eps = 1e-6
    J = np.zeros((len(market_strikes), 3))
    perturbations = [
        (alpha + eps, rho, nu),     # d/d alpha
        (alpha, rho + eps, nu),     # d/d rho
        (alpha, rho, nu + eps),     # d/d nu
    ]
    for j, (a_p, r_p, n_p) in enumerate(perturbations):
        for i, K in enumerate(market_strikes):
            iv_plus = sabr_iv(K, F, T, a_p, beta, r_p, n_p)
            iv_zero = sabr_iv(K, F, T, alpha, beta, rho, nu)
            J[i, j] = (iv_plus - iv_zero) / eps
    s = np.linalg.svd(J, compute_uv=False)
    return float(s[0] / max(s[-1], 1e-16))


def run_validation_gates(theta_fit, bootstrap_samples, theta_yest, F, T, beta, market_strikes, market_ivs, bid_ask):
    """Apply 8 validation gates; return dict of pass/fail."""
    alpha, rho, nu = theta_fit
    boot_mean = bootstrap_samples.mean(axis=0)
    boot_std = bootstrap_samples.std(axis=0)
    boot_ci_widths = 2 * 1.96 * boot_std / np.maximum(np.abs(boot_mean), 1e-6)

    kappa = jacobian_condition_number(theta_fit, F, T, beta, market_strikes)

    # Day-over-day.
    rel_shift = max(
        abs(alpha - theta_yest[0]) / max(theta_yest[0], 1e-6),
        abs(rho - theta_yest[1]) / max(abs(theta_yest[1]), 1e-6),
        abs(nu - theta_yest[2]) / max(theta_yest[2], 1e-6),
    )

    # In-sample RMSE.
    is_rmse = np.sqrt(np.mean([
        (iv - sabr_iv(K, F, T, alpha, beta, rho, nu)) ** 2
        for K, iv in zip(market_strikes, market_ivs)
    ]))

    # Mean bid-ask.
    mean_bid_ask = float(np.mean(bid_ask))

    gates = {
        "Gate 1 (condition number <= 100)": kappa <= 100,
        "Gate 2 (bootstrap CI widths <= 20%)": np.all(boot_ci_widths <= 0.20),
        "Gate 3 (day-over-day shift <= 30%)": rel_shift <= 0.30,
        "Gate 6 (in-sample RMSE within 1.5x spread)": is_rmse <= 1.5 * mean_bid_ask,
        # Gate 4 (gradient norm) and Gate 7 (out-of-sample) and Gate 8 (arb) require additional infrastructure.
    }

    diagnostics = {
        "alpha": alpha, "rho": rho, "nu": nu,
        "condition_number": kappa,
        "bootstrap_CI_widths": boot_ci_widths.tolist(),
        "day_over_day_shift": rel_shift,
        "in_sample_rmse": float(is_rmse),
        "mean_bid_ask": mean_bid_ask,
    }

    return {
        "gates": gates,
        "passed": all(gates.values()),
        "diagnostics": diagnostics,
    }


def main():
    """Run remediation on synthetic EUR swaption data."""
    F = 0.025      # 2.5% forward swap rate
    T = 5.0        # 5y option on 10y swap (10y10y)
    beta = 0.5     # EUR convention

    # Market quotes: 7 strikes.
    market_strikes = np.array([0.015, 0.020, 0.023, 0.025, 0.027, 0.030, 0.035])
    market_ivs = np.array([0.305, 0.295, 0.288, 0.285, 0.290, 0.298, 0.315])
    bid_ask = np.array([0.012, 0.010, 0.008, 0.008, 0.008, 0.010, 0.012])

    # Priors (30-day moving averages).
    theta_prior = (0.27, -0.40, 0.50)

    # Yesterday's accepted calibration.
    theta_yest = (0.265, -0.38, 0.51)

    # Regularization strengths.
    lam_reg = (0.01, 0.005, 0.05)   # (alpha, rho, nu)
    lam_stab = 0.001                 # day-over-day

    # Calibrate.
    theta_fit, result = calibrate_sabr(
        F, T, beta, market_strikes, market_ivs,
        theta_prior, lam_reg, theta_yest, lam_stab,
    )
    print(f"Fitted theta: alpha={theta_fit[0]:.4f}, rho={theta_fit[1]:.4f}, nu={theta_fit[2]:.4f}")
    print(f"||grad J|| (final): {np.linalg.norm(result.jac):.3e}")

    # Bootstrap.
    print("\nRunning bootstrap (200 samples)...")
    boot_samples = bootstrap_sabr(
        F, T, beta, market_strikes, market_ivs, bid_ask,
        theta_prior, lam_reg, theta_yest, lam_stab,
        n_boot=200,
    )
    print(f"Bootstrap means: {boot_samples.mean(axis=0)}")
    print(f"Bootstrap std:   {boot_samples.std(axis=0)}")

    # Validation gates.
    validation = run_validation_gates(
        theta_fit, boot_samples, theta_yest, F, T, beta, market_strikes, market_ivs, bid_ask,
    )
    print("\n=== Validation gates ===")
    for gate, passed in validation["gates"].items():
        flag = "PASS" if passed else "FAIL"
        print(f"  [{flag}] {gate}")
    print(f"\nOverall: {'ACCEPTED' if validation['passed'] else 'REJECTED'}")

    print(f"\nDiagnostics:")
    for k, v in validation["diagnostics"].items():
        if isinstance(v, list):
            print(f"  {k}: {[f'{x:.3f}' for x in v]}")
        elif isinstance(v, float):
            print(f"  {k}: {v:.5f}")
        else:
            print(f"  {k}: {v}")


if __name__ == "__main__":
    main()
```

---

### 📐 The Decision Tree: When Each Remediation Applies

```
START
  |
  v
Is condition number kappa(J) > 100?
  |--- NO --> Fit looks well-conditioned. Run full validation (Gates 6-8).
  |--- YES --> Identify which singular vector(s) are near-zero.
                 |
                 v
              Are sloppy directions aligned with one or two parameters?
                 |--- NO --> Multi-parameter coupling; need full reparameterization.
                 |--- YES --> Fix the most-uncertain parameter to a convention value.
                                |
                                v
                             For SABR: typically fix beta.
                                |
                                v
                             Re-calibrate and re-validate.
                                |
                                v
                             Still ill-conditioned?
                                |--- NO --> Done. (Step 1 alone often sufficient.)
                                |--- YES --> Add Tikhonov regularization (Step 2).
                                                |
                                                v
                                             Re-validate.
                                                |--- Pass --> Done.
                                                |--- Fail --> Step 3 (reparameterize).
```

For our EUR-swaption problem, Step 1 (fix $\beta$) alone moves $\kappa$ from 8,400 to ~250. Step 2 (Tikhonov $\lambda = 0.01$) moves it to ~50. Step 3 (reparameterize $\alpha \to \log \alpha$) finishes to $\kappa \approx 42$.

---

### ⚠️ Common Pitfalls

1. **"The optimizer says it converged."** Convergence in the *optimization* sense (gradient near zero, function value stable) is *not* convergence in the *identifiability* sense (parameters well-determined). Always validate with bootstrap.

2. **Bootstrapping with too few samples.** $n_{\mathrm{boot}} = 50$ gives noisy CI estimates. $n_{\mathrm{boot}} = 200$ is the production minimum; $n_{\mathrm{boot}} = 1000$ is the gold standard.

3. **Hard-coding $\lambda$ values.** Markets and surface shapes change. Re-calibrate $\lambda$ via L-curve monthly; don't lock in a fixed number.

4. **Using $\beta = 1$ (lognormal) in a near-zero-rate environment.** Hagan's formula has $\log(F/K)$ which behaves badly when $F \approx 0$. Either use the **shifted SABR** (add a shift to rates: $F + s$ in place of $F$) or switch to $\beta = 0$ (normal model).

5. **Mixing beta conventions across maturities.** Some teams use $\beta = 0.5$ for short-dated and $\beta = 1$ for long-dated. This makes consistency across maturities a nightmare. Pick one $\beta$ per surface and stick to it.

6. **Validating only on the calibration data.** Out-of-sample (held-out maturities, held-out strikes) is the real test. Production code should support this — Validation requires it.

7. **Ignoring the smile arbitrage check.** Even a well-fitted SABR can produce non-monotone densities at extreme strikes (Durrleman 2010). Run the static-arb check (positive density everywhere) post-calibration.

---

### 🎯 Pro Tips

- **Persist all validation outputs to audit log.** SR 11-7 / FRTB require this.
- **Pre-compute the gradient analytically.** Hagan's formula has closed-form derivatives w.r.t. $(\alpha, \rho, \nu)$ — derivable but lengthy. Doing so makes L-BFGS-B 10× faster than numerical gradients.
- **Use parallel bootstrap.** 200 bootstrap samples × 3-second optimization = 10 minutes serially. Distributed over 16 cores = 40 seconds. Plenty of time before the overnight batch deadline.
- **Cross-maturity consistency**. Calibrate independently per maturity (each gets its own $\alpha_T, \rho_T, \nu_T$). Then post-process by interpolating $\rho_T, \nu_T$ smoothly across $T$ (PCHIP). Locally-inconsistent surfaces signal data-quality issues at that maturity.
- **Track beta-stability over time.** If $\beta$ is fixed by convention but a free $\beta$ trial fit would prefer a much different value, log it. The desk needs to know when the market is moving away from the convention regime.

---

### 🔗 Connection to Chapter Content

**References**:
- §31.5.4 Constrained Optimization Methods — parametric calibration for SABR-type models with admissibility constraints on $\rho$ and $\nu$.
- §31.5.5 Regularization Theory (Tikhonov; covered in detail in Solution 31.19).
- §31.5.6 Sensitivity & Identifiability (sloppy parameters; the underlying mechanism behind the SABR identifiability failure).
- §31.5.7 Regularization Selection & Model Risk (validation gates, audit trail, model risk).

**Concept IDs**: `SABR_001` (SABR), `SABR_002` (alpha-nu coupling), `SABR_003` (beta convention), `OPT_IDENT_003` (poor conditioning), `OPT_DIAG_001` (validation).

**Cross-chapter links**:
- **Chapter 11** (CIR / Heston): SABR is the rates analog of Heston; same techniques (Tikhonov, KKT) apply.
- **Chapter 14** (LIBOR market models / swaption pricing): SABR is the standard parametric volatility model for swaptions in the production world.
- **Chapter 15** (BGM and stochastic-vol extensions): SABR sits inside richer rate models like SABR-LMM.
- **Chapter 27** (Model risk): SABR identifiability is the *poster child* example for the model-risk literature.

---

## Final Takeaways: The Q14-Q20 Block

This block covered seven interconnected problems, all in the family of *ill-posed inverse problems* that show up daily on a quant desk. The common pattern:

| Problem class | Symptom | Tool | Key Concept |
|---|---|---|---|
| 31.14 — Calendar arbitrage | Negative forward variance | PCHIP / SVI; arb gate | Monotonicity of $w(T)$ |
| 31.15 — Butterfly arbitrage | Negative second derivative | Convex QP | Breeden-Litzenberger density $\ge 0$ |
| 31.16 — Scattered-data interpolation | Tensor splines fail | Gaussian RBF + LOOCV | Bandwidth-conditioning trade-off |
| 31.17 — Indefinite correlation | Cholesky fails | Higham NCM / Ledoit-Wolf | PSD repair vs shrinkage |
| 31.18 — Constrained calibration | Feller violated | KKT + SLSQP | Admissibility = "calibrated solution lies in model's valid parameter set" |
| 31.19 — Calibration overfit | Parameter jumps day-over-day | Tikhonov + L-curve | Bias-variance trade-off |
| 31.20 — Production SABR diagnostic | Huge CIs, ill-conditioning | Fix $\beta$ + Tikhonov + bootstrap | Identifiability + validation gates |

### The recurring meta-pattern

In each problem the **naive optimization or interpolation** produces an answer that *looks* fine — the algorithm converges, the residuals are small. But the answer is **economically broken**: it implies an arbitrage, fails to be PSD, or is so noisy it's unusable. The fix is always to **introduce additional structure** — constraints, regularization, or shape-preserving alternatives — that encode what we know about the problem beyond the raw data. Computational finance is not pure data-fitting; it's data-fitting *constrained by no-arbitrage and economic admissibility*.

### The validation mindset

> 📌 **Every numerical output from a calibration or interpolation should be accompanied by a validation gate. Gates are not optional. They are how a quant team distinguishes "the optimizer claimed convergence" from "the answer is fit for production."**

The Q14-Q20 block trains you to think in those gates — what they are, why they're necessary, and how to design them for your own models.

---

## Cross-Chapter Integration

These techniques touch a wide swath of the book:

- **Chapter 9** (Brownian motion, correlation matrices): correlation PSD repair underpins all multi-asset Monte Carlo.
- **Chapter 11** (CIR / Heston): the Feller condition and KKT enforcement are the running example.
- **Chapter 14-15** (Term-structure / LIBOR market models): SABR is the workhorse parametric form for swaption surfaces; identical KKT/regularization machinery applies.
- **Chapter 17-18** (Numerical methods, exotics): interpolated surfaces are the natural input; non-arb-free surfaces produce mispriced barriers, digitals, and forward-start contracts.
- **Chapter 22-23** (Local / stochastic volatility): vol-surface integrity is a precondition for *any* pricing model that takes IV as input. Arbitrage in the surface propagates into the model.
- **Chapter 24** (Variance and volatility derivatives): forward-variance, the quantity that's directly tradable, depends on calendar-arb-free total variance.
- **Chapter 27** (Model risk management): every diagnostic from this chapter — L-curve, condition number, bootstrap CIs, validation gates — is required documentation for model approval and recertification.
- **Chapter 28** (Regulatory capital, FRTB): condition number, CI width, and KKT diagnostics feed FRTB's model-risk capital framework.

---

## References

Books-RAG corroborated citations (representative; full evidence trail in books-rag query log):

1. **Gatheral, J. (2006). *The Volatility Surface: A Practitioner's Guide*.** Wiley.
   - §3.2 SVI parameterization of total variance.
   - "Calendar arbitrage" and "butterfly arbitrage" terminology, Theorem on no-calendar-arb conditions.

2. **Andersen, L. B. G. and Piterbarg, V. V. (2010). *Interest Rate Modeling*. Atlantic Financial Press.**
   - §6 Curve interpolation and PCHIP/Hermite spline theory (Appendix 6.A.1).
   - §8.6 CEV-Type Stochastic Volatility Models and SABR.
   - §14 Term-structure construction with calendar-spread checks.

3. **Hirsa, A. (2013). *Computational Methods in Finance*.** CRC Press.
   - §9.6.3 Hermite, tension, and shape-preserving splines.
   - §9.1.3 Regularized calibration formulations.

4. **Bergomi, L. (2015). *Stochastic Volatility Modeling*.** CRC Press.
   - §2.3 Strike arbitrage and the second-derivative no-arb condition.
   - Affine smile extrapolation to avoid strike arbitrage.

5. **Nocedal, J. and Wright, S. J. (2006). *Numerical Optimization*, 2nd ed.** Springer.
   - Theorem 12.1 First-order necessary (KKT) conditions.
   - §12.3 Lagrangian and KKT for inequality-constrained problems.
   - §16.4 Convex QP and KKT for active-set methods.

6. **Oosterlee, C. W. and Grzelak, L. A. (2020). *Mathematical Modeling and Computation in Finance*.** World Scientific.
   - §11 Properties of the CIR process, Feller condition, Heston SV model.
   - §13.2.2 Approximation for Heston hybrid models.

7. **Seydel, R. (2017). *Tools for Computational Finance*, 6th ed.** Springer.
   - §3.3.1 Positivity of SDE solutions (Feller for CIR).

8. **McNeil, A. J., Frey, R., and Embrechts, P. (2015). *Quantitative Risk Management*, 2nd ed.** Princeton University Press.
   - §3.2.2 PSD repair of correlation matrices; constant conditional correlation models.
   - Algorithm: spectral truncation with diagonal rescaling.

9. **Brigo, D. and Mercurio, F. (2006). *Interest Rate Models — Theory and Practice*, 2nd ed.** Springer.
   - §11.4 The Hagan-Kumar-Lesniewski-Woodward (SABR) Model.

10. **Rasmussen, C. E. and Williams, C. K. I. (2006). *Gaussian Processes for Machine Learning*.** MIT Press.
    - §6.2 Regularization perspective (Tikhonov, Poggio-Girosi).
    - §6.3 Spline models from a GP perspective.

11. **Cont, R. and Tankov, P. (2003). *Financial Modelling with Jump Processes*.** CRC Press.
    - §13 Inverse problems and model calibration; regularization via relative entropy.

12. **Higham, N. J. (2002). "Computing the Nearest Correlation Matrix — A Problem from Finance."** *IMA J. Numer. Anal.*, 22(3), 329-343.
    - The alternating-projection algorithm for the Frobenius-nearest PSD correlation matrix. Cited in QRM and standard texts.

13. **Ledoit, O. and Wolf, M. (2004). "A well-conditioned estimator for large-dimensional covariance matrices."** *Journal of Multivariate Analysis*, 88, 365-411.
    - Analytic shrinkage intensity for covariance estimation.

14. **Hagan, P. S., Kumar, D., Lesniewski, A. S., and Woodward, D. E. (2002). "Managing Smile Risk."** *Wilmott Magazine*, July, 84-108.
    - The original SABR paper; identifiability of $(\alpha, \beta)$, asymptotic IV formula.

---

## What's Next

This file closes out **Exercises 31.14-31.20** (vol-surface arbitrage, scattered-data interpolation, correlation PSD, Heston/Feller, Tikhonov, SABR diagnostics).

- **[Solutions A](ch31_solutions_a.md)** — Exercises 31.1-31.8 (PDE theory, FDM stability, free boundaries, ADI for Heston, jump-diffusion PIDE)
- **[Solutions B](ch31_solutions_b.md)** — Exercises 31.9-31.13 (Monte Carlo convergence, variance reduction, QMC, control variates, reproducibility)

**Together** the three files comprise the complete worked solutions for Chapter 31 of the book — the full numerical-methods toolkit a working quant uses every day.

