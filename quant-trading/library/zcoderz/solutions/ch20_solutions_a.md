# Chapter 20 Solutions: Jump-Diffusion for Equity Derivatives

**Navigation**:
- **Back to Chapter**: [Chapter 20: Jump-Diffusion for Equity Derivatives →](../chapters/ch20_jump_diffusion_equity_derivatives.md)
- **Next Part**: [Chapter 20 Solutions Part B →](ch20_solutions_b.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 20.1: Kou Model Parameter Interpretation](#exercise-20.1)
- [Exercise 20.2: Compensator and Risk-Neutral Drift](#exercise-20.2)
- [Exercise 20.3: Empirical Evidence for Jumps](#exercise-20.3)
- [Exercise 20.4: Volatility Smile Analysis](#exercise-20.4)
- [Exercise 20.5: Characteristic Function Basics](#exercise-20.5)
- [Exercise 20.6: FFT Grid Setup and Strike Spacing](#exercise-20.6)
- [Exercise 20.7: FFT Implementation and Performance](#exercise-20.7)
- [Exercise 20.8: Calibration with Regularization](#exercise-20.8)
- [Exercise 20.9: Out-of-Sample Validation](#exercise-20.9)
- [Exercise 20.10: Jump Delta vs Black-Scholes Delta](#exercise-20.10)
- [Exercise 20.11: Mean-Variance Optimal Hedging](#exercise-20.11)
- [Exercise 20.12: Single-Stock Event Hedging Strategy](#exercise-20.12)

---

## Conventions used here

- Unless explicitly stated, numerical inputs are **toy/illustrative** (used to practice mechanics).
- **Vol points**: 1 vol point = 0.01 (so 20% = 20 vol points).
- In Carr–Madan FFT we use **log-moneyness** $k := \\log(K/S_0)$ and the characteristic function of $X_T := \\log(S_T/S_0)$.

---

<a id="exercise-20.1"></a>
### Exercise 20.1: Kou Model Parameter Interpretation

**Given** (toy): $\\lambda = 3.5/\\text{year}$, $p=0.3$, $\\eta_1=10$, $\\eta_2=5$, $\\sigma=0.20$, $r=0.05$.

#### (a) Expected jump sizes in log space

For the Kou (double-exponential) jump size $Y$:
- $Y \\gt 0$ with probability $p$, and $Y\\mid\\{Y \\gt 0\\} \\sim \\text{Exp}(\\eta_1)$ so $\\mathbb{E}[Y^+] = 1/\\eta_1$.
- $Y \\lt 0$ with probability $(1-p)$, and $Y\\mid\\{Y \\lt 0\\} \\sim -\\text{Exp}(\\eta_2)$ so $\\mathbb{E}[Y^-] = -1/\\eta_2$.

So:
- $\\mathbb{E}[Y^+] = 1/10 = 0.1$
- $\\mathbb{E}[Y^-] = -1/5 = -0.2$

#### (b) Expected jump size in price space — exact vs small-jump approximation

The exercise asks for two computations.

**Exact** $\\mathbb{E}[e^Y-1] = \\kappa$ (this is the quantity that enters the risk-neutral drift compensator):

$$
\\kappa = p \\frac{\\eta_1}{\\eta_1-1} + (1-p) \\frac{\\eta_2}{\\eta_2+1} - 1
= 0.3\\cdot\\frac{10}{9} + 0.7\\cdot\\frac{5}{6} - 1
= \\frac{1}{3} + \\frac{7}{12} - 1 = -\\frac{1}{12} \\approx -0.0833.
$$

So the **exact** expected price-space jump per jump is about **−8.3%**.

**Small-jump approximation** $e^{\\mathbb{E}[Y]}-1 \\approx \\mathbb{E}[Y]$, which (to first order in $\\mathbb{E}[Y]$) equals the log-space mean from part (c):

$$
e^{-0.11} - 1 \\approx -0.104 \\quad (\\text{i.e., about }-10.4\\%).
$$

**Comparison.** By Jensen's inequality, $\\mathbb{E}[e^Y] \\ge e^{\\mathbb{E}[Y]}$ (the convex function $e^x$ pulls the average up), so $\\kappa \\ge e^{\\mathbb{E}[Y]} - 1$. Numerically that's −0.0833 ≥ −0.104 ✓. The two only coincide when jumps have zero variance, which is never the case here.

**Pitfall**: when you compensate the risk-neutral drift, you must use the exact $\\kappa = \\mathbb{E}[e^Y-1]$, **not** $e^{\\mathbb{E}[Y]}-1$. The two differ by Jensen-driven curvature on the order of $\\mathrm{Var}(Y)/2$.

#### (c) Overall expected jump impact per jump (log space)

$$
\\mathbb{E}[Y] = p \\mathbb{E}[Y^+] + (1-p) \\mathbb{E}[Y^-]
= 0.3\\cdot 0.1 + 0.7\\cdot (-0.2)
= -0.11.
$$

So the **expected log jump** (conditional on “a jump”) is −0.11 in this toy parameter set.

#### (d) Why p < 0.5 and η2 < η1 create left skew

- $p \\lt 0.5$ means **down jumps are more likely** than up jumps.
- $\\eta_2 \\lt \\eta_1$ means **down jumps are larger on average** because $|\\mathbb{E}[Y^-]| = 1/\\eta_2$ and $\\mathbb{E}[Y^+] = 1/\\eta_1$.

That combination creates a heavier left tail (crash tail), which shows up as **put skew** in an implied-vol slice.

#### (e) Expected time between jumps

For a Poisson intensity $\\lambda$, the expected waiting time is $1/\\lambda$:

$$
\\mathbb{E}[\\tau] = 1/3.5 \\approx 0.286\\text{ years} \\approx 3.4\\text{ months}.
$$

---

<a id="exercise-20.2"></a>
### Exercise 20.2: Compensator and Risk-Neutral Drift

We use the toy parameters from Exercise 20.1.

#### (a) Compute κ = E[e^Y - 1]

For Kou jumps:

$$
\\kappa = p \\frac{\\eta_1}{\\eta_1-1} + (1-p) \\frac{\\eta_2}{\\eta_2+1} - 1.
$$

Plug in $(p,\\eta_1,\\eta_2)=(0.3,10,5)$:

$$
\\kappa
= 0.3\\cdot\\frac{10}{9} + 0.7\\cdot\\frac{5}{6} - 1
= 0.3333 + 0.5833 - 1
= -0.08333\\ldots
$$

#### (b) Term-by-term check

- Up part: $0.3\\cdot 10/9 = 0.3333\\ldots$
- Down part: $0.7\\cdot 5/6 = 0.5833\\ldots$
- Sum minus 1: $0.9166\\ldots - 1 = -0.08333\\ldots$

#### (c) Drift terms under ℚ

For the risk-neutral SDE written in proportional form:

$$
\\frac{dS_t}{S_{t^-}} = (r-\\lambda\\kappa) dt + \\sigma dW_t + dJ_t,
$$

so the **continuous drift coefficient** is $r-\\lambda\\kappa$.

Numerically:

$$
r-\\lambda\\kappa = 0.05 - 3.5\\cdot(-0.08333\\ldots) \\approx 0.34167.
$$

For log-price drift (between jumps), use $d\\log S_t$:

$$
\\text{drift in } d\\log S_t = (r-\\lambda\\kappa) - \\tfrac12\\sigma^2
= 0.34167 - 0.02
= 0.32167.
$$

#### (d) Why r - λκ > r does not mean “huge expected return under ℚ”

Because the jump term contributes $\\lambda \\mathbb{E}[e^Y-1]dt = \\lambda\\kappa dt$ to the expected proportional change in $S$.

Heuristically (taking expectations under $\\mathbb{Q}$):

$$
\\mathbb{E}\\left[\\frac{dS_t}{S_{t^-}}\\right] \\approx (r-\\lambda\\kappa)dt + \\lambda\\kappa dt = r dt.
$$

That is the martingale condition for the discounted price.

#### (e) Compute E^ℚ[S_T] using the martingale property

If $\\mathbb{E}^{\\mathbb{Q}}[e^{-rT}S_T]=S_0$, then $\\mathbb{E}^{\\mathbb{Q}}[S_T] = S_0 e^{rT}$.

With $S_0=4000$ and $T=1/12$:

$$
\\mathbb{E}^{\\mathbb{Q}}[S_T] = 4000 e^{0.05/12} \\approx 4016.7.
$$

---

<a id="exercise-20.3"></a>
### Exercise 20.3: Empirical Evidence for Jumps

We treat the reported moments as **toy sample statistics** (not a claim about any particular dataset).

#### (a) Excess kurtosis

Excess kurtosis is $\\text{kurtosis} - 3$:

$$
42 - 3 = 39.
$$

Interpretation: very heavy tails compared to Gaussian (kurtosis 3).

#### (b) Expected count of >3σ moves in 1000 days

- Normal benchmark: $0.3\\% \\times 1000 \\approx 3$ moves.
- Toy sample: $(2\\%\\text{ to }3\\%) \\times 1000 \\approx 20\\text{ to }30$ moves.

#### (c) Why this supports jumps over Black–Scholes

Black–Scholes (diffusion-only) produces conditionally Gaussian short-horizon returns. If you see (even in toy form) systematically heavier tails and strong left skew, that’s a motivation to add:
- jumps (discontinuities),
- and/or stochastic volatility / regimes (time-varying diffusion scale).

#### (d) Why the CLT logic “fails” for short-dated options

The CLT is about aggregation over many independent increments. Short-dated options sit in a regime where:
- there are not many increments to “average out” tail events, and
- a single jump (or a volatility spike) can dominate the terminal distribution.

---

<a id="exercise-20.4"></a>
### Exercise 20.4: Volatility Smile Analysis

We work in **vol points** unless otherwise stated.

#### (a) Put skew

$$
\\text{Put skew} = 28.5 - 20.0 = 8.5\\text{ vol points}.
$$

#### (b) Call skew

$$
\\text{Call skew} = 20.0 - 17.8 = 2.2\\text{ vol points}.
$$

#### (c) Why put skew is larger

In an equity-style skew, the market assigns more weight to downside tail events than upside tail events. A model with asymmetric down jumps (more frequent and/or larger) reproduces this asymmetry.

ASCII sketch of the smile (vol points vs strike %, market IVs from the problem):

```
IV (vol pts)
  29 |  *                            (90 strike: 28.5)
     |   \
  26 |    \
     |     \
  23 |      *                        (95 strike: 23.2)
     |       \
  20 |        \____ *                (100 ATM: 20.0)
     |              \____
  18 |                   *___ *      (105: 18.5, 110: 17.8)
     +----+----+----+----+----+--->
        90   95  100  105  110       moneyness (%)
```

The left wing (put side) is much steeper than the right wing (call side) — the put-skew-dominant shape characteristic of equity-index options.

#### (d) RMSE between market and model IVs

Errors (model − market) in vol points:

$$
(-0.2, +0.2, 0.0, +0.1, +0.1).
$$

RMSE:

$$
\\sqrt{\\tfrac{1}{5}(0.2^2+0.2^2+0^2+0.1^2+0.1^2)}
= \\sqrt{0.02}
\\approx 0.141\\text{ vol points}.
$$

(i.e., 0.141 vol points = 0.00141 in decimal IV.)

#### (e) RMSE for Black–Scholes with constant IV = 20%

Errors (market − 20) in vol points:

$$
(8.5, 3.2, 0.0, -1.5, -2.2).
$$

RMSE:

$$
\\sqrt{\\tfrac{1}{5}(8.5^2+3.2^2+0^2+1.5^2+2.2^2)}
\\approx 4.23\\text{ vol points}
$$

(i.e., 4.23 vol points = 0.0423 in decimal IV).

---

<a id="exercise-20.5"></a>
### Exercise 20.5: Characteristic Function Basics

**Given**: $\\lambda=2.5$, $p=0.4$, $\\eta_1=8$, $\\eta_2=6$, $\\sigma=0.18$, $r=0.03$, $T=1/4$.

#### (a) Compute κ

$$
\\kappa = p \\frac{\\eta_1}{\\eta_1-1} + (1-p) \\frac{\\eta_2}{\\eta_2+1} - 1
= 0.4\\cdot\\frac{8}{7} + 0.6\\cdot\\frac{6}{7} - 1
= -\\frac{1}{35}
\\approx -0.02857.
$$

#### (b) Evaluate φ(0)

Always $\\phi(0)=\\mathbb{E}[e^{i\\cdot 0\\cdot X_T}] = 1$.

#### (c) Evaluate φ(1)

Using the chapter’s Kou CF for $X_T=\\log(S_T/S_0)$:

$$
\\phi(u) = \\exp\\Big( i u (r-\\lambda\\kappa-\\tfrac12\\sigma^2)T -\\tfrac12\\sigma^2 u^2 T + \\lambda T\\Big[p\\tfrac{\\eta_1}{\\eta_1-i u} + (1-p)\\tfrac{\\eta_2}{\\eta_2+i u} - 1\\Big] \\Big).
$$

For $u=1$, plugging the numbers gives:

$$
\\phi(1) \\approx 0.98209 - 0.00858i.
$$

#### (d) Compute |φ(1)| and explain what it does (and does not) tell you

Numerically:

$$
|\\phi(1)| = \\sqrt{0.98209^2 + 0.00858^2} \\approx 0.98213.
$$

That this is less than 1 is **not** a finite-mean check. For *any* random variable $X$, the characteristic function satisfies $|\\phi(u)| \\le \\phi(0) = 1$ — it is bounded by 1 by construction (since $|e^{iuX}| = 1$ pointwise, hence $|\\mathbb{E}[e^{iuX}]| \\le \\mathbb{E}[|e^{iuX}|] = 1$ by the triangle inequality). So observing $|\\phi(1)| \\lt 1$ here just reflects that the log-return distribution over $T = 1/4$ year is non-degenerate; it does not say anything about the existence of $\\mathbb{E}[S_T] = S_0 \\mathbb{E}[e^{X_T}]$.

The **actual** finite-mean condition for $S_T$ requires the *exponential* moment $\\mathbb{E}[e^Y]$ to be finite, i.e.

$$
\\eta_1 \\gt 1
$$

(so that the up-jump leg $p \\eta_1/(\\eta_1-1)$ in the compensator $\\kappa = \\mathbb{E}[e^Y-1]$ converges). With $\\eta_1 = 8$ in this problem we are comfortably above the boundary; if you ever calibrated to $\\eta_1 \\le 1$, $\\kappa$ would diverge before you even tried to write down $\\phi$.

#### (e) Interpretation of the jump term

The jump term

$$
\\lambda T\\left[p\\frac{\\eta_1}{\\eta_1-i u} + (1-p)\\frac{\\eta_2}{\\eta_2+i u} - 1\\right]
$$

is the characteristic exponent contribution of the compound Poisson jump component; it encodes:
- jump intensity ($\\lambda$),
- and jump-size asymmetry (via $p,\\eta_1,\\eta_2$).

---

<a id="exercise-20.6"></a>
### Exercise 20.6: FFT Grid Setup and Strike Spacing

We give one reasonable **starting point** and the required mechanics. You should still convergence-check $N,\\Delta u,\\alpha$.

#### (a) Choose N, Δu, α

Example choice:
- $N=2^{12}=4096$ (FFT-friendly, moderate resolution)
- $\\Delta u=0.025$
- $\\alpha=1.5$ (valid if $0 \\lt \\alpha \\lt \\eta_1-1$; here $\\eta_1=10$ so $\\alpha \\lt 9$)

#### (b) Strike spacing

$$
\\Delta k = \\frac{2\\pi}{N \\Delta u}
= \\frac{2\\pi}{4096\\cdot 0.025}
\\approx 0.06136.
$$

#### (c) Strike range covered (mechanically)

Choosing the symmetric Carr–Madan grid (phase shift $b = N\\Delta k / 2 = \\pi/\\Delta u$), the log-strike grid is centered at $k=0$ and spans approximately $[-\\pi/\\Delta u, +\\pi/\\Delta u]$:

$$
k_{\\min} = -\\pi/\\Delta u \\approx -125.66,\\qquad
k_{\\max} \\approx +125.66.
$$

If $k=\\log(K/S_0)$ and $S_0=4000$, then $K = S_0 e^{k}$, so this grid covers an astronomically wide range of strikes (far beyond what you’d ever use in practice). In implementations, you typically care about a much narrower band around $k=0$ and validate convergence on that band.

#### (d) How many strikes lie in ±20% moneyness [3200, 4800]?

Convert to log-moneyness:

$$
\\log(3200/4000)=\\log(0.8)\\approx -0.2231,\\quad
\\log(4800/4000)=\\log(1.2)\\approx 0.1823.
$$

Range width is about $0.4055$, so with $\\Delta k\\approx 0.06136$:

$$
\\text{count} \\approx \\left\\lfloor \\frac{0.4055}{0.06136}\\right\\rfloor + 1 \\approx 7.
$$

#### (e) Why α = 10 is invalid here

For call damping you need a finite $(\\alpha+1)$-moment on the right tail; for Kou’s up-jump tail this fails if $\\alpha\\ge \\eta_1-1$ (here $\\eta_1-1=9$). When the required moment diverges, the damped transform is not well-defined and the inversion integrals do not converge.

---

<a id="exercise-20.7"></a>
### Exercise 20.7: FFT Implementation and Performance

#### (a) Modified characteristic function

For Carr–Madan, one common form is:

$$
\\psi(u) = e^{-rT} \\frac{\\phi(u-(\\alpha+1)i)}{\\alpha^2+\\alpha-u^2+i(2\\alpha+1)u}.
$$

#### (b) FFT call price (toy computation)

Using the characteristic function from Exercise 20.5 (same $\\lambda,p,\\eta_1,\\eta_2,\\sigma,r$) and setting $T=1/12$, $S_0=K=100$, $N=2^{12}$, $\\alpha=1.5$, $\\Delta u=0.025$, a Carr–Madan FFT implementation gives:

- FFT call price (Kou): **$C \\approx 3.3100$**

Small differences across implementations (weights, truncation, interpolation) are normal; the important thing is to verify convergence as you change $(N,\\Delta u,\\alpha)$.

#### (c) Compare with Black–Scholes (ATM IV = 20%)

With $r=0.03$, $T=1/12$, $S_0=K=100$, $\\sigma_{BS}=0.20$ (using $r = 0.03$, inherited from Exercise 20.5 — different from the $r=0.05$ used in Exercise 20.1):
- Black–Scholes call price: **$C_{BS} \\approx 2.4271$**
- Difference: **$C - C_{BS} \\approx 0.8829$**

#### (d) Complexity

- FFT surface pricing: $O(N\\log N)$ for $N$ grid points.
- Direct numerical inversion per strike: $O(N)$ per strike (so $O(N\\times \\#\\text{strikes})$ for a surface).

#### (e) Interpolating to off-grid strikes

Work in $k=\\log(K/S_0)$:
- compute the grid prices $C(k_j)$,
- then interpolate (linear/spline) in $k$ to the desired $k=\\log(4150/4000)$.

**Pitfall**: Interpolate in log-strike/moneyness, not raw strike, to reduce distortion at wide ranges.

---

<a id="exercise-20.8"></a>
### Exercise 20.8: Calibration with Regularization

#### (a) Objective function

Weighted least squares in IV-space:

$$
\\min_{\\theta} \\sum_i w_i \\big(\\sigma_i^{mkt} - \\sigma_i^{model}(\\theta)\\big)^2,
\\quad \\theta=(\\lambda,p,\\eta_1,\\eta_2,\\sigma).
$$

#### (b) Parameter constraints

Typical hard constraints:
- $\\lambda \\gt 0$
- $p\\in[0,1]$
- $\\sigma \\gt 0$
- $\\eta_2 \\gt 0$
- $\\eta_1 \\gt 1$ (so $\\mathbb{E}[e^Y]$ exists and $\\kappa$ is finite)

#### (c) Prior-penalty regularization (strength α = 0.1)

The Kou parameters $\\theta = (\\lambda,p,\\eta_1,\\eta_2,\\sigma)$ are not a probability vector, so a literal KL/entropy form is not appropriate. A practical **log-Tikhonov** penalty (well-defined for the positive parameters $\\lambda,\\eta_1,\\eta_2,\\sigma$, with a quadratic substitute on $p$) is

$$
R(\\theta) = \\sum_j w_j \\big(\\log(\\theta_j/\\theta_j^{\\text{prior}})\\big)^2,
$$

with per-parameter scales $w_j$ chosen so each term is on a comparable footing. Reasonable picks at the toy parameter set:

| Parameter | Prior $\\theta_j^{\\text{prior}}$ | Scale $w_j$ | Comment |
|---|---|---|---|
| $\\lambda$ | 3.5 / yr | 1 | jump intensity, intermediate uncertainty |
| $p$ | 0.3 | 4 | tightly constrained near the historical asymmetry; consider $(p-p^{\\text{prior}})^2$ instead of log form so the boundary at 0/1 is well-behaved |
| $\\eta_1$ | 10 | 1 | up-tail decay |
| $\\eta_2$ | 5 | 0.5 | down-tail decay; allow a bit more wiggle |
| $\\sigma$ | 0.20 | 4 | well-anchored by ATM IV |

**High-level effect**: the penalty discourages extreme parameter values and reduces single-slice overfit by anchoring each parameter near its prior. With $\\alpha=0.1$ the penalty is mild — a 30% deviation in $\\lambda$ contributes $0.1 \\times 1 \\times (\\log 1.3)^2 \\approx 0.0069$ to the loss, which is on the order of the IV residuals.

#### (d) Why overfitting happens in jump calibration

Jump models can fit a smile in many different ways (trade-offs between $\\lambda$, tail parameters, and diffusion $\\sigma$). With finite and noisy quotes, the inverse problem is ill-posed; without regularization you can get unstable parameters that do not generalize across maturity/date.

#### (e) Initial guesses (rule-of-thumb starting points)

One reasonable starting region (not a law):
- $\\sigma$ near ATM IV level,
- $p \\lt 0.5$ if the slice has strong put skew,
- $\\eta_1$ moderately large (lighter right tail), $\\eta_2$ smaller (heavier left tail),
- $\\lambda$ set so that $\\lambda T$ is not “huge” for the maturities you fit (then tune by optimization).

---

<a id="exercise-20.9"></a>
### Exercise 20.9: Out-of-Sample Validation

#### (a) Why out-of-sample error is usually higher

Even if you are not “overfitting badly”:
- quotes contain noise and microstructure effects,
- the model is a simplification (you fit a slice, not the full dynamics),
- and the objective is optimized for the training set by construction.

#### (b) If it’s dramatically worse, what does that indicate?

Common diagnoses:
- overfitting (parameters unstable; regularization too weak),
- model misspecification (cannot jointly fit term structure and wings),
- data issues (stale quotes, wrong forward/dividend inputs, bad filters).

#### (c) A simple cross-validation scheme

Example scheme:
- **Train**: fit 1-month options on a strike grid.
- **Validate**: test on 3-month options and/or held-out strikes.
- **Success criteria**: stable parameters across neighboring maturities + bounded error across held-out instruments.

Time-split CV (fit on dates A–B, validate on dates C–D) is also valuable if you care about stability.

#### (d) Recalibration frequency: daily/weekly/monthly?

There is no universal answer. The trade-off is:
- **frequent recalibration**: responsiveness, but can chase noise;
- **infrequent recalibration**: stability, but can go stale.

A common compromise is frequent calibration with smoothing/priors/regularization and monitoring to decide when to “freeze” or re-fit.

#### (e) Detecting when the model needs recalibration

Signals include:
- persistent degradation of fit (especially OTM wings),
- parameter instability (large day-to-day jumps),
- arbitrage checks failing (calendar/butterfly violations in implied surface),
- hedging P&L deterioration that aligns with model errors (post-mortem on residuals).

---

<a id="exercise-20.10"></a>
### Exercise 20.10: Jump Delta vs Black-Scholes Delta

**Setup**: $S_0=K=100$, $T=1/12$, $r=0.05$, $\\sigma=0.20$ for BS delta.

#### (a) Black–Scholes delta

For a call, $\\Delta_{BS}=N(d_1)$ with

$$
d_1 = \\frac{\\log(S_0/K)+(r+\\tfrac12\\sigma^2)T}{\\sigma\\sqrt{T}}.
$$

At-the-money, $\\log(S_0/K)=0$, so numerically:

$$
\\Delta_{BS} \\approx 0.5402.
$$

#### (b) Why the jump correction is non-zero even for small Δt

Because the probability of at least one jump over a short window is about $\\lambda\\Delta t$ (first order in $\\Delta t$). Even though jumps are rare, the delta difference across a jump can be $O(1)$, so $\\lambda\\Delta t \\mathbb{E}[\\Delta(Se^Y)-\\Delta(S)]$ does not vanish *faster* than $\\Delta t$.

For $T = 1$ day (so $\\Delta t \\approx 1/252$), $\\lambda \\Delta t \\approx 3.5/252 \\approx 0.014$ — the per-step jump-correction term is at most about 1.4% of $|\\Delta(Se^Y) - \\Delta(S)|$, which is why short-horizon BS hedging works approximately even under modest jump risk.

#### (c) Sign of the correction for an ATM call

A call’s delta increases with spot. If the jump distribution puts more mass on down moves (as in the toy Kou set with $p \\lt 0.5$ and heavier left tail), then typically $\\Delta(Se^Y) \\lt \\Delta(S)$ on jump events, so the correction tends to be **negative** (reducing delta relative to the diffusion-only intuition).

#### (d) Discontinuity at jump times

With jumps, $S_t$ can move from $S_{t^-}$ to $S_t=S_{t^-}e^Y$ instantly, so any Greek that depends on $S$ (like $\\partial V/\\partial S$) also changes instantly. In Black–Scholes the path is continuous, so delta evolves continuously.

ASCII sketch of delta paths (BS vs jump-diffusion) over time:

```
Delta
 0.8 |
     |   BS path (continuous):
 0.7 |      ___---___
     |    _/         \_
 0.6 |  _/             \__
     | /                  \____
 0.5 |
     |
     |   Jump path (discontinuous at tau):
 0.7 |       ___       :
     |     _/   \      :
 0.6 |   _/      \_    :
     |  /          \   v jump
 0.5 |                 *--___
     |                       \____
 0.4 |
     +--------|--------|-----:----------> t
              0       tau-   tau+
```

The BS delta is a smooth function of $(t, S_t)$. The jump-diffusion delta has the same smooth evolution between jumps, but at the jump time $\\tau$ the underlying moves discontinuously from $S_{\\tau^-}$ to $S_\\tau = S_{\\tau^-} e^Y$, so delta jumps to $\\Delta(S_\\tau, \\tau)$ — typically a step down for a left-skewed jump distribution.

#### (e) As T → 0, does jump delta converge to BS delta?

Under a constant-intensity model, $\\mathbb{P}(\\text{a jump before }T) \\sim \\lambda T \\to 0$, so jump corrections typically vanish and you recover the diffusion limit. Around known events (where you might model a temporary spike in intensity), the convergence can be slower.

---

<a id="exercise-20.11"></a>
### Exercise 20.11: Mean-Variance Optimal Hedging

**Given**: $\\mathrm{Var}(V)=10{,}000$, $\\mathrm{Var}(S)=400$, $\\mathrm{Cov}(V,S)=1{,}800$.

#### (a) Optimal hedge ratio

$$
\\xi^* = \\frac{\\mathrm{Cov}(V,S)}{\\mathrm{Var}(S)} = \\frac{1800}{400} = 4.5.
$$

#### (b) Shares to short

Short $4.5$ shares (in the toy “share units” implied by the covariance inputs).

#### (c) Residual variance

$$
\\mathrm{Var}(V-\\xi S)=\\mathrm{Var}(V) - 2\\xi \\mathrm{Cov}(V,S) + \\xi^2 \\mathrm{Var}(S).
$$

With $\\xi=4.5$:

$$
10{,}000 - 2\\cdot 4.5\\cdot 1{,}800 + 4.5^2\\cdot 400
= 10{,}000 - 16{,}200 + 8{,}100
= 1{,}900.
$$

ASCII sketch of Var($V - \\xi S$) as a function of $\\xi$ (parabola, minimum at $\\xi^* = 4.5$):

```
Var(V - xi S)
 10000 | *                                       *
       |  \                                     /
  7500 |   \                                   /
       |    \_                               _/
  5000 |      \_                           _/
       |        \__                     __/
  2500 |           \__               __/
       |              \___ 1900   __/
       |                  *_______*
     0 +-----+-----+-----+-----+-----+----> xi
           0     2    4.5     7
```

Quadratic in $\\xi$ with vertex at $\\xi^* = 4.5$; intercept at $\\xi = 0$ is $\\mathrm{Var}(V) = 10{,}000$; minimum residual is $1{,}900$.

#### (d) Percent of risk eliminated

$$
1 - \\frac{1900}{10{,}000} = 81\\%.
$$

#### (e) Why you can’t get zero variance under jumps

In a jump/incomplete market, the option payoff contains risk components that cannot be replicated using only the underlying (and cash). Mean-variance hedging finds the best linear hedge, but residual jump risk remains.

---

<a id="exercise-20.12"></a>
### Exercise 20.12: Single-Stock Event Hedging Strategy

We follow the toy setup in Section 20.2.2 (and make one explicit placeholder assumption for the index level).

#### (a) Systematic hedge size

$$
\\text{Index contracts} = \\rho \\times 100 = 0.7\\times 100 = 70.
$$

Assume we short 70 **index straddles** to hedge systematic volatility exposure (sign is the hedge choice).

This 70 assumes *per-contract vega equivalence* between the stock straddle and the index straddle. On a real desk you use a vega-equivalent hedge ratio $\\beta \\approx \\rho \\cdot \\sigma_\\text{stock} / \\sigma_\\text{index}$, which can be substantially larger than $\\rho$ alone (the chapter quotes $\\beta \\approx 1.6$ in §20.5).

#### (b) Scenario: stock +8%, index +1%

Assume:
- stock starts at USD 150 and gaps to USD 162 (so $|\\Delta S|=12$),
- index starts at USD 420 (placeholder) and moves to USD 424.2 (so $|\\Delta I|=4.2$),
- contract multiplier is 100 shares per contract,
- ignore option premia (payoff-style attribution).

Stock straddle payoff:

$$
100 \\text{ straddles}\\times 12\\times 100 = 120{,}000.
$$

Index hedge payoff (short 70 straddles):

$$
-70 \\times 4.2\\times 100 = -29{,}400.
$$

Net (toy) payoff: USD 120,000 − USD 29,400 = **+USD 90,600**.

#### (c) Scenario: stock −10%, index −2%

Stock goes to USD 135 so $|\\Delta S|=15$:

$$
100\\times 15\\times 100 = 150{,}000.
$$

Index goes to USD 411.6 so $|\\Delta I|=8.4$:

$$
-70\\times 8.4\\times 100 = -58{,}800.
$$

Net (toy) payoff: USD 150,000 − USD 58,800 = **+USD 91,200**.

Note: these are *gross intrinsic-value* payoffs at expiry. The chapter shows in Step 5 that the long stock straddle costs roughly USD 29k in premium, so realized P&L is closer to +USD 60–80k. We have intentionally separated payoff from premium here to keep the arithmetic transparent.

#### (d) Flatten-before vs hold-through tradeoff

- Flatten before: avoid the jump/gap (tail) but give up the main P&L driver.
- Hold through: take jump risk, but accept that delta/gamma hedges do not protect against the discontinuity.

#### (e) Residual (unhedged) risks

Examples:
- idiosyncratic gap distribution misspecification (your scenarios are wrong),
- basis risk (stock vs index hedge mismatch),
- vol/crush and liquidity effects around the event,
- execution/slippage when you try to rebalance after a gap.

---

**Next**: [Chapter 20 Solutions Part B →](ch20_solutions_b.md)  
**Back**: [Chapter 20 →](../chapters/ch20_jump_diffusion_equity_derivatives.md)
