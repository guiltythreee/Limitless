# Chapter 20 Solutions Part B: Jump-Diffusion for Equity Derivatives

**Navigation**:
- **Back to Chapter**: [Chapter 20: Jump-Diffusion for Equity Derivatives →](../chapters/ch20_jump_diffusion_equity_derivatives.md)
- **Previous Part**: [Chapter 20 Solutions Part A →](ch20_solutions_a.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 20.13: Incomplete Markets and Hedging Error](#exercise-20.13)
- [Exercise 20.14: Variance Gamma Model](#exercise-20.14)
- [Exercise 20.15: Normal Inverse Gaussian (NIG) Model](#exercise-20.15)
- [Exercise 20.16: Model Selection Decision Framework](#exercise-20.16)
- [Exercise 20.17: PIDE Discretization and Stability](#exercise-20.17)
- [Exercise 20.18: Monte Carlo Simulation with Variance Reduction](#exercise-20.18)
- [Exercise 20.19: Fourier Method Comparison (FFT vs COS)](#exercise-20.19)
- [Exercise 20.20: Integrative Concept Playbook](#exercise-20.20)

---

## Conventions used here

- Unless explicitly stated, numerical inputs are **toy/illustrative** (used to practice mechanics).
- When characteristic functions depend on maturity, the characteristic **exponent** scales linearly in time for Lévy models (so a $T$ factor appears).

---

<a id="exercise-20.13"></a>
### Exercise 20.13: Incomplete Markets and Hedging Error

#### (a) Why Black–Scholes admits “perfect” hedging (in the model)

In Black–Scholes:
- $S_t$ is continuous and driven by a single Brownian motion.
- With the stock and a bank account you can dynamically replicate a broad class of contingent claims.
- Continuous rebalancing produces a self-financing hedge whose terminal value matches the payoff (under the model assumptions).

#### (b) Why delta hedging fails with jumps

With jumps:
- $S_t$ can change discontinuously: $S_t = S_{t^-}e^Y$ at a jump.
- Delta is a function of spot; it also changes discontinuously at the jump.
- Even with frictionless trading, you cannot adjust the hedge *before* the jump (the jump time is unpredictable in a Poisson model).

So the market becomes **incomplete**: you cannot replicate every payoff using only stock + cash. Geometrically the market is incomplete because there are two independent shocks (the Brownian $dW_t$ and the Poisson jump $dN_t$) but only one tradable risky asset $S$ — you can hedge linear-in-$S$ exposure but not the orthogonal jump-direction risk.

#### (c) Utility indifference pricing in plain language

You choose a price $p$ such that you are indifferent between:
- not trading the claim at all, versus
- trading the claim at price $p$ and then optimally managing the remaining risk in your portfolio.

Formally:

$$
\\sup_{\\pi} \\mathbb{E}[U(W_T^{\\pi}+p - V)] = \\sup_{\\pi} \\mathbb{E}[U(W_T^{\\pi})].
$$

The left side is “best achievable utility if I sell the claim for $p$”, the right side is “best achievable utility if I don’t”.

#### (d) Who pays more / charges more?

With exponential utility $U(x)=-e^{-\\gamma x}$, higher $\\gamma$ means more risk aversion. The equation in (c) is the **seller's** indifference price (left side: cash received $+p$ minus payoff owed $-V$), so the seller is the primary case:

- **For a seller** (the case in (c)): higher risk aversion → demand a **higher** price to bear the same unhedgeable jump risk. The trader with $\\gamma_2=0.15$ would quote a higher offer than the trader with $\\gamma_1=0.05$.
- **For a buyer** (symmetric case, flip the sign of $p$ and $V$ in (c)): higher risk aversion → willing to pay **more** to offload the risk. Same direction: $\\gamma_2=0.15$ pays more than $\\gamma_1=0.05$.

In both roles, more risk aversion widens the indifference spread; the side with greater $\\gamma$ moves the quote in their disfavor (sells higher, buys higher).

#### (e) Three practical implications of incompleteness

Examples:
- **Pricing is not unique** (you need a preference, a risk premium, or additional instruments).
- **Hedging becomes risk minimization** (mean-variance, local risk minimization, static hedges), not “perfect replication”.
- **Model risk matters more**: parameter instability and tail misspecification can dominate P&L in stress.

---

<a id="exercise-20.14"></a>
### Exercise 20.14: Variance Gamma Model

**Given (toy)**: $\\theta=-0.12$, $\\sigma=0.18$, $\\nu=0.25$; compare to Kou $(\\lambda,p,\\eta_1,\\eta_2,\\sigma)$ as in the chapter.

#### (a) VG characteristic function

$$
\\phi_{VG}(u) = \\big(1 - i u\\theta\\nu + \\tfrac12\\sigma^2\\nu u^2\\big)^{-t/\\nu}.
$$

#### (b) Evaluate the VG CF at u = 1 (t = 3 months)

With $t=0.25$ and $u=1$:

$$
\\phi_{VG}(1) \\approx 0.99508 - 0.02973 i,\\qquad |\\phi_{VG}(1)|\\approx 0.99552.
$$

For the toy Kou parameters in the chapter (with $t=0.25$):

$$
\\phi_{Kou}(1) \\approx 0.96926 - 0.01103 i,\\qquad |\\phi_{Kou}(1)|\\approx 0.96932.
$$

Interpretation: these are just two different CF shapes; comparing magnitudes is a crude proxy for “how heavy-tailed the increment distribution is at this frequency”.

#### (c) Finite vs infinite activity

- **Kou**: finite activity (a finite number of jumps in any finite interval).
- **VG**: infinite activity (infinitely many small jumps in any finite interval).

This is about jump *counting*, not about “always better fit”.

#### (d) Why infinite activity does not guarantee better fit

Fit quality depends on:
- which surface features the model can represent (skew, wings, term structure),
- number of parameters (flexibility),
- and whether calibration is stable out-of-sample.

Infinite activity gives a different small-time behavior, but you can still underfit wings or overfit noisy slices.

#### (e) When prefer VG vs Kou (high level)

Examples:
- Prefer **VG** when you want a parsimonious pure-jump Lévy model and are pricing mainly via CF methods.
- Prefer **Kou** when you want direct, interpretable knobs for asymmetric jump tails (and a finite-activity picture).

---

<a id="exercise-20.15"></a>
### Exercise 20.15: Normal Inverse Gaussian (NIG) Model

**Given (toy)**: $\\alpha=15.2$, $\\beta=-2.1$, $\\delta=0.8$, $\\mu=0.1$.

#### (a) Parameter constraints

- $\\alpha \\gt 0$ ✓
- $|\\beta| \\lt \\alpha$ ✓ because $2.1 \\lt 15.2$
- $\\delta \\gt 0$ ✓

#### (b) Evaluate the NIG CF at u = 1 (T = 6 months)

For horizon $T$, one common CF form is:

$$
\\phi_{NIG}(u;T)=\\exp\\Big(iu\\mu T + \\delta T\\big(\\sqrt{\\alpha^2-\\beta^2}-\\sqrt{\\alpha^2-(\\beta+i u)^2}\\big)\\Big).
$$

At $u=1$, $T=0.5$:

$$
\\phi_{NIG}(1) \\approx 0.98655 - 0.00560 i,\\qquad |\\phi_{NIG}(1)|\\approx 0.98656.
$$

(This is the CF of the NIG *increment* $X_t$. For pricing on $S_T = S_0 e^{(r-\\omega)T + X_T}$, add the martingale-correction drift $\\omega = -\\psi_{\\rm NIG}(-i)$ to the exponent so $\\mathbb{E}^{\\mathbb Q}[S_T] = S_0 e^{rT}$.)

#### (c) Why NIG is harder to implement than Kou/VG

Even if you price via characteristic functions, you often still need:
- special functions in densities/Greeks (modified Bessel functions appear in the Lévy density),
- careful handling of complex square roots and branches in the CF,
- and more delicate calibration because an extra parameter increases flexibility.

#### (d) Tail behavior: when does it matter?

When pricing/hedging is sensitive to the wings:
- deep OTM options,
- barrier/knock-out sensitivities,
- tail-risk measures (VaR/ES) in models that map option tails to risk scenarios.

#### (e) Production choice (one reasonable answer)

- **Kou**: simplest, most interpretable, good baseline for skew.
- **VG**: parsimonious pure-jump model when you’re comfortable with infinite activity.
- **NIG**: extra flexibility when the smile pattern demands it and you can manage calibration/model risk.

---

<a id="exercise-20.16"></a>
### Exercise 20.16: Model Selection Decision Framework

The point of this exercise is to make your decision criteria explicit (and check that you’re not “choosing by vibe”).

#### (a) Example decision matrix (toy scoring)

Convert qualitative labels to scores (example mapping): High=3, Medium=2, Low=1.

| Criterion | Weight | Kou | VG | NIG |
|---|---:|---:|---:|---:|
| Fit quality (in-/out-of-sample) | 0.30 | 3 | 2 | 3 |
| Speed / operational simplicity | 0.40 | 3 | 2 | 1 |
| Parameter parsimony | 0.20 | 1 | 3 | 2 |
| Interpretability | 0.10 | 3 | 1 | 2 |

Weighted scores:
- Kou: $0.3\\cdot 3 + 0.4\\cdot 3 + 0.2\\cdot 1 + 0.1\\cdot 3 = 2.6$
- VG: $0.3\\cdot 2 + 0.4\\cdot 2 + 0.2\\cdot 3 + 0.1\\cdot 1 = 2.1$
- NIG: $0.3\\cdot 3 + 0.4\\cdot 1 + 0.2\\cdot 2 + 0.1\\cdot 2 = 1.9$

Different weights will change the ranking; that’s the point.

#### (b) Recommendation per desk (example)

- Desk A (speed): Kou (or a displaced/shifted-lognormal Black–Scholes proxy if the smile is shallow) as baseline.
- Desk B (stability/governance): Kou with strong regularization + tight monitoring.
- Desk C (exotics/fit): NIG/VG if you truly need the extra shape and can support it.

#### (c) Tie-break by parameter stability

Suppose model X and model Y both reach RMSE $\\approx 0.15$ vol points on a single trading day, but X's calibrated parameters jump 30–50% from one day to the next while Y's drift only ≤5%. **Ship Y, not X.** Reasons:

- **PnL noise**: Day-over-day parameter swings translate directly into spurious mark-to-model PnL on any unhedged residual; Greeks from X are essentially recomputed from a different surface every day.
- **Risk-attribution noise**: Risk decomposed against an unstable model is itself unstable — desks can't reliably tag PnL to the right factor (jump intensity vs diffusion vs skew) when the parameters move that much.
- **Audit/governance friction**: Model risk teams require parameter ranges, sanity bounds, and explanations for re-calibrations. A model with 30–50% daily parameter swings will trigger constant escalation; one with ≤5% drift fits inside a normal model-control framework.
- **Hedge churn**: Big parameter moves imply big Greek moves, which translate into larger trading lots to maintain the hedge — i.e. higher transaction costs even on days when the underlying barely moved.

A common rule of thumb: if a model "wins" on day-1 fit but loses on out-of-sample stability, choose the **stable** model and accept slightly larger fit errors. Stability is what makes the model *usable*; raw fit only matters relative to a noise floor that you have to live with anyway.

#### (d) Validation framework (example)

- Train: 1-month and 2-month slices jointly (regularized).
- Validate: 3-month slice and held-out strikes.
- Check: parameter stability across maturities + error budget by wing/ATM + arbitrage checks.

---

<a id="exercise-20.17"></a>
### Exercise 20.17: PIDE Discretization and Stability

#### (a) Log-space grid spacing

Domain length is $2L=12$. With $j=0,\\dots,N_x$ and $N_x=1000$ intervals:

$$
\\Delta x = \\frac{12}{1000} = 0.012.
$$

#### (b) Why implicit diffusion but explicit jumps?

This is a common IMEX (implicit–explicit) idea:
- diffusion is local and can be stiff; implicit time stepping relaxes the parabolic CFL restriction,
- the jump integral is non-local; treating it implicitly makes the linear system dense and expensive.

So you treat diffusion implicitly (cheap sparse solve) and jumps explicitly (dense part on RHS), then monitor stability.

#### (c) Δt bound for the implicit-diffusion / explicit-jump scheme

With diffusion treated **implicitly**, the parabolic CFL term $\\Delta x^2/\\sigma^2$ does **not** bind. Stability is set by the explicit jump term plus discounting and (log-space) drift:

$$
\\Delta t \\le \\frac{1}{\\lambda + r + |r-\\lambda\\kappa-\\tfrac12\\sigma^2|/\\Delta x}.
$$

With $\\sigma=0.2$, $\\lambda=3.5$, $r=0.05$, $\\kappa=-1/12 \\approx -0.0833$, $\\Delta x = 0.012$:

- log-drift: $r-\\lambda\\kappa-\\tfrac12\\sigma^2 = 0.05 + 0.2917 - 0.02 = 0.3217$,
- $|r-\\lambda\\kappa-\\tfrac12\\sigma^2|/\\Delta x = 0.3217/0.012 \\approx 26.81$,
- so the bound is

$$
\\Delta t \\le \\frac{1}{3.5 + 0.05 + 26.81} \\approx \\frac{1}{30.36} \\approx 0.0329\\text{ years} \\approx 12\\text{ days}.
$$

In practice you would still pick a much smaller $\\Delta t$ for accuracy (refining until prices stabilize); the bound above is just stability, not accuracy.

**Optional comparison — what if diffusion were explicit?** Then a parabolic CFL term $\\Delta x^2/\\sigma^2$ would also need to bind:

$$
\\frac{\\Delta x^2}{\\sigma^2} = \\frac{0.012^2}{0.04} = 0.0036\\text{ years} \\approx 1.3\\text{ days},
$$

so making diffusion explicit forces $\\Delta t$ down by an order of magnitude — and the gap widens *quadratically* as you refine $\\Delta x$. This is exactly why we make diffusion implicit and only the jump term explicit.

**IMEX stencil sketch.** One time step $n \\to n+1$ splits into a local sparse solve plus a non-local convolution:

```
Time step n → n+1:
                    Implicit (diffusion, tridiagonal)
   V^{n+1}_i  ←──── [ -a   1+b   -c ] · V^{n+1}    Sparse, fast solve
                       i-1   i    i+1               (3 neighbors only)

              + Δt · λ · (K * V^n)_i               Explicit (jump integral)
                          └─────┘                   Non-local convolution
                          FFT/conv with the
                          jump-size density
```

The visual point: the diffusion piece touches only 3 neighbors per node (cheap tridiagonal solve), while the jump piece is global in $V^n$ (convolution with the jump density, evaluated by FFT).

#### (d) How many grid points contribute significantly?

For the positive tail density (up-jumps) $\\propto e^{-\\eta_1 y}$, the density drops below $10^{-6}$ for

$$
y \\ge \\frac{\\log(p\\eta_1) - \\log(10^{-6})}{\\eta_1} \\approx 1.49.
$$

For the negative tail density (down-jumps) $\\propto e^{\\eta_2 y}$ for $y \\lt 0$, the density drops below $10^{-6}$ for

$$
y \\le -\\frac{\\log((1-p)\\eta_2) - \\log(10^{-6})}{\\eta_2} \\approx -3.01.
$$

So a “significant” $y$ range is about $[-3.0, 1.5]$. With $\\Delta x=0.012$, that’s roughly $4.5/0.012 \\approx 375$ grid offsets.

#### (e) Complexity and how to reduce it

Naively, evaluating the integral term for every $j$ is $O(N_x^2)$ per time step.

In log-space, the jump operator often becomes a convolution; then you can reduce cost via:
- convolution/FFT ideas ( $O(N_x\\log N_x)$ ),
- truncation of the jump kernel (banding / sparsity),
- or precomputing kernel weights and reusing them.

---

<a id="exercise-20.18"></a>
### Exercise 20.18: Monte Carlo Simulation with Variance Reduction

We use the Kou parameters from Exercise 20.1 (toy), with $S_0=K=100$, $T=1/12$.

#### (a) Pseudocode (one path)

One direct path simulator:
1. Draw $N \\sim \\text{Poisson}(\\lambda T)$.
2. Draw jump times $\\tau_1,\\dots,\\tau_N$ (sorted uniforms on $[0,T]$).
3. Draw jump sizes $Y_1,\\dots, Y_N$ (double-exponential mixture).
4. Simulate diffusion between jumps.
5. Apply each jump multiplicatively: $S \\leftarrow S e^{Y_i}$.
6. Return $S_T$.

**Note**: For European payoffs you can also simulate $S_T$ directly using the terminal log-return representation.

#### (b) 100,000-path estimate (one reproducible toy run)

Using a terminal simulation (seeded) with $M=100{,}000$:
- Estimated price: **$\\hat V \\approx 4.2518$**
- Standard error: **$SE \\approx 0.0208$**
- 95% CI: **$[4.2111, 4.2925]$**

Your numbers will vary slightly with seed/implementation; the structure of the report is what matters.

A short, runnable reference (terminal-simulation form, Kou under $\\mathbb Q$, ATM call):

```python
import numpy as np

# Kou parameters (toy)
S0, K, r, sigma = 100.0, 100.0, 0.05, 0.20
lam, p, eta1, eta2 = 3.5, 0.3, 10.0, 5.0
T, N = 1.0/12.0, 100_000

# Compensator kappa = E[e^Y - 1] (exact Kou form)
kappa = p*eta1/(eta1-1.0) + (1.0-p)*eta2/(eta2+1.0) - 1.0

def kou_terminal(rng, n):
    # Diffusion part: log-drift (r - lam*kappa - 0.5*sigma^2) T + sigma sqrt(T) Z
    Z = rng.standard_normal(n)
    logS = np.log(S0) + (r - lam*kappa - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z
    # Jump part: compound Poisson, double-exponential mixture
    Nj = rng.poisson(lam*T, size=n)
    for k in np.unique(Nj):
        if k == 0:
            continue
        idx = np.where(Nj == k)[0]
        U = rng.random((idx.size, k))      # which leg
        E1 = rng.exponential(1.0/eta1, (idx.size, k))   # up size
        E2 = rng.exponential(1.0/eta2, (idx.size, k))   # down size
        Y = np.where(U < p, E1, -E2)
        logS[idx] += Y.sum(axis=1)
    return np.exp(logS), Z

rng = np.random.default_rng(20251116)
ST, Z = kou_terminal(rng, N)
payoff = np.exp(-r*T) * np.maximum(ST - K, 0.0)
V_hat = payoff.mean(); SE = payoff.std(ddof=1)/np.sqrt(N)
# V_hat ≈ 4.2518, SE ≈ 0.0208

# Antithetic on Brownian only (reuse same jumps; flip Z)
rng2 = np.random.default_rng(20251116)
ST_a, Z_a = kou_terminal(rng2, N)      # path A (matches above)
# rebuild path B with -Z but identical jump draws by feeding back -Z analytically
logS_b = np.log(S0) + (r - lam*kappa - 0.5*sigma**2)*T + sigma*np.sqrt(T)*(-Z_a)
# add the same jump sum used in path A (recover from logS_a)
logS_a = np.log(ST_a)
diff_a = logS_a - (np.log(S0) + (r - lam*kappa - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z_a)
logS_b += diff_a
ST_b = np.exp(logS_b)
pay_avg = 0.5*(np.maximum(ST_a-K,0) + np.maximum(ST_b-K,0))*np.exp(-r*T)
V_anti = pay_avg.mean(); SE_anti = pay_avg.std(ddof=1)/np.sqrt(N)
# V_anti ≈ 4.2520, SE_anti ≈ 0.0164  (≈ 21% SE reduction, var ratio ≈ 1.61)
```

#### (c) Antithetic variates: Brownian-only vs Brownian + jump-sign flip

Two valid antithetic schemes (and one invalid one) on a Kou path:

**(i) Brownian-only antithetic.** For each path with Brownian shocks $(Z_1,\\dots,Z_K)$, run a paired path with $(-Z_1,\\dots,-Z_K)$ but the **same** jump times and jump sizes. This always preserves the marginal distribution of the path (since $Z$ is symmetric) and is unbiased. For an ATM call on a 1-month Kou path with the toy parameters, expect a variance ratio of about **1.4–1.6** (i.e. 30–40% **variance** reduction, which is ~15–20% SE reduction since SE scales as $\\sqrt{\\text{Var}}$); the diffusion-driven part of price variance roughly halves while the jump part is unchanged. So if SE was 0.0208 you would expect SE ≈ 0.016.

**(ii) Brownian + jump-sign flip.** For each path, also flip $Y_j \\mapsto -Y_j$ on the paired path. This is **biased** unless the jump distribution is symmetric — in Kou with $p \\ne 0.5$ and $\\eta_1 \\ne \\eta_2$ flipping the sign produces a *different* jump distribution (effectively swapping up and down legs and rescaling), so the paired path no longer samples from the right risk-neutral law. Variance reduction does occur but the estimator is biased; report it only as a diagnostic, not as a price.

**(iii) Antithetic on the inverse-CDF uniforms.** Suppose you sample each jump size by drawing $U \\sim \\text{Unif}(0,1)$ and inverting the CDF, $Y = F^{-1}(U)$. On the paired antithetic path use $1-U$ for $Y$. This preserves the marginal of $Y$ for any $F$, so it is an unbiased antithetic scheme that works even when $F$ is asymmetric. Variance reduction depends on monotonicity of the payoff in $U$; for vanilla calls it typically gives modest extra reduction on top of (i), bringing the total to a variance ratio around 1.6–1.8.

**Summary**: Brownian-only antithetic always works and is the safe default; uniform-level antithetic on the jump draws is also unbiased and stacks with the Brownian one. Naive jump-sign flipping in Kou is biased and should not be used as a pricing scheme.

#### (d) Control variate using Black–Scholes

Define a correlated control, e.g. the Black–Scholes discounted payoff using the same Brownian draw (no jumps), and use:

$$
\\hat V_{CV} = V_{jump} + \\beta (V_{BS}^{exact} - V_{BS}^{MC}).
$$

In the same toy run:
- $\\beta \\approx 1.0721$
- $SE$ improves from $\\approx 0.0208$ to $\\approx 0.0165$
- Variance reduction factor $\\approx 1.55$ (about 35% variance reduction).

Visualizing the three SE values from this exercise (100,000-path ATM call, toy Kou):

```
Standard Error (toy Kou, ATM call, 100k paths)
plain MC            ████████████████████████   0.0208   (part b)
+ Brownian antith.  ███████████████████        0.0164   (part c)
+ BS control var.   ███████████████████        0.0165   (part d)
                                            (each technique chips at variance)
```

In this toy parameter set the antithetic and control-variate techniques give comparable SE; in practice the gap widens with $\\lambda T$ (more jump-driven variance benefits less from BS control) and with a smarter, problem-specific control choice.

#### (e) Brownian bridge for barrier options (why and how)

Between jump times the process is continuous (diffusion), so barrier crossing can occur between grid points.

Brownian bridge ideas let you approximate (or sample) the conditional maximum/minimum between two times given endpoints, which improves accuracy for continuously monitored barriers. The cost is additional computations per time step/path; barriers are therefore more expensive than European vanillas in MC.

---

<a id="exercise-20.19"></a>
### Exercise 20.19: Fourier Method Comparison (FFT vs COS)

#### (a) FFT setup (high level)

- With $N=2^{12}$, you get $O(N\\log N)$ work and many strikes at once.
- Convergence checks: increase $N$, vary $\\Delta u$, vary $\\alpha$, and ensure prices/IVs stabilize on your strike band.

#### (b) COS setup (high level)

- COS is typically “one strike at a time” but very accurate for a fixed truncation interval.
- Convergence checks: vary truncation width $[a,b]$ and number of cosine terms $N$ until stable.
- **Fang–Oosterlee truncation rule of thumb**: $[a,b] = c_1 \\pm L\\sqrt{c_2 + \\sqrt{c_4}}$, where $c_1, c_2, c_4$ are the first, second, and fourth cumulants of the log-return and $L \\in [8, 10]$ is a safety multiplier. For smooth densities, COS attains **exponential** convergence in the number of cosine terms $N$, versus FFT's **algebraic** convergence in the number of frequency points.

#### (c) Qualitative comparison

| Method | Single Strike | 100 Strikes | Damping issue? |
|---|---|---|---|
| FFT | Good | Very good | Yes ($\\alpha$ choice) |
| COS | Very good | Less convenient | No (but truncation matters) |

#### (d) Critique: COS vs FFT inside a calibration loop

The chapter's "COS = single strike, FFT = many strikes" framing is a useful cartoon but oversimplified for **calibration**, where each optimizer step reprices every observed strike (often 50–200) under trial parameters. Assess on three operational criteria:

1. **Grid reuse.** FFT prices a whole strike grid in $O(N\\log N)$; the inverse FFT output is then interpolated to the market strikes. The grid layout (chosen by $N, \\Delta u$) is the same at every optimizer step, so caches like the FFT plan and the dampened-payoff transform are reusable across iterations. COS prices one strike per call, so 100 strikes = 100 evaluations of the cosine sum (each itself $O(N_{\\text{cos}})$ with $N_{\\text{cos}} \\sim 64\\text{–}256$). **Edge to FFT** when strikes are dense and stable across iterations.

2. **Damping selection.** FFT requires choosing $\\alpha$ within the moment region (e.g. $0 \\lt \\alpha \\lt \\eta_1-1$ for Kou calls). During calibration, the trial parameters move around: when calibration drives $\\eta_1 \\to 1^+$, the admissible moment region $0 \\lt \\alpha \\lt \\eta_1 - 1$ collapses toward the empty set — any fixed $\\alpha$ chosen at iteration 0 may violate the constraint at iteration $k$, producing diverging FFT integrands. COS avoids damping entirely; you only need a wide-enough truncation $[a,b]$, which is far less sensitive to parameter swings. **Edge to COS** when parameters drift near moment-condition boundaries (small $\\eta_1$, fat-tailed regimes).

3. **Greeks for gradient-based optimization.** Both methods admit closed-form derivatives w.r.t. parameters via the characteristic-function gradient. FFT can produce all-strike Greeks in one transform; COS recomputes per strike. **Edge to FFT** if your optimizer wants gradients across the whole observed strike set.

**When COS wins inside a loop**: very few strikes (≤ 5), fat-tailed regimes where $\\alpha$ is fragile, or when you want to price several maturities at the *same* strike (COS scales naturally with maturity since the cosine coefficients are reusable).

**When FFT wins inside a loop**: dense strike grids (≥ 30 strikes), a stable parameter region, when you also need Greeks at all strikes.

**Practical answer**: most production equity-derivatives calibration uses FFT — sometimes wrapped with adaptive $\\alpha$ control — because the strike count and Greek requirements dominate. COS is more common for calibration of credit/jump-pure models where strike counts are small and tails are fragile.

#### (e) What if alpha = 10? (violates the moment constraint)

The required exponential moment does not exist, so the damped transform is no longer square-integrable and the inversion integrals diverge (numerically: you see instability/no convergence as you refine the grid).

---

<a id="exercise-20.20"></a>
### Exercise 20.20: Integrative Concept Playbook — Managing Equity Jump Risk

This is intentionally a writing/structure exercise. A “good” answer is coherent, scoped, and explicit about assumptions.

#### (a) Concept map (sketch)

- Smiles/tails → “need non-Gaussian mechanism” → Kou parameters $(\\lambda,p,\\eta_1,\\eta_2,\\sigma)$.
- CF/FFT → fast pricing for many strikes → calibration loop inputs.
- Incompleteness/jump Greeks → hedging error is structural → choose risk minimization + event governance.
- Numerics → pick FFT/PIDE/MC by payoff and constraints.

#### (b) Model-choice memo (template bullets)

- Objective: price/hedge {vanillas | barriers | exotics} under latency constraint {tight | moderate}.
- Candidate models: Kou vs VG vs NIG.
- Decision: choose ___ because it balances {fit, interpretability, stability} under {data quality, operational constraints}.

#### (c) Event hedge blueprint (single-stock event)

- Goal: hedge systematic component, keep idiosyncratic.
- Instruments: long single-name straddle/strangle; short index/sector options sized by $\\rho$ or beta.
- Timing: enter pre-event; decide hold-through vs flatten-before; plan post-event unwind.
- Residual risks: basis, liquidity, scenario misspecification.

#### (d) Method selection checklist (example)

- European vanilla: FFT (CF available; many strikes).
- American put: PIDE (free boundary / early exercise).
- Down-and-out barrier: MC with Brownian bridge or specialized PIDE.
- Asian: MC (path-dependent).

#### (e) Calibration governance plan (example)

- Regularize: priors + penalties; avoid single-slice “parameter spikes”.
- Validate: held-out maturities/strikes; monitor stability across adjacent tenors.
- Alerts: fit degradation in wings; parameter jumps beyond tolerance; arbitrage violations; numerical parity failures.

#### (f) Stress scenarios (directional)

- $\\lambda\\uparrow$: heavier short-maturity wings; hedging harder (more gap risk).
- $p\\downarrow$: more downside skew; puts richer; call wing less affected.
- $\\eta_2\\downarrow$: fatter left tail (larger down jumps); steeper put wing; tail risk increases.
- $\\sigma\\uparrow$: lifts the whole surface (level), but skew shape may still be driven by jumps.

#### (g) Cross-method parity plan (template)

- Pick a test set of 10–20 vanillas across strikes/maturities.
- Price with FFT, PIDE, MC (European payoffs should agree).
- Acceptance: max relative price diff $\\lt 10^{-3}$ (i.e. one tenth of a basis point on a unit-spot option), and consistent IV diffs, after convergence tuning.
- If not: isolate source (grid truncation, damping, Monte Carlo SE, boundary conditions).

#### (h) Two communication paragraphs (short versions)

Non-quant stakeholder: short-dated options are expensive because a small time window concentrates uncertainty; discontinuous “gap” scenarios (or volatility spikes) dominate the tail, so insurance is priced richly.

Trader-facing: with jumps, the hedge cannot be adjusted *before* the jump. Delta/gamma hedges manage diffusion risk, but a jump creates instantaneous P&L that is structurally unhedgeable with continuous trading.

#### (i) Model risk note (3 risks + mitigations)

- Tail misspecification → stress test wings; compare multiple models; cap exposures.
- Parameter instability → regularize; enforce sanity checks; monitor drift and refit triggers.
- Numerical error → convergence tests; cross-method parity; unit tests on known cases.

---

**Back**: [Chapter 20 Solutions Part A →](ch20_solutions_a.md)  
**Next**: [Chapter 21 Solutions →](ch21_solutions_a.md)
