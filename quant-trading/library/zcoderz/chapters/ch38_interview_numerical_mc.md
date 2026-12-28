# Chapter 38: Numerical Methods I — Monte Carlo, SDE Discretization & MC Greeks

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 37](ch37_interview_vol_surface_models.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 39 →](ch39_interview_numerical_pde_transform.md)

---

## Overview

This chapter is the **Monte Carlo half** of the dev-distinguishing numerical
methods syllabus. It collects the interview questions a quant developer is
most likely to face on simulation-based pricing: pricing by sampling, time
discretization of SDEs, variance reduction, and the four standard ways to
get Greeks out of a Monte Carlo engine.

PDE / FDM / transform pricing live in [Chapter 39](ch39_interview_numerical_pde_transform.md).
For the surface-side context (smile, Heston, SABR) see
[Chapter 37](ch37_interview_vol_surface_models.md); for calibration and
production engineering see [Chapter 40](ch40_interview_calibration_production.md).

Each entry carries a metadata block (Family / Phase / Difficulty / Deep dive).

**Sub-sections** (in study order):

- [a. Monte Carlo & error scaling](#a-monte-carlo)
- [b. SDE discretization](#b-discretization)
- [c. Variance reduction](#c-variance-reduction)
- [d. MC Greeks](#d-mc-greeks)

---

## a. Monte Carlo & error scaling {#a-monte-carlo}

### 38.1 Explain Monte Carlo Option Pricing {#interview-monte-carlo}

| Field | Value |
| --- | --- |
| Family | Monte Carlo & error scaling |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Junior |
| Deep dive | [Ch 16, §16.3: Monte Carlo](ch16_feynman_kac_computational_pricing.md#section-16-3-minimal-monte-carlo-pricing), [Ch 17, §17.2: Advanced Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) |

#### The Core Question

The risk-neutral pricing formula says

$$V_0 = e^{-rT} \mathbb E^{\mathbb Q}[\Phi(S_T)].$$

That right-hand side is an **integral** — usually high-dimensional, usually with no closed form. How do you compute it on a computer? Monte Carlo answers: replace the integral by a *sample average*. The law of large numbers does the rest.

#### The Algorithm — Four Lines

Monte Carlo pricing is just risk-neutral expectation, computed by simulation.

**(1) Simulate.** Draw $N$ independent paths under the risk-neutral measure $\mathbb Q$. For Black–Scholes, the terminal price has a closed form:

$$S_T^{(i)} = S_0 \exp\left((r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T} \cdot Z_i\right), \qquad Z_i \overset{\text{iid}}{\sim} \mathcal N(0,1).$$

**(2) Evaluate.** Compute the payoff on each path: $\Phi_i = \Phi(S_T^{(i)})$. For a call this is $(S_T^{(i)} - K)^+$.

**(3) Average.** Take the sample mean of the payoffs:

$$\hat V_T = \frac{1}{N}\sum_{i=1}^N \Phi_i.$$

**(4) Discount.** Pull back to today:

$$\hat V_0 = e^{-rT} \hat V_T.$$

That's it. The whole engine fits on a napkin. Everything sophisticated in MC pricing — variance reduction, Greeks, American options, exotics — is a refinement of this four-line scaffold.

#### Why It Works — Two Theorems

**Law of Large Numbers** $\Rightarrow$ unbiasedness and consistency:

$$\hat V_T \xrightarrow{\text{a.s.}} \mathbb E^{\mathbb Q}[\Phi(S_T)] \quad \text{as } N \to \infty.$$

So the average converges to the true expectation, almost surely. The estimator is **unbiased** at every $N$ — $\mathbb E[\hat V_T] = \mathbb E^{\mathbb Q}[\Phi(S_T)]$ by linearity.

**Central Limit Theorem** $\Rightarrow$ error bars:

$$\sqrt{N} \cdot (\hat V_T - V_T) \xrightarrow{d} \mathcal N(0, \sigma_\Phi^2), \qquad \sigma_\Phi^2 := \mathrm{Var}^{\mathbb Q}(\Phi(S_T)).$$

The standard error of $\hat V_T$ is therefore $\sigma_\Phi / \sqrt{N}$, and a 95-percent confidence interval is

$$\hat V_T \pm 1.96 \cdot \frac{\hat \sigma_\Phi}{\sqrt{N}},$$

with $\hat\sigma_\Phi$ the sample standard deviation of the payoffs.

#### The $1/\sqrt{N}$ Scaling — The Single Most Important Fact

Error decays like $1/\sqrt{N}$. Two consequences worth internalising:

- **To halve the error, you must quadruple $N$.** Going from one-percent accuracy to one-tenth-percent accuracy is a 100× cost increase.

- **Convergence is independent of dimension.** $\sigma_\Phi$ may grow with the model's complexity, but the $\sqrt{N}$ rate does not. This is what makes MC the workhorse for high-dimensional pricing — basket options, multi-curve models, XVA — where grid-based methods (PDE/FDM) blow up exponentially in $d$ (the "curse of dimensionality").

> **Mental picture**: PDE methods are fast in low dimension and slow in high dimension. MC is *slow everywhere* but the *same kind of slow* in every dimension. Past $d \approx 4$, "the same slow" wins.

#### Sizing $N$ in Practice

A useful rule of thumb. To estimate a price $V$ to a relative error $\epsilon$ with 95-percent confidence:

$$N \approx \left(\frac{1.96 \cdot \sigma_\Phi}{\epsilon \cdot V}\right)^2.$$

For an at-the-money call worth $V \sim 10$ with payoff stdev $\sigma_\Phi \sim 15$:

| Target relative accuracy | Absolute target | Approximate $N$ |
| --- | --- | --- |
| 1 percent | 0.10 | $\sim 10^5$ |
| 0.1 percent | 0.01 | $\sim 10^7$ |
| 0.01 percent | 0.001 | $\sim 10^9$ |

Vanilla European: $10^5$ to $10^6$ paths is a typical desk run. Path-dependent exotics with kinky payoffs: $10^7$ to $10^8$. Rare-event payoffs (deep OTM digitals, far barriers) without variance reduction: borderline infeasible — that is why importance sampling exists.

#### Worked Example — European Call by MC

Take $S_0 = 100$, $K = 100$, $r = 0.05$, $\sigma = 0.20$, $T = 1$. Black–Scholes gives $V \approx 10.45$.

A quick MC pseudocode:

```
generate Z_1, ..., Z_N ~ N(0,1)
S_i   = S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z_i)
phi_i = max(S_i - K, 0)
V_hat = exp(-r*T) * mean(phi_i)
SE    = exp(-r*T) * std(phi_i) / sqrt(N)
```

With $N = 10^5$ this typically lands near $10.45 \pm 0.05$ — within one cent of the analytic price.

> **Note**: GBM admits an **exact** terminal-step simulation (no discretisation error). For models without that luxury (Heston, local vol, CIR), you have to time-step the SDE — which introduces a *second* source of error, the discretisation bias (covered in §38.3 and §38.9).

#### Why This Matters in Practice

- **Universality.** MC works for any payoff $\Phi$ — including path-dependent (Asians, lookbacks), barrier, basket, and callable structures. PDE methods need a custom grid and boundary treatment for each new payoff; MC just plugs in a new payoff function.

- **Curse-of-dimensionality immunity.** A 30-asset basket option is hopeless on a PDE grid (a $50^{30}$-cell grid has more cells than atoms in the universe). MC handles it the same way it handles a 1-asset call.

- **Natural fit for simulation-based stacks.** Risk engines (XVA, PFE, capital), regulatory exposure calculations, and stress testing are already simulation-based. Pricing inside those pipelines is essentially free.

- **The flip side.** Greeks (sensitivities) need extra care — naive bumping inherits the $\sigma_\Phi/\sqrt{N}$ noise, so stable gamma needs either many paths, common random numbers, pathwise/LR estimators, or AAD (covered in §38.10–§38.13).

#### Where MC Struggles

- **Early exercise.** American options need a *backward* recursion (compare immediate exercise to continuation value). Forward simulation alone does not give you that. The standard fix is **Longstaff–Schwartz (LSM)** — regress continuation values on basis functions of the path state, then exercise greedily. Works, but introduces regression bias.

- **Greeks of discontinuous payoffs.** Bumping a digital reproduces noise. Need likelihood-ratio (§38.10) or payoff smoothing.

- **Rare events.** A deep-OTM digital with $\mathbb P(\text{payoff} \gt 0) = 10^{-4}$ needs $\sim 10^8$ paths just to get a handful of nonzero contributions. Importance sampling (§38.7) is the cure.

- **Discretisation bias.** When you cannot simulate the SDE exactly (Heston, CIR, local vol), Euler/Milstein introduce a $O(\Delta t)$ bias *on top of* MC noise. MLMC (§38.9) is the modern way to control both at once.

#### Common Pitfalls

- **Forgetting to discount.** $V_0 = e^{-rT} \hat V_T$, not $\hat V_T$. Cheap mistake, expensive trade.

- **Using $\sigma$ from real-world dynamics.** Pricing happens under $\mathbb Q$, where the drift is $r$ (or $r - q$ for dividends), not the historical $\mu$. Mixing measures gives a wrong answer that "looks reasonable."

- **No confidence interval.** Reporting $\hat V_0$ without $\hat\sigma_\Phi/\sqrt{N}$ hides whether you have converged. Always print the standard error alongside the price.

- **Same seed across parameter sweeps.** Reusing the same RNG seed for every parameter introduces correlated noise that masquerades as smooth dependence on parameters. Reseed — or use common random numbers *deliberately* (see §38.12).

- **Confusing strong vs weak convergence.** Pricing is an expectation — only **weak** convergence matters. Strong convergence becomes relevant when each individual *path* of the discretised SDE has to track the true path (path-dependent payoffs, MLMC coupling).

#### Memory Hook

> **Four lines**: simulate under $\mathbb Q$, evaluate payoff, average, discount.
>
> **One rate**: error $\sim \sigma_\Phi / \sqrt{N}$. Halving the error costs 4×; tenth costs 100×.
>
> **One superpower**: dimension-independent convergence — the only general method that survives high $d$.
>
> **Three traps**: forgetting the discount factor, mixing measures, and missing error bars.

---

**Board Sketch**:
```
1. Simulate N paths under ℚ:  S_T^(i) ~ LogNormal
2. Payoff: Φ_i = (S_T^(i) - K)⁺
3. Estimate: V̂_T = (1/N) Σ Φ_i
4. Price: V₀ = e^(-rT) V̂_T
5. 95% CI: V̂ ± 1.96 × σ̂_Φ/√N

Convergence: O(1/√N) — independent of dimension!
```

**Difficulty**: Junior (fundamental method, 80% of interviews)

**Follow-up questions**:
- **Q**: How many paths do you need?  
  **A**: $N \approx (1.96 \sigma_\Phi / (\epsilon V))^2$ for relative-error target $\epsilon$. With $\sigma_\Phi \sim V$ the rough scaling is $N \sim 4/\epsilon^2$ — so $\epsilon = 0.01$ (1 percent) → $\sim 10^5$, $\epsilon = 0.001$ (0.1 percent) → $\sim 10^7$. Typical desk runs: $10^5$ to $10^6$ for vanilla (1 to 0.3 percent accuracy), $10^7$ to $10^8$ for exotics with kinky payoffs, more for rare-event payoffs.
- **Q**: How do you reduce variance?  
  **A**: **Antithetic variates** (pair each $Z_i$ with $-Z_i$), **control variates** (subtract a related quantity with known mean), **importance sampling** (tilt the distribution toward the payoff region), **stratified sampling** / **QMC** (cover the sample space more evenly).
- **Q**: How do you compute Greeks via Monte Carlo?  
  **A**: **Finite differences** (bump-and-reprice with common random numbers), **pathwise derivatives** (chain rule under the expectation, smooth payoffs), **likelihood ratio** (differentiate the density, handles kinks), **AAD** (reverse-mode automatic differentiation, all Greeks at constant cost).
- **Q**: What about American options?  
  **A**: Use **Longstaff–Schwartz (LSM)**: at each exercise date, regress the discounted continuation value on basis functions of the state, then exercise where the regressed continuation is below the immediate payoff.
- **Q**: Why is convergence rate $O(1/\sqrt N)$ independent of dimension?  
  **A**: It comes from the CLT applied to iid scalar payoffs. The dimension of the state can affect $\sigma_\Phi$, but not the $\sqrt{N}$ exponent. PDE/grid methods scale as $O(N^{-r/d})$ — directly hit by dimension.

**Deep dive**: [Ch 16, §16.3: Monte Carlo](ch16_feynman_kac_computational_pricing.md#section-16-3-minimal-monte-carlo-pricing), [Ch 17, §17.2: Advanced Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)

**Related**: [Risk-neutral pricing](ch35_interview_pricing_theory.md#interview-risk-neutral), [Variance reduction](#interview-variance-reduction), [American options](ch41_interview_american_exotics.md#interview-american), [Greeks computation](ch36_interview_black_scholes_greeks.md#interview-greeks-computation)

---

### 38.2 MC vs PDE: When to Use Which {#interview-mc-vs-pde}

| Field | Value |
| --- | --- |
| Family | Monte Carlo & error scaling |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.1: Finite Difference Methods for PDEs](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages), [Ch 17, §17.2: Advanced Monte Carlo Methods](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) |

#### The Core Question

PDE/FDM and Monte Carlo are *the same theorem viewed two ways* — Feynman–Kac says the price is both the solution of a parabolic PDE and a discounted risk-neutral expectation. So in principle either method gives the same answer. In practice they have completely different error structures, performance profiles, and weak spots. The question every quant developer must answer is: **for this product, which engine should I reach for?**

#### The Two Engines — One Theorem, Two Implementations

Feynman–Kac (informal): if $V(S, t)$ solves

$$\partial_t V + \mathcal L V - rV = 0, \qquad V(S, T) = \Phi(S),$$

then equivalently

$$V(S, t) = e^{-r(T-t)} \mathbb E^{\mathbb Q}[\Phi(S_T) \mid S_t = S],$$

where $\mathcal L$ is the infinitesimal generator of the SDE for $S$. Two paths, same destination:

- **PDE/FDM**: discretise the *operator equation* on a grid in $(S, t)$ space and step backward in time.

- **MC**: discretise the *expectation* by sampling forward paths of the SDE.

#### Side-by-Side Comparison

| Aspect | PDE / FDM | Monte Carlo |
| --- | --- | --- |
| **What you solve** | Backward parabolic PDE on a grid | Forward expectation via sampling |
| **Convergence rate** | $O((\Delta x)^2 + \Delta t)$ for Crank–Nicolson; spectral if smooth | $O(1/\sqrt{N})$ from CLT |
| **Dimensional scaling** | $O(N^d)$ — exponential in state dim $d$ | $O(N)$ — independent of $d$ |
| **Best regime** | Low-d ($d \le 3$), smooth payoff, full surface needed | High-d, path-dependent, exotic, simulation stacks |
| **Greeks** | Free and stable from the grid (read off neighbours) | Extra machinery (FD bumping, pathwise, LR, AAD) |
| **Early exercise** | Natural via free-boundary / LCP | Needs LSM regression |
| **Path-dependence** | State-augmentation (extra dimensions) | Trivial — just track running statistic on each path |
| **Sources of error** | Truncation, boundary, mesh | Sampling noise, discretisation bias |

#### Intuition — Grid vs Cloud

> **PDE is a grid.** You compute the *entire* value surface $V(S, t)$ in one solve. Solve once, read every spot/strike/maturity. Greeks are differences between adjacent grid cells — stable, cheap, accurate. But you need to put the grid somewhere, and a grid in $d$ dimensions has $N^d$ cells.

> **MC is a cloud.** You shoot $N$ darts forward in time and average their payoffs. You learn the price at *one* spot, *one* maturity, *one* set of parameters. But each dart is independent of the others' dimensions, so a 30-dimensional cloud costs the same as a 1-dimensional cloud per dart.

Trade the surface for high-dim insensitivity, or trade the dimension immunity for the surface — that is the whole choice.

#### The Decision Tree

```
 ┌─ Is the state dimension d ≤ 3?
 │   ├─ Yes → PDE / FDM (default)
 │   │     ├─ Need early exercise? → still PDE (free-boundary)
 │   │     ├─ Need full surface?   → still PDE (one solve = full surface)
 │   │     └─ Discontinuous payoff?→ PDE with mesh refinement / Rannacher
 │   │
 │   └─ No (d ≥ 4)
 │         ├─ Path-dependent payoff?      → Monte Carlo
 │         ├─ Many underlyings (basket)?  → Monte Carlo (+ QMC if smooth)
 │         ├─ Inside an XVA/PFE engine?   → Monte Carlo (already simulating)
 │         └─ Early exercise + high-d?    → MC + Longstaff–Schwartz
```

#### Why Dimension Tips the Balance

For a smooth $d$-dimensional integral, PDE error scales as $\epsilon \sim N^{-r/d}$ (where $r$ is the scheme order and $N$ is total grid points). MC error scales as $\epsilon \sim 1/\sqrt{N}$ — *no* $d$ in the exponent. Solve for the work to hit error $\epsilon$:

| Method | Work to achieve error $\epsilon$ |
| --- | --- |
| 2nd-order PDE in $d$ dims | $\epsilon^{-d/2}$ |
| Plain MC | $\epsilon^{-2}$ |

In one dimension, PDE wins ($\epsilon^{-1/2}$ vs $\epsilon^{-2}$). In four dimensions, they tie. Above four, MC pulls ahead and the gap widens fast.

#### Worked Examples

| Product | State dim | Path-dep? | Best engine | Why |
| --- | --- | --- | --- | --- |
| European call (BS) | 1 | No | PDE or closed form | Trivial |
| American put (BS) | 1 | No (free boundary) | PDE | Free-boundary natural in PDE |
| Up-and-out call | 1 | Mild (max) | PDE | Boundary on the grid |
| Asian arithmetic call | 2 (S, average) | Yes | MC | Path average kills 1D PDE; 2D PDE works but MC scales |
| Heston European call | 2 (S, v) | No | PDE (or Fourier) | 2D PDE is fine |
| Heston Asian | 3 (S, v, avg) | Yes | MC | Easier than 3D PDE with rough boundary |
| 5-asset basket call | 5 | No | MC | 5D PDE infeasible |
| XVA / PFE on a portfolio | 100+ | Yes | MC | Already a simulation stack |

#### Why This Matters in Practice

- **Vanilla desks live on PDEs.** Equity vol books quote off PDE solvers because Greeks are crucial and updates need to be fast over many strikes — PDE gives you the whole grid in one shot.

- **Exotic and XVA desks live on MC.** Path-dependence, basket structures, and counterparty exposure simulations are unworkable on a grid. MC is the only method that scales.

- **Cross-validation is standard practice.** Vanilla products that *both* methods can price are routinely cross-checked. PDE = MC (within MC error) is a strong sanity test that often catches bugs in either implementation.

- **Hybrid pipelines exist.** Some shops compute the inner derivative price by PDE and use MC to roll the outer state forward (e.g., AMC = American Monte Carlo with PDE inner solve).

#### Common Pitfalls

- **PDE boundary too close.** Setting $S_{\max} = 2 S_0$ for a long-dated call can let the boundary condition leak into the price. Rule of thumb: set $S_{\max}$ to $\sim 4$ to $8$ standard deviations of $\ln S_T$ above $S_0$.

- **MC Greeks without common random numbers.** Bumping a parameter while reseeding gives differences swamped by Monte Carlo noise. Always reuse the same $Z_i$ across the bumped runs (§38.12).

- **Trying to PDE a 5-dim model.** A $50^5$ grid has 312 million cells — feasible but punishing. Above $d = 3$, switch to MC.

- **Using MC for stable second-order Greeks of vanilla products.** Gamma from naive bumping is pure noise. PDE gamma is essentially free and stable. Don't fight the right tool.

- **Conflating "convergence rate" with "wall-clock speed".** PDE has a worse rate but enormous constants in its favour for low-d smooth problems. MC has a great rate but each path costs a full SDE simulation. *Always profile.*

#### Memory Hook

> **One theorem, two engines**: Feynman–Kac says PDE = expectation. Pick the engine that fits the *shape* of your product.
>
> **PDE for low-d, smooth, full-surface, early-exercise.** MC for high-d, path-dependent, exotic, simulation-stack.
>
> **The crossover is around $d = 4$**: below, PDE; above, MC.
>
> **When in doubt, run both** on a vanilla case as a sanity check.

---

**Board Sketch**:
```
Feynman–Kac:    PDE solution = E^Q[discounted payoff]
                ↑                              ↑
                Grid solver                    Forward simulation

PDE wins when:    d small, smooth payoff, want surface, need stable Greeks
MC  wins when:    d large, path-dep, exotic, fits a simulation pipeline

Crossover near d ≈ 4 (work scales ε^(-d/2) vs ε^(-2))
```

**Difficulty**: Junior (decision framework, 70% of dev interviews)

**Follow-up questions**:
- **Q**: Why does PDE error scale exponentially in dimension?  
  **A**: A grid with $N$ points per axis in $d$ dimensions has $N^d$ cells. Halving the mesh requires $2^d$× more memory and work. MC's $1/\sqrt{N}$ rate has no $d$ in the exponent — it pays in $\sigma_\Phi$ (which can grow with $d$), but the scaling exponent is invariant.
- **Q**: When would you use both for the *same* product?  
  **A**: Cross-validation. For a vanilla European call you can run PDE *and* MC and check they agree within MC error bars. Disagreement is a strong signal that one engine has a bug — boundary issue in PDE, measure mistake in MC, or RNG seeding in either.
- **Q**: What about American options in high dimension?  
  **A**: PDE is infeasible (free-boundary problem in $d \ge 4$ is brutal). Use **Longstaff–Schwartz Monte Carlo** — regress the continuation value on basis functions of the state at each exercise date, then exercise greedily. Has regression bias but scales with dimension.
- **Q**: When does QMC change the picture?  
  **A**: For smooth payoffs and *effective* low dimension (e.g., basket options after Brownian-bridge construction), QMC can give near-$O(1/N)$ convergence, narrowing MC's gap with PDE. But it does not save MC for early exercise or rare events. See §38.6.
- **Q**: How do hybrid PDE-MC schemes work?  
  **A**: One pattern: outer simulation rolls state forward (MC), inner pricing solves a PDE conditional on each outer state. Used in callable structures and some XVA inner-pricing setups. Trades engineering complexity for accuracy where neither pure method shines.

**Deep dive**: [Ch 17, §17.1: Finite Difference Methods for PDEs](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages), [Ch 17, §17.2: Advanced Monte Carlo Methods](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)

**Related**: [Monte Carlo](#interview-monte-carlo), [Finite difference](ch39_interview_numerical_pde_transform.md#interview-finite-difference), [American exercise](ch41_interview_american_exotics.md#interview-american-exercise)

---

## b. SDE discretization {#b-discretization}

<a id="interview-gbm"></a>
### 38.3 Explain Euler-Maruyama Scheme {#interview-euler-maruyama}

| Field | Value |
| --- | --- |
| Family | SDE discretization |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Junior |
| Deep dive | [Ch 10, §10.4: Euler-Maruyama](ch10_stochastic_differential_equations.md#section-10-4-euler-maruyama-numerical-method-8-pages), [Ch 17, §17.2.5: Discretization Bias vs Sampling Error](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-5-discretization-bias-vs-sampling-error-1-page) |

#### The Core Question

Most SDEs in practice — Heston, CIR, local vol, jump-diffusions — have **no closed-form solution**. To run a Monte Carlo, you need a way to sample paths of the SDE on a discrete time grid. Euler–Maruyama is the simplest such scheme: take Euler's classical ODE method and adapt it to handle a Brownian driver. It's the "hello world" of stochastic numerical methods, the default starting point for anything more sophisticated, and the workhorse you'll see in 80% of production MC engines.

#### The Scheme — One Line

For an SDE

$$\mathrm dX_t = \mu(X_t, t)  \mathrm dt + \sigma(X_t, t)  \mathrm dW_t,$$

with time step $\Delta t = T/N$ and grid $t_n = n \Delta t$, the **Euler–Maruyama** update is

$$X_{n+1} = X_n + \mu(X_n, t_n)  \Delta t + \sigma(X_n, t_n)  \sqrt{\Delta t}  Z_{n+1}, \qquad Z_{n+1} \overset{\text{iid}}{\sim} \mathcal N(0, 1).$$

That's the whole scheme. Drift × time + diffusion × Brownian increment. The Brownian increment $W_{t_{n+1}} - W_{t_n}$ has the law $\mathcal N(0, \Delta t)$, which we sample as $\sqrt{\Delta t}  Z_{n+1}$.

#### Where It Comes From — Two Perspectives

**Perspective 1 — Plug-and-chug.** Take the integral form of the SDE on $[t_n, t_{n+1}]$:

$$X_{n+1} = X_n + \int_{t_n}^{t_{n+1}} \mu(X_s, s)  \mathrm ds + \int_{t_n}^{t_{n+1}} \sigma(X_s, s)  \mathrm dW_s.$$

Approximate both integrands by their **left-endpoint** values $\mu(X_n, t_n)$ and $\sigma(X_n, t_n)$ (the Itô convention — non-anticipating). Then $\int_{t_n}^{t_{n+1}} \mathrm ds = \Delta t$ and $\int_{t_n}^{t_{n+1}} \mathrm dW_s = \Delta W_n \sim \mathcal N(0, \Delta t)$. Done.

**Perspective 2 — Lift Euler.** For an ODE $\mathrm d x = \mu(x, t)  \mathrm dt$, Euler's method is $x_{n+1} = x_n + \mu(x_n, t_n)  \Delta t$. For an SDE, just *append* a stochastic increment. The non-trivial bit: the increment is $\sqrt{\Delta t} Z$, not $\Delta t \cdot Z$, because Brownian motion has $\sqrt{\Delta t}$ scaling — and that single factor of $\sqrt{\Delta t}$ is what gives stochastic calculus its character.

#### Strong vs Weak Convergence — The Key Distinction

There are *two* natural ways to measure how close the discrete scheme is to the true SDE solution.

**Strong convergence** — pathwise. Pair each discrete path with the *same* underlying Brownian path used to generate the true SDE solution $X_T$. Then

$$\mathbb E  [  |X_T - X_T^{\Delta t}|  ] \le C  (\Delta t)^{\gamma_s}.$$

Euler–Maruyama achieves $\gamma_s = 1/2$ — *square-root* in the time step.

**Weak convergence** — distributional. We don't ask for the same path; we just compare expectations of test functions $f$:

$$\big|  \mathbb E[f(X_T)] - \mathbb E[f(X_T^{\Delta t})]  \big| \le C  (\Delta t)^{\gamma_w}.$$

Euler–Maruyama achieves $\gamma_w = 1$ — linear in the time step.

| Metric | What it measures | Euler–Maruyama order |
| --- | --- | --- |
| Strong | Pathwise distance from true path (same BM) | $O(\sqrt{\Delta t})$ |
| Weak | Difference in expectations | $O(\Delta t)$ |

> **Mental picture**: The strong order is bottlenecked by the *fluctuation* of $\Delta W$ (size $\sqrt{\Delta t}$), which the scheme cannot resolve below time-step resolution. The weak order benefits from cancellation when you average — Brownian fluctuations are mean-zero, so their effect on $\mathbb E[f]$ is one order smaller than their pathwise size.

#### Which Order Should You Care About?

- **Pricing** (one expectation, e.g. European option): only weak convergence matters. Euler is $O(\Delta t)$ — usually fine.

- **Path-dependent payoffs** (Asians, lookbacks, barriers): you're functionalising over the path, so strong convergence enters. Euler's $\sqrt{\Delta t}$ rate is often the limiting bottleneck.

- **MLMC coupling** (§38.9): MLMC depends critically on the *correlation* between coarse and fine paths. That correlation is governed by strong convergence. Euler's $\sqrt{\Delta t}$ rate hurts; Milstein's $O(\Delta t)$ rate helps.

- **Sensitivity / Greeks via pathwise differentiation**: chain rule along a path needs a strongly-convergent scheme.

#### Worked Example — GBM

For $\mathrm d S_t = \mu S_t  \mathrm dt + \sigma S_t  \mathrm dW_t$:

$$S_{n+1} = S_n + \mu S_n \Delta t + \sigma S_n \sqrt{\Delta t}  Z_{n+1} = S_n  (1 + \mu \Delta t + \sigma \sqrt{\Delta t}  Z_{n+1}).$$

Notice this can go **negative** (if $Z$ is very negative and $\Delta t$ is large enough). The exact GBM solution

$$S_T = S_0 \exp\left((\mu - \tfrac{1}{2}\sigma^2) T + \sigma W_T\right)$$

is strictly positive — a property Euler–Maruyama loses. For GBM, **always simulate the log first**:

$$\ln S_{n+1} = \ln S_n + (\mu - \tfrac{1}{2}\sigma^2) \Delta t + \sigma \sqrt{\Delta t}  Z_{n+1}.$$

This is exact (no discretisation error) for GBM because the log dynamics are linear in $W$ and the increments are Gaussian.

#### Worked Example — CIR (Where Euler Breaks)

For $\mathrm d r_t = \kappa (\theta - r_t)  \mathrm dt + \sigma \sqrt{r_t}  \mathrm dW_t$:

$$r_{n+1} = r_n + \kappa (\theta - r_n) \Delta t + \sigma \sqrt{r_n} \sqrt{\Delta t}  Z_{n+1}.$$

If $r_n$ is small and $Z$ is sufficiently negative, $r_{n+1}$ can go negative — at which point $\sqrt{r_{n+1}}$ is undefined and the scheme blows up. Standard fixes:

- **Reflection** (`r_{n+1} = max(r_{n+1}, 0)`) — biased but stable.

- **Full truncation** (use $\max(r_n, 0)$ inside the diffusion coefficient).

- **QE scheme** (Andersen) — designed specifically for CIR/Heston, preserves positivity, much better statistics. Industry standard.

#### Choosing Δt

The classic trade-off — discretisation bias vs computational cost — applies on top of the standard MC sampling-error trade-off.

```
Total MC error² ≈ (sampling)² + (discretisation bias)²
                = (σ_Φ / √N)²    + C·Δt²    (weak convergence)
```

For **weak**: the bias is $O(\Delta t)$, so to make bias small versus sampling error you want $\Delta t \sim 1/\sqrt N$. Quadrupling paths buys you a halving of the step (and total cost grows by $4 \times 2 = 8$).

For **strong** (path-dependent functionals): the pathwise error is $O(\sqrt{\Delta t})$, much harsher — to halve the *strong* error you need to *quarter* the step.

A common heuristic: 50–250 time steps per year for vanilla; 500–1000 for path-dependent; for fine-grain barriers, more.

#### Why This Matters in Practice

- **The default scheme.** Almost every prototype Monte Carlo starts with Euler. It's simple, robust, applies to any SDE you can write down, and lets you see the result before sweating optimisation.

- **The benchmark for everything else.** Milstein, predictor-corrector, QE, exponential schemes, MLMC — all are evaluated relative to Euler's $O(\sqrt{\Delta t})$ strong / $O(\Delta t)$ weak baseline.

- **The trap for Heston / CIR.** Naive Euler on $\sqrt v$ models produces negative variance, NaNs, and biased prices. Production Heston engines use QE or moment-matched schemes specifically because Euler is unsafe there.

- **The hidden bias.** When pricing with $N$ paths and $M$ steps, total cost is $O(NM)$ but error has *two* components — sampling $\sim 1/\sqrt N$ and bias $\sim \Delta t$. Increasing $N$ alone hits a bias wall. MLMC (§38.9) is the systematic fix.

#### Common Pitfalls

- **Negative variances / prices.** If your SDE has a positive process (variance, rate, intensity) and the diffusion coefficient vanishes at zero, Euler will routinely cross zero. Truncate, reflect, or switch schemes.

- **Forgetting the $\sqrt{\Delta t}$.** Multiplying by $\Delta t$ instead of $\sqrt{\Delta t}$ is a classic bug — your noise becomes vanishingly small and the simulation produces near-deterministic paths. Sanity check: print sample variance, expect $\sigma^2 T$.

- **Confusing strong and weak orders.** Citing $O(\sqrt{\Delta t})$ for European pricing is wrong — that's the strong order. Pricing only needs the weak rate $O(\Delta t)$.

- **Big steps + small drift = wild paths.** Heston with $\Delta t = 1$ year is a recipe for nonsense. Resolve characteristic times of the SDE: $1/\kappa$ for mean-reverting, $1/\sigma^2$ for high vol.

- **Ignoring boundary effects.** For barrier options, the discrete path can step *over* a barrier between grid points without registering a hit. Use Brownian-bridge probability corrections.

#### Memory Hook

> **One formula**: $X_{n+1} = X_n + \mu \Delta t + \sigma \sqrt{\Delta t} Z$ (drift × time + vol × Brownian step).
>
> **Two convergence orders**: strong $O(\sqrt{\Delta t})$ pathwise; weak $O(\Delta t)$ in expectation. Pricing only needs weak.
>
> **One trap**: positive processes ($\sqrt v$, $\sqrt r$) can go negative under Euler — use QE / log-Euler / reflection.
>
> **Sanity check**: when $\sigma = 0$, Euler–Maruyama collapses to Euler's ODE method. It does — the $\sqrt{\Delta t} Z$ term vanishes.

---

**Board Sketch**:
```
SDE: dX = μ(X,t) dt + σ(X,t) dW

Euler–Maruyama:
X_{n+1} = X_n + μ(X_n,t_n) Δt  +  σ(X_n,t_n) √Δt · Z_n
              ↑____________↑        ↑_______________↑
              Drift × time          Diffusion × Brownian step

Example (GBM, log form is exact):
log S_{n+1} = log S_n + (μ - ½σ²) Δt + σ √Δt · Z_n

Convergence:
   Strong: 𝔼|X_T - X̂_T| = O(√Δt)
   Weak:   |𝔼f(X_T) - 𝔼f(X̂_T)| = O(Δt)
```

**Difficulty**: Junior (basic simulation, 80% of interviews)

**Follow-up questions**:
- **Q**: What is strong vs weak convergence?  
  **A**: **Strong** — pathwise on the same Brownian, $\mathbb E[|X_T - X_T^{\Delta t}|] = O(\sqrt{\Delta t})$ for Euler. **Weak** — distributional, $|\mathbb E[f(X_T)] - \mathbb E[f(X_T^{\Delta t})]| = O(\Delta t)$ for Euler. For pricing (single expectation), only weak matters; for path-dependent payoffs and MLMC coupling, strong matters.
- **Q**: How do you simulate GBM exactly?  
  **A**: $S_T = S_0 \exp((r - \tfrac12 \sigma^2) T + \sigma \sqrt T  Z)$ for European pricing — one time step, no discretisation error. For path-dependent payoffs, simulate the *log* on a grid: $\ln S_{n+1} = \ln S_n + (r - \tfrac12 \sigma^2) \Delta t + \sigma \sqrt{\Delta t}  Z_{n+1}$, also exact.
- **Q**: What is the Milstein scheme?  
  **A**: Add a correction term capturing the Itô correction at the next order: $X_{n+1} = X_n + \mu \Delta t + \sigma \sqrt{\Delta t}  Z + \tfrac12 \sigma  \sigma'  ((\sqrt{\Delta t}  Z)^2 - \Delta t)$, where $\sigma' = \partial \sigma / \partial X$. Strong order improves to $O(\Delta t)$ — same as weak. See §38.4.
- **Q**: When does Euler fail badly?  
  **A**: (1) **Positive processes with $\sqrt{\cdot}$ diffusion** (CIR, Heston) — paths go negative, scheme breaks. (2) **Stiff SDEs** (large $\kappa$) — explicit Euler becomes unstable; use implicit/Milstein/predictor-corrector. (3) **Discontinuous boundaries** (barriers, knock-outs) — discrete grid can miss barrier hits between steps; use Brownian-bridge corrections.

**Deep dive**: [Ch 10, §10.4: Euler-Maruyama](ch10_stochastic_differential_equations.md#section-10-4-euler-maruyama-numerical-method-8-pages), [Ch 17, §17.2.5: Discretization Bias vs Sampling Error](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-5-discretization-bias-vs-sampling-error-1-page)

**Related**: [Monte Carlo](#interview-monte-carlo), [GBM](#interview-gbm), [Heston simulation](ch37_interview_vol_surface_models.md#interview-heston), [Milstein](#interview-milstein)

---

### 38.4 Milstein vs Euler–Maruyama (Strong Order) {#interview-milstein}

| Field | Value |
| --- | --- |
| Family | SDE discretization |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 10: Milstein Scheme](ch10_stochastic_differential_equations.md#higher-order-methods-milstein-scheme) |

#### The Core Question

Euler–Maruyama has strong order $1/2$. That's painful — to halve the *pathwise* error, you have to *quarter* the time step. Can we do better with a one-line change to the scheme? Yes: keep one more term in the Itô–Taylor expansion. That term is the **Milstein correction**, and it lifts the strong order from $1/2$ to $1$ at almost no extra cost.

#### Where Euler Loses an Order

Recall Itô's lemma applied to $\sigma(X_t, t)$ along a small interval $[t_n, t_{n+1}]$:

$$\sigma(X_t, t) = \sigma(X_n, t_n) + \int_{t_n}^t \mathcal L \sigma  \mathrm ds + \int_{t_n}^t \sigma  \partial_x \sigma  \mathrm dW_s + \dots$$

Plug back into the integral form of the SDE and integrate again. The leading new term — the one Euler throws away — is

$$\sigma(X_n)  \partial_x \sigma(X_n) \int_{t_n}^{t_{n+1}} \int_{t_n}^s \mathrm dW_u  \mathrm dW_s = \tfrac{1}{2}  \sigma(X_n)  \sigma'(X_n)  \big((\Delta W_n)^2 - \Delta t\big).$$

The double Itô integral $\int\int \mathrm dW  \mathrm dW$ has the closed form $\tfrac12 ((\Delta W)^2 - \Delta t)$ — a consequence of $W^2 - t$ being a martingale (or equivalently of $(\mathrm dW)^2 = \mathrm dt$). This is the **Milstein term**.

#### The Milstein Scheme

Pulling everything together, for an SDE $\mathrm dX_t = \mu(X_t)  \mathrm dt + \sigma(X_t)  \mathrm dW_t$:

$$\boxed{ X_{n+1} = X_n + \mu(X_n)  \Delta t + \sigma(X_n)  \Delta W_n + \tfrac{1}{2}  \sigma(X_n)  \sigma'(X_n)  \big((\Delta W_n)^2 - \Delta t\big) }$$

with $\Delta W_n = \sqrt{\Delta t}  Z_n$, $Z_n \sim \mathcal N(0,1)$, and $\sigma'(x) = \partial_x \sigma(x)$.

Three readings of the same formula:

- **Code reading**: Euler plus one extra line that uses the *derivative of the diffusion coefficient*.

- **Stochastic-Taylor reading**: Euler is the order-1 truncation of the Itô–Taylor expansion; Milstein is the order-2 truncation.

- **Itô-correction reading**: $\sigma  \sigma'$ is exactly what shows up in the Itô correction for $\sigma(X)$. Milstein subtracts the *expected* contribution (`Δt`) and keeps only the *fluctuating* part (`(ΔW)² − Δt`).

#### Convergence Order — Side-by-Side

| Scheme | Strong order | Weak order | New ingredient |
| --- | --- | --- | --- |
| Euler–Maruyama | $\tfrac{1}{2}$ | $1$ | none |
| Milstein | $1$ | $1$ | $\sigma' = \partial_x \sigma$ |
| Higher-order Itô–Taylor (1.5) | $\tfrac{3}{2}$ | $2$ | also $\mu', \mu''$, multiple integrals |

Strong order doubles for free *in the 1-D case*. Weak order is unchanged — Milstein doesn't help if you only care about expectations of one terminal payoff.

> **Why doesn't weak improve?** The Milstein correction has mean zero ($\mathbb E[(\Delta W)^2 - \Delta t] = 0$ since $\mathrm{Var}(\Delta W) = \Delta t$). Adding a mean-zero term changes pathwise behaviour (strong) but not first-moment expectations (weak). Higher weak order requires controlling higher-moment errors of the *drift* too.

#### When Strong Order Actually Matters

Pricing a vanilla European has weak-only requirements — Euler is fine. Strong order matters when:

- **Path-dependent payoffs.** Asians, lookbacks, barriers — the payoff is a *functional* of the whole path. Pathwise accuracy lifts directly into payoff accuracy.

- **MLMC coupling** (§38.9). MLMC's variance-reduction power is governed by $\mathrm{Var}(P_\ell - P_{\ell-1})$, which depends on how *closely paths track* across levels. Milstein's $O(\Delta t)$ strong rate halves the level work; this is huge in MLMC cost models.

- **Pathwise-derivative Greeks.** Differentiating along a path uses chain rule on the discrete update — needs strong tracking.

- **Calibrated short-rate models with stiff dynamics.** Strong order helps stabilise the per-path response.

#### Worked Example — Milstein for GBM

For $\mathrm dS_t = \mu S_t  \mathrm dt + \sigma S_t  \mathrm dW_t$: $\sigma(S) = \sigma S$, so $\sigma'(S) = \sigma$. The Milstein update is

$$S_{n+1} = S_n + \mu S_n \Delta t + \sigma S_n \Delta W_n + \tfrac{1}{2}  \sigma S_n \cdot \sigma  ((\Delta W_n)^2 - \Delta t).$$

Equivalently, $S_{n+1} = S_n  (1 + \mu \Delta t + \sigma \Delta W_n + \tfrac12 \sigma^2 ((\Delta W_n)^2 - \Delta t))$. For GBM there's no practical reason to use this — log-Euler is *exact* — but it illustrates the structure.

#### Worked Example — Milstein for CIR

For $\mathrm dr_t = \kappa(\theta - r_t)  \mathrm dt + \sigma \sqrt{r_t}  \mathrm dW_t$: $\sigma(r) = \sigma \sqrt{r}$, so $\sigma'(r) = \sigma / (2\sqrt{r})$. The Milstein update:

$$r_{n+1} = r_n + \kappa(\theta - r_n) \Delta t + \sigma \sqrt{r_n}  \Delta W_n + \tfrac{1}{4}  \sigma^2  \big((\Delta W_n)^2 - \Delta t\big).$$

The $\tfrac14 \sigma^2$ term doesn't depend on $r_n$ — it's a constant offset per step. It also reduces the chance of going negative compared to plain Euler. (Production CIR/Heston still uses QE, but Milstein is a simple upgrade if you're stuck with plain Euler.)

#### The Multi-Dimensional Catch

In dimension $d \ge 2$ with $m$ independent Brownian drivers, Milstein needs **iterated double Itô integrals**:

$$I_{ij}^n = \int_{t_n}^{t_{n+1}} \int_{t_n}^s \mathrm dW_u^i  \mathrm dW_s^j.$$

For $i = j$ these have the closed form $\tfrac12 ((\Delta W^i)^2 - \Delta t)$. For $i \ne j$ they don't — they are genuinely new random variables with no simple sampling rule. Two cases:

- **Commutative noise** ($\sigma_i \partial_x \sigma_j = \sigma_j \partial_x \sigma_i$): the cross-integrals cancel out and Milstein simplifies. Many financial models (e.g., diagonal-noise affine models) fall here.

- **Non-commutative noise**: you have to either (i) sample $I_{ij}$ approximately (Lévy area sampling — non-trivial) or (ii) drop the cross terms and accept loss of strong order. In practice many shops just use Euler with a smaller step in the multi-dim case.

#### Cost vs Benefit

The per-step cost of Milstein is essentially the same as Euler — one extra multiply per step in 1-D. The strong-order *doubling* means:

- For the *same* strong error tolerance, Milstein's step can be the *square root* of Euler's: $\Delta t_\text{Milstein} \sim \sqrt{\Delta t_\text{Euler}}$, since Euler's strong error scales as $\sqrt{\Delta t}$ vs Milstein's $\Delta t$. So if Euler needs $10^4$ steps, Milstein needs only $\sim 10^2$ — a quadratic reduction in step count. Big win.

- For the *same* weak error (pricing), no improvement. Don't bother — use Euler.

- In MLMC, Milstein lets you halve the number of levels needed for a target accuracy. Significant cost reduction for path-dependent products under stochastic vol or stochastic rates.

#### Why This Matters in Practice

- **Path-dependent + non-trivial diffusion = Milstein.** The poster child is barrier or Asian under stoch vol. Don't pay the strong-order tax of plain Euler.

- **MLMC engines virtually always use Milstein**, because MLMC is *built on* coupled paths — strong order is its currency.

- **Multi-asset models often live with Euler.** Lévy-area integrals are nasty; the engineering cost of Milstein in $d \ge 2$ usually doesn't justify the gain unless you're in MLMC or the problem is very stiff.

- **For Heston/CIR, Milstein is a *small* upgrade over Euler** but **a much smaller upgrade than QE**. QE preserves positivity *and* matches first two moments — different and more important property than strong order.

#### Common Pitfalls

- **"Milstein is always better than Euler."** Not for vanilla pricing — only weak order matters there, and they are equal. The cost-benefit only kicks in for path-dependent payoffs, MLMC, or pathwise Greeks.

- **Multi-dim Milstein without Lévy area.** If you naively plug in $\tfrac12 ((\Delta W)^2 - \Delta t)$ in the multi-dim case you silently *lose* the cross-integrals and don't actually achieve strong order 1.

- **Constant-diffusion models.** If $\sigma$ is constant, $\sigma' = 0$ and Milstein collapses to Euler. Nothing to gain.

- **Forgetting the sign of the correction.** $((\Delta W)^2 - \Delta t)$, not $(\Delta W)^2$. Without the $-\Delta t$ subtraction, you've introduced a *bias* of $\tfrac12 \sigma\sigma'  \Delta t$ per step.

- **Believing positive processes can't go negative under Milstein.** They still can — Milstein doesn't enforce positivity. For CIR/Heston use QE or full-truncation, not Milstein.

#### Memory Hook

> **Euler + one term = Milstein**: the term is $\tfrac12  \sigma  \sigma' \cdot ((\Delta W)^2 - \Delta t)$.
>
> **Strong order doubles** ($1/2 \to 1$); **weak order does not** (still $1$). So Milstein helps path-dependent / MLMC / pathwise Greeks, not vanilla pricing.
>
> **In 1-D it's free; in $d \ge 2$ you pay in Lévy-area complexity** — Euler is often the practical default in multi-dim, with QE for $\sqrt v$ models.
>
> **Mnemonic for the correction**: $((\Delta W)^2 - \Delta t)$ has mean zero — it removes the part Euler already captures by accident and keeps the fluctuation Euler misses.

---

**Board Sketch**:
```
Euler:    X_{n+1} = X_n + μ Δt + σ ΔW
Milstein: X_{n+1} = X_n + μ Δt + σ ΔW + ½ σ σ' [(ΔW)² − Δt]
                                       ↑________________↑
                                       Itô-Taylor next term

Strong order:  Euler ½ → Milstein 1   (path tracking doubles)
Weak order:    Euler 1 = Milstein 1   (pricing is unchanged)

Multi-dim catch: needs iterated integrals ∫∫ dW^i dW^j (Lévy area)
                 → Euler is often the practical default in d ≥ 2
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: Why doesn't Milstein improve weak order?  
  **A**: The Milstein correction has mean zero — $\mathbb E[(\Delta W)^2 - \Delta t] = 0$. Adding a mean-zero term improves pathwise tracking (strong) but doesn't change first-moment expectations (weak). To get higher weak order, you'd need to add drift-side corrections too (Itô–Taylor 2.0).
- **Q**: Why is multi-dim Milstein hard?  
  **A**: The cross-derivative terms involve double integrals $\int\int \mathrm dW^i  \mathrm dW^j$ for $i \ne j$ that don't have a simple closed form. You either restrict to *commutative* noise (where they cancel) or sample the Lévy area numerically — non-trivial. In practice many engines stick with Euler in multi-dim and accept the strong-order penalty.
- **Q**: Does Milstein preserve positivity for CIR?  
  **A**: No, it can still go negative — the correction term is unsigned. For CIR/Heston, QE (Andersen) or full-truncation Euler is the production answer. Milstein is a small improvement on Euler but not a positivity guarantee.
- **Q**: Where does the formula $\tfrac12 ((\Delta W)^2 - \Delta t)$ come from?  
  **A**: It's the closed form of the iterated Itô integral $\int_{t_n}^{t_{n+1}} \int_{t_n}^s \mathrm dW_u  \mathrm dW_s$ — equivalent to integrating $W$ against itself, which by Itô's lemma equals $\tfrac12 W^2 - \tfrac12 t$. Direct consequence of $W^2 - t$ being a martingale.
- **Q**: Why does MLMC need Milstein?  
  **A**: MLMC saves work by exploiting *coupled* coarse and fine paths — the variance of $P_\ell - P_{\ell-1}$ depends on how well the two levels track each other. Strong convergence rate sets that variance: with Milstein's $O(\Delta t)$ strong rate, $\mathrm{Var}(P_\ell - P_{\ell-1}) = O(\Delta t_\ell)$ vs Euler's $O(\sqrt{\Delta t_\ell})$. The complexity theorem behind MLMC needs strong order $\gt 1/2$ to hit the optimal $O(\epsilon^{-2})$ work bound.

**Deep dive**: [Ch 10: Milstein Scheme](ch10_stochastic_differential_equations.md#higher-order-methods-milstein-scheme)

**Related**: [Monte Carlo](#interview-monte-carlo), [Euler–Maruyama](#interview-euler-maruyama), [MLMC](#interview-mlmc)

---

## c. Variance reduction {#c-variance-reduction}

### 38.5 Explain Variance Reduction (Antithetic and Control Variates) {#interview-variance-reduction}

| Field | Value |
| --- | --- |
| Family | Variance reduction |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Junior |
| Deep dive | [Ch 16, §16.3.2: Variance Reduction](ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques), [Ch 17, §17.2: Advanced Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) |

#### The Core Question

Plain Monte Carlo error scales as $\sigma_\Phi / \sqrt{N}$. To halve the error you have to **quadruple** $N$ — buying the next decimal place is expensive. Variance reduction asks the obvious question: instead of fighting the $\sqrt N$ rate, can we shrink the constant $\sigma_\Phi$? Answer: yes, often dramatically. The two workhorse techniques — **antithetic variates** and **control variates** — are essentially free to implement and routinely give 2× to 10× variance reductions on the desk.

#### The Lever — Reduce $\sigma_\Phi^2$, Not Increase $N$

Monte Carlo standard error: $\mathrm{SE}(\hat V) = \sigma_\Phi / \sqrt{N}$.

Two ways to make the bar smaller:

| Approach | Cost to halve error |
| --- | --- |
| Brute force: more paths | $N \to 4N$ (4× compute) |
| Variance reduction: shrink $\sigma_\Phi^2$ by factor 4 | "Free" — same $N$, same paths |

A 4× variance cut buys you a 2× error cut for *zero extra paths*. That's why every production MC engine ships with at least one variance reduction trick built in.

---

#### Technique 1 — Antithetic Variates

**The idea.** For every random draw $Z_i \sim \mathcal N(0, 1)$, also use its opposite $-Z_i$. By the symmetry of the standard normal, $-Z_i$ is also a valid draw. Average the two payoffs into one estimator:

$$\hat\Phi_i = \tfrac{1}{2}\big[\Phi(Z_i) + \Phi(-Z_i)\big].$$

Then average over $i = 1, \dots, N/2$ pairs:

$$\hat V_T^{\text{ant}} = \frac{1}{N/2}\sum_{i=1}^{N/2} \hat\Phi_i.$$

That uses $N/2$ Gaussian samples but $N$ payoff evaluations — the same compute as plain MC with $N$ samples, just *paired*.

**Why it works.** Variance of one paired estimator:

$$\mathrm{Var}(\hat\Phi_i) = \tfrac{1}{4}\big[\mathrm{Var}(\Phi(Z)) + \mathrm{Var}(\Phi(-Z)) + 2 \mathrm{Cov}(\Phi(Z), \Phi(-Z))\big].$$

By symmetry $\mathrm{Var}(\Phi(Z)) = \mathrm{Var}(\Phi(-Z)) = \sigma_\Phi^2$, so

$$\mathrm{Var}(\hat\Phi_i) = \tfrac{1}{2}\sigma_\Phi^2 (1 + \rho), \qquad \rho := \mathrm{Corr}(\Phi(Z), \Phi(-Z)).$$

Averaging over $N/2$ such pairs gives

$$\mathrm{Var}(\hat V_T^{\text{ant}}) = \frac{\mathrm{Var}(\hat\Phi_i)}{N/2} = \frac{\sigma_\Phi^2(1 + \rho)}{N}.$$

Compare to plain MC at the *same* $N$ payoff evaluations: $\mathrm{Var}(\hat V_T^{\text{plain}}) = \sigma_\Phi^2 / N$. The variance reduction factor is $(1+\rho)$:

| $\rho$ | Variance ratio (antithetic / plain) | Effective speedup |
| --- | --- | --- |
| $-1$ (perfect anti-correlation) | $0$ | $\infty$ |
| $-0.5$ | $0.5$ | 2× |
| $0$ | $1$ | none |
| $+0.5$ | $1.5$ | 0.67× — *worse* than plain MC |
| $+1$ | $2$ | 0.5× — twice the variance |

So antithetic helps when $\rho \lt 0$ — when $\Phi(Z)$ and $\Phi(-Z)$ are *negatively* correlated. (Some references quote variance ratio $\tfrac12(1+\rho)$ instead — that compares one pair-estimator to one plain sample, charging antithetic only one "draw" per pair. The fair-compute number is $(1+\rho)$.)

**When is $\rho \lt 0$?** When $\Phi$ is **monotone** in $Z$ (and hence in $S_T$). For a call, $\Phi(Z) = (S_0 e^{(r - \sigma^2/2)T + \sigma\sqrt T Z} - K)^+$ is non-decreasing in $Z$, so $\Phi(Z)$ and $\Phi(-Z)$ move in opposite directions — strong negative correlation.

> **Mental picture**: think of every Brownian path as a *direction*. Antithetic forces every direction to come paired with its mirror image. Symmetric noise cancels in the average; only the *asymmetry of the payoff* survives — that is where the price information is.

**When does antithetic fail?**

- **Symmetric payoffs in $Z$** (e.g., a payoff depending on $|S_T - S_0|$) — $\Phi(Z) = \Phi(-Z)$, so $\rho = +1$ and antithetic *hurts*.

- **Highly nonlinear or kinked payoffs** (digitals, barriers far from spot) — antithetic helps but only weakly.

- **Path-dependent payoffs** with multiple $Z$ inputs — you have to flip *all* the increments along the path, and the symmetry argument is murkier.

**Cost.** Effectively zero on the RNG side — generating $-Z_i$ is a sign flip. The two payoff evaluations per pair are real compute, but the comparison above already charges them: $N/2$ pairs cost the same as $N$ plain samples.

---

#### Technique 2 — Control Variates

**The idea.** Suppose you want to estimate $\theta = \mathbb E[X]$ (your unknown payoff), and you have access to a *correlated* random variable $Y$ whose expectation $\mathbb E[Y] = \mu_Y$ is **known exactly**. Build a new estimator:

$$\hat\theta_{\mathrm{cv}} = \bar X - \beta (\bar Y - \mu_Y).$$

This is unbiased: $\mathbb E[\hat\theta_{\mathrm{cv}}] = \mathbb E[\bar X] - \beta(\mathbb E[\bar Y] - \mu_Y) = \theta$.

**Why it works.** Compute the variance:

$$\mathrm{Var}(\hat\theta_{\mathrm{cv}}) = \mathrm{Var}(\bar X) - 2\beta \mathrm{Cov}(\bar X, \bar Y) + \beta^2 \mathrm{Var}(\bar Y).$$

Minimise over $\beta$:

$$\beta^\ast = \frac{\mathrm{Cov}(X, Y)}{\mathrm{Var}(Y)}.$$

Plug back:

$$\boxed{\mathrm{Var}(\hat\theta_{\mathrm{cv}}) / \mathrm{Var}(\bar X) = 1 - \rho_{XY}^2}$$

where $\rho_{XY} = \mathrm{Corr}(X, Y)$. The **variance reduction factor is $1 - \rho^2$**.

| $|\rho|$ | Variance reduction | Effective speedup |
| --- | --- | --- |
| $0.5$ | 25 percent | 1.33× |
| $0.7$ | 51 percent | 2× |
| $0.9$ | 81 percent | 5× |
| $0.95$ | 90 percent | 10× |
| $0.99$ | 98 percent | 50× |

The closer the control tracks the target, the bigger the prize. A correlation of 0.9 — common when control and target share most of the same risk — already buys 5×.

> **Geometric intuition**: think of each random variable as a vector in payoff-space. Subtracting the projection of $X$ onto $Y$ removes the part of $X$ that $Y$ already explains. What's left is *orthogonal* to $Y$ and has smaller variance. It is the same idea as residuals in regression.

**Estimating $\beta^\ast$ in practice.** You don't know $\beta^\ast$ exactly because you don't know the covariance. Two options:

- **Pilot run**: simulate $N_0$ paths (say one percent of total), compute sample covariance and variance, estimate $\hat\beta = \widehat{\mathrm{Cov}}(X, Y) / \widehat{\mathrm{Var}}(Y)$, then run the full $N$ paths with $\hat\beta$ fixed.

- **Plug-in from the same run**: estimate $\hat\beta$ from the same $N$ paths and use it. This introduces a (tiny) bias of order $1/N$, asymptotically negligible.

The plug-in is what most production engines do.

**Canonical financial control variates.**

| Target (unknown) | Control (known) | Why correlated |
| --- | --- | --- |
| Asian option (arithmetic average) | Geometric Asian (closed form via lognormal) | Same path, same noise — $\rho \approx 0.99$ |
| Asian option (arithmetic average) | European option same strike | Both monotone in $S_T$ — $\rho \approx 0.8$ to $0.9$ |
| Local-vol European | Black–Scholes European same strike | Same payoff, similar drift — $\rho \approx 0.95+$ |
| Heston European | Black–Scholes European | Diffusion shape similar — $\rho \approx 0.9$ |
| American put (LSM) | European put | Continuation value is similar — $\rho \approx 0.8$ |

The **geometric-Asian-as-control-for-arithmetic-Asian** trick is famous: it reduces variance by 50–100× and is the textbook example. Always reach for it on Asian pricing.

**Cost.** One extra evaluation of the control payoff per path, plus the closed-form $\mu_Y$. Usually a 5–20 percent overhead — and you typically save 5–10× in path count, so it is a huge net win.

---

#### Combining Both — Antithetic + Control

These are **orthogonal techniques**: antithetic exploits *symmetry of the noise*, control variates exploits *correlation with a known quantity*. You can stack them. Practical recipe:

1. Pair each $Z_i$ with $-Z_i$ (antithetic).

2. For each path, compute target payoff $X_i$ *and* control payoff $Y_i$.

3. Average antithetic pairs to get $\bar X$, $\bar Y$.

4. Apply control adjustment: $\hat V = \bar X - \hat\beta (\bar Y - \mu_Y)$.

Combined factors are usually multiplicative: $2 \times 5 = 10$× variance reduction is realistic for Asian-on-GBM. See §38.8 for stacking pitfalls.

---

#### Why This Matters in Practice

- **The first thing every MC desk implements.** Antithetic costs nothing to add and rarely hurts on monotone payoffs. Control variates take an afternoon and routinely save the desk a 5× cost factor on exotics.

- **It is how Asians are priced.** Production arithmetic-Asian engines essentially always use the geometric-Asian control. Without it, you'd need 50× more paths.

- **The idea generalises.** Importance sampling (§38.7) shifts probability mass; control variates remove explainable variance. They are complementary — both are "use what you know" tactics, just in different ways.

- **Free Greeks.** With control variates set up correctly (same $\beta$ across bumps, common random numbers), you can also get smoother Greeks — see §38.12.

#### Common Pitfalls

- **Using antithetic on a symmetric payoff.** If $\Phi(Z) = \Phi(-Z)$ — e.g., a straddle payoff that depends on $|S_T - K|$ — antithetic gives $\rho = +1$ and *doubles* your variance. Always check monotonicity.

- **Picking a control with low correlation.** If $|\rho| \lt 0.5$, variance reduction is below 25 percent — barely worth the implementation cost. Pilot-run to estimate $\rho$ before committing.

- **Forgetting to subtract the known mean.** $\hat\theta - \beta(\bar Y - \mu_Y)$ — the $\mu_Y$ is essential. Just adding $\beta\bar Y$ to your estimator gives a *biased* estimator with no variance reduction.

- **Using $\beta = 1$ blindly.** Optimal $\beta$ depends on $\mathrm{Cov}/\mathrm{Var}$. If your control has different scale than your target, $\beta = 1$ can be far from optimal. Always estimate $\hat\beta$.

- **Mixing antithetic with non-symmetric noise.** Rejection-sampling, importance-sampled draws, and other non-symmetric setups break the antithetic premise. Make sure your noise generator is symmetric about zero before pairing.

#### Memory Hook

> **Antithetic** = *symmetry trick*: each $Z$ goes with $-Z$. At fixed compute (payoff-eval count), variance ratio = $(1 + \rho)$ where $\rho = \mathrm{Corr}(\Phi(Z), \Phi(-Z))$. Helps when $\rho \lt 0$ — monotone payoffs.
>
> **Control variates** = *regression trick*: subtract a correlated known quantity. Variance ratio = $1 - \rho^2$. Best when you have a closed-form sibling of your target (geometric-Asian for arithmetic-Asian, BS for local-vol, etc.).
>
> **Both are free wins** — implementation cost is small, gain is multiplicative.
>
> **Failure modes**: symmetric payoffs (antithetic) and weak correlation (control variates).

---

**Board Sketch**:
```
ANTITHETIC:
  pair each Z_i  with  -Z_i
  Φ̂_i = ½ [Φ(Z_i) + Φ(-Z_i)]
  Var ratio (fixed payoff-eval count) = (1 + ρ)
                              ρ = Corr(Φ(Z), Φ(-Z))
  helps when ρ < 0  (monotone payoffs)

CONTROL VARIATES:
  V̂_cv = X̄ − β (Ȳ − μ_Y)        μ_Y = known mean
  optimal β* = Cov(X,Y)/Var(Y)
  Var ratio = 1 − ρ²            where ρ = Corr(X,Y)
  helps when |ρ| close to 1

CANONICAL EXAMPLE (Asian):
  target  X = arithmetic Asian payoff
  control Y = geometric Asian (closed form, lognormal)
  ρ ≈ 0.99 → variance reduction ≈ 98% → ~50× speedup
```

**Difficulty**: Junior (standard techniques, 75% of interviews)

**Follow-up questions**:
- **Q**: How much variance reduction does antithetic give?  
  **A**: At fixed payoff-evaluation count, variance ratio is $(1 + \rho)$ where $\rho = \mathrm{Corr}(\Phi(Z), \Phi(-Z))$. For a smooth monotone payoff (call, put), $\rho$ is strongly negative and you typically see 2–4× variance cuts. Discontinuous payoffs (digitals, barriers far from spot) show much smaller gains. (Some references quote $\tfrac12(1+\rho)$ — that compares one pair to one plain sample, which charges only one "draw" per pair.)
- **Q**: How do you choose $\beta$ for control variates?  
  **A**: Optimal $\beta^\ast = \mathrm{Cov}(X, Y) / \mathrm{Var}(Y)$. Estimate from a pilot run or from the same paths: $\hat\beta = \sum (X_i - \bar X)(Y_i - \bar Y) / \sum (Y_i - \bar Y)^2$. Plug-in is essentially unbiased for large $N$.
- **Q**: What's a good control for an Asian option?  
  **A**: A **geometric** Asian on the same path. Lognormal-product distribution gives a closed form for the geometric Asian price, while the arithmetic version (which is what you actually want) has no closed form. Path-by-path correlation $\rho \approx 0.99$ — 50–100× variance reduction.
- **Q**: Why does antithetic fail on barrier options?  
  **A**: Barrier hits depend on the *whole path*, and the relationship between $\Phi(Z_1, \dots, Z_M)$ and $\Phi(-Z_1, \dots, -Z_M)$ is not monotone — flipping the path can move the same barrier hit but not in a sign-consistent way. You get correlation near zero or even slightly positive, and antithetic provides little (or negative) gain.
- **Q**: What other variance reduction techniques exist?  
  **A**: **Importance sampling** (tilt distribution toward important region — §38.7), **stratified sampling** / **Latin hypercube** (cover sample space evenly), **quasi-Monte Carlo** (low-discrepancy sequences — §38.6), and **multilevel MC** (couple coarse and fine paths — §38.9). They stack with antithetic and control variates (§38.8).

**Deep dive**: [Ch 16, §16.3.2: Variance Reduction](ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques), [Ch 17, §17.2: Advanced Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)

**Related**: [Monte Carlo](#interview-monte-carlo), [Asian options](ch41_interview_american_exotics.md#interview-asian), [Greeks computation](ch36_interview_black_scholes_greeks.md#interview-greeks-computation), [QMC](#interview-qmc), [VR stacking](#interview-variance-reduction-stacking)

---

### 38.6 Quasi-Monte Carlo (Sobol/Halton + Randomization) {#interview-qmc}

| Field | Value |
| --- | --- |
| Family | Variance reduction |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.2.3: Quasi-Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-3-quasi-monte-carlo-low-discrepancy-sequences-3-page) |

#### The Core Question

Plain Monte Carlo throws random darts at $[0, 1]^d$. The CLT then guarantees a $1/\sqrt N$ error rate. But "random" is not the same as "evenly spread" — random darts cluster and leave gaps, even at large $N$. What if we replaced random points with a sequence that is *deterministically* designed to fill the cube as evenly as possible? That is exactly what **Quasi-Monte Carlo (QMC)** does, and the payoff can be enormous: a near-$O(1/N)$ error rate instead of $O(1/\sqrt N)$, sometimes giving 10–100× speedups for financial integrals.

#### From Pseudorandom to Low-Discrepancy

A standard MC draw uses a **pseudorandom** sequence — output of a deterministic algorithm (Mersenne Twister, PCG, etc.) that *looks* random. It passes statistical tests for randomness but suffers from clustering: with $N$ random points in $[0,1]^d$, you get gaps and clusters because that's what genuinely random points do.

A **low-discrepancy sequence** is also deterministic, but designed to *minimise clustering*. The standard examples:

- **Halton** sequence (uses prime bases for each dimension).

- **Sobol** sequence (built from primitive polynomials over $\mathbb F_2$, very fast).

- **Faure**, **Niederreiter**, **lattice rules** — variants for specialised cases.

The mathematical measure of "evenness" is **discrepancy**: how much the proportion of points in a sub-rectangle deviates from its volume.

$$D_N^\ast(\mathcal P) = \sup_{B \subset [0,1]^d} \left| \frac{|\{x_i \in \mathcal P : x_i \in B\}|}{N} - \mathrm{vol}(B) \right|.$$

Pseudorandom: $D_N^\ast \sim \sqrt{\log\log N / N}$ (the law of the iterated logarithm).

Low-discrepancy: $D_N^\ast \sim (\log N)^d / N$. Asymptotically much better.

#### Why It Works — The Koksma–Hlawka Inequality

For an integrand $f$ on $[0,1]^d$ with bounded **Hardy–Krause variation** $V_{HK}(f)$:

$$\boxed{\left|\frac{1}{N}\sum_{i=1}^N f(x_i) - \int_{[0,1]^d} f(x) \mathrm dx\right| \le V_{HK}(f) \cdot D_N^\ast(\mathcal P)}$$

Two factors: **how rough** the integrand is ($V_{HK}$) and **how evenly** the points cover the cube ($D_N^\ast$). Plug in low-discrepancy: error decays as $(\log N)^d / N$. For modest $d$ this is *much* faster than $1/\sqrt N$.

| $N$ | Plain MC error $1/\sqrt N$ | QMC error $(\log N)^d / N$, $d = 4$ | Speedup |
| --- | --- | --- | --- |
| $10^3$ | 3.2e-2 | 2.3e-3 | 14× |
| $10^4$ | 1.0e-2 | 7.2e-4 | 14× |
| $10^5$ | 3.2e-3 | 1.4e-4 | 23× |
| $10^6$ | 1.0e-3 | 1.9e-5 | 53× |

Real-world QMC gains in finance are often 10–100× — exactly this regime.

> **Throwing-darts mental picture**: pseudorandom is "throw darts at the board, accept clusters and gaps". QMC is "place darts on a grid, but a *jiggled* grid that doesn't have rational alignment with the boundaries". The result: each new dart fills the largest remaining hole.

#### The Catch — Effective Dimension

Koksma–Hlawka has a $(\log N)^d$ term. For high $d$ this can be huge — at $d = 50$, $(\log 10^6)^{50}$ dwarfs $1/\sqrt N$ for any practical $N$. So how does QMC ever work in finance, where simulating an SDE on a 250-step grid gives $d = 250$?

The trick is **effective dimension**. Most financial integrands depend on the input vector through a small number of *important* directions. For a path-dependent payoff:

- **First few principal components** of the Brownian motion explain ~99% of the variance.

- **Brownian bridge construction** loads the most important coordinates onto the *first* few QMC dimensions.

- **PCA construction** does this even more aggressively — first dimension is the variance axis, second is the orthogonal direction, etc.

After dimension reduction, the **effective** dimension might be $4$ to $10$, even if the **nominal** dimension is $250$. QMC's $(\log N)^d$ penalty becomes manageable.

#### Sobol + Brownian Bridge — The Standard Combo

The textbook recipe for QMC pricing of path-dependent options:

1. **Generate Sobol points** $u_1, \dots, u_N \in [0, 1]^d$ (where $d$ = number of time steps).

2. **Apply inverse-Gaussian** $\Phi^{-1}(u_i)$ to get standard normals (don't use Box–Muller — it doesn't preserve the low-discrepancy structure).

3. **Construct path via Brownian bridge**: first coordinate determines the terminal value $W_T$, second coordinate determines $W_{T/2}$ given $W_0$ and $W_T$, the next two coordinates fill in $W_{T/4}$ and $W_{3T/4}$ (each midpoint of the two new sub-intervals), and so on by recursive bisection.

4. **Compute payoffs and average**.

Brownian bridge concentrates the variance information in the first few QMC coordinates — exactly where Sobol's low discrepancy is best.

#### The Randomisation Step

Plain Sobol is **deterministic**. One run gives one estimate. No estimate of error.

**Randomised QMC (RQMC)** fixes this. Apply a random shift or scrambling:

- **Random shift**: $\tilde x_i = (x_i + u) \bmod 1$ where $u \sim \mathrm{Unif}[0,1]^d$. Cheap, preserves discrepancy.

- **Owen scrambling** for Sobol: random digit-shuffles within each coordinate. Best statistical properties.

Run RQMC $M$ independent times (say $M = 32$), each with a different scrambling. The $M$ estimates are iid, give a confidence interval, *and* preserve the low-discrepancy convergence rate. Production engines almost always use RQMC, not raw QMC.

#### Where QMC Fails

- **High effective dimension**: barrier options at fine grids, deep nested simulations. Brownian bridge / PCA can help, but past effective $d \sim 30$, QMC's edge over plain MC vanishes.

- **Discontinuous payoffs**: digitals, barriers. Koksma–Hlawka requires bounded Hardy–Krause variation, which discontinuities violate. Effective rate degrades from $O(N^{-1})$ back toward $O(N^{-1/2})$. Smoothing the payoff (e.g., replacing a step with a smooth approximation, or using payoff-smoothing transforms) recovers some of the gain.

- **No error bar without randomisation**: deterministic QMC gives a single number — no way to tell whether it has converged. Always randomise.

#### When to Reach for QMC

| Situation | Use QMC? |
| --- | --- |
| Vanilla European on GBM (1D) | Marginal — exact formula or very small MC works |
| Asian on GBM, 50 time steps | Yes — Sobol + BB, big speedups |
| Basket on 5 GBMs, smooth payoff | Yes — Sobol with PCA construction |
| Barrier option with daily monitoring | Maybe — payoff is discontinuous, gains modest unless smoothed |
| 10-asset basket digital | No — high effective dim, payoff discontinuous |
| Deep nested simulation (e.g., XVA) | No — effective dim explodes |

#### Why This Matters in Practice

- **Production exotics use Sobol routinely.** Vanilla European, Asian, basket, lookback under GBM/local-vol/Heston — all benefit from Sobol + Brownian bridge or PCA construction.

- **Marginal speedups stack with control variates.** Sobol *and* control variates are mostly independent — combine them and gains often multiply (see §38.8).

- **Modern QMC libraries are everywhere.** `scipy.stats.qmc.Sobol`, NAG, QuantLib all ship Sobol generators with scrambling. Implementation cost is essentially "swap your RNG."

- **Implementation pitfall**: people sometimes use the *same* Sobol point dimensions for unrelated parts of the calculation (e.g., asset 1 step 1 and asset 2 step 1 share dimension 1). This *correlates* the QMC structure and can hurt. Use a single high-dim Sobol generator, then split into per-asset/per-step blocks.

#### Common Pitfalls

- **Using QMC without randomisation.** No error bar, no way to know if you've converged. Always run RQMC with $M \ge 16$ scrambles.

- **Box–Muller on Sobol points.** Box–Muller mixes two uniforms into one normal — it doesn't preserve the low-discrepancy structure. Always use inverse-Gaussian transform $\Phi^{-1}$ (vectorised CDF inverse).

- **Naive path discretisation.** Walking forward step-by-step puts most variance in the first time step's QMC dimension. Use Brownian bridge or PCA to concentrate variance in the first few dimensions.

- **Assuming $O(1/N)$ for any payoff.** Discontinuous payoffs lose the rate. Plot error vs. $N$ on log-log: if slope is $-0.5$, you've fallen back to plain MC.

- **High-dimensional QMC without dimension reduction.** Effective dim $\gt 30$ usually kills QMC's advantage. If you can't restructure to reduce effective dim, don't bother — plain MC + variance reduction may be cheaper.

#### Memory Hook

> **QMC = deterministic dart placement** in $[0,1]^d$ to minimise clustering.
>
> **Convergence**: $(\log N)^d / N$ for smooth payoffs and modest effective dimension — vs $1/\sqrt N$ for plain MC. Speedups of 10–100× are routine in finance.
>
> **Three musts**: low-discrepancy sequence (Sobol/Halton), inverse-Gaussian transform, randomisation (Owen scrambling) for error bars.
>
> **Effective dimension is everything**: nominal dim is meaningless; what matters is how many directions matter to the payoff. Brownian bridge / PCA buy you the right effective dim.
>
> **Two failure modes**: discontinuous payoffs (variation unbounded) and high effective dim ($(\log N)^d$ blows up).

---

**Board Sketch**:
```
Plain MC: random points → clusters, gaps → 1/√N error
QMC:      low-discrepancy points (Sobol/Halton) → uniform fill

Koksma–Hlawka:  |Σf/N − ∫f| ≤ V_HK(f) · D*_N
                   ↑              ↑       ↑
                 quadrature      payoff   discrepancy
                 error           variation of points

   D*_N(pseudorandom) ~ √(log log N / N)
   D*_N(low-disc)     ~ (log N)^d / N

Recipe: Sobol → Φ⁻¹ → Brownian bridge → payoff → mean over M scrambles
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: What is the convergence rate of QMC?  
  **A**: For smooth integrands with bounded Hardy–Krause variation: $|error| \le V_{HK}(f) \cdot D_N^\ast \sim (\log N)^d / N$. Asymptotically much better than plain MC's $1/\sqrt N$, but with a $(\log N)^d$ factor that bites in high dimension.
- **Q**: Why use Brownian bridge with Sobol?  
  **A**: Sobol's low-discrepancy property is best in the *first few* dimensions; the later dimensions look more random. Brownian bridge construction places the most important Brownian-path information (terminal value, then mid-point, etc.) in the first few coordinates — concentrating variance where Sobol is most effective.
- **Q**: How do you randomise Sobol?  
  **A**: Owen scrambling — randomly permute the binary digits within each coordinate while preserving the low-discrepancy property. Cheaper alternative: random shift. Run $M = 16$ to $64$ independent scrambles to get an unbiased estimator with a confidence interval.
- **Q**: When does QMC fail?  
  **A**: (1) **Discontinuous payoffs** — the Hardy–Krause variation is unbounded and the rate falls back to $O(1/\sqrt N)$. (2) **High effective dimension** — $(\log N)^d$ overwhelms the benefit. (3) **No randomisation** — you can't measure error.
- **Q**: Why use $\Phi^{-1}$ instead of Box–Muller?  
  **A**: Box–Muller maps two uniforms onto two normals via a polar transform — but it scrambles the structured pattern of Sobol points. $\Phi^{-1}$ is a 1-D monotone map that preserves low-discrepancy structure dimension-by-dimension. Always use $\Phi^{-1}$ with QMC.

**Deep dive**: [Ch 17, §17.2.3: Quasi-Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-3-quasi-monte-carlo-low-discrepancy-sequences-3-page)

**Related**: [Variance reduction](#interview-variance-reduction), [Barriers](ch41_interview_american_exotics.md#interview-barrier-options), [Importance sampling](#interview-importance-sampling)

---

### 38.7 Importance Sampling (Rare-Event Variance Reduction) {#interview-importance-sampling}

| Field | Value |
| --- | --- |
| Family | Variance reduction |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.2.2: Importance Sampling](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-2-importance-sampling-for-rare-events-3-pages) |

#### The Core Question

Suppose you want to price a deep-out-of-the-money digital call: it pays one dollar if $S_T \gt 200$, and the current spot is $100$. Under the risk-neutral measure, $\mathbb P(S_T \gt 200) \sim 10^{-4}$. With $N = 10^6$ Monte Carlo paths, you'll get *roughly 100 nonzero payoffs*. Standard error is dominated by the noise in those few hits.

The question: can we **make the rare event happen more often** in simulation while preserving the answer? Yes — by changing the *sampling* distribution and correcting via a *likelihood ratio*. That is **importance sampling**.

#### The Identity — Change of Measure Under Expectation

Want to estimate $\theta = \mathbb E_p[f(X)]$ where $X$ has density $p$. Pick any *other* density $q$ such that $q(x) \gt 0$ wherever $p(x) f(x) \ne 0$. Then:

$$\theta = \int f(x) p(x) \mathrm dx = \int f(x) \frac{p(x)}{q(x)} q(x) \mathrm dx = \mathbb E_q\left[ f(X) \cdot \frac{p(X)}{q(X)} \right].$$

So we can sample from $q$ instead of $p$, **as long as we reweight by the likelihood ratio** $L(X) = p(X) / q(X)$. The reweighted estimator

$$\hat\theta_{\mathrm{IS}} = \frac{1}{N}\sum_{i=1}^N f(X_i) \cdot \frac{p(X_i)}{q(X_i)}, \qquad X_i \sim q$$

is **unbiased**: $\mathbb E_q[\hat\theta_{\mathrm{IS}}] = \theta$.

#### Why It Helps — The Variance Story

The variance of the IS estimator is

$$\mathrm{Var}_q(\hat\theta_{\mathrm{IS}}) = \frac{1}{N}\left(\mathbb E_q\left[f(X)^2 \cdot \frac{p(X)^2}{q(X)^2}\right] - \theta^2\right).$$

Compare to plain MC: $\mathrm{Var}_p(\hat\theta) = (\mathbb E_p[f^2] - \theta^2) / N$. The IS variance is small if $f(X) p(X) / q(X)$ is roughly *constant* across $X$ — that means $q$ is approximately proportional to $|f| \cdot p$.

The **zero-variance optimal** $q$ is

$$q^\ast(x) = \frac{|f(x)| p(x)}{\int |f(y)| p(y) \mathrm dy}.$$

Of course, this requires knowing the answer in the denominator (it equals $|\theta|$ for non-negative $f$). The whole game of practical IS is finding a $q$ that is "close enough to $q^\ast$" while being easy to sample from.

> **Mental picture**: standard MC is "fish where there are no fish, occasionally drift over a school." IS is "fish where the fish are, then divide your catch by how aggressively you fished there." Same expected catch, way less variance.

#### Recipe — Exponential Tilting (Esscher Transform)

The most common parametric family for IS in finance: shift the mean of the underlying noise.

Suppose $X \sim \mathcal N(\mu, \sigma^2)$ under $p$ and $X \sim \mathcal N(\mu + \theta, \sigma^2)$ under $q$. Then

$$L(X) = \frac{p(X)}{q(X)} = \exp\left(-\frac{\theta(X - \mu)}{\sigma^2} + \frac{\theta^2}{2\sigma^2}\right) = \exp\left(-\frac{\theta Z}{\sigma} - \frac{\theta^2}{2\sigma^2}\right)$$

where $Z = (X - \mu - \theta) / \sigma$ is the centred standard normal under $q$. This is the **Cameron–Martin** form of the Radon–Nikodym derivative — the same change-of-measure machinery as Girsanov's theorem.

For an SDE driven by $W$, exponential tilting amounts to *adding a drift*: under $q$, $\widetilde W_t = W_t - \theta t$ is a Brownian motion, and $W_t = \widetilde W_t + \theta t$ has drift $\theta$. The likelihood ratio (in terms of the original $p$-Brownian path $W_T$, equivalently the simulated path which under $q$ has drift $\theta$) is

$$L_T = \frac{\mathrm dp}{\mathrm dq}\bigg|_T = \exp\left(-\theta W_T + \tfrac12 \theta^2 T\right).$$

This is exactly Girsanov in finite-dimensional form. (Re-expressed in the centred $q$-Brownian $\widetilde W_T = W_T - \theta T$, the same ratio reads $L_T = \exp(-\theta \widetilde W_T - \tfrac12 \theta^2 T)$ — both forms are equivalent; they differ only in which variable you write down.)

#### Worked Example — Deep-OTM Call

Want to price $\mathbb E[(S_T - K)^+]$ under GBM with $K \gg S_0$. Under $p$, paths almost never end above $K$.

Trick: shift the drift so paths land near $K$. Specifically, set the new drift so $\mathbb E_q[\ln S_T] = \ln K$:

$$\theta^\ast = \frac{\ln(K/S_0) - (r - \tfrac12\sigma^2)T}{\sigma T}.$$

Sample $Z_i^q \sim \mathcal N(\theta^\ast, 1)$, compute $S_T^{(i)} = S_0 \exp((r - \tfrac12 \sigma^2) T + \sigma \sqrt T Z_i^q)$, weight by $L_i = \exp(-\theta^\ast Z_i^q + \tfrac12 (\theta^\ast)^2)$, take the weighted mean.

Variance reductions of $10^2$ to $10^4$ are routine for deep-OTM digitals — turning an infeasible calculation into an easy one.

#### When Importance Sampling Fails — The Heavy-Tailed Trap

If $q(x)$ is too small anywhere $p(x) f(x)$ is not small, the likelihood ratio $L(X) = p/q$ explodes and one path with a giant weight dominates the average. Effective sample size collapses.

A diagnostic: track the **effective sample size**

$$N_{\mathrm{eff}} = \frac{\big(\sum_i L_i\big)^2}{\sum_i L_i^2}.$$

If $N_{\mathrm{eff}} \ll N$, your IS scheme is sick — most paths contribute nothing, a handful contribute everything, and the variance of $\hat\theta_{\mathrm{IS}}$ is *worse* than plain MC. Standard rule of thumb: aim for $N_{\mathrm{eff}} \gt 0.1  N$.

The cure is to **not over-tilt**. If your true target is $K = 200$ and you push the mean of $S_T$ all the way to $300$, the tail back down to small payoffs has huge weights and the estimator misbehaves. Tilt to where the integrand has its *mode* (centred on $K$ for a digital, slightly above for a call), not further.

#### Worked Example — Cumulative Weight Diagnostic

Run IS with $N = 10^4$. Suppose the largest 10 weights account for 90% of $\sum L_i$. That means $N_{\mathrm{eff}} \sim 10^4 / (10^4 / 10) \sim 10$ — those nominally $10^4$ paths are effectively ten paths. Either reduce the tilt or switch to mixture proposals.

#### Why This Matters in Practice

- **Rare-event pricing.** Deep OTM, narrow-window digitals, far-barrier knock-ins — IS turns these from infeasible into routine.

- **Tail-risk metrics**: VaR, ES, default probabilities, capital allocation. The events that drive these are by definition rare; IS is essential.

- **Credit and counterparty pricing**: default probabilities, large-loss tails of CDO tranches. Tilting the default intensities or shifting factor distributions makes deep-tail simulations tractable.

- **Combines naturally with MC + control variates.** Use IS for the "tilted base," control variates to remove residual variance from explainable structure (§38.8).

- **Girsanov is IS in continuous time.** Risk-neutral pricing itself is an importance sampling: simulating under $\mathbb Q$ instead of $\mathbb P$ for the *same* expectation $V_0 = e^{-rT} \mathbb E^{\mathbb Q}[\Phi(S_T)] = e^{-rT} \mathbb E^{\mathbb P}[\Phi(S_T) \cdot Z_T]$ where $Z_T = \mathrm d\mathbb Q / \mathrm d\mathbb P$.

#### Common Pitfalls

- **Over-tilting.** Picking $\theta$ to drive the mean *deep* into the rare region produces extreme weights and explodes variance. Tilt to where the integrand peaks, not further.

- **Forgetting the likelihood ratio.** Sampling from $q$ without multiplying by $L = p/q$ gives a *biased* estimator (you've changed the measure but not corrected). Easy to spot — vanilla benchmarks won't reproduce.

- **No support condition.** If $q$ is zero where $p \cdot f$ is nonzero, the estimator misses contributions and gives biased low estimates. Always ensure $q$ has full support relative to $p \cdot f$.

- **Using the same $\theta$ for all strikes.** Optimal tilt depends on the strike. For a vol surface you may need different tilts per strike — or use a single tilt and accept some sub-optimality.

- **No diagnostic.** Always print effective sample size $N_{\mathrm{eff}}$ alongside the IS estimate. If it's tiny, your IS is broken.

#### Memory Hook

> **Importance sampling = sample where the action is, weight by $p/q$.**
>
> **Identity**: $\mathbb E_p[f] = \mathbb E_q[f \cdot p / q]$. Unbiased for any valid $q$; variance depends on how flat $f \cdot p / q$ is across $X$.
>
> **Best practice**: tilt to where $|f| \cdot p$ peaks (Esscher / exponential tilting for Gaussian noise). Big wins on rare events ($10^2$ to $10^4$ variance cuts).
>
> **Diagnostic**: effective sample size $N_{\mathrm{eff}} = (\sum L_i)^2 / \sum L_i^2$. If much smaller than $N$, you over-tilted.
>
> **Connections**: same machinery as Girsanov; risk-neutral pricing is itself an IS.

---

**Board Sketch**:
```
Plain MC:  𝔼_p[f] ≈ (1/N) Σ f(X_i),  X_i ~ p

IS:        𝔼_p[f] = 𝔼_q[f · L],   L = p/q
              ≈ (1/N) Σ f(X_i) · L(X_i),  X_i ~ q

Optimal q*: q* ∝ |f| · p   (zero variance, but needs unknown 𝔼[|f|])
Practical:  Esscher / mean-shift tilt to where |f|·p peaks

Diagnostic: N_eff = (Σ L_i)² / Σ L_i²
   N_eff ~ N      → IS healthy
   N_eff ≪ N      → over-tilted, weights exploded
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: Why does importance sampling work?  
  **A**: $\mathbb E_p[f(X)] = \mathbb E_q[f(X) \cdot p(X)/q(X)]$ for any $q$ with full support relative to $p \cdot f$. Sampling from $q$ and reweighting by the likelihood ratio is unbiased; the variance is small if $q$ is roughly proportional to $|f| \cdot p$.
- **Q**: How do you pick the tilt parameter?  
  **A**: For Gaussian noise, **Esscher transform** — shift the mean. For a digital with strike $K$, set the shift so the *mode* of the underlying lands near $K$. Closed forms exist for GBM (e.g., $\theta^\ast = (\ln(K/S_0) - (r - \tfrac12\sigma^2) T) / (\sigma T)$ for a digital). Cross-entropy methods are the systematic way for complex setups.
- **Q**: When does IS make variance worse?  
  **A**: When the likelihood ratio $L = p/q$ explodes — typically when you over-tilt and a few paths get huge weights. Track effective sample size $N_{\mathrm{eff}}$; if $N_{\mathrm{eff}} \ll N$, your IS is broken.
- **Q**: Connection to Girsanov?  
  **A**: Girsanov says you can change measure on path space by multiplying by an exponential martingale. That is *exactly* importance sampling for SDE-driven expectations. Risk-neutral pricing itself ($\mathbb P \to \mathbb Q$) is an IS — we sample under $\mathbb Q$ rather than $\mathbb P$ and absorb the change-of-measure into the discount factor.
- **Q**: Why combine IS with control variates?  
  **A**: IS handles the rare-event part; control variates remove residual variance from explainable structure. They are mostly orthogonal. Production engines for digital and barrier options often stack them — IS to make hits frequent, control variates to deduplicate the variance from the underlying SDE.

**Deep dive**: [Ch 17, §17.2.2: Importance Sampling](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-2-importance-sampling-for-rare-events-3-pages)

**Related**: [Radon–Nikodym](ch35_interview_pricing_theory.md#interview-radon-nikodym), [Digitals](ch41_interview_american_exotics.md#interview-digital), [Variance reduction](#interview-variance-reduction)

---

### 38.8 Variance Reduction Stacking {#interview-variance-reduction-stacking}

| Field | Value |
| --- | --- |
| Family | Variance reduction |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.2: Advanced Monte Carlo Methods](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) |

#### The Core Question

You've added antithetic variates: 2× speedup. You've added a geometric-Asian control variate: another 50× speedup. Do you get $2 \times 50 = 100$× combined? Sometimes. Sometimes you get less. Sometimes you get *nothing extra* — or even worse, you get a sick estimator with a great point estimate but unreliable error bars. Stacking variance-reduction techniques is high-leverage but not automatic, and the interactions are where production engines fail in subtle ways.

#### The Stacking Hierarchy

The standard variance-reduction toolkit, ordered by typical desk preference:

| Technique | Typical gain | Cost | Stacks with |
| --- | --- | --- | --- |
| Antithetic | 2–4× | ~0 | All others |
| Control variate | 5–50× | ~10% | All others |
| QMC (Sobol + BB) | 10–100× | ~5% | Control variate, not antithetic |
| Importance sampling | $10^2$ to $10^4$× (rare events) | ~5% | Control variate |
| Stratified sampling | 2–5× | ~5% | Most others |
| MLMC | factor in cost vs accuracy | restructure | Control variate, antithetic |

The basic stacking principle: **each technique attacks a different source of variance.** When sources are independent, gains compose. When techniques target the same variance, you get diminishing returns — or worse, they fight each other.

#### Three Stacking Patterns

**Pattern 1 — Antithetic + Control Variate (the safe default).**

Antithetic exploits symmetry in $Z$. Control variates exploit correlation with a known quantity. They are orthogonal mechanisms, and stacking is essentially pure gain. Both work on the same paths and produce the same paired/correlated structure.

Recipe:

1. Pair $Z_i \leftrightarrow -Z_i$.

2. Compute target $X_i$ and control $Y_i$ on each path.

3. Average antithetic pairs separately for both $X$ and $Y$.

4. Apply control adjustment: $\hat V = \bar X - \hat\beta (\bar Y - \mu_Y)$.

Gains usually compose: 2–4× from antithetic times 5–50× from CV gives 10–200× combined. Asian-on-GBM is the canonical example.

**Pattern 2 — QMC + Control Variate (the high-leverage stack).**

QMC reduces variance by *spreading samples evenly*. Control variates remove explainable variance via *regression*. Different mechanisms.

Recipe:

1. Generate Sobol points $u_i \in [0,1]^d$.

2. Map to normals via $\Phi^{-1}$ and construct paths via Brownian bridge.

3. Compute target $X_i$ and control $Y_i$ on each path.

4. Apply control adjustment.

5. Repeat with $M$ Owen-scrambled Sobol generators for an unbiased estimator with confidence intervals.

This is the **production stack** for vanilla and most exotics. Gains can multiply: 50× QMC × 10× CV is realistic.

**Pattern 3 — Importance Sampling + Control Variate (the rare-event stack).**

For deep OTM digitals, far barriers, tail VaR. Use IS to make rare events frequent; use a CV to scrub the residual variance from the underlying SDE.

Recipe:

1. Tilt the noise distribution to concentrate on the payoff region (Esscher).

2. Compute target $X_i$ and a control $Y_i$ that's also informative *in the tilted measure*.

3. Apply CV with $\beta$ estimated *in the tilted measure*.

This is delicate — your control needs to remain correlated with the target *after* the IS tilt. Choose carefully.

#### When Stacking Fails — The Anti-Patterns

**Antithetic + QMC.** QMC works because the points are placed deterministically and uniformly. Antithetic forces points to come in mirror pairs $(u, 1-u)$. This *breaks* the Sobol structure — the paired points no longer fill the cube uniformly. Use one or the other, not both. (If you must, randomise QMC and only antithetic the *random* shifts, not the QMC points themselves — niche territory.)

**Two control variates with the same correlation structure.** Two controls that explain the *same* variance don't compound. Optimal $\beta$ in a multi-control setting handles this, but a naive sum of single-control adjustments overshoots. Use the multivariate control regression:

$$\hat\theta = \bar X - \boldsymbol{\hat\beta}^\top (\bar{\boldsymbol Y} - \boldsymbol{\mu_Y}), \qquad \boldsymbol{\hat\beta} = \widehat{\mathrm{Cov}}(\boldsymbol Y)^{-1} \widehat{\mathrm{Cov}}(\boldsymbol Y, X).$$

**IS + Antithetic on the tilted measure.** After IS, the tilted noise distribution is not symmetric in general. Antithetic via $Z \to -Z$ on tilted draws doesn't preserve the IS proposal — you've broken your unbiasedness or your variance reduction. Apply antithetic to the underlying (untilted) Gaussian, then tilt.

**MLMC + everything else.** MLMC's whole structure is "couple coarse and fine paths to drive correlation." Adding control variates is fine on each level. Adding QMC also works (per-level QMC). But adding antithetic globally can break the level coupling — antithetic pairs need to stay coupled across levels.

#### Diagnostics — How to Tell Stacking Is Working

Always measure incremental benefit. Don't trust theory.

**Empirical variance reduction**: run plain MC, then each technique alone, then combinations. Plot $\mathrm{Var}(\hat V)$ on a log scale. If stacking variance is *not* roughly product of individuals, something interacted.

**Effective sample size for IS**: $N_{\mathrm{eff}} = (\sum L_i)^2 / \sum L_i^2$. If $N_{\mathrm{eff}} \ll N$, your IS is broken — adding more variance reduction won't fix it.

**Control variate residual variance ratio**: $\mathrm{Var}(\hat V_{\mathrm{cv}}) / \mathrm{Var}(\hat V_{\mathrm{plain}}) = 1 - \rho^2$. If this isn't matching expected $1 - \rho^2$ from a pilot, your $\beta$ estimate is off or correlation has structure.

**QMC effective dimension**: how does the error scale with $N$? Plot $\log |\hat V - V|$ vs $\log N$. Slope $-1$ means QMC is working as advertised. Slope $-0.5$ means you've fallen back to plain MC behaviour — high effective dim or discontinuous payoff.

#### Why This Matters in Practice

- **Production engines stack three to four techniques.** A typical exotic-pricing engine: Sobol (Brownian bridge) for spreading samples, control variate for residual variance, occasionally antithetic for symmetric payoffs, IS for rare events. Plain MC + nothing is a benchmark, not a product.

- **A/B testing variance reduction is essential.** Most "stacking gains" claims in the lit are upper bounds; reality often falls short. Always measure on the actual product before committing.

- **Stacking gains compound, but not always linearly.** Antithetic + CV often gives ~85% of the multiplicative bound. QMC + CV often gives ~95%. IS + CV requires careful choice and often gives 60–80%.

- **Wrong stacking can corrupt the answer.** A broken IS + miscalibrated CV can produce a confident-looking estimate with a hidden bias. Always validate against a closed-form benchmark or cross-check with a different engine when stacking.

#### Common Pitfalls

- **Combining antithetic with QMC.** Breaks Sobol's uniformity. One of the most common production bugs in QMC engines.

- **Using a single $\beta$ for two controls.** Multi-control regression is necessary; the naive single-control adjustment underweights or overcorrects. Use the multivariate formula.

- **Antithetic on top of IS.** IS draws are tilted (asymmetric); $Z \to -Z$ flips the tilt and produces a different IS proposal — usually worse. Apply antithetic *before* the IS tilt, not after.

- **No incremental measurement.** "I added technique X and the price moved by 0.001" — was that a real improvement, sampling noise, or a bias? Track *variance*, not *point estimate*.

- **Stale $\hat\beta$.** Control-variate $\beta$ is sensitive to model parameters. Recompute on every parameter change; don't cache across calibrations.

#### Memory Hook

> **Stacking principle**: techniques compound when they attack *different* sources of variance.
>
> **Safe stacks**: antithetic + CV; QMC + CV; IS + CV.
>
> **Forbidden stacks**: antithetic + QMC (breaks uniformity); naive antithetic + IS (breaks tilt).
>
> **Two diagnostics**: variance ratio from pilot, effective sample size for IS. Always measure, don't assume.
>
> **Production reality**: gains are typically 50–95% of the theoretical product, not always the full multiplicative bound. The remaining gap is the cost of imperfect orthogonality.

---

**Board Sketch**:
```
Variance attacking different sources → stack cleanly
Variance attacking same source       → diminishing returns

Safe stacks:
  Antithetic + Control Variate    (different mechanisms)
  QMC + Control Variate           (different mechanisms)
  IS + Control Variate            (rare-event + structural)

Bad stacks:
  Antithetic + QMC                (breaks low-discrepancy structure)
  IS + Antithetic on tilted noise (breaks symmetry)
  Two correlated CVs naively      (need multi-CV regression)

Always measure: Var(V̂) ratio vs plain MC,  N_eff for IS,
                error vs N slope for QMC.
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: Why doesn't antithetic stack with QMC?  
  **A**: Sobol points are designed to fill $[0,1]^d$ uniformly. Antithetic pairs each point with its mirror, forcing rational alignment with the cube boundaries — exactly what low-discrepancy sequences are designed to avoid. The result: the joint set of pairs is *less* uniform than plain Sobol, and QMC's $O(1/N)$ rate degrades.
- **Q**: How do you stack two control variates correctly?  
  **A**: Use multivariate regression: $\hat\theta = \bar X - \boldsymbol{\hat\beta}^\top (\bar{\boldsymbol Y} - \boldsymbol{\mu_Y})$ with $\boldsymbol{\hat\beta} = \widehat{\mathrm{Cov}}(\boldsymbol Y)^{-1} \widehat{\mathrm{Cov}}(\boldsymbol Y, X)$. This handles correlated controls correctly. Naive sum of single-CV adjustments double-counts shared variance.
- **Q**: How do you measure stacking gain in practice?  
  **A**: Run all $2^k$ combinations of $k$ techniques on a benchmark product, compute sample variance for each, plot variance ratio vs combination. The full stack should give variance ratio $\approx \prod_i (1 - \rho_i^2)$ for orthogonal techniques; deviations point to interactions.
- **Q**: Stacking with MLMC?  
  **A**: MLMC adds variance reduction *across levels*; antithetic, CV, and per-level QMC stack on each level independently. The thing to avoid is breaking the inter-level coupling — for instance, you can't antithetic-couple paths between levels and expect MLMC to work.
- **Q**: When is stacking *not* worth it?  
  **A**: When the implementation cost dominates the gain. For a vanilla European where exact simulation gives error $\sim 0.01$ at $N = 10^5$, adding antithetic + CV + QMC is engineering overkill. Reach for stacking when (i) the problem is exotic enough that plain MC is slow, (ii) you have closed-form siblings (CV) and effective low-d structure (QMC), or (iii) you're hunting rare events (IS).

**Deep dive**: [Ch 17, §17.2: Advanced Monte Carlo Methods](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)

**Related**: [Variance reduction](#interview-variance-reduction), [QMC](#interview-qmc), [Importance sampling](#interview-importance-sampling), [MLMC](#interview-mlmc)

---

### 38.9 Multilevel Monte Carlo (MLMC) {#interview-mlmc}

| Field | Value |
| --- | --- |
| Family | Variance reduction |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 17, §17.2.4: MLMC](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-4-multilevel-monte-carlo-brief-2-pages) |

#### The Core Question

When you simulate an SDE you face *two* errors at once: **sampling error** $\sigma_\Phi / \sqrt N$ from finite paths, and **discretisation bias** of order $\Delta t$ from finite time steps. To get total error $\epsilon$, plain MC needs:

- Path count $N \sim \epsilon^{-2}$ (sampling error).

- Time step $\Delta t \sim \epsilon$ (discretisation bias from Euler weak convergence).

Cost per path is $\Delta t^{-1}$ steps, so total cost is $N \cdot \Delta t^{-1} \sim \epsilon^{-3}$. **Multilevel Monte Carlo (MLMC)**, due to Mike Giles (2008), brings this down to $\epsilon^{-2} (\log \epsilon)^2$ — almost the cost of plain MC *with no discretisation bias*. That's a big enough deal that production exotics engines under stochastic vol or rates routinely use it.

The trick: write the fine-grid answer as a *telescoping sum* of cheap coarse pieces plus a small number of expensive corrections.

#### The Telescoping Identity

Pick a sequence of grids: level $\ell$ has time step $\Delta t_\ell = T \cdot M^{-\ell}$ for some refinement factor $M$ (commonly $M = 2$ or $4$). Let $\hat P_\ell$ denote the simulated payoff on level $\ell$. Then trivially

$$\mathbb E[\hat P_L] = \mathbb E[\hat P_0] + \sum_{\ell=1}^L \mathbb E[\hat P_\ell - \hat P_{\ell-1}].$$

This is a *tautology* — it just adds and subtracts intermediate levels. The MLMC magic is *how* we estimate each term:

- $\mathbb E[\hat P_0]$: estimate with many paths on the coarsest grid (cheap per path).

- $\mathbb E[\hat P_\ell - \hat P_{\ell-1}]$: estimate with a few paths on the finer grids — *but* compute the difference $\hat P_\ell - \hat P_{\ell-1}$ on **coupled** paths.

> **Mental picture**: instead of running $N$ very expensive fine-grid paths, run a *huge number* of coarse paths to nail the bulk price, and a *small number* of carefully-coupled fine vs coarse pairs to capture the residual bias. The fine grids are expensive but only used to compute differences, which have small variance.

#### The Coupling Trick

The variance of $\hat P_\ell - \hat P_{\ell-1}$ is the cornerstone. Two cases:

**(a) Independent simulation** of fine and coarse: variance is $\mathrm{Var}(\hat P_\ell) + \mathrm{Var}(\hat P_{\ell-1}) \approx 2\sigma_\Phi^2$. No improvement.

**(b) Coupled simulation**: use the **same Brownian increments** to drive both fine and coarse paths. Specifically, build the fine path on time-step $\Delta t_\ell$, then construct the coarse path by **summing** the same Brownian increments in groups of $M$ to get coarse increments on $\Delta t_{\ell-1}$. Now both paths follow nearly the same trajectory.

Under coupling: $\mathrm{Var}(\hat P_\ell - \hat P_{\ell-1}) = O(\Delta t_\ell^\beta)$ where $\beta$ depends on the discretisation:

- Euler scheme: $\beta = 1$, so the per-level variance is $O(\Delta t_\ell)$.

- Milstein scheme: $\beta = 2$, so the per-level variance is $O(\Delta t_\ell^2)$.

This is *the* reason Milstein matters for MLMC: faster decay of $\mathrm{Var}(\hat P_\ell - \hat P_{\ell-1})$ across levels means cheaper MLMC.

#### The MLMC Estimator

Take $N_\ell$ coupled paths on level $\ell$ (so each path produces a $\hat P_\ell - \hat P_{\ell-1}$ sample), and $N_0$ paths on level 0. Form the estimator:

$$\hat Y = \frac{1}{N_0}\sum_{i=1}^{N_0}\hat P_0^{(i)} + \sum_{\ell=1}^L \frac{1}{N_\ell}\sum_{i=1}^{N_\ell}\big(\hat P_\ell^{(i)} - \hat P_{\ell-1}^{(i)}\big).$$

**Variance**: $\mathrm{Var}(\hat Y) = \sum_\ell V_\ell / N_\ell$ where $V_\ell = \mathrm{Var}(\hat P_\ell - \hat P_{\ell-1})$.

**Cost**: $C(\hat Y) = \sum_\ell N_\ell C_\ell$ where $C_\ell$ is the cost per path on level $\ell$ (proportional to $\Delta t_\ell^{-1}$).

**Optimal allocation** by Lagrangian: $N_\ell \propto \sqrt{V_\ell / C_\ell}$. Solve:

$$N_\ell^\ast = \frac{1}{\epsilon^2/2} \sqrt{V_\ell / C_\ell} \sum_{k=0}^L \sqrt{V_k C_k}.$$

Most paths go to *coarse* levels (low $C_\ell$, similar $V_\ell$ to fine levels under coupling), few paths to fine levels.

#### Giles's Complexity Theorem

Define rates: $V_\ell = O(\Delta t_\ell^\beta)$, $C_\ell = O(\Delta t_\ell^{-\gamma})$ ($\gamma = 1$ for sequential SDE simulation), bias $|\mathbb E[\hat P_L - P]| = O(\Delta t_L^\alpha)$ ($\alpha = 1$ for Euler weak, $\alpha = 1$ for Milstein weak).

Then for total error $\epsilon$, MLMC achieves cost:

| Regime | Cost |
| --- | --- |
| $\beta \gt \gamma$ (variance decays fast) | $O(\epsilon^{-2})$ — "no discretisation cost" |
| $\beta = \gamma$ (just balanced) | $O(\epsilon^{-2} (\log \epsilon)^2)$ |
| $\beta \lt \gamma$ | $O(\epsilon^{-2 - (\gamma - \beta)/\alpha})$ |

For Euler with $\beta = 1, \gamma = 1, \alpha = 1$, the MLMC cost is $O(\epsilon^{-2} (\log \epsilon)^2)$ vs plain MC's $\epsilon^{-3}$. For Milstein with $\beta = 2$ the cost is pure $O(\epsilon^{-2})$ — same as MC at a fixed time step, but the bias is *eliminated*.

> **The huge insight**: MLMC turns a $\epsilon^{-3}$ algorithm into (essentially) $\epsilon^{-2}$. For $\epsilon = 10^{-3}$, that's a $10^3$ speedup. Production stochastic-vol exotic pricing went from "overnight job" to "interactive" with MLMC.

#### Choosing the Number of Levels $L$

The bias is $O(\Delta t_L^\alpha)$. Set $\Delta t_L \sim \epsilon^{1/\alpha}$, which gives

$$L \sim \frac{\log(\epsilon^{-1})}{\alpha \log M}.$$

Typical $L = 6$ to $10$ levels with $M = 2$, $\Delta t_0 = T/4$, $\Delta t_L = T \cdot 2^{-(L+2)}$.

#### Worked Example — Asian-on-Heston via MLMC

Standard plain-MC pricing of an arithmetic Asian under Heston requires fine time steps (Heston has stochastic vol — need at least 250 steps/year for 0.1% bias) and many paths ($10^6$+). Cost is steep.

MLMC recipe:

1. Levels $\ell = 0, 1, \dots, 8$ with $\Delta t_\ell = T \cdot 2^{-(\ell+2)}$ (so step ranges from $T/4$ down to $T/1024$).

2. Use Milstein for the variance dynamics (or QE — slightly different theorem but works).

3. On level $\ell$, simulate fine path with step $\Delta t_\ell$, sum increments in pairs to build coarse path with step $\Delta t_{\ell-1}$, compute Asian payoff on both.

4. Average difference $\hat P_\ell - \hat P_{\ell-1}$ across $N_\ell$ paths; combine via telescoping sum.

5. Allocate paths: $N_\ell \propto \sqrt{V_\ell / C_\ell}$, with $V_\ell$ estimated from a pilot run.

Typical result: 10–50× speedup over plain MC at the same accuracy.

#### When MLMC Doesn't Help

- **Exact-simulation regime.** If the SDE has an exact terminal-step solution (GBM for European), there's no discretisation bias to fight. MLMC reduces to plain MC.

- **Single time step**: pure European option pricing with one terminal payoff and exact log-Euler — no benefit.

- **Bad coupling**: barriers and discontinuous payoffs can have $V_\ell$ decay slowly (or not at all), pushing MLMC into the $\beta \lt \gamma$ regime where the speedup vanishes. Smoothed payoffs help.

- **Pre-asymptotic regime**: for very loose target accuracies ($\epsilon \sim 10^{-2}$), plain MC's constants beat MLMC's overhead. MLMC really shines for $\epsilon \le 10^{-3}$.

#### Why This Matters in Practice

- **Production stochastic-vol pricing.** Heston, SABR, rough vol — all have non-trivial discretisation bias and benefit hugely from MLMC.

- **Path-dependent under stoch vol.** Asians, lookbacks, barriers under Heston/SABR. The default approach is MLMC + Milstein (or QE) + Brownian-bridge coupling.

- **Capital and exposure simulations.** PFE, IM under stochastic dynamics — the cost savings are decisive when you need millions of nested simulations.

- **Adaptive MLMC.** Modern variants pick $\{N_\ell, \Delta t_\ell, L\}$ adaptively from a pilot run, requiring almost no tuning.

#### Common Pitfalls

- **Not coupling fine and coarse paths.** If you simulate $\hat P_\ell$ and $\hat P_{\ell-1}$ on independent random numbers, $\mathrm{Var}(\hat P_\ell - \hat P_{\ell-1})$ does *not* shrink with $\ell$, and MLMC reduces to expensive nonsense.

- **Using Euler when Milstein is needed.** For payoffs with strong-order-sensitive variance (path-dependent, barriers), Euler's $\beta = 1$ vs Milstein's $\beta = 2$ is the difference between $O(\epsilon^{-2}(\log\epsilon)^2)$ and $O(\epsilon^{-2})$ cost. On large jobs, this is real money.

- **Wrong path allocation.** Using equal $N_\ell$ across levels is the worst possible choice — you spend most of your budget on the most expensive levels, which contribute the smallest variance terms. Always optimal-allocate.

- **Insufficient levels.** Using $L$ too small leaves a residual bias $O(\Delta t_L^\alpha)$ that doesn't shrink with $N_\ell$. Set $L$ based on target $\epsilon$.

- **Discontinuous payoffs without smoothing.** A digital under MLMC can have $V_\ell$ that doesn't decay across levels (because the fine and coarse paths can land on opposite sides of the digital threshold). Smooth the digital first, or use specialised treatments.

#### Memory Hook

> **MLMC = telescoping plus coupling.** Write $\mathbb E[\hat P_L] = \mathbb E[\hat P_0] + \sum_\ell \mathbb E[\hat P_\ell - \hat P_{\ell-1}]$, then estimate each term with a different number of paths. Couple fine and coarse with the same Brownian increments — that's how the difference variance shrinks.
>
> **Cost**: $O(\epsilon^{-2})$ in the best case (Milstein, smooth payoff) vs plain MC's $O(\epsilon^{-3})$. Up to $10^3$× speedup for tight tolerances.
>
> **Optimal allocation**: $N_\ell \propto \sqrt{V_\ell / C_\ell}$. Most paths go to the cheap coarse levels.
>
> **Critical ingredient**: strong-order coupling. Use Milstein, not Euler, when path-dependent payoffs or strong-rate-sensitive metrics are involved.
>
> **Diagnostic**: plot $\log V_\ell$ vs $\log \Delta t_\ell$ — slope should be $\beta$. If it's flat, your coupling is broken.

---

**Board Sketch**:
```
Telescoping:
  𝔼[P̂_L] = 𝔼[P̂_0]  +  Σ_{ℓ=1..L} 𝔼[P̂_ℓ − P̂_{ℓ-1}]
            ↑                       ↑
           cheap, lots of paths   small variance under coupling

Coupling:
  Build fine path on Δt_ℓ
  Sum same Brownian increments in groups of M to get coarse path on Δt_{ℓ-1}
  → fine and coarse track each other → Var(P̂_ℓ − P̂_{ℓ-1}) small

Variance scaling:
  Euler:    V_ℓ = O(Δt_ℓ)        (β = 1)
  Milstein: V_ℓ = O(Δt_ℓ²)        (β = 2)

Cost (Giles):
  β > γ:    O(ε⁻²)           "as cheap as exact MC"
  β = γ:    O(ε⁻² (log ε)²)
  β < γ:    O(ε⁻²⁻ᵈ)         (worse)

Plain MC: O(ε⁻³).  Win for tight ε: up to 10³× faster.
```

**Difficulty**: Senior

**Follow-up questions**:
- **Q**: Why must coarse and fine paths be coupled?  
  **A**: $\mathrm{Var}(\hat P_\ell - \hat P_{\ell-1})$ is what makes MLMC efficient. With coupling (same Brownian increments), the difference is small and the variance decays in $\ell$. With independent simulation, the variance is roughly $2\sigma_\Phi^2$ regardless of $\ell$ — you'd just be paying more for the same answer.
- **Q**: Why is Milstein preferred to Euler in MLMC?  
  **A**: MLMC complexity depends on the rate $\beta$ at which $V_\ell$ decays. Strong order $\gamma_s$ controls $\beta$: Euler has $\gamma_s = 1/2$ giving $\beta = 1$ — i.e., $V_\ell = O(\Delta t)$; Milstein has $\gamma_s = 1$ giving $\beta = 2$ — i.e., $V_\ell = O(\Delta t^2)$. The latter pushes MLMC into the optimal $O(\epsilon^{-2})$ cost regime; the former leaves a $(\log \epsilon)^2$ factor.
- **Q**: How do you choose $N_\ell$?  
  **A**: From a pilot run, estimate $V_\ell$ and $C_\ell$ on each level. Optimal $N_\ell \propto \sqrt{V_\ell / C_\ell}$. Specifically $N_\ell \approx 2 \epsilon^{-2} \sqrt{V_\ell / C_\ell} \sum_k \sqrt{V_k C_k}$, where the prefactor controls total variance. Adaptive MLMC reruns the allocation on the fly.
- **Q**: What about discontinuous payoffs?  
  **A**: A problem. Digital payoffs can produce $V_\ell$ that doesn't decay (because fine and coarse paths can land on opposite sides of the discontinuity even under coupling). Two fixes: (1) smooth the payoff (e.g., replace step with sigmoid of finite width $\delta$), or (2) use specialised conditional-MLMC schemes that condition on whether the path crossed the discontinuity.
- **Q**: Connection to MLMC and adaptivity?  
  **A**: Modern adaptive MLMC chooses $L$ and $\{N_\ell\}$ on the fly. Pilot run to estimate $V_\ell$, $C_\ell$, bias decay; auto-add a level if bias is too large; auto-add paths to whichever level has the largest $V_\ell / N_\ell$. Production engines like Giles's MATLAB code or `mlmc-py` come with this baked in.

**Deep dive**: [Ch 17, §17.2.4: MLMC](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-4-multilevel-monte-carlo-brief-2-pages)

**Related**: [Discretization bias](#interview-milstein), [Euler–Maruyama](#interview-euler-maruyama), [Monte Carlo](#interview-monte-carlo), [Variance reduction](#interview-variance-reduction)

---

## d. MC Greeks {#d-mc-greeks}

### 38.10 Likelihood Ratio Method (LRM / Score Function) {#interview-likelihood-ratio}

| Field | Value |
| --- | --- |
| Family | MC Greeks |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

#### The Core Question

You want $\partial \mathbb E[f(X_\theta)] / \partial \theta$ — a Greek. The brute force is to bump $\theta$ and reprice (§38.12) — but that's MC noise dominating signal for $\theta = \sigma$ on a digital. Pathwise (§38.11) differentiates *inside* the expectation — but it requires $f$ to be differentiable, and a digital's indicator function isn't.

The **likelihood ratio method (LRM)** offers a third route: differentiate the **probability density** of $X_\theta$ instead of the payoff $f$. The payoff stays untouched — it can be as discontinuous as you like. The trade-off is variance.

#### The Identity — Move the Derivative onto the Density

Start with the payoff expectation:

$$\mathbb E[f(X_\theta)] = \int f(x) p_\theta(x) \mathrm dx,$$

where $p_\theta$ is the density of $X_\theta$. Differentiate under the integral (assume regularity — see "Conditions" below):

$$\frac{\partial}{\partial \theta}\mathbb E[f(X_\theta)] = \int f(x) \frac{\partial p_\theta(x)}{\partial \theta} \mathrm dx = \int f(x) \frac{\partial \log p_\theta(x)}{\partial \theta} p_\theta(x) \mathrm dx.$$

The last step uses $\partial p / \partial \theta = p \cdot \partial \log p / \partial \theta$ — turn it back into an expectation:

$$\boxed{\frac{\partial}{\partial \theta}\mathbb E[f(X_\theta)] = \mathbb E[f(X_\theta) \cdot S_\theta(X_\theta)]}$$

where $S_\theta(x) := \partial \log p_\theta(x) / \partial \theta$ is the **score function** (a familiar object from MLE statistics).

> **Mental picture**: Greek = (payoff) × (score). Each path contributes its payoff weighted by how sensitive its log-density is to $\theta$. Paths where the density would change a lot get heavy weights.

#### What It Buys You

- **Discontinuous payoffs are fine.** $f$ never gets differentiated. Digitals (indicator), barriers, knock-outs — all work.

- **Single forward simulation.** Compute $f(X_i)$ and $S_\theta(X_i)$ once per path; multiply, average. No bumping.

- **All Greeks at once.** If $\theta$ is a vector, you get a vector of scores per path → all Greeks from one simulation.

#### Worked Example — Vega for European under GBM

Under GBM, $S_T = S_0 \exp((r - \tfrac12\sigma^2)T + \sigma\sqrt T Z)$ with $Z \sim \mathcal N(0,1)$. Let $X = \ln S_T$:

$$X \sim \mathcal N(\mu, \sigma^2 T), \qquad \mu = \ln S_0 + (r - \tfrac12\sigma^2)T.$$

Density:

$$p_\sigma(x) = \frac{1}{\sigma\sqrt{2\pi T}} \exp\left(-\frac{(x - \mu(\sigma))^2}{2\sigma^2 T}\right).$$

Score for $\sigma$ — work it out by chain rule (note $\mu$ also depends on $\sigma$). In terms of the standard normal $Z$:

$$S_\sigma = \frac{Z^2 - 1}{\sigma} - Z \sqrt T.$$

(The two terms come from the two channels through which $\sigma$ enters: the $1/\sigma$ from differentiating $\log\sigma$ in the normalising constant and the $Z^2/\sigma$ from differentiating $\sigma^2 T$ in the variance both combine into $(Z^2-1)/\sigma$; the $-Z\sqrt T$ comes from the drift dependence $\partial_\sigma\mu = -\sigma T$.)

So **vega via LRM**:

$$\hat{\mathcal V}_{\mathrm{LR}} = e^{-rT} \cdot \frac{1}{N}\sum_{i=1}^N f(S_T^{(i)}) \cdot \left(\frac{Z_i^2 - 1}{\sigma} - Z_i \sqrt T\right).$$

Notice $f$ doesn't have to be smooth — this works for digitals and barriers identically.

#### Worked Example — Delta for European under GBM

Score with respect to $S_0$:

$$S_{S_0} = \frac{Z}{S_0 \sigma \sqrt T}.$$

Delta:

$$\hat \Delta_{\mathrm{LR}} = e^{-rT} \cdot \frac{1}{N}\sum_i f(S_T^{(i)}) \cdot \frac{Z_i}{S_0 \sigma \sqrt T}.$$

Each path contributes $f(S_T) \cdot Z / (S_0 \sigma \sqrt T)$ — the payoff weighted by the standardised log-return. For monotone payoffs (calls), this gives a low-variance estimator. For digitals (where pathwise fails), this gives a slightly noisy but **valid** estimator.

#### Pathwise vs LRM — Side-by-Side

| Aspect | Pathwise | LRM (Score) |
| --- | --- | --- |
| What's differentiated | Payoff $f$ | Density $\log p_\theta$ |
| Smoothness needed | $f$ smooth in path | $p_\theta$ smooth in $\theta$ |
| Works on digitals? | No (discontinuous $f$) | Yes |
| Works on barriers? | Tricky | Yes |
| Variance | Usually low | Often higher |
| Multiple Greeks | One bump per Greek (chain rule) | All Greeks at once via score vector |
| Implementation | Chain rule code | Closed form for $\partial \log p / \partial \theta$ |

> **One-line rule**: pathwise for smooth payoffs, LRM for kinky payoffs, both for everything in between (with payoff smoothing or hybrid estimators).

#### The Variance Catch

Score $S_\theta(X)$ has mean zero ($\mathbb E[S_\theta] = 0$ — derivative of a normalisation constant). It's a zero-mean weight against the payoff. For some payoff/score combinations, this weight has heavy tails — and the product $f \cdot S_\theta$ inherits high variance.

**Rule of thumb**: the per-path variance of LRM vega scales like $1/\sigma^2 + T$ (the first term from $(Z^2-1)/\sigma$ in the score, the second from $-Z\sqrt T$). Small $\sigma$ blows up the score; long $T$ inflates the drift-channel term. Both make pure LRM vega noisier than pathwise.

**Higher derivatives are worse**: gamma via second-order LRM uses $\partial^2 \log p / \partial S_0^2$, which involves $Z^2$ terms and gets noisy. Pathwise+LRM hybrids ("Likelihood-Ratio + Pathwise" / Glasserman's method) often outperform pure LRM for second-order Greeks.

#### Conditions for LRM to Work

The interchange $\partial / \partial \theta$ ↔ $\int$ requires:

1. $p_\theta$ is differentiable in $\theta$ (a.s.).

2. There exists a dominating function $g(x)$ with $|f(x) \partial p_\theta / \partial \theta| \le g(x)$ and $\mathbb E[g] \lt \infty$.

3. $f \cdot S_\theta$ has finite variance (so the MC estimator has bounded error).

For Gaussian and lognormal models with smooth $\theta$-dependence, these always hold. For more exotic densities (Lévy, pure jumps), care is needed.

#### Why This Matters in Practice

- **Standard tool for discontinuous-payoff Greeks.** Digital options, knock-outs, knock-ins. Pathwise can't differentiate the indicator; LRM doesn't have to.

- **All Greeks from one simulation.** Score vector $S = (\partial_\theta \log p)$ over $\theta = (S_0, \sigma, r, \dots)$ gives all first-order Greeks from a single run.

- **Combines with other variance reduction.** Use control variates to remove variance from the payoff; LRM gives the Greek from the controlled estimator. Use IS to handle rare-event Greeks.

- **Hybrid estimators.** Glasserman's mixed pathwise/LRM estimators trade off bias and variance — use pathwise where $f$ is smooth, LRM where it kinks.

#### Common Pitfalls

- **Forgetting to centre.** $\mathbb E[S_\theta] = 0$ identically — but the sample score has small bias from the noise. For unbiased estimation, just use the formula straight; the sample noise is accounted for by the MC standard error.

- **Wrong score formula.** Common error: differentiating only the explicit $\sigma$ in $p_\sigma$ and forgetting that $\mu(\sigma)$ also depends on $\sigma$. Total derivative, not partial.

- **High variance silently.** LRM gamma can have effective sample size 10× smaller than LRM delta. Always print standard error per Greek.

- **LRM for highly path-dependent payoffs.** Asians, lookbacks: the joint density of the path is multivariate; the score is the gradient over a long vector of $Z$'s. Often works but can be noisy. Try smoothing first.

- **Score blow-up at boundaries.** As $\sigma \to 0$ or $T \to 0$, $S_\sigma \sim 1/\sigma$ or $1/T$ explodes. LRM is unstable in those limits — use bumping or analytical formulas there.

#### Memory Hook

> **LRM = differentiate the density, not the payoff.** $\partial \mathbb E[f(X_\theta)] / \partial \theta = \mathbb E[f(X_\theta) \cdot S_\theta(X_\theta)]$, where $S_\theta = \partial \log p_\theta / \partial \theta$ is the score.
>
> **What it buys**: handles discontinuous payoffs (digitals, barriers); all Greeks at once from one simulation.
>
> **What it costs**: higher variance than pathwise; especially noisy for second-order Greeks.
>
> **Vega for GBM**: $f \cdot ((Z^2 - 1)/\sigma - Z\sqrt T)$. Memorise this score — it's the canonical example.
>
> **Decision**: smooth payoff → pathwise. Kinky payoff → LRM. Mixed → hybrid (Glasserman).

---

**Board Sketch**:
```
LRM identity:
  ∂/∂θ 𝔼[f(X_θ)]  =  𝔼[ f(X_θ) · ∂/∂θ log p_θ(X_θ) ]
                       payoff   ×    score function

Score for GBM:
  Delta: S_{S0} = Z / (S₀ σ √T)
  Vega:  S_σ   = (Z² − 1)/σ  −  Z√T

Pros: handles discontinuous f; all Greeks from one simulation
Cons: higher variance than pathwise; especially for gamma
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: Why does LRM work for digitals when pathwise fails?  
  **A**: Pathwise differentiates $f$ — for a digital, $f$ is an indicator, so its derivative is a Dirac, and the chain rule under expectation breaks. LRM moves the derivative onto the density $p_\theta$, which *is* smooth in $\theta$ (the law of $S_T$ depends smoothly on the parameters). The payoff is left alone.
- **Q**: What's the score function for delta in GBM?  
  **A**: $S_{S_0} = Z / (S_0 \sigma \sqrt T)$, where $Z = (\ln S_T - \mu)/(\sigma \sqrt T)$ is the standardised normal. Delta = $e^{-rT} \mathbb E[f(S_T) \cdot Z / (S_0 \sigma \sqrt T)]$.
- **Q**: When does LRM have higher variance than pathwise?  
  **A**: When the payoff is smooth in the parameter. Pathwise differentiates a small change directly; LRM weights every payoff by a zero-mean score — most paths cancel out in the average, but their variance still contributes. For a smooth call, pathwise is usually 2–10× lower variance than LRM.
- **Q**: How do you reduce LRM variance?  
  **A**: (1) Control variates against the LRM estimator's natural sibling. (2) Conditioning on intermediate states (Glasserman's "integrating out" the score). (3) Pathwise+LRM hybrid: differentiate $f$ where it is smooth, score where it kinks.
- **Q**: Connection to importance sampling?  
  **A**: Both use likelihood ratios. IS uses $L = p_\theta / q$ with sampling from $q$ to estimate $\mathbb E_p[f]$ unchanged. LRM uses $\partial \log p_\theta / \partial \theta$ to estimate the *derivative* of $\mathbb E_{p_\theta}[f]$ with sampling from $p_\theta$. Same Radon–Nikodym machinery, different goal.

**Deep dive**: [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [Digitals](ch41_interview_american_exotics.md#interview-digital), [Pathwise derivatives](#interview-pathwise-derivatives), [Bump-and-reprice](#interview-greeks-fd), [AAD](#interview-aad)

---

### 38.11 Pathwise Derivatives {#interview-pathwise-derivatives}

| Field | Value |
| --- | --- |
| Family | MC Greeks |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

#### The Core Question

You want a Greek $\partial \mathbb E[f(X_\theta)] / \partial \theta$ from your Monte Carlo. **Pathwise derivatives** ask the most natural question: can we just *differentiate inside the expectation*? If yes, the answer is essentially free — chain rule on each simulated path, then average. When valid, this is the **lowest-variance estimator** in the toolkit. The catch: it requires the payoff to be smooth enough for the differentiation-under-the-expectation interchange to be valid.

#### The Identity — Differentiate Through the Expectation

If $X_\theta$ depends smoothly on $\theta$ (the *path* is a smooth function of $\theta$ via the SDE coefficients), and $f$ is differentiable along the path, then

$$\frac{\partial}{\partial \theta} \mathbb E[f(X_\theta)] = \mathbb E\left[\frac{\partial f(X_\theta)}{\partial \theta}\right] = \mathbb E\left[f'(X_\theta) \cdot \frac{\partial X_\theta}{\partial \theta}\right].$$

Two things must hold:

1. **$f$ smooth enough** that $f(X_\theta)$ is differentiable in $\theta$ a.s.

2. **Dominated convergence** — there's a finite $\mathbb E$-bound on the derivative, allowing the swap of $\partial / \partial \theta$ with $\int$.

For most smooth payoffs (calls, puts, asians) plus standard SDEs (GBM, Heston, local vol with smooth coefficients), both conditions hold and pathwise just works.

> **Mental picture**: each path is a function of $\theta$. Wiggle $\theta$ by $\delta$, the path wiggles too. The Greek = average of *path-by-path* wiggles. Pathwise differentiates *each path*, then averages.

#### Worked Example — Delta for European Call

GBM: $S_T(\theta = S_0) = S_0 \exp((r - \tfrac12\sigma^2)T + \sigma\sqrt T Z)$.

Path-by-path derivative: $\partial S_T / \partial S_0 = S_T / S_0$.

Call payoff $f(S) = (S - K)^+$. Pathwise derivative: $f'(S) = \mathbb 1\{S \gt K\}$ (almost everywhere — the kink at $K$ has measure zero, so the formal derivative is well-defined).

Pathwise delta:

$$\hat \Delta_{\mathrm{PW}} = e^{-rT} \cdot \frac{1}{N}\sum_{i=1}^N \mathbb 1\{S_T^{(i)} \gt K\} \cdot \frac{S_T^{(i)}}{S_0}.$$

Compare to the closed-form Black–Scholes delta $\Phi(d_1)$: pathwise gives an *unbiased* estimator that converges to it in MC. Variance is much lower than bumping or LRM for this payoff.

#### Worked Example — Vega for European Call

$\partial S_T / \partial \sigma = S_T \cdot (\sqrt T Z - \sigma T)$.

Pathwise vega:

$$\hat{\mathcal V}_{\mathrm{PW}} = e^{-rT} \cdot \frac{1}{N}\sum_i \mathbb 1\{S_T^{(i)} \gt K\} \cdot S_T^{(i)} \cdot (\sqrt T Z_i - \sigma T).$$

Notice every path contributes *only if it ends in-the-money*, and the contribution is proportional to the path's sensitivity to $\sigma$. Low variance when most ITM paths are clustered near the same region of $Z$.

#### Where It Breaks — Discontinuous Payoffs

The interchange $\partial / \partial \theta \leftrightarrow \mathbb E$ requires $f$ to be (almost everywhere) differentiable. For:

- **Digital options** $f(S) = \mathbb 1\{S \gt K\}$: derivative is the Dirac $\delta(S - K)$, which is not a function. Naive pathwise gives zero almost everywhere — wrong answer.

- **Barrier options**: indicator on path-max being below a barrier — same issue.

- **Knock-outs / knock-ins**: discontinuous in the path's max/min.

For these, **switch to LRM (§38.10) or use payoff smoothing**. Common smoothing: replace $\mathbb 1\{S \gt K\}$ with a smooth sigmoid $\sigma_\delta(S - K)$ for some small $\delta$. This introduces a small bias but pathwise differentiation works.

#### Pathwise vs LRM vs Bumping — Side-by-Side

| Method | Best for | Variance | Cost |
| --- | --- | --- | --- |
| Pathwise | Smooth payoffs (calls, asians, lookbacks) | Lowest | One forward sim |
| LRM (§38.10) | Discontinuous payoffs (digitals, barriers) | Higher (especially gamma) | One forward sim |
| Finite difference (§38.12) | When neither closed form | Moderate (with CRN) | Two+ forward sims |
| AAD (§38.13) | Production / many Greeks | Same as pathwise | Forward + backward pass |

**Pathwise is essentially "AAD before AAD"** — same chain rule, same low variance, just hand-written. AAD (§38.13) automates the chain-rule bookkeeping.

#### Multi-Step Pathwise — The Chain Rule Through Time

For a discretised SDE with multiple time steps, $\partial X_T / \partial \theta$ is itself a *path quantity* you propagate forward:

$$\frac{\partial X_{n+1}}{\partial \theta} = \frac{\partial X_n}{\partial \theta} \cdot \left(1 + \frac{\partial \mu}{\partial X_n}\Delta t + \frac{\partial \sigma}{\partial X_n} \Delta W_n\right) + \frac{\partial \mu}{\partial \theta}\Delta t + \frac{\partial \sigma}{\partial \theta} \Delta W_n.$$

You step the **tangent process** alongside the path itself. For a path with $M$ steps, both processes have $M$ updates each — total cost is roughly $2\times$ a plain simulation. AAD does this in reverse mode, with $\sim 2\times$ but for **all** parameters at once.

#### Worked Example — Pathwise for an Asian Option

Arithmetic Asian payoff: $f = (\bar S - K)^+$ where $\bar S = \tfrac{1}{M}\sum_m S_{t_m}$.

Pathwise delta: $\partial f / \partial S_0 = \mathbb 1\{\bar S \gt K\} \cdot \tfrac{1}{M}\sum_m \partial S_{t_m} / \partial S_0$. Each $\partial S_{t_m} / \partial S_0 = S_{t_m} / S_0$ for GBM. So:

$$\hat\Delta_{\mathrm{PW}} = e^{-rT} \cdot \frac{1}{N}\sum_i \mathbb 1\{\bar S^{(i)} \gt K\} \cdot \frac{\bar S^{(i)}}{S_0}.$$

Clean, low-variance, and unbiased.

#### Why This Matters in Practice

- **Default Greek estimator for smooth payoffs.** Pathwise delta and vega for vanilla calls, puts, Asians, lookbacks — almost always the right tool.

- **Foundation of AAD.** Pathwise *is* forward-mode automatic differentiation. AAD = reverse-mode, but identical idea.

- **Combines with variance reduction.** Antithetic pathwise; Sobol + pathwise; control variates on the pathwise estimator. All work, multiplicative gains.

- **Hybrid with LRM.** Glasserman-style: pathwise where $f$ is smooth, LRM where it kinks. The "smooth boundary" is identified ahead of time and handled differently. Often the best of both.

#### Common Pitfalls

- **Treating digital payoffs with pathwise.** $\partial \mathbb 1\{S \gt K\} / \partial S = \delta(S - K)$ — not a function. Pathwise will silently give zero. Always check that $f$ is (a.e.) differentiable before using.

- **Forgetting the chain rule.** $\partial f(S_T) / \partial \theta = f'(S_T) \cdot \partial S_T / \partial \theta$. Both terms matter. Common bug: differentiating $f$ but not $S_T$.

- **Implicit dependence on $\theta$.** If your simulation pre-computes a quantity that *implicitly* depends on $\theta$ (e.g., a deterministic drift adjustment), pathwise needs to track that too. Audit which variables in your SDE depend on $\theta$.

- **Local-vol with discrete vol surface.** If $\sigma(S, t)$ comes from interpolating a discrete surface, the *interpolant* must be differentiable. Linear interpolation has kinks; use cubic spline or smoother.

- **Confusing pathwise delta with bump-and-reprice.** They are different estimators with different variance. Pathwise often has *much* lower variance; bump-and-reprice can suffer from CRN choice errors.

#### Memory Hook

> **Pathwise = differentiate inside the expectation, path by path.** $\partial \mathbb E[f(X_\theta)] / \partial \theta = \mathbb E[f'(X_\theta) \cdot \partial X_\theta / \partial \theta]$.
>
> **What it buys**: lowest-variance Greek when the payoff is smooth.
>
> **What it costs**: requires differentiability of $f$ along the path. Fails on digitals, barriers, indicator-style payoffs.
>
> **The decision**: smooth $f$ → pathwise; discontinuous $f$ → LRM; mixed → hybrid (Glasserman).
>
> **Pathwise is forward-mode AD**: AAD (§38.13) is the same logic in reverse mode, automated and parallelised across all parameters.

---

**Board Sketch**:
```
Pathwise identity:
  ∂/∂θ 𝔼[f(X_θ)]  =  𝔼[ f'(X_θ) · ∂X_θ/∂θ ]
                        chain rule on each path

European call (GBM):
  ∂S_T/∂S_0 = S_T/S_0    →    Δ̂_PW = e^(-rT) · (1/N) Σ 1{S_T > K} · S_T/S_0
  ∂S_T/∂σ = S_T·(√T Z − σT)  →  V̂_PW = e^(-rT) · (1/N) Σ 1{...} · S_T·(√T Z − σT)

Pros: lowest variance for smooth f
Cons: fails when f is discontinuous (digital, barrier)
```

**Difficulty**: Mid

**Follow-up questions**:
- **Q**: Why does pathwise have lower variance than LRM for smooth payoffs?  
  **A**: Pathwise's estimator is $f' \cdot \partial X / \partial \theta$ — directly tracking the payoff's response to a parameter wiggle. LRM's estimator is $f \cdot S_\theta$, where $S_\theta$ is a zero-mean weight that adds noise. For smooth $f$, the direct chain rule wins; for discontinuous $f$, LRM is the only option.
- **Q**: When does pathwise fail?  
  **A**: When $f$ is not differentiable along the path. Indicator functions (digitals), max/min over the path (barriers, lookbacks with hard knock-outs), step functions. Smoothing ($\delta$-bandwidth sigmoid) recovers pathwise validity at the cost of small bias.
- **Q**: How do you compute pathwise delta for an Asian?  
  **A**: $\hat\Delta = e^{-rT} \mathbb E[\mathbb 1\{\bar S \gt K\} \cdot \bar S / S_0]$ for GBM. Lowest-variance estimator; combines naturally with control variates (geometric Asian).
- **Q**: How does pathwise relate to AAD?  
  **A**: Pathwise is forward-mode automatic differentiation done by hand. AAD (reverse mode) computes the *same* gradient with the *same* low variance, but reverse-traverses the computation graph — getting all parameter sensitivities in one backward pass at $\sim$ constant cost.
- **Q**: Why do barrier options fail under pathwise?  
  **A**: A barrier hit is determined by the path's running max/min — the indicator $\mathbb 1\{\max_t S_t \gt B\}$ is discontinuous in the path. Differentiating gives Dirac contributions on the boundary, which pathwise can't represent. Solutions: (1) smooth the barrier indicator, (2) switch to LRM, or (3) use Brownian-bridge-conditional estimators.

**Deep dive**: [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [LRM](#interview-likelihood-ratio), [AAD](#interview-aad), [Bump-and-reprice](#interview-greeks-fd), [Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

### 38.12 Greeks via Finite Differences (Bump Size Trade-Off) {#interview-greeks-fd}

| Field | Value |
| --- | --- |
| Family | MC Greeks |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Mid |
| Deep dive | [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

#### The Core Question

You have a Monte Carlo pricer that takes parameters $\theta$ and returns a price $\hat V(\theta)$. The simplest possible way to get a Greek is **bump and reprice** — finite differences. Run the pricer at $\theta$, run it at $\theta + h$, divide:

$$\hat \Delta \approx \frac{\hat V(\theta + h) - \hat V(\theta)}{h}.$$

It's universal — works for any pricer, any payoff, any model. No analytical work, no chain rule. The catch: the bump $h$ has to be just right. Too small, and Monte Carlo noise dominates the difference. Too large, and your finite-difference approximation truncates the derivative. Plus, you're doing the simulation twice — and that's the easy case (gamma needs three).

#### The Formulas

**Forward difference** ($O(h)$ truncation):

$$\hat \Delta_{\mathrm{fwd}} = \frac{\hat V(\theta + h) - \hat V(\theta)}{h}.$$

**Central difference** ($O(h^2)$ truncation, much preferred):

$$\hat \Delta_{\mathrm{cen}} = \frac{\hat V(\theta + h) - \hat V(\theta - h)}{2h}.$$

**Second derivative (gamma) via central difference**:

$$\hat \Gamma = \frac{\hat V(\theta + h) - 2\hat V(\theta) + \hat V(\theta - h)}{h^2}.$$

In production: always use central differences for first-order Greeks (better truncation, same number of evals). For gamma, the three-point central is standard.

#### The Bump-Size Trade-Off

There are two competing errors:

**Truncation error** (deterministic — Taylor remainder):

$$\mathrm{Bias}_{\mathrm{trunc}}(\hat \Delta_{\mathrm{cen}}) = \tfrac{1}{6} V'''(\theta) \cdot h^2 + O(h^4).$$

Bigger $h$ = worse approximation of $V'(\theta)$.

**MC noise** (stochastic):

$$\mathrm{StdDev}(\hat \Delta_{\mathrm{cen}}) = \frac{\sigma_{\Delta V}(h)}{h \sqrt N},$$

where $\sigma_{\Delta V}(h)$ is the standard deviation of the *difference* $\hat V(\theta + h) - \hat V(\theta - h)$. Without common random numbers (CRN), this is $O(\sigma_V \sqrt 2)$ — independent of $h$ — so bumps below $\sigma_V / V'(\theta)$ get drowned in noise. **Smaller $h$ = bigger noise**.

**Optimal bump** (minimise truncation² + variance²):

$$h^\ast \sim \left(\frac{\sigma_V^2}{N \cdot |V'''(\theta)|^2}\right)^{1/6}.$$

For a vanilla call with $V \sim 10$, $\sigma_V \sim 15$, $V''' \sim 1$, $N = 10^6$: $h^\ast \sim 0.1$ — about 0.1% of spot. Bumping by $0.001 \cdot S_0$ would be too small (noise dominates); bumping by $0.1 \cdot S_0$ would be too large (truncation dominates).

> **Mental picture**: there's a U-shaped MSE curve. Too small a bump and you're measuring noise; too large and you're measuring a different option. The optimum is a small range — and it depends on $N$.

#### Common Random Numbers (CRN) — The Big Lever

The single most important production trick: **use the same RNG seed (and same path-by-path noise) for $\hat V(\theta + h)$ and $\hat V(\theta - h)$.** Then most of the MC noise *cancels* in the difference.

Without CRN:

$$\mathrm{Var}\big(\hat V(\theta + h) - \hat V(\theta - h)\big) = 2\sigma_V^2.$$

With CRN:

$$\mathrm{Var}\big(\hat V(\theta + h) - \hat V(\theta - h)\big) \approx (h V''(\theta))^2 \cdot \mathrm{Var}(\dots) \sim O(h^2),$$

scaling with the bump size. Now the noise contribution to the Greek is $O(h)/h\sqrt N = O(1/\sqrt N)$ — independent of $h$. You can use much smaller bumps without noise blowing up.

**With CRN**, the optimal bump scales like $h^\ast \sim N^{-1/4}$ (much smaller).

**Without CRN**, $h^\ast \sim N^{-1/6}$ and bumping is essentially useless for tight tolerances.

#### Worked Example — Delta with and without CRN

Pricing a $V \sim 10$ ATM call with $\sigma_V \sim 15$, $N = 10^4$ paths, $h = 0.01 \cdot S_0$:

- **Without CRN**: 
  - $\sigma_{\Delta V} = \sqrt{2} \cdot 15 \approx 21$
  - Standard error of $\hat\Delta = 21 / (0.02 \cdot S_0 \cdot \sqrt{10^4}) \approx 1.05$
  - For $\Delta_{\mathrm{true}} \approx 0.5$, that's a 200% relative error. Useless.

- **With CRN**: 
  - $\sigma_{\Delta V} \sim h \cdot 15 \approx 0.15$ (one component)
  - Standard error of $\hat\Delta \approx 0.15 / (0.02 \cdot \sqrt{10^4}) \approx 0.075$
  - About 15% relative error — usable.

CRN is *the* way to make bump-and-reprice tractable.

#### Bumping Strategies — Which Bump?

| Greek | Recommended bump | Method | Why |
| --- | --- | --- | --- |
| Delta | $h$: 0.1 percent to 1 percent of $S_0$ | Central + CRN | Smooth, well-conditioned |
| Gamma | $h$: 1 percent to 5 percent of $S_0$ | 3-point central + CRN | Larger bump fights $h^2$ truncation |
| Vega | $h$: 1 to 10 basis points (in vol units, $\sigma$) | Central + CRN | Vol is well-scaled |
| Rho | $h$: 1 to 10 basis points (in rate units) | Central + CRN | Rate is well-scaled |
| Theta | use closed form / analytic — bumping unstable | — | Time bumps interact with discretisation |

For exotics: be ready to *re-tune* bumps per product. There's no universal $h^\ast$.

#### Why This Matters in Practice

- **Universal Greek tool.** Bump-and-reprice with CRN works for any payoff, any model, any pricer — including ones too complex to AAD. Production fallback.

- **Most common Greek bug.** Forgetting CRN. Symptoms: gamma is pure noise, vega flips sign run-to-run. Fix is one line of code (set seed before each MC run).

- **Foundation for sensitivity testing.** Stress-test bumps (1, 5, 10 percent) tell you scenario sensitivities. Different from infinitesimal bumps but the same machinery.

- **Computationally heavy.** $k$ Greeks need $\sim 2k$ pricings (with central differences) or $\sim k$ (with one-sided). For dozens of parameters in calibration this is brutal — AAD (§38.13) wins.

#### Common Pitfalls

- **No CRN.** Without it, gamma is a coin flip and vega is barely better. *Always set the seed.*

- **Bump too small.** $h = 10^{-8}$ on a Monte Carlo pricer gives garbage — every digit is noise.

- **Bump too large.** $h = 0.5 \cdot S_0$ measures something useful but isn't really $\Delta$ — it's a 50% scenario.

- **Different bump strategies for different Greeks across the same product.** Inconsistent bump strategies make $\Gamma \cdot S_0^2$ not match $\Delta(S+h) - \Delta(S-h)$ derived gamma. Pick one strategy and stick with it.

- **Symmetric vs forward bumps in tail Greeks.** For deep OTM Greeks, the central bump may straddle the kink. Use one-sided differences in the direction that captures the active region.

- **Cross-Greeks (vanna, volga) without CRN.** $\partial^2 V / \partial S \partial \sigma$ requires four pricings; CRN is critical to keep noise manageable.

- **Forgetting that some Greeks are model-dependent.** Vega in Heston isn't $\partial V / \partial \sigma$ in the BS sense — it's a derivative w.r.t. one of multiple vol parameters. Be explicit which vol you're bumping.

#### Memory Hook

> **Bump and reprice = the universal Greek tool**: $\hat\Delta = (\hat V(\theta + h) - \hat V(\theta - h)) / 2h$.
>
> **Two errors fight**: truncation $O(h^2)$ vs MC noise $O(\sigma_V / h \sqrt N)$. Optimal bump scales as $N^{-1/4}$ with CRN, $N^{-1/6}$ without.
>
> **The single most important trick**: **common random numbers** — same seed for both bumps. Cuts noise by $\sim h$, makes small bumps usable.
>
> **Bump sizes**: 0.1 to 1 percent of $S_0$ for delta, 1 to 5 percent of $S_0$ for gamma. Tune per product.
>
> **When to escape to AAD**: if you have $\gt 10$ Greeks per pricing, bumping is too slow. AAD gives all Greeks at $\sim 2\times$ pricing cost.

---

**Board Sketch**:
```
Bump and reprice (central):
  Δ̂   = [ V̂(θ+h) − V̂(θ−h) ] / (2h)
  Γ̂   = [ V̂(θ+h) − 2V̂(θ) + V̂(θ−h) ] / h²

Two errors:
  truncation (bias):    ~ V''' · h² / 6
  MC noise (variance):  ~ σ_V / (h √N)

Optimal h ~ N^(-1/6)  without CRN
Optimal h ~ N^(-1/4)  with CRN  ← much smaller, much more accurate

CRN: same RNG seed for both runs → noise cancels in difference

Typical bump sizes:
  Delta:  0.001–0.01 S₀
  Gamma:  0.01–0.05 S₀
  Vega:   0.0001–0.001 (σ)
```

**Difficulty**: Junior

**Follow-up questions**:
- **Q**: What is the optimal bump size?  
  **A**: Without CRN: $h^\ast \sim (\sigma_V^2 / N |V'''|^2)^{1/6}$, scaling like $N^{-1/6}$. With CRN: scales like $N^{-1/4}$ — much smaller bumps work. In practice for a vanilla call: $\sim$ 0.1 to 1 percent of $S_0$ for delta, $\sim$ 1 to 5 percent of $S_0$ for gamma.
- **Q**: Why are common random numbers so important?  
  **A**: Without CRN, the variance of $\hat V(\theta + h) - \hat V(\theta - h)$ is $O(\sigma_V^2)$ regardless of $h$ — small bumps drown in noise. With CRN (same seed, same noise), the variance scales as $O(h^2)$, so dividing by $h$ gives $O(1)$ noise — *bumping below the natural Greek scale becomes possible*.
- **Q**: When does bump-and-reprice fail?  
  **A**: (1) **Discontinuous payoffs**: digital Greeks via bumping have huge variance — the difference of two indicators is $\pm 1$ on a few paths and 0 elsewhere. Use LRM (§38.10) or smooth the payoff. (2) **Many parameters**: each Greek needs two extra pricings; with 50 parameters, that's 100 simulations — AAD wins. (3) **Theta**: bumping time interferes with discretisation; use closed forms or analytic estimators.
- **Q**: How do you tune the bump size?  
  **A**: Plot Greek estimate vs $\log h$ over a range (say $h \in [10^{-5}, 10^{-1}]$). The graph should have a flat plateau where both errors are small — pick $h$ in the middle of that plateau. Outside, you'll see noise (small $h$) or curvature (large $h$).
- **Q**: How does AAD compare?  
  **A**: AAD computes *all* first-order Greeks in roughly 2× to 5× pricing cost via reverse-mode automatic differentiation. Bumping for $k$ Greeks is $\sim 2k$× pricing cost. Above $k \sim 5$, AAD wins; below, bumping is simpler. AAD also gives clean Greeks for smooth payoffs (same as pathwise) without the bump-size dance.

**Deep dive**: [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [AAD](#interview-aad), [Pathwise derivatives](#interview-pathwise-derivatives), [LRM](#interview-likelihood-ratio), [Greeks](ch36_interview_black_scholes_greeks.md#interview-greeks)

---

### 38.13 Adjoint Algorithmic Differentiation (AAD) {#interview-aad}

| Field | Value |
| --- | --- |
| Family | MC Greeks |
| Phase  | P4 (Critical Dev Core) |
| Difficulty | Senior |
| Deep dive | [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

#### The Core Question

You have a pricer with $k$ parameters. You want all $k$ first-order Greeks. Bumping costs $2k \cdot$ (pricing cost). For a calibration with 50 parameters, that's 100 simulations per gradient evaluation — and calibration may need hundreds of gradient evaluations. You're spending all day on a Greek vector that should take seconds.

**Adjoint Algorithmic Differentiation (AAD)** — same idea as **backpropagation** in deep learning — computes *all* $k$ Greeks at roughly 2× to 5× the cost of a single pricing, **independent of $k$**. It is one of the most consequential developments in quant computing of the last 20 years, and modern derivatives desks live or die on it.

#### Forward Mode vs Reverse Mode — The $k$ vs $1$ Question

Any differentiable function $f: \mathbb R^k \to \mathbb R^m$ has its gradient computed by automatic differentiation in one of two directions:

**Forward mode** (a.k.a. tangent mode):

- Propagate sensitivities $\partial \cdot / \partial \theta_j$ from inputs to outputs.

- Cost: $\sim k$ × (forward pass cost) for $k$ inputs.

- Best when $k \ll m$ (few inputs, many outputs).

**Reverse mode** (a.k.a. adjoint mode, AAD, backprop):

- First, do a forward pass, recording all operations on a "tape."

- Then, propagate **adjoints** $\bar y_i := \partial L / \partial y_i$ from outputs back to inputs.

- Cost: $\sim$ (forward pass cost) + (backward pass cost) $\approx$ 2× to 5× forward, **regardless of $k$**.

- Best when $k \gg m$ (many inputs, few outputs).

In quant pricing: pricing $V(\theta)$ is $f: \mathbb R^k \to \mathbb R$ — many inputs (Greeks), one output (price). **Reverse mode wins** spectacularly.

> **The 1990s-deep-learning insight (now standard everywhere)**: for one scalar output, you can compute the gradient at constant cost in input dimension. That's *the entire reason* deep learning works at scale — and it's the same reason AAD scales for quant.

#### How It Works — The Tape

A simple example: compute $V(a, b, c) = (a + b) \cdot c$.

**Forward pass** (record each operation):

| Step | Op | Value |
| --- | --- | --- |
| $u$ | $a + b$ | record dependency $u = a + b$ |
| $V$ | $u \cdot c$ | record dependency $V = u \cdot c$ |

**Backward pass** — start with $\bar V = 1$ and propagate via chain rule:

| Step | Adjoint update |
| --- | --- |
| $V$ | $\bar V = 1$ (output) |
| $u$ | $\bar u = \bar V \cdot c$ |
| $c$ | $\bar c = \bar V \cdot u$ |
| $a$ | $\bar a = \bar u \cdot 1$ |
| $b$ | $\bar b = \bar u \cdot 1$ |

After the backward pass, $(\bar a, \bar b, \bar c) = (\partial V / \partial a, \partial V / \partial b, \partial V / \partial c)$ — *all three Greeks at once*. Total cost: 2 forward + 4 backward operations vs 6 forward operations for a pure forward computation. The constant-multiple property: cost ratio of forward+backward to just forward is bounded by a small number (2 to 5 in practice).

#### AAD Applied to a Monte Carlo Pricer

Pseudocode for an MC pricer under AAD:

```
forward pass (record tape):
  for i in 1..N:
    Z = sample_normal(seed)        # external (no derivative)
    S_T = S0 * exp(...sigma, r...) # record op
    payoff = max(S_T - K, 0)       # record op (with kink handling)
    V_i = exp(-r*T) * payoff       # record op
  V = mean(V_i)                    # record op

backward pass (propagate adjoints):
  V_bar = 1
  V_i_bar = V_bar / N for each i
  payoff_bar = ... ; S_T_bar = ... ; sigma_bar += ... ; etc.

read off: (S0_bar, sigma_bar, r_bar) = all Greeks
```

Total cost: forward MC + a backward pass that's $\sim$ 2× to 3× forward. Compare to bumping: $2k$ MC runs.

#### The Memory Problem — and How to Solve It

The tape has to store all intermediate values from the forward pass. For a Monte Carlo with $N = 10^6$ paths, $M = 250$ time steps, that's $\sim 10^8$ values. With double precision, $\sim$ GB of RAM per gradient evaluation — too much.

**Standard solutions:**

- **Checkpointing**: re-run subsections of the forward pass during the backward pass, trading compute for memory. Standard in PyTorch (`torch.utils.checkpoint`).

- **Per-path adjoints**: compute the adjoint sum *during* each path, not at the end. Requires only $O(M)$ memory per path (constant in $N$) — the trick most production engines use.

- **Mixed-precision**: use float32 for tape values, accumulate gradients in float64.

- **Operator overloading vs source transformation**: source-transformation tools (Tapenade) generate efficient backward code at compile time; operator overloading (Adept, dco/c++) is more flexible but slower.

#### Failure Modes — Where AAD Hurts

- **Discontinuities**: `max(S - K, 0)` has a kink at $S = K$. AAD treats it as a piecewise-linear function — the derivative is well-defined except at the boundary. For $S = K$ exactly, the derivative is undefined; in practice, almost-sure differentiability handles this. But for digitals (indicator functions), AAD silently gives zero. Smooth or use LRM hybrid.

- **Branching / control flow**: `if S > B: payoff = 0 else: payoff = ...`. Adjoint of an `if`-branch only follows the executed branch. Across many MC paths, this can produce biased Greeks if the boundary is sensitive to parameters. Handle with smoothing or specialised adjoints.

- **Iterative solvers**: $\partial V / \partial \theta$ where $V$ is the result of a Newton solve. Standard AAD differentiates each iteration; better is to use the **implicit function theorem** to differentiate the *converged* solution directly.

- **Random number generation**: Box–Muller is differentiable through; but rejection sampling (acceptance is random) is not. Stick to inverse-CDF or precomputed normals.

- **External libraries / black-box code**: AAD requires every operation to be recorded. C++ math libraries, FFI calls — need to either (a) use AAD-aware versions or (b) provide custom adjoints.

- **Memory blow-up on long simulations**: Path-dependent products with fine grids ($M = 1000$+) can blow up the tape. Use checkpointing.

#### Why This Matters in Practice

- **Calibration speedup.** Calibrating a 30-parameter model used to take 30× pricing cost per Newton iteration. AAD makes it $\sim$ 3× — a 10× speedup, often turning overnight calibration into 30 minutes.

- **XVA gradient.** Counterparty credit exposure has $O(100)$ market parameters. AAD gives the full sensitivity vector at 3× to 5× pricing cost — enabling daily XVA Greeks where bumping was infeasible.

- **Risk-attribution / scenario explanation.** "Why did the book lose USD X today?" is a question about the gradient of PnL. AAD computes the full sensitivity vector cheaply, enabling fine-grained attribution.

- **Production AAD libraries**: NAG dco/c++, Adept, Tapenade for C++; PyTorch and JAX for Python. Tape management and operator overloading are commodity.

- **Checkpointing as a memory primitive**: borrowed directly from deep-learning practice (`gradient checkpointing` in transformers). Quant adoption preceded the deep-learning wave but the tooling now overlaps significantly.

#### Common Pitfalls

- **Memory blow-up.** Without checkpointing, the tape can be hundreds of GB. Always use per-path adjoints or checkpointing for path-dependent products.

- **Differentiating through random sampling.** $\partial Z / \partial \sigma$ doesn't exist for $Z \sim \mathcal N(0,1)$ that comes from `randn()`. AAD treats the noise as fixed (a "pre-computed input"). Don't propagate adjoints through the RNG.

- **Branch-dependent code paths.** `if` statements that depend on parameters can give wrong adjoints. Use smoothed payoffs and audit control flow.

- **Trying to AAD a digital naively.** Indicators have measure-zero derivative locations; AAD silently returns zero or inf. Smooth the payoff or hybridise with LRM.

- **Reusing tapes incorrectly.** Each forward run gets its own tape; reusing a tape across runs gives wrong gradients. AAD libraries usually manage this, but operator-overloading bugs do happen.

- **Forgetting that AAD is exact (modulo MC noise).** AAD is reverse-mode AD; mathematically it computes the *same* gradient as forward-mode pathwise differentiation, just by walking the chain rule backwards. So the MC noise on AAD Greeks is identical to the MC noise on pathwise Greeks — AAD doesn't reduce MC noise, it just makes the computation cheap (independent of parameter count).

- **Comparing AAD to bumping for sanity.** Always do this once: AAD vs central-difference bumping should agree to MC error. Disagreement signals a bug in AAD setup, not in either method individually.

#### Memory Hook

> **AAD = backprop for pricing code.** One forward pass records the computation; one backward pass propagates adjoints and produces *all* first-order Greeks.
>
> **Cost**: 2× to 5× pricing cost, **independent of the number of parameters**. Compare to bumping: $2k$× pricing cost.
>
> **Memory cost**: tape stores the forward-pass intermediate values. For path-dependent MC, use **checkpointing** or **per-path adjoints**.
>
> **Failure modes**: discontinuous payoffs (smooth or hybrid with LRM), branchy control flow, external black-box code (need custom adjoints).
>
> **Big wins**: model calibration (50+ parameters, 10× speedup), XVA gradients (100+ parameters), risk attribution (clean and fast).

---

**Board Sketch**:
```
Forward AD (tangent):    cost ~ k · forward     (good for k ≪ m)
Reverse AD (AAD):        cost ~ 2–5 · forward   (good for k ≫ m, scalar output)

Pricing has many inputs, one output → AAD wins.

Forward pass:  record tape of operations + intermediate values
Backward pass: propagate adjoints from output back to inputs
Output:        full gradient ∇_θ V(θ) at constant cost

Memory: tape can be huge for path-dependent products
Solutions: checkpointing, per-path adjoint accumulation

Pitfalls:
  - discontinuous payoffs (digital, barrier) → silent zero, smooth/LRM
  - branchy control flow → adjoint follows only executed branch
  - external libs / RNG → need custom adjoints, treat noise as fixed
```

**Difficulty**: Senior (production-critical)

**Follow-up questions**:
- **Q**: Why does AAD scale so much better than bumping?  
  **A**: Bumping $k$ parameters needs $2k$ forward simulations. AAD reverses the chain rule — one forward pass records the computation graph, one backward pass propagates adjoints from the scalar output back through the graph. The backward pass has the same shape as the forward pass, so cost is $\sim$ 2× to 5× forward, **independent of $k$**. For $k \ge 5$, AAD wins; for $k \ge 50$, the win is decisive.
- **Q**: What is the tape?  
  **A**: A record of every operation in the forward pass — the operation type, its inputs, and intermediate results. The backward pass walks the tape in reverse, applying each operation's local Jacobian to propagate adjoints. Memory cost: $O$(total operations). For path-dependent MC, this is $O(N \cdot M)$ — often gigabytes — so checkpointing is essential.
- **Q**: How do you handle non-smooth payoffs in AAD?  
  **A**: For piecewise-smooth (calls, asians): AAD works fine almost everywhere. For digitals or indicators: AAD silently returns zero (the function is locally constant). Three fixes: (i) **smoothing** (replace step with sigmoid of bandwidth $\delta$, accept $O(\delta^2)$ bias), (ii) **hybrid AAD + LRM** (AAD for smooth parts, LRM score for discontinuous parts), (iii) **payoff-conditional adjoints** (specialised treatment of the discontinuity).
- **Q**: What's checkpointing?  
  **A**: Re-running portions of the forward pass during the backward pass to free tape memory. For a $T$-step MC path, store every $\sqrt T$-th intermediate state, recompute the rest on the fly. Memory: $O(\sqrt T)$ instead of $O(T)$. Trade-off: $\sim 2\times$ extra forward compute. Standard in deep learning ("gradient checkpointing") and modern quant AAD.
- **Q**: When would you *not* use AAD?  
  **A**: (1) **Single Greek**: bumping is simpler. (2) **Discontinuous payoff with no closed form for the adjoint**: LRM may be cleaner. (3) **External pricer you can't AAD**: must bump. (4) **Tiny portfolios with $\le 5$ Greeks**: bumping is comparable cost and avoids AAD library complexity. AAD shines for many parameters, smooth payoffs, and production calibration / XVA pipelines.

**Deep dive**: [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [Finite difference bumping](#interview-greeks-fd), [Pathwise derivatives](#interview-pathwise-derivatives), [Likelihood ratio](#interview-likelihood-ratio), [Model calibration](ch40_interview_calibration_production.md#interview-calibration)

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 37](ch37_interview_vol_surface_models.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 39 →](ch39_interview_numerical_pde_transform.md)
