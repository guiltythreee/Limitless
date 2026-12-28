# Chapter 17 Solutions: Part B - Intermediate Applications

**📖 [← Back to Chapter 17](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md) | [Part A →](ch17_solutions_a.md) | [Part C →](ch17_solutions_c.md) | [Part D →](ch17_solutions_d.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Navigation
**Back to Chapter**: [Chapter 17: Finite Difference Methods & Advanced Monte Carlo →](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation
<a id="exercise-17.5"></a>

Jump to exercise:
- [Exercise 17.5: PSOR for American Options](#exercise-17.5)
- [Exercise 17.6: Importance Sampling for Deep OTM Options](#exercise-17.6)
- [Exercise 17.7: Quasi-Monte Carlo Comparison](#exercise-17.7)
- [Exercise 17.8: Discretization Bias vs. Sampling Error](#exercise-17.8)

---


## Exercise 17.5: PSOR for American Options

**The Problem**: How do we price American put options when they can be exercised early? We need to implement the Projected Successive Over-Relaxation (PSOR) method and understand how the relaxation parameter ω affects convergence speed.

**The Intuition**: Think of PSOR like playing a game where you have two rules to follow simultaneously:
1. **The PDE rule**: The option value must satisfy the Black-Scholes PDE
2. **The exercise rule**: The option value can never fall below its immediate exercise value

PSOR is like a referee that makes sure both rules are obeyed. It solves the PDE, then checks if anyone violated the exercise rule. If they did, it "projects" them back onto the constraint. This process repeats until everyone follows both rules perfectly.

💡 **Key Intuition**: PSOR handles inequality constraints by alternating between solving and projecting. It's mathematically elegant and computationally efficient - that's why traders love it!

**Why This Matters**: American options are everywhere in real markets (equity options on US exchanges, employee stock options, callable bonds). They create a *free boundary problem* - we don't know in advance where the exercise boundary is! Standard PDE methods break down because they expect equality constraints, not inequalities. PSOR is the industry workhorse because it's:
- **Robust**: Converges reliably even for difficult problems
- **Efficient**: typically 5-15 iterations per backward-time layer at this tolerance (the exact count depends on $\omega$, warm-start quality, and tolerance — see Part (c))
- **Accurate**: Handles the early exercise constraint exactly

**Financial Context**: Consider an AAPL put option with strike USD 100 when the stock is at USD 100. You're sitting at-the-money: zero intrinsic value but plenty of time value, since AAPL might still drop. Do you wait, hoping AAPL falls to USD 80 (making USD 20)? But waiting is risky — AAPL might rebound to USD 105 (leaving the put out-of-the-money entirely).

This is the *optimal stopping problem* at the heart of American options. PSOR finds the critical stock price (the *exercise boundary*) below which you should exercise immediately. Above that boundary, the time value of waiting exceeds the interest earned on the strike price.

**Solution**:

### Part (a): Implementing PSOR

**The Mathematics** [FDM_008: PSOR Method]: Let's build up the formalism carefully. PSOR solves what's called a *Linear Complementarity Problem* (LCP) - a system where you have both equations and inequalities:

$$\frac{\partial V}{\partial t} + \mathcal{L}V \leq 0   \text{(PDE constraint)}$$

$$V(S,t) \geq \max(K-S, 0)   \text{(Early exercise constraint)}$$

$$(V - \max(K-S, 0)) \left(\frac{\partial V}{\partial t} + \mathcal{L}V\right) = 0   \text{(Complementarity)}$$

where $\mathcal{L}V = \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS \frac{\partial V}{\partial S} - rV$ is the Black-Scholes operator.

**Convention.** We march **backward in time** from $V(S,T) = \max(K-S,0)$. With this orientation $\partial_t V + \mathcal{L}V \le 0$ holds throughout the domain, with **equality** in the continuation region $\{V \gt \max(K-S,0)\}$ and possible strict inequality on the exercise boundary. Some references state the LCP with the signs reversed ($-\partial_t V - \mathcal{L}V \ge 0$) when they march forward in calendar time; the two formulations are equivalent.

🔗 **Connection**: This connects directly to [FDM_007] (Linear Complementarity Problems) from Chapter 13's optimal stopping discussion.

**What This Means**: The complementarity condition says "at least one constraint is active everywhere":
- If $V \gt \max(K-S, 0)$ (in the continuation region), then $\frac{\partial V}{\partial t} + \mathcal{L}V = 0$ (PDE holds exactly)
- If $V = \max(K-S, 0)$ (on the exercise boundary), then $\frac{\partial V}{\partial t} + \mathcal{L}V \leq 0$ (PDE might not hold)

Think of it like a one-way valve: the option value can be pulled up by the exercise constraint, but the PDE can never push it below that floor.

**The PSOR Algorithm**: Now let's see how we implement this iteratively:

1. **Solve** the discretized PDE (ignoring the constraint): $V^{k+1}_{\text{temp}} = \text{PDESolve}(V^k)$
2. **Over-relax**: Apply acceleration: $V^{k+1,\text{relax}} = \omega V^{k+1,\text{temp}} + (1-\omega) V^k$
3. **Project**: Enforce the constraint: $V^{k+1} = \max(V^{k+1}_{\text{relax}}, \text{Payoff})$
4. **Repeat** until convergence: $\|V^{k+1} - V^k\| \lt \epsilon$

The magic parameter ω (omega) controls convergence speed - we'll explore this!

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

def psor_american_put(S0, K, r, sigma, T, N_S, N_T, omega=1.2, tol=1e-6,
                       max_iter=100, return_history=False, verbose=True):
    """
    Price American put using PSOR (Projected Successive Over-Relaxation)

    This implements the industry-standard method for American option pricing.
    The algorithm solves the Linear Complementarity Problem by iteratively
    solving the Crank-Nicolson discretization of the Black-Scholes PDE and
    projecting onto the early exercise constraint.

    Convention: `iter_counts[j]` is the number of inner PSOR sweeps performed
    at backward-time step j (1-based; equals `max_iter` if the cap is hit).

    Parameters:
    -----------
    S0 : float, initial stock price
    K : float, strike price
    r : float, risk-free rate
    sigma : float, volatility
    T : float, time to maturity
    N_S : int, number of stock price points
    N_T : int, number of time steps
    omega : float, SOR relaxation parameter (1.2-1.5 optimal)
    tol : float, convergence tolerance
    max_iter : int, maximum iterations per timestep
    return_history : bool, if True also return V at every timestep (rows = time)
    verbose : bool, if True print a one-line summary at end (suppress during sweeps).
    """
    # Grid setup
    S_max = 3 * K
    S = np.linspace(0, S_max, N_S + 1)
    dt = T / N_T
    dS = S[1] - S[0]

    # Initialize option value (terminal condition)
    V = np.maximum(K - S, 0)  # Put payoff
    payoff = V.copy()

    # Store convergence history (1-based iteration counts)
    iter_counts = []
    n_failed_layers = 0        # timesteps that exited via the for/else branch
    V_history = [V.copy()] if return_history else None

    # Backward in time
    for j in range(N_T):
        # Enforce boundary conditions (American put) BEFORE we snapshot V_old,
        # so V_old already has the *current* BCs at indices 0 and N_S.
        V[0] = K           # At S=0, immediate exercise is optimal
        V[N_S] = 0.0       # At S -> large, put is worthless

        V_old = V.copy()

        # Inner iteration (PSOR on the Crank-Nicolson system)
        iteration = 0
        for iteration in range(max_iter):
            V_prev = V.copy()  # taken AFTER boundaries set so [1:N_S] is meaningful

            # Update interior points
            for i in range(1, N_S):
                # Crank-Nicolson stencil for V_t + 0.5*sigma^2*S^2 V_SS + r*S V_S - r V = 0
                # (matches the chapter's coefficient form, sec. 17.1.2):
                #   a = 0.25 * dt * (sigma^2 S^2 / dS^2 - r S / dS)
                #   c = 0.25 * dt * (sigma^2 S^2 / dS^2 + r S / dS)
                #   b = -0.5  * dt * (sigma^2 S^2 / dS^2 + r)
                # Implicit row:  -a V[i-1] + (1 - b) V[i] - c V[i+1] = RHS
                a = 0.25 * dt * (sigma**2 * S[i]**2 / dS**2 - r * S[i] / dS)
                c = 0.25 * dt * (sigma**2 * S[i]**2 / dS**2 + r * S[i] / dS)
                b_mid = -0.5 * dt * (sigma**2 * S[i]**2 / dS**2 + r)
                alpha = -a
                beta  = 1 - b_mid
                gamma = -c

                # Explicit RHS:   a V_old[i-1] + (1 + b) V_old[i] + c V_old[i+1]
                explicit_part = (a * V_old[i-1]
                                 + (1 + b_mid) * V_old[i]
                                 + c * V_old[i+1])

                # Gauss-Seidel solve (uses latest V[i-1], stale V[i+1])
                V_gs = (explicit_part - alpha * V[i-1] - gamma * V[i+1]) / beta

                # SOR over-relaxation
                V_temp = omega * V_gs + (1 - omega) * V[i]

                # PROJECTION: Enforce V >= payoff (American constraint)
                V[i] = max(V_temp, payoff[i])

            # Convergence test on the interior (boundaries are exact)
            error = np.max(np.abs(V[1:N_S] - V_prev[1:N_S]))
            if error < tol:
                break
        else:
            # for/else: ran all `max_iter` sweeps without breaking
            n_failed_layers += 1
            if verbose:
                print(f"Warning: PSOR did not converge at timestep {j} "
                      f"(error={error:.2e})")

        # Always 1-based: number of sweeps performed. NOTE: a layer that
        # exhausted max_iter contributes max_iter here AND increments
        # n_failed_layers; layers that converged on the last allowed sweep
        # (iteration + 1 == max_iter but error < tol) do NOT increment
        # n_failed_layers. The two counters together give an honest picture.
        iter_counts.append(iteration + 1)

        if return_history:
            V_history.append(V.copy())

    if verbose:
        print(f"Average PSOR iterations per timestep: {np.mean(iter_counts):.1f}")
        print(f"Failed-to-converge timesteps: {n_failed_layers} / {len(iter_counts)}")
    if return_history:
        return S, V, iter_counts, np.array(V_history)
    return S, V, iter_counts

def binomial_american_put(S0, K, r, sigma, T, n):
    """Binomial tree for American put (for comparison)"""
    dt = T / n
    u = np.exp(sigma * np.sqrt(dt))
    d = 1 / u
    p = (np.exp(r * dt) - d) / (u - d)
    
    # Initialize stock prices at maturity
    S = np.zeros(n + 1)
    for i in range(n + 1):
        S[i] = S0 * (u ** (n - i)) * (d ** i)
    
    # Initialize option values at maturity
    V = np.maximum(K - S, 0)
    
    # Backward induction
    for j in range(n - 1, -1, -1):
        for i in range(j + 1):
            S[i] = S0 * (u ** (j - i)) * (d ** i)
            
            # Continuation value
            V_cont = np.exp(-r * dt) * (p * V[i] + (1 - p) * V[i + 1])
            
            # Exercise value
            V_exercise = K - S[i]
            
            # American constraint
            V[i] = max(V_cont, V_exercise)
    
    return V[0]

# Test parameters - Match exercise statement (1-year ATM American put)
S0, K, r, sigma, T = 100, 100, 0.06, 0.25, 1.0
N_S, N_T = 100, 50  # Grid as specified in the exercise

print("🎯 Real-World Example: 1-Year ATM American Put")
print("=" * 50)
print(f"Stock Price: ${S0}")
print(f"Strike Price: ${K}")
print(f"Time to Maturity: {T:.1f} years")
print(f"Volatility: {sigma:.1%}")
print(f"Risk-free Rate: {r:.1%}")
print(f"Moneyness: {S0/K:.3f} (At-the-Money)")

# Run PSOR (request the full V history so we can extract the exercise boundary later)
S, V, iter_counts, V_history = psor_american_put(
    S0, K, r, sigma, T, N_S, N_T, omega=1.2, return_history=True
)

# Value at S0 -- interpolate so the readout is correct *regardless* of whether
# S0 happens to land on a grid node. With S_max = 3*K and N_S = 100 we have
# dS = 3, so S0 = 100 is *not* a grid point (nearest node is S = 99); using
# `V[argmin(|S-S0|)]` would silently report the in-the-money value V(99) and
# make the PSOR price look 5 percent off the binomial benchmark. np.interp
# pins us to S0 exactly.
V_at_S0 = float(np.interp(S0, S, V))
# Snapshot the omega=1.2 price so Part (d)'s "PSOR (omega=1.2)" line is honest
# even after the omega-sweep in Part (c) overwrites the loop variable V_at_S0.
V_at_S0_at_omega_1p2 = V_at_S0

print(f"\n📊 PSOR Results")
print("=" * 30)
print(f"American Put Price: ${V_at_S0:.2f}")
print(f"Intrinsic Value: ${max(K - S0, 0):.2f}")
print(f"Time Value: ${V_at_S0 - max(K - S0, 0):.2f}")
print(f"Total PSOR iterations: {sum(iter_counts):,}")
print(f"Average per timestep: {np.mean(iter_counts):.1f}")

# Financial interpretation
if V_at_S0 > max(K - S0, 0):
    print(f"✅ Early exercise not optimal - time value = ${V_at_S0 - max(K - S0, 0):.2f}")
else:
    print(f"⚠️  Early exercise optimal - exercise immediately!")
```

### Part (b): Convergence Analysis

```python
# Plot convergence behavior
plt.figure(figsize=(12, 8))

# Plot 1: Iterations per timestep
plt.subplot(2, 2, 1)
timesteps = range(len(iter_counts))
plt.plot(timesteps, iter_counts, 'b-o', linewidth=2, markersize=4)
plt.xlabel('Time Step')
plt.ylabel('PSOR Iterations')
plt.title('PSOR Iterations per Timestep')
plt.grid(True, alpha=0.3)

# Plot 2: Cumulative iterations
plt.subplot(2, 2, 2)
cumulative_iters = np.cumsum(iter_counts)
plt.plot(timesteps, cumulative_iters, 'r-o', linewidth=2, markersize=4)
plt.xlabel('Time Step')
plt.ylabel('Cumulative PSOR Iterations')
plt.title('Cumulative PSOR Iterations')
plt.grid(True, alpha=0.3)

# Plot 3: Option value vs stock price
plt.subplot(2, 2, 3)
plt.plot(S, V, 'b-', linewidth=2, label='American Put')
plt.plot(S, np.maximum(K - S, 0), 'r--', linewidth=2, label='Payoff')
plt.axvline(S0, color='green', linestyle=':', alpha=0.7, label=f'S0 = {S0}')
plt.xlabel('Stock Price')
plt.ylabel('Option Value')
plt.title('American Put Value Function')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 4: Exercise boundary extracted from V_history
plt.subplot(2, 2, 4)
payoff_grid = np.maximum(K - S, 0)
# V_history rows: index 0 is terminal layer (T), index N_T is t=0
# Time-to-expiry for each layer:
ttm = np.linspace(T, 0, N_T + 1)
boundary = np.full(N_T + 1, np.nan)
tol_b = 1e-4 * K  # numerical tolerance for "V == payoff"
for k in range(N_T + 1):
    diff = V_history[k] - payoff_grid
    # Exercise region is where the put equals its intrinsic value AND payoff > 0
    in_exercise = (diff <= tol_b) & (payoff_grid > 0)
    if in_exercise.any():
        # S*(t) = largest S still in the exercise region
        boundary[k] = S[np.max(np.where(in_exercise)[0])]
plt.plot(ttm, boundary, 'b-', linewidth=2, label='Exercise boundary $S^*(t)$')
plt.axhline(K, color='r', linestyle='--', alpha=0.7, label=f'Strike K = {K}')
plt.xlabel('Time to Expiry')
plt.ylabel('Stock Price')
plt.title('Exercise Boundary')
plt.legend()
plt.gca().invert_xaxis()  # show calendar time (left = today)
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

print(f"Why does the iteration count look the way it does?")
print(f"- Mapping the code to PSOR terminology:")
print(f"    V_old = V.copy()  -- snapshot used in the Crank-Nicolson *explicit*")
print(f"                         RHS for the entire inner loop. CN requires this;")
print(f"                         it is not a warm/cold-start choice.")
print(f"    V_prev = V.copy() -- baseline taken at the top of each inner sweep,")
print(f"                         used only to test the convergence stopping rule.")
print(f"- This implementation *warm-starts* across the backward-time loop: V is")
print(f"  not re-initialised between outer-time steps, so each layer's first")
print(f"  inner sweep starts from the previous layer's converged value. That is")
print(f"  why the per-layer iteration count is roughly constant after the first")
print(f"  few steps -- a sudden spike usually means the exercise region just")
print(f"  shifted noticeably.")
print(f"- Average iterations: {np.mean(iter_counts):.1f}")
```

### Part (c): Parameter Sensitivity

```python
# Test different omega values
omega_values = [0.8, 1.0, 1.2, 1.5, 1.8]
omega_results = []

for omega in omega_values:
    print(f"\nTesting omega = {omega}")
    S, V, iter_counts = psor_american_put(S0, K, r, sigma, T, N_S, N_T,
                                          omega=omega, verbose=False)

    V_at_S0 = float(np.interp(S0, S, V))   # interpolate -- S0 may not be a grid node
    total_iters = sum(iter_counts)
    avg_iters = np.mean(iter_counts)
    
    omega_results.append({
        'omega': omega,
        'price': V_at_S0,
        'total_iters': total_iters,
        'avg_iters': avg_iters
    })
    
    print(f"  Price: {V_at_S0:.6f}")
    print(f"  Total iterations: {total_iters}")
    print(f"  Average per timestep: {avg_iters:.1f}")

# Find optimal omega
optimal_omega = min(omega_results, key=lambda x: x['total_iters'])
# Per-sweep cost is essentially identical across omega values (same Crank-Nicolson
# update, same tridiagonal stencil, same projection step), so iteration count is
# proportional to wall-clock time here. If you want the wall-clock comparison
# directly, wrap each `psor_american_put(...)` call with `time.perf_counter()`
# bookends and compare elapsed seconds instead of `total_iters`.
print(f"\nOptimal omega: {optimal_omega['omega']} "
      f"(minimizes total iterations, ~ minimizes wall-clock here)")

# Plot omega sensitivity
plt.figure(figsize=(10, 6))
omegas = [r['omega'] for r in omega_results]
prices = [r['price'] for r in omega_results]
total_iters = [r['total_iters'] for r in omega_results]

plt.subplot(1, 2, 1)
plt.plot(omegas, prices, 'bo-', linewidth=2, markersize=6)
plt.xlabel('Omega (ω)')
plt.ylabel('Option Price')
plt.title('Price vs Relaxation Parameter')
plt.grid(True, alpha=0.3)

plt.subplot(1, 2, 2)
plt.plot(omegas, total_iters, 'ro-', linewidth=2, markersize=6)
plt.xlabel('Omega (ω)')
plt.ylabel('Total PSOR Iterations')
plt.title('Convergence Speed vs Relaxation Parameter')
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()
```

### Part (d): Comparison with Binomial Tree

```python
# Compare with binomial tree
n_binomial = 1000
V_binomial = binomial_american_put(S0, K, r, sigma, T, n_binomial)

print(f"\nComparison with Binomial Tree")
print("=" * 40)
# Use the saved omega=1.2 value (V_at_S0 itself was overwritten inside the
# Part (c) omega sweep and now holds the omega=1.8 result).
print(f"PSOR (ω=1.2):     {V_at_S0_at_omega_1p2:.6f}")
print(f"Binomial (n=1000): {V_binomial:.6f}")
print(f"Difference:        {abs(V_at_S0_at_omega_1p2 - V_binomial):.6f}")
print(f"Relative Error:    {abs(V_at_S0_at_omega_1p2 - V_binomial)/V_binomial:.2%}")

# Verify American constraint
print(f"\nAmerican Constraint Verification")
print("=" * 40)
violations = np.sum(V < np.maximum(K - S, 0))
print(f"Constraint violations: {violations} (should be 0)")
print(f"Max violation: {np.max((np.maximum(K - S, 0) - V).clip(min=0)):.2e}")
```

### Part (e): Exercise Boundary Analysis

```python
def extract_exercise_boundary(S, V_history, K, T):
    """Extract S*(t) from a stored history of value functions.

    For an American put the exercise region is the connected set
    {S : V(S,t) = max(K-S,0)} that contains S = 0; we report its right
    endpoint at each backward-time layer.
    """
    N_T = V_history.shape[0] - 1
    payoff_grid = np.maximum(K - S, 0)
    times = np.linspace(0, T, N_T + 1)         # calendar time
    S_star = np.full(N_T + 1, np.nan)
    tol_b = 1e-4 * K
    # V_history[0] is the terminal layer (t = T); V_history[N_T] is t = 0.
    for k in range(N_T + 1):
        layer = V_history[k]
        in_exercise = (layer - payoff_grid <= tol_b) & (payoff_grid > 0)
        if in_exercise.any():
            S_star[N_T - k] = S[np.max(np.where(in_exercise)[0])]
    return times, S_star

# Re-run PSOR requesting the value-function history, then extract the boundary
S, V, iter_counts, V_history = psor_american_put(
    S0, K, r, sigma, T, N_S, N_T, omega=1.2, return_history=True
)
times, S_star = extract_exercise_boundary(S, V_history, K, T)

plt.figure(figsize=(10, 6))
plt.plot(times, S_star, 'b-', linewidth=2, label='Exercise Boundary $S^*(t)$')
plt.axhline(K, color='r', linestyle='--', alpha=0.7, label='Strike K')
plt.axhline(S0, color='green', linestyle=':', alpha=0.7, label=f'Current Price S0 = {S0}')
plt.xlabel('Calendar Time t')
plt.ylabel('Stock Price')
plt.title('American Put: Exercise Boundary')
plt.legend()
plt.grid(True, alpha=0.3)

S_star_clean = S_star[~np.isnan(S_star)]
S_star_t0 = S_star[0] if not np.isnan(S_star[0]) else float('nan')
S_star_max = float(np.nanmax(S_star)) if S_star_clean.size else float('nan')
print(f"\nExercise Boundary Analysis")
print("=" * 30)
print(f"Boundary at t=0:  S* ~ {S_star_t0:.2f}")
print(f"Boundary as t->T: S* -> K = {K} (boundary touches strike at expiry)")
print(f"Maximum S* observed across the time grid: {S_star_max:.2f}")
print(f"Economic intuition: early exercise gives up time value, so it is only "
      f"optimal once S falls far enough below K that the saved interest on K "
      f"outweighs the optionality you forfeit.")
```

💡 **Key Insights - What We've Learned**:

You've just implemented the method that professional traders use every day! Here's what makes PSOR powerful:

1. **PSOR handles constraints elegantly**: The projection step naturally enforces early exercise - no special cases needed!
2. **The relaxation parameter ω is crucial**: Too small (ω < 1) → slow convergence; too large (ω > 1.8) → instability. The sweet spot is 1.2-1.5. At ω=1.2 with tol=1e-6 expect roughly 5-15 sweeps per backward-time layer for this problem; under-relaxation (ω<1) typically needs 10-20+ sweeps, over-relaxation past ~1.8 risks non-convergence (see Part (c) sweep).
3. **Convergence patterns are informative**: If you don't warm-start each PSOR sweep from the previous backward-time layer, the iteration count is highest at (or near) the terminal layer — V has a kink at S=K and the exercise region is just being discovered. With warm-starting from the prior layer the per-layer count is roughly constant after the first few steps. Either pattern carries information: a sudden spike at any layer usually means the exercise region has just moved.
4. **The American constraint is always satisfied**: At every grid point, $V \geq \max(K-S, 0)$. This isn't approximate - it's exact!
5. **Exercise boundary behavior**: Watch how it approaches the strike as expiry nears. This reflects the diminishing time value.

⚠️ **Common Mistakes** (Learn from others' pain!):

- **"Let me crank ω up to 1.9 for speed!"** → Bad idea. You'll get wild oscillations and non-convergence. PSOR needs damping, not turbocharging.
- **"50 stock price points should be enough"** → Maybe. But if your grid is too coarse, you'll completely miss the exercise boundary in some regions. Always check convergence with respect to grid size!
- **"I'll set tolerance to 1e-12 for accuracy"** → You're wasting your time. Machine precision and PDE discretization error limit you to about 1e-6. Tighter tolerances just burn CPU cycles.
- **"I'll use forward Euler - it's simpler"** → For American options, you need an implicit method (Crank-Nicolson) because you're iterating anyway. Forward Euler's instability will ruin your day.

🎯 **Where You'll See This in Practice**:

- **Investment Banks**: Every trading desk has PSOR running in their pricing engines. When you see a quote for an American option, there's a good chance PSOR computed it.
- **Options Market Makers**: They need to reprice thousands of American options per second. PSOR's per-layer cost (single-digit to low-teens sweeps with a well-tuned ω) makes this feasible.
- **Risk Management Systems**: Banks use PSOR for stress testing and VaR calculations on large American option portfolios.
- **Exotic Derivatives**: Many path-dependent options with early exercise features use PSOR or its variants.

📚 **Deeper Dive - For the Curious**:

Why does PSOR work? The key insight is that the LCP has a unique solution (under reasonable conditions), and PSOR is a *contraction mapping* that converges to it. The optimal ω can be estimated from the spectral properties of the discretized operator, but 1.2-1.5 works well in practice.

Want to go further? Look into:
- **PSOR with ADI**: For 2D problems (stochastic volatility, multi-asset)
- **Penalty methods**: Alternative to PSOR that removes the complementarity
<a id="exercise-17.6"></a>
- **Policy iteration**: Even faster convergence for some problems

🔗 **Cross-References**: 
- **Prerequisites**: [FDM_005] (Crank-Nicolson scheme), [FDM_007] (Linear Complementarity Problems) from section 17.1
- **Related concepts**: [OPT_015] (American option pricing) from Chapter 13
- **Advanced topics**: [FDM_008] (PSOR method) is the foundation for [FDM_012] (ADI methods) in section 17.1.5
- **Theory**: See Chapter 13 for the optimal stopping perspective on American options

---

## Exercise 17.6: Importance Sampling for Deep OTM Options

**The Problem**: How do we efficiently price a deep out-of-the-money call option when 99%+ of our Monte Carlo samples give zero payoff? This feels like searching for a needle in a haystack - we need importance sampling to focus our search!

**The Intuition**: Let's start with an analogy. Imagine you're trying to estimate how many people in your city earn over USD 1 million per year. You could:
- **Standard MC**: Randomly sample people on the street (mostly get zeros)
- **Importance sampling**: Deliberately sample from luxury car dealerships and yacht clubs, then adjust your estimate for the sampling bias

Importance sampling is like using a tilted coin that lands on "heads" (in-the-money) more often, but you keep track of how much you tilted it. Then you divide by the tilt to get an unbiased estimate. 

For deep OTM options, we want to "drift" the stock price toward the strike region where things get interesting. We're not cheating - we're being smart about where we spend our computational effort!

💡 **Key Intuition**: Importance sampling doesn't change the expected value - it changes where you sample from. By sampling more from important regions and less from unimportant ones, you get the same answer with much lower variance.

**Why This Matters**: Deep OTM options show up everywhere in professional finance:
- **Tail risk hedging**: Pension funds buy far OTM puts as "insurance" against market crashes
- **Structured products**: Many exotic derivatives have deep OTM components
- **Regulatory capital**: Banks need to price extreme scenarios for stress testing

But here's the problem: standard Monte Carlo is *painfully* inefficient for these. If only 1 in 1000 samples contributes anything meaningful, you're wasting 99.9% of your computation! That's like hiring 1000 workers where 999 stand idle. Importance sampling can achieve 10-100x variance reduction, turning an intractable problem into a routine calculation.

**Financial Context**: Consider an OTM call with strike USD 150 on a stock currently at USD 100, three months to expiry, and a 50% volatility — the parameters this exercise specifies. The strike is 50% out-of-the-money: the stock would need to rise by half over 3 months to print any payoff at all.

Why would anyone want this?
- **Lottery ticket**: Costs very little, but pays off huge if the stock surges
- **Crisis protection**: If markets melt up, this explodes in value
- **Volatility spike**: If implied vol skyrockets, even this OTM option gains value

The challenge? With standard MC, maybe 1 in 10,000 samples finishes in-the-money. That's brutal inefficiency. Let's fix it with importance sampling!

**Solution**:

### Part (a): Standard Monte Carlo Analysis

**The Mathematics** [AMC_003: Importance Sampling]: Let's understand the problem mathematically before we solve it. Under the risk-neutral measure $\mathbb{Q}$, the stock price at time $T$ is:

$$S_T = S_0 \exp\left((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right)$$

where $Z \sim \mathcal{N}(0,1)$ is a standard normal random variable.

**What This Means**: The stock's log-return is normally distributed with mean $(r - \frac{1}{2}\sigma^2)T$ and standard deviation $\sigma\sqrt{T}$. For a deep OTM call with strike $K \gg S_0$, we need $Z$ to be very large (several standard deviations positive) for $S_T \gt K$.

The call option price is:

$$V = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)] = e^{-rT} \int_{-\infty}^{\infty} \max(S_T(z) - K, 0) \phi(z)   dz$$

where $\phi(z)$ is the standard normal density.

**The Problem**: For deep OTM options, the integral is dominated by values where $z \gt z^* = \frac{\ln(K/S_0) - (r - \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$ (the threshold for $S_T \gt K$). But under standard MC, we sample from $\phi(z)$, which puts very little mass in that tail region!

📊 **Visualization Aid**: Think of it this way:
- **Standard normal $\phi(z)$**: Peaks at $z=0$, dies off quickly for $|z| \gt 3$
- **Region that matters**: $z \gt z^* \approx 3.5$ (for deep OTM)
- **Problem**: We're sampling from the wrong distribution!

💡 **Key Insight**: Most samples are wasted because $\phi(z)$ and the payoff region $\{z : S_T(z) \gt K\}$ have very little overlap. That's like trying to fill a bucket by throwing water at it from 100 feet away - most of it misses!

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

def standard_european_call(S0, K, r, sigma, T, N):
    """Standard Monte Carlo for European call"""
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoff = np.maximum(ST - K, 0)
    return np.exp(-r*T) * np.mean(payoff)

def importance_sampling_call(S0, K, r, sigma, T, N, theta):
    """European call using importance sampling with drift adjustment"""
    # Sample under modified measure with drift r + sigma*theta
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r + sigma*theta - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Compute payoffs
    payoffs = np.maximum(ST - K, 0)
    
    # Apply Radon-Nikodym derivative correction
    weights = np.exp(-theta*Z*np.sqrt(T) - 0.5*theta**2*T)
    corrected_payoffs = payoffs * weights
    
    return np.exp(-r*T) * np.mean(corrected_payoffs)

def black_scholes_call(S0, K, r, sigma, T):
    """Analytical Black-Scholes for validation"""
    d1 = (np.log(S0/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S0 * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)

# Test parameters - Match exercise statement (3-month deep-OTM call)
S0, K, r, sigma, T = 100, 150, 0.03, 0.5, 0.25
N = 1000000

print("🎯 Real-World Example: Deep OTM Call Option")
print("=" * 60)
print(f"Stock Price: ${S0}")
print(f"Strike Price: ${K}")
print(f"Time to Maturity: {T:.2f} years")
print(f"Volatility: {sigma:.1%}")
print(f"Risk-free Rate: {r:.1%}")
print(f"Moneyness: S0/K = {S0/K:.3f} (Deep Out-of-the-Money)")

# Standard Monte Carlo: do the draws once and reuse them for both the price
# estimate and the hit-rate diagnostic, so the "non-zero payoffs" count
# matches the very paths that produced `V_standard` (previously these were
# two independent draws).
np.random.seed(42)
Z_std = np.random.normal(0, 1, N)
ST_std = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z_std)
payoffs_std = np.maximum(ST_std - K, 0)
V_standard = float(np.exp(-r*T) * np.mean(payoffs_std))
non_zero_count = int(np.sum(payoffs_std > 0))

print(f"\n📊 Standard Monte Carlo Results")
print("=" * 40)
print(f"Option Price: ${V_standard:.4f}")
print(f"Non-zero Payoffs: {non_zero_count:,} ({non_zero_count/N:.2%})")
print(f"Effective Sample Size: {non_zero_count:,}")
print(f"Wasted Samples: {N - non_zero_count:,} ({100*(N - non_zero_count)/N:.1f}%)")

# Analytical price for comparison
V_analytical = black_scholes_call(S0, K, r, sigma, T)
print(f"\nAnalytical Black-Scholes: ${V_analytical:.4f}")
print(f"Standard MC Error: ${abs(V_standard - V_analytical):.4f}")
print(f"Relative Error: {abs(V_standard - V_analytical)/V_analytical:.1%}")

# Financial interpretation
print(f"\n💰 Financial Interpretation")
print("=" * 30)
print(f"Probability of ITM: {non_zero_count/N:.2%}")
# Guard against the all-zero-payoff corner case (would otherwise emit NaN
# and a warning from numpy when the slice is empty).
mean_itm_payoff = (float(np.mean(payoffs_std[payoffs_std > 0]))
                   if non_zero_count > 0 else 0.0)
print(f"Expected payoff if ITM: ${mean_itm_payoff:.2f}")
print(f"Expected payoff overall: ${np.mean(payoffs_std):.2f}")
```

### Part (b): Importance Sampling Implementation

```python
def find_heuristic_theta(S0, K, r, sigma, T):
    """Heuristic drift shift that centers ln S_T around ln K.

    Sets E[ln S_T] under the tilted measure to ln K, yielding
        theta_hat = (ln(K/S0) - (r - 0.5*sigma**2) T) / (sigma T).

    Note: the chapter exercise (Ex 17.6) gives the slightly cruder
    heuristic `theta = ln(K/S0) / (sigma T)` (dropping the
    `(r - sigma^2/2) T` drift correction). We use the more accurate
    median-shift form above -- it costs no extra arithmetic, lines up
    the *exact* lognormal median of S_T with K, and at these parameters
    differs from the chapter formula by only a few percent in theta.
    The truly variance-minimizing tilt centers around the mode of the
    integrand (S_T(z) - K)+ * phi(z), which sits slightly above the
    threshold z* rather than at the strike (Glasserman, Monte Carlo
    Methods in Financial Engineering, sec. 4.6).
    """
    return (np.log(K/S0) - (r - 0.5*sigma**2) * T) / (sigma * T)

# Pick the heuristic tilt
theta_opt = find_heuristic_theta(S0, K, r, sigma, T)
print(f"\nHeuristic theta: {theta_opt:.4f}")

# Importance sampling with optimal theta -- single draw, used for both the
# price and the hit-rate diagnostic (matches the refactor done for the
# standard-MC block above; the two `non_zero_count*` numbers and the
# `V_*` numbers are now from the same paths).
np.random.seed(42)
Z_is = np.random.normal(0, 1, N)
ST_is = S0 * np.exp((r + sigma*theta_opt - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z_is)
payoffs_is = np.maximum(ST_is - K, 0)
weights_is = np.exp(-theta_opt * Z_is * np.sqrt(T) - 0.5 * theta_opt**2 * T)
V_importance = float(np.exp(-r*T) * np.mean(payoffs_is * weights_is))
non_zero_count_is = int(np.sum(payoffs_is > 0))

print(f"\nImportance Sampling (N = {N:,})")
print(f"Option price: {V_importance:.6f}")
print(f"Non-zero payoffs: {non_zero_count_is:,} ({non_zero_count_is/N:.2%})")
# Note: hit-rate ratio is *not* the variance-reduction factor; it is a coarse
# proxy for effective sample size. The true variance reduction comes from
# Var_P[payoff] / Var_Q[payoff * weight] and is computed in Part (c) below.
# Guard the print: if the standard-MC run produced *no* in-the-money paths
# (which happens for very-deep OTM strikes at small N) the "improvement"
# ratio is meaningless -- equal to non_zero_count_is, not a real speed-up.
if non_zero_count > 0:
    hit_rate_improvement = non_zero_count_is / non_zero_count
    print(f"Hit-rate improvement: {hit_rate_improvement:.1f}x more ITM samples")
else:
    print("Hit-rate improvement: N/A (standard-MC run produced no ITM paths)")
print(f"(true variance reduction reported in Part (c) after running trials)")

# Compare accuracy
print(f"\nAccuracy Comparison")
print(f"Standard MC error: {abs(V_standard - V_analytical):.6f}")
print(f"Importance sampling error: {abs(V_importance - V_analytical):.6f}")
print(f"Error reduction: {abs(V_standard - V_analytical)/abs(V_importance - V_analytical):.1f}x")
```

### Part (c): Variance Reduction Analysis

```python
# Compare variance reduction
def compare_variance_reduction(S0, K, r, sigma, T, N, theta_opt):
    """Compare variance between standard MC and importance sampling"""
    n_trials = 100
    
    # Standard MC
    std_prices = []
    for trial in range(n_trials):
        np.random.seed(trial)
        price = standard_european_call(S0, K, r, sigma, T, N)
        std_prices.append(price)
    
    # Importance sampling
    is_prices = []
    for trial in range(n_trials):
        np.random.seed(trial)
        price = importance_sampling_call(S0, K, r, sigma, T, N, theta_opt)
        is_prices.append(price)
    
    # ddof=1 -- sample-statistic convention; matches the variance-reduction
    # comparison logic below, which treats std_std**2 and is_std**2 as unbiased
    # sample variances across `n_trials` independent batches.
    std_mean = np.mean(std_prices)
    std_std = np.std(std_prices, ddof=1)
    is_mean = np.mean(is_prices)
    is_std = np.std(is_prices, ddof=1)

    variance_reduction = (std_std**2) / (is_std**2)
    
    return {
        'std_mean': std_mean,
        'std_std': std_std,
        'is_mean': is_mean,
        'is_std': is_std,
        'variance_reduction': variance_reduction
    }

# Run comparison
results = compare_variance_reduction(S0, K, r, sigma, T, N, theta_opt)

print(f"\nVariance Reduction Analysis")
print("=" * 40)
print(f"Standard MC:     {results['std_mean']:.6f} ± {results['std_std']:.6f}")
print(f"Importance samp: {results['is_mean']:.6f} ± {results['is_std']:.6f}")
print(f"Variance reduction: {results['variance_reduction']:.1f}x")
print(f"Standard error reduction: {results['std_std']/results['is_std']:.1f}x")

# How many IS samples are needed to match the variance of N standard-MC paths?
samples_needed = N / results['variance_reduction']
print(f"IS sample count to match standard MC variance: {samples_needed:,.0f}")
# (We deliberately don't print N/samples_needed here -- that ratio is exactly
# results['variance_reduction'] again, just relabelled. To compare actual
# wall-clock cost, time both routines with time.perf_counter() over equal-N
# runs; per-path cost is essentially the same for the two estimators.)
```

### Part (d): Robustness Test

```python
# Test sub-optimal theta values
theta_values = [theta_opt/2, theta_opt, 2*theta_opt]
theta_results = []

for theta in theta_values:
    print(f"\nTesting theta = {theta:.4f}")
    
    # Run multiple trials
    prices = []
    for trial in range(50):
        np.random.seed(trial)
        price = importance_sampling_call(S0, K, r, sigma, T, N, theta)
        prices.append(price)
    
    mean_price = np.mean(prices)
    std_price = np.std(prices, ddof=1)   # sample std across trials
    error = abs(mean_price - V_analytical)

    theta_results.append({
        'theta': theta,
        'mean': mean_price,
        'std': std_price,
        'error': error
    })
    
    print(f"  Mean price: {mean_price:.6f}")
    print(f"  Std error: {std_price:.6f}")
    print(f"  Error vs analytical: {error:.6f}")

# Plot variance vs theta
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
thetas = [r['theta'] for r in theta_results]
stds = [r['std'] for r in theta_results]
plt.plot(thetas, stds, 'bo-', linewidth=2, markersize=8)
plt.axvline(theta_opt, color='red', linestyle='--', alpha=0.7, label=f'Heuristic θ = {theta_opt:.3f}')
plt.xlabel('Theta (θ)')
plt.ylabel('Standard Error')
plt.title('Variance vs Theta')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(1, 2, 2)
errors = [r['error'] for r in theta_results]
plt.plot(thetas, errors, 'ro-', linewidth=2, markersize=8)
plt.axvline(theta_opt, color='red', linestyle='--', alpha=0.7, label=f'Heuristic θ = {theta_opt:.3f}')
plt.xlabel('Theta (θ)')
plt.ylabel('Absolute Error')
plt.title('Bias vs Theta')
plt.legend()
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

print(f"\nRobustness Analysis")
print("=" * 30)
print(f"Heuristic theta: {theta_opt:.4f}")
print(f"Half heuristic: {theta_opt/2:.4f} - Std: {theta_results[0]['std']:.6f}")
print(f"Double heuristic: {2*theta_opt:.4f} - Std: {theta_results[2]['std']:.6f}")
print(f"Std at heuristic: {theta_results[1]['std']:.6f}")

# Check for weight stability
def check_weight_stability(theta, N=10000):
    """Check if weights are stable (no extreme outliers)"""
    Z = np.random.normal(0, 1, N)
    weights = np.exp(-theta*Z*np.sqrt(T) - 0.5*theta**2*T)
    
    cv = np.std(weights, ddof=1) / np.mean(weights)  # Coefficient of variation (sample std)
    max_weight = np.max(weights)
    min_weight = np.min(weights)
    
    return {
        'cv': cv,
        'max_weight': max_weight,
        'min_weight': min_weight,
        'stable': cv < 1.0  # Rule of thumb: CV < 1 is stable
    }

print(f"\nWeight Stability Analysis")
print("=" * 30)
for theta in theta_values:
    stability = check_weight_stability(theta)
    print(f"θ = {theta:.4f}: CV = {stability['cv']:.3f}, "
          f"Max = {stability['max_weight']:.1f}, "
          f"Stable = {stability['stable']}")
```

💡 **Key Insights - What We've Learned**:

Let me highlight what's remarkable about what you just did:

1. **Importance sampling is transformative**: At the parameters specified by this exercise ($S_0=100$, $K=150$, $\sigma=0.5$, $T=0.25$, $r=0.03$) the ITM threshold under $\mathbb{Q}$ is $z^\star \approx 1.72$, so the standard-MC hit rate is $\mathbb{P}(Z\gt z^\star) \approx 4\\%$. The heuristic tilt centers $\ln S_T$ at $\ln K$, so under the tilted measure the ITM hit rate rises to $\approx 50\\%$ — roughly a $12\times$ jump in the fraction of paths that actually contribute. The *true* variance reduction is computed in Part (c) (ratio of estimator variances, not hit-rate ratio); both numbers move in the same direction but they are not identical.
2. **The heuristic drift parameter**: $\hat\theta = \frac{\ln(K/S_0) - (r - \tfrac{1}{2}\sigma^2)T}{\sigma T}$ centers $\ln S_T$ around $\ln K$, aligning sampling mass with the payoff region. This is **near-optimal**, not strictly optimal: the truly variance-minimizing tilt centers around the mode of the integrand $(S_T(z)-K)^+\phi(z)$, which sits slightly above the in-the-money threshold $z^\star$ rather than exactly at the strike. See Glasserman, **Monte Carlo Methods in Financial Engineering**, §4.6 for the proper-optimal exponential tilt.
3. **The Radon-Nikodym correction**: The weights $w(Z) = \exp(-\theta Z\sqrt{T} - \tfrac{1}{2}\theta^2 T)$ come from the likelihood ratio $\tfrac{d\mathbb{Q}}{d\mathbb{Q}^\theta}$ via Girsanov.
4. **Variance reduction scales with moneyness**: The deeper OTM, the more importance sampling shines.
5. **Robustness matters**: Sub-heuristic $\theta$ still helps; the heuristic value is a good default.

⚠️ **Common Mistakes** (These will save you debugging time!):

- **"I'll use θ = 10 to really push the samples up!"** → Disaster. Weight explosion collapses effective sample size.
- **"Unbiased so weights don't matter"** → Variance is everything; check CV of weights.
<a id="exercise-17.7"></a>
- **"IS is universal"** → Works best when you know the important tail.
- **"Adaptive θ on the fly"** → Naive on-the-fly tweaks driven by past trial returns can introduce bias (the proposal distribution then depends on the samples it produced). If you genuinely want adaptive IS, use principled schemes — cross-entropy minimization or stochastic-approximation tilts — that keep the estimator unbiased.

🎯 **Where You'll See This in Practice**:
- Pension funds (tail hedges), structured products (deep barriers), risk (tail VaR), regulatory stress tests.

📚 **Deeper Dive**: Girsanov theorem (Ch 14), exponential tilting, cross-entropy method.

---

## Exercise 17.7: Quasi-Monte Carlo Comparison

**The Problem**: How can we price a multi-asset Asian option more efficiently than standard Monte Carlo? We'll compare three sampling strategies: standard MC (random), Sobol sequences (quasi-random), and Latin Hypercube Sampling (stratified).

**The Intuition**: Let me give you an analogy. Suppose you want to estimate the average height of grass in your lawn. You could:

1. **Standard Monte Carlo**: Throw darts at your lawn randomly. Sometimes you hit the same spot twice, sometimes you miss large patches. Pure randomness = wasteful.
2. **Quasi-Monte Carlo (Sobol)**: Use a robot that systematically walks your lawn in a clever pattern, ensuring even coverage. No randomness = maximum efficiency.
3. **Latin Hypercube Sampling**: Divide your lawn into a grid and randomly sample once from each cell. Combines structure (grid) with randomness (which spot in each cell).

Here's the key insight: **randomness is overrated!** For many problems, deterministic low-discrepancy sequences (like Sobol) actually work better than random sampling. Why? Because they avoid clustering and gaps that random samples inevitably create.

💡 **Key Intuition**: QMC exploits the fact that financial payoffs are usually *smooth* functions of the underlying random inputs. When the integrand is smooth, you don't need randomness - you need *uniform coverage*. Sobol sequences are designed to spread points as evenly as possible in high-dimensional space.

**Why This Matters**: Multi-asset Asian options show up constantly in structured products:
- **Principal-protected notes**: "Get 80% of the average return on a basket of tech stocks, guaranteed no loss"
- **Autocallable products**: "If the basket average exceeds barrier, the note calls"
- **Rainbow options**: "Get the maximum of the averages of multiple assets"

These are *high-dimensional* problems (5 stocks × 12 months = 60 random variables!). Standard MC struggles in high dimensions - you need millions of samples for convergence. QMC can reduce this to thousands. That's the difference between pricing in seconds vs. hours.

But there's a catch: QMC advantage *degrades* with dimension. This exercise will show you exactly when QMC helps and when it doesn't.

**Financial Context**: Consider a structured note popular with pension funds:

**Product**: "5-Stock Basket Asian Call" (the chapter's specification)
- **Underlying**: Equal-weighted basket of 5 stocks (think large-cap tech: AAPL, MSFT, GOOGL, AMZN, META)
- **Monitoring**: Monthly for 1 year (12 observations)
- **Payoff**: max(average of basket - Strike, 0)
- **Spot per stock**: USD 100
- **Strike**: USD 100 (at-the-money basket Asian)
- **Per-stock volatility**: 30%, **pairwise correlation**: 30%

**The Challenge**: You need to simulate 60-dimensional paths (5 stocks × 12 months). Each path needs 5 correlated normal random variables at each of 12 monitoring dates — that's a lot of randomness to sample efficiently!

Let's see if being clever about how we sample (QMC) beats being random (standard MC).

**Solution**:

### Part (a): Standard Monte Carlo

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import qmc, norm
import time

def standard_mc_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring):
    """Standard Monte Carlo for Asian basket option"""
    # Generate random numbers
    Z = np.random.normal(0, 1, (N, n_stocks * n_monitoring))
    
    # Reshape for path generation
    Z = Z.reshape(N, n_stocks, n_monitoring)
    
    # Generate stock paths
    dt = T / n_monitoring
    S = np.zeros((N, n_stocks, n_monitoring + 1))
    S[:, :, 0] = S0
    
    # Precompute correlation Cholesky once
    if n_stocks > 1:
        corr_matrix = np.eye(n_stocks) * (1 - rho) + rho
        L = np.linalg.cholesky(corr_matrix)
    else:
        L = None

    for t in range(n_monitoring):
        # Correlated random numbers
        Z_corr = np.zeros((N, n_stocks))
        for i in range(n_stocks):
            Z_corr[:, i] = Z[:, i, t]
        
        # Apply correlation
        if L is not None:
            Z_corr = Z_corr @ L.T
        
        # Update stock prices
        for i in range(n_stocks):
            S[:, i, t+1] = S[:, i, t] * np.exp(
                (r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z_corr[:, i]
            )
    
    # Compute Asian averages
    S_avg = np.mean(S[:, :, 1:], axis=2)  # Average over time
    
    # Compute basket values
    basket_values = np.mean(S_avg, axis=1)  # Average over stocks
    
    # Compute payoffs
    payoffs = np.maximum(basket_values - K, 0)
    
    return np.exp(-r*T) * np.mean(payoffs)

# Test parameters - Match exercise statement (5 stocks, ATM, monthly, 1Y)
S0, K, r, sigma, rho, T = 100, 100, 0.04, 0.3, 0.3, 1.0
n_stocks, n_monitoring = 5, 12
N = 100000

print("🎯 Real-World Example: 5-Stock Basket Asian Call Option")
print("=" * 60)
print(f"Underlying: 5 stocks (e.g., AAPL, MSFT, GOOGL, AMZN, META)")
print(f"Initial Price: ${S0}")
print(f"Strike Price: ${K}")
print(f"Time to Maturity: {T:.1f} years")
print(f"Volatility: {sigma:.1%}")
print(f"Correlation: {rho:.1%}")
print(f"Monitoring: {n_monitoring} times (monthly)")
print(f"Monte Carlo Samples: {N:,}")

# Standard Monte Carlo
np.random.seed(42)
start_time = time.time()
V_standard = standard_mc_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring)
std_time = time.time() - start_time

print(f"\n📊 Standard Monte Carlo Results")
print("=" * 40)
print(f"Option Price: ${V_standard:.2f}")
print(f"Computation Time: {std_time:.3f} seconds")
print(f"Price per Second: ${V_standard/std_time:.2f}")
```

### Part (b): Sobol QMC Implementation

```python
def sobol_qmc_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring,
                            seed=None):
    """Sobol QMC for Asian basket option.

    `seed` controls the scrambling RNG so that results are reproducible across
    trials. If `seed is None`, we pull a fresh integer from the global numpy
    RNG (so an outer `np.random.seed(trial)` still threads the randomness through).
    Sobol requires N to be a power of 2 for balanced low-discrepancy; we round
    up via `random_base2` and trim to N to avoid the SciPy UserWarning.
    """
    if seed is None:
        seed = int(np.random.randint(0, 2**31 - 1))
    # Generate Sobol points -- round N up to the nearest power of 2.
    d = n_stocks * n_monitoring
    sobol = qmc.Sobol(d=d, scramble=True, seed=seed)
    m = int(np.ceil(np.log2(max(N, 1))))
    points = sobol.random_base2(m=m)[:N]    # trim back to exactly N rows
    
    # Convert to standard normals
    Z = norm.ppf(points)
    
    # Reshape for path generation
    Z = Z.reshape(N, n_stocks, n_monitoring)
    
    # Generate stock paths (same as standard MC)
    dt = T / n_monitoring
    S = np.zeros((N, n_stocks, n_monitoring + 1))
    S[:, :, 0] = S0
    
    # Precompute correlation Cholesky once
    if n_stocks > 1:
        corr_matrix = np.eye(n_stocks) * (1 - rho) + rho
        L = np.linalg.cholesky(corr_matrix)
    else:
        L = None

    for t in range(n_monitoring):
        Z_corr = np.zeros((N, n_stocks))
        for i in range(n_stocks):
            Z_corr[:, i] = Z[:, i, t]
        
        if L is not None:
            Z_corr = Z_corr @ L.T
        
        for i in range(n_stocks):
            S[:, i, t+1] = S[:, i, t] * np.exp(
                (r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z_corr[:, i]
            )
    
    # Compute payoffs
    S_avg = np.mean(S[:, :, 1:], axis=2)
    basket_values = np.mean(S_avg, axis=1)
    payoffs = np.maximum(basket_values - K, 0)
    
    return np.exp(-r*T) * np.mean(payoffs)

# Sobol QMC
# Reproducibility: the Sobol scrambling seed defaults to a draw from numpy's
# global RNG (see sobol_qmc_asian_basket docstring); set `np.random.seed(...)`
# upstream -- or pass `seed=<int>` explicitly -- to fix the scrambling pattern
# and get bit-identical results across runs.
np.random.seed(42)
start_time = time.time()
V_sobol = sobol_qmc_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring)
sobol_time = time.time() - start_time

print(f"\nSobol QMC")
print(f"Price: {V_sobol:.6f}")
print(f"Time: {sobol_time:.3f} seconds")
```

### Part (c): Latin Hypercube Sampling

```python
def lhs_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring,
                      seed=None):
    """Latin Hypercube Sampling for Asian basket option.

    Same seeding convention as `sobol_qmc_asian_basket`: an explicit `seed`
    yields reproducible draws; `seed=None` falls back to the global numpy
    RNG state (so an outer `np.random.seed(trial)` still propagates).
    """
    if seed is None:
        seed = int(np.random.randint(0, 2**31 - 1))
    # Generate LHS points
    lhs = qmc.LatinHypercube(d=n_stocks * n_monitoring, seed=seed)
    points = lhs.random(n=N)
    
    # Convert to standard normals
    Z = norm.ppf(points)
    
    # Reshape for path generation
    Z = Z.reshape(N, n_stocks, n_monitoring)
    
    # Generate stock paths (same as before)
    dt = T / n_monitoring
    S = np.zeros((N, n_stocks, n_monitoring + 1))
    S[:, :, 0] = S0
    
    # Precompute correlation Cholesky once
    if n_stocks > 1:
        corr_matrix = np.eye(n_stocks) * (1 - rho) + rho
        L = np.linalg.cholesky(corr_matrix)
    else:
        L = None

    for t in range(n_monitoring):
        Z_corr = np.zeros((N, n_stocks))
        for i in range(n_stocks):
            Z_corr[:, i] = Z[:, i, t]
        
        if L is not None:
            Z_corr = Z_corr @ L.T
        
        for i in range(n_stocks):
            S[:, i, t+1] = S[:, i, t] * np.exp(
                (r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z_corr[:, i]
            )
    
    # Compute payoffs
    S_avg = np.mean(S[:, :, 1:], axis=2)
    basket_values = np.mean(S_avg, axis=1)
    payoffs = np.maximum(basket_values - K, 0)
    
    return np.exp(-r*T) * np.mean(payoffs)

# Latin Hypercube Sampling
# Reproducibility: same convention as the Sobol call -- the LHS seed is taken
# from numpy's global RNG when not passed explicitly; set `np.random.seed(...)`
# upstream (or pass `seed=<int>`) to lock the design.
np.random.seed(42)
start_time = time.time()
V_lhs = lhs_asian_basket(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring)
lhs_time = time.time() - start_time

print(f"\nLatin Hypercube Sampling")
print(f"Price: {V_lhs:.6f}")
print(f"Time: {lhs_time:.3f} seconds")
```

### Part (d): Performance Comparison

```python
# Run multiple trials to estimate accuracy
def estimate_accuracy(method, n_trials=20):
    """Estimate accuracy by running multiple trials"""
    prices = []
    times = []
    
    for trial in range(n_trials):
        np.random.seed(trial)
        start_time = time.time()
        price = method(S0, K, r, sigma, rho, T, N, n_stocks, n_monitoring)
        end_time = time.time()
        
        prices.append(price)
        times.append(end_time - start_time)
    
    return {
        'mean': np.mean(prices),
        'std': np.std(prices, ddof=1),   # sample std across trials
        'mean_time': np.mean(times),
        'prices': prices
    }

# Estimate accuracy for all methods
print(f"\nAccuracy Estimation (20 trials each)")
print("=" * 50)

std_results = estimate_accuracy(standard_mc_asian_basket)
sobol_results = estimate_accuracy(sobol_qmc_asian_basket)
lhs_results = estimate_accuracy(lhs_asian_basket)

print(f"Standard MC:     {std_results['mean']:.6f} ± {std_results['std']:.6f} ({std_results['mean_time']:.3f}s)")
print(f"Sobol QMC:       {sobol_results['mean']:.6f} ± {sobol_results['std']:.6f} ({sobol_results['mean_time']:.3f}s)")
print(f"LHS:             {lhs_results['mean']:.6f} ± {lhs_results['std']:.6f} ({lhs_results['mean_time']:.3f}s)")

# Calculate variance reduction
var_reduction_sobol = (std_results['std']**2) / (sobol_results['std']**2)
var_reduction_lhs = (std_results['std']**2) / (lhs_results['std']**2)

print(f"\nVariance Reduction")
print(f"Sobol vs Standard: {var_reduction_sobol:.1f}x")
print(f"LHS vs Standard:   {var_reduction_lhs:.1f}x")

# Plot comparison
plt.figure(figsize=(12, 8))

# Plot 1: Price distributions
plt.subplot(2, 2, 1)
plt.hist(std_results['prices'], bins=20, alpha=0.7, label='Standard MC', density=True)
plt.hist(sobol_results['prices'], bins=20, alpha=0.7, label='Sobol QMC', density=True)
plt.hist(lhs_results['prices'], bins=20, alpha=0.7, label='LHS', density=True)
plt.xlabel('Option Price')
plt.ylabel('Density')
plt.title('Price Distribution Comparison')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 2: Standard errors
plt.subplot(2, 2, 2)
methods = ['Standard MC', 'Sobol QMC', 'LHS']
stds = [std_results['std'], sobol_results['std'], lhs_results['std']]
plt.bar(methods, stds, color=['blue', 'red', 'green'], alpha=0.7)
plt.ylabel('Standard Error')
plt.title('Standard Error Comparison')
plt.grid(True, alpha=0.3)

# Plot 3: Computation time
plt.subplot(2, 2, 3)
times = [std_results['mean_time'], sobol_results['mean_time'], lhs_results['mean_time']]
plt.bar(methods, times, color=['blue', 'red', 'green'], alpha=0.7)
plt.ylabel('Computation Time (seconds)')
plt.title('Computation Time Comparison')
plt.grid(True, alpha=0.3)

# Plot 4: Accuracy per unit time
plt.subplot(2, 2, 4)
accuracy_per_time = [1/std_results['std']/std_results['mean_time'], 
                     1/sobol_results['std']/sobol_results['mean_time'],
                     1/lhs_results['std']/lhs_results['mean_time']]
plt.bar(methods, accuracy_per_time, color=['blue', 'red', 'green'], alpha=0.7)
plt.ylabel('Accuracy per Unit Time')
plt.title('Efficiency Comparison')
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()
```

### Part (e): Dimension Effect Analysis

```python
# Test with weekly monitoring (260 dimensions = 5 stocks * 52 weeks)
n_monitoring_weekly = 52
print(f"\nDimension Effect Analysis")
print("=" * 40)
print(f"Monthly monitoring: 5 x {n_monitoring} = {5*n_monitoring} dimensions")
print(f"Weekly monitoring:  5 x {n_monitoring_weekly} = {5*n_monitoring_weekly} dimensions")

# Smaller per-trial size so the trial loop fits a typical session;
# for production studies you'd push N up to 100K and n_trials up.
N_small = 10000

def variance_of_method(method, n_monitoring_used, n_trials=10):
    """Run `method` n_trials times with independent seeds and return
    (mean_price, std_across_trials, mean_wallclock_time)."""
    prices, times_ = [], []
    for trial in range(n_trials):
        np.random.seed(1000 + trial)  # offset to avoid seed-overlap with earlier blocks
        t0 = time.perf_counter()
        p = method(S0, K, r, sigma, rho, T, N_small, n_stocks, n_monitoring_used)
        times_.append(time.perf_counter() - t0)
        prices.append(p)
    return np.mean(prices), np.std(prices, ddof=1), np.mean(times_)

# Monthly baseline at the smaller-N setting (apples-to-apples vs. weekly)
print("\nMonthly (12 dim per stock) at N =", N_small)
m_std_m, s_std_m, _ = variance_of_method(standard_mc_asian_basket, n_monitoring)
m_sob_m, s_sob_m, _ = variance_of_method(sobol_qmc_asian_basket,    n_monitoring)
m_lhs_m, s_lhs_m, _ = variance_of_method(lhs_asian_basket,          n_monitoring)
print(f"  Standard MC: {m_std_m:.4f} +/- {s_std_m:.4f}")
print(f"  Sobol QMC:   {m_sob_m:.4f} +/- {s_sob_m:.4f}")
print(f"  LHS:         {m_lhs_m:.4f} +/- {s_lhs_m:.4f}")
sobol_adv_monthly = (s_std_m / max(s_sob_m, 1e-12))**2
lhs_adv_monthly   = (s_std_m / max(s_lhs_m, 1e-12))**2

# Weekly: actually run all three and compute variances from independent trials
print(f"\nWeekly ({n_monitoring_weekly} dim per stock) at N =", N_small)
m_std_w, s_std_w, _ = variance_of_method(standard_mc_asian_basket, n_monitoring_weekly)
m_sob_w, s_sob_w, _ = variance_of_method(sobol_qmc_asian_basket,    n_monitoring_weekly)
m_lhs_w, s_lhs_w, _ = variance_of_method(lhs_asian_basket,          n_monitoring_weekly)
print(f"  Standard MC: {m_std_w:.4f} +/- {s_std_w:.4f}")
print(f"  Sobol QMC:   {m_sob_w:.4f} +/- {s_sob_w:.4f}")
print(f"  LHS:         {m_lhs_w:.4f} +/- {s_lhs_w:.4f}")
sobol_adv_weekly = (s_std_w / max(s_sob_w, 1e-12))**2
lhs_adv_weekly   = (s_std_w / max(s_lhs_w, 1e-12))**2

print(f"\nMonthly vs Weekly Monitoring  (variance-reduction factor vs. standard MC)")
print("=" * 60)
print(f"  Monthly (60 effective dim): Sobol = {sobol_adv_monthly:.2f}x, LHS = {lhs_adv_monthly:.2f}x")
print(f"  Weekly  (260 effective dim): Sobol = {sobol_adv_weekly:.2f}x,  LHS = {lhs_adv_weekly:.2f}x")

# Plot the *measured* dimension effect
dimensions       = [n_stocks * n_monitoring, n_stocks * n_monitoring_weekly]
sobol_advantages = [sobol_adv_monthly, sobol_adv_weekly]
lhs_advantages   = [lhs_adv_monthly,   lhs_adv_weekly]

plt.figure(figsize=(10, 6))
plt.plot(dimensions, sobol_advantages, 'ro-', linewidth=2, markersize=8, label='Sobol QMC (measured)')
plt.plot(dimensions, lhs_advantages,   'gs-', linewidth=2, markersize=8, label='LHS (measured)')
plt.axhline(1, color='black', linestyle='--', alpha=0.7, label='No advantage')
plt.xlabel('Effective Number of Dimensions (n_stocks * n_monitoring)')
plt.ylabel('Variance Reduction Factor')
plt.title('QMC / LHS Advantage vs Dimension')
plt.legend()
plt.grid(True, alpha=0.3)

print(f"\nKey Observations")
print("=" * 30)
print(f"1. At ~60 dim Sobol QMC gives {sobol_adv_monthly:.1f}x variance reduction")
print(f"2. At ~260 dim Sobol QMC gives {sobol_adv_weekly:.1f}x")
print(f"3. With n_trials = 10 the variance-of-variance is large; use more trials"
      f" or larger N for tighter estimates.")
print(f"4. As dimension grows the QMC advantage typically degrades; in very high"
      f" dimensions consider Brownian-bridge / PCA construction or MLMC.")
```

💡 **Key Insights - What We've Learned**:

This is one of the most practical exercises in the book - let me explain why QMC is a game-changer:

1. **QMC can provide meaningful variance reduction**: typical reported speed-ups for smooth payoffs in low-to-medium dimension fall in the 5-20× range, but the actual factor *your* run produces depends on $N$, basket size, integrand smoothness, and Sobol scrambling. The Part (d) sweep prints the measured value (`sobol_adv_monthly`, `lhs_adv_monthly`) from this run — read it off rather than trusting any specific number quoted in prose.
2. **Smoothness is everything**: Asian options average over many time points, which creates a *smooth* payoff as a function of the random inputs. QMC loves smooth functions. For discontinuous payoffs (digitals, barriers), QMC advantage vanishes or even reverses.
3. **Latin Hypercube is the middle ground**: LHS often gives a modest improvement (commonly ~2-5× in smooth problems) with simpler implementation than Sobol. Again, treat that range as a *typical* reference, not a guarantee — `lhs_adv_monthly` from the run above is the honest number for this problem.
4. **The curse of dimensionality is real**: Notice how QMC advantage decreases from 60D (monthly: 5 stocks × 12 months) to 260D (weekly: 5 stocks × 52 weeks)? This is the curse. In 1000+ dimensions, QMC might not help at all. But for typical option pricing (d < 100), QMC is your friend.
5. **Always use scrambled/randomized QMC**: Pure deterministic Sobol gives you no error bars! Scrambling adds just enough randomness to estimate standard errors while preserving the low-discrepancy property.

⚠️ **Common Mistakes** (Don't be that quant!):

- **"QMC is always better than MC"** → False! For rough functions (barrier options with daily monitoring, credit default swaps with jump-to-default), QMC can actually be *worse* than standard MC. The payoff function needs to be smooth.
- **"I'll use Sobol for my 1000-dimensional CVA calculation"** → Ouch. In very high dimensions (d > 200), Sobol's advantage disappears. You're better off with Multilevel Monte Carlo or other dimension reduction techniques.
- **"I don't need to randomize - QMC is deterministic"** → Then how do you estimate confidence intervals? How do you know if your answer is reliable? Always use scrambled Sobol or randomized QMC in practice.
- **"More dimensions means more improvement"** → Backwards! QMC advantage *decreases* with dimension. The standard star-discrepancy bound for an N-point low-discrepancy sequence is $O((\log N)^d / N)$ — for fixed N the $(\log N)^d$ factor blows up exponentially in d.
- **"I'll apply QMC to the correlated normals directly"** → Be careful with correlation! For QMC, you want to apply it to *independent* uniforms, then transform to correlated normals using Cholesky. Doing it wrong destroys the low-discrepancy property.

🎯 **Where You'll See This in Practice**:

- **Structured products**: QMC is often attractive for smooth-payoff products (many autocallables, callable range accruals, etc.).
- **Credit Risk (CVA/DVA)**: When computing counterparty credit exposure, you simulate thousands of scenarios. QMC cuts this to hundreds, making real-time CVA calculations feasible.
- **Portfolio risk management**: Use QMC for the smooth part (Asians, Europeans), and standard MC (or specialized techniques) for rough/discontinuous payoffs (barriers, digitals).
- **Quantitative Research**: When you're testing a new model and need to run thousands of parameter combinations, QMC can speed up each run by 10x.

📚 **Deeper Dive - The Theory Is Beautiful**:

QMC works because of the *Koksma-Hlawka inequality*:

$$\left| \frac{1}{N}\sum_{i=1}^N f(x_i) - \int_0^1 f(x) dx \right| \leq D^*(x_1,\ldots,x_N) \cdot V(f)$$

where $D^*$ is the **star discrepancy** (how evenly the points are distributed) and $V(f)$ is the **variation** (how rough the function is).

Key insights:
- **Standard MC**: Discrepancy is $O(N^{-1/2})$ (probabilistic) → convergence rate $O(N^{-1/2})$
- **QMC (Sobol)**: Discrepancy is $O((\log N)^d / N)$ → convergence rate nearly $O(N^{-1})$ for small d
- **But**: The $(\log N)^d$ term grows exponentially with dimension!

For smooth functions ($V(f)$ bounded), QMC beats MC. For rough functions ($V(f)$ infinite), all bets are off.

**What makes Asian options perfect for QMC?**
1. **Central Limit Theorem effect**: Averaging smooths the payoff
2. **Dimension reduction**: 12 months → effective dimension ~3 (due to averaging)
3. **No discontinuities**: Unlike barriers, the payoff is continuous everywhere

Want to go deeper? Study:
- **Discrepancy theory**: How to measure uniformity of point sets
- **Effective dimension**: Why some high-d problems behave like low-d
- **Randomized QMC**: Theory of scrambled Sobol and randomized lattices
- **Multilevel QMC**: Combining MLMC with QMC for ultimate efficiency
<a id="exercise-17.8"></a>

🔗 **Cross-References**: 
- **Foundation**: [AMC_004] (QMC overview), [AMC_006] (Sobol sequences) from section 17.2.3
- **Comparison**: [AMC_002] (Latin Hypercube Sampling), [AMC_001] (Standard Monte Carlo)  
- **Advanced**: [AMC_011] (Multilevel Monte Carlo) - can be combined with QMC!
- **Theory**: Koksma-Hlawka theorem and discrepancy theory (see Niederreiter, Glasserman Ch 5)
- **When to use**: Smooth payoffs (Asian, European) in low-medium dimensions (d < 100)

---

## Exercise 17.8: Discretization Bias vs. Sampling Error

**The Problem**: When pricing path-dependent options with Monte Carlo, we face a fundamental trade-off: use more time steps (reducing discretization bias) or use more samples (reducing sampling error)? Given finite computational budget, what's the optimal balance?

**The Intuition**: Let me give you an analogy from photography. Imagine you're trying to take a clear photo of a race car speeding past. You have two sources of "blur" in your image:

1. **Discretization bias (shutter speed)**: If your camera's shutter is slow (coarse time steps), the car blurs into a streak. This is *systematic error* - your photo will always be blurry, even if you take 1000 photos.
2. **Sampling error (number of photos)**: If you only take one photo (few samples), you might randomly catch the car at a bad angle. This is *random error* - taking more photos and averaging helps, but each photo costs time.

Here's the key question: Should you take 10 photos with a fast shutter, or 1000 photos with a slow shutter? 

**The answer isn't obvious!** With infinite budget, you'd use both. But in reality, you need to balance:
- More time steps → more accurate per sample, but each sample is slower
- More samples → more precise, but might be approximating the wrong thing (if bias is large)

The optimal strategy? Make the bias approximately equal to the standard error. Why? Because reducing one while the other dominates is wasteful!

💡 **Key Intuition**: Total error has two components: $\text{MSE} = \text{Bias}^2 + \text{Variance}$. For Euler discretization, bias scales as $O(\Delta t)$ while standard error scales as $O(1/\sqrt{N})$. The optimal balance is achieved when they're equal, giving you the famous rule: $N \propto 1/(\Delta t)^2$.

**Why This Matters**: This is one of the most practical questions in computational finance! Every production Monte Carlo system faces this trade-off:

- **Trading desks**: Need to price thousands of options per second. Can't afford wasteful computation.
- **Risk systems**: Overnight risk runs have a time budget. Optimizing the bias-variance balance means fitting more portfolio scenarios.
- **Model validation**: Regulators require you to demonstrate convergence. Understanding bias vs. variance is essential.

The wrong choice costs real money:
- **Too few time steps**: Biased prices → mispriced trades → lost money
- **Too many time steps, too few samples**: High variance → unreliable prices → can't trade confidently
- **Not understanding the trade-off**: Wasting 50% of your compute budget!

**Financial Context**: Consider an Asian call on AAPL whose payoff is the *continuously-monitored* average of $S_t$ over $[0, T]$. In code we approximate that continuous average by the discrete mean over our $N_T+1$ simulation grid points:

$$\text{Payoff} \approx \max\left(\frac{1}{N_T}\sum_{i=1}^{N_T} S_{t_i} - K, 0\right)$$

**The challenge**: To simulate each path, you need to step the SDE

$$dS_t = rS_t dt + \sigma S_t dW_t$$

forward on a grid. The simulator below uses the **exact-distribution log-Euler scheme**

$$S_{t+\Delta t} = S_t \exp\left((r - \tfrac{1}{2}\sigma^2)\Delta t + \sigma\sqrt{\Delta t} Z\right),$$

which is the *exact* GBM transition kernel at discrete grid points. So the SDE-discretization bias from path simulation is **zero** here — the grid values $S_{t_k}$ have the correct joint distribution for every $\Delta t$.

Where does the O($\Delta t$) bias we measure come from, then? It is mechanism (ii) alone: the *discrete arithmetic mean* on the grid,

$$\bar S^{(N_T)} = \frac{1}{N_T}\sum_{k=1}^{N_T} S(t_k),$$

is a biased estimator of the *continuous* arithmetic time average $\bar S = \frac{1}{T}\int_0^T S(t) dt$ that the contract pays on. The two agree only in the limit $\Delta t \to 0$. The discrete mean tends to underestimate the continuous one by an $O(\Delta t)$ amount (a Jensen-like effect from path convexity), and this is the bias we observe in Part (b). **This is *not* the "discrete-monitoring vs continuous-monitoring" bias** of an option contract with a fixed monthly observation schedule — that is a different (and product-specific) effect. If you actually want to price a contractually-monthly Asian with fewer time steps than monitoring dates, change the average to use only the 12 fixed observation dates regardless of $N_T$.

Question: Use 12 time steps with 1M samples? Or 252 steps with 50K samples? Same total compute budget, but which gives better accuracy?

This exercise teaches you the quantitative framework to answer such questions rigorously!

**Solution**:

### Part (a): Error vs. Time Step Analysis

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

def asian_call_mc(S0, K, r, sigma, T, N, N_T):
    """Monte Carlo for Asian call with N_T time steps"""
    dt = T / N_T
    S = np.zeros((N, N_T + 1))
    S[:, 0] = S0
    
    # Generate paths
    for t in range(N_T):
        Z = np.random.normal(0, 1, N)
        S[:, t+1] = S[:, t] * np.exp((r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z)
    
    # Compute Asian average
    S_avg = np.mean(S[:, 1:], axis=1)  # Average over time steps
    
    # Compute payoffs
    payoffs = np.maximum(S_avg - K, 0)
    
    return np.exp(-r*T) * np.mean(payoffs)

def geometric_asian_call(S0, K, r, sigma, T):
    """Closed-form Kemna-Vorst price for the *geometric*-average Asian call.

    Continuous-monitoring formula; see Kemna and Vorst (1990). For an
    arithmetic-average Asian this serves as a (slightly low) approximation
    and is well known to be a lower bound when used as a control variate.
    """
    r_hat     = 0.5 * (r - sigma**2 / 6.0)
    sigma_hat = sigma / np.sqrt(3.0)
    d1 = (np.log(S0 / K) + (r_hat + 0.5 * sigma_hat**2) * T) / (sigma_hat * np.sqrt(T))
    d2 = d1 - sigma_hat * np.sqrt(T)
    # Forward of the geometric average is S0 * exp(r_hat * T); discount at r.
    return (S0 * np.exp((r_hat - r) * T) * norm.cdf(d1)
            - K * np.exp(-r * T) * norm.cdf(d2))

# Backwards-compatible alias used elsewhere in the script
asian_call_analytical = geometric_asian_call

# Test parameters - Match exercise statement (1-year ATM Asian, sigma=0.3)
S0, K, r, sigma, T = 100, 100, 0.05, 0.3, 1.0
N = 50000
N_T_values = [4, 8, 16, 32, 64, 128]

print("🎯 Real-World Example: 1-Year ATM Asian Call")
print("=" * 50)
print(f"Spot:  ${S0}")
print(f"Strike: ${K}")
print(f"Time to Maturity: {T:.1f} years")
print(f"Volatility: {sigma:.1%}")
print(f"Risk-free Rate: {r:.1%}")
print(f"Moneyness: S0/K = {S0/K:.3f}")
print(f"Monte Carlo Samples: {N:,}")

# Reference price for the *arithmetic* Asian we are actually pricing.
# IMPORTANT: the Kemna-Vorst closed form prices the *geometric* Asian, not the
# arithmetic Asian; AM > GM, so using it as the benchmark would bake an
# arithmetic-vs-geometric offset (~0.5 to 1.5 dollars at these params) into
# every "bias" reading, completely swamping the O(Delta t) discretization
# bias we are trying to measure. Instead we build a *high-N_T arithmetic*
# anchor by Monte-Carlo simulation on a very fine grid, averaged across
# many independent trials so the residual sampling noise is small relative
# to the bias we care about.
N_T_ref      = 1024     # very fine grid -> discretization bias is negligible
N_ref        = 200_000  # large path count per anchor trial
n_anchor_trials = 8     # average across independent seeds -> low SE
ref_prices = []
for trial in range(n_anchor_trials):
    np.random.seed(500_000 + trial)
    ref_prices.append(asian_call_mc(S0, K, r, sigma, T, N_ref, N_T_ref))
V_analytical = float(np.mean(ref_prices))      # name kept for downstream code
V_geom_kv    = asian_call_analytical(S0, K, r, sigma, T)  # printed for context
ref_se = float(np.std(ref_prices, ddof=1) / np.sqrt(n_anchor_trials))
print(f"\nArithmetic-Asian MC anchor (N_T = {N_T_ref}, N = {N_ref:,},"
      f" {n_anchor_trials} trials): ${V_analytical:.4f}  +/- {ref_se:.4f}")
print(f"Geometric-Asian closed form (Kemna-Vorst, for context): ${V_geom_kv:.4f}")
print("(The anchor below treats V_analytical as the truth; we expect the bias")
print(" of an N_T-step arithmetic-Asian estimator to be ~O(N_T_ref / N_T) of")
print(" the bias of the N_T_ref-step estimator -- i.e. the *additional* bias")
print(" relative to the very fine grid, not the AM-GM offset.)")

# Test different time steps
results = []
for N_T in N_T_values:
    print(f"\nTesting N_T = {N_T} (dt = {T/N_T:.4f})")
    
    # Run multiple trials to estimate bias and variance
    n_trials = 20
    prices = []
    
    for trial in range(n_trials):
        np.random.seed(trial)
        price = asian_call_mc(S0, K, r, sigma, T, N, N_T)
        prices.append(price)
    
    mean_price = np.mean(prices)
    std_price = np.std(prices, ddof=1)   # sample std across trials
    bias = abs(mean_price - V_analytical)
    variance = std_price**2
    mse = bias**2 + variance
    
    results.append({
        'N_T': N_T,
        'dt': T/N_T,
        'mean_price': mean_price,
        'std_price': std_price,
        'bias': bias,
        'variance': variance,
        'mse': mse
    })
    
    print(f"  Mean price: {mean_price:.6f}")
    print(f"  Std error: {std_price:.6f}")
    print(f"  Bias: {bias:.6f}")
    print(f"  MSE: {mse:.6f}")

# Display results table
print(f"\nResults Summary")
print("=" * 80)
print(f"{'N_T':<4} {'dt':<8} {'Mean':<10} {'Std':<10} {'Bias':<10} {'MSE':<10}")
print("-" * 80)
# Use `row` here so we don't shadow the global `r` (risk-free rate) that
# subsequent cells -- e.g. estimate_bias_and_variance(S0, K, r, sigma, ...)
# -- pass positionally.
for row in results:
    print(f"{row['N_T']:<4} {row['dt']:<8.4f} {row['mean_price']:<10.6f} "
          f"{row['std_price']:<10.6f} {row['bias']:<10.6f} {row['mse']:<10.6f}")
```

### Part (b): Bias and Variance Estimation

```python
# Estimate bias and variance separately, using independent Monte Carlo batches.
# (Honest CRN-across-Delta-t would require sampling on the finest grid and
# subsampling for coarser grids via a Brownian bridge -- that is the standard
# trick if you want to isolate bias *across* Delta_t. Inside one Delta_t the
# bias is deterministic, so independent batches already give us a clean
# estimate of bias = (E[estimator] - V_ref) and variance = Var[estimator].)
def estimate_bias_and_variance(S0, K, r, sigma, T, N, N_T, n_trials=50):
    """Estimate bias-vs-benchmark and across-trial variance for a fixed N_T.

    We regenerate Z per trial (n_trials * N * N_T floats stored at once is
    prohibitive: e.g. 50 x 50_000 x 128 ~ 25.6 GB). Each trial uses an
    independent seed.
    """
    dt = T / N_T
    prices = np.empty(n_trials)
    for trial in range(n_trials):
        rng = np.random.default_rng(seed=10_000 + trial)
        # Stream timesteps in place to avoid materialising an (N x N_T) Z up front.
        S = np.full(N, float(S0))
        S_sum = np.zeros(N)
        for _ in range(N_T):
            Z = rng.standard_normal(N)
            S = S * np.exp((r - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z)
            S_sum += S
        S_avg = S_sum / N_T
        payoffs = np.maximum(S_avg - K, 0.0)
        prices[trial] = np.exp(-r * T) * float(np.mean(payoffs))

    bias = abs(np.mean(prices) - V_analytical)
    variance = np.var(prices, ddof=1)
    return bias, variance

print(f"\nBias and Variance Estimation")
print("=" * 50)

bias_variance_results = []
for N_T in N_T_values:
    bias, variance = estimate_bias_and_variance(S0, K, r, sigma, T, N, N_T)
    bias_variance_results.append({
        'N_T': N_T,
        'dt': T/N_T,
        'bias': bias,
        'variance': variance,
        'std_error': np.sqrt(variance)
    })
    
    print(f"N_T = {N_T:3d}: Bias = {bias:.6f}, Variance = {variance:.6f}, Std = {np.sqrt(variance):.6f}")

# Plot bias vs time step
plt.figure(figsize=(12, 8))

plt.subplot(2, 2, 1)
N_T_vals = [r['N_T'] for r in bias_variance_results]
biases = [r['bias'] for r in bias_variance_results]
plt.loglog(N_T_vals, biases, 'bo-', linewidth=2, markersize=6, label='Observed')
plt.loglog(N_T_vals, [biases[0] * (N_T_vals[0]/n)**1 for n in N_T_vals], 
           'r--', linewidth=2, label='O(Δt)')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Bias')
plt.title('Discretization Bias vs Time Steps')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(2, 2, 2)
variances = [r['variance'] for r in bias_variance_results]
plt.loglog(N_T_vals, variances, 'go-', linewidth=2, markersize=6, label='Observed')
plt.loglog(N_T_vals, [variances[0] * (N_T_vals[0]/n)**0 for n in N_T_vals], 
           'r--', linewidth=2, label='O(1)')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Variance')
plt.title('Sampling Variance vs Time Steps')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(2, 2, 3)
mse_values = [b**2 + v for b, v in zip(biases, variances)]
bias_sq_values = [b**2 for b in biases]
plt.loglog(N_T_vals, mse_values, 'mo-', linewidth=2, markersize=6, label='MSE = Bias^2 + Variance')
# The bias^2 component scales as O(Delta t^2). The variance term does NOT
# vanish as N_T grows at fixed N -- it floors the MSE -- so a global O(Delta t^2)
# fit on MSE is misleading. We plot the bias^2 component separately.
plt.loglog(N_T_vals, bias_sq_values, 'b^--', linewidth=2, markersize=6, label='Bias^2 component')
plt.loglog(N_T_vals, [bias_sq_values[0] * (N_T_vals[0]/n)**2 for n in N_T_vals],
           'r:', linewidth=2, label='O(Δt^2) reference (bias^2)')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Error squared')
plt.title('MSE Decomposition vs Time Steps')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(2, 2, 4)
plt.loglog(biases, [np.sqrt(v) for v in variances], 'co-', linewidth=2, markersize=6)
plt.xlabel('Bias')
plt.ylabel('Standard Error')
plt.title('Bias vs Standard Error Trade-off')
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()
```

### Part (c): Optimal Time Step

```python
# Find optimal time step
def find_optimal_timestep(bias_variance_results):
    """Find optimal time step that balances bias and variance"""
    optimal_idx = 0
    min_mse = float('inf')
    
    for i, result in enumerate(bias_variance_results):
        mse = result['bias']**2 + result['variance']
        if mse < min_mse:
            min_mse = mse
            optimal_idx = i
    
    return bias_variance_results[optimal_idx]

optimal_result = find_optimal_timestep(bias_variance_results)

print(f"\nOptimal Time Step Analysis")
print("=" * 40)
print(f"Optimal N_T: {optimal_result['N_T']}")
print(f"Optimal dt: {optimal_result['dt']:.4f}")
print(f"Bias: {optimal_result['bias']:.6f}")
print(f"Standard error: {optimal_result['std_error']:.6f}")
print(f"MSE: {optimal_result['bias']**2 + optimal_result['variance']:.6f}")

# Check if bias ≈ standard error
bias_std_ratio = optimal_result['bias'] / optimal_result['std_error']
print(f"Bias/Std ratio: {bias_std_ratio:.2f} (should be ≈ 1 for optimal)")

# Plot optimal point
plt.figure(figsize=(10, 6))
N_T_vals = [r['N_T'] for r in bias_variance_results]
biases = [r['bias'] for r in bias_variance_results]
stds = [r['std_error'] for r in bias_variance_results]

plt.loglog(N_T_vals, biases, 'bo-', linewidth=2, markersize=6, label='Bias')
plt.loglog(N_T_vals, stds, 'ro-', linewidth=2, markersize=6, label='Standard Error')
plt.axvline(optimal_result['N_T'], color='green', linestyle='--', alpha=0.7, 
           label=f'Optimal N_T = {optimal_result["N_T"]}')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Error')
plt.title('Optimal Time Step: Bias vs Standard Error')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()
```

### Part (d): Rule Verification

```python
# Verify the rule N ∝ 1/(Δt)² by *running* MC at the prescribed N for each Δt
# and checking that MSE flattens (i.e. bias^2 and variance stay roughly equal).
def verify_optimal_rule(bias_variance_results, base_dt, base_N, n_trials=10):
    """Re-run asian_call_mc with N scaled as N ~ (base_dt/dt)^2 * base_N and
    report bias, variance, and MSE so we can check whether MSE is flat.
    """
    print(f"\nRule Verification: N proportional to 1/(Delta t)^2")
    print("=" * 60)
    print(f"  Base anchor: dt = {base_dt:.4f}, N = {base_N:,}")
    rows = []
    for result in bias_variance_results:
        dt = result['dt']
        N_T = result['N_T']
        N_scaled = max(int(round(base_N * (base_dt / dt)**2)), 1000)

        prices = []
        for trial in range(n_trials):
            np.random.seed(20_000 + trial)
            prices.append(asian_call_mc(S0, K, r, sigma, T, N_scaled, N_T))
        prices = np.asarray(prices)
        bias_b = abs(prices.mean() - V_analytical)
        var_b = float(np.var(prices, ddof=1))
        mse_b = bias_b**2 + var_b
        rows.append({'N_T': N_T, 'dt': dt, 'N_scaled': N_scaled,
                     'bias': bias_b, 'variance': var_b, 'mse': mse_b})
        print(f"  N_T = {N_T:3d}: dt = {dt:.4f}, N_scaled = {N_scaled:>9,d}, "
              f"bias = {bias_b:.5f}, var = {var_b:.5f}, MSE = {mse_b:.5f}")
    return rows

# Anchor at the coarsest grid in the table -- adjust if you want a different
# starting operating point.
base_idx = 0
base_dt = bias_variance_results[base_idx]['dt']
base_N  = N
optimal_N_values = verify_optimal_rule(bias_variance_results, base_dt, base_N, n_trials=10)

# Plot N_scaled and the resulting MSE so the reader sees whether the rule actually flattens MSE
plt.figure(figsize=(12, 5))
N_T_vals  = [r['N_T'] for r in optimal_N_values]
Ns        = [r['N_scaled'] for r in optimal_N_values]
mse_vals  = [r['mse'] for r in optimal_N_values]

plt.subplot(1, 2, 1)
plt.loglog(N_T_vals, Ns, 'bo-', linewidth=2, markersize=6, label='N (scaled)')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Monte Carlo Sample Count N')
plt.title('Sample Count: N proportional to 1/(Delta t)^2')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(1, 2, 2)
plt.loglog(N_T_vals, mse_vals, 'mo-', linewidth=2, markersize=6, label='MSE under scaled N')
plt.xlabel('Number of Time Steps (N_T)')
plt.ylabel('Mean Squared Error')
plt.title('MSE under the rule: should flatten if rule holds')
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

print(f"\nVerification verdict")
print("=" * 30)
mse_arr = np.asarray(mse_vals)
spread = mse_arr.max() / max(mse_arr.min(), 1e-30)
print(f"  Max/min MSE ratio under the rule: {spread:.2f}")
print(f"  Rule looks supported if this ratio is small (< ~3); otherwise the")
print(f"  bias-variance trade-off is dominated by one term and the anchor or")
print(f"  the proportionality constant should be re-tuned.")

print(f"\nKey Insights")
print("=" * 30)
print(f"1. Bias decreases as O(Δt) with finer time steps")
print(f"2. Variance is independent of time step (for fixed N)")
print(f"3. Optimal balance: bias ≈ standard error")
print(f"4. Rule N ∝ 1/(Δt)² aims to equalise bias^2 and variance")
print(f"5. For very fine time steps, you must increase N accordingly")
```

💡 **Key Insights - What We've Learned**:

This is perhaps the most important practical lesson in Monte Carlo methods. Let me break down what you discovered:

1. **Total error is MSE = Bias² + Variance**: You can't ignore either component! Many practitioners obsess over sampling error (running more paths) while ignoring discretization bias. Big mistake.
2. **Bias scales as O(Δt)**: With Euler discretization, bias decreases linearly with time step size. So 10x finer time steps → 10x less bias. But this comes at a cost - 10x more computation per path!
3. **Standard error scales as O(1/√N)**: Independent of time step size! So if you halve Δt (doubling the time steps), sampling error stays the same unless you also change N.
4. **The golden rule: Balance them!**: The optimal configuration has Bias ≈ Standard Error. Why? Because:
   - If Bias ≫ SE: You're wasting samples on a biased estimate (like precisely measuring with a broken ruler)
   - If SE ≫ Bias: You're wasting time steps on high-variance estimates (like using an atomic microscope in an earthquake)
5. **The magical formula: N ∝ 1/(Δt)²**: This comes from setting $C_1\Delta t \approx C_2/\sqrt{N}$ and solving for N. So if you cut Δt in half, you need 4× more samples. If you cut Δt by 10, you need 100× more samples!
6. **For fixed computational budget**: You want $N \cdot N_T = \text{constant}$. This means there's an optimal point on the curve - not too coarse (bias dominates), not too fine (variance dominates).

⚠️ **Common Mistakes** (These are expensive!):

- **"I'll use 1000 time steps to be safe"** → Unless you also scale up N appropriately, you're just adding computation with no accuracy gain. Worse, you might increase variance if N is too small!
- **"Bias is systematic, so I'll focus on reducing variance"** → This is backwards thinking. MSE = Bias² + Variance weights the two terms additively, so a biased estimator with low variance can easily have worse MSE than an unbiased estimator with moderate variance. Always check both.
- **"I'll use daily time steps because that's what traders use"** → Traders use daily because of data/hedging constraints, not because it's optimal for Monte Carlo! For pricing, you should choose Δt based on the bias-variance trade-off.
- **"For barriers, I can just use the same rule"** → Danger! Barriers have O(√Δt) bias (worse than O(Δt) for smooth payoffs). You need even finer time steps, or better yet, use Brownian bridge sampling.
- **"Milstein gives O((Δt)²) bias, so I can use 10x coarser steps"** → No. Milstein is *strong* order 1 (vs. 0.5 for Euler) and *weak* order 1 (same weak order as Euler in 1-D). Genuine weak-order-2 schemes (Talay–Tubaro extrapolation, Ninomiya–Victoir) require more elaborate construction. Milstein is most useful when you need pathwise (strong) accuracy, e.g. for Greeks.

🎯 **Where You'll See This in Practice**:

- **Quantitative Development**: When you build a pricing library, you implement convergence tests exactly like this exercise. Your documentation will specify "use N=100K with N_T=252 for 1-year options" based on this analysis.
- **Model Validation**: Internal/external reviewers often require you to demonstrate Monte Carlo convergence. You'll show plots of MSE vs. N_T exactly like we did here.
- **Performance Optimization**: In large pricing engines, quants spend time optimizing the N vs. N_T trade-off to minimize computation time for a given accuracy target.
- **Real-Time Risk**: At a prop trading firm, you're computing Greeks on 10,000 options during market hours. Every millisecond matters. The bias-variance trade-off determines whether you can keep up with the market.

📚 **Deeper Dive - The Theory Gets Sophisticated**:

The O(Δt) bias we measured here is *not* the SDE-discretization (weak-Euler) bias — recall the simulator is the exact-distribution log-Euler scheme, which has zero SDE bias at grid points. The O(Δt) we see is the **discrete-vs-continuous averaging** bias of an arithmetic Asian on an $N_T$-point grid: the time average $\bar S^{(N_T)} = \frac{1}{N_T}\sum_k S(t_k)$ converges to the continuous time average $\bar S = \frac{1}{T}\int_0^T S(t) dt$ at rate $O(\Delta t)$, and the option price inherits that rate. The clean reference for arithmetic-Asian discrete-monitoring bias is Glasserman, *Monte Carlo Methods in Financial Engineering* (2004), Chapter 6.

For a **true** Euler-Maruyama simulator (additive Z, no log transform), the weak-convergence machinery of Kloeden & Platen gives an analogous $|\mathbb E[f(S_T)] - \mathbb E[f(\bar S_T)]| \le C \Delta t$ for smooth $f$; for barrier-style discontinuous payoffs the rate degrades to $O(\sqrt{\Delta t})$, repaired by Brownian-bridge sampling or exact-simulation schemes. Those bounds are **not** what drives the bias plotted here, but they are what you would see if you swapped the log-Euler step for the additive Euler step `S_{k+1} = S_k * (1 + r*dt + sigma*sqrt(dt)*Z)`.

**Why N ∝ 1/(Δt)² is optimal**:
- Computational cost: $\text{Cost} = N \cdot N_T = N / \Delta t$
- Total error: $\text{Error} \approx \Delta t + 1/\sqrt{N}$
- Constraint: Fix cost $C = N / \Delta t$ → $N = C \Delta t$
- Minimize: $\text{Error}(\Delta t) = \Delta t + 1/\sqrt{C \Delta t}$
- Taking derivative and setting to zero: $1 - \frac{1}{2\sqrt{C}}\Delta t^{-3/2} = 0$
- Optimal: $\Delta t \propto C^{-1/3}$ and $N \propto C^{2/3}$
- Sanity check: $N \cdot \Delta t^2 \propto C^{2/3} \cdot C^{-2/3} = 1$, i.e. $N \cdot \Delta t^2$ is constant along the optimal frontier
- Relationship: $N \propto 1/(\Delta t)^2$, and total cost scales as $1/(\Delta t)^3$

Want to go further? Study:
- **Milstein scheme**: weak order 1 (same as Euler), strong order 1 (vs. 0.5 for Euler). For multi-dimensional SDEs the Milstein update needs Lévy-area terms; the order does not improve to 2.
- **Multilevel Monte Carlo**: Breaks the $\text{Cost} = O(\epsilon^{-3})$ barrier! Achieves $\text{Cost} = O(\epsilon^{-2})$ for sufficiently smooth functionals.
- **Strong vs. weak convergence**: Different error measures for paths vs. distributions
- **Adaptive time stepping**: Use finer steps near barriers, coarser elsewhere

🔗 **Cross-References**: 
- **SDE theory**: [SDE_008] (Euler-Maruyama scheme, Chapter 10)
- **Convergence theory**: [SDE_009] (Weak convergence) from section 10.3
- **Advanced methods**: [AMC_011] (Multilevel Monte Carlo, section 17.2.6) - the next evolution
- **Barrier options**: [AMC_009] (Brownian bridge) from section 17.2.4 - fixing discretization bias for barriers
- **Bias analysis**: Glasserman (2004) Chapter 6 has the complete technical treatment

---

## Summary of Part B Solutions

**What a Journey!** You've just learned four of the most powerful techniques in computational finance. Let me put this in perspective.

### What You've Mastered

**Exercise 17.5 - PSOR for American Options**: You implemented a classic workhorse for American-style PDE pricing. Many production systems use PSOR (or closely related LCP solvers). You now understand:
- Why inequality constraints require iterative methods
- How the relaxation parameter ω controls convergence  
- Why the exercise boundary moves dynamically
- That PSOR is elegant mathematics *and* practical engineering

**Exercise 17.6 - Importance Sampling**: You learned to focus computation where it matters. This isn't just clever - it's transformative. You took a problem that was "practically impossible" (99.9% wasted samples) and made it routine (20%+ hit rate). The Girsanov measure change you applied? That's the same machinery that underlies risk-neutral pricing!

**Exercise 17.7 - Quasi-Monte Carlo**: You discovered that randomness is overrated! By using deterministic low-discrepancy sequences, you achieved variance reduction for smooth payoffs (the factor varies; it depends on smoothness and dimension — see the per-trial Sobol vs LHS measurements in Ex 17.7 Part (d/e)). This is counterintuitive - how can *less* randomness give better statistical estimates? - but it works beautifully in practice.

**Exercise 17.8 - Bias vs Variance**: You learned the most important practical lesson in Monte Carlo: balance your errors! The $N \propto 1/(\Delta t)^2$ rule is burned into every quant's brain. This exercise taught you *why* it works and *when* to use it.

### The Big Picture

These four techniques represent different dimensions of computational finance mastery:

1. **PSOR**: Handling constraints (American options, credit derivatives with default)
2. **Importance Sampling**: Focusing on rare but important events (tail risk, stress scenarios)  
3. **QMC**: Exploiting smoothness (structured products, vanilla options)
4. **Bias-Variance**: Optimizing computational resources (every production system)

Together, they form a complete toolkit. Real quants mix and match:
- Price an American Asian option? PSOR for early exercise + QMC for the paths
- Stress test a credit portfolio? Importance sampling for the tail + N ∝ 1/(Δt)² for efficiency
- Price a barrier note? Brownian bridge (Part C) + QMC for variance reduction

### Where These Skills Take You

**Sell-side banks**:
- **Derivatives Trading**: Real-time pricing engines use every technique you learned
- **Structured Products**: Custom payoffs require custom computational solutions  
- **Risk Management**: Firm-wide risk aggregation needs efficient, accurate methods

**Systematic / hedge funds**:
- **Algorithmic Trading**: Microsecond decisions need pre-computed accurate prices
- **Portfolio Optimization**: Simulating thousands of scenarios efficiently
- **Alpha Generation**: Finding mispricings requires better models and faster computation

**Data + pricing platforms**:
- **Pricing Services**: Building libraries used by thousands of institutions
- **Performance Engineering**: Every millisecond matters at scale
- **Model Validation**: Ensuring methods converge correctly

**Asset management**:
- **Risk Analytics**: Computing VaR, CVaR, stress scenarios for trillion-dollar portfolios
- **Derivatives Overlay**: Hedging strategies using options and structured products
- **Reporting / governance**: Large portfolios often require robust simulation and explainable diagnostics

### What's Next: Part C Preview

In Part C, you'll learn even more advanced techniques:
- **Brownian Bridge**: Pricing barriers accurately without discretization bias
- **ADI Methods**: Solving 2D PDEs (stochastic volatility, multi-asset) efficiently
- **Multilevel Monte Carlo**: Breaking the $O(\epsilon^{-3})$ complexity barrier
- **Greeks via Pathwise/Likelihood Ratio**: Computing sensitivities from the same simulation

These build on what you've learned. MLMC, for instance, takes the bias-variance trade-off to the next level. ADI extends PSOR to multiple dimensions.

### Your Core Toolkit (Checklist)

After Part B, you should be able to:
- ✅ Implement PSOR for American options with proper convergence checks
- ✅ Apply importance sampling to price rare event options  
- ✅ Use Sobol QMC for variance reduction in smooth problems
- ✅ Balance discretization bias and sampling error optimally
- ✅ Recognize when each method applies (and when it doesn't!)
- ✅ Debug convergence issues in production Monte Carlo systems
- ✅ Optimize computational budgets for accuracy vs. speed trade-offs

### Final Thoughts

These aren't just academic exercises - they're battle-tested techniques from the trenches of quantitative finance. Every bug you'd encounter, we've shown you. Every pitfall, we've warned you about. Every optimization, we've explained the theory behind it.

You're now equipped to:
- Build production-quality pricing systems
- Pass technical interviews at top quant firms  
- Read and understand academic papers on computational finance
- Optimize existing systems for 10-100x speedups
- Explain to management *why* certain approaches work

**The journey continues in Part C** - where we tackle barriers, multi-dimensional PDEs, and multilevel methods. But pause to appreciate what you've accomplished. You've gone from "what's Monte Carlo?" to "I can implement production-grade variance reduction techniques."

That's real skill. That's valuable knowledge. That's what separates good quants from great ones.

🚀 **Ready for Part C? Let's keep the momentum going!**

---

**Navigation**:
- **[← Part A: Fundamentals](ch17_solutions_a.md)** - Finite difference schemes, basic Monte Carlo
- **[Part C: Advanced Methods →](ch17_solutions_c.md)** - Barriers, ADI, MLMC, Greeks
- **[Back to Chapter 17 →](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md)**
- **[Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**
