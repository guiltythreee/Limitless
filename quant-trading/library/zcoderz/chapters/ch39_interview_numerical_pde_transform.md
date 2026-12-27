# Chapter 39: Numerical Methods II — PDE/FDM & Transform Pricing

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 38](ch38_interview_numerical_mc.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 40 →](ch40_interview_calibration_production.md)

---

## Overview

This chapter covers the second half of the quant-developer numerics onsite: **finite-difference methods (FDM)** for PDE pricing, the **grid / stabilization tricks** that make those methods production-grade, and **transform pricing** (Carr–Madan FFT and the COS method) for models with closed-form characteristic functions.

The 13 entries below are organized as:

- **(a) FDM core** — explicit / implicit / Crank–Nicolson, CFL stability, boundary conditions.
- **(b) Grid & stabilization** — grid design, upwinding, Rannacher smoothing, barrier handling, convergence checks, Richardson extrapolation, ADI for 2D.
- **(c) Transform pricing** — Carr–Madan FFT, COS method.

Each entry carries a metadata block (Family / Phase / Difficulty / Deep dive). Phase labels follow the project convention; `P10` is read as **"Senior depth — study last"**.

---

## Table of Contents

- [a. FDM core](#section-39-a-fdm-core)
  - [39.1 Finite Difference Methods (Explicit, Implicit, Crank-Nicolson)](#interview-finite-difference)
  - [39.2 Crank-Nicolson as Gold Standard](#interview-crank-nicolson)
  - [39.3 CFL Condition and Stability](#interview-cfl)
  - [39.4 Boundary Conditions for FDM](#interview-boundary-conditions)
- [b. Grid & stabilization](#section-39-b-grid-stabilization)
  - [39.5 PDE Grid Design](#interview-fd-grid)
  - [39.6 Upwind Schemes (Convection Stabilization)](#interview-upwind)
  - [39.7 Rannacher Smoothing (Kinked Payoffs)](#interview-rannacher)
  - [39.8 Barriers: Boundary Handling and Discretization](#interview-barrier-numerics)
  - [39.9 Richardson Extrapolation](#interview-richardson)
  - [39.10 Convergence Tests (Refinement + Error Norms)](#interview-convergence-tests)
  - [39.11 ADI Schemes for 2D PDEs](#interview-adi)
- [c. Transform pricing](#section-39-c-transform-pricing)
  - [39.12 Carr–Madan FFT Pricing](#interview-fft)
  - [39.13 COS Method (Fourier-Cosine)](#interview-cos)

---

<a name="section-39-a-fdm-core"></a>
## a. FDM core

### 39.1 Finite Difference Methods (Explicit, Implicit, Crank-Nicolson) {#interview-finite-difference}

| Field | Value |
| --- | --- |
| Family | Numerics — FDM core |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1: Finite Difference](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages) |

**60-Second Answer**:

Finite difference methods (FDM) solve PDEs by laying down a grid in $(S, t)$, replacing partial derivatives with discrete differences, and marching backward in time from the terminal payoff. For the Black–Scholes PDE there are three classical time-stepping schemes — **explicit**, **implicit**, **Crank–Nicolson** — and they differ on two axes only: **stability** (how big can $\Delta t$ be?) and **accuracy** (how does the error scale?). Explicit is cheap per step but capped by the CFL condition $\Delta t \le (\Delta S)^2 / (\sigma^2 S^2)$. Implicit removes that cap at the price of a tridiagonal solve per step. Crank–Nicolson splits the difference: same per-step cost as implicit, $O(\Delta t^2)$ accuracy in time, no stability cap — the production default for vanilla European/American options.

---

#### The Core Question

Given the Black–Scholes PDE

$$V_t + \tfrac{1}{2}\sigma^2 S^2 V_{SS} + rS V_S - rV = 0, \qquad V(S, T) = \Phi(S),$$

how do we compute $V(S_0, 0)$ when there is no closed form (American, barrier, local-vol, jump-diffusion)? We **discretize**: replace continuous $(S, t)$ with a grid, replace derivatives with finite differences, and march **backward** from the known terminal payoff $\Phi$ to $t = 0$.

The three classical schemes differ only in *how* we connect timestep $n$ (current) to timestep $n+1$ (one step closer to the payoff in backward time). That single choice controls stability, accuracy, and compute cost.

---

#### The Setup — Grid and Spatial Stencil

**Grid.** Build a uniform mesh

$$S_i = i \cdot \Delta S, \quad i = 0, \ldots, N, \qquad t_n = n \cdot \Delta t, \quad n = 0, \ldots, M.$$

Let $V_i^n \approx V(S_i, t_n)$ be the unknown grid values.

**Spatial derivatives** (central differences are second-order accurate):

$$V_S\big|_i \approx \frac{V_{i+1} - V_{i-1}}{2 \Delta S}, \qquad V_{SS}\big|_i \approx \frac{V_{i+1} - 2 V_i + V_{i-1}}{(\Delta S)^2}.$$

Stuff these into the PDE and define the **spatial operator** $\mathcal{L}$:

$$\mathcal{L}[V]_i = \tfrac{1}{2}\sigma^2 S_i^2 \cdot \frac{V_{i+1} - 2V_i + V_{i-1}}{(\Delta S)^2} + r S_i \cdot \frac{V_{i+1} - V_{i-1}}{2 \Delta S} - r V_i.$$

So the PDE has become $V_t + \mathcal{L}[V] = 0$ on the grid. The three schemes differ only in how they discretize $V_t$.

---

#### Scheme 1 — Explicit Euler ("predict tomorrow from today")

**Definition.**

$$\frac{V_i^{n+1} - V_i^n}{\Delta t} = -\mathcal{L}[V^n]_i \quad \Longrightarrow \quad V_i^{n+1} = V_i^n - \Delta t \cdot \mathcal{L}[V^n]_i.$$

Every value at time $n+1$ is computed from already-known values at time $n$ — no system to solve, just an arithmetic update at each grid point.

**Intuition.** Today's option price plus a small correction equals tomorrow's. The correction is whatever the spatial operator says about today's curvature, slope, and level.

**Cost per step.** $O(N)$ — one arithmetic update per grid point.

**Stability constraint (CFL).** Stable only if

$$\Delta t \le \frac{(\Delta S)^2}{\sigma^2 S_{\max}^2}.$$

If you cross that line, high-frequency Fourier modes grow geometrically and the solution explodes. (Full Von Neumann derivation is in 39.3.)

**The catch.** $S_{\max}^2$ appears in the denominator. If the grid extends to $S_{\max} = 500$ (with $K = 100$) and $\sigma = 30\\%$, the CFL bound forces $\Delta t \sim 10^{-5}$ for a typical $\Delta S \sim 1$ — meaning **tens of thousands of time steps** for a one-year option. Explicit Euler is essentially never used in production for Black–Scholes; it's pedagogically clean but operationally hopeless.

---

#### Scheme 2 — Implicit Euler ("solve for tomorrow's prices simultaneously")

**Definition.**

$$\frac{V_i^{n+1} - V_i^n}{\Delta t} = -\mathcal{L}[V^{n+1}]_i \quad \Longrightarrow \quad (I + \Delta t \cdot \mathcal{L}) V^{n+1} = V^n.$$

The right-hand side $\mathcal{L}[V^{n+1}]$ uses the *unknown* future values, so we cannot read off $V^{n+1}$ directly — we must solve a linear system.

**Intuition.** Use the future to predict the future. Sounds circular, but the equation $(I + \Delta t \mathcal{L}) V^{n+1} = V^n$ is a well-posed linear algebra problem that pins down all the future values jointly.

**Cost per step.** Still $O(N)$ — the matrix $A = I + \Delta t \mathcal{L}$ is **tridiagonal** (each grid row only touches its two neighbors via the central differences), so the **Thomas algorithm** solves it in $\sim 3N$ operations.

**Stability.** **Unconditionally stable.** Pick any $\Delta t$ you like — no Fourier mode grows. (The amplification factor satisfies $|g(k)| = 1/\big(1 + 4 \lambda \Delta t \sin^2(k \Delta S/2)/(\Delta S)^2\big) \le 1$ for every $k$ and every $\Delta t$ — see 39.3 for the derivation.)

**The trade-off.** First-order accuracy in time: error $O(\Delta t)$. To halve your time error, you must halve $\Delta t$, doubling the number of steps. Crank–Nicolson fixes this for free.

---

#### Scheme 3 — Crank–Nicolson ("average the two")

**Definition.** Average the explicit and implicit right-hand sides:

$$\frac{V_i^{n+1} - V_i^n}{\Delta t} = -\tfrac{1}{2}\big(\mathcal{L}[V^n]_i + \mathcal{L}[V^{n+1}]_i\big),$$

equivalently

$$\big(I + \tfrac{1}{2}\Delta t \cdot \mathcal{L}\big) V^{n+1} = \big(I - \tfrac{1}{2}\Delta t \cdot \mathcal{L}\big) V^n.$$

**Intuition.** Trapezoidal rule in time: instead of evaluating $\mathcal{L}$ at one endpoint of the interval $[t_n, t_{n+1}]$, average it over both. Same idea as why the trapezoidal rule beats left/right Riemann sums in classical numerical integration.

**Cost per step.** Same as implicit — one tridiagonal solve, $O(N)$.

**Stability.** Unconditionally stable (amplification $|g| \le 1$ for all $\Delta t$).

**Accuracy.** $O(\Delta t^2)$ in time vs. $O(\Delta t)$ for both Euler schemes. Halving $\Delta t$ cuts error by a factor of **4**, not 2. Combined with $O(\Delta S^2)$ central differences in space, you get genuinely second-order convergence.

**The catch.** CN can ring (spurious oscillations) right after a kinked terminal payoff like a vanilla call's $\max(S - K, 0)$. Fix: take 2 fully-implicit Euler steps first to damp the kink, then switch to CN. This is **Rannacher smoothing** (covered in 39.7).

---

#### θ-Method Unification (one-line family)

All three schemes are special cases of

$$\big(I + \theta \Delta t \cdot \mathcal{L}\big) V^{n+1} = \big(I - (1-\theta) \Delta t \cdot \mathcal{L}\big) V^n.$$

| $\theta$ | Scheme | Order in time | Stable? |
| --- | --- | --- | --- |
| $0$ | Explicit Euler | $O(\Delta t)$ | Conditionally (CFL) |
| $1$ | Implicit Euler | $O(\Delta t)$ | Unconditionally |
| $\tfrac{1}{2}$ | Crank–Nicolson | $O(\Delta t^2)$ | Unconditionally |

The $\theta = \tfrac{1}{2}$ choice is the **only** value where the leading-order time-truncation error cancels — which is *why* CN gets second-order accuracy "for free."

---

#### Sketch — Why CN Picks Up an Extra Order

Taylor-expand the explicit and implicit right-hand sides around the midpoint `t_{n+1/2}` of the step. The explicit side picks up a `+½·Δt·L[V_t]` correction (evaluated at the *left* endpoint); the implicit side picks up `−½·Δt·L[V_t]` (evaluated at the *right* endpoint). The two `O(Δt)` corrections have **opposite signs**. Crank–Nicolson averages them and the leading error cancels exactly — what remains is `O(Δt²)`. That cancellation is the entire reason CN is second-order, the same reason the trapezoidal rule beats left/right Riemann sums in calc 1. Formally, the local truncation error of CN is `(Δt)²/12 · V_{ttt}(midpoint) + O(Δt⁴)`, confirming the order-2 rate.

---

#### Side-by-Side Comparison

| Aspect | Explicit | Implicit | Crank–Nicolson |
| --- | --- | --- | --- |
| Time accuracy | $O(\Delta t)$ | $O(\Delta t)$ | $O(\Delta t^2)$ |
| Stability | $\Delta t \le (\Delta S)^2 / \sigma^2 S_{\max}^2$ | Any $\Delta t$ | Any $\Delta t$ |
| Cost per step | $O(N)$ (no solve) | $O(N)$ (tridiag solve) | $O(N)$ (tridiag solve) |
| Steps for 1y option | $\sim 10^4$ | $\sim 10^2$ | $\sim 10^2$ |
| Oscillations near kinks | None (if stable) | None | Yes — needs Rannacher |
| Production use | Almost never | Sometimes | Default for vanilla/American |

The "steps for 1y option" row is the punchline: explicit's tiny time step makes it ~100× slower than implicit/CN for the same accuracy on a typical equity grid. Per step is fast, *total* is hopeless.

---

#### Worked Sanity Check (numbers you can verify)

European put: $S_0 = 100$, $K = 100$, $r = 5\\%$, $\sigma = 30\\%$, $T = 1$ year.
Black–Scholes closed form: $V_0 \approx 9.35$.

- **Explicit**, $\Delta S = 1$, $\Delta t = 5 \times 10^{-5}$ (CFL-safe): $\sim 20{,}000$ steps, gets $9.35$. Slow.
- **Explicit**, $\Delta t = 10^{-3}$ (violates CFL): solution oscillates and blows up — output is nonsense (negative prices, $|V| \to \infty$).
- **Implicit**, $\Delta S = 1$, $\Delta t = 0.01$: 100 steps, gets $\sim 9.36$. Fast and stable; small $O(\Delta t)$ bias.
- **Crank–Nicolson**, same grid: 100 steps, gets $9.35$ to 4 decimals. Same speed as implicit, better accuracy.

---

#### Why the PDE Approach At All? (vs. Monte Carlo)

| Question | PDE/FDM | Monte Carlo |
| --- | --- | --- |
| Single price $V(S_0, 0)$ | $O(N \cdot M)$ but get whole surface | $O(\text{paths})$ for one point |
| Whole price surface $V(S, t)$ | Free byproduct | Need to repeat per $(S, t)$ |
| Greeks (Δ, Γ, Θ) | Read off grid by finite differences | Need pathwise/LR/bumping |
| High dimension ($d \ge 4$) | Curse of dimensionality (grid grows like $N^d$) | Scales as $1/\sqrt{\text{paths}}$ |
| Path-dependent (Asian, lookback) | Need extra state dim | Natural fit |
| American/early exercise | Free boundary; natural via PSOR | Hard (Longstaff–Schwartz workaround) |

**Rule of thumb:** Use FDM when dimension $d \le 3$ and especially when you need Greeks, American features, or a calibrated price surface in one shot. Use Monte Carlo when $d \ge 4$ or the payoff is genuinely path-dependent.

---

#### Production Tips (what trips real desks up)

- **Work in log-price** $x = \ln(S/K)$. The PDE becomes constant-coefficient, central differences become uniformly accurate, and the CFL bound simplifies to $\Delta t \le (\Delta x)^2 / \sigma^2$.
- **Refine near the strike** (or barrier). The kink at $S = K$ is where the second derivative is largest — that's where the discretization error concentrates. Non-uniform grids that cluster points around $K$ give 5–10× better accuracy at the same total $N$.
- **Boundaries far enough away.** $S_{\max} \approx 3K$–$5K$ for typical equity vols; check by moving $S_{\max}$ farther and confirming the price doesn't change.
- **Always validate convergence.** Halve $\Delta t$ and $\Delta S$ together — for CN you should see error drop by ~4. If it drops by 2 or stays flat, something is wrong (boundary too close, kink polluting, etc.).
- **For American options:** CN with **PSOR** (Projected SOR) or a **penalty method** to enforce $V \ge \Phi$. Don't try this with explicit Euler.

---

#### Follow-Up Questions

- **Q**: What is the CFL condition and why does it matter?
  **A**: Courant–Friedrichs–Lewy: stability constraint for explicit schemes. Requires $\Delta t \le (\Delta S)^2 / (\sigma^2 S_{\max}^2)$ (or $\Delta t \le (\Delta x)^2 / \sigma^2$ in log-space). Intuition: the discrete grid imposes a finite "speed of information"; if the time step exceeds it, high-frequency Fourier modes grow exponentially. Implicit and CN have no CFL restriction.
- **Q**: How do you handle boundary conditions?
  **A**: At $S = 0$: a call has $V = 0$, a put has $V = K e^{-r(T-t)}$ (Dirichlet). At $S = S_{\max}$: a call satisfies $\partial V / \partial S \to 1$ (Neumann, deep-ITM delta), a put has $V \to 0$. American options add a free boundary: at every node, $V_i^n \leftarrow \max(V_i^n, \Phi(S_i))$. (See 39.4 for the full menu.)
- **Q**: Which scheme for American options?
  **A**: Implicit or CN, paired with PSOR or a penalty method. Explicit Euler is doubly bad here: the CFL constraint kills you, and the early-exercise comparison interacts badly with the explicit update. CN + Rannacher + PSOR is the production gold standard.
- **Q**: How do you choose grid sizes in practice?
  **A**: **Space:** $\Delta S \approx 0.01 S$ near the strike (~100 points per natural scale), coarser in the tails using a non-uniform grid. **Time:** $\Delta t \approx T / 200$ to $T / 1000$ for daily-priced books. Refine until prices change by less than your tolerance (typically 1 cent on equity options).
- **Q**: Why is CN second-order in time when implicit and explicit are only first-order?
  **A**: Taylor-expand both the explicit and implicit truncation errors around $t_{n+1/2}$. Their leading $O(\Delta t)$ terms have opposite signs. The trapezoidal average (CN) cancels them, leaving $O(\Delta t^2)$. This is the same reason the trapezoidal rule beats left/right Riemann sums in elementary integration.

---

#### Memory Hook

> **Explicit** = cheap step but tiny step (CFL); **Implicit** = any step, $O(\Delta t)$; **Crank–Nicolson** = any step, $O(\Delta t^2)$, but watch the kink.
>
> **One family** — all three are the $\theta$-method with $\theta \in \\{0, 1, \tfrac{1}{2}\\}$, and only $\theta = \tfrac{1}{2}$ kills the leading time-truncation term.
>
> **Production default** — log-price grid + Crank–Nicolson + Rannacher + non-uniform mesh near the strike + tridiagonal Thomas solver.

---

**Board Sketch**:
```
Grid:        S_i = i·ΔS,   t_n = n·Δt,   V_i^n ≈ V(S_i, t_n)

Spatial op:  L[V]_i = ½σ²S_i² (V_{i+1}-2V_i+V_{i-1})/ΔS²
                    + rS_i (V_{i+1}-V_{i-1})/(2ΔS)
                    - rV_i

Explicit:    V^{n+1} = V^n  - Δt·L[V^n]                  no solve, CFL
Implicit:    (I + Δt·L) V^{n+1} = V^n                    tridiag solve, stable
Crank–Nic:   (I + ½Δt·L) V^{n+1} = (I − ½Δt·L) V^n       tridiag solve, stable, O(Δt²)

θ-method:    (I + θΔtL) V^{n+1} = (I − (1−θ)Δt·L) V^n
             θ = 0   explicit
             θ = 1   implicit
             θ = ½   Crank–Nicolson  ← only choice with O(Δt²)

CFL bound (explicit):  Δt ≤ (ΔS)² / (σ² S_max²)
                       (or  Δt ≤ Δx²/σ²  in log-price)
```

**Difficulty**: Mid (numerical PDE, ~60% of developer interviews)

**Deep dive**: [Ch 17, §17.1: Finite Difference](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)

**Related**: [Black-Scholes PDE](ch36_interview_black_scholes_greeks.md#interview-bs-pde), [American options](ch41_interview_american_exotics.md#interview-american), [Stability](#interview-stability), [Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

### 39.2 Crank-Nicolson as Gold Standard {#interview-crank-nicolson}

| Field | Value |
| --- | --- |
| Family | Numerics — FDM core |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1.2: Crank-Nicolson](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

**60-Second Answer**:

A finite-difference scheme is graded on three things: **stability** (does it stay bounded?), **accuracy** (how fast does the error shrink as you refine?), and **cost** (operations per step). Crank–Nicolson is the only classical scheme that is **unconditionally stable** *and* **second-order accurate in time** *and* costs only $O(N)$ per step (one tridiagonal solve). Explicit Euler is cheap per step but conditionally stable and only $O(\Delta t)$. Implicit Euler is unconditionally stable but only $O(\Delta t)$. CN sits at $\theta = \tfrac{1}{2}$ in the $\theta$-family — the unique value where the leading time-truncation term cancels — and so it dominates both Euler variants on the (accuracy, stability) Pareto frontier. The price you pay: CN can ring near a kinked payoff, which is why production code wraps it in **Rannacher smoothing** (2 implicit steps first) and validates an **M-matrix** condition to prevent negative prices.

---

#### The Core Question

You have three classical $\theta$-methods to choose from for the Black–Scholes PDE. Why does virtually every production option pricer choose $\theta = \tfrac{1}{2}$? The short answer: it is the **unique** scheme that wins on stability *and* accuracy without making the per-step cost worse than implicit. The longer answer requires looking at the three grading axes one at a time.

---

#### Three Axes Every FDM Scheme is Graded On

| Axis | What it measures | Why you care |
| --- | --- | --- |
| **Stability** | Does the discrete solution stay bounded as $n$ grows? | If unstable, your prices explode — useless. |
| **Accuracy (order)** | How does the error scale with $\Delta t$, $\Delta S$? | Higher order = fewer grid points for same precision. |
| **Cost per step** | FLOPs to advance one timestep | Multiplied by # steps = wall time. |

A scheme that fails on any one axis is unusable in production.

---

#### Property 1 — Unconditional Stability (Von Neumann)

Substitute a Fourier mode $V_i^n = g^n e^{i k i \Delta S}$ into the CN update on the model heat-equation operator $\mathcal{L} = \lambda \partial_{xx}$ with $\lambda = \tfrac{1}{2}\sigma^2$:

$$g_{\text{CN}} = \frac{1 - 2 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)}{1 + 2 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)}.$$

**Read this carefully.** The numerator and denominator differ only in the sign of the $\sin^2$ term. So $|g_{\text{CN}}| \le 1$ for **every** $k$ and **every** $\Delta t \gt 0$. No CFL bound, no condition — just plug and march.

**Compare:**

| Scheme | Amplification factor $g(k)$ | Stable when? |
| --- | --- | --- |
| Explicit Euler | $1 - 4 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)$ | $\Delta t \le (\Delta S)^2 / (2\lambda)$ — CFL |
| Implicit Euler | $\dfrac{1}{1 + 4 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)}$ | Any $\Delta t$ |
| Crank–Nicolson | $\dfrac{1 - 2 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)}{1 + 2 \lambda \tfrac{\Delta t}{(\Delta S)^2} \sin^2(k \Delta S / 2)}$ | Any $\Delta t$ |

Both implicit and CN are unconditionally stable, but CN's bound $|g_{\text{CN}}| \le 1$ is much *tighter* near $|g| = 1$ (on the imaginary axis), which means it doesn't damp modes as aggressively as implicit — preserving more of the actual signal.

---

#### Property 2 — Second-Order Accuracy (Trapezoidal Cancellation)

Taylor-expand the exact $V(t_{n+1})$ around the midpoint $t_{n+1/2}$:

$$V(t_n) = V(t_{n+1/2}) - \tfrac{\Delta t}{2} V_t + \tfrac{(\Delta t)^2}{8} V_{tt} - \cdots,$$

$$V(t_{n+1}) = V(t_{n+1/2}) + \tfrac{\Delta t}{2} V_t + \tfrac{(\Delta t)^2}{8} V_{tt} + \cdots.$$

Subtract:

$$V(t_{n+1}) - V(t_n) = \Delta t \cdot V_t(t_{n+1/2}) + O((\Delta t)^3).$$

So the *time difference* on the LHS is already second-order at the midpoint. CN evaluates $\mathcal{L}[V]$ as the **average** of its values at $t_n$ and $t_{n+1}$, which is itself $O((\Delta t)^2)$-accurate at the midpoint (trapezoidal rule). Both sides match to $O((\Delta t)^2)$ — local truncation error is $O((\Delta t)^3)$, global error is $O((\Delta t)^2)$.

Implicit and explicit Euler evaluate $\mathcal{L}[V]$ at one *endpoint* of the interval. That introduces a $\pm \tfrac{\Delta t}{2} \mathcal{L}[V_t]$ error that does not cancel — first-order only.

**Practical impact:** to halve the error, CN halves $\Delta t$ once; Euler must halve it twice. For 1 cent precision on a typical equity option, CN needs ~50 steps, Euler ~500.

---

#### Property 3 — Cost Per Step (Tridiagonal Thomas Algorithm)

Each CN step solves $A V^{n+1} = b$ where $A = I + \tfrac{1}{2}\Delta t \mathcal{L}$. Because central differences only couple $V_{i-1}, V_i, V_{i+1}$, the matrix $A$ has just three non-zero diagonals:

$$A = \begin{pmatrix} \alpha_1 & \beta_1 & & & \\ \gamma_2 & \alpha_2 & \beta_2 & & \\ & \gamma_3 & \alpha_3 & \beta_3 & \\ & & \ddots & \ddots & \ddots \\ & & & \gamma_N & \alpha_N \end{pmatrix}.$$

The **Thomas algorithm** (one forward sweep + one backward sweep) solves this in $\sim 3N$ operations — not $N^2$ or $N^3$. Per step, CN is asymptotically as cheap as explicit. The dense-LU price you might fear ($N^3$) does not show up.

---

#### The Pareto Picture

| Scheme | Stability | Time order | Cost/step |
| --- | --- | --- | --- |
| Explicit Euler | Conditional (CFL) | $O(\Delta t)$ | $O(N)$, no solve |
| Implicit Euler | Unconditional | $O(\Delta t)$ | $O(N)$, tridiag |
| **Crank–Nicolson** | **Unconditional** | $O(\Delta t^2)$ | **$O(N)$, tridiag** |

CN dominates implicit on accuracy at zero extra cost. CN dominates explicit on stability and accuracy. There is simply no scheme in this family that beats it on all three axes — hence "gold standard."

---

#### Where CN Bites Back — and How Production Tames It

**Problem 1: Oscillations near kinked payoffs.** Right after $t = T$, the discrete solution at $S \approx K$ rings (oscillates) because CN is *non-dissipative* — $|g_{\text{CN}}| = 1$ for high-frequency modes. The non-smooth terminal payoff $\max(S - K, 0)$ projects onto exactly those modes.

**Fix — Rannacher smoothing.** Take 2 fully-implicit Euler steps first. Implicit Euler has $|g| \lt 1$ for high-$k$ modes, so it kills the kink-induced oscillation. Then switch to CN. Local order goes back to 2 after the first two steps; global order is preserved.

**Problem 2: Negative prices on coarse grids.** CN can produce negative discrete Green's functions if the **mesh Péclet number** $\mathrm{Pe} = 2|r| \Delta S / (\sigma^2 S)$ — the local ratio of convection to diffusion — is too large at some grid point, or $\Delta t$ is too coarse relative to $\Delta S$. Mathematically: $A$ loses its **M-matrix** structure, so it stops preserving non-negativity.

**Fix — Mesh design.** Use a non-uniform grid clustered near the strike (more points where curvature lives, fewer in the tails) so $\text{Pe} \lt 2$ everywhere. Or upwind the convection term (39.6) to restore the M-matrix property at the cost of a small numerical-diffusion bias.

**Problem 3: American options.** The early-exercise constraint $V \ge \Phi$ creates a free boundary. CN by itself does not enforce this.

**Fix — PSOR (Projected Successive Over-Relaxation) or penalty.** Solve the linear system iteratively, projecting onto $V \ge \Phi$ at each iteration. Adds 5–20× cost over a vanilla CN solve but is still much cheaper than Monte Carlo + Longstaff–Schwartz for $d \le 3$.

---

#### Worked Sanity Check (compare in your head)

European put: $S_0 = K = 100$, $\sigma = 30\\%$, $r = 5\\%$, $T = 1$ year. Black–Scholes closed form: $V_0 = 9.354$.

| Scheme | $\Delta t$ | Steps | Result | Wall time (rel.) |
| --- | --- | --- | --- | --- |
| Explicit | $5 \times 10^{-5}$ | $20{,}000$ | $9.354$ | $1{,}000$× |
| Implicit | $0.01$ | $100$ | $9.364$ | $5$× |
| CN | $0.01$ | $100$ | $9.354$ | $5$× |
| CN + Rannacher | $0.01$ | $100$ | $9.354$ (no ring) | $5.1$× |

Same $\Delta t$, same per-step cost as implicit, but CN gets you to truth on the first run — implicit is off by 1 cent.

---

#### Follow-Up Questions

- **Q**: What exactly does Rannacher smoothing fix?
  **A**: Spurious oscillations in the discrete solution near the strike, caused by CN being non-dissipative ($|g| = 1$ for high $k$) acting on the non-smooth payoff kink. Two implicit Euler steps damp those modes ($|g_{\text{IE}}| \lt 1$) before switching to CN. Empirically: oscillations vanish; convergence rate stays $O(\Delta t^2)$.
- **Q**: How does CN compare to explicit Euler in *total* cost?
  **A**: Per step they're both $O(N)$. But explicit's CFL bound forces $\Delta t = O((\Delta S)^2)$ while CN allows $\Delta t = O(\Delta S)$. So total work scales as $O(N \cdot M)$ with $M = T/\Delta t$ — explicit needs $M \sim N^2$, CN needs $M \sim N$. CN is asymptotically $N$ times faster.
- **Q**: When *shouldn't* you use CN?
  **A**: Three cases: (1) Pure heat-equation problems with smooth initial data and uniform coefficients — implicit Euler with very large $\Delta t$ can be simpler. (2) Hyperbolic-dominated problems (advection >> diffusion) — CN's lack of dissipation amplifies upwinding errors; use upwinded implicit instead. (3) When you need the absolute strongest damping (e.g., near singular initial data) — fully implicit beats CN.
- **Q**: What's the deal with the "M-matrix" condition?
  **A**: An M-matrix has positive diagonal, non-positive off-diagonal, and is monotone (preserves $V \ge 0$). For CN's $A = I + \tfrac{1}{2}\Delta t \mathcal{L}$ to be an M-matrix on a uniform grid, the **mesh Péclet number** $\text{Pe} = 2|r| \Delta S / (\sigma^2 S)$ must be $\lt 2$ locally. Violate it and CN can return negative call prices for deep-OTM strikes. Fix: refine $\Delta S$, upwind the drift, or use a non-uniform grid.
- **Q**: Why $\theta = \tfrac{1}{2}$ specifically?
  **A**: Algebraically, the local time-truncation error of the $\theta$-method is $(\theta - \tfrac{1}{2}) \Delta t \cdot \mathcal{L}[V_t] + O((\Delta t)^2)$. The first term vanishes only at $\theta = \tfrac{1}{2}$. Any other $\theta$ leaves an $O(\Delta t)$ residual.

---

#### Memory Hook

> **Three axes** — stability, accuracy, cost. CN is the only scheme that wins all three.
>
> **One identity** — $|g_{\text{CN}}| = |1 - z| / |1 + z|$ with $z = 2 \lambda \Delta t \sin^2(\cdot)/(\Delta S)^2 \ge 0$ → ratio is always $\le 1$.
>
> **Production recipe** — CN + Rannacher (2 implicit warm-up steps) + non-uniform grid + tridiagonal Thomas + (for American) PSOR.

---

**Board Sketch**:
```
θ-method: (I + θΔt·L)V^{n+1} = (I − (1−θ)Δt·L)V^n
          θ=0  explicit         θ=1  implicit         θ=½  CN

Stability (CN amplification):
  g_CN = (1 − z) / (1 + z),   z = 2λΔt·sin²(kΔS/2)/ΔS² ≥ 0
  |g_CN| ≤ 1 for ALL Δt, ALL k.    (unconditionally stable)

Accuracy (Taylor-around-midpoint argument):
  Explicit/Implicit error: ±½Δt·L[V_t] + O(Δt²)  →  O(Δt) global
  CN average:              the ±½Δt terms cancel  →  O(Δt²) global

Cost: tridiagonal A;  Thomas algorithm = 3N flops per step.

Watch out:
  Kink in payoff (max(S−K,0)) → CN rings. Fix: 2 implicit warm-up steps (Rannacher).
  Pe = 2|r|ΔS/(σ²S) > 2 locally → A loses M-matrix. Fix: refine, upwind, or non-uniform grid.
```

**Difficulty**: Mid (numerical methods standard, ~70% of developer interviews)

**Deep dive**: [Ch 17, §17.1.2: Crank-Nicolson](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [FDM core](#interview-finite-difference), [CFL stability](#interview-cfl), [Rannacher smoothing](#interview-rannacher), [Convergence tests](#interview-convergence-tests)

---

<a id="interview-stability"></a>
### 39.3 CFL Condition and Stability {#interview-cfl}

| Field | Value |
| --- | --- |
| Family | Numerics — FDM core |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1.2: Stability Analysis](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

**60-Second Answer**:

The **CFL condition** is a stability bound on the time step of explicit finite-difference schemes. For the heat equation $u_t = \lambda u_{xx}$ on a uniform grid, the explicit Euler update is stable only if $\Delta t \le (\Delta x)^2 / (2\lambda)$. The proof is **Von Neumann**: plug a Fourier mode $u_j^n = g^n e^{i k j \Delta x}$ into the scheme, get an amplification factor $g(k) = 1 - 4 \tfrac{\lambda \Delta t}{(\Delta x)^2} \sin^2(k \Delta x / 2)$, and require $|g| \le 1$ for **every** $k$. The worst-case mode is $k = \pi/\Delta x$ (alternating $+, -$), and that's where CFL pinches. Violate it and the highest-frequency mode has $|g| \gt 1$, growing geometrically each step — your prices explode. The deeper meaning: **information in the discrete world propagates at speed $\Delta x / \Delta t$**, which must exceed the *physical* propagation speed of the PDE (here $\sqrt{\lambda}$) — otherwise the scheme cannot "see" what should already have arrived.

---

#### The Core Question

When you march an explicit finite-difference scheme forward in time, why do small time steps work and large ones blow up? What sets the threshold? And why don't implicit schemes have the same problem? CFL stability is the framework that answers all three at once.

---

#### Setup — A Toy Heat Equation

To strip the question to its essence, look at the pure heat equation (Black–Scholes after log-transform with constant coefficients):

$$u_t = \lambda u_{xx}, \qquad \lambda = \tfrac{1}{2}\sigma^2.$$

Discretize on a uniform grid $x_j = j \Delta x$, $t_n = n \Delta t$. Explicit Euler:

$$u_j^{n+1} = u_j^n + \tfrac{\lambda \Delta t}{(\Delta x)^2}\big(u_{j+1}^n - 2 u_j^n + u_{j-1}^n\big).$$

Define $r := \tfrac{\lambda \Delta t}{(\Delta x)^2}$ — the **mesh ratio**. The whole stability question reduces to: how big can $r$ be?

---

#### Von Neumann Analysis (the standard tool)

**Step 1.** Plug in a single Fourier mode:

$$u_j^n = g^n \cdot e^{i k j \Delta x}.$$

The complex number $g$ is the **amplification factor**: how much does this mode grow per time step?

**Step 2.** Substitute into the scheme:

$$g \cdot e^{i k j \Delta x} = e^{i k j \Delta x} + r \cdot e^{i k j \Delta x}\big(e^{i k \Delta x} - 2 + e^{-i k \Delta x}\big).$$

Cancel $e^{i k j \Delta x}$ (it appears in every term) and use $e^{i \alpha} + e^{-i \alpha} - 2 = -4 \sin^2(\alpha / 2)$:

$$g(k) = 1 - 4 r \sin^2\left(\tfrac{k \Delta x}{2}\right).$$

**Step 3.** For stability we need $|g(k)| \le 1$ for **every** wave number $k$. The worst case is $\sin^2(k \Delta x / 2) = 1$, i.e. $k = \pi/\Delta x$ — the highest-frequency mode the grid can resolve, where successive grid points alternate sign:

$$g_{\max} = 1 - 4r.$$

We need $-1 \le 1 - 4r \le 1$, i.e.

$$\boxed{r = \tfrac{\lambda \Delta t}{(\Delta x)^2} \le \tfrac{1}{2} \quad \Longleftrightarrow \quad \Delta t \le \tfrac{(\Delta x)^2}{2 \lambda}.}$$

That is the **CFL condition** for the heat equation.

---

#### What Goes Wrong When You Violate It

Suppose `r = 1` (twice the CFL bound). Then `g_max = 1 − 4 = −3`. The highest-frequency mode is multiplied by `−3` each step, so its amplitude grows like `3^n` from any initial seed. Whatever microscopic high-frequency content was in the initial data — even just round-off noise at the `10⁻¹⁵` level — gets multiplied by `−3` each step. After 50 steps it's `3⁵⁰ ≈ 7×10²³`, drowning out everything. **Your price explodes**. The "noise" you injected by floating-point arithmetic ate the answer.

This is not a small effect — it is **the** effect, and there is no way to control it once `r > ½`.

---

#### Three Equivalent Ways to Read CFL

**Reading 1 — Algebraic.** The amplification factor is bounded by 1 only when the dimensionless mesh ratio is bounded.

**Reading 2 — Information-theoretic (Courant's original).** During one time step, information in the **discrete** scheme can travel at most one grid spacing (`Δx`). For a parabolic PDE with diffusivity `λ`, physical diffusion spreads a distance `~√(λt)` in time `t`, so spanning `Δx` requires physical time `t ~ (Δx)²/λ`. Stability requires the discrete time step to be **no larger** than that physical traversal time — `Δt ≤ (Δx)²/λ` (up to a factor of 2). If `Δt` exceeds this, the scheme tries to march further than diffusion would have spread, and the missing physical content shows up as amplified high-frequency noise.

**Reading 3 — Geometric.** Plot the explicit-Euler stencil's **domain of dependence** — the grid points the scheme needs to compute `u_j^{n+1}`. It's the three points `(j−1, n), (j, n), (j+1, n)`. For stability, the **exact** PDE's domain of dependence (which spreads everywhere instantly for a parabolic PDE) must be **contained in** the discrete one — possible only if `Δt` is small enough.

All three readings lead to the same inequality.

---

#### Why Implicit and CN Have No CFL Restriction

For implicit Euler:

$$u_j^{n+1} - r (u_{j+1}^{n+1} - 2 u_j^{n+1} + u_{j-1}^{n+1}) = u_j^n.$$

The same Fourier substitution gives

$$g_{\text{IE}}(k) = \frac{1}{1 + 4 r \sin^2(k \Delta x / 2)}.$$

Both numerator and denominator are positive; the denominator is $\ge 1$ for any $k$, $r$. So $0 \lt g_{\text{IE}}(k) \le 1$ **unconditionally**. The implicit scheme cannot become unstable by amplification.

For Crank–Nicolson, similarly

$$g_{\text{CN}}(k) = \frac{1 - 2 r \sin^2(\cdot)}{1 + 2 r \sin^2(\cdot)}, \qquad |g_{\text{CN}}| \le 1 \text{ for all } r, k.$$

**The pattern.** Implicit schemes invert an operator that has $r$ in the **denominator**. Bigger $\Delta t$ → bigger denominator → bigger damping. Explicit schemes put $r$ in the **numerator** with a positive coefficient on the noise modes — bigger $\Delta t$ amplifies them.

---

#### Side-by-Side Summary

| Scheme | $g(k)$ | Condition for $|g| \le 1$ | Verdict |
| --- | --- | --- | --- |
| Explicit Euler | $1 - 4r \sin^2(\tfrac{k\Delta x}{2})$ | $r \le \tfrac{1}{2}$ | CFL — conditional |
| Implicit Euler | $1 / (1 + 4r \sin^2(\cdot))$ | always | unconditional |
| Crank–Nicolson | $(1 - 2r \sin^2)/(1 + 2r \sin^2)$ | always | unconditional |

---

#### Worked Numbers — How Bad Is the CFL Bound in Practice?

Take $\sigma = 30\\%$ on a daily-priced 1-year option:

- **Log-space grid**, $\Delta x = 0.01$ (100 points per std-dev): $\lambda = \tfrac{1}{2}(0.3)^2 = 0.045$, so CFL gives $\Delta t \le (0.01)^2 / (2 \cdot 0.045) \approx 1.1 \times 10^{-3}$. Number of steps for $T = 1$: about **900**.
- **$S$-space grid**, $\Delta S = 1$ at $S = 100$: effective $\lambda = \tfrac{1}{2} \sigma^2 S^2 = 450$, so CFL gives $\Delta t \le 1 / 900 \approx 1.1 \times 10^{-3}$. About **900** steps. (Same order of magnitude — log-space helps mainly with non-uniform coefficients near $S = 0$ and $S = S_{\max}$.)
- At $S_{\max} = 500$ (deep ITM tail): effective $\lambda = \tfrac{1}{2}\sigma^2 S^2 = 0.045 \cdot 250{,}000 = 11{,}250$, so CFL forces $\Delta t \le (\Delta S)^2 / (2 \cdot 11{,}250) = 1 / 22{,}500 \approx 4 \times 10^{-5}$. About **25{,}000** steps.

The tail dominates. This is why nobody runs explicit Euler on equity options in $S$-space — the boundary stretches the bound to ridiculous lengths.

---

#### Where CFL Generalises

| Operator | Discretization | CFL bound |
| --- | --- | --- |
| Heat `u_t = λu_xx` | Explicit Euler | `Δt ≤ (Δx)²/(2λ)` |
| Advection `u_t + a·u_x = 0` | Upwind | `Δt ≤ Δx/|a|` |
| Wave `u_tt = c²·u_xx` | Leapfrog | `Δt ≤ Δx/c` |
| BS in log-space | Explicit Euler | `Δt ≤ (Δx)²/σ²` |
| BS in `S`-space | Explicit Euler | `Δt ≤ (ΔS)²/(σ²·S_max²)` |

The pattern: **parabolic PDEs cap `Δt` at the square of the grid spacing**; **hyperbolic PDEs cap it at the first power**. In either case, refining `Δx` forces a much smaller `Δt`.

---

#### Follow-Up Questions

- **Q**: Why is `k = π/Δx` the "worst-case" mode?
  **A**: It's the highest frequency the discrete grid can represent (Nyquist: alternating `+, −, +, −` across grid points). For explicit Euler on the heat equation, `sin²(k·Δx/2) = 1` at this `k`, putting `g` as far below 1 as it can go. Refining the grid does not help — `k = π/Δx` stays the binding mode.
- **Q**: How do you choose `Δt` for explicit in practice (with safety margin)?
  **A**: Use `Δt = 0.4·(Δx)²/λ` — leaves ~20% margin against the strict CFL bound, robust to floating-point and coefficient inhomogeneity. Many production codes use 0.3 to be even safer.
- **Q**: What about non-uniform grids?
  **A**: CFL becomes `Δt ≤ min_i (Δx_i)²/(2λ_i)` — the **smallest** local spacing dominates. This is a real pain: refining a few points near the strike forces a tiny global `Δt`, even though most of the grid has a generous local CFL. Implicit/CN don't suffer this — another reason they win in production.
- **Q**: Is the CFL bound tight? Can violating it sometimes still work?
  **A**: For **linear** schemes, the bound is sharp — violating it by any amount means at least one mode grows. For nonlinear or coupled schemes (e.g., American with PSOR, Heston with cross terms), the practical bound can be slightly tighter or looser, but stability analysis of the linearized scheme is always your starting point.
- **Q**: How do you test for stability in code, without running Von Neumann manually?
  **A**: Three quick checks. (1) Take a coarse-grid solution and refine `Δt` by a factor of 2; if the answer changes by more than your tolerance, you may be near the stability cliff. (2) Inject a single pulse `u_j^0 = δ_{j, j_0}` and watch it diffuse — if it oscillates or grows, you are unstable. (3) Compute `max_j |u_j^n|` over time; if it grows monotonically beyond `max_j |u_j^0|`, you are unstable.

---

#### Memory Hook

> **Definition** — explicit FDM is stable only when the mesh ratio `r = λ·Δt/(Δx)² ≤ ½` for the heat equation.
>
> **Proof tool** — Von Neumann: plug in `u_j^n = g^n · e^{ikjΔx}`, demand `|g(k)| ≤ 1` for all `k`. The worst `k` is at the Nyquist limit `π/Δx`.
>
> **Why implicit dodges it** — implicit schemes put `Δt` in the **denominator** of `g`. Bigger `Δt` → more damping, never amplification.

---

**Board Sketch**:
```
Heat eqn:    u_t = λu_xx   →   explicit Euler:  u_j^{n+1} = u_j^n + r(u_{j+1} − 2u_j + u_{j−1})^n
                              with r = λΔt/Δx²

Von Neumann mode: u_j^n = g^n · e^{ikjΔx}

Substitute:  g(k) = 1 − 4r·sin²(kΔx/2)

|g| ≤ 1 ⟺ r ≤ ½  ⟺  Δt ≤ Δx²/(2λ)        [CFL]

Worst mode: k = π/Δx  (alternating ±)  ⟹ g = 1 − 4r

Violate (r=1):  g = −3   →  highest mode grows like 3^n  →  explosion

Implicit:  g_IE = 1/(1 + 4r·sin²)             ≤ 1  always
CN:        g_CN = (1−2r·sin²)/(1+2r·sin²)     ≤ 1  always

Generalisation:
  parabolic Δt ~ Δx²    (slow refinement of Δt)
  hyperbolic Δt ~ Δx    (linear refinement of Δt)
```

**Difficulty**: Mid (numerical stability core, ~65% of developer interviews)

**Deep dive**: [Ch 17, §17.1.2: Stability Analysis](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [FDM core](#interview-finite-difference), [Crank–Nicolson](#interview-crank-nicolson), [Upwind](#interview-upwind)

---

### 39.4 Boundary Conditions for FDM {#interview-boundary-conditions}

| Field | Value |
| --- | --- |
| Family | Numerics — FDM core |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1.3: Boundary Conditions](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-3-boundary-conditions-and-grid-design-3-pages) |

**60-Second Answer**:

The Black–Scholes PDE lives on $S \in [0, \infty)$, but your computer has a finite grid $[0, S_{\max}]$. **Boundary conditions** are the constraints you impose at $S = 0$ and $S = S_{\max}$ to close the problem. Three classical types: **Dirichlet** ("the value is..."), **Neumann** ("the slope is..."), and **Robin** (a linear combination). The choice depends on what the option *actually does* at the boundary — for a call at $S = 0$, the option is worthless ($V = 0$, Dirichlet); for a deep-ITM call at $S = S_{\max}$, the option behaves like the discounted forward $S e^{-q(T-t)} - K e^{-r(T-t)}$, so $\partial V/\partial S \to e^{-q(T-t)}$ (Neumann, $\to 1$ for no dividends). The art is **placing $S_{\max}$ far enough** that boundary error does not pollute the price near the strike — typically $S_{\max} \in [3K, 5K]$ for vanilla equity options. For barriers, the barrier itself **is** a Dirichlet boundary.

---

#### The Core Question

The Black–Scholes PDE is

$$V_t + \tfrac{1}{2}\sigma^2 S^2 V_{SS} + r S V_S - r V = 0, \qquad S \in [0, \infty), \quad t \in [0, T].$$

The PDE alone has infinitely many solutions. You need **two pieces of data** to pin down $V(S, t)$:

1. **Terminal condition** (in time): $V(S, T) = \Phi(S)$ (the payoff).
2. **Boundary conditions** (in $S$): how $V$ behaves at $S = 0$ and $S = \infty$.

The terminal payoff is given by the contract. The boundaries are where you have to think.

When you discretize onto a finite grid $[0, S_{\max}]$, you are doing two things at once:

- Truncating the spatial domain (replacing $\infty$ by $S_{\max}$).
- Imposing **artificial** conditions at $S_{\max}$ (and possibly enforcing the natural one at $S = 0$).

If you choose those artificial conditions badly — or place $S_{\max}$ too close — the boundary error leaks into the interior and corrupts your price near the strike, which is exactly where you cared.

---

#### The Three Classical Types

Let $\partial \Omega = \\{ S_{\min}, S_{\max} \\}$ be the boundary. At each boundary point, you can specify:

| Type | Form | Meaning | Example |
| --- | --- | --- | --- |
| **Dirichlet** | $V = f(t)$ | "the value is..." | Call at $S = 0$: $V(0, t) = 0$ |
| **Neumann** | $\partial V / \partial S = g(t)$ | "the slope is..." | Deep-ITM call at $S_{\max}$: $V_S \to 1$ |
| **Robin** | $\alpha V + \beta V_S = h(t)$ | mixed value + slope | Outflow conditions in stoch-vol PDEs |

**Why three?** The PDE is second-order in space. The boundary "consumes" one degree of freedom at each end of the interval — you need exactly one piece of data per boundary. Whether that data is the value (Dirichlet), the slope (Neumann), or a mix (Robin) depends on what the option does naturally there.

---

#### Deriving Boundaries for Vanilla Calls and Puts

**The trick.** Start from the closed-form Black–Scholes solution as $S \to 0$ and $S \to \infty$, read off the asymptotic behavior, and impose that.

##### European Call

At `S = 0`: A call gives you the right to buy at `K`. If the stock is at zero, the right is worthless and stays worthless (zero is an absorbing state of GBM). So `V_call(0, t) = 0` (Dirichlet, exact).

At `S → ∞`: The call becomes essentially equivalent to owning the forward, so `V ≈ S − K·e^{−r(T−t)}`. The slope `V_S → 1` as `S → ∞` (Neumann, asymptotic).

If your grid extends to `S_max`, you have two natural choices:

- **Dirichlet**: `V(S_max, t) = S_max − K·e^{−r(T−t)}` (good if `S_max` is genuinely large).
- **Neumann**: `V_S(S_max, t) = 1` (more accurate at moderate `S_max` because it does not require the deep-ITM approximation to be exact).

Production tip: Neumann is more forgiving — the Dirichlet form `V = S − K·e^{−rτ}` is the **exact** deep-ITM payoff only at `S = ∞`, while `V_S = 1` is locally the right derivative for any sufficiently large `S`.

##### European Put

At `S = 0`: The stock at zero stays at zero, so the put is exercised at maturity for `K`. Its present value is the discounted strike: `V_put(0, t) = K·e^{−r(T−t)}` (Dirichlet, exact).

At `S → ∞`: The put is worthless deep OTM: `V_put(S_max, t) → 0` (Dirichlet, asymptotic).

##### Summary Table

| Option | `S = 0` | `S = S_max` |
| --- | --- | --- |
| Call | `V = 0` (D) | `V_S = 1` (N) or `V = S − K·e^{−rτ}` (D) |
| Put | `V = K·e^{−rτ}` (D) | `V = 0` (D) or `V_S = 0` (N) |
| Up-and-out call (barrier H) | `V = 0` (D) | `V(H, t) = 0` (D) |
| Down-and-out put (barrier L) | `V(L, t) = 0` (D) | `V = 0` (D, deep OTM) |

Here D = Dirichlet, N = Neumann, `τ = T − t`.

---

#### How to Place S_max (and Verify It)

**Rule of thumb.** `S_max = c·K` where `c ∈ [3, 5]` for vanilla options at typical equity vols (20–40%). Higher vol or longer maturity → push `c` higher.

**Why it works.** A call with `S = c·K` at `σ·√T = 0.3` has log-moneyness `ln(S/K)/σ√T ≈ ln(c)/0.3`. For `c = 5` that's about 5.4 standard deviations OTM in log-moneyness — the chance of the price returning to the strike before `T` is essentially zero, so the boundary truncation contributes a negligible error.

**Verification recipe.** After solving, evaluate `V` at a few interior points where the closed form is known. For a call, check that `|V(S_max, 0) − (S_max − K·e^{−rT})| < ε`. If the residual is bigger than your target accuracy (1 cent), `S_max` is too close; double it and re-solve. The error decays **exponentially** as you push `S_max` further, so doubling typically buys you an order of magnitude.

**Formal sensitivity analysis (cute trick).** Solve the same problem twice with $S_{\max}$ and $2 S_{\max}$. If the price at $S_0$ moves by less than your tolerance, you are done. If it moves a lot, your boundary is leaking.

---

#### Implementing Each Type

##### Dirichlet (set the value)

Easiest: just overwrite the boundary row at every step:

```
V[0, n]  = K * exp(-r * (T - t_n))   # put-style at S=0
V[N, n]  = 0                          # OTM cap
```

In the linear system, this is enforced by replacing the boundary row of the matrix with the identity row and putting the desired value into the right-hand side.

##### Neumann (set the slope)

Use a one-sided finite difference. For $V_S(S_{\max}, t) = g$:

$$\frac{V_N - V_{N-1}}{\Delta S} = g \quad \Longrightarrow \quad V_N = V_{N-1} + g \cdot \Delta S.$$

For a call at $S_{\max}$ with no dividends, $g = 1$:

```
V[N, n] = V[N-1, n] + dS * 1.0
```

The boundary row of the matrix becomes $-V_{N-1} + V_N = g \cdot \Delta S$, which keeps the tridiagonal structure intact.

##### Robin (mixed)

For $\alpha V + \beta V_S = h$ at $S_{\max}$:

$$\alpha V_N + \beta \frac{V_N - V_{N-1}}{\Delta S} = h \quad \Longrightarrow \quad \big(\alpha + \tfrac{\beta}{\Delta S}\big) V_N - \tfrac{\beta}{\Delta S} V_{N-1} = h.$$

Plug into the boundary row.

---

#### Special Cases

##### American options (free boundary)

Every interior step needs the early-exercise check: at each grid node, replace `V_i^n` by `max(V_i^n, Φ(S_i))`. The boundary conditions at `S = 0` and `S = S_max` are exactly the same as for European options — the new physics is **internal**. The early-exercise boundary is found by the algorithm; you don't impose it.

##### Barrier options

The barrier `H` **is** a Dirichlet boundary: `V(H, t) = 0` for all `t ∈ [0, T]` (knockout).

**Critical implementation detail:** **place a grid point exactly at `S = H`**. Otherwise the barrier hit is interpolated, which biases the price. For a non-uniform grid, you typically pick `H` as a node and refine around it.

##### Boundary at `S = 0` for log-price grids

Log-prices `x = ln(S/K)` map `S = 0` to `x = −∞`. The trick: the call PDE in log-space **does not need** a boundary condition at `x = −∞` because the diffusion is degenerate as `x → −∞`; you simply truncate at some `x_min` corresponding to e.g. `S = 0.01·K` and impose `V ≈ 0` there for a call.

---

#### A Worked Failure (the kind that bites real desks)

A 2014 desk priced an up-and-out call by accidentally setting

```
V[barrier_index] = max(S[barrier_index] - K, 0)   # WRONG
```

instead of the knockout condition

```
V[barrier_index] = 0                               # CORRECT
```

The pricer happily returned the *vanilla* call price for the barrier option (because it never enforced the knockout). Trades got struck assuming barrier discounts, then the option behaved as vanilla at expiry — a multi-million-dollar overhedge. **Lesson:** for any barrier or path-dependent product, write a boundary regression test that compares to a known-correct reference price (e.g., closed form for continuously-monitored barriers under GBM) **before** going live.

---

#### Follow-Up Questions

- **Q**: How do you know `S_max` is far enough?
  **A**: After solving, check that `V(S_max, t)` matches the asymptotic form: `≈ S − K·e^{−rτ}` for a call, `≈ 0` for a put. If not, double `S_max`. Boundary truncation error decays exponentially in `ln(S_max/K)`, so doubling typically gets you an order of magnitude.
- **Q**: When do you prefer Neumann over Dirichlet at `S_max`?
  **A**: When `S_max` is only moderate (say `3K` rather than `10K`). The Dirichlet form `V = S − K·e^{−rτ}` is exact only as `S_max → ∞`, but Neumann `V_S = 1` is locally accurate even at finite `S_max` (the slope is right; only the level has small error).
- **Q**: What about American options — same boundaries?
  **A**: Yes, the spatial boundaries are identical to European. The early-exercise constraint `V ≥ Φ` is enforced **interior**-wise via PSOR or a penalty method, not at the spatial boundaries.
- **Q**: How do you handle a time-dependent barrier `H(t)`?
  **A**: Update the boundary grid index every time step: at each `t_n`, find the nearest grid point to `H(t_n)` and impose the Dirichlet condition there. Best practice: use a grid that **itself** tracks the barrier (curvilinear grid or boundary-aligned mesh), so `H(t_n)` always sits exactly on a node.
- **Q**: What's the relationship between boundary conditions and the discount factor `e^{−rτ}`?
  **A**: The boundary **value** of a put at `S = 0` is the discounted strike, not the strike itself: `V(0, t) = K·e^{−r(T−t)}`. The discount factor reflects the fact that even though the stock is dead at zero, you still wait until `T` to receive `K`. Forgetting the discount is a common entry-level bug.

---

#### Memory Hook

> **Three types** — Dirichlet (value), Neumann (slope), Robin (mixed). Pick whichever matches the option's natural behavior at the boundary.
>
> **Vanilla call boundaries** — `V = 0` at `S = 0`; `V_S → 1` at `S = ∞`.
>
> **Vanilla put boundaries** — `V = K·e^{−rτ}` at `S = 0`; `V → 0` at `S = ∞`.
>
> **Sanity check** — always verify the boundary value against its asymptotic form **after** solving. If `S_max` is too close, you are silently corrupting the price near the strike.

---

**Board Sketch**:
```
PDE on [0, ∞);   grid on [0, S_max].
Need 1 condition at each end (PDE is 2nd-order in S).

Dirichlet:  V       = f(t)
Neumann:    ∂V/∂S   = g(t)
Robin:      αV + β·∂V/∂S = h(t)

Vanilla call:
  S = 0      V = 0                        (Dirichlet, exact)
  S = S_max  ∂V/∂S → 1, or V → S − Ke^{−rτ}   (Neumann or Dirichlet)

Vanilla put:
  S = 0      V = Ke^{−rτ}                 (Dirichlet, exact)
  S = S_max  V → 0                         (Dirichlet, asymptotic)

Barrier (knockout at H):
  Place a grid point AT H.  V(H, t) = 0  for all t.

American:
  Same as European at S=0, S_max.
  Internal early-exercise constraint:  V ← max(V, Φ).

Sanity check after solving:
  | V(S_max) − (S_max − Ke^{−rT}) |  must be ≪ tolerance.
  Otherwise S_max is too close → push it out, re-solve.
```

**Difficulty**: Mid (FDM essential, ~60% of developer interviews)

**Deep dive**: [Ch 17, §17.1.3: Boundary Conditions](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-3-boundary-conditions-and-grid-design-3-pages)

**Related**: [FDM core](#interview-finite-difference), [Grid design](#interview-fd-grid), [Barriers](#interview-barrier-numerics), [American](ch41_interview_american_exotics.md#interview-american)

---

<a name="section-39-b-grid-stabilization"></a>
## b. Grid & stabilization

### 39.5 PDE Grid Design {#interview-fd-grid}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1: Finite Difference Methods for PDEs](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages) |

**60-Second Answer**:

The PDE has been derived; the schemes are stable; the boundary conditions are correct — and yet a real production pricer still lives or dies by **grid design**, because grid choices control where you spend your discretization error budget. Three principles dominate. **(1) Work in log-price** $x = \ln(S/K)$: the PDE becomes constant-coefficient (no $S^2$ multiplying $V_{SS}$), which makes the discretization uniformly accurate and avoids the explicit-CFL pinch at large $S$. **(2) Cluster grid points where the price function bends most** — near the strike, near barriers, near expiry. The discretization error of any finite-difference scheme scales like $C \cdot V_{SS} \cdot (\Delta S)^2$, and $V_{SS}$ (gamma) is largest exactly at the strike. **(3) Push the truncation boundary far enough out** ($S_{\max} \in [3K, 5K]$) and verify by doubling. If you do all three and use Crank–Nicolson with Rannacher smoothing, you can usually get sub-cent accuracy on a vanilla option with $\sim 100$ space points and $\sim 100$ time steps.

---

#### The Core Question

You have a PDE solver, a stability-respecting scheme, and correct boundary conditions. Your prices still don't match Black–Scholes to the precision you want, or your gamma is noisy, or your barrier prices are biased. Why? Almost always: the **grid**.

The grid is not a footnote — it is half the computation. Two grids with the same total point count $N$ can have very different errors depending on where the points are placed. Good grid design routinely gives 5–10× more accuracy at the same compute cost.

---

#### Where Discretization Error Lives — and Why That Matters

For central differences applied to `V_SS`, Taylor expansion gives the local truncation error `(ΔS)²/12 · V_SSSS(S) + O((ΔS)⁴)`. So the leading error scales like `V_SSSS · (ΔS)²`. For a vanilla call, the fourth derivative `V_SSSS` is small in the smooth tails but **huge near the strike at expiry** — that's where the kink lives. If `ΔS` is uniform, your error is concentrated near the strike no matter how many points you spend in the tails.

**Conclusion.** Spend points where curvature is high. That single insight drives almost every production grid choice.

---

#### Principle 1 — Use Log-Price

Substitute `x = ln(S/K)`. The Black–Scholes PDE transforms to a constant-coefficient equation in `x`:

$$V_t + \tfrac{1}{2}\sigma^2 V_{xx} + (r - \tfrac{1}{2}\sigma^2) V_x - r V = 0.$$

**Why this is better.**

- **Constant coefficients.** No more `σ²·S²` multiplying `V_SS`, which means the local CFL bound is uniform across the grid (no pinch at large S).
- **Stock returns are log-normal.** Equal spacing in `x` corresponds to equal **multiplicative** spacing in `S` — natural for log-normal prices.
- **Implicit clustering near the strike.** A uniform `x`-grid puts more `S`-points near `S = K` than a uniform `S`-grid does (geometric vs. arithmetic spacing).

**Example.** For `K = 100`, `σ = 0.3`, `T = 1`:
- Uniform `S` grid on `[0, 500]` with `N = 100`: spacing `ΔS = 5` everywhere.
- Uniform `x` grid on `[ln(20/100), ln(500/100)] = [−1.6, 1.6]` with `N = 100`: at `S = K = 100`, the equivalent `ΔS ≈ K·Δx ≈ 100·0.032 = 3.2` — **denser near the strike**, sparser in tails.

---

#### Principle 2 — Cluster Where Curvature Lives

Even better than uniform-in-`x` is to actively cluster points where the fourth derivative of `V` (the source of the leading truncation error) is largest. The two standard non-uniform grids are:

##### sinh-grid (Tavella–Randall)

`S_i = K + c·sinh(α₁ + (α₂ − α₁)·i/N)`, with `α₁, α₂` chosen to set the grid bounds and `c` controlling the clustering tightness. For small `i`, `sinh ≈ x` (uniform); for large `i`, `sinh` stretches out (sparse tails). Result: about half the points within `±30%` of the strike for typical equity vol.

##### Hyperbolic-tangent grid

`S_i = K·(1 + tanh(β·u_i))` with uniform `u_i ∈ [−1, 1]` and `β ∈ [3, 6]` — gives smooth, S-curve clustering symmetric around the strike.

**Practical impact.** For the same total `N`, a sinh grid gives 5–10× better accuracy on gamma at the strike than a uniform `S`-grid. If you only refine by upping `N` on a uniform grid, you waste most of those points in the deep OTM tail where the option value is essentially zero already.

##### What about American options?

The early-exercise boundary moves with time. Cluster around the strike (which is close to the exercise boundary for short maturities). For long-maturity puts where the boundary migrates substantially, consider an adaptive grid that refines around the moving boundary at each step.

##### Barrier options

Place a grid point **exactly on the barrier**. The simplest approach is a piecewise-linear $S$-grid: dense on $[K - \delta, K + \delta]$, dense on $[H - \delta, H + \delta]$, coarse elsewhere. The non-uniform-grid finite-difference formulas for $V_{SS}$ pick up an extra term but are still $O((\Delta S)^2)$-accurate when implemented carefully.

---

#### Principle 3 — Boundaries Far Enough (and Verify)

Covered in detail in 39.4. The short version:

- $S_{\max} \in [3K, 5K]$ for vanilla equity options at $\sigma \approx 0.2$–$0.4$.
- Verify by **doubling** $S_{\max}$ and checking the price at $S_0$ stays the same to within tolerance.
- Boundary truncation error decays exponentially in $\ln(S_{\max} / S_0)$.

---

#### Principle 4 — Time Grid

Time is the boring axis, but two things to know:

- For Crank–Nicolson with smooth payoffs, take $\Delta t \sim \Delta S$ (or $\Delta x$ in log-space) for balanced error.
- For payoffs with kinks (vanilla options, digitals): take **smaller** $\Delta t$ for the first 2–3 steps, then ramp up. This is essentially Rannacher smoothing.
- For path-dependent products with **discrete monitoring** (Asian, callable bonds, daily-monitored barriers): place a time grid point at every observation date. Otherwise interpolation across observation dates introduces a discretization error you cannot control.

---

#### A Concrete Comparison

European call: $S_0 = K = 100$, $\sigma = 0.25$, $r = 0.04$, $T = 1$. Black–Scholes truth: $C \approx 11.83$.

| Grid | $N$ | $C(S_0)$ | Error |
| --- | --- | --- | --- |
| Uniform $S$ on $[0, 600]$ | 100 | 11.93 | $+10$ bp |
| Uniform $S$ on $[0, 600]$ | 200 | 11.87 | $+4$ bp |
| Uniform $x$ on $[-1.8, 1.8]$ | 100 | 11.84 | $+1$ bp |
| sinh-clustered around $K$ | 100 | 11.83 | $\lt 1$ bp |

Same total $N$, very different errors — and the sinh grid gets bid-ask precision (1 bp) at $N = 100$, where the uniform $S$-grid still has a 10 bp residual.

---

#### Common Pitfalls

- **$S_{\max}$ too close.** Looks stable (refining $\Delta S$ doesn't help), but the boundary leaks. Always run the doubling test.
- **Uniform grid on a long-maturity option.** Curvature spreads out as $T$ grows, but a uniform-in-$S$ grid still wastes tail points. Switch to log-price or sinh.
- **Mixing barrier and strike refinement.** If $K$ and $H$ are close (e.g., up-and-out call with $K = 100$, $H = 120$), you need fine spacing across the whole zone; do not cluster around just one of them.
- **Time grid not aligned to observation dates.** A daily-monitored barrier needs $\Delta t = 1/252$ at minimum. Coarser time grid means the simulation can step "over" a knockout — silent bias.
- **Refining only $\Delta S$ without $\Delta t$.** For CN, error is $O((\Delta S)^2 + (\Delta t)^2)$. Refining only $\Delta S$ stops cutting error after a point because $\Delta t$ becomes the binding term. Refine both **together** (each by 2× per refinement level).

---

#### Production Recipe

For a desk-grade vanilla / American / single-barrier equity pricer:

- Log-price grid clustered around the strike (sinh transform with `α ≈ 2`), or piecewise dense around strike + barrier for barrier products.
- About 200 space points, `S_max = 5K`.
- About 200 time steps, with the first 2 steps being implicit Euler (Rannacher).
- CN for the rest, with PSOR or penalty for American constraints.
- Validate: doubling `N` and `M` should change the price by less than tolerance. Boundary value should match asymptotic form to less than tolerance.

This setup gives sub-cent accuracy for a 1-year vanilla in ~50 ms on commodity CPU.

---

#### Follow-Up Questions

- **Q**: Why is log-price better than `S`-price for FDM?
  **A**: Three reasons: constant coefficients (uniform local CFL), natural clustering near the strike (geometric vs. arithmetic spacing), and the PDE is the heat equation in disguise — well-studied and easy to discretize. The cost: at `S = 0`, log-price blows up; truncate at some small `x_min`.
- **Q**: How do you choose the clustering parameter for a sinh-grid?
  **A**: Start with `α = 2` for vol around 20–40%; increase `α` for sharply peaked gammas (short-dated, low-vol options); decrease for diffuse gammas (long-dated, high-vol). Use a convergence test: vary `α ∈ [1, 4]` at fixed `N` and pick the value that gives the smallest difference between consecutive `α` values.
- **Q**: What if I have a portfolio of options at different strikes?
  **A**: Two options. (1) Single-grid: use log-price with broader clustering covering all strikes (less efficient but simpler). (2) Strike-by-strike: re-grid around each strike (more efficient but more code). For 100 strikes on the same underlying, option 1 with `N ≈ 500` is usually faster than running option 2 a hundred times.
- **Q**: Does grid choice affect **Greeks** differently than price?
  **A**: Yes — Greeks are derivatives of the price surface, so they are **more** sensitive to grid clustering. A uniform grid that gives 1 cent price accuracy can give 5–10% gamma errors near the strike. If you care about delta/gamma (you do, for hedging), prioritize clustering at the strike **more** than for the price alone.
- **Q**: How do you grid for path-dependent products?
  **A**: Add an extra spatial dimension for the path-state variable (running average for Asian, max/min for lookback). Same FDM, but now in 2D — see ADI in 39.11. Time grid must hit every observation date.

---

#### Memory Hook

> **Three knobs** — log-price (constant coefficients), clustering (sinh around strike/barrier), boundary placement (`S_max ≈ 3K–5K`, verify by doubling).
>
> **Where the error lives** — local truncation error scales as `V_SSSS · (ΔS)²`. The fourth derivative peaks at the strike, so cluster there.
>
> **Don't refine one axis only** — for CN, refine `ΔS` and `Δt` **together**, or you stop converging at the level of the unrefined axis.
>
> **Production default** — log-price + sinh-clustered + 200×200 grid + Rannacher + boundary doubling check.

---

**Board Sketch**:
```
Local truncation error (central diff):
    err ≈ (ΔS)² · V_SSSS  / 12   (or (Δx)² · V_xxxx in log-space)

V_SSSS is huge near the strike (kink at S=K at expiry)
                      → CLUSTER POINTS THERE.

Three classical grids:
    uniform S       worst — wastes points in tails
    uniform x = ln(S/K)  better — geometric spacing in S
    sinh / tanh     best — explicit clustering around strike (or barrier)

Boundary placement:
    S_max ≈ 3K to 5K (vanilla equity, σ ≈ 0.2–0.4)
    Verify: double S_max → price at S_0 should not move > tolerance.

Time grid:
    Uniform Δt ~ Δx for balanced CN error.
    Rannacher: first 2 steps implicit (kill payoff kink).
    Path-dep: place node at every observation date.

Production:  log-price + sinh-cluster + N≈M≈200 + boundary doubling test.
```

**Difficulty**: Mid

**Deep dive**: [Ch 17, §17.1: Finite Difference Methods for PDEs](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)

**Related**: [Finite difference](#interview-finite-difference), [Convergence tests](#interview-convergence-tests), [Boundary conditions](#interview-boundary-conditions), [Barriers](#interview-barrier-numerics)

---

### 39.6 Upwind Schemes (Convection Stabilization) {#interview-upwind}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Senior |
| Deep dive | [Ch 17: FDM scheme choice](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

**60-Second Answer**:

A **convection–diffusion PDE** has both a drift term (first-order in space, like $r S V_S$ in Black–Scholes) and a diffusion term (second-order, like $\tfrac{1}{2}\sigma^2 S^2 V_{SS}$). When **drift dominates** — measured by a large local **Péclet number** $\mathrm{Pe} = |a|\Delta x / D$ where $a$ is the drift velocity and $D$ the diffusion coefficient — naïve **central** differences for the drift term lose the M-matrix property and the discrete solution can oscillate or go negative. **Upwind schemes** fix this by picking the finite-difference direction *consistent with the sign of the drift*: when drift is positive, look "upstream" (use $V_i - V_{i-1}$); when drift is negative, look "downstream" (use $V_{i+1} - V_i$). The information-theoretic intuition: in convection-dominated regions, signal travels predominantly in one direction, and the discretization should respect that. The price you pay is **numerical diffusion** — upwinding is only $O(\Delta x)$ accurate and adds an artificial diffusion term proportional to $|a| \Delta x$. For Black–Scholes this is rarely the bottleneck (diffusion dominates), but for **interest-rate PDEs**, **Heston** at extreme volatility states, and **CIR** near zero, upwinding (or some hybrid stabilization) is essential.

---

#### The Core Question

Why does central differencing — which is the obvious second-order accurate choice — sometimes produce nonsense for PDEs with a drift term? And what is the intuition for the upwind fix? Both questions come down to one fact: in convection-dominated regions, information propagates predominantly in one direction, and forcing your stencil to be symmetric is fighting the physics.

---

#### Setup — The Convection–Diffusion Model

Look at the simplest test problem: a 1D linear convection–diffusion PDE on $[0, 1]$:

$$u_t + a u_x = D u_{xx},$$

where $a$ is a constant drift (positive: rightward) and $D \gt 0$ is the diffusion coefficient. The dimensionless **Péclet number** measures their relative strength on a grid of spacing $\Delta x$:

$$\mathrm{Pe} = \frac{|a| \Delta x}{D}.$$

- $\mathrm{Pe} \ll 1$: diffusion dominates — central differences work fine.
- $\mathrm{Pe} \approx 1$: balanced.
- $\mathrm{Pe} \gg 1$: drift dominates — central differencing fails.

**For Black–Scholes in $S$-space:** $a = r S$, $D = \tfrac{1}{2}\sigma^2 S^2$, so $\mathrm{Pe} = 2 |r| \Delta S / (\sigma^2 S)$. At typical equity values ($r = 0.05$, $\sigma = 0.3$, $S = 100$, $\Delta S = 1$), $\mathrm{Pe} \approx 0.011$ — diffusion dominates, central is fine. At the upper boundary $S = 5K = 500$, $\mathrm{Pe}$ is even smaller ($\approx 0.002$) since $\mathrm{Pe} \propto 1/S$. The pinch point is at the **lower** boundary: at $S = 1$ the formula gives $\mathrm{Pe} \approx 1.1$ — uncomfortably close to the M-matrix threshold of 2 — so very near $S = 0$ on a uniform grid, upwinding can matter even for Black–Scholes. For typical at-the-money grids, though, central differencing is fine throughout the bulk.

**For interest-rate PDEs** like Hull–White or Vasicek with mean reversion of the form `κ(θ − r)`: drift is large relative to vol when `r` is far from `θ`, and the local Péclet number can easily exceed 2.

---

#### Why Central Differencing Fails for Large Péclet

Discretize the steady-state $a u_x = D u_{xx}$ with central differences:

$$a \cdot \frac{u_{i+1} - u_{i-1}}{2 \Delta x} = D \cdot \frac{u_{i+1} - 2 u_i + u_{i-1}}{(\Delta x)^2}.$$

Multiply through by $(\Delta x)^2 / D$ and define $\mathrm{Pe} = a \Delta x / D$:

$$\big(1 - \tfrac{\mathrm{Pe}}{2}\big) u_{i+1} - 2 u_i + \big(1 + \tfrac{\mathrm{Pe}}{2}\big) u_{i-1} = 0.$$

For this to be an **M-matrix** (positive diagonal, non-positive off-diagonal, monotone), we need both off-diagonal coefficients to be **non-positive after moving to the LHS** — equivalently, $1 - \mathrm{Pe}/2 \ge 0$, i.e.

$$\mathrm{Pe} \le 2.$$

**Cross that line and the discrete solution can oscillate or go negative**, even though the continuous solution is monotone. Classic textbook example: a steady plug-flow profile with $\mathrm{Pe} = 5$ and a Dirichlet jump at the inflow boundary develops "wiggles" of decreasing amplitude downstream — purely a discretization artifact, not real physics.

---

#### The Upwind Fix

Replace the central derivative for the drift term with a **one-sided** difference, biased *into the wind*:

- If `a > 0` (rightward drift): use **backward / upstream** difference, `u_x|_i ≈ (u_i − u_{i-1})/Δx`.
- If `a < 0` (leftward drift): use **forward / downstream** difference, `u_x|_i ≈ (u_{i+1} − u_i)/Δx`.

(Diffusion stays central, since it's symmetric in space.)

**Why this works.** With upwinding for `a > 0`, the discrete operator's coefficient on `u_{i-1}` becomes `−1 − Pe` and the coefficient on `u_{i+1}` stays at `−1`. Both are non-positive for **any** Péclet. The matrix is unconditionally an M-matrix. No wiggles, no negative values. **Stable for any Péclet.**

---

#### The Cost — Numerical Diffusion

There is no free lunch. Upwind is `O(Δx)` accurate, not `O((Δx)²)` — first-order vs. central's second-order. Where did the accuracy go?

Taylor-expanding the upwind formula gives `(u_i − u_{i-1})/Δx = u_x|_i − (Δx/2)·u_{xx}|_i + O((Δx)²)`. That extra `−(Δx/2)·u_{xx}` term is a fake diffusion of size `|a|·Δx/2`. Plugging it back into the PDE: upwind solves not `a·u_x = D·u_xx` but `a·u_x = (D + |a|·Δx/2)·u_xx` — a problem with **artificially boosted diffusion**.

So upwind doesn't just discretize $a u_x = D u_{xx}$; it actually solves $a u_x = (D + \tfrac{|a| \Delta x}{2}) u_{xx}$ — a problem with **artificially boosted diffusion**.

**Practical effect:** sharp features (barriers, payoff kinks, knockouts) get **smeared**. A discontinuous payoff that should be a step function looks instead like a smooth ramp of width `~√(T·|a|·Δx)` around the kink. For a 1-year Black–Scholes problem with `a = rS = 5`, `Δx = 1`, that smearing is ~2 stock units — usually a non-issue, but for a tightly-spec'd barrier it can matter.

---

#### When Upwind Helps vs. Hurts

| Problem | Recommendation |
| --- | --- |
| Black–Scholes vanilla, vol ≥ 15% | Central differences; Péclet ≪ 2 everywhere. |
| Black–Scholes with very low vol, very large rate | Check Péclet at S near zero; upwind locally if needed. |
| Hull–White / short-rate PDEs with strong mean reversion | Upwind the drift; central everywhere fails. |
| CIR near zero | Diffusion vanishes at zero; need upwind + careful boundary treatment. |
| Heston at very low or very high vol states | Upwind in the variance dimension; cross-derivatives need extra care. |
| Sharp barrier, tight grid | Don't upwind through the barrier — smearing biases the price. Refine grid instead. |

The **right answer is not "always upwind" or "never upwind"**, but rather **"upwind locally where local Péclet > 2, central elsewhere"**. This is sometimes called a **hybrid scheme** (e.g., **exponential fitting**, **Il'in scheme**) — it switches automatically based on the local Péclet number.

---

#### Higher-Order Upwind Variants

If you want stability *and* better than first-order accuracy:

##### Second-order upwind (donor-cell limit)

For `a > 0`: `u_x|_i ≈ (3u_i − 4u_{i-1} + u_{i-2}) / (2·Δx)`. This is `O((Δx)²)` accurate but uses three upstream points. M-matrix property is conditional but often satisfied.

##### TVD / flux-limited schemes

Total Variation Diminishing schemes (Van Leer, MinMod, Superbee) use a **flux limiter** that switches between high-order central and first-order upwind based on the local solution smoothness. Result: second-order accuracy in smooth regions, no oscillations near discontinuities. Standard in CFD; less common in finance but useful for sharp-barrier PDEs.

##### Exponential fitting (Il'in scheme)

The discretization coefficients are chosen so the scheme is exact for a particular exponential test solution of the PDE. It interpolates between central (low Péclet) and upwind (high Péclet). Sleeker than a hard switch but more code.

---

#### Worked Sanity Check — A Toy Convection-Dominated Problem

Steady-state $a u_x = D u_{xx}$ on $[0, 1]$ with $u(0) = 0$, $u(1) = 1$, $\mathrm{Pe} = 50$ on a 20-point grid.

| Scheme | Output | Comment |
| --- | --- | --- |
| Central | $u_i$ oscillates $\pm 1$ across nodes; $u(0.5) = -0.4$ (!) | Not an M-matrix |
| Upwind | $u_i$ smoothly rises from 0 to 1, slope wrong by $\sim$ 20% near $x = 1$ | Stable, biased |
| Exponential-fit | $u_i$ matches exact exponential solution to 4 decimals | Best of both |

The exact solution is the boundary layer $u(x) = (e^{a x / D} - 1) / (e^{a/D} - 1)$ — concentrated near $x = 1$. Central is unusable; upwind is usable but smeared; exponential-fit is correct.

---

#### Follow-Up Questions

- **Q**: When does Black–Scholes need upwinding?
  **A**: Almost never for typical equity options (vol ≥ 15%), because Péclet `~2|r|·ΔS/(σ²·S) ≪ 2` at all reasonable grid spacings. Exceptions: very low-vol problems (e.g., FX with `σ ≈ 5%` and large rate differential), and the boundary regions where the diffusion vanishes or the absolute drift is large.
- **Q**: Why is upwind only first-order?
  **A**: A one-sided difference samples the function at only one nearby point, so the Taylor expansion error starts at `u_xx · Δx/2` — a first-order term. Central uses two points symmetrically; the symmetric error cancels, so the next term is `u_xxx · (Δx)²/6` — second-order.
- **Q**: What's a TVD scheme and when do you need one?
  **A**: TVD = Total Variation Diminishing — a class of high-order upwind schemes that switch to first-order upwind only near discontinuities (using a **flux limiter**), keeping second-order accuracy in smooth regions. Use them for sharp-front problems (barriers, digitals) where you can't afford the smearing of pure upwind but need stability. Common limiters: MinMod (most diffusive, robust), Superbee (least diffusive, can clip), Van Leer (compromise).
- **Q**: How do you implement upwind alongside CN?
  **A**: Discretize the drift term with upwind (one-sided), the diffusion term with central. Plug both into the CN formula (averaging the spatial operator at the two time levels). Result: a tridiagonal system that's stable for any Péclet and any time step, but only first-order accurate in space because of the upwind step.
- **Q**: Does upwinding break the put-call parity in your discrete pricer?
  **A**: It can, by introducing different numerical-diffusion biases on the call and put grids. If you price both via the same upwind scheme on the same grid, the parity bias is small (cancels in `C − P`). But mixing central-on-put with upwind-on-call breaks parity at the discretization-error level — a common source of confusion in heterogeneous code bases.

---

#### Memory Hook

> **The diagnosis** — when local Péclet `|a|·Δx/D > 2`, central differencing loses the M-matrix property and the discrete solution oscillates.
>
> **The fix** — bias the drift's stencil "into the wind": use `u_i − u_{i-1}` when `a > 0`, `u_{i+1} − u_i` when `a < 0`.
>
> **The cost** — first-order accuracy and an artificial diffusion of size `|a|·Δx/2`. Smears sharp features.
>
> **In finance** — Black–Scholes rarely needs it; interest-rate and Heston PDEs sometimes do; a hybrid (upwind only where Péclet > 2) is the production sweet spot.

---

**Board Sketch**:
```
Convection–diffusion: u_t + a·u_x = D·u_xx
Local Péclet: Pe = |a|Δx / D

Central diff:  u_x ≈ (u_{i+1} − u_{i−1}) / (2Δx)
   M-matrix only if Pe ≤ 2.  Else oscillations.

Upwind diff (a > 0):  u_x ≈ (u_i − u_{i−1}) / Δx     ← BACKWARD / upstream
Upwind diff (a < 0):  u_x ≈ (u_{i+1} − u_i) / Δx     ← FORWARD / downstream
   M-matrix for ANY Pe.  But only O(Δx) accurate
   → adds artificial diffusion |a|Δx/2.

Equivalent PDE solved by upwind:
   a·u_x = (D + |a|Δx/2)·u_xx     (boosted diffusion)

Hybrid scheme (production sweet spot):
   if local Pe ≤ 2:  use central (O(Δx²))
   else:             use upwind (O(Δx))   or exponential-fit / TVD.
```

**Difficulty**: Senior (numerical analysis)

**Deep dive**: [Ch 17: FDM scheme choice](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [Finite difference](#interview-finite-difference), [Grid design](#interview-fd-grid), [Crank–Nicolson](#interview-crank-nicolson)

---

### 39.7 Rannacher Smoothing (Kinked Payoffs) {#interview-rannacher}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Senior |
| Deep dive | [Ch 17: CN + Rannacher](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

**60-Second Answer**:

Crank–Nicolson is unconditionally stable but **non-dissipative**: its amplification factor satisfies $|g_{\text{CN}}| \to 1$ as the wave number grows, so high-frequency modes are preserved indefinitely without damping. That's a feature for smooth problems, but a bug for the **kinked terminal payoff** of a vanilla option, where the discontinuity in the second derivative ($\delta$-function gamma at the strike) injects high-frequency content into the discrete solution. Result: the price near the strike **oscillates** for the first few time steps before diffusion smooths it out — and Greeks (especially $\Gamma$ and $\Theta$) can be visibly wrong even after the price settles. **Rannacher smoothing** fixes this by replacing the first **CN step with two fully-implicit Euler half-steps** (each of size $\Delta t/2$) — and the original 1984 prescription extends to four such half-steps replacing the first two CN steps. This exploits the fact that implicit Euler is **strongly dissipative** ($|g_{\text{IE}}| \to 0$ for high modes). After this warm-up, the high-frequency junk is dead, and you switch back to CN for the rest. **Cost**: essentially zero (2–4 extra implicit substeps out of $\sim 100$). **Benefit**: oscillations gone, $O((\Delta t)^2)$ global accuracy preserved.

---

#### The Core Question

Crank–Nicolson is supposed to be the gold standard. Why does it produce nonsense near the strike right after $t = T$? And why do two implicit steps fix it without breaking the second-order accuracy?

The answer requires looking carefully at *which* modes the schemes amplify or damp, and noticing that a kinked payoff has lots of high-frequency content that CN cannot kill.

---

#### The Setup — A Kinked Terminal Condition

A European call's payoff is

$$\Phi(S) = \max(S - K, 0).$$

Mathematically smooth except at $S = K$, where:

- $\Phi$ is continuous (good).
- $\Phi'$ has a **jump** from 0 to 1 at the strike.
- $\Phi''$ is a **Dirac delta** at the strike — infinite curvature concentrated at one point.

When you Fourier-decompose this payoff on the grid, the coefficients of high-frequency modes decay only like $1/k^2$ — algebraic, dictated by the jump in $\Phi'$ — vs. exponentially fast for a smooth function. (A digital payoff, with a jump in $\Phi$ itself, would decay even more slowly, like $1/k$.) **There's a lot of high-frequency content concentrated at the strike.**

The PDE solution at $t \lt T$ is smooth (the heat equation diffuses the kink), but the *discrete* solution must somehow get from the kink at $t = T$ to a smooth profile at $t \lt T$ — and how it does that depends on the scheme's high-frequency behavior.

---

#### Comparing Amplification Factors

For each scheme, plot $g(k)$ as a function of $\xi := k \Delta x$ (so $\xi$ runs from $0$ to $\pi$):

| Scheme | `g(ξ)` | `g` at low `ξ` | `g` at `ξ = π` (Nyquist) |
| --- | --- | --- | --- |
| Explicit Euler | `1 − 4r·sin²(ξ/2)` | → 1 | `1 − 4r` (unstable for `r > ½`) |
| Implicit Euler | `1/(1 + 4r·sin²(ξ/2))` | → 1 | `1/(1 + 4r) → 0` as `r → ∞` — **strong damping** |
| Crank–Nicolson | `(1 − 2r·sin²)/(1 + 2r·sin²)` | → 1 | `(1 − 2r)/(1 + 2r) → −1` — **no damping** |

The decisive difference is at $\xi = \pi$:

- **Implicit Euler** sends high-frequency modes to zero (strong damping). Good for kinks.
- **Crank–Nicolson** sends them to $-1$. Magnitude is preserved; sign flips each step → **oscillation**.

That's the source of CN ringing: high-frequency modes injected by the kink survive, oscillating between $+$ and $-$ each step.

---

#### Why Two Implicit Steps Are Enough

Take two implicit Euler half-steps (each of size `Δt/2`) at the start. The single-step Nyquist amplification is `1/(1+2r)`; squared, it's `1/(1+2r)²`. For a typical CN time step with `r ≈ 50` (e.g. `Δt = Δx` on a normalized grid), that's about `1/2500 = 4×10⁻⁴`. After two half-steps, the highest-frequency content is reduced by a factor of ~2500. **Effectively annihilated.**

Lower-frequency content (which carries the actual smooth price profile) is barely touched — implicit Euler's `g` is close to 1 at moderate `ξ`. After the smoothing phase, switch to CN; the solution is now smooth, no more kink content for CN to amplify, and second-order accuracy is recovered from step 3 onward.

---

#### Variants of Rannacher Smoothing

The "two implicit steps" prescription has several common variants. They all do the same thing — kill high-frequency modes — but trade off accuracy and code complexity.

| Variant | Recipe | Notes |
| --- | --- | --- |
| **Original Rannacher (1984)** | 4 implicit Euler **half-steps** (each of size `Δt/2`, replacing the first 2 CN steps) | Most aggressive smoothing; most accurate; standard in papers |
| **Standard production** | 2 implicit Euler **half-steps** (each of size `Δt/2`, replacing the first CN step) | Cheaper, nearly as effective |
| **Fully implicit warm-up** | 2 full-size implicit Euler steps (size `Δt`) before CN | Simplest; slightly less accurate due to coarser warm-up |
| **Doubled-CN** | One step of CN with `Δt/2`, twice (instead of one `Δt` step) | Marginal improvement; not really Rannacher; rarely used |

The textbook "Rannacher" usually refers to the 4-half-steps version, but in practice the 2-half-steps and 2-full-implicit variants are most common.

---

#### When Do You Need Rannacher?

| Payoff smoothness | Need Rannacher? |
| --- | --- |
| Vanilla call/put (kinked first derivative) | **Yes** — visible oscillations otherwise |
| Digital / cash-or-nothing (jump in payoff) | **Yes** — even worse oscillations |
| Asian (smooth function of average) | Usually no, unless the conditional payoff is non-smooth |
| Barrier (kink + boundary discontinuity at H) | **Yes** — also place a grid point at H |
| Power option (smooth payoff) | No |
| Smoothed payoff (your own pre-smoothing) | No |

A useful diagnostic: plot the option value near the strike at the first few time steps `t = T − Δt, T − 2Δt, …`. Without Rannacher, you see oscillations of amplitude ~1 cent for a couple of steps before they damp. With Rannacher, the price is monotone in `S` from step 1.

---

#### Worked Example — Vanilla Call Without and With Rannacher

European call, `K = 100`, `σ = 0.3`, `r = 0.05`, `T = 1`. Grid `N = 100` in `S`, `M = 50` in time. Black–Scholes truth: `C(100, 0) = 14.231`.

| Scheme | Price `C(100, 0)` | Gamma | Comment |
| --- | --- | --- | --- |
| CN, no smoothing | 14.231 | 0.0089 | Price OK; gamma noisy because second-difference samples oscillating values |
| CN + 2 implicit half-steps | 14.231 | 0.0127 | Matches BS gamma ≈ 0.01265 |
| CN + 4 implicit half-steps (original Rannacher) | 14.231 | 0.0127 | Same as above for smooth-enough strikes |
| Implicit Euler (no CN) | 14.235 | 0.0125 | Slightly under-shoots BS gamma, but no oscillations |

Note: the **price** is fine without Rannacher, but the **gamma** is wrong by 30% — exactly because the discrete second derivative samples the oscillating high-frequency content. **Hedgers using un-Rannacher'd CN gamma get wrong delta-hedges near the strike.** This is the production motivation.



---

#### Implementation — Pseudocode

```
def rannacher_step(V, Δt_full):
    # One Δt of implicit Euler split into two half-steps of size Δt/2
    V = solve_implicit(V, Δt_full / 2)
    V = solve_implicit(V, Δt_full / 2)
    return V

def time_march(V_terminal, M_steps, Δt):
    V = V_terminal.copy()
    # First two CN steps replaced by 4 implicit half-steps (original Rannacher)
    V = rannacher_step(V, Δt)
    V = rannacher_step(V, Δt)
    # Remaining steps: standard CN
    for n in range(2, M_steps):
        V = solve_CN(V, Δt)
    return V
```

The first two "CN" steps each cost the same as one CN step (a tridiagonal solve), so total cost increase is exactly **two extra solves**. Out of typically 50–200 total steps, this is invisible in wall time.

---

#### Why Not Just Use Implicit Everywhere?

Tempting question. The answer: implicit Euler is *too* dissipative. It damps not only the kink-induced high-frequency junk, but also legitimate moderate-frequency content that carries the smooth price profile. Result: implicit Euler is only $O(\Delta t)$ accurate, so you'd need 10× more time steps for the same accuracy as CN.

Rannacher gives you the best of both worlds: implicit's strong damping for two steps (kills the kink), then CN's second-order accuracy for the rest (preserves the smooth signal).

---

#### Connection to Spectral Theory

The deep reason Rannacher works lies in the **spectrum of the discrete operator**. Implicit Euler's amplification $g(\lambda) = 1 / (1 - \Delta t \lambda)$ for an eigenvalue $\lambda \lt 0$ goes to **zero** as $|\lambda| \to \infty$ — strong damping of high modes. CN's $g(\lambda) = (1 + \tfrac{1}{2}\Delta t \lambda)/(1 - \tfrac{1}{2}\Delta t \lambda)$ goes to $-1$ — no damping. By alternating between the two (or starting with two implicit steps), you get **L-stability** (strong damping of high modes) for the early steps and **A-stability** (no amplification) for the rest. This is a special case of **Lawson schemes** in numerical ODE/PDE theory.

---

#### Follow-Up Questions

- **Q**: Why two implicit steps and not one?
  **A**: One implicit step damps the highest mode by a factor `~1/(1+2r)`; two steps by `1/(1+2r)²`. With `r = O(1)` (typical CN time step), one step damps by ~1/3 — not enough; two steps by ~1/9 — visibly oscillation-free. With finer `Δt` (smaller `r`), one step might suffice but the cost of a second is negligible. Two is the safe production choice.
- **Q**: Does Rannacher hurt the global accuracy?
  **A**: Locally, yes — the two implicit steps are only first-order, while CN is second-order. But that's only **two steps**. After that, CN takes over and the global error rate is still second-order — the implicit-step error contributes `O(Δt · Δt/T) = O((Δt)²)` to the total. So global accuracy is preserved.
- **Q**: Can you use Rannacher with non-vanilla payoffs?
  **A**: Yes — it's a generic kink-killer. For digitals (where the payoff itself is discontinuous), use a more aggressive variant — e.g., subdivide the first CN step into 4 implicit Euler quarter-substeps of size `Δt/4` — or pre-smooth the payoff with a small Gaussian convolution. For Asian options with smooth payoffs, no Rannacher needed.
- **Q**: What's the relationship between Rannacher and pre-smoothing the payoff?
  **A**: Both kill high-frequency content near the kink. Pre-smoothing replaces `max(S − K, 0)` with a mollified version (convolved with a Gaussian of width `ε`), then runs CN on the smooth payoff. This works but introduces a **systematic bias** of size `O(ε²)`. Rannacher does not bias the converged price; it just changes the path to convergence.
- **Q**: How do you diagnose CN ringing in a deployed pricer?
  **A**: Three checks. (1) Plot the option value near the strike at the first 5 time steps; oscillations are visible. (2) Compute gamma at a grid of strikes; without Rannacher, gamma flips sign for moneynesses near 0. (3) Compare CN-only vs CN+Rannacher prices: vanilla call price difference should be tiny (`< 0.01`), gamma difference can be 30–50% near strike. If the gamma difference is large, CN is ringing.

---

#### Memory Hook

> **The diagnosis** — CN's amplification at the Nyquist frequency `ξ = π` is `−1` (no damping; sign-flipping). High-frequency content from the payoff kink survives → oscillates near the strike.
>
> **The fix** — replace the first two CN steps with two implicit Euler steps. Implicit's amplification at `ξ = π` is `~1/(1+4r)² → 0` — kills the high modes in two steps.
>
> **The free lunch** — global second-order accuracy is preserved (only two steps lose to `O(Δt)`, contributing `O((Δt)²)` overall).
>
> **Production sign** — if your gamma is the right shape but flips sign near the strike, you're missing Rannacher.

---

**Board Sketch**:
```
Vanilla payoff:     Φ(S) = max(S − K, 0)     ← kink in Φ' at S=K (Φ'' is δ at S=K).
Fourier content:    high-frequency tail decays only like 1/k.

Amplification at Nyquist mode (ξ = π):
   Explicit Euler:   1 − 4r     (unstable if r>½)
   Implicit Euler:   1/(1 + 4r) → 0 for large r        ← strong damping (good for kink)
   Crank–Nicolson:  (1 − 2r)/(1 + 2r) → −1 for large r ← NO damping; sign-flipping

Result for CN on a kink:
   highest mode oscillates ±, ±, ±, ...  → ringing near S=K for ~5 steps.

Rannacher fix:
   step 1, 2: implicit Euler (or two half-steps)   → kills high modes (factor 1/(1+2r)² ≈ 0)
   step 3+ :  Crank–Nicolson                       → second-order accuracy on smooth solution.

Cost:         2 extra tridiag solves out of ~100. Invisible.
Benefit:      oscillations gone; gamma matches BS to first decimal.
Net order:    global O(Δt²) preserved.
```

**Difficulty**: Senior (production PDE detail)

**Deep dive**: [Ch 17: CN + Rannacher](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [Finite difference](#interview-finite-difference), [Crank–Nicolson](#interview-crank-nicolson), [Convergence tests](#interview-convergence-tests), [Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

### 39.8 Barriers: Boundary Handling and Discretization {#interview-barrier-numerics}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P8 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 17, §17.2.6: Brownian-Bridge Corrections for Barriers](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-6-brownian-bridge-corrections-for-barriers-1-2-pages) |

**60-Second Answer**:

A barrier option's payoff depends on whether the underlying *ever crosses* a level $H$ during the life of the trade. The continuous process can hit $H$ at any time — but your numerical scheme only sees the process at discrete grid points (PDE) or simulation steps (MC). **The error is asymmetric**: if you only check at grid points, you systematically *miss* crossings that happen between them, **overestimating** the value of "out" options (which survive too often) and **underestimating** the value of "in" options. Two production fixes: **(PDE)** place a grid node exactly on the barrier and impose the Dirichlet boundary $V(H, t) = 0$ (knockout) — refine the grid locally so the barrier doesn't get smeared. **(MC)** use the **Brownian-bridge correction** — between two simulated points $S_t \lt H$ and $S_{t + \Delta t} \lt H$, compute the *conditional* probability that the path crossed $H$ in between, given by

$$\mathbb{P}(\text{hit} \mid S_t, S_{t+\Delta t}) = \exp\left(-\frac{2 (b - X_t)(b - X_{t+\Delta t})}{\sigma^2 \Delta t}\right)$$

(in log-prices $X = \ln S$, with $b = \ln H$). Use it to either reject the path with that probability or to weight its payoff by the survival probability. Result: the discrete-monitoring bias collapses by 1–2 orders of magnitude, and you can use weekly time steps instead of daily without losing accuracy.

---

#### The Core Question

Barrier options have a **path-dependent payoff**: their value depends on whether the spot ever touched a barrier $H$ during the contract's life, not just on the terminal value. In continuous time, the underlying can cross $H$ at *any* moment. In discrete time (which is all your computer has), the scheme only "looks" at the price at $t_0, t_1, \ldots, t_M$. What about the gaps in between?

This gap question creates the **discrete-monitoring bias** — a systematic, often huge error that no amount of Monte Carlo paths or PDE grid points will fix unless you address it directly.

---

#### Setup — Why the Gap Matters

Two facts you must hold simultaneously:

1. **The contract spec.** A "knock-out" call typically reads as continuously monitored: if the underlying ever touches $H$ during $[0, T]$, the contract dies. Some contracts specify discrete monitoring (e.g., daily fixings at WMR 4pm London) — read the term sheet.

2. **The simulation.** Your Monte Carlo or PDE only knows $S$ at discrete times $t_0 \lt t_1 \lt \cdots \lt t_M$. Between any two simulated times, the path **does** move continuously (per Brownian motion), but you don't see it.

If the contract is *continuously monitored* but you simulate it as if it were monitored only at the grid times, you will declare paths "alive" that actually crossed $H$ between grid points. **Out** options thereby look more valuable than they really are; **in** options less.

---

#### Quantifying the Bias (Why It's Big)

For a knock-out call with $S$ near $H$, the bias of naïve discrete-time MC is

$$\text{bias} \approx \sigma \sqrt{\Delta t} \times (\text{constant depending on } S/H, \sigma\sqrt{T}).$$

The bias scales as $\sqrt{\Delta t}$ — slowly. Halving the time step only cuts the bias by $\sqrt{2}$, not by 2. So you need **enormously** small time steps to control bias by brute force.

**Concrete numbers** (up-and-out call: $S_0 = K = 100$, $H = 110$, $\sigma = 30\\%$, $T = 1$, monthly $\Delta t = 1/12$):

- Naïve MC: $C \approx 5.20$
- Brownian-bridge corrected MC: $C \approx 4.32$
- True value (PDE, continuous monitoring): $C \approx 4.31$
- **Naïve bias: 21%.** That's the difference between a winning trade and a loser.

---

#### PDE Approach — Refine + Boundary Condition

For continuous monitoring, the PDE setup is clean:

- The barrier $H$ becomes a **Dirichlet boundary** of the solution domain: $V(H, t) = 0$ (knockout).
- The solution domain shrinks: e.g., for an up-and-out call, solve on $[0, H]$ instead of $[0, S_{\max}]$.
- The barrier acts as a hard wall — paths that "would" exit the domain are killed.

**Critical implementation rules:**

1. **Place a grid node exactly on the barrier.** If $H$ falls between two grid points $S_i$ and $S_{i+1}$, you must either interpolate (introducing bias) or align the grid so $S_j = H$ for some $j$. Always do the latter.

2. **Refine near the barrier.** Local Lipschitz behavior of $V$ near $H$ means the second derivative is large there. Uniform-in-$S$ grids waste precision; cluster points around $H$ (and the strike $K$) using a non-uniform grid.

3. **Boundary at expiry.** The terminal payoff $V(S, T) = \max(S - K, 0) \cdot \mathbf{1}_{S \lt H}$ has *two* discontinuities — at $S = K$ (vanilla kink) and at $S = H$ (knockout cliff). Use Rannacher smoothing for the first 2 steps to prevent oscillations from both.

For *discrete monitoring*, augment the PDE solver: between observation dates run normal CN; at each observation date $t_k$, post-process by setting $V(S, t_k^-) = V(S, t_k^+) \cdot \mathbf{1}_{S \notin \text{barrier zone}}$. The "knockout" event happens only at the discrete observation dates.

---

#### Monte Carlo Approach — Brownian Bridge Correction

For MC, you cannot simply check $S_{t_n} \overset{?}{\ge} H$ at each step — that misses excursions between steps. The trick is to use the *conditional distribution* of Brownian motion between two known endpoints (a **Brownian bridge**) to compute the probability that the path crossed the barrier in the gap.

##### The Formula (proved via reflection principle)

Working in log-prices $X_t = \ln S_t$ with $X$ approximately Brownian motion locally, given $X_{t}$ and $X_{t + \Delta t}$ both below the barrier $b = \ln H$, the conditional probability that the maximum exceeded $b$ in the interval is

$$\mathbb{P}\left(\max_{t \le s \le t + \Delta t} X_s \ge b \mid X_t, X_{t+\Delta t}\right) = \exp\left(-\frac{2 (b - X_t)(b - X_{t+\Delta t})}{\sigma^2 \Delta t}\right).$$

Read it carefully:

- If both endpoints are far from the barrier — $b - X_t$ and $b - X_{t+\Delta t}$ both large — the exponent is very negative and the probability is near 0. Sensible.
- If one endpoint is close to the barrier (say $X_{t+\Delta t} \approx b$), the probability of crossing in the interval rises toward $1/2$. Also sensible.
- The formula assumes constant volatility on $[t, t + \Delta t]$ — fine for log-GBM with large enough $\Delta t$.

##### Two Implementations

**(1) Rejection sampling.** At each step, draw a uniform $U \in [0, 1]$. If $U \lt \mathbb{P}(\text{hit})$, declare the path knocked out and pay zero. Otherwise continue.

```
for each MC path:
    for n in 0..M-1:
        sample S[n+1] | S[n]
        if S[n+1] >= H:
            knocked = True; break
        else:
            p = exp(-2*(log(H)-log(S[n]))*(log(H)-log(S[n+1])) / (sigma**2 * dt))
            if U < p:
                knocked = True; break
    payoff = max(S[M] - K, 0) if not knocked else 0
```

This is unbiased but increases variance because the random rejection adds noise.

**(2) Survival-probability weighting.** Instead of randomly rejecting, multiply the path's payoff by the cumulative survival probability:

$$w_{\text{path}} = \prod_{n=0}^{M-1} \big(1 - \mathbb{P}(\text{hit on } [t_n, t_{n+1}])\big).$$

```
for each MC path:
    survival = 1.0
    for n in 0..M-1:
        sample S[n+1] | S[n]
        if S[n+1] >= H:
            survival = 0; break
        survival *= 1 - exp(-2*(log(H)-log(S[n]))*(log(H)-log(S[n+1])) / (sigma**2 * dt))
    weighted_payoff = survival * max(S[M] - K, 0)
```

This is also unbiased and has **lower variance** because there's no random rejection. It's the production-standard approach.

##### The Speedup You Get

| Monitoring | Naïve MC | + Brownian Bridge | Truth |
| --- | --- | --- | --- |
| Annual (1 step) | 35.2 | 22.8 | 22.2 |
| Quarterly | 30.2 | 22.5 | 22.2 |
| Monthly | 28.5 | 22.3 | 22.2 |
| Weekly | 25.1 | 22.2 | 22.2 |
| Daily | 23.1 | 22.18 | 22.15 |

Without the bridge, even **daily** simulation has a $\sim 5\\%$ bias. With the bridge, **monthly** simulation is already within 1%. **Bridge correction = 7× cheaper computation for the same accuracy.**

---

#### Sign Conventions — Up vs. Down, In vs. Out

Four flavors:

| Type | Knock event | Conv. for barrier formula |
| --- | --- | --- |
| **Up-and-out** call/put | Knocks out if $S$ ever $\ge H$ from below | Use $b - X$ as written; bridge formula gives $\mathbb{P}(\text{hit from below})$ |
| **Down-and-out** call/put | Knocks out if $S$ ever $\le H$ from above | Use $X - b$ in the formula |
| **Up-and-in** call/put | Activates if $S$ ever $\ge H$ from below | $V_{\text{up-in}} + V_{\text{up-out}} = V_{\text{vanilla}}$ (in–out parity) |
| **Down-and-in** call/put | Activates if $S$ ever $\le H$ from above | Same parity, mirrored |

**In–out parity** is your friend: price the easier "out" version + the vanilla, subtract for the "in". One bridge implementation suffices.

---

#### Common Pitfalls

- **Mixing monitoring conventions.** Term sheet says "continuous monitoring," your MC checks daily — silent bias. Always read the spec, and if continuous, use the bridge. If discrete, simulate exactly at the monitoring dates.
- **Forgetting the bridge correction at one step.** The probability product is multiplicative — missing one step reintroduces the leak.
- **Using the bridge formula for double barriers.** Not directly applicable; need a more complex formula (multiple-reflection principle). For double barriers, refine the time grid heavily *and* combine with bridge corrections per barrier sequentially.
- **Bridge with non-constant $\sigma$ (local vol, Heston).** The exact formula is for constant vol. Approximate by using a local $\sigma$ estimate; bias grows with $\sigma'(S)$ at the barrier.
- **Greeks of barrier options.** Bumping $H$ or $S$ can flip a path's barrier-hit status discontinuously, killing pathwise estimators. Use **smoothed bumping** (replace the indicator with a steep sigmoid) or **likelihood-ratio** for the barrier sensitivity.

---

#### Worked Sanity Check — Up-and-Out Call

$S_0 = 100$, $K = 100$, $H = 120$, $\sigma = 0.3$, $r = 0.05$, $T = 0.5$, $N = 10{,}000$ paths.

| Method | Result | Std error | Wall time |
| --- | --- | --- | --- |
| Closed form (continuous, GBM) | 4.142 | — | 0 |
| MC, daily, naïve | 4.567 | 0.04 | 1× |
| MC, daily, with bridge | 4.143 | 0.03 | 1.05× |
| MC, weekly, naïve | 5.013 | 0.04 | 0.2× |
| MC, weekly, with bridge | 4.140 | 0.03 | 0.21× |

Bridge correction is essentially free in compute (~5% slower) and **fixes** an 11% pricing bias on the daily naïve run. On the weekly run it removes a 21% bias — turning a useless approximation into a production-quality estimate.

---

#### Follow-Up Questions

- **Q**: Why is the discrete-monitoring bias asymmetric (overestimates out, underestimates in)?
  **A**: Out options pay if the path **survives** (never hits $H$). Naïve discrete monitoring undercounts hits → overestimates survival → overprices out. In options pay if the path hits → naïve discrete monitoring undercounts hits → underestimates "in"-ness → underprices in. The total naïve in + out price still equals vanilla via in–out parity — the **individual** prices are biased, but the sum is not. (Useful sanity check.)
- **Q**: When does Brownian bridge fail?
  **A**: Three cases. (1) Non-constant volatility (local vol, stochastic vol) — formula assumes constant $\sigma$, biases grow when $\sigma$ varies sharply near $H$. Mitigation: use $\sigma(S^\ast)$ at the bridge midpoint $S^\ast = \tfrac{1}{2}(S_t + S_{t+\Delta t})$. (2) Double barriers — single-bridge formula doesn't capture inter-barrier dynamics; use sequential bridges per barrier. (3) Discrete-monitoring contracts — bridge over-corrects (you must check exactly at monitoring dates, not in between).
- **Q**: How do you handle Greeks for barrier options?
  **A**: Three options. (a) Pathwise + smoothed bumping: replace $\mathbf{1}\\{S \ge H\\}$ with a sigmoid of width $\epsilon$, take pathwise derivative, take $\epsilon \to 0$ in post-processing. (b) Likelihood-ratio for the barrier sensitivity. (c) PDE: read $\Delta = V_S$ and $\Gamma = V_{SS}$ off the grid by finite differences — automatic, accurate, includes barrier effects naturally.
- **Q**: Why place a grid point *exactly* on the barrier in PDE?
  **A**: If $H$ falls between $S_i$ and $S_{i+1}$, the boundary condition $V(H, t) = 0$ has to be interpolated — but linear interpolation between $V_i$ and $V_{i+1}$ doesn't capture the kink that $V$ has at $H$. The discrete value $V_j$ at the wrong-side grid point gets pulled toward the (incorrect) interpolated value, biasing the price near the barrier by amounts that scale with the local grid spacing — typically $O(\Delta S)$, ruining your $O((\Delta S)^2)$ scheme.
- **Q**: What's the relationship between bridge correction and pricing barriers via Laplace inversion?
  **A**: Both exploit the **distribution of the maximum** of Brownian motion. Bridge gives the exact conditional first-passage probability over a small interval; Laplace methods give the unconditional first-passage distribution over $[0, T]$ analytically. For piecewise-constant $\sigma$ and continuous monitoring, Laplace + closed form is exact and fastest. Bridge is the right tool for stochastic vol or local vol where Laplace doesn't close.

---

#### Memory Hook

> **The pathology** — discrete simulation misses excursions between grid points; out options biased high, in biased low.
>
> **PDE recipe** — barrier = Dirichlet boundary $V(H, t) = 0$; **place a grid point at $H$**; refine locally; Rannacher for the kink.
>
> **MC recipe** — Brownian bridge correction: $p_{\text{hit}} = \exp\big(-\tfrac{2(b - X_t)(b - X_{t+\Delta t})}{\sigma^2 \Delta t}\big)$; multiply path payoff by $\prod (1 - p_{\text{hit}})$.
>
> **In–out parity** — $V_{\text{in}} + V_{\text{out}} = V_{\text{vanilla}}$ — always sanity-check this in your code.

---

**Board Sketch**:
```
Path-dependence: payoff depends on  M = max_{0≤s≤T} S_s  (or min).
Continuous-monitoring contract:  M = sup over a continuum.
Numerical scheme:  only sees S at discrete times t_0, t_1, …, t_M.
                   ⟹  systematic bias.

PDE for continuous monitoring (up-and-out call, barrier H):
   solve on [0, H] (not [0, S_max]).
   boundary:  V(H, t) = 0   (Dirichlet, knockout).
   GRID: place a node exactly at S = H. Cluster nearby.
   Time: Rannacher smoothing for the kink.

MC with Brownian bridge correction:
   between S_t < H and S_{t+Δt} < H:
     P(hit in (t, t+Δt) | endpoints) = exp(−2(b−X_t)(b−X_{t+Δt})/(σ²Δt))
     X = ln S,  b = ln H

   Survival weighting:  w_path = ∏_n (1 − p_hit,n)
   Payoff:               weighted_payoff = w_path · max(S_T − K, 0)

Bias scaling:
   naïve MC:        O(√Δt)        slow convergence
   MC + bridge:     O(Δt)         fast convergence

Pitfall checklist:
   monitoring spec (continuous vs discrete)?
   grid node at H?
   sigmoid bumps for Greeks?
   in–out parity holds in your code?
```

**Difficulty**: Senior

**Deep dive**: [Ch 17, §17.2.6: Brownian-Bridge Corrections for Barriers](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-6-brownian-bridge-corrections-for-barriers-1-2-pages)

**Related**: [Barrier options](ch41_interview_american_exotics.md#interview-barrier-options), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Boundary conditions](#interview-boundary-conditions), [Grid design](#interview-fd-grid)

---

### 39.9 Richardson Extrapolation {#interview-richardson}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 17: FDM scheme choice](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

**60-Second Answer**:

**Richardson extrapolation** is a free accuracy boost: take two approximations $A(h)$ and $A(h/2)$ at different step sizes, combine them with the right weights, and the leading-order error term **cancels exactly**. If $A(h) = A_{\text{exact}} + C h^p + O(h^{p+1})$ — that is, the scheme is order-$p$ — then

$$A_{\text{Richardson}} = \frac{2^p \cdot A(h/2) - A(h)}{2^p - 1} = A_{\text{exact}} + O(h^{p+1}).$$

You just bumped a $p$-th order method to $(p+1)$-th order at the cost of running it twice. For a Crank–Nicolson PDE solve ($p = 2$), one Richardson step turns 1-cent accuracy into sub-tenth-of-a-cent accuracy without changing the code. The catch: it only works if your base estimator has a **clean leading error term** with a *known* exponent $p$. If you don't know $p$, or your error has fractional/log corrections (boundary effects, kinks, Monte Carlo noise), Richardson can amplify the residual instead of canceling it. Always check that the convergence rate is what you think it is **before** extrapolating.

---

#### The Core Question

You have a numerical method with a known order of convergence $p$ — say, Crank–Nicolson with $p = 2$. Refining the step size $h$ by 2 cuts the error by $4$. That's nice, but doubling the work to halve the error is expensive. Can you do better?

**Yes.** If the error has a clean leading-order form $C h^p + O(h^{p+1})$, you can run the method *twice* (once at $h$, once at $h/2$) and **algebraically eliminate** $C h^p$. The result has error $O(h^{p+1})$ — one full order better than what you started with. This is **Richardson extrapolation**, named after Lewis Fry Richardson (the same one who tried to forecast the weather with hand calculations in 1922).

---

#### The Derivation (One Line of Algebra)

Assume the numerical method satisfies the **error expansion**

$$A(h) = A^\ast + C \cdot h^p + O(h^{p+1}),$$

where $A^\ast$ is the true value, $p$ is the known order of convergence, and $C$ is some unknown constant.

Apply at two step sizes, $h$ and $h/2$:

$$A(h) = A^\ast + C h^p + O(h^{p+1}),$$

$$A(h/2) = A^\ast + C (h/2)^p + O(h^{p+1}) = A^\ast + \frac{C h^p}{2^p} + O(h^{p+1}).$$

Multiply the second equation by $2^p$, then subtract the first:

$$2^p A(h/2) - A(h) = (2^p - 1) A^\ast + O(h^{p+1}).$$

Solve for $A^\ast$:

$$A_{\text{Richardson}} := \frac{2^p A(h/2) - A(h)}{2^p - 1} = A^\ast + O(h^{p+1}).$$

That's it. The leading $h^p$ error has been eliminated by **algebra**, not by running the method on a finer grid.

---

#### Specific Cases

| Method | Order $p$ | Richardson formula |
| --- | --- | --- |
| Trapezoidal rule (numerical integration) | 2 | $(4 A(h/2) - A(h)) / 3$ |
| Crank–Nicolson (PDE) | 2 | $(4 A(h/2) - A(h)) / 3$ |
| Implicit Euler / Explicit Euler | 1 | $2 A(h/2) - A(h)$ |
| Euler–Maruyama (SDE strong) | $\tfrac{1}{2}$ | $(\sqrt{2} A(h/2) - A(h)) / (\sqrt{2} - 1)$ |
| Milstein (SDE weak) | 1 | $2 A(h/2) - A(h)$ |
| Simpson's rule | 4 | $(16 A(h/2) - A(h)) / 15$ |

**Recurrence connection (Romberg integration).** Iterating Richardson on a sequence of step sizes $h, h/2, h/4, \ldots$ gives a tableau with each column killing one more error term. After $k$ levels, the error is $O(h^{p + k})$. This is the **Romberg integration** algorithm — trapezoidal rule + iterated Richardson can match Simpson's rule and beyond.

---

#### Worked Example — Crank–Nicolson on a Vanilla Call

European call: $S_0 = K = 100$, $\sigma = 0.3$, $r = 0.05$, $T = 1$. Black–Scholes truth: $C^\ast = 14.231$.

Run Crank–Nicolson with two grid resolutions:

| $\Delta t$ | $C(\Delta t)$ | Error |
| --- | --- | --- |
| $0.02$ ($M = 50$) | 14.246 | $+0.015$ |
| $0.01$ ($M = 100$) | 14.235 | $+0.004$ |

Notice: refining $\Delta t$ by 2 cut the error by $\sim 4$ — confirms $p = 2$. Apply Richardson:

$$C_{\text{Rich}} = \frac{4 \cdot 14.235 - 14.246}{3} = \frac{56.94 - 14.246}{3} = \frac{42.694}{3} = 14.231.$$

**Exact match to truth, to 4 decimals.** With two CN runs you've achieved an accuracy that pure CN at the smaller $\Delta t$ would have needed $\Delta t = 0.0025$ (4× more work) to reach.

**Cost analysis.** $A(h)$ run takes $T_{\text{coarse}}$. $A(h/2)$ takes $\approx 2 T_{\text{coarse}}$. Total Richardson cost: $3 T_{\text{coarse}}$, and the result is third-order accurate. Pure CN at any single step size is only second-order, so Richardson buys you an extra order of accuracy for the price of one additional run — and iterated Richardson (Romberg) extracts further orders from the same tableau.

---

#### Why It Sometimes Fails

The proof assumes a **clean error expansion** $A(h) = A^\ast + C h^p + O(h^{p+1})$. Things that break this:

1. **Wrong $p$.** If your estimate of $p$ is off — say, the method is nominally $O(h^2)$ but is degraded to $O(h)$ by a boundary or kink — Richardson gives a worse answer than the unextrapolated $A(h/2)$. Always **measure** $p$ via $\log_2(|A(h) - A(h/2)| / |A(h/2) - A(h/4)|)$ on three resolutions before extrapolating.
2. **Logarithmic terms.** Some schemes have errors like $C h^p \log(h)$. Richardson assuming pure $h^p$ doesn't kill it; need a more elaborate extrapolation.
3. **Stochastic noise.** For Monte Carlo, $A(h) = A^\ast + \text{bias}(h) + \text{noise}/\sqrt{N}$. Richardson cancels the bias but the noise is *amplified* — the linear combination $\big(2^p A(h/2) - A(h)\big) / (2^p - 1)$ has variance roughly $(2^{2p} + 1)/(2^p - 1)^2$ times the variance of the constituents. For $p = 1$, that's $5$. Always pair Richardson MC with **common random numbers** so the noise correlates and partly cancels.
4. **Discontinuous payoffs.** Vanilla payoffs have $C^0$ but not $C^2$ data, which can give convergence rates lower than the theoretical scheme order. Pre-smooth the payoff or measure $p$ empirically.
5. **Boundary errors dominating.** If your $S_{\max}$ truncation contributes a non-vanishing error, Richardson at $\Delta S$ can't cancel it. Push $S_{\max}$ first.

---

#### Practical Recipe — Iterated Richardson (Romberg Tableau)

For PDE/quadrature with smooth data and a known order $p$, build the tableau

$$T_{i, 0} = A(h_i), \quad T_{i, k} = \frac{2^{p+k-1} \cdot T_{i, k-1} - T_{i-1, k-1}}{2^{p+k-1} - 1}.$$

Each column $k$ gives error $O(h^{p+k})$.

```
T(0, 0) = A(h)
T(1, 0) = A(h/2)
T(2, 0) = A(h/4)
T(3, 0) = A(h/8)

T(1, 1) = Richardson(T(1,0), T(0,0))   →  O(h^{p+1})
T(2, 1) = Richardson(T(2,0), T(1,0))   →  O(h^{p+1})
T(3, 1) = Richardson(T(3,0), T(2,0))   →  O(h^{p+1})

T(2, 2) = Richardson(T(2,1), T(1,1))   →  O(h^{p+2})
T(3, 2) = Richardson(T(3,1), T(2,1))   →  O(h^{p+2})

T(3, 3) = Richardson(T(3,2), T(2,2))   →  O(h^{p+3})
```

The bottom-right corner has the highest accuracy. For 4 base runs, the gain is up to 3 extra orders — enormous when it works, but very dependent on the assumption of clean polynomial error scaling.

---

#### Application to Monte Carlo (Multilevel MC Connection)

Richardson can be applied to MC bias too: let `A(h)` denote the MC estimate with time step `h`.

$$A_{\text{Rich}} = \frac{2^p A(h/2) - A(h)}{2^p - 1}.$$

But variance: $\text{Var}(A_{\text{Rich}}) \approx \big[\big(\tfrac{2^p}{2^p - 1}\big)^2 + \big(\tfrac{1}{2^p - 1}\big)^2\big] \cdot \sigma^2$, with cross-covariance from common random numbers giving partial cancellation.

**Multilevel Monte Carlo** (Giles, 2008) does Richardson smarter: instead of estimating $A(h)$ and $A(h/2)$ independently and combining, estimate $A(h/2) - A(h)$ as a single low-variance correction term, plus $A(h)$ as a coarse high-variance estimator. Total: same bias-cancellation as Richardson, with much lower MC variance. The standard production approach for SDE-based MC pricing in the post-Giles era.

---

#### Follow-Up Questions

- **Q**: When does Richardson extrapolation fail spectacularly?
  **A**: Three classic failure modes. (1) Wrong assumed order $p$ — extrapolation amplifies the residual instead of canceling it. (2) Convergence has logarithmic terms ($h^p \log h$) — pure $h^p$ form is wrong. (3) Stochastic noise — variance amplification can swamp the bias reduction. The fix in all cases: measure $p$ empirically on at least three grid levels first.
- **Q**: How do you measure the convergence order empirically?
  **A**: Run at three step sizes $h$, $h/2$, $h/4$. Compute $p \approx \log_2\big(\tfrac{A(h) - A(h/2)}{A(h/2) - A(h/4)}\big)$ for the apparent order. If it matches the theoretical $p$, you can extrapolate. If $p$ comes out fractional or close to a different integer, dig into why before extrapolating.
- **Q**: What's the relationship between Richardson and Romberg?
  **A**: Romberg = iterated Richardson on the trapezoidal rule. Each column of the Romberg tableau eliminates the next-order error term. Same idea, applied recursively to numerical integration.
- **Q**: Does Richardson work for SDE strong convergence (Euler–Maruyama)?
  **A**: Yes, with $p = 1/2$ (since strong order of EM is $1/2$). The formula becomes $(\sqrt{2} A(h/2) - A(h)) / (\sqrt{2} - 1)$. But strong convergence is path-by-path; for **weak** convergence (which is what pricing uses), EM is order $1$ and Richardson with $p = 1$ applies.
- **Q**: What's the relationship to Multilevel Monte Carlo?
  **A**: MLMC is Richardson done variance-aware. Both eliminate bias by combining estimates at different step sizes. MLMC's innovation is to estimate the *correction* $A(h/2) - A(h)$ with common random numbers (low variance) instead of estimating $A(h)$ and $A(h/2)$ independently. Result: same bias correction at much lower total variance. For SDE pricing, MLMC achieves $O(\epsilon^{-2})$ cost for $\epsilon$ accuracy, vs. $O(\epsilon^{-3})$ for naïve MC + Richardson.

---

#### Memory Hook

> **The trick** — if your scheme has error $C h^p$, run it at $h$ and $h/2$, combine with weights $(2^p, -1)/(2^p - 1)$, and the leading error vanishes by algebra.
>
> **The CN special case** — $(4 A(h/2) - A(h)) / 3$ jumps Crank–Nicolson from $O(h^2)$ to $O(h^3)$ for the price of two solves.
>
> **The catch** — only works if the leading error has the assumed order $p$. Always **measure** $p$ first via the three-grid rule: $p \approx \log_2(|A(h) - A(h/2)| / |A(h/2) - A(h/4)|)$.
>
> **The MC variant** — pair with common random numbers (or use Multilevel MC) to keep variance under control.

---

**Board Sketch**:
```
Assumption:  A(h) = A* + C·h^p + O(h^{p+1})

Run twice:   A(h),  A(h/2)
Combine:     A_Rich = ( 2^p · A(h/2) − A(h) ) / (2^p − 1)
                    = A* + O(h^{p+1})
             ↑ leading C·h^p term canceled algebraically.

Crank–Nicolson, p = 2:   A_Rich = (4·A(h/2) − A(h)) / 3.
Implicit Euler,  p = 1:  A_Rich = 2·A(h/2) − A(h).
Simpson rule,    p = 4:  A_Rich = (16·A(h/2) − A(h)) / 15.

Iterated (Romberg tableau):
   T_{i,0} = A(h_i),  h_i = h_0 / 2^i
   T_{i,k} = (2^{p+k−1}·T_{i,k−1} − T_{i−1,k−1}) / (2^{p+k−1} − 1)
   ↑ each column kills one more error order.

Pitfalls:
   wrong p           → extrapolation amplifies residual, not cancels it.
   noisy estimator   → variance blows up; use common random numbers.
   discontinuous data → effective p < theoretical p; pre-smooth or use MLMC.

Empirical p check:   p ≈ log₂( |A(h) − A(h/2)| / |A(h/2) − A(h/4)| )
   Always do this BEFORE extrapolating.
```

**Difficulty**: Mid

**Deep dive**: [Ch 17: FDM scheme choice](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [Convergence tests](#interview-convergence-tests), [Milstein](ch38_interview_numerical_mc.md#interview-milstein), [Crank–Nicolson](#interview-crank-nicolson)

---

### 39.10 Convergence Tests (Refinement + Error Norms) {#interview-convergence-tests}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 17: Grid and convergence checks](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages) |

**60-Second Answer**:

A **convergence test** is the production sanity check that proves your numerical scheme is doing what it claims: as you refine the discretization, the answer should approach the true value **at the rate predicted by theory**. The test has two parts. **(1) Refinement test.** Compute the answer at a sequence of step sizes $h, h/2, h/4, h/8$ and verify the differences decrease at the expected rate — for a second-order scheme, halving $h$ should cut error by ~4. **(2) Order-of-accuracy estimate.** Compute the empirical order $p \approx \log_2(|A(h) - A(h/2)| / |A(h/2) - A(h/4)|)$ — if it matches the theoretical $p$, your scheme is healthy; if it's lower, something (boundary, kink, scheme bug) is degrading the order. For Monte Carlo the "step size" is the **path count** $N$, and the standard error must scale as $1/\sqrt{N}$ — anything else means a bug in your variance estimator. The pitfalls are real: payoff kinks reduce the effective order from $p$ to $p - 1$ unless you smooth or use Rannacher; boundary truncation contributes a non-vanishing error that flatlines the convergence curve no matter how much you refine $\Delta t$. **Always run a convergence test on a problem with a known closed-form answer before trusting a new pricer in production.**

---

#### The Core Question

You wrote a PDE solver. It returns a number. How do you know it's right? You can't unit-test against the true price for every product (that's the whole point — most products have no closed form). The systematic answer is **convergence testing**: refine the discretization and check that:

1. The answer **stabilizes** (changes by less than tolerance with further refinement).
2. The pre-stabilization changes shrink at the **theoretical rate** (validates that the scheme is implemented correctly).

If both hold, you have evidence your pricer is converging to the right limit. If either fails, something is broken — and the failure pattern tells you *what* is broken.

---

#### Test 1 — Refinement Test (Does the Answer Stabilize?)

Pick a sequence of resolutions:

$$h_i = h_0 / 2^i, \quad i = 0, 1, 2, 3, \ldots$$

Compute $A_i := A(h_i)$. Look at the differences

$$\delta_i := A_i - A_{i-1}.$$

If the scheme is converging, $|\delta_i|$ should *shrink* monotonically. If you have an order-$p$ scheme, $|\delta_i| \approx C h_i^p$, so each refinement should cut $|\delta_i|$ by $2^p$.

| Refinement step | Expected $|\delta|$ for $p = 1$ | Expected $|\delta|$ for $p = 2$ |
| --- | --- | --- |
| $i = 1$ | $|\delta_1|$ | $|\delta_1|$ |
| $i = 2$ | $|\delta_1| / 2$ | $|\delta_1| / 4$ |
| $i = 3$ | $|\delta_1| / 4$ | $|\delta_1| / 16$ |
| $i = 4$ | $|\delta_1| / 8$ | $|\delta_1| / 64$ |

**Stopping criterion.** When `|δ_i|` is below your tolerance (typically 1 cent for equity options), stop. Your accepted price is `A_i`, with confidence that further refinement would change it by less than tolerance.

**Failure pattern: differences plateau.** If $|\delta_i|$ shrinks initially and then flatlines around some value, you've hit a *non-discretization* error: boundary truncation, payoff smoothing, floating-point precision, or a bug. Diagnosis: vary other parameters ($S_{\max}$, payoff representation) and see which one moves the plateau.

---

#### Test 2 — Order-of-Accuracy Estimate (Is the Scheme Healthy?)

The differences $\delta_i$ should shrink by exactly $2^p$ per refinement. Estimate $p$ from three consecutive resolutions:

$$\hat{p}_i := \log_2\frac{|A_{i-1} - A_i|}{|A_i - A_{i+1}|}.$$

If $\hat{p}_i$ matches the theoretical $p$, your scheme is healthy. If $\hat{p}_i$ is significantly lower, *something is degrading the convergence*.

**Common diagnoses for low empirical order:**

| Symptom | Likely cause |
| --- | --- |
| Order ≈ p − 1 globally | Payoff kink (use Rannacher), or boundary too close (push S_max out) |
| Order decreases as you refine | Boundary error becoming dominant; refine S-grid more or extend S_max |
| Order increases as you refine | Initial coarse grid was in pre-asymptotic regime; trust the fine-grid behavior |
| Order erratic | Possible bug; check for off-by-one in time-step indexing |
| Order ≈ 0 | Catastrophic — implementation bug; constant offset error |

A consistent measured order matching the theoretical value is the **single most reliable validation** of a numerical implementation.

---

#### What to Refine, in What Order

**For a PDE scheme:**

1. First, push $S_{\max}$ out (boundary truncation error). Verify by doubling.
2. Then, refine $\Delta S$ (space discretization error). For a second-order scheme on a smooth region, expect $\hat{p}_{\Delta S} = 2$.
3. Then, refine $\Delta t$ (time discretization error). Same expected order.
4. Refine $\Delta S$ and $\Delta t$ together if scheme is balanced ($\Delta t = O(\Delta S)$ for CN).

For Crank–Nicolson on a vanilla call (with Rannacher), all three orders should come out clean. If even one looks wrong, something is off.

**For a Monte Carlo estimator:**

1. Verify standard error: $\text{SE}(N) \propto 1/\sqrt{N}$. Compute SE at $N$, $4N$, $16N$ — should halve each time.
2. Verify bias: for SDE schemes, refine the *time step* (path step count) $M$. Bias should scale as $M^{-1}$ (Euler weak order 1) or $M^{-2}$ (Milstein/MLMC).
3. Check the bias dominates the noise at high $N$ (otherwise you can't separate them).

---

#### Worked Example — Convergence on Vanilla Call

Black–Scholes call: $S_0 = K = 100$, $\sigma = 0.3$, $r = 0.05$, $T = 1$. True price: $14.231$.

Run Crank–Nicolson with `ΔS` constant, varying `Δt`:

| `M` (steps) | `Δt` | `C(Δt)` | Change δ | Order p_hat |
| --- | --- | --- | --- | --- |
| 25 | 0.04 | 14.279 | — | — |
| 50 | 0.02 | 14.246 | $-0.033$ | — |
| 100 | 0.01 | 14.235 | $-0.011$ | $\log_2(0.033/0.011) = 1.58$ |
| 200 | 0.005 | 14.232 | $-0.003$ | $\log_2(0.011/0.003) = 1.87$ |
| 400 | 0.0025 | 14.231 | $-0.001$ | $\log_2(0.003/0.001) = 1.58$ |

**Without Rannacher**: $\hat{p}$ hovers around 1.6, not 2.0. The kink is degrading the order.

Repeat **with Rannacher**:

| $M$ | $C(\Delta t)$ | $\delta$ | $\hat{p}$ |
| --- | --- | --- | --- |
| 25 | 14.234 | — | — |
| 50 | 14.232 | $-0.002$ | — |
| 100 | 14.2315 | $-0.0005$ | $\log_2(0.002/0.0005) = 2.0$ |
| 200 | 14.23125 | $-0.000125$ | $\log_2(0.0005/0.000125) = 2.0$ |

**With Rannacher**: $\hat{p} = 2.0$ exactly, as theory predicts. *This* convergence pattern is what production code should show.

---

#### Error Norms for PDE Solutions

When comparing whole solution surfaces (not just one price), use a norm:

| Norm | Definition | Use case |
| --- | --- | --- |
| L-infinity | `max_i |V_coarse(i) − V_fine(i)|` | Worst-case error; for risk applications |
| L-2 | `(sum_i |V_coarse(i) − V_fine(i)|² · ΔS_i)^{1/2}` | Average error; for surface fitting |
| L-1 | `sum_i |V_coarse(i) − V_fine(i)| · ΔS_i` | Total mass; for measures |

The same convergence rate $\hat{p}$ should hold for any of these norms.

**Greeks-aware norm.** Production code often weights the error by the trade portfolio: sum over each live trade of `|V_coarse(S_j) − V_fine(S_j)|` times the trade notional. This is what the desk actually cares about — total dollar PnL error from grid choice.

---

#### Convergence for Monte Carlo

For an MC estimator with N paths, the variance is `σ²/N` and the standard error is `σ/√N`. If your code's reported SE doesn't fall as `1/√N` as you increase N, your variance estimator is wrong (most often: forgetting the path correlation in variance reduction, or double-counting paths).

**Bias-vs-noise diagnostic.** Plot the estimator against `1/√N`:

- If linear with intercept matching the true price → unbiased, noise-only.
- If linear with intercept different from the true price → biased; intercept is the bias.
- If non-linear → either bias dependent on N (rare) or non-stationary variance (more common bug).

For SDE schemes (where the path itself has discretization bias), refine M (path step count) **and** N (path count) — the convergence is two-dimensional and you need to control both.

---

#### Common Pitfalls

- **Refining only the time step when space step also matters.** For CN, error scales as `(Δt)² + (ΔS)²`. Refining Δt alone won't reduce the (ΔS)² piece. Always refine **both** in the test.
- **Comparing across boundary settings.** Don't compare a run with `S_max = 3K` to one with `S_max = 5K` — you're testing two things at once. Hold non-step parameters fixed during refinement.
- **Tolerance vs. precision confusion.** Convergence to 4 decimals doesn't mean **accuracy** to 4 decimals; you need to validate against truth (closed form, well-tested benchmark) at least once.
- **Truncating the test at too-coarse grids.** Empirical order from coarse grids is in the pre-asymptotic regime — wait until you're in the linear log–log range before trusting it.
- **Stopping when empirical order matches theory.** No, you also need successive differences below tolerance. Right rate of convergence isn't sufficient — you need to actually be converged.
- **Plateauing differences blamed on machine precision.** Modern double precision gives you ~16 decimals. If your differences plateau at `10^{-5}`, that's not double-precision rounding — it's a bug or a boundary error.

---

#### Convergence Test Recipe (Production)

```
def convergence_test(pricer, params, h_seq=[0.04, 0.02, 0.01, 0.005, 0.0025], tol=0.005, expected_p=2):
    prices = [pricer(h, **params) for h in h_seq]
    deltas = [prices[i] - prices[i-1] for i in range(1, len(prices))]
    p_hats = [log2(abs(deltas[i-1] / deltas[i])) for i in range(1, len(deltas))]

    print("h          price       delta           p_hat")
    for i, h in enumerate(h_seq):
        d = f"{deltas[i-1]:+.6f}" if i > 0 else "-"
        p = f"{p_hats[i-2]:.2f}" if i >= 2 else "-"
        print(f"{h:.5f}    {prices[i]:.6f}   {d:>11}   {p:>5}")

    # Sanity checks
    assert abs(deltas[-1]) < tol, "Not converged to tolerance"
    assert all(p > expected_p - 0.2 for p in p_hats[-2:]), "Order degraded"
    return prices[-1]
```

Run this at every release. Failure = pricer regression.

---

#### Follow-Up Questions

- **Q**: How fine does the grid have to be before the convergence rate stabilizes?
  **A**: Depends on the pre-asymptotic constant. For smooth problems and CN, the asymptotic regime usually kicks in at ~50 time steps. For kinked payoffs, you might need 200+ before the order stabilizes. Always run at least 4 step sizes to see the trend.
- **Q**: What if the empirical order is **higher** than theoretical?
  **A**: Often a fluke from comparing two close estimates and taking a log of a tiny ratio. Run more refinement levels and check stability. If it persists, you might have **superconvergence** — a special case where the next-order error term happens to vanish for your specific problem (e.g., self-adjoint operators on uniform grids).
- **Q**: What's the convergence test for Monte Carlo bias?
  **A**: Refine the **time step** in the SDE scheme, not the path count. For Euler–Maruyama with weak order 1, halving Δt should halve the bias. Use **common random numbers** between coarse and fine simulations to cancel the noise — otherwise you can't see the bias because of MC noise. Same Richardson-style order check applies.
- **Q**: Can you validate convergence without a closed-form benchmark?
  **A**: Yes — use the convergence pattern itself. If empirical order matches theory and successive differences shrink monotonically through several refinement levels, the scheme is converging **to something**, and the limit is presumably the true price. (Not proof, but strong evidence without a benchmark.) Cross-check by running a different scheme — if PDE and MC both converge to the same limit, you're almost certainly right.
- **Q**: What's the relation between convergence tests and "verification" vs. "validation"?
  **A**: **Verification** = you solved the PDE you said you'd solve (numerical scheme is correct). **Validation** = the PDE is the right model for the real-world process. Convergence tests do verification. Validation requires market data and backtesting.

---

#### Memory Hook

> **Test 1: refinement.** Refine `h, h/2, h/4, h/8`. Differences must shrink. When they shrink below tolerance, you're converged.
>
> **Test 2: order.** Compute `p_hat = log₂(|δ_i| / |δ_{i+1}|)`. Compare to theory.
>
> **For CN with Rannacher** — expect empirical order = 2. Anything less means a kink or boundary is leaking.
>
> **For MC** — SE must scale as `1/√N`; bias scales as `1/M` (Euler) or `1/M²` (Milstein).
>
> **Always run on a known-truth benchmark first** before trusting a new pricer in production.

---

**Board Sketch**:
```
Convergence test = two-stage check:

1. Refinement.   compute A(h), A(h/2), A(h/4), A(h/8)
                 deltas δ_i = A_i − A_{i−1}
                 require |δ| → 0 monotonically.

2. Order.        p_hat ≈ log_2( |δ_i| / |δ_{i+1}| )
                 compare to theoretical p.

For Crank–Nicolson on a vanilla call, expect p_hat = 2 (with Rannacher).
   without Rannacher  → p_hat ≈ 1.5  (kink degrades the order)

For Monte Carlo (random-error part): SE(N) ∝ 1/√N
   plot SE vs 1/√N: should be linear with slope = σ_estimator.

Common failure modes:
   δ plateaus → boundary truncation, or smoothing bias, or bug.
   p_hat < theoretical → kink (use Rannacher) or boundary too close.
   p_hat erratic → coarse-grid pre-asymptotic, or bug.
   SE not falling as 1/√N → variance-reduction bug.

Recipe for trust:
   — refine 4 levels.  measure p_hat.   match to theory.
   — Δ between last two runs < tolerance.
   — cross-check vs closed form on at least one benchmark.
```

**Difficulty**: Mid

**Deep dive**: [Ch 17: Grid and convergence checks](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)

**Related**: [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Grid design](#interview-fd-grid), [Richardson](#interview-richardson), [Rannacher](#interview-rannacher)

---

### 39.11 ADI Schemes for 2D PDEs {#interview-adi}

| Field | Value |
| --- | --- |
| Family | Numerics — Grid & stabilization |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 17, §17.1.5: ADI Schemes](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-5-adi-schemes-for-2d-pdes-brief-2-pages) |

**60-Second Answer**:

For a 2D PDE — like Heston's `V(S, v, t)` — a fully-implicit time step couples every grid point to every other through a 2D differential operator. The resulting linear system has a **block-pentadiagonal** matrix of size `N_S · N_v` — solving it directly costs `O(N³)`, prohibitive at typical grid sizes. **ADI** (Alternating Direction Implicit) sidesteps this by **splitting the operator** along the two spatial directions and treating each direction implicitly **in turn**. One full time step becomes a sequence of two (or more) **1D tridiagonal solves**: first implicit-in-S, then implicit-in-v. Cost drops from `O(N³)` to `O(N²)`, with stability and accuracy comparable to fully-implicit CN. The classical schemes are **Peaceman–Rachford** (2-stage, second-order accurate, struggles with cross-derivative terms), **Douglas–Rachford** (handles cross terms, simpler), and **Hundsdorfer–Verwer / Craig–Sneyd** (production-grade for Heston with the cross term `ρ·σ_v·√v·S·V_Sv`). The price you pay is **splitting error**: the discrete solution differs from the true 2D solve by a second-order correction that depends on operator non-commutativity. For Heston this is small in well-calibrated parameter regions; for Sabr or local-vol-stoch-vol hybrids it can dominate without the right ADI variant.

---

#### The Core Question

Heston's PDE is in two spatial dimensions $(S, v)$:

$$V_t + \tfrac{1}{2} v S^2 V_{SS} + \rho \sigma_v v S V_{Sv} + \tfrac{1}{2} \sigma_v^2 v V_{vv} + r S V_S + \kappa(\theta - v) V_v - r V = 0.$$

How do you solve this efficiently? A naïve fully-implicit step gives a giant linear system (block-pentadiagonal, size $N_S N_v$). ADI is the answer.

---

#### Setup — Operator Splitting

Group the spatial operator `L` by direction: `L = L_S + L_v + L_Sv`, where:
- `L_S`: terms involving only S-direction first and second derivatives.
- `L_v`: terms involving only v-direction first and second derivatives.
- `L_Sv`: the cross-derivative term `ρ·σ_v·v·S·∂²/∂S∂v` (couples both).

The PDE becomes `V_t + (L_S + L_v + L_Sv) V = 0`.

The key observation: `L_S` is a **1D differential operator** — when discretized, it gives a tridiagonal matrix. Same for `L_v`. So if we could treat the time step as if only `L_S` acts (then only `L_v`, etc.), we would replace one expensive 2D solve with several cheap 1D solves.

---

#### Peaceman–Rachford (the original 2D ADI, 1955)

For a 2D problem **without cross terms** ($\mathcal{L}_{Sv} = 0$), Peaceman–Rachford does:

**Stage 1.** Half-step implicit in $S$, explicit in $v$:

$$\big(I - \tfrac{\Delta t}{2} \mathcal{L}_S\big) V^{n+1/2} = \big(I + \tfrac{\Delta t}{2} \mathcal{L}_v\big) V^n.$$

**Stage 2.** Half-step implicit in $v$, explicit in $S$:

$$\big(I - \tfrac{\Delta t}{2} \mathcal{L}_v\big) V^{n+1} = \big(I + \tfrac{\Delta t}{2} \mathcal{L}_S\big) V^{n+1/2}.$$

Each stage is just `N_v` (or `N_S`) tridiagonal solves of size `N_S` (or `N_v`). Total cost: `O(N_S · N_v)` per stage, `O(N_S · N_v)` per full time step — vs. `O((N_S · N_v)²)` for direct 2D solve.

**Properties:**
- Unconditionally stable.
- Second-order accurate in time (same as CN).
- Fails when the cross-derivative term `L_Sv` is non-zero — that's the Heston case.

---

#### Douglas–Rachford and the Need for Cross Terms

For Heston, the cross term $\rho \sigma_v v S V_{Sv}$ is **not separable** into pure-$S$ and pure-$v$ pieces. Naïvely applying Peaceman–Rachford gives splitting errors of $O(\Delta t)$ (first-order, not second), and at large $|\rho|$ the scheme becomes practically inaccurate.

Production-grade Heston ADI uses **Hundsdorfer–Verwer (HV)** or **Craig–Sneyd (CS)** schemes, which add an explicit correction stage to handle the cross term. The high-level structure of Hundsdorfer–Verwer:

**Stage 1 (predictor).** Explicit step using full operator:

$$Y_0 = V^n + \Delta t \cdot (\mathcal{L}_S + \mathcal{L}_v + \mathcal{L}_{Sv}) V^n.$$

**Stage 2 (correct in $S$).** Take half of the explicit step from stage 1 and apply implicit-$S$:

$$\big(I - \tfrac{\Delta t}{2} \mathcal{L}_S\big) Y_1 = Y_0 - \tfrac{\Delta t}{2} \mathcal{L}_S V^n.$$

**Stage 3 (correct in $v$).** Same, with $v$:

$$\big(I - \tfrac{\Delta t}{2} \mathcal{L}_v\big) Y_2 = Y_1 - \tfrac{\Delta t}{2} \mathcal{L}_v V^n.$$

**Stage 4 (full correction).** Combine to get $V^{n+1}$ with $O((\Delta t)^2)$ accuracy.

Each stage is again 1D tridiagonal solves. Total cost per time step: $\sim 4 \times O(N_S N_v)$ — still much cheaper than direct 2D, with proper $O((\Delta t)^2)$ accuracy on Heston-style PDEs.

---

#### Why Splitting Works (the Lie–Trotter Idea)

For commuting operators $\mathcal{L}_S$ and $\mathcal{L}_v$, the exact time evolution

$$e^{\Delta t \mathcal{L}} = e^{\Delta t \mathcal{L}_S} \cdot e^{\Delta t \mathcal{L}_v}$$

would mean: applying the $S$-evolution then the $v$-evolution gives the same answer as applying both together. For non-commuting operators (which is the realistic case),

$$e^{\Delta t (\mathcal{L}_S + \mathcal{L}_v)} = e^{\Delta t \mathcal{L}_S} \cdot e^{\Delta t \mathcal{L}_v} + O((\Delta t)^2 [\mathcal{L}_S, \mathcal{L}_v]),$$

where $[\mathcal{L}_S, \mathcal{L}_v]$ is the commutator. The **local** truncation error per step is $O((\Delta t)^2)$ times the commutator's size — and over $T/\Delta t$ steps this accumulates to a **global** error of $O(\Delta t)$, degrading the time-stepping order from 2 to 1. By **symmetrizing** the splitting (Strang splitting: $e^{\Delta t \mathcal{L}_S/2} \cdot e^{\Delta t \mathcal{L}_v} \cdot e^{\Delta t \mathcal{L}_S/2}$), the local error becomes $O((\Delta t)^3)$ and the global error becomes $O((\Delta t)^2)$ — matching CN. That is the production target, and HV/CS schemes achieve it via their corrector stages without writing exponentials explicitly.

---

#### Worked Numerical Example — Heston Vanilla Call

Heston: $\kappa = 1.5$, $\theta = 0.04$, $\sigma_v = 0.3$, $\rho = -0.7$, $v_0 = 0.04$, $S_0 = K = 100$, $r = 0.04$, $T = 1$. Reference (Fourier-FFT, very fine): $C \approx 9.78$.

| Scheme | $N_S \times N_v \times M$ | Wall time | Result | Error |
| --- | --- | --- | --- | --- |
| Fully-implicit 2D | $50 \times 50 \times 50$ | 4.5 s | 9.78 | $\lt 0.01$ |
| Peaceman–Rachford (no cross-term fix) | $50 \times 50 \times 50$ | 0.4 s | 9.92 | $+0.14$ (splitting) |
| Douglas–Rachford | $50 \times 50 \times 50$ | 0.5 s | 9.81 | $+0.03$ |
| Hundsdorfer–Verwer | $50 \times 50 \times 50$ | 0.6 s | 9.78 | $\lt 0.01$ |

Production conclusion: **HV** gives same accuracy as direct 2D at 8× speed, with proper handling of the Heston cross term. Direct 2D is fine for one-off pricing, but for calibration (re-solving 100s of times) the speedup matters.

---

#### Boundary Conditions in 2D

The 2D domain is a rectangle $(S, v) \in [0, S_{\max}] \times [0, v_{\max}]$. Each side gets its own boundary condition:

| Boundary | Condition |
| --- | --- |
| $S = 0$ | $V = 0$ (call), $V = K e^{-r\tau}$ (put) — Dirichlet |
| $S = S_{\max}$ | $V_S = 1$ (call) or $V = 0$ (put) — Dirichlet/Neumann |
| $v = 0$ | $V_v = 0$ (Feller-style at zero variance) — Neumann; or use the *PDE* itself which becomes the 1D rate-only PDE |
| $v = v_{\max}$ | Truncation; use linear extrapolation or homogeneity in $v$ |

The corner conditions (e.g., $S = 0, v = 0$) require a bit of care to make consistent — usually take the limit of either boundary along the corner.

---

#### Common Pitfalls

- **Forgetting the cross term** (using Peaceman–Rachford on Heston). Splitting bias of order $|\rho| (\Delta t)$ — visible at $|\rho| \gtrsim 0.3$.
- **Wrong order of operators.** Some schemes are sensitive to the order $S, v$ vs. $v, S$. Symmetrized variants (Strang, etc.) avoid this.
- **Grid stretched too aggressively in $v$.** $v$ values near zero have degenerate diffusion ($v V_{vv}$ vanishes); naive grid choice gives bad accuracy. Use a non-uniform grid in $v$ with extra points near 0 and a Feller-aware boundary.
- **Comparing to the wrong reference.** Validate ADI by **lowering** $\Delta t$ until it matches a fine-grid direct 2D solve, or by Fourier-pricing the same Heston parameters.
- **Treating American with ADI.** Each stage needs the early-exercise projection $V \leftarrow \max(V, \Phi)$. Standard production builds an "ADI + PSOR" scheme; without the projection, you lose the early-exercise feature.

---

#### Comparison to Other 2D Approaches

| Method | Cost | Pros | Cons |
| --- | --- | --- | --- |
| Direct 2D (fully implicit) | `O(N³)` | Most accurate; simplest to reason about | Too slow for calibration |
| ADI (HV, CS, Modified Craig–Sneyd) | `O(N²)` | Fast; production-grade | Splitting error if mis-implemented |
| Operator splitting (Lie–Trotter, Strang) | `O(N²)` | Simple; modular | Lower accuracy without symmetrization |
| Sparse direct solver | `O(N^{2.5})`–`O(N³)` | Exact 2D solve | Memory-heavy on big grids |
| 2D Fourier (Carr–Madan, COS) | `O(N log N)` | Very fast for European | Hard for American/path-dep |
| Monte Carlo | `O(N_paths)` | Curse-of-dim avoided | Slow for Greeks; bias for barriers |

**Production rule:** Use ADI (HV variant) for 2D PDE pricing of Heston, SABR, and local-stoch-vol products with early-exercise or path-dependence; use Fourier methods for European-only.

---

#### Follow-Up Questions

- **Q**: Why does Peaceman–Rachford fail on Heston?
  **A**: Peaceman–Rachford alternates pure-$S$ and pure-$v$ implicit steps but does not handle the cross-derivative $V_{Sv}$ term — that operator is "off-diagonal" in the $S, v$ direction sense and is neither pure-$S$ nor pure-$v$. Naïve PR puts it on the explicit side both times, giving an $O(\Delta t)$ splitting error that scales with $|\rho|$.
- **Q**: What's the difference between Hundsdorfer–Verwer and Craig–Sneyd?
  **A**: Both handle cross terms in 4 stages. **CS** is closer to the original Douglas–Rachford in spirit, slightly simpler, gives $O((\Delta t)^2)$ accuracy. **HV** modifies the predictor stage with an additional symmetric correction, giving better accuracy in *non-Heston* contexts (e.g., Bates jump-diffusion). For pure Heston, both work and HV is slightly more accurate.
- **Q**: Can ADI handle American features?
  **A**: Yes, with PSOR or penalty applied at every stage. Each 1D solve becomes a 1D LCP; the projection is cheap because tridiagonal LCPs solve in $O(N)$. The production scheme is "HV + penalty" or "HV + PSOR", widely used for Bermudan callables on Heston.
- **Q**: How does ADI generalize to 3D (e.g., Heston with stochastic interest rates)?
  **A**: Three-dimensional ADI: split along three directions. Cost is now `O(N³)` vs `O(N⁴)` for direct 3D. Stability and order analysis are harder; the schemes become more sensitive to operator order. Hundsdorfer–Verwer 3D is standard. Beyond 3D, Monte Carlo usually wins because grid memory becomes prohibitive.
- **Q**: Splitting error vs. discretization error — which dominates?
  **A**: Discretization error scales as $(\Delta t)^2 + (\Delta S)^2 + (\Delta v)^2$. Splitting error scales as $(\Delta t)^2 \cdot \|[\mathcal{L}_S, \mathcal{L}_v]\|$. They're both $O((\Delta t)^2)$ in $\Delta t$ but the constants differ. For well-conditioned Heston with moderate $|\rho|$, discretization dominates. For extreme parameters ($|\rho| \to 1$, $\sigma_v$ large) the commutator term grows and splitting can dominate — diagnose by varying only $\Delta t$ while holding $\Delta S, \Delta v$ fixed.

---

#### Memory Hook

> **The split** — write the spatial operator as `L = L_S + L_v + L_Sv`. Treat each piece implicitly **in turn**, not all at once.
>
> **The cost win** — block-pentadiagonal `O(N³)` → sequence of tridiagonal `O(N²)`.
>
> **The classical schemes** — Peaceman–Rachford (no cross), Douglas–Rachford (basic cross handling), Hundsdorfer–Verwer / Craig–Sneyd (production-grade for Heston).
>
> **The error budget** — splitting error scales as $(\Delta t)^2 [\mathcal{L}_S, \mathcal{L}_v]$. Watch it grow at large $|\rho|$ or $\sigma_v$.

---

**Board Sketch**:
```
2D PDE (Heston):  V_t + L V = 0,   L = L_S + L_v + L_{Sv}.

Direct 2D solve per step:
   block-pentadiagonal of size N_S · N_v;  cost O(N^3).
ADI: alternate implicit treatment per direction.
   each stage = 1D tridiag solve;  cost O(N^2).

Peaceman–Rachford (no cross term):
   stage 1:  (I − ½Δt L_S) V^{n+½} = (I + ½Δt L_v) V^n
   stage 2:  (I − ½Δt L_v) V^{n+1} = (I + ½Δt L_S) V^{n+½}
   O(Δt²) accurate; fails at cross terms.

Hundsdorfer–Verwer (production for Heston):
   four stages; handles L_{Sv} via predictor + symmetrized correction.
   O(Δt²) accurate; standard for calibration loops.

Splitting error (for non-commuting ops):
   ‖e^{Δt L} − e^{Δt L_S} e^{Δt L_v}‖ ~ (Δt)² · ‖[L_S, L_v]‖

Boundary recipe:
   S=0 / S_max: standard call/put boundaries.
   v=0:         Neumann V_v=0, or use the rate-only PDE limit (Feller).
   v=v_max:     truncate, linear extrapolation.

Extensions:
   3D ADI:  add interest-rate dimension; O(N^3) per step (vs O(N^4) direct).
   ADI + PSOR/penalty:  American features.
```

**Difficulty**: Senior

**Deep dive**: [Ch 17, §17.1.5: ADI Schemes](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-5-adi-schemes-for-2d-pdes-brief-2-pages)

**Related**: [Heston](ch37_interview_vol_surface_models.md#interview-heston), [Finite difference](#interview-finite-difference), [Crank–Nicolson](#interview-crank-nicolson), [Calibration](ch40_interview_calibration_production.md#interview-calibration)

---

<a name="section-39-c-transform-pricing"></a>
## c. Transform pricing

### 39.12 Carr–Madan FFT Pricing {#interview-fft}

| Field | Value |
| --- | --- |
| Family | Numerics — Transform pricing |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Senior |
| Deep dive | [Ch 18, §18.2.2: Carr–Madan FFT Method](ch18_greeks_transform_methods_calibration.md#section-18-2-2-carr-madan-fft-method-4-pages) |

**60-Second Answer**:

For models whose **characteristic function** $\phi(\omega) = \mathbb{E}[e^{i \omega X_T}]$ is known in closed form (Black–Scholes, Heston, Merton jump-diffusion, Variance Gamma, CGMY) — even when the **density** is not — Fourier inversion lets you price European options without ever simulating a path. Carr–Madan (1999) showed how to do this efficiently for **many strikes at once** using one Fast Fourier Transform of size $N$, costing $O(N \log N)$. The technical hurdle: the call price $C(k)$ as a function of log-strike $k = \ln K$ does **not** decay as $k \to -\infty$ — calls go to $S_0$ (deep ITM), not zero — so its Fourier transform doesn't exist in the classical sense. Carr–Madan's trick: **multiply by an exponential damping factor** $e^{\alpha k}$ with $\alpha \gt 0$, which forces decay at $-\infty$ and yields an integrable function. The Fourier transform of the damped call has a clean closed form in terms of $\phi$:

$$\psi(\nu) = \frac{e^{-rT} \phi(\nu - (\alpha + 1) i)}{\alpha^2 + \alpha - \nu^2 + i (2\alpha + 1) \nu}.$$

Discretize on a frequency grid, FFT once, undo the damping, and you have call prices at $\sim N$ log-strikes simultaneously. Production knobs: $\alpha$ (damping), $\eta$ (frequency spacing), $N$ (grid size, must be a power of 2). Validate by reproducing Black–Scholes when $\phi$ is the BS characteristic function.

---

#### The Core Question

Many quant-finance models — Heston, Merton jump-diffusion, Variance Gamma, CGMY, Bates — have a known closed-form **characteristic function** $\phi_{T}(\omega) = \mathbb{E}[e^{i \omega \ln S_T}]$ but no closed-form **density** $f_{T}(x)$. The standard pricing formula is

$$C(K, T) = e^{-rT} \int_{\ln K}^{\infty} (e^x - K) f_T(x) dx,$$

where $f_T$ is the density of $X_T = \ln S_T$. We cannot evaluate this integral without that density.

Can we price options using only $\phi$, no density needed? Yes — Fourier inversion gets us the density implicitly, and the FFT makes it fast for many strikes at once.

---

#### Setup — Where the Damping Factor Comes From

Define $C(k) := C(K)$ where $k = \ln K$. As $k \to -\infty$ (deep ITM), $C(k) \to S_0$ (the call is worth the underlying). As $k \to +\infty$ (deep OTM), $C(k) \to 0$ exponentially. So $C(k)$ is **bounded but not integrable** on $(-\infty, \infty)$ — its Fourier transform diverges at the $-\infty$ end.

Carr–Madan's fix: multiply by $e^{\alpha k}$ with $\alpha \gt 0$:

$$c(k) := e^{\alpha k} C(k).$$

As $k \to -\infty$, $C(k) \to S_0$ but $e^{\alpha k} \to 0$ exponentially, so $c(k) \to 0$ — integrable. The Fourier transform $\psi(\nu) = \int_{-\infty}^{\infty} e^{i\nu k} c(k) dk$ now exists.

**Constraint on $\alpha$:** For the integral to converge, you need $\mathbb{E}[S_T^{\alpha + 1}] \lt \infty$, i.e. the model's $(\alpha + 1)$-th moment must be finite. For Black–Scholes (lognormal): all moments exist, any $\alpha \gt 0$ works. For Heston: depends on parameters; typically $\alpha \in [1, 2]$ is safe. For Variance Gamma / CGMY: more restricted, usually $\alpha \lt 2$.

---

#### The Carr–Madan Formula

A short calculation (substitute the call payoff into the integral and rearrange) gives:

$$\psi(\nu) = \frac{e^{-rT} \phi(\nu - (\alpha + 1) i)}{\alpha^2 + \alpha - \nu^2 + i(2\alpha + 1) \nu}.$$

**This is the magic.** The Fourier transform of the damped call is just an algebraic expression in the characteristic function $\phi$. No integration, no simulation, no PDE — just plug in $\phi$ and divide.

Recover the call price by inverse Fourier:

$$C(k) = \frac{e^{-\alpha k}}{\pi} \int_{0}^{\infty} e^{-i \nu k} \psi(\nu) d\nu.$$

(The integration is on $[0, \infty)$ rather than $\mathbb{R}$ by exploiting that $\psi(-\nu) = \overline{\psi(\nu)}$.)

---

#### Discretizing the Integral — Where FFT Comes In

Replace the continuous integral with a Riemann sum on a frequency grid $\nu_j = j \eta$ for $j = 0, \ldots, N - 1$:

$$C(k) \approx \frac{e^{-\alpha k}}{\pi} \sum_{j=0}^{N-1} e^{-i \nu_j k} \psi(\nu_j) \cdot \eta.$$

Now choose a log-strike grid $k_u = -b + \lambda u$ for $u = 0, \ldots, N - 1$. The sum becomes

$$C(k_u) \approx \frac{e^{-\alpha k_u} \eta}{\pi} \sum_{j=0}^{N-1} e^{-i \nu_j (-b + \lambda u)} \psi(\nu_j) = \frac{e^{-\alpha k_u} \eta}{\pi} \sum_{j=0}^{N-1} e^{i b \nu_j} e^{-i \eta \lambda j u} \psi(\nu_j).$$

The crucial choice: $\lambda = 2\pi / (N \eta)$ — this makes the sum a discrete Fourier transform (DFT), computable by FFT in $O(N \log N)$.

**That's the whole algorithm.** One FFT of size $N$ gives you call prices at $N$ different log-strikes, all in one shot.

---

#### Algorithm in 6 Steps

1. Pick $\alpha$ (damping), $N$ (power of 2), $\eta$ (frequency spacing). Compute $\lambda = 2\pi / (N \eta)$ and $b = N \lambda / 2$.
2. Build frequency grid $\nu_j = j \eta$.
3. For each $j$, evaluate $\psi(\nu_j)$ using the model's $\phi$:

$$\psi(\nu_j) = \frac{e^{-rT} \phi(\nu_j - (\alpha + 1) i)}{\alpha^2 + \alpha - \nu_j^2 + i(2\alpha + 1)\nu_j}.$$

4. Multiply each $\psi(\nu_j)$ by $e^{i b \nu_j}$ and a Simpson's-rule weight (1, 4, 2, 4, 2, ..., 4, 1)/3 for accuracy.
5. Apply FFT.
6. Multiply each FFT output by $e^{-\alpha k_u} / \pi$ to undo the damping. Take the real part — that's the call price at $K_u = e^{k_u}$.

---

#### Worked Numbers — Black–Scholes Sanity Check

GBM with $\sigma = 0.25$, $r = 0.05$, $T = 1$, $S_0 = 100$. The BS characteristic function is

$$\phi_{T}^{\text{BS}}(\omega) = \exp\big(i \omega (\ln S_0 + (r - \tfrac{1}{2}\sigma^2)T) - \tfrac{1}{2}\sigma^2 T \omega^2\big).$$

Run Carr–Madan with $\alpha = 1.5$, $N = 4096$, $\eta = 0.25$.

| Strike | FFT price | BS closed form | Error |
| --- | --- | --- | --- |
| 80 | 25.434 | 25.433 | $10^{-3}$ |
| 100 | 12.336 | 12.336 | $\lt 10^{-3}$ |
| 120 | 5.026 | 5.027 | $10^{-3}$ |
| 150 | 1.034 | 1.033 | $10^{-3}$ |

Good agreement to $\sim 3$ decimals at all strikes — and **all four prices computed in one FFT call** (~1 ms on commodity hardware).

For Heston, the same code works with the Heston characteristic function (closed form, see ch37). Production calibration loops compute prices at hundreds of strikes per maturity, hundreds of times per calibration step — Carr–Madan keeps that tractable.

---

#### Tuning the Knobs

| Parameter | Role | Typical value | Trade-off |
| --- | --- | --- | --- |
| $\alpha$ (damping) | Forces decay of damped call | 1.0 to 1.5 | Too small: integral diverges. Too large: numerical noise from $e^{-\alpha k}$ amplification. |
| $N$ (FFT size) | Resolution | $2^{12}$ to $2^{14}$ | Larger = finer strike grid but more memory. Power of 2 mandatory. |
| $\eta$ (freq spacing) | Tail truncation | 0.1 to 0.25 | Smaller: better tails but coarser strike grid. |
| $\lambda$ (strike spacing) | Output strikes | $\lambda = 2\pi/(N\eta)$ | Tied to $\eta$ by FFT identity; not free. |

**Production tip:** sweep $\alpha$ in $\\{0.75, 1.0, 1.25, 1.5, 1.75\\}$ and pick the value where prices are most stable across $\eta$ refinement. For ATM strikes, all reasonable $\alpha$ give similar answers; deep OTM/ITM is more sensitive.

---

#### Common Pitfalls

- **Wrong damping $\alpha$.** Too small (or zero) → divergent integral, garbage. Too large → exponential blow-up in the inverse transform amplifies noise. Always validate $\alpha$ against a benchmark.
- **Aliasing.** FFT assumes periodicity; if the truncated signal hasn't decayed to zero at the boundaries, the tail wraps around and contaminates the interior. Fix: increase $N$ or decrease $\eta$ until $\psi(\nu_{N-1}) \approx 0$.
- **Wrong moment condition.** For models with restricted moments (Variance Gamma, CGMY), $\alpha + 1$ must be below the model's exponential moment cap. Heston: condition involves $\rho, \sigma_v, \kappa$.
- **Treating American or path-dependent options.** Carr–Madan is **European-only**. American or path-dependent products require PDE/MC.
- **Confusing $\nu = 0$ behavior.** The denominator at $\nu = 0$ is $\alpha^2 + \alpha = \alpha(\alpha + 1) \ne 0$ for $\alpha \gt 0$ — so no singularity there. But naively integrating from $-\infty$ rather than $0$ would double-count.
- **Real vs. complex arithmetic.** Don't forget to `.real()` the FFT output — it should be real-valued analytically, but numerical noise leaves a tiny imaginary part.

---

#### Variants and Extensions

- **Lewis (2001)** uses a different normalization that avoids the damping factor altogether by integrating along a different contour in the complex plane. Equivalent to Carr–Madan but cleaner for some models.
- **Bakshi–Madan** integrates the in-the-money probability and the delta separately — requires two transforms but gives put-call parity automatically.
- **COS method** (Fang–Oosterlee 2008) — see 39.13 — replaces FFT with a Fourier-cosine series. Often faster (10–100×) for Heston-style models, simpler code, no damping parameter.
- **Cosine-Truncation method** for path-dependent products: one COS-style transform per observation date. Bermudan options become tractable.

For pure European pricing on smooth-density models, **COS often beats Carr–Madan** in practice. Carr–Madan's advantage: works for non-smooth density models and is the historical standard for Heston calibration.

---

#### Follow-Up Questions

- **Q**: Why do you need the damping factor $\alpha$?
  **A**: Without it, $C(k)$ doesn't decay as $k \to -\infty$ (a deep-ITM call has price $\to S_0 \gt 0$), so the Fourier integral $\int e^{i\nu k} C(k) dk$ diverges. Multiplying by $e^{\alpha k}$ with $\alpha \gt 0$ forces $c(k) = e^{\alpha k} C(k) \to 0$ at $-\infty$, making the transform exist.
- **Q**: How do you choose $\alpha$ in practice?
  **A**: Constraint: $\alpha + 1$ must be below the model's exponential moment cap (typically $\alpha \in [0.75, 2]$ works). Within the allowed range, sweep $\alpha$ and pick the value that gives the most stable price across grid refinement. Often $\alpha = 1.5$ is a robust default.
- **Q**: Why is $N$ a power of 2?
  **A**: The FFT algorithm fundamentally requires $N = 2^k$ to use the divide-and-conquer Cooley–Tukey decomposition that gives $O(N \log N)$ vs. $O(N^2)$ for naive DFT. Modern FFT libraries (FFTW) handle non-power-of-2 sizes via mixed-radix algorithms, but not as efficiently.
- **Q**: How do you price puts via Carr–Madan?
  **A**: Either (1) put–call parity: $P = C - S_0 e^{-qT} + K e^{-rT}$; or (2) modify the algorithm with $\alpha \lt 0$ (damp the *other* tail since puts decay as $K \to \infty$, not $K \to 0$). The first is simpler.
- **Q**: When should you prefer COS over Carr–Madan?
  **A**: COS is generally faster (10–100×) for European pricing on smooth density models (Heston, BS, Merton). Carr–Madan is more robust for non-smooth densities and easier to extend to early-exercise via Bermudan-style recursion. For the Heston calibration loop, COS is the modern production choice.

---

#### Memory Hook

> **The setup** — $C(k)$ doesn't decay as $k \to -\infty$. Fourier transform doesn't exist. Damp it.
>
> **The trick** — $c(k) = e^{\alpha k} C(k)$ with $\alpha \gt 0$ is integrable. Its Fourier transform $\psi(\nu)$ has a clean closed form in $\phi$.
>
> **The win** — discretize $\psi$ on a frequency grid, FFT once, undo damping. $N$ strikes in $O(N \log N)$.
>
> **The constraint** — $\alpha + 1$ must be below the model's exponential moment cap. Validate against Black–Scholes before trusting.

---

**Board Sketch**:
```
European call: C(k) = e^{−rT} 𝔼[(S_T − K)^+]    where  k = ln K.
Problem:      C(k) → S_0 as k → −∞  (deep ITM).  Not integrable.

Carr–Madan damping:  c(k) := e^{αk} C(k),  α > 0.
   c(k) → 0 as k → −∞.  Integrable.

Fourier transform of damped call:
   ψ(ν) = ∫ e^{iνk} c(k) dk
        = e^{−rT} φ(ν − (α+1)i) / (α² + α − ν² + i(2α+1)ν)
                                        ↑ closed form in characteristic function!

Recover:   C(k) = (e^{−αk}/π) · ∫₀^∞ e^{−iνk} ψ(ν) dν

Discretize + FFT:
   ν_j = jη,     k_u = −b + λu,     λ = 2π / (Nη).
   C(k_u) ≈ (e^{−αk_u} η / π) · DFT[e^{ibν_j} · ψ(ν_j) · w_simpson](u)

   Cost: one FFT, O(N log N), gives N strikes at once.

Knobs:
   α: damping (e.g. 1.5).        Constraint:  𝔼[S_T^{α+1}] < ∞.
   N: power of 2 (e.g. 4096).
   η: frequency spacing (e.g. 0.25).

Validate: φ_BS gives BS prices to 3+ decimals.
Limitations:  European-only; not American/path-dependent.
```

**Difficulty**: Senior

**Deep dive**: [Ch 18, §18.2.2: Carr–Madan FFT Method](ch18_greeks_transform_methods_calibration.md#section-18-2-2-carr-madan-fft-method-4-pages)

**Related**: [Heston characteristic function](ch37_interview_vol_surface_models.md#interview-heston-cf), [COS](#interview-cos), [Calibration](ch40_interview_calibration_production.md#interview-calibration)

---

### 39.13 COS Method (Fourier-Cosine) {#interview-cos}

| Field | Value |
| --- | --- |
| Family | Numerics — Transform pricing |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Senior |
| Deep dive | [Ch 18, §18.2.3: COS Method](ch18_greeks_transform_methods_calibration.md#section-18-2-3-cos-method-brief-1-page) |

**60-Second Answer**:

The **COS method** (Fang & Oosterlee, 2008) is the modern successor to Carr–Madan FFT pricing. Instead of damping the call price and inverting the Fourier transform of $C(k)$, it expands the **risk-neutral density** $f(x)$ on a truncated interval $[a, b]$ in a **Fourier-cosine series**:

$$f(x) \approx \frac{2}{b - a} \sum_{n=0}^{N-1}{}' \text{Re}\left[\phi\left(\frac{n \pi}{b - a}\right) e^{-i n \pi a / (b - a)}\right] \cos\left(\frac{n \pi (x - a)}{b - a}\right),$$

where $\phi$ is the model's characteristic function (the same one Carr–Madan uses). The key insight: **the cosine-series coefficients of any density are exactly the real parts of $\phi$ evaluated at the harmonics** $n\pi/(b-a)$. Plug into the pricing integral, swap the order of summation and integration, and the option price becomes a single sum:

$$C(K) \approx e^{-rT} \sum_{n=0}^{N-1}{}' \text{Re}\left[\phi(\omega_n) e^{-i \omega_n a}\right] V_n,$$

where $\omega_n = n \pi / (b - a)$, the prime on the sum means the $n = 0$ term is halved, and $V_n$ are the cosine coefficients of the **payoff**, available in closed form for vanilla calls and puts. **No FFT needed**, no damping parameter, $O(N)$ work per strike — and the convergence is **exponential** for smooth densities (vs. polynomial for FFT). Typical production: $N = 64$ terms gives 8-decimal accuracy on Heston, vs. $N = 4096$ for Carr–Madan FFT. The two parameters to tune: truncation bounds $[a, b]$ (must enclose the support of the density) and series length $N$.

---

#### The Core Question

We want a fast European option pricer that uses only a model's characteristic function $\phi$. Carr–Madan FFT (39.12) is one solution: O($N \log N$), works well, requires a damping parameter and careful tuning of frequency-grid trade-offs. **Can we do better?** Yes — by representing not the call price directly but the *density* in a basis where the characteristic function gives the coefficients for free.

The COS method is what you get when you ask: "What basis is $\phi$ naturally aligned with?" Answer: the **Fourier-cosine basis** on an interval — and the coefficients fall out by inspection.

---

#### The Key Identity — Cosine Coefficients = Real Parts of $\phi$

For any function $f$ on $[a, b]$, the Fourier-cosine series is

$$f(x) = \frac{A_0}{2} + \sum_{n=1}^{\infty} A_n \cos\left(\frac{n \pi (x - a)}{b - a}\right),$$

with coefficients

$$A_n = \frac{2}{b - a} \int_a^b f(x) \cos\left(\frac{n \pi (x - a)}{b - a}\right) dx.$$

When $f$ is a probability density, the coefficient $A_n$ is exactly an **expectation**:

$$A_n = \frac{2}{b - a} \mathbb{E}\left[\cos\left(\frac{n \pi (X - a)}{b - a}\right)\right] = \frac{2}{b - a} \text{Re}\left[\phi\left(\frac{n \pi}{b - a}\right) e^{-i n \pi a / (b - a)}\right],$$

using $\cos(\theta) = \text{Re}[e^{i\theta}]$ and the definition $\phi(\omega) = \mathbb{E}[e^{i\omega X}]$.

**That's the magic.** The cosine coefficients of any probability density are read off directly from the characteristic function — no integration, no inversion. The catch: if the density's support extends beyond $[a, b]$, the truncation error grows. For sufficiently large $[a, b]$ this is negligible.

---

#### The Pricing Formula

The European call price is $C = e^{-rT} \mathbb{E}[(S_T - K)^+] = e^{-rT} \int (e^x - K)^+ f(x) dx$ in log-prices $x = \ln S_T$. Substitute the cosine expansion of $f$ and swap sums:

$$C(K) \approx e^{-rT} \sum_{n=0}^{N-1}{}' \text{Re}\left[\phi(\omega_n) e^{-i \omega_n a}\right] \cdot V_n,$$

where $\omega_n = n \pi / (b - a)$, the prime on the sum means the $n = 0$ term is halved, and

$$V_n = \frac{2}{b - a} \int_a^b (e^x - K)^+ \cos\left(\frac{n \pi (x - a)}{b - a}\right) dx$$

are the cosine coefficients of the **payoff function**. Crucially, these have **closed-form expressions** for vanilla calls and puts:

$$V_n^{\text{call}} = \frac{2}{b - a}\big(\chi_n(\ln K, b) - K \cdot \psi_n(\ln K, b)\big),$$

with

$$\chi_n(c, d) = \frac{1}{1 + (\omega_n)^2}\big[\cos(\omega_n (d - a)) e^d - \cos(\omega_n (c - a)) e^c + \omega_n \sin(\omega_n (d - a)) e^d - \omega_n \sin(\omega_n (c - a)) e^c\big],$$

$$\psi_n(c, d) = \frac{1}{\omega_n}\big[\sin(\omega_n (d - a)) - \sin(\omega_n (c - a))\big]$$

(for $n \ge 1$; the $n = 0$ case is a simple integral).

**The takeaway:** for European vanilla, the entire pricer is a sum of $N$ terms, each requiring one evaluation of $\phi$ and a few trig functions. No FFT, no damping. Pure algebra.

---

#### Why It Often Beats Carr–Madan

**Convergence rate.** For smooth densities (Heston, Black–Scholes, Merton — anything with $C^\infty$ density on its support), the cosine-series coefficients $A_n$ decay **exponentially** in $n$. Truncating at $N$ terms gives error $O(e^{-cN})$ for some constant $c$ depending on the smoothness.

Carr–Madan FFT, by contrast, has algebraic convergence: error $O(N^{-p})$ for some small $p$ (typically 1–2). To match COS at $N = 64$, Carr–Madan typically needs $N = 4096$ — a 64× speedup right there.

**No damping parameter.** Carr–Madan requires choosing $\alpha$ correctly; COS has no equivalent knob.

**Simpler code.** The whole COS pricer is ~30 lines of Python. Carr–Madan with all the FFT bookkeeping is more like 100.

**Known truncation control.** The interval $[a, b]$ has a clear meaning: it should enclose the bulk of the density. Standard choice for log-stock $X = \ln S_T$:

$$a = c_1 - L \sqrt{c_2 + \sqrt{c_4}}, \qquad b = c_1 + L \sqrt{c_2 + \sqrt{c_4}},$$

with $L \approx 8$–$12$ standard deviations and $c_n$ the $n$-th cumulant of $X$. This is a heuristic but reliable for unimodal smooth densities.

---

#### When COS Loses to Carr–Madan

| Situation | Better choice |
| --- | --- |
| Smooth Heston/Merton density, vanilla European | **COS** (faster, simpler) |
| Variance Gamma / CGMY (heavy tails) | **Carr–Madan** (COS truncation harder) |
| Discontinuous density / digital payoff | **Carr–Madan** (COS smoothness assumption fails) |
| Bermudan / early exercise | **COS** with backward recursion (specialized variant) |
| Path-dependent (Asian) | Neither — use PDE or MC |

For "vanilla European on Heston / BS / Merton at hundreds of strikes" — which is the calibration loop's bread and butter — COS is the production default in modern code.

---

#### Worked Numbers — Heston Vanilla via COS

Heston: $\kappa = 1.5$, $\theta = 0.04$, $\sigma_v = 0.3$, $\rho = -0.7$, $v_0 = 0.04$, $S_0 = K = 100$, $T = 1$, $r = 0.04$ (matching the 39.11 ADI example).

Compute the cumulants of $X_T = \ln S_T$ analytically (Heston has closed-form cumulant expressions). Set $L = 10$, get $[a, b] \approx [-1.0, 1.0]$ in log-moneyness.

| $N$ | $C(100)$ | Error (vs. fine-grid Carr–Madan reference 9.7799) |
| --- | --- | --- |
| 16 | 9.7787 | $1.2 \times 10^{-3}$ |
| 32 | 9.7799 | $\lt 10^{-5}$ |
| 64 | 9.7799 | $\lt 10^{-7}$ |
| 128 | 9.7799 | $\lt 10^{-9}$ |

**$N = 32$ already gives sub-cent accuracy.** Compare to Carr–Madan FFT, which typically needs $N = 4096$ for similar accuracy. The convergence is exponential, not polynomial.

---

#### Tuning the Two Knobs

##### Truncation $[a, b]$

Pick $L$ standard deviations of cumulants:

$$[a, b] = [\bar{c} - L \sigma_X,  \bar{c} + L \sigma_X],$$

where $\bar{c}$ and $\sigma_X$ come from the cumulants of $\ln S_T$. **$L = 10$** is a robust default; smaller $L$ saves terms but risks tail truncation; larger $L$ wastes terms. For heavy-tailed models, push $L$ higher.

##### Series length $N$

Start with $N = 64$. Halve and double: if doubling barely changes the price, you're converged. For most production Heston work, $N = 32$–$64$ is sufficient.

##### Sanity check

Compute the price for several $N$ and verify the convergence is **exponential** (each doubling roughly squares the relative accuracy). If you see only polynomial convergence, your truncation $[a, b]$ is too tight or your density is non-smooth.

---

#### Common Pitfalls

- **Truncation too tight.** Bulk of the density spills outside $[a, b]$ — the cosine series tries to fit a non-zero density at the boundary, introducing oscillations. Symptom: COS price oscillates as $N$ grows. Fix: enlarge $L$.
- **Truncation too wide.** Cosine series wastes terms representing zero density. Slower convergence. Fix: tighten $L$.
- **Wrong cumulants.** $a, b$ depend on the cumulants of the log-price under the model's risk-neutral measure. Get them right; for Heston they're closed-form, for jump models too.
- **Discontinuous payoffs.** Digital options have a jump discontinuity in the payoff $V_n$ coefficients, killing exponential convergence. For digitals, use a smoothed-payoff variant or just stick with Carr–Madan.
- **Negative-strike or zero-strike numerical artefacts.** $\ln K$ blows up at $K = 0$. Always use a small positive lower strike when scanning ATM/OTM grids.
- **Forgetting the prime on the sum.** The $n = 0$ term must be halved — easy bug, gives a constant price offset.

---

#### Bermudan / American Extension

For Bermudan options (early exercise at finite set of dates), COS extends via **backward recursion**: at each exercise date, compute the continuation value $\mathbb{E}[V(t_{k+1}, S) | S(t_k)]$ as another COS-style expansion, take the max with the exercise payoff, and proceed. The complexity is $O(N^2 M)$ where $M$ is the number of exercise dates — still very fast.

For genuinely American (continuous exercise), Bermudan with many dates approximates well; the limit is approached as $M \to \infty$.

---

#### Follow-Up Questions

- **Q**: Why do COS coefficients fall out of the characteristic function?
  **A**: Because the cosine coefficient `A_n` of a density is exactly `(2/(b−a))·E[cos(ω_n·(X − a))]`, which equals `(2/(b−a))·Re[E[exp(i·ω_n·(X − a))]] = (2/(b−a))·Re[φ(ω_n)·exp(−i·ω_n·a)]`. The real part of `φ` at the cosine harmonics is **literally** the cosine series of the density.
- **Q**: How is COS faster than Carr–Madan despite both using the characteristic function?
  **A**: Convergence rate. COS converges exponentially in `N` for smooth densities (each doubling of `N` gains many more digits), while Carr–Madan converges at most polynomially due to the FFT discretization of an unbounded integral. For 8-digit accuracy: COS uses ~64 characteristic-function evaluations; Carr–Madan uses ~4096.
- **Q**: When does COS fail?
  **A**: (1) Densities with discontinuities or near-singularities (e.g., very heavy tails like Variance Gamma at large `|x|`). (2) Truncation interval choice that misses tail mass. (3) Discontinuous payoffs (digitals). (4) Path-dependent products. In all these cases, fall back to Carr–Madan or PDE/MC.
- **Q**: What's the relationship to wavelet methods?
  **A**: COS is essentially a Fourier-series projection on a finite interval. Wavelet methods (Daubechies, Haar) use localized basis functions — better for non-smooth densities (e.g., heavy-tailed jumps), worse for smooth ones. The "right" basis depends on the model's regularity.
- **Q**: How do you choose the truncation interval?
  **A**: Compute the cumulants `c_1, c_2, c_4` of the log-price (closed form for Heston, Merton, BS) and set `a = c_1 − L·√(c_2 + √c_4)`, `b = c_1 + L·√(c_2 + √c_4)` with `L ≈ 10`. Halve and double `L` to verify the price doesn't drift. For heavy tails, push `L` to 15 or 20.

---

#### Memory Hook

> **The trick** — expand the density in cosines on $[a, b]$. The coefficients are real parts of $\phi$ at the harmonics $\omega_n = n\pi/(b-a)$. No FFT, no damping.
>
> **The pricing formula** — $C \approx e^{-rT} \sum_n \text{Re}[\phi(\omega_n) e^{-i\omega_n a}] V_n$, with $V_n$ closed-form for vanilla payoffs.
>
> **The win** — exponential convergence: $N = 64$ for 8-decimal accuracy on Heston, vs. $N = 4096$ for Carr–Madan FFT.
>
> **The catch** — needs smooth density and a sensible truncation interval. Falls back to Carr–Madan for heavy tails or discontinuous payoffs.

---

**Board Sketch**:
```
Density on [a, b]:
   f(x) ≈ (A_0 / 2) + Σ_{n=1}^{N−1} A_n · cos(nπ(x − a)/(b − a))

Coefficient identity:
   A_n = (2/(b−a)) · Re[φ(ω_n) · e^{−iω_n a}],     ω_n = nπ/(b − a)
   ↑ direct from definition of characteristic function

Pricing formula:
   C ≈ e^{−rT} · Σ_n Re[φ(ω_n) · e^{−iω_n a}] · V_n
   V_n = cosine coefficients of the payoff (closed form for vanilla)

Truncation:
   [a, b] = [c_1 − L·√(c_2 + √c_4),  c_1 + L·√(c_2 + √c_4)]
   L ≈ 10 std-dev (default).
   c_1, c_2, c_4: cumulants of ln S_T (closed form for Heston, BS).

Convergence:
   smooth density → exponential in N.
   N = 32–64 → 8 digits accuracy.

Comparison with Carr–Madan FFT:
   COS: O(N) per strike, exponential convergence, no damping.
   FFT: O(N log N), polynomial convergence, needs α tuning.

Limits:
   COS: best for smooth densities + European vanilla.
   Carr–Madan: more robust for heavy tails, discontinuous payoffs.
   Bermudan: COS via backward recursion.
   Path-dependent: neither — use PDE or MC.
```

**Difficulty**: Senior

**Deep dive**: [Ch 18, §18.2.3: COS Method](ch18_greeks_transform_methods_calibration.md#section-18-2-3-cos-method-brief-1-page)

**Related**: [Carr–Madan FFT](#interview-fft), [Heston characteristic function](ch37_interview_vol_surface_models.md#interview-heston-cf), [Calibration](ch40_interview_calibration_production.md#interview-calibration)

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 38](ch38_interview_numerical_mc.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 40 →](ch40_interview_calibration_production.md)
