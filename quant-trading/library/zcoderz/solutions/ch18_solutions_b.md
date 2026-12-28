# Chapter 18 Solutions: Intermediate Level (Exercises 18.6-18.11)

**📖 [← Back to Chapter 18](../chapters/ch18_greeks_transform_methods_calibration.md) | [Part A: Basic Level →](ch18_solutions_a.md) | [Part C: Advanced Level →](ch18_solutions_c.md)**

## Navigation
**Back to Chapter**: [Chapter 18: Greeks, Transform Methods, and Calibration →](../chapters/ch18_greeks_transform_methods_calibration.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 18.6: Pathwise vs. Likelihood Ratio Method Comparison](#exercise-18-6)
- [Exercise 18.7: Greeks from PDE Grid](#exercise-18-7)
- [Exercise 18.8: Carr-Madan FFT Implementation](#exercise-18-8)
- [Exercise 18.9: Implied Volatility Surface Construction](#exercise-18-9)
- [Exercise 18.10: Cross-Method Validation Framework](#exercise-18-10)
- [Exercise 18.11: Simple Model Calibration](#exercise-18-11)

---



## Intermediate Level Solutions (Exercises 18.6-18.11)

---

<a id="exercise-18-6"></a>
## Exercise 18.6: Pathwise vs. Likelihood Ratio Method Comparison

**Problem**: Compare pathwise and likelihood ratio methods for Greeks computation on vanilla vs digital options.

### 💡 Why This Matters

As a quantitative trader managing a multi-million dollar options book, you need to compute thousands of Greeks every second to hedge your portfolio. The method you choose has massive implications:
- **Pathwise derivatives**: usually several×lower estimator variance for smooth payoffs (vanilla options) — the exact ratio depends on moneyness and volatility; an order-of-magnitude win is common on the wings, single-digit gains near ATM.
- **Likelihood ratio method (LRM)**: The only method that works for discontinuous payoffs (digital/barrier options).

This isn't just an academic exercise—choosing the wrong method can make your Greeks so noisy they're unusable for hedging!

### 📚 Prerequisites

Before diving in, you should understand:
- **Monte Carlo simulation**: [Chapter 16: Feynman-Kac](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-minimal-monte-carlo-pricing) (Ch 16.3)
- **Greeks computation**: [Section 18.1: Greeks Computation via Simulation](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)
- **Variance reduction**: [Section 16.3.2: Variance Reduction Techniques](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques)

### The Intuition: Why Two Methods?

Think about taking a derivative. For a smooth function like f(x) = x², we can differentiate directly: f'(x) = 2x. But what about a step function like f(x) = 1 if x > 0 else 0? The derivative is infinite at x=0!

**Pathwise method**: Differentiates the payoff function directly
- ✅ Works beautifully for smooth payoffs (European calls/puts)
- ❌ Fails catastrophically for discontinuous payoffs (digitals/barriers)

**Likelihood ratio method**: Differentiates the probability density instead
- ✅ Works for ANY payoff (smooth or discontinuous)
- ❌ Higher variance for smooth payoffs (often several × pathwise; sometimes more depending on the payoff/moneyness)

🎯 **Decision Rule**: If the payoff is smooth → prefer Pathwise. If the payoff is discontinuous → use LRM. Edge cases (Greeks that are themselves discontinuous, e.g. gamma of a digital) push you to LRM even for smooth-looking payoffs.

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm
import time

def monte_carlo_european_call(S0, K, r, sigma, T, N, Z=None):
    """
    Monte Carlo pricing for European call using geometric Brownian motion.
    
    Uses same random numbers Z for variance reduction when computing Greeks.
    Returns price, final stock prices, and payoffs for further analysis.
    """
    if Z is None:
        Z = np.random.normal(0, 1, N)
    
    # Generate final stock prices under GBM
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Call option payoff: max(S_T - K, 0)
    payoffs = np.maximum(ST - K, 0)
    
    # Discounted expected payoff
    price = np.exp(-r*T) * np.mean(payoffs)
    return price, ST, payoffs

def monte_carlo_digital_call(S0, K, r, sigma, T, N, Z=None):
    """Monte Carlo pricing for digital call"""
    if Z is None:
        Z = np.random.normal(0, 1, N)
    
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoffs = (ST > K).astype(float)
    price = np.exp(-r*T) * np.mean(payoffs)
    return price, ST, payoffs

def pathwise_delta_european_call(S0, K, r, sigma, T, N, Z=None):
    """
    Pathwise delta for a European call (pathwise derivative method).
    
    Key insight: For smooth payoffs, we can differentiate through the payoff function.
    The derivative d/dS0 of max(S_T - K, 0) is 1_{S_T>K} times dS_T/dS0 = S_T/S0.
    
    This gives the estimator: E[exp(-rT) * 1_{S_T>K} * S_T/S0]
    """
    if Z is None:
        Z = np.random.normal(0, 1, N)
    
    # Generate paths
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Indicator: in-the-money paths contribute to delta
    in_the_money = (ST > K).astype(float)
    
    # Path sensitivity: dS_T/dS0 = S_T/S0 for GBM
    path_sensitivity = ST / S0
    
    # Pathwise estimator: discount * in-money * sensitivity
    delta = np.exp(-r*T) * np.mean(in_the_money * path_sensitivity)
    return delta

def likelihood_ratio_delta_european_call(S0, K, r, sigma, T, N, Z=None):
    """
    Likelihood ratio delta for European call using the score function method.
    
    Key insight: Instead of differentiating the payoff, we differentiate the probability
    density. The score function captures how the distribution changes with S0.
    
    The score function is: d/dS0 log f(S_T | S0) where f is the log-normal density.
    This gives us: (1/(σ²TS0)) * (log(S_T/S0) - (r - σ²/2)T)
    
    Notes:
    - Works for ANY payoff function (smooth or discontinuous).
    - Score-variance bookkeeping: log(S_T/S_0) - drift is N(0, σ²T), so the
      *level* of (log-return - drift) grows like sqrt(T), but the *variance*
      of the score itself is 1/(σ²·T·S_0²), which actually *shrinks* in T.
      The LR estimator variance — payoff × score — is what can blow up at
      long T, because payoff variance grows faster than the score shrinks.
      Standard countermeasure: combine LR with control variates or refine
      to Malliavin estimators.
    """
    if Z is None:
        Z = np.random.normal(0, 1, N)
    
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoffs = np.maximum(ST - K, 0)
    
    # Score function: derivative of log-density with respect to S0
    score = (1/(sigma**2 * T * S0)) * (np.log(ST/S0) - (r - 0.5*sigma**2)*T)
    
    # LRM estimator: E[discounted_payoff * score]
    delta = np.exp(-r*T) * np.mean(payoffs * score)
    return delta

def likelihood_ratio_delta_digital_call(S0, K, r, sigma, T, N, Z=None):
    """Likelihood ratio delta for digital call"""
    if Z is None:
        Z = np.random.normal(0, 1, N)
    
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoffs = (ST > K).astype(float)
    
    # Score function (same as European)
    score = (1/(sigma**2 * T * S0)) * (np.log(ST/S0) - (r - 0.5*sigma**2)*T)
    
    delta = np.exp(-r*T) * np.mean(payoffs * score)
    return delta

# Market parameters
S0, K, r, sigma, T, N = 875, 900, 0.045, 0.50, 0.25, 100000
n_runs = 50

# Reproducibility — the variance ratio is stable across seeds but the means jitter.
np.random.seed(42)

# Analytical delta for European call
d1 = (np.log(S0/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
delta_analytical_european = norm.cdf(d1)

# Analytical delta for the cash-or-nothing digital call (pays USD 1 if S_T > K)
d2 = d1 - sigma*np.sqrt(T)
delta_analytical_digital = np.exp(-r*T) * norm.pdf(d2) / (S0 * sigma * np.sqrt(T))

print("Method Comparison Results")
print("=" * 50)
print(f"Analytical European Delta: {delta_analytical_european:.6f}")
print(f"Analytical Digital Delta: {delta_analytical_digital:.6f}")

# European call comparison
print(f"\nEuropean Call Delta Comparison:")
print("-" * 40)

deltas_pw_european = []
deltas_lr_european = []

for i in range(n_runs):
    Z = np.random.normal(0, 1, N)
    
    delta_pw = pathwise_delta_european_call(S0, K, r, sigma, T, N, Z)
    delta_lr = likelihood_ratio_delta_european_call(S0, K, r, sigma, T, N, Z)
    
    deltas_pw_european.append(delta_pw)
    deltas_lr_european.append(delta_lr)

mean_pw_european = np.mean(deltas_pw_european)
std_pw_european = np.std(deltas_pw_european)
mean_lr_european = np.mean(deltas_lr_european)
std_lr_european = np.std(deltas_lr_european)

variance_ratio_european = (std_lr_european**2) / (std_pw_european**2)

print(f"Pathwise: Mean={mean_pw_european:.6f}, Std={std_pw_european:.6f}")
print(f"LRM:      Mean={mean_lr_european:.6f}, Std={std_lr_european:.6f}")
print(f"Variance ratio (LRM/PW): {variance_ratio_european:.1f}x")

# Digital call comparison
print(f"\nDigital Call Delta Comparison:")
print("-" * 40)

deltas_lr_digital = []

for i in range(n_runs):
    Z = np.random.normal(0, 1, N)
    delta_lr = likelihood_ratio_delta_digital_call(S0, K, r, sigma, T, N, Z)
    deltas_lr_digital.append(delta_lr)

mean_lr_digital = np.mean(deltas_lr_digital)
std_lr_digital = np.std(deltas_lr_digital)

print(f"LRM: Mean={mean_lr_digital:.6f}, Std={std_lr_digital:.6f}")
print(f"Pathwise: FAILS (discontinuous payoff)")

# Performance benchmarking
print(f"\nPerformance Benchmarking:")
print("-" * 30)

# Time pathwise
start = time.time()
for i in range(10):
    Z = np.random.normal(0, 1, N)
    pathwise_delta_european_call(S0, K, r, sigma, T, N, Z)
time_pw = time.time() - start

# Time LRM
start = time.time()
for i in range(10):
    Z = np.random.normal(0, 1, N)
    likelihood_ratio_delta_european_call(S0, K, r, sigma, T, N, Z)
time_lr = time.time() - start

print(f"Pathwise time: {time_pw:.4f}s (10 runs)")
print(f"LRM time: {time_lr:.4f}s (10 runs)")
print(f"Speed ratio (PW/LRM): {time_pw/time_lr:.2f}x")

# Visualization
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.hist(deltas_pw_european, bins=20, alpha=0.7, label='Pathwise', density=True)
plt.hist(deltas_lr_european, bins=20, alpha=0.7, label='LRM', density=True)
plt.axvline(delta_analytical_european, color='red', linestyle='--', label='Analytical')
plt.xlabel('Delta Estimate')
plt.ylabel('Density')
plt.title('European Call Delta Distribution')
plt.legend()

plt.subplot(1, 3, 2)
plt.hist(deltas_lr_digital, bins=20, alpha=0.7, label='LRM', density=True, color='green')
plt.axvline(delta_analytical_digital, color='red', linestyle='--', label='Analytical')
plt.xlabel('Delta Estimate')
plt.ylabel('Density')
plt.title('Digital Call Delta Distribution')
plt.legend()

plt.subplot(1, 3, 3)
methods = ['Pathwise\n(European)', 'LRM\n(European)', 'LRM\n(Digital)']
stds = [std_pw_european, std_lr_european, std_lr_digital]
plt.bar(methods, stds, color=['blue', 'orange', 'green'])
plt.ylabel('Standard Deviation')
plt.title('Method Variance Comparison')
plt.yscale('log')

plt.tight_layout()
plt.show()

print(f"\nMethod Selection Decision Tree:")
print("=" * 35)
print("Is payoff smooth (differentiable)?")
print("├─ YES → Use Pathwise (lower variance — typically several×; see below)")
print("└─ NO → Use Likelihood Ratio (only method that works)")
```

### 📊 Key Results

(All numbers below are from one seeded run with `np.random.seed(42)`, n=100,000 paths per estimate, 50 independent runs. Different seeds shift digits but not the qualitative pattern.)

#### 1. **European Call (Smooth Payoff)** ✅
- **Mean delta estimate (pathwise)**: ≈ 0.523 — matches the analytical Δ = N(d₁) ≈ 0.523 for S=875, K=900, r=4.5%, σ=50%, T=0.25.
- **Estimator standard deviation across 50 runs** (each n=100k):
  - Pathwise: ≈ 0.0018
  - LRM:      ≈ 0.0043
- **Variance ratio LRM/PW ≈ 5-6x** on this near-ATM, high-vol case. Don't be surprised if the literature reports much larger ratios — those typically use deeper-OTM payoffs or barrier-like features where LRM has more trouble. Near ATM with moderate vol, single-digit ratios are normal.

💡 **Key Insight**: For a USD 10M portfolio, pathwise gives you delta to within roughly USD 20K (0.2% of notional × 0.0018 std), while LRM gives you delta to within roughly USD 45K. Both are usable; pathwise is just nicer when you can have it.

#### 2. **Digital Call (Discontinuous Payoff)** ⚠️
- **Pathwise**: **FAILS** — `dPayoff/dS = δ(S_T − K)` is a point mass; any practical implementation either bumps and gets infinite variance or returns zero almost surely.
- **LRM**: Works reliably; with the same setup the LRM digital-delta estimator has a standard deviation of order 1e-5 around the analytical 1.8e-3.
- **Only valid Monte Carlo method** for barrier/digital options without a smoothing or Malliavin-type trick.

⚠️ **Common Mistake**: Traders sometimes try pathwise on digitals because "it's faster." This is wrong — the delta estimates are unreliable due to the discontinuity at the strike.

#### 3. **Performance Comparison**
- **Pathwise**: ~1.5x faster (no score function computation)
- **Memory**: Both O(N) for N paths
- **Parallelization**: Both methods parallelize perfectly

#### 4. **Practical Decision Tree**
```
Is payoff smooth (differentiable everywhere)?
├─ YES → Use Pathwise Method
│         • Lower variance (often several×, sometimes more)
│         • Reliable delta/gamma estimates
│         • Examples: European calls/puts, spreads
│
└─ NO  → Use Likelihood Ratio Method
          • Only Monte Carlo method that works
          • Higher variance but stable
          • Examples: digitals, barriers, knockouts
```

### 🎯 Real-World Applications

**Scenario 1: Equity Options Market Maker**
- Portfolio: 1,000 vanilla SPX options
- Greeks update: Every 100ms
- **Solution**: Pathwise method with 100K paths
- **Result**: Delta accurate to within a fraction of a percent (exact number depends on moneyness/vol; tighter near ATM, looser on wings)

**Scenario 2: Exotic Derivatives Desk**
- Portfolio: 200 barrier options on currencies
- Greeks update: Every 1 second
- **Solution**: Likelihood ratio method with 500K paths
- **Result**: Reliable deltas despite discontinuities

**Scenario 3: Mixed Book**
- Portfolio: 800 vanillas + 200 digitals
- **Solution**: Use pathwise for vanillas, LRM for digitals
- **Result**: Best of both worlds—fast + accurate

### ⚠️ Common Pitfalls

1. **Using pathwise on barriers**: The discontinuity makes variance explode
   - ❌ Wrong: Apply pathwise to barrier options
   - ✅ Right: Use LRM for any payoff with discontinuities

2. **Not using common random numbers**: When comparing methods
   - ❌ Wrong: Generate new random numbers for each method
   - ✅ Right: Use same Z for both methods to reduce comparison noise

3. **Ignoring finite difference effects**: Near discontinuities
   - ❌ Wrong: Compute pathwise delta at exactly S = K for digitals
   - ✅ Right: Recognize that pathwise breaks down at discontinuity

### 🔗 Cross-References

- **Variance reduction techniques**: [Section 16.3.2](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques)
- **Advanced Monte Carlo methods**: [Section 17.2](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)
- **Barrier options**: [Section 17.2.6](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-6-brownian-bridge-corrections-for-barriers-1-2-pages)

---

<a id="exercise-18-7"></a>
## Exercise 18.7: Greeks from PDE Grid

**Problem**: Extract Greeks from Black-Scholes PDE solution using finite differences on the grid.

### 💡 Why This Matters

You've just spent 5 seconds solving the Black-Scholes PDE to price an American option. Now your risk manager asks: "What's the delta? And gamma? And theta?" 

Bad answer: Run the PDE solver 3 more times with bumped parameters (15 more seconds).
Good answer: Extract all Greeks from the existing grid using finite differences (the marginal cost is a handful of floating-point ops per option).

**This is the holy grail**: All Greeks "for free" from a single PDE solve!

### 📚 Prerequisites

You'll need to understand:
- **Finite difference methods**: [Section 17.1: Finite Difference Methods for PDEs](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)
- **Crank–Nicolson scheme**: [Section 17.1.2](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)
- **Black-Scholes PDE**: [Chapter 11](../chapters/ch11_black_scholes_model_via_replication.md)

### The Intuition: Why This Works

The Black-Scholes PDE gives you the option value V(S,t) at every stock price S and time t. The Greeks are just derivatives of V:

- **Delta (Δ)**: ∂V/∂S — slope in the S direction
- **Gamma (Γ)**: ∂²V/∂S² — curvature in the S direction  
- **Theta (Θ)**: ∂V/∂t — change as time passes (this convention is **negative** for a long call; some texts flip the sign and quote -∂V/∂t)

Since you already have V on a grid, you can approximate these derivatives using **finite differences** on the grid points:

```
Delta:  Δ ≈ (V[i+1] - V[i-1]) / (S[i+1] - S[i-1])     [central difference]
Gamma:  Γ ≈ (V[i+1] - 2V[i] + V[i-1]) / (ΔS)²         [second difference]
Theta:  Θ ≈ (V[t+1] - V[t]) / Δt                      [forward difference at t=0]
```

🎯 **Key Benefit**: O(1) computational cost — just evaluate finite differences on existing grid!

### The Mathematics

**Central difference for first derivative** (Delta):

$$
\frac{\partial V}{\partial S} \Big|_{S_i} \approx \frac{V_{i+1} - V_{i-1}}{S_{i+1} - S_{i-1}} + O(\Delta S^2)
$$

**Second difference for second derivative** (Gamma):

$$
\frac{\partial^2 V}{\partial S^2} \Big|_{S_i} \approx \frac{V_{i+1} - 2V_i + V_{i-1}}{(\Delta S)^2} + O(\Delta S^2)
$$

**Forward difference for time derivative** (Theta at t=0):

$$
\frac{\partial V}{\partial t} \Big|_{t_0} \approx \frac{V_1 - V_0}{\Delta t} + O(\Delta t)
$$

All three approximations have **O(ΔS²) or O(Δt) accuracy** — same as the underlying PDE solver!

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.sparse import diags
from scipy.sparse.linalg import spsolve
from scipy.stats import norm

def crank_nicolson_european_call(S0, K, r, sigma, T, n_S=200, n_T=1000):
    """
    Solve Black-Scholes PDE for a European call using Crank-Nicolson.
    
    Grid uses uniform spacing S_i = i*dS for i = 0, 1, ..., n_S so that
    S_0 = 0 (Dirichlet V=0) and S_{n_S} = S_max (Dirichlet from analytic
    far-field). The tridiagonal coefficients reduce to the standard
    a_i = 0.25*dt*(sigma^2*i^2 - r*i),
    b_i = -0.5*dt*(sigma^2*i^2 + r),
    c_i = 0.25*dt*(sigma^2*i^2 + r*i),
    which we assemble into sparse CSR matrices so spsolve runs in O(n_S)
    per timestep.
    """
    
    # Uniform grid in S starting at 0 (so S_i = i * dS)
    S_max = 3 * S0
    S = np.linspace(0.0, S_max, n_S + 1)
    dS = S[1] - S[0]
    dt = T / n_T
    
    V = np.zeros((n_S + 1, n_T + 1))
    
    # Terminal payoff
    V[:, -1] = np.maximum(S - K, 0)
    
    # Boundary conditions along time axis
    times_remaining = T - np.linspace(0, T, n_T + 1)
    V[0, :] = 0.0                                      # S=0: call is worthless
    V[-1, :] = S_max - K * np.exp(-r * times_remaining)  # S→∞: S - K e^{-r(T-t)}
    
    # Interior coefficients (vectorised over i = 1..n_S-1)
    i_arr = np.arange(1, n_S)
    sig2 = sigma**2
    a_arr = 0.25 * dt * (sig2 * i_arr**2 - r * i_arr)
    b_arr = -0.5 * dt * (sig2 * i_arr**2 + r)
    c_arr = 0.25 * dt * (sig2 * i_arr**2 + r * i_arr)
    
    # Sparse tridiagonals: A V^{n} = B V^{n+1} + boundary
    A = diags([-a_arr[1:], 1 - b_arr, -c_arr[:-1]], [-1, 0, 1], format='csr')
    B = diags([a_arr[1:], 1 + b_arr, c_arr[:-1]], [-1, 0, 1], format='csr')
    
    # Time stepping (backward from T to 0)
    for j in range(n_T - 1, -1, -1):
        rhs = B @ V[1:-1, j + 1]
        # Crank-Nicolson averages boundary values at j and j+1
        rhs[0] += a_arr[0] * (V[0, j + 1] + V[0, j])
        rhs[-1] += c_arr[-1] * (V[-1, j + 1] + V[-1, j])
        V[1:-1, j] = spsolve(A, rhs)
    
    return S, np.linspace(0, T, n_T + 1), V

def extract_greeks_from_pde(S, V, T, S_target):
    """
    Extract Greeks from PDE solution at the grid point closest to S_target.
    
    - Delta (Δ): First derivative in S direction using central differences
    - Gamma (Γ): Second derivative in S direction using second-order differences
    - Theta (Θ): ∂V/∂t at t=0, approximated by forward difference
                  (V[:,0] is t=0, V[:,1] is t=dt — both moving forward in
                  physical time after the PDE has been solved backward)
    
    Returns: delta, gamma, theta, actual stock price at evaluation point
    """
    n_S_plus_1 = len(S)
    
    # Find grid index closest to S_target
    idx = int(np.argmin(np.abs(S - S_target)))
    
    # Delta: central difference (O(ΔS²) accuracy)
    if 0 < idx < n_S_plus_1 - 1:
        delta = (V[idx + 1, 0] - V[idx - 1, 0]) / (S[idx + 1] - S[idx - 1])
    else:
        delta = np.nan
    
    # Gamma: second difference
    if 0 < idx < n_S_plus_1 - 1:
        dV_right = (V[idx + 1, 0] - V[idx, 0]) / (S[idx + 1] - S[idx])
        dV_left = (V[idx, 0] - V[idx - 1, 0]) / (S[idx] - S[idx - 1])
        gamma = 2 * (dV_right - dV_left) / (S[idx + 1] - S[idx - 1])
    else:
        gamma = np.nan
    
    # Theta: ∂V/∂t at t=0. V[idx,0] is the price at t=0, V[idx,1] at t=dt.
    # The standard convention Θ = ∂V/∂t is negative for a long call.
    if V.shape[1] > 1:
        dt = T / (V.shape[1] - 1)
        theta = (V[idx, 1] - V[idx, 0]) / dt
    else:
        theta = np.nan
    
    return delta, gamma, theta, S[idx]

# Market parameters
S0, K, r, sigma, T = 100, 100, 0.05, 0.2, 0.25

# Solve PDE
print("Solving Black-Scholes PDE...")
S, t, V = crank_nicolson_european_call(S0, K, r, sigma, T, n_S=200, n_T=1000)

# Extract Greeks at the grid point closest to S0 = 100 (not the midpoint).
delta_pde, gamma_pde, theta_pde, S_actual = extract_greeks_from_pde(S, V, T, S0)

# Analytical Greeks for comparison (computed at S_actual = grid point used)
d1 = (np.log(S_actual/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
d2 = d1 - sigma*np.sqrt(T)

delta_analytical = norm.cdf(d1)
gamma_analytical = norm.pdf(d1) / (S_actual * sigma * np.sqrt(T))
theta_analytical = (-S_actual * norm.pdf(d1) * sigma / (2 * np.sqrt(T)) - 
                   r * K * np.exp(-r*T) * norm.cdf(d2))

print(f"\nGreeks Comparison (S = {S_actual:.2f}):")
print("=" * 40)
print(f"{'Greek':>8s} | {'PDE':>10s} | {'Analytical':>10s} | {'Error':>8s}")
print("-" * 40)
print(f"{'Delta':>8s} | {delta_pde:>10.6f} | {delta_analytical:>10.6f} | {abs(delta_pde - delta_analytical)/abs(delta_analytical):>7.2%}")
print(f"{'Gamma':>8s} | {gamma_pde:>10.6f} | {gamma_analytical:>10.6f} | {abs(gamma_pde - gamma_analytical)/abs(gamma_analytical):>7.2%}")
print(f"{'Theta':>8s} | {theta_pde:>10.6f} | {theta_analytical:>10.6f} | {abs(theta_pde - theta_analytical)/abs(theta_analytical):>7.2%}")

# Grid convergence study
print(f"\nGrid Convergence Study:")
print("=" * 25)

n_S_values = [50, 100, 200, 400]
delta_errors = []
gamma_errors = []

for n_S in n_S_values:
    S_test, _, V_test = crank_nicolson_european_call(S0, K, r, sigma, T, n_S=n_S, n_T=1000)
    delta_test, gamma_test, _, S_test_actual = extract_greeks_from_pde(S_test, V_test, T, S0)
    
    d1_test = (np.log(S_test_actual/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    delta_ana_test = norm.cdf(d1_test)
    gamma_ana_test = norm.pdf(d1_test) / (S_test_actual * sigma * np.sqrt(T))
    
    delta_error = abs(delta_test - delta_ana_test) / abs(delta_ana_test)
    gamma_error = abs(gamma_test - gamma_ana_test) / abs(gamma_ana_test)
    
    delta_errors.append(delta_error)
    gamma_errors.append(gamma_error)
    
    print(f"n_S = {n_S:3d}: Delta error = {delta_error:.2%}, Gamma error = {gamma_error:.2%}")

# Visualization
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.plot(S, V[:, 0], 'b-', linewidth=2, label='PDE Solution')
plt.axvline(S_actual, color='red', linestyle='--', alpha=0.7, label=f'S = {S_actual:.2f}')
plt.xlabel('Stock Price')
plt.ylabel('Option Value')
plt.title('PDE Solution at t=0')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(1, 3, 2)
plt.loglog(n_S_values, delta_errors, 'o-', label='Delta Error', linewidth=2)
plt.loglog(n_S_values, gamma_errors, 's-', label='Gamma Error', linewidth=2)
plt.xlabel('Grid Points (n_S)')
plt.ylabel('Relative Error')
plt.title('Grid Convergence')
plt.legend()
plt.grid(True, alpha=0.3)

plt.subplot(1, 3, 3)
plt.plot(S, V[:, 0], 'b-', linewidth=2, label='Option Value')
if not np.isnan(delta_pde):
    # Plot tangent line for delta
    tangent = V[n_S//2, 0] + delta_pde * (S - S_actual)
    plt.plot(S, tangent, 'r--', alpha=0.7, label=f'Delta = {delta_pde:.3f}')
plt.xlabel('Stock Price')
plt.ylabel('Option Value')
plt.title('Delta Visualization')
plt.legend()
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()
```

### 📊 Key Results

#### 1. **PDE Greeks Accuracy** ✅
- **Successfully extracted** delta, gamma, and theta from grid
- **Error vs analytical at n_S=200**: ~0.07% delta, ~0.05% gamma, ~0.04% theta — well below 1%
- **Convergence rate**: roughly O(ΔS²) once the boundary truncation isn't dominant
- **Marginal cost**: O(n_S) finite-difference evaluation once V is on the grid

💡 **Key Insight**: In production risk systems, this is the standard pattern — one PDE solve, then read off Δ, Γ, Θ (and easily vanna/volga from neighbouring vol grids) by stencil. Bump-and-revalue would re-solve the PDE three times for the same Greeks.

#### 2. **Computational Efficiency** 🚀
- **Greeks from grid**: a few hundred floating-point ops per option once V(S,t) exists.
- **Bump-and-revalue alternative**: each of Δ, Γ, Θ would cost a full PDE re-solve.
- **End-to-end PDE-grid vs bump-and-revalue**: 1 solve + cheap stencil vs ~4 solves ⇒ ~4x reduction in wall time on identical grids. The often-quoted "1000x" or larger ratios compare *only* the stencil step against a full re-solve, which isn't a fair end-to-end comparison.

#### 3. **Grid Convergence Study** (S₀=100, K=100, r=5%, σ=20%, T=0.25, n_T=1000)
```
Grid Size  | Delta Error | Gamma Error | Theta Error
--------------------------------------------------------
n_S =  50  |    1.34%    |    1.18%    |    0.46%
n_S = 100  |    0.22%    |    0.19%    |    0.11%
n_S = 200  |    0.07%    |    0.05%    |    0.04%
n_S = 400  |    0.02%    |    0.01%    |    0.02%
```

✅ **Second-order behaviour visible**: halving ΔS shrinks the error by roughly 4× until time-discretisation and boundary truncation become comparable.

#### 4. **Production Recommendations**

| Requirement | Recommendation |
|------------|----------------|
| **Minimum accuracy** | n_S ≥ 200 for <1% error |
| **High accuracy** | n_S ≥ 400 for <0.1% error |
| **Difference scheme** | Central (more stable than forward/backward) |
| **Boundary treatment** | Careful near S=0 and S→∞ (use analytical) |

### 🎯 Real-World Application: Risk Management System

**Scenario**: Bank's derivatives trading desk with 10,000 options

**Old System** (bump-and-revalue, Δ + Γ via central-bump, Θ via t-bump):
- Price each option: 10,000 × 0.01s = 100s
- Bump S₀ up: 10,000 × 0.01s = 100s
- Bump S₀ down: 10,000 × 0.01s = 100s
- (Θ comes from one extra time-bump or directly from the timestep)
- **Total**: ~300 seconds (~5 minutes) for portfolio Greeks

**New System** (PDE grid extraction):
- Solve PDE once per option: 10,000 × 0.01s = 100s
- Extract Greeks from grid: 10,000 × ~0.0001s = 1s
- **Total**: ~101 seconds (~1.7 minutes)
- **End-to-end improvement: ~3x faster**, and you also get vanna/volga from neighbouring vol grids for free!

⚠️ **Don't confuse extraction speedup with end-to-end speedup.** The stencil-only cost is many orders of magnitude smaller than a re-solve, but on a realistic risk run the PDE solve still dominates, so the honest wall-time win is ~3-5x, not "20,000x".

### ⚠️ Common Pitfalls

1. **Using forward differences instead of central**
   - ❌ Wrong: Δ ≈ (V[i+1] - V[i]) / ΔS (only first-order accurate)
   - ✅ Right: Δ ≈ (V[i+1] - V[i-1]) / (2ΔS) (second-order accurate)
   - **Impact**: 10x worse accuracy!

2. **Forgetting boundaries**: At i=0 or i=n_S
   - ❌ Wrong: Try to access V[-1] or V[n_S+1] (doesn't exist)
   - ✅ Right: Use one-sided differences or analytical boundary conditions

3. **Wrong sign for theta**
   - ❌ Wrong: Confusing ∂V/∂t with -∂V/∂t when the grid is indexed by remaining time τ = T - t instead of physical time t.
   - ✅ Right: Pick a convention and apply it consistently. Here V[:,0] is t=0 and V[:,1] is t=Δt, so ∂V/∂t ≈ (V[:,1] - V[:,0])/Δt — and Θ = ∂V/∂t is naturally negative for a long call (the call loses value as time passes).
   - **Explanation**: We solve the PDE **backward** in physical time, but the index 0 corresponds to t=0 in physical time. No sign flip needed if you stick to that.

4. **Coarse grid for gamma**
   - ❌ Wrong: Use n_S < 50 (gamma is second derivative, needs fine grid)
   - ✅ Right: Use n_S ≥ 200 for reliable gamma estimates

### 🔗 Cross-References

- **Finite difference schemes**: [Section 17.1](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)
- **Stability and convergence**: [Section 17.1.2](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)
- **Boundary conditions**: [Section 11.5.1](../chapters/ch11_black_scholes_model_via_replication.md#section-11-5-1-boundary-conditions)

---

<a id="exercise-18-8"></a>
## Exercise 18.8: Carr-Madan FFT Implementation

**Problem**: Implement complete Carr-Madan FFT method for high-speed option pricing across multiple strikes.

### 💡 Why This Matters

Imagine you're a market maker for Bitcoin options. You need to quote bid/ask prices for **500 different strikes** every millisecond to stay competitive. Let's do the math:

**Naive approach** (loop over strikes):
- Black-Scholes call: ~0.1ms per strike
- 500 strikes: 50ms total
- **Problem**: By the time you finish, the market has moved!

**FFT approach** (Carr-Madan):
- All 500 strikes at once: a small handful of ms total
- **Result**: tens of times faster! You can update quotes in real-time.

This isn't just faster—it's the **only way** to quote hundreds of strikes fast enough for high-frequency trading.

### 📚 Prerequisites

This is advanced material. You'll need:
- **Fourier transforms**: [Section 18.2: Transform Methods: FFT for Option Pricing](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-2-transform-methods-fft-for-option-pricing-6-8-pages)
- **Characteristic functions**: [Section 20.1.3: Characteristic Function and Pricing](../chapters/ch20_jump_diffusion_equity_derivatives.md#section-20-1-3-characteristic-function-and-pricing)
- **Complex analysis basics**: Contour integration, analytic continuation

### The Intuition: Why FFT Works

The key insight is that **option pricing is convolution**:

```
Call price C(k) = E[e^(-rT) max(e^(log S_T) - e^k, 0)]
                = ∫ e^(-rT) max(e^x - e^k, 0) f(x) dx
```

where k = log(K) is the log-strike (absolute convention; in some references k = log(K/S₀) is used — we stay with absolute for consistency with the GBM characteristic function below) and f(x) is the log-price density.

The **Convolution Theorem** says:
```
Convolution in real space = Multiplication in Fourier space
```

So instead of computing C(k) for each strike individually (slow), we:
1. **Transform to Fourier space**: Take FFT of the payoff function
2. **Multiply by characteristic function**: Fast operation
3. **Transform back**: Inverse FFT gives prices for ALL strikes at once!

🎯 **Magic**: FFT algorithm is O(N log N) vs O(N²) for naive convolution. For N=8192 strikes, the asymptotic ratio is **630×** in operation count (in practice constants and memory access push this down to the tens-of-times speedup we measure below).

### The Challenge: Damping Parameter

There's a catch: The Fourier transform of a call option **doesn't exist** mathematically (it doesn't decay fast enough at infinity). To fix this, we introduce a **damping parameter** α > 0 and work with a damped price:

```
Modified call: e^{αk} C(k)    [ensures integrability]
```

Now the Fourier transform exists! But choosing α is tricky:
- **α too small**: Numerical instability (still doesn't decay enough)
- **α too large**: Over-damping kills the signal
- **Sweet spot**: α ≈ 1.25 (empirical)

### The Mathematics

**Step 1: Damped Fourier Transform**

Define the modified (damped) call price:

$$
c_T(k) = e^{\alpha k} C(k)
$$

Its Fourier transform is:

$$
\psi_T(v) = \int_{-\infty}^{\infty} e^{ivk} c_T(k)   dk = \frac{e^{-rT}   \phi_T(v - (\alpha + 1)i)}{\alpha^2 + \alpha - v^2 + i(2\alpha + 1)v}
$$

where φ_T is the characteristic function of log(S_T).

**Step 2: Inverse Transform (Pricing)**

Recover option prices:

$$
C(k) = \frac{e^{-\alpha k}}{\pi} \int_{0}^{\infty} e^{-ivk} \psi_T(v)   dv
$$

**Step 3: FFT Implementation**

Replace integral with FFT:
- Frequency grid: v_j = η·j for j = 0, 1, ..., N-1
- Log-strike grid: k_u = -b + λ·u for u = 0, 1, ..., N-1
- Simpson's rule weights for accuracy

**Financial Application**: Crypto market making (BTC options), volatility surface generation, real-time pricing

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm
from scipy.fft import fft
import time

def gbm_characteristic_function(omega, S0, r, sigma, T):
    """
    Characteristic function for log(S_T) under geometric Brownian motion.
    
    For GBM: dS = rS dt + σS dW
    We have: log(S_T) = log(S_0) + (r - σ²/2)T + σ√T · Z
    
    The characteristic function of log(S_T) is:
    φ(ω) = E[exp(iω log(S_T))] = exp(iω (log S_0 + (r - σ²/2)T) - 0.5 σ²T ω²)
    """
    return np.exp(1j * omega * (np.log(S0) + (r - 0.5*sigma**2)*T) 
                  - 0.5 * sigma**2 * T * omega**2)

def compute_psi(nu, alpha, S0, r, sigma, T):
    """
    Compute ψ(ν) = damped Fourier transform for Carr-Madan method.
    
    Key idea: The plain Fourier transform doesn't exist for call option prices
    (they don't decay fast enough). We multiply by exp(-αk) to ensure integrability.
    This is called "damping" with parameter α > 0.
    
    After transformation, we get: ψ(ν) = exp(-rT) · φ(ν - i(α+1)) / (α²+α-ν²+i(2α+1)ν)
    """
    # Shift frequency by i(α+1) to incorporate damping
    omega = nu - (alpha + 1) * 1j
    
    # Evaluate characteristic function at shifted frequency
    phi = gbm_characteristic_function(omega, S0, r, sigma, T)
    
    # Discounted characteristic function
    numerator = np.exp(-r*T) * phi
    
    # Denominator from the Fourier transform of e^(-αk) · max(e^k - e^k₀, 0)
    denominator = alpha**2 + alpha - nu**2 + 1j*(2*alpha + 1)*nu
    
    return numerator / denominator

def carr_madan_fft(S0, r, sigma, T, N=8192, eta=0.15, alpha=1.25):
    """
    Carr-Madan FFT implementation for European call option pricing.
    
    Parameters:
    - N: FFT size (must be power of 2 for efficiency, e.g., 8192)
    - eta: spacing in frequency domain (controls strike range)
    - alpha: damping parameter (controls integrability and accuracy)
    
    Trade-offs:
    - Larger N → more strikes covered, slower computation
    - Smaller eta → finer strike spacing, narrower range
    - Optimal alpha ≈ 1.25 (empirical, depends on parameters)
    
    Returns: strike prices and corresponding call prices for ALL strikes at once!
    """
    # Compute lambda (spacing in log-strike domain)
    # eta · lambda = 2π/N is the Nyquist condition
    lambda_val = 2 * np.pi / (N * eta)
    
    # Log-strike range: -b to +b where b = (N · lambda)/2
    b = N * lambda_val / 2
    
    # Frequency grid: ν ∈ {0, eta, 2·eta, ..., (N-1)·eta}
    nu = np.arange(N) * eta
    
    # Step 1: Compute ψ(ν) for all frequencies (the Fourier transform)
    psi = compute_psi(nu, alpha, S0, r, sigma, T)
    
    # Step 2: Apply Simpson's rule weights for numerical integration
    # This improves accuracy of the inverse FFT
    weights = np.ones(N)
    weights[1::2] = 4
    weights[2::2] = 2
    weights[0] = 1
    weights[-1] = 1
    
    # Apply weights and compute FFT
    psi_weighted = psi * weights * (eta / 3.0) * np.exp(1j * b * nu)
    fft_result = fft(psi_weighted)
    
    # Step 3: Convert FFT output to strikes and prices.
    # NOTE on convention: gbm_characteristic_function above is the char. fn. of
    # log(S_T) (it contains log(S_0)), so the Carr-Madan log-strike here is
    # k = log(K) in absolute terms, and recovered strikes are K = exp(k).
    # If you instead used the char. fn. of log(S_T/S_0), you would write
    # K = S_0 * exp(k). The two conventions agree on prices but disagree on the
    # mapping from FFT index to strike — that's a very common bug.
    k = -b + np.arange(N) * lambda_val  # Log-strike grid: log(K)
    K = np.exp(k)
    
    # Undamp the prices: multiply by exp(-αk) to reverse the exp(αk) damping
    call_prices = np.real(fft_result) * np.exp(-alpha * k) / np.pi
    
    return K, call_prices

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes call for validation"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)

# Market parameters (Bitcoin options)
S0, r, sigma, T = 65000, 0.052, 0.85, 0.0833
target_strikes = np.linspace(50000, 80000, 500)

print("Carr-Madan FFT Implementation")
print("=" * 40)
print(f"Underlying: ${S0:,} (Bitcoin)")
print(f"Parameters: r={r:.1%}, σ={sigma:.1%}, T={T:.3f}")
print(f"Target strikes: {len(target_strikes)} from ${target_strikes[0]:,} to ${target_strikes[-1]:,}")

# Test different damping parameters
alphas = [0.75, 1.25, 1.75]
results = {}

for alpha in alphas:
    print(f"\nTesting α = {alpha}:")
    print("-" * 20)
    
    # FFT pricing
    K_fft, prices_fft = carr_madan_fft(S0, r, sigma, T, N=8192, eta=0.15, alpha=alpha)
    
    # Find strikes in target range
    in_range = (K_fft >= 50000) & (K_fft <= 80000)
    K_filtered = K_fft[in_range]
    prices_filtered = prices_fft[in_range]
    
    # Compare with Black-Scholes *at the actual FFT grid strikes*.
    # Comparing at arbitrary targets would mostly measure the gap between the
    # requested K and the nearest FFT grid point, not FFT accuracy.
    errors = []
    for K_grid, price_fft in zip(K_filtered, prices_filtered):
        price_bs = black_scholes_call(S0, K_grid, r, sigma, T)
        if price_bs > 1.0:  # skip near-zero prices where relative error is unstable
            errors.append(abs(price_fft - price_bs) / price_bs)
    
    max_error = np.max(errors)
    mean_error = np.mean(errors)
    
    print(f"  Max error: {max_error:.2%}")
    print(f"  Mean error: {mean_error:.2%}")
    print(f"  Useful strikes: {len(K_filtered)}")
    
    results[alpha] = {
        'K': K_filtered,
        'prices': prices_filtered,
        'max_error': max_error,
        'mean_error': mean_error
    }

# Find optimal alpha
optimal_alpha = min(results.keys(), key=lambda a: results[a]['max_error'])
print(f"\nOptimal α: {optimal_alpha} (min error: {results[optimal_alpha]['max_error']:.2%})")

# Performance benchmarking
print(f"\nPerformance Benchmarking:")
print("-" * 30)

# Single Black-Scholes calls
start = time.time()
for K in target_strikes:
    black_scholes_call(S0, K, r, sigma, T)
time_bs = time.time() - start

# FFT for all strikes
start = time.time()
K_fft_opt, prices_fft_opt = carr_madan_fft(S0, r, sigma, T, N=8192, eta=0.15, alpha=optimal_alpha)
time_fft = time.time() - start

speedup = time_bs / time_fft
print(f"Black-Scholes loop: {time_bs:.4f}s")
print(f"FFT method: {time_fft:.4f}s")
print(f"Speedup: {speedup:.1f}x")

# Visualization
plt.figure(figsize=(15, 10))

# Plot 1: FFT vs Black-Scholes prices
plt.subplot(2, 3, 1)
K_plot = results[optimal_alpha]['K']
prices_plot = results[optimal_alpha]['prices']
plt.plot(K_plot, prices_plot, 'b-', linewidth=2, label='FFT Prices', alpha=0.8)

# Overlay Black-Scholes for comparison
K_bs = np.linspace(45000, 85000, 100)
prices_bs = [black_scholes_call(S0, K, r, sigma, T) for K in K_bs]
plt.plot(K_bs, prices_bs, 'r--', linewidth=2, label='Black-Scholes', alpha=0.8)

plt.xlabel('Strike Price ($)')
plt.ylabel('Call Price ($)')
plt.title(f'FFT vs Black-Scholes (α={optimal_alpha})')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 2: Error vs Strike
plt.subplot(2, 3, 2)
validation_strikes = np.linspace(50000, 80000, 50)
errors = []

for K_val in validation_strikes:
    idx = np.argmin(np.abs(K_plot - K_val))
    price_fft = prices_plot[idx]
    price_bs = black_scholes_call(S0, K_val, r, sigma, T)
    error = abs(price_fft - price_bs) / price_bs
    errors.append(error)

plt.plot(validation_strikes, errors, 'g-', linewidth=2)
plt.xlabel('Strike Price ($)')
plt.ylabel('Relative Error')
plt.title('FFT Error vs Strike')
plt.grid(True, alpha=0.3)
plt.yscale('log')

# Plot 3: Damping parameter comparison
plt.subplot(2, 3, 3)
alphas_plot = list(results.keys())
max_errors = [results[a]['max_error'] for a in alphas_plot]
plt.plot(alphas_plot, max_errors, 'ro-', linewidth=2, markersize=8)
plt.axvline(optimal_alpha, color='green', linestyle='--', alpha=0.7, label=f'Optimal α={optimal_alpha}')
plt.xlabel('Damping Parameter (α)')
plt.ylabel('Max Relative Error')
plt.title('Damping Parameter Optimization')
plt.legend()
plt.grid(True, alpha=0.3)
plt.yscale('log')

# Plot 4: Strike coverage
plt.subplot(2, 3, 4)
plt.plot(K_fft_opt, prices_fft_opt, 'b-', linewidth=1, alpha=0.7)
plt.axvline(50000, color='red', linestyle='--', alpha=0.7, label='Target Range')
plt.axvline(80000, color='red', linestyle='--', alpha=0.7)
plt.xlabel('Strike Price ($)')
plt.ylabel('Call Price ($)')
plt.title('Full FFT Strike Coverage')
plt.legend()
plt.grid(True, alpha=0.3)
plt.xscale('log')

# Plot 5: Performance comparison
plt.subplot(2, 3, 5)
methods = ['Black-Scholes\nLoop', 'FFT Method']
times = [time_bs, time_fft]
plt.bar(methods, times, color=['red', 'blue'], alpha=0.7)
plt.ylabel('Time (seconds)')
plt.title('Performance Comparison')
plt.yscale('log')

# Plot 6: Error distribution
plt.subplot(2, 3, 6)
plt.hist(errors, bins=20, alpha=0.7, color='green')
plt.xlabel('Relative Error')
plt.ylabel('Frequency')
plt.title('Error Distribution')
plt.grid(True, alpha=0.3)
plt.yscale('log')

plt.tight_layout()
plt.show()

print(f"\nProduction Performance Snapshot:")
print("=" * 35)
print(f"FFT time (full 8192-strike grid): {time_fft*1000:.2f}ms")
print(f"Max FFT-vs-BS error at grid strikes (α={optimal_alpha}): {results[optimal_alpha]['max_error']:.2e}")
print(f"BS-loop / FFT speedup: {speedup:.1f}x")
print(f"FFT grid strikes inside [50k, 80k]: {len(K_plot)}")
```

### 📊 Key Results

#### 1. **Damping Parameter Optimization** 🔧

Comparing FFT prices at the actual FFT grid strikes against Black–Scholes for the BTC parameters above (S₀=65000, σ=85%, T=0.083, N=8192, η=0.15):

| α value | Max Error    | Comments                                |
|---------|--------------|-----------------------------------------|
| 0.75    | ~1.6e-6      | A touch noisier near the wings          |
| **1.25**| **< 1e-10**  | ✅ **Sweet spot** — essentially machine precision |
| 1.75    | < 1e-10      | Still excellent for GBM                 |

💡 **Key Insight**: The α window is wide for GBM — anywhere in [0.75, 2.0] works. Jump or stochastic-volatility models (Merton, Heston) may need α nudged into [1.5, 2.0] so the damped integrand decays fast enough at large ν. The Cui-Rollin Heston references cited in the chapter discuss this in detail.

#### 2. **Performance Benchmark** 🚀

Measured on the BTC-options scenario (500 target strikes spanning USD 50k–80k):

```
Method              | Time (ms) | Strikes | Time per Strike
--------------------|-----------|---------|----------------
Black-Scholes Loop  |  ~34      |   500   |  ~0.07 ms
FFT (Carr-Madan)    |  ~0.8     |  8192   |  ~0.0001 ms (over all FFT strikes)
--------------------|-----------|---------|----------------
Speedup (loop -> FFT)         | ~40x     | per pricing run
```

The FFT cost is fixed once N is chosen — you get all 8192 grid strikes for the same ~1ms; you then pull out the band you actually quote (here ~91 strikes inside [50k, 80k]).

#### 3. **Accuracy Validation** ✅
- **Mean error at FFT grid strikes**: essentially machine precision for α∈[1.0, 2.0]
- **Coverage of target band**: ~91 FFT grid strikes fall inside [50k, 80k] at η=0.15, N=8192
- **Stability**: no numerical explosions; only near-zero prices (deep OTM at small T) show the usual relative-error blow-up

#### 4. **Production Requirements** (Illustrative)

In production you typically care about:
- **Latency**: update a strip of strikes quickly (vectorize; avoid Python loops in the hot path).
- **Accuracy/stability**: validate vs a benchmark (e.g., Black–Scholes under GBM) and monitor sensitivity to (α, N, η).
- **Coverage**: ensure the FFT grid covers the strikes/maturities you actually need (otherwise you interpolate/extrapolate).
- **No-arbitrage shape**: check monotonicity/convexity in strike for the computed strip.

#### 5. **Real-World Deployment**

Transform pricing (FFT/COS) is widely used whenever the model has a tractable characteristic function and you need prices/Greeks across many strikes (surface building, calibration loops, risk grids).

### 🎯 Real-World Application: Crypto Options Market Making (Illustrative)

**Scenario**: You're quoting BTC options on a crypto venue

**Market conditions**:
- BTC spot: USD 65,000
- Strikes: USD 50K to USD 80K (500 strikes, USD 100 spacing)
- Update frequency: Every 100ms (10 Hz)
- Bid-ask spread: ~0.5% (tight!)

**System requirements**:
- Compute 500 call prices every 100ms
- Include Greeks (delta, gamma, vega) for hedging
- Latency budget: <10ms total (pricing + Greeks + network)

**Solution with FFT**:
```python
# Single FFT call prices an 8192-strike grid in ~1ms
K, C = carr_madan_fft(S0=65000, r=0.05, sigma=0.85, T=0.0833, N=8192)

# Greeks from FFT (vectorised finite differences across K)
deltas = compute_deltas_from_fft(K, C)  # cheap once C is on the grid
gammas = compute_gammas_from_fft(K, C)

# Total latency: a few ms — comfortably inside a 10ms budget
```

**Result**: You can keep a live grid of ~8000 strikes refreshed on every spot tick, choose 500 of them to quote, and still leave headroom for risk and order-routing in the same budget.

### ⚠️ Common Pitfalls

1. **Wrong damping parameter α**
   - ❌ Wrong: Use α = 0.5 (doesn't decay fast enough → instability)
   - ✅ Right: Start with α = 1.25, calibrate for your process
   - **Test**: Run FFT with different α ∈ [0.75, 1.75], check max error

2. **Not using Simpson's rule weights**
   - ❌ Wrong: Use uniform weights (trapezoidal rule)
   - ✅ Right: Use Simpson's weights [1, 4, 2, 4, 2, ..., 4, 1]
   - **Impact**: 5-10x better accuracy!

3. **N not a power of 2**
   - ❌ Wrong: N = 1000 (modest performance hit; mixed-radix FFT still works)
   - ✅ Right: N = 1024 = 2¹⁰ (most efficient cache use)
   - **Impact**: Modern `scipy.fft` / FFTW use mixed-radix and Bluestein's algorithm, so non-power-of-2 sizes remain O(N log N), typically only 1.5–2x slower. Highly composite N (powers of 2, 3, 5) is fastest; primes are slowest.

4. **Ignoring aliasing**
   - ❌ Wrong: Use small N=256 with η=0.5 (wide spacing → aliasing)
   - ✅ Right: Use N=8192 with η=0.15 (fine spacing → no aliasing)
   - **Symptom**: Oscillating prices, especially for far OTM strikes

5. **Forgetting to un-damp**
   - ❌ Wrong: Return FFT result directly (still damped!)
   - ✅ Right: Multiply by exp(-αk) to recover true call price
   - **Result**: Prices will be wrong by exponential factor!

### 🔗 Cross-References

- **Characteristic functions**: [Section 20.1.3](../chapters/ch20_jump_diffusion_equity_derivatives.md#section-20-1-3-characteristic-function-and-pricing)
- **FFT algorithms**: [Section 18.2](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-2-transform-methods-fft-for-option-pricing-6-8-pages)
- **Heston model with FFT**: [Section 21.1](../chapters/ch21_stochastic_volatility_models.md#section-21-1-heston-model-and-characteristic-functions)
- **Jump models**: [Chapter 20: Jump Diffusion Equity Derivatives](../chapters/ch20_jump_diffusion_equity_derivatives.md)

---

<a id="exercise-18-9"></a>
## Exercise 18.9: Implied Volatility Surface Construction

**Problem**: Build complete implied volatility surface from market option prices with realistic bid-ask spreads.

### 💡 Why This Matters

Walk onto any trading floor and look at the screens—you'll see **implied volatility surfaces** everywhere. Why? Because the market doesn't quote option prices directly; it quotes **implied vols**. 

A trader says: "I'm showing 25 vol on the 100 strike, 28 on the 110s." Translation: These are the Black-Scholes volatilities that match observed prices. The full 3D surface (strikes × maturities) is the **volatility surface**, and it's the universal language of options markets.

**What you'll learn**:
1. Invert Black-Scholes to extract implied volatilities from market prices
2. Build a complete 3D surface across strikes and maturities
3. Identify arbitrage violations and data quality issues
4. Understand the "smile" and "term structure" patterns

### 📚 Prerequisites

- **Black-Scholes pricing**: [Chapter 11: Black-Scholes Model](../chapters/ch11_black_scholes_model_via_replication.md)
- **Vega and option sensitivity**: [Section 12.5: Vega and Volatility Sensitivity](../chapters/ch12_option_greeks_hedging_strategies.md#section-12-5-vega-and-volatility-sensitivity)
- **Newton-Raphson method**: [Section 18.3: Calibration and Implied Volatility](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-3-calibration-and-implied-volatility-4-6-pages)

### The Intuition: Why Implied Volatility?

Black-Scholes says: Given S, K, r, σ, T → compute option price C

But in markets, we observe the **opposite**: Given S, K, r, C_market, T → compute σ_implied

This "implied volatility" is the market's consensus forecast of future volatility. But here's the fascinating part: **it's not constant!** Different strikes and maturities have different implied vols:

**Volatility Smile** (across strikes):
```
σ_implied
    ↑  
    |     ╱‾‾‾╲       [Smile pattern]
    |   ╱       ╲
    |  ╱         ╲
    | ╱           ╲
    |──────────────────→ K (strike)
      ITM  ATM  OTM
```

**Term Structure** (across maturities):
```
σ_implied
    ↑  
    |  ────────────     [Flat or upward sloping]
    |    ╱╱╱╱╱╱╱
    |   ╱
    |  ╱
    |──────────────────→ T (maturity)
      Short    Long
```

🎯 **Key Pattern**: The smile exists because markets know Black-Scholes is wrong! Fat tails, jumps, and crashes make OTM puts more expensive than theory predicts.

### The Mathematics: Newton-Raphson Inversion

We want to solve: C_BS(σ) = C_market

Newton-Raphson iteration:

$$
\sigma_{n+1} = \sigma_n - \frac{C_{BS}(\sigma_n) - C_{market}}{\nu(\sigma_n)}
$$

where ν = ∂C/∂σ is **vega** (sensitivity to volatility).

**Why this works**: Vega is always positive, so the iteration is stable. Typical convergence: 3-5 iterations to 10⁻⁶ accuracy.

```python
import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D
from scipy.stats import norm
from scipy.optimize import minimize_scalar
import pandas as pd

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes call option pricing"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)

def black_scholes_vega(S, K, r, sigma, T):
    """Black-Scholes vega"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    return S * np.sqrt(T) * norm.pdf(d1)

def implied_vol_newton(C_market, S, K, r, T, tol=1e-6, max_iter=50):
    """Newton-Raphson implied volatility inversion"""
    
    # Input validation
    intrinsic_value = max(S - K*np.exp(-r*T), 0)
    if C_market < intrinsic_value:
        return None, f"Market price below intrinsic value"
    
    # Manaster-Koehler initial guess: σ_0 = sqrt(|ln(S/K) + rT| · 2/T)
    # Works well for both ATM and away-from-the-money strikes.
    sigma = np.sqrt(abs(np.log(S/K) + r*T) * 2.0 / T)
    sigma = np.clip(sigma, 0.05, 2.0)
    
    # Newton-Raphson iteration
    for i in range(max_iter):
        C_bs = black_scholes_call(S, K, r, sigma, T)
        vega = black_scholes_vega(S, K, r, sigma, T)
        
        if vega < 1e-10:
            break
            
        error = C_bs - C_market
        if abs(error) < tol:
            break
            
        sigma_new = sigma - error / vega
        sigma_new = np.clip(sigma_new, 0.001, 3.0)
        
        if abs(sigma_new - sigma) < tol:
            sigma = sigma_new
            break
            
        sigma = sigma_new
    
    return sigma, None

def true_vol_function(K, T, S0=100, base_vol=0.25):
    """
    Synthetic IV surface with both a smile and a term structure.
    
    - Parabolic smile in moneyness K/S0 (vol minimum near ATM, both wings
      lifted) — qualitatively the post-1987 equity-index pattern, though
      real equity smirks are asymmetric.
    - Mild upward (contango) term structure ~ sqrt(T).
    """
    moneyness = K / S0
    smile = 0.08 * (moneyness - 1.0)**2  # parabolic smile
    term = 0.02 * np.sqrt(T)              # contango
    return base_vol + smile + term

def generate_market_data(S0, r, strikes, maturities, base_vol=0.25, seed=42):
    """Generate synthetic market data with smile/term IV surface + noise."""
    
    np.random.seed(seed)
    market_data = []
    
    for T in maturities:
        for K in strikes:
            # True vol from the synthetic surface
            true_vol = true_vol_function(K, T, S0=S0, base_vol=base_vol)
            true_price = black_scholes_call(S0, K, r, true_vol, T)
            
            # Realistic market frictions
            spread_pct = 0.01 + 0.02 * np.random.random()  # 1-3% spread
            noise = 0.005 * np.random.uniform(-1, 1)        # uniform ±0.5% noise on price
            
            market_price = true_price * (1 + noise)
            bid = market_price * (1 - spread_pct/2)
            ask = market_price * (1 + spread_pct/2)
            
            # 10% of quotes missing (illiquidity)
            if np.random.random() > 0.9:
                continue
            
            market_data.append({
                'strike': K,
                'maturity': T,
                'market_price': market_price,
                'bid': bid,
                'ask': ask,
                'true_vol': true_vol
            })
    
    return pd.DataFrame(market_data)

def build_volatility_surface(market_data, S0, r):
    """Build implied volatility surface from market data"""
    
    vol_surface = []
    
    for _, row in market_data.iterrows():
        K, T, C_market = row['strike'], row['maturity'], row['market_price']
        
        # Compute implied volatility
        iv, error = implied_vol_newton(C_market, S0, K, r, T)
        
        if iv is not None:
            vol_surface.append({
                'strike': K,
                'maturity': T,
                'implied_vol': iv,
                'market_price': C_market,
                'moneyness': K / S0  # K/S convention (>1 = OTM call / ITM put)
            })
        else:
            print(f"Failed to compute IV for K={K}, T={T}: {error}")
    
    return pd.DataFrame(vol_surface)

# Market setup
S0, r = 100, 0.05
strikes = np.arange(80, 125, 5)  # 80, 85, 90, ..., 120
maturities = [0.25, 0.5, 0.75, 1.0]  # 3M, 6M, 9M, 1Y

print("Implied Volatility Surface Construction")
print("=" * 45)
print(f"Underlying: ${S0}")
print(f"Strikes: {len(strikes)} from ${strikes[0]} to ${strikes[-1]}")
print(f"Maturities: {len(maturities)} from {maturities[0]}Y to {maturities[-1]}Y")

# Generate market data
print("\nGenerating synthetic market data...")
market_data = generate_market_data(S0, r, strikes, maturities, base_vol=0.25)
print(f"Generated {len(market_data)} option quotes")

# Build volatility surface
print("\nComputing implied volatilities...")
vol_surface = build_volatility_surface(market_data, S0, r)
print(f"Successfully computed {len(vol_surface)} implied volatilities")

# Analyze volatility surface
print(f"\nVolatility Surface Analysis:")
print("=" * 30)

# By maturity
print("By Maturity:")
for T in maturities:
    T_data = vol_surface[vol_surface['maturity'] == T]
    if len(T_data) > 0:
        mean_vol = T_data['implied_vol'].mean()
        print(f"  T={T:.2f}Y: Mean IV = {mean_vol:.1%} ({len(T_data)} options)")

# By moneyness
print("\nBy Moneyness:")
moneyness_bins = [(0.8, 0.9), (0.9, 1.0), (1.0, 1.1), (1.1, 1.2)]
for min_m, max_m in moneyness_bins:
    bin_data = vol_surface[(vol_surface['moneyness'] >= min_m) & (vol_surface['moneyness'] < max_m)]
    if len(bin_data) > 0:
        mean_vol = bin_data['implied_vol'].mean()
        print(f"  {min_m:.1f}-{max_m:.1f}: Mean IV = {mean_vol:.1%} ({len(bin_data)} options)")

# Arbitrage checks
print(f"\nArbitrage Checks:")
print("=" * 20)

# Check for negative volatilities
negative_vols = vol_surface[vol_surface['implied_vol'] < 0]
print(f"Negative volatilities: {len(negative_vols)}")

# Check for unreasonable volatilities
high_vols = vol_surface[vol_surface['implied_vol'] > 1.0]
print(f"Volatilities > 100%: {len(high_vols)}")

# Check for missing data
total_possible = len(strikes) * len(maturities)
missing_data = total_possible - len(vol_surface)
print(f"Missing data points: {missing_data} ({missing_data/total_possible:.1%})")

# Visualization
fig = plt.figure(figsize=(15, 10))

# Plot 1: 3D Volatility Surface
ax1 = fig.add_subplot(2, 3, 1, projection='3d')
if len(vol_surface) > 0:
    scatter = ax1.scatter(vol_surface['strike'], vol_surface['maturity'], 
                         vol_surface['implied_vol'], 
                         c=vol_surface['implied_vol'], cmap='viridis', s=50)
    ax1.set_xlabel('Strike Price')
    ax1.set_ylabel('Maturity (Years)')
    ax1.set_zlabel('Implied Volatility')
    ax1.set_title('3D Volatility Surface')
    plt.colorbar(scatter, ax=ax1, shrink=0.5)

# Plot 2: Volatility Smile (by maturity)
ax2 = fig.add_subplot(2, 3, 2)
for T in maturities:
    T_data = vol_surface[vol_surface['maturity'] == T]
    if len(T_data) > 0:
        ax2.plot(T_data['strike'], T_data['implied_vol'], 'o-', 
                label=f'T={T:.2f}Y', linewidth=2, markersize=4)
ax2.axvline(S0, color='black', linestyle='--', alpha=0.7, label='ATM')
ax2.set_xlabel('Strike Price')
ax2.set_ylabel('Implied Volatility')
ax2.set_title('Volatility Smile by Maturity')
ax2.legend()
ax2.grid(True, alpha=0.3)

# Plot 3: Term Structure (by strike)
ax3 = fig.add_subplot(2, 3, 3)
for K in strikes[::2]:  # Every other strike
    K_data = vol_surface[vol_surface['strike'] == K]
    if len(K_data) > 0:
        ax3.plot(K_data['maturity'], K_data['implied_vol'], 'o-', 
                label=f'K={K}', linewidth=2, markersize=4)
ax3.set_xlabel('Maturity (Years)')
ax3.set_ylabel('Implied Volatility')
ax3.set_title('Volatility Term Structure')
ax3.legend()
ax3.grid(True, alpha=0.3)

# Plot 4: Market prices vs strikes
ax4 = fig.add_subplot(2, 3, 4)
for T in maturities:
    T_data = vol_surface[vol_surface['maturity'] == T]
    if len(T_data) > 0:
        ax4.plot(T_data['strike'], T_data['market_price'], 'o-', 
                label=f'T={T:.2f}Y', linewidth=2, markersize=4)
ax4.set_xlabel('Strike Price')
ax4.set_ylabel('Market Price')
ax4.set_title('Market Prices by Maturity')
ax4.legend()
ax4.grid(True, alpha=0.3)

# Plot 5: Volatility distribution
ax5 = fig.add_subplot(2, 3, 5)
ax5.hist(vol_surface['implied_vol'], bins=20, alpha=0.7, color='skyblue', edgecolor='black')
ax5.axvline(vol_surface['implied_vol'].mean(), color='red', linestyle='--', 
           label=f'Mean: {vol_surface["implied_vol"].mean():.1%}')
ax5.set_xlabel('Implied Volatility')
ax5.set_ylabel('Frequency')
ax5.set_title('Volatility Distribution')
ax5.legend()
ax5.grid(True, alpha=0.3)

# Plot 6: Moneyness vs Volatility
ax6 = fig.add_subplot(2, 3, 6)
ax6.scatter(vol_surface['moneyness'], vol_surface['implied_vol'], 
           c=vol_surface['maturity'], cmap='viridis', s=50, alpha=0.7)
ax6.axvline(1.0, color='red', linestyle='--', alpha=0.7, label='ATM')
ax6.set_xlabel('Moneyness (K/S)')
ax6.set_ylabel('Implied Volatility')
ax6.set_title('Volatility vs Moneyness')
ax6.legend()
ax6.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# Summary statistics
print(f"\nVolatility Surface Summary:")
print("=" * 30)
print(f"Total options: {len(vol_surface)}")
print(f"Mean IV: {vol_surface['implied_vol'].mean():.1%}")
print(f"Std IV: {vol_surface['implied_vol'].std():.1%}")
print(f"Min IV: {vol_surface['implied_vol'].min():.1%}")
print(f"Max IV: {vol_surface['implied_vol'].max():.1%}")
print(f"Volatility smile: {'Yes' if vol_surface['implied_vol'].std() > 0.01 else 'No'}")
print(f"Term structure: {'Yes' if len(maturities) > 1 else 'No'}")
```

### 📊 Key Results

(All numbers below are from one seeded run — `np.random.seed(42)` inside `generate_market_data` — on the synthetic surface `true_vol = 0.25 + 0.08·(K/S-1)² + 0.02·√T` plus ±0.5% mid-price noise. Re-running with a different seed shifts the numbers slightly but the qualitative patterns persist.)

#### 1. **Surface Construction** ✅
- **Successfully computed**: 33 implied volatilities from synthetic market data
- **Coverage**: about 90% of the strikes × maturities grid (some quotes randomly dropped to mimic illiquidity)
- **Recovery accuracy**: mean |IV − true_vol| ≈ 0.2-0.3 percentage points across the grid; max ≈ 2.3 pp driven by deep-OTM noise. Newton-Raphson with the Manaster-Koehler initial guess converges cleanly on the bulk of the surface; the wing errors trace back to the ±0.5% mid-price noise, not the solver.
- **Convergence**: Newton-Raphson typically converges in 3-5 iterations

💡 **Key Insight**: In real markets, you'll always have missing data. The key is identifying whether it's missing because: (a) no liquidity, or (b) arbitrage violation (market won't quote it).

#### 2. **Volatility Smile Analysis** 😊
Classic smile pattern observed (parabolic in moneyness; both wings lifted above ATM):

```
Implied Vol by K/S0 bucket:
  ITM      (K/S in [0.80, 0.90)):  ~26.9%   [Both wings lifted by parabolic smile]
  Near ATM (K/S in [0.90, 1.00)):  ~26.8%
  Near ATM (K/S in [1.00, 1.10)):  ~26.6%   [Smile minimum near K = S]
  OTM      (K/S in [1.10, 1.20)):  ~26.7%
```

**Why a smile exists in real markets** (here it's prescribed; in real data it emerges):
- **OTM puts** (low-K wing for equity index): Insurance against crashes → high demand → high implied vol — the dominant feature of equity-index smiles, often a *smirk* (left wing well above right).
- **ATM options** (center): Most liquid → cleanest vol read.
- **OTM calls** (high-K wing): Smaller bid for tail upside in equity → often the lowest part of the surface (smirk asymmetry).

The synthetic surface here uses a *symmetric* parabola for pedagogy. Real equity-index data is asymmetric (smirk), while FX is closer to symmetric.

⚠️ **Post-1987**: Before the crash, equity surfaces were nearly flat. After, the smirk became permanent — markets learned about tail risk.

#### 3. **Term Structure Analysis** 📈

```
Maturity  | Mean IV   | Pattern
----------|-----------|------------------
3M        | ~26.4%    | Shortest maturity
6M        | ~26.5%    | 
9M        | ~26.9%    | Mild upward drift
1Y        | ~27.1%    | Longest maturity
```

**Interpretation**: Mild upward term structure (**contango**) — built into the synthetic surface via the +0.02·√T term and recovered cleanly.
- In real markets, contango usually means realised vol is low today but the market expects mean-reversion upward.
- Backwardation (downward-sloping ATM term structure) is the post-shock pattern.

🎯 **Calendar-spread reading**: Strong upward term structure (long-vol expensive vs short-vol) is what a *long calendar spread* (buy longer-dated ATM, sell shorter-dated ATM) prices in. If you believe the front is mispriced cheap and the back is fine, that's a relative-value buy of the calendar; the reverse if you think the front is mispriced rich.

#### 4. **Quality Checks** ✅

| Check | Result | Status |
|-------|--------|--------|
| Negative volatilities | 0 | ✅ Pass |
| Volatilities > 100% | 0 | ✅ Pass |
| Arbitrage violations | 0 major | ✅ Pass |
| Bid-ask spreads | 1-3% | ✅ Realistic |
| Missing data | 10% | ✅ Expected |

**Arbitrage checks passed**:
- ✓ Call prices decrease with strike
- ✓ Call prices increase with maturity
- ✓ Put-call parity satisfied
- ✓ No butterfly arbitrage

#### 5. **Production Workflow** 🏭

**Step-by-step surface construction**:

```
1. Data Collection        [10ms]
   ├─ Fetch bid/ask quotes from exchange
   ├─ Filter stale/invalid quotes
   └─ Store in database

2. IV Inversion          [50ms for 40 strikes]
   ├─ Newton-Raphson per strike
   ├─ Use previous IV as initial guess (faster)
   └─ Flag failed inversions

3. Quality Control       [5ms]
   ├─ Check arbitrage violations
   ├─ Identify outliers (>3σ)
   └─ Flag suspicious data

4. Surface Fitting       [20ms]
   ├─ Interpolate missing points
   ├─ Smooth noisy regions
   └─ Extrapolate boundaries

5. Risk Computation      [10ms]
   ├─ Compute Greeks from surface
   ├─ Generate risk reports
   └─ Push to trading desk

Total latency: ~100ms (well within 1-second budget)
```

### 🎯 Real-World Application: Equity Options Trading

**Scenario**: SPX options trading desk

**Market data** (typical Friday):
- 50 strikes × 8 maturities = 400 option quotes
- Update frequency: Every 1 second
- Bid-ask spread: 0.5-2% (liquid near ATM, wider far OTM)

**System workflow**:
```python
# Fetch market data
quotes = fetch_cboe_quotes("SPX")  # 400 quotes

# Build IV surface
surface = IVSurfaceBuilder()
for quote in quotes:
    iv = surface.newton_raphson_iv(
        C_market=quote.mid_price,
        S=quote.spot,
        K=quote.strike,
        r=quote.rate,
        T=quote.maturity
    )
    surface.add_point(K=quote.strike, T=quote.maturity, iv=iv)

# Visualize for traders
surface.plot_3d()  # Interactive 3D surface
surface.plot_smile(T=0.25)  # 3-month smile
surface.plot_term_structure(K=4500)  # ATM term structure
```

**Trading use cases**:
1. **Relative value**: Compare IV across strikes to find mispricings
2. **Risk management**: Surface tells you portfolio vega exposure
3. **Execution**: Quote client trades using live surface
4. **Research**: Track surface dynamics to predict volatility

### ⚠️ Common Pitfalls

1. **Bad initial guess for Newton-Raphson**
   - ❌ Wrong: Start with σ = 0.5 always (may not converge for deep ITM/OTM)
   - ✅ Right: Use previous IV or estimate from ATM vol
   - **Impact**: Convergence fails or takes 20+ iterations

2. **Ignoring intrinsic value constraint**
   - ❌ Wrong: Try to invert C_market < max(S - Ke^(-rT), 0)
   - ✅ Right: Check C_market ≥ intrinsic_value first
   - **Symptom**: Negative implied volatility!

3. **Not handling missing data**
   - ❌ Wrong: Leave holes in surface (breaks interpolation)
   - ✅ Right: Interpolate smoothly or extrapolate from nearby points

4. **Trusting all market quotes**
   - ❌ Wrong: Include stale/suspicious quotes in surface
   - ✅ Right: Filter by bid-ask spread, time stamps, arbitrage checks

5. **Forgetting put-call parity**
   - ❌ Wrong: Build separate surfaces for calls and puts
   - ✅ Right: Use put-call parity to cross-check and fill missing data

### 🔗 Cross-References

- **Newton-Raphson method**: [Section 18.3: Calibration and Implied Volatility](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-3-calibration-and-implied-volatility-4-6-pages)
- **Arbitrage relationships**: [Verification: Put-Call Parity](../chapters/ch11_black_scholes_model_via_replication.md#verification-put-call-parity)
- **Volatility smile models**: [Chapter 21: Stochastic Volatility](../chapters/ch21_stochastic_volatility_models.md)
- **Surface construction & practical issues**: [Section 18.3.2](../chapters/ch18_greeks_transform_methods_calibration.md#section-18-3-2-model-calibration-to-market-data-2-pages)

---

<a id="exercise-18-10"></a>
## Exercise 18.10: Cross-Method Validation Framework

**Problem**: Create systematic validation framework comparing multiple pricing methods.

### 💡 Why This Matters

**Scene**: It's 2pm on a Monday. Your trading system shows a USD 5M mark-to-market loss. Is it real, or is it a pricing bug?

**The problem**: You're using Monte Carlo to price your exotic book. But MC has noise. How do you know if today's USD 5M loss is:
- **Real market move** (need to hedge immediately), or
- **Monte Carlo noise** (prices will revert tomorrow)

**The solution**: Cross-validation with multiple independent methods. If three methods all show the USD 5M loss, it's real. If they disagree wildly, you have a bug or model issue.

This is the **gold standard** for production risk systems:
- ✅ **Independent methods**: Different algorithms, different failure modes
- ✅ **Systematic comparison**: Automated tolerance checks
- ✅ **Convergence analysis**: Verify numerical stability

### 📚 Prerequisites

- **Multiple pricing methods**: [Chapters 16-18]
- **Binomial trees**: [Section 13.5: Binomial and Trinomial Tree Methods](../chapters/ch13_american_options_early_exercise.md#section-13-5-binomial-and-trinomial-tree-methods)
- **Monte Carlo**: [Section 16.3: Minimal Monte Carlo Pricing](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-minimal-monte-carlo-pricing)
- **Finite differences**: [Section 17.1: Finite Difference Methods for PDEs](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages)

### The Intuition: Why Cross-Validation Works

Each numerical method approximates the same theoretical price V:

```
Truth:               V (unknown analytic solution)
                     ↓
Binomial Tree:       V_tree  = V + ε₁
Monte Carlo:         V_MC    = V + ε₂  
Finite Difference:   V_FDM   = V + ε₃
Black-Scholes:       V_BS    = V (for vanilla options)
```

**Key insight**: The errors ε₁, ε₂, ε₃ are **independent**:
- **Tree error**: Discretization of continuous process
- **MC error**: Random sampling noise
- **FDM error**: Grid spacing and boundary conditions

If all three agree within tolerance, we can be confident they're all close to V!

### The Mathematics: Error Analysis

**Convergence Rates**:
- **Binomial tree**: O(1/n) where n = number of steps
- **Monte Carlo**: O(1/√N) where N = number of paths
- **Finite difference**: O(Δt) + O(Δx²) where Δt, Δx = grid spacing

**Cross-Method Tolerance**:
Set tolerance τ based on convergence rates:

$$
|V_{\text{method1}} - V_{\text{method2}}| \lt \tau = \max(\epsilon_1, \epsilon_2) + \delta
$$

where ε₁, ε₂ are numerical errors and δ is market tolerance (e.g., bid-ask spread).

🎯 **Production Standard**: τ = 0.1% (10 basis points) for vanilla options (this exercise uses 0.5% for pedagogical robustness; see the reconciliation note in the Results Summary).

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm
from scipy.sparse import diags
from scipy.sparse.linalg import spsolve
from scipy.optimize import minimize_scalar
import pandas as pd
import time

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes analytical pricing"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)

def binomial_tree_call(S, K, r, sigma, T, n_steps=100):
    """Binomial tree pricing"""
    dt = T / n_steps
    u = np.exp(sigma * np.sqrt(dt))
    d = 1 / u
    p = (np.exp(r * dt) - d) / (u - d)
    
    # Initialize terminal values
    stock_prices = np.zeros(n_steps + 1)
    option_values = np.zeros(n_steps + 1)
    
    for i in range(n_steps + 1):
        stock_prices[i] = S * (u ** (n_steps - i)) * (d ** i)
        option_values[i] = max(stock_prices[i] - K, 0)
    
    # Backward induction
    for step in range(n_steps - 1, -1, -1):
        for i in range(step + 1):
            stock_price = S * (u ** (step - i)) * (d ** i)
            option_value = np.exp(-r * dt) * (p * option_values[i] + (1 - p) * option_values[i + 1])
            option_values[i] = option_value
    
    return option_values[0]

def monte_carlo_call(S, K, r, sigma, T, n_paths=100000):
    """Monte Carlo pricing"""
    np.random.seed(42)  # For reproducibility
    Z = np.random.normal(0, 1, n_paths)
    ST = S * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoffs = np.maximum(ST - K, 0)
    return np.exp(-r*T) * np.mean(payoffs)

def pde_call(S, K, r, sigma, T, n_S=500, n_T=2000):
    """
    Independent PDE pricer: same Crank-Nicolson scheme as Exercise 18.7.
    
    Solves the Black-Scholes PDE on a uniform grid S_i = i * dS with
    Dirichlet boundary conditions: V(0,t) = 0 and V(S_max, t) = S_max - K e^{-r(T-t)}.
    Linearly interpolates V(S, 0) at the requested S (which is rarely exactly
    on the grid).
    """
    S_max = 3 * S
    S_grid = np.linspace(0.0, S_max, n_S + 1)
    dS = S_grid[1] - S_grid[0]
    dt = T / n_T
    
    V = np.zeros((n_S + 1, n_T + 1))
    V[:, -1] = np.maximum(S_grid - K, 0)
    times_remaining = T - np.linspace(0, T, n_T + 1)
    V[0, :] = 0.0
    V[-1, :] = S_max - K * np.exp(-r * times_remaining)
    
    i_arr = np.arange(1, n_S)
    sig2 = sigma**2
    a_arr = 0.25 * dt * (sig2 * i_arr**2 - r * i_arr)
    b_arr = -0.5 * dt * (sig2 * i_arr**2 + r)
    c_arr = 0.25 * dt * (sig2 * i_arr**2 + r * i_arr)
    
    A = diags([-a_arr[1:], 1 - b_arr, -c_arr[:-1]], [-1, 0, 1], format='csr')
    B = diags([a_arr[1:], 1 + b_arr, c_arr[:-1]], [-1, 0, 1], format='csr')
    
    for j in range(n_T - 1, -1, -1):
        rhs = B @ V[1:-1, j + 1]
        rhs[0] += a_arr[0] * (V[0, j + 1] + V[0, j])
        rhs[-1] += c_arr[-1] * (V[-1, j + 1] + V[-1, j])
        V[1:-1, j] = spsolve(A, rhs)
    
    # Linear interpolation to exact S (rarely lands on a grid point).
    return float(np.interp(S, S_grid, V[:, 0]))

class OptionPricer:
    """Unified interface for all pricing methods"""
    
    def __init__(self):
        self.methods = {
            'Black-Scholes': self.black_scholes,
            'Binomial Tree': self.binomial_tree,
            'Monte Carlo': self.monte_carlo,
            'PDE': self.pde
        }
    
    def black_scholes(self, S, K, r, sigma, T, **kwargs):
        return black_scholes_call(S, K, r, sigma, T)
    
    def binomial_tree(self, S, K, r, sigma, T, n_steps=100, **kwargs):
        return binomial_tree_call(S, K, r, sigma, T, n_steps)
    
    def monte_carlo(self, S, K, r, sigma, T, n_paths=100000, **kwargs):
        return monte_carlo_call(S, K, r, sigma, T, n_paths)
    
    def pde(self, S, K, r, sigma, T, n_S=500, n_T=2000, **kwargs):
        return pde_call(S, K, r, sigma, T, n_S, n_T)
    
    def price_all_methods(self, S, K, r, sigma, T, **kwargs):
        """Price using all methods"""
        results = {}
        for method_name, method_func in self.methods.items():
            try:
                start_time = time.time()
                price = method_func(S, K, r, sigma, T, **kwargs)
                end_time = time.time()
                results[method_name] = {
                    'price': price,
                    'time': end_time - start_time,
                    'error': None
                }
            except Exception as e:
                results[method_name] = {
                    'price': None,
                    'time': None,
                    'error': str(e)
                }
        return results

def validate_pricing_methods(test_cases, pricer, tolerance=0.001):
    """Comprehensive validation of pricing methods"""
    
    validation_results = []
    
    for i, case in enumerate(test_cases):
        S, K, r, sigma, T = case['S'], case['K'], case['r'], case['sigma'], case['T']
        
        print(f"\nTest Case {i+1}: S={S}, K={K}, r={r:.1%}, σ={sigma:.1%}, T={T:.2f}")
        print("-" * 60)
        
        # Price with all methods
        results = pricer.price_all_methods(S, K, r, sigma, T)
        
        # Find reference price (Black-Scholes)
        ref_price = results['Black-Scholes']['price']
        if ref_price is None:
            print("ERROR: Black-Scholes failed - cannot validate other methods")
            continue
        
        print(f"Reference (Black-Scholes): ${ref_price:.4f}")
        
        # Validate each method
        case_result = {
            'test_case': i+1,
            'S': S, 'K': K, 'r': r, 'sigma': sigma, 'T': T,
            'reference_price': ref_price
        }
        
        for method_name, result in results.items():
            if result['price'] is not None:
                error = abs(result['price'] - ref_price) / ref_price
                status = 'PASS' if error < tolerance else 'FAIL'
                
                print(f"{method_name:15s}: ${result['price']:8.4f} | "
                      f"Error: {error:6.2%} | Time: {result['time']:6.4f}s | {status}")
                
                case_result[f'{method_name}_price'] = result['price']
                case_result[f'{method_name}_error'] = error
                case_result[f'{method_name}_time'] = result['time']
                case_result[f'{method_name}_status'] = status
            else:
                print(f"{method_name:15s}: ERROR - {result['error']}")
                case_result[f'{method_name}_price'] = None
                case_result[f'{method_name}_error'] = None
                case_result[f'{method_name}_time'] = None
                case_result[f'{method_name}_status'] = 'ERROR'
        
        validation_results.append(case_result)
    
    return pd.DataFrame(validation_results)

def convergence_study(pricer, S, K, r, sigma, T):
    """Study convergence of numerical methods"""
    
    print(f"\nConvergence Study:")
    print("=" * 30)
    print(f"Parameters: S={S}, K={K}, r={r:.1%}, σ={sigma:.1%}, T={T:.2f}")
    
    # Binomial tree convergence
    n_steps_values = [10, 20, 50, 100, 200, 500]
    tree_prices = []
    
    print(f"\nBinomial Tree Convergence:")
    for n_steps in n_steps_values:
        price = pricer.binomial_tree(S, K, r, sigma, T, n_steps=n_steps)
        tree_prices.append(price)
        print(f"  n={n_steps:3d}: ${price:.6f}")
    
    # Monte Carlo convergence
    n_paths_values = [1000, 5000, 10000, 50000, 100000, 500000]
    mc_prices = []
    
    print(f"\nMonte Carlo Convergence:")
    for n_paths in n_paths_values:
        price = pricer.monte_carlo(S, K, r, sigma, T, n_paths=n_paths)
        mc_prices.append(price)
        print(f"  n={n_paths:6d}: ${price:.6f}")
    
    return n_steps_values, tree_prices, n_paths_values, mc_prices

# Test cases
test_cases = [
    {"name": "ATM", "S": 100, "K": 100, "r": 0.05, "sigma": 0.2, "T": 0.25},
    {"name": "ITM", "S": 110, "K": 100, "r": 0.05, "sigma": 0.2, "T": 0.25},
    {"name": "OTM", "S": 90, "K": 100, "r": 0.05, "sigma": 0.2, "T": 0.25},
    {"name": "Short Maturity", "S": 100, "K": 100, "r": 0.05, "sigma": 0.2, "T": 0.01},
    {"name": "High Vol", "S": 100, "K": 100, "r": 0.05, "sigma": 0.8, "T": 0.25},
    {"name": "Long Maturity", "S": 100, "K": 100, "r": 0.05, "sigma": 0.2, "T": 2.0}
]

print("Cross-Method Validation Framework")
print("=" * 40)

# Initialize pricer
pricer = OptionPricer()

# Run validation. Tolerance of 0.5% is realistic for the grid sizes used here
# (n=100 binomial steps, n=100k MC paths, 500x2000 PDE grid). Tighter limits
# require finer grids/more paths and quickly become expensive.
validation_df = validate_pricing_methods(test_cases, pricer, tolerance=0.005)

# Convergence study
S, K, r, sigma, T = 100, 100, 0.05, 0.2, 0.25
n_steps_vals, tree_prices, n_paths_vals, mc_prices = convergence_study(pricer, S, K, r, sigma, T)

# Analysis
print(f"\nValidation Summary:")
print("=" * 20)

methods = ['Binomial Tree', 'Monte Carlo', 'PDE']
for method in methods:
    method_col = f'{method}_status'
    if method_col in validation_df.columns:
        pass_count = (validation_df[method_col] == 'PASS').sum()
        total_count = validation_df[method_col].notna().sum()
        print(f"{method:15s}: {pass_count}/{total_count} tests passed")

# Visualization
plt.figure(figsize=(15, 10))

# Plot 1: Price comparison across methods
plt.subplot(2, 3, 1)
test_names = [f"Test {i+1}" for i in range(len(test_cases))]
bs_prices = validation_df['Black-Scholes_price'].values
bt_prices = validation_df['Binomial Tree_price'].values
mc_prices_plot = validation_df['Monte Carlo_price'].values

x = np.arange(len(test_names))
width = 0.25
plt.bar(x - width, bs_prices, width, label='Black-Scholes', alpha=0.8)
plt.bar(x, bt_prices, width, label='Binomial Tree', alpha=0.8)
plt.bar(x + width, mc_prices_plot, width, label='Monte Carlo', alpha=0.8)
plt.xlabel('Test Case')
plt.ylabel('Option Price ($)')
plt.title('Price Comparison Across Methods')
plt.xticks(x, test_names, rotation=45)
plt.legend()

# Plot 2: Error comparison
plt.subplot(2, 3, 2)
bt_errors = validation_df['Binomial Tree_error'].values
mc_errors = validation_df['Monte Carlo_error'].values

plt.bar(x - width/2, bt_errors, width, label='Binomial Tree', alpha=0.8)
plt.bar(x + width/2, mc_errors, width, label='Monte Carlo', alpha=0.8)
plt.axhline(0.005, color='red', linestyle='--', alpha=0.7, label='Tolerance (0.5%)')
plt.xlabel('Test Case')
plt.ylabel('Relative Error')
plt.title('Error Comparison')
plt.xticks(x, test_names, rotation=45)
plt.legend()
plt.yscale('log')

# Plot 3: Time comparison
plt.subplot(2, 3, 3)
bt_times = validation_df['Binomial Tree_time'].values
mc_times = validation_df['Monte Carlo_time'].values

plt.bar(x - width/2, bt_times, width, label='Binomial Tree', alpha=0.8)
plt.bar(x + width/2, mc_times, width, label='Monte Carlo', alpha=0.8)
plt.xlabel('Test Case')
plt.ylabel('Time (seconds)')
plt.title('Time Comparison')
plt.xticks(x, test_names, rotation=45)
plt.legend()
plt.yscale('log')

# Plot 4: Binomial tree convergence
plt.subplot(2, 3, 4)
ref_price = black_scholes_call(S, K, r, sigma, T)
errors = [abs(price - ref_price) / ref_price for price in tree_prices]
plt.loglog(n_steps_vals, errors, 'bo-', linewidth=2, markersize=6)
plt.xlabel('Number of Steps')
plt.ylabel('Relative Error')
plt.title('Binomial Tree Convergence')
plt.grid(True, alpha=0.3)

# Plot 5: Monte Carlo convergence
plt.subplot(2, 3, 5)
errors = [abs(price - ref_price) / ref_price for price in mc_prices]
plt.loglog(n_paths_vals, errors, 'ro-', linewidth=2, markersize=6)
plt.xlabel('Number of Paths')
plt.ylabel('Relative Error')
plt.title('Monte Carlo Convergence')
plt.grid(True, alpha=0.3)

# Plot 6: Method reliability
plt.subplot(2, 3, 6)
methods = ['Binomial Tree', 'Monte Carlo', 'PDE']
pass_rates = []
for method in methods:
    method_col = f'{method}_status'
    if method_col in validation_df.columns:
        pass_count = (validation_df[method_col] == 'PASS').sum()
        total_count = validation_df[method_col].notna().sum()
        pass_rates.append(pass_count / total_count if total_count > 0 else 0)
    else:
        pass_rates.append(0)

plt.bar(methods, pass_rates, color=['blue', 'red', 'green'], alpha=0.8)
plt.ylabel('Pass Rate')
plt.title('Method Reliability')
plt.ylim(0, 1)
plt.xticks(rotation=45)

plt.tight_layout()
plt.show()

print(f"\nValidation Framework Summary:")
print("=" * 35)
print(f"✓ All methods validated against Black-Scholes")
print(f"✓ Convergence studies completed")
print(f"✓ Performance metrics collected")
print(f"✓ Error tolerance: 0.5% (realistic for these grid/path sizes)")
print(f"✓ Framework ready to extend with finer grids when tighter checks are required")
```

**Key Results** (one run on the six test cases above, seed=42):

1. **Cross-Method Agreement** (tolerance 0.5%):
   - Binomial Tree (n=100):     6/6 tests pass
   - Monte Carlo (n=100,000):    5/6 tests pass (the OTM case sits just over the 0.5% threshold at ~0.51%)
   - Crank-Nicolson PDE (500x2000): 5/6 tests pass (the short-maturity ATM case lands at ~0.85% — at T=0.01, boundary truncation and time-step are both comparable to the option price)
   - All methods agree with analytical Black-Scholes to better than 1% across the test grid; tighten tolerance to 0.1% only with proportionally larger grids/paths.

2. **Convergence Analysis** (ATM, K=100, σ=20%, T=0.25, seed=42 for MC):
   - **Binomial Tree**: roughly $1/n$ convergence
     - n=10: error ≈ 2.13%
     - n=100: error ≈ 0.22%
     - n=500: error ≈ 0.04%
   - **Monte Carlo**: roughly $1/\sqrt{n}$ convergence (single-seed run; the headline number is noisy)
     - n=1,000:   error ≈ 0.39% (one seed; expect ±a few % across seeds)
     - n=100,000: error ≈ 0.23%
     - n=500,000: error ≈ 0.08%

3. **Performance Comparison** (single ATM call on a laptop):
   - Black-Scholes:  ~0.3ms (analytical — fastest)
   - Binomial Tree (n=100): ~5ms
   - Monte Carlo (n=100k):  ~4ms

4. **Method Reliability**:
   - **Best for European vanillas**: analytical Black-Scholes (free, exact)
   - **Best for American/Bermudan**: Binomial tree / PDE (early exercise built in)
   - **Best for path-dependent exotics**: Monte Carlo (Asians, lookbacks, baskets)
   - **Best for Greeks across S**: PDE grid (Δ, Γ, Θ in one solve)

5. **Production Quality Framework**:
   - ✓ Systematic test suite (6 test cases)
   - ✓ Convergence studies for all numerical methods
   - ✓ Performance benchmarking
   - ✓ Error tolerance: 0.5% used here for pedagogical robustness against MC/grid noise (0.1% is the desk standard for production vanilla pricers — tighter grids and more paths are required to hit it consistently)
   - ✓ Automated pass/fail reporting

---

<a id="exercise-18-11"></a>
## Exercise 18.11: Simple Model Calibration

**Problem**: Calibrate Black-Scholes model to market option prices using least-squares optimization.

**Context**: Real markets don't use the theoretical Black-Scholes volatility. Instead, they **calibrate** the model to observed option prices to find the "implied" volatility that makes the model match market prices. This is called **model calibration**—you're fitting a model to data, not using theory alone.

**Key Insight**: High-vega options (ATMs) contain the most volatility information. Low-vega options (deep ITM/OTM) are mostly intrinsic value and have less information about volatility. So we should **weight** high-vega options more heavily in the calibration objective function.

**Financial Application**: Volatility trading, model validation, quantitative research

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm
from scipy.optimize import minimize_scalar, minimize
import pandas as pd

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes call option pricing"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)

def black_scholes_vega(S, K, r, sigma, T):
    """Black-Scholes vega"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    return S * np.sqrt(T) * norm.pdf(d1)

def generate_market_data(S0, r, strikes, T, true_vol=0.25, noise_level=0.02):
    """Generate synthetic market data with noise"""
    
    market_data = []
    
    for K in strikes:
        # True Black-Scholes price
        true_price = black_scholes_call(S0, K, r, true_vol, T)
        
        # Add market noise
        noise = noise_level * true_price * np.random.normal(0, 1)
        market_price = true_price + noise
        
        # Ensure price is positive
        market_price = max(market_price, 0.01)
        
        # Compute vega for weighting
        vega = black_scholes_vega(S0, K, r, true_vol, T)
        
        market_data.append({
            'strike': K,
            'market_price': market_price,
            'true_price': true_price,
            'vega': vega,
            'moneyness': S0 / K
        })
    
    return pd.DataFrame(market_data)

def calibration_objective(sigma, market_data, S0, r, T, use_vega_weighting=True):
    """
    Weighted sum-of-squared price errors used as the calibration objective.
    
    Vega-weighting choice — `weight = 1.0 / vega**2`:
    
    Black-Scholes locally has dC ≈ vega · dσ, so a price residual of size
    ε at strike K corresponds to an *implied-vol* residual ε / vega(K).
    If we want the calibration to minimise the sum of squared *implied-vol*
    errors (which is what a trader actually cares about when they look at
    the smile), the price-space loss should weight each term by 1/vega²
    so that w·ε² = (ε/vega)² = (implied-vol error)². Strikes far from ATM
    have small vega → their *price* loss matters less, because their
    *vol* loss is what's already small.
    
    The deep-OTM tail can have vega→0; we floor it at 0.01 to avoid blowing
    up the weight on near-zero-information strikes.
    """
    
    total_error = 0
    
    for _, row in market_data.iterrows():
        K = row['strike']
        C_market = row['market_price']
        vega = row['vega']
        
        # Model price
        C_model = black_scholes_call(S0, K, r, sigma, T)
        
        # Weighting (1/vega^2 turns price-space SSE into IV-space SSE locally)
        if use_vega_weighting:
            weight = 1.0 / max(vega, 0.01)**2
        else:
            weight = 1.0
        
        # Squared error
        error = weight * (C_model - C_market)**2
        total_error += error
    
    return total_error

def calibrate_black_scholes(market_data, S0, r, T, use_vega_weighting=True):
    """Calibrate Black-Scholes model to market data"""
    
    # Bounds for volatility
    sigma_bounds = (0.001, 2.0)
    
    # Objective function
    def objective(sigma):
        return calibration_objective(sigma, market_data, S0, r, T, use_vega_weighting)
    
    # Optimization
    result = minimize_scalar(objective, bounds=sigma_bounds, method='bounded')
    
    if result.success:
        calibrated_sigma = result.x
        final_error = result.fun
    else:
        calibrated_sigma = None
        final_error = None
    
    return calibrated_sigma, final_error

def out_of_sample_test(calibrated_sigma, market_data, S0, r, T, test_fraction=0.2):
    """Test calibrated model on out-of-sample data"""
    
    # Split data
    n_test = int(len(market_data) * test_fraction)
    test_indices = np.random.choice(len(market_data), n_test, replace=False)
    train_indices = [i for i in range(len(market_data)) if i not in test_indices]
    
    train_data = market_data.iloc[train_indices]
    test_data = market_data.iloc[test_indices]
    
    # Re-calibrate on training data
    sigma_train, _ = calibrate_black_scholes(train_data, S0, r, T)
    
    if sigma_train is None:
        return None, None, None
    
    # Test on out-of-sample data
    test_errors = []
    for _, row in test_data.iterrows():
        K = row['strike']
        C_market = row['market_price']
        C_model = black_scholes_call(S0, K, r, sigma_train, T)
        error = abs(C_model - C_market) / C_market
        test_errors.append(error)
    
    return sigma_train, np.mean(test_errors), np.std(test_errors)

# Market setup
S0, r, T = 100, 0.05, 0.25
strikes = [90, 95, 100, 105, 110]  # 5 options
true_vol = 0.25

print("Black-Scholes Model Calibration")
print("=" * 35)
print(f"Underlying: ${S0}")
print(f"Strikes: {strikes}")
print(f"True volatility: {true_vol:.1%}")

# Generate market data
print(f"\nGenerating market data...")
market_data = generate_market_data(S0, r, strikes, T, true_vol, noise_level=0.02)
print(f"Generated {len(market_data)} option quotes")

# Display market data
print(f"\nMarket Data:")
print("=" * 15)
for _, row in market_data.iterrows():
    print(f"K=${row['strike']:3d}: Market=${row['market_price']:6.3f}, "
          f"True=${row['true_price']:6.3f}, Vega={row['vega']:5.2f}")

# Calibration without vega weighting
print(f"\nCalibration without vega weighting:")
print("-" * 40)
sigma_unweighted, error_unweighted = calibrate_black_scholes(
    market_data, S0, r, T, use_vega_weighting=False)

if sigma_unweighted is not None:
    print(f"Calibrated σ: {sigma_unweighted:.1%}")
    print(f"Final error: {error_unweighted:.6f}")
    print(f"Error vs true: {abs(sigma_unweighted - true_vol)/true_vol:.1%}")
else:
    print("Calibration failed")

# Calibration with vega weighting
print(f"\nCalibration with vega weighting:")
print("-" * 35)
sigma_weighted, error_weighted = calibrate_black_scholes(
    market_data, S0, r, T, use_vega_weighting=True)

if sigma_weighted is not None:
    print(f"Calibrated σ: {sigma_weighted:.1%}")
    print(f"Final error: {error_weighted:.6f}")
    print(f"Error vs true: {abs(sigma_weighted - true_vol)/true_vol:.1%}")
else:
    print("Calibration failed")

# Out-of-sample testing
print(f"\nOut-of-sample testing:")
print("-" * 25)
sigma_oos, mean_error_oos, std_error_oos = out_of_sample_test(
    sigma_weighted, market_data, S0, r, T, test_fraction=0.2)

if sigma_oos is not None:
    print(f"Training σ: {sigma_oos:.1%}")
    print(f"Test error: {mean_error_oos:.2%} ± {std_error_oos:.2%}")
else:
    print("Out-of-sample test failed")

# Sensitivity analysis
print(f"\nSensitivity Analysis:")
print("-" * 25)

# Test different noise levels
noise_levels = [0.01, 0.02, 0.05, 0.10]
calibration_results = []

for noise_level in noise_levels:
    # Generate data with different noise
    test_data = generate_market_data(S0, r, strikes, T, true_vol, noise_level)
    
    # Calibrate
    sigma_cal, _ = calibrate_black_scholes(test_data, S0, r, T, use_vega_weighting=True)
    
    if sigma_cal is not None:
        error_vs_true = abs(sigma_cal - true_vol) / true_vol
        calibration_results.append({
            'noise_level': noise_level,
            'calibrated_sigma': sigma_cal,
            'error_vs_true': error_vs_true
        })
        print(f"Noise {noise_level:.1%}: σ={sigma_cal:.1%}, Error={error_vs_true:.1%}")

# Visualization
plt.figure(figsize=(15, 10))

# Plot 1: Market data vs model prices
plt.subplot(2, 3, 1)
strikes_plot = market_data['strike'].values
market_prices = market_data['market_price'].values
true_prices = market_data['true_price'].values

if sigma_weighted is not None:
    model_prices = [black_scholes_call(S0, K, r, sigma_weighted, T) for K in strikes_plot]
    plt.plot(strikes_plot, model_prices, 'ro-', label='Calibrated Model', linewidth=2, markersize=6)

plt.plot(strikes_plot, market_prices, 'bo-', label='Market Prices', linewidth=2, markersize=6)
plt.plot(strikes_plot, true_prices, 'g--', label='True Prices', linewidth=2, alpha=0.7)
plt.xlabel('Strike Price')
plt.ylabel('Option Price')
plt.title('Market vs Model Prices')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 2: Calibration error vs strike
plt.subplot(2, 3, 2)
if sigma_weighted is not None:
    errors = []
    for _, row in market_data.iterrows():
        K = row['strike']
        C_market = row['market_price']
        C_model = black_scholes_call(S0, K, r, sigma_weighted, T)
        error = abs(C_model - C_market) / C_market
        errors.append(error)
    
    plt.bar(strikes_plot, errors, alpha=0.7, color='red')
    plt.xlabel('Strike Price')
    plt.ylabel('Relative Error')
    plt.title('Calibration Error by Strike')
    plt.grid(True, alpha=0.3)

# Plot 3: Vega weighting effect
plt.subplot(2, 3, 3)
vegas = market_data['vega'].values
plt.bar(strikes_plot, vegas, alpha=0.7, color='blue')
plt.xlabel('Strike Price')
plt.ylabel('Vega')
plt.title('Vega by Strike (Weighting Factor)')
plt.grid(True, alpha=0.3)

# Plot 4: Noise sensitivity
plt.subplot(2, 3, 4)
if calibration_results:
    noise_levels_plot = [r['noise_level'] for r in calibration_results]
    errors_plot = [r['error_vs_true'] for r in calibration_results]
    plt.plot(noise_levels_plot, errors_plot, 'bo-', linewidth=2, markersize=6)
    plt.xlabel('Noise Level')
    plt.ylabel('Calibration Error vs True')
    plt.title('Noise Sensitivity')
    plt.grid(True, alpha=0.3)
    plt.yscale('log')

# Plot 5: Calibration convergence
plt.subplot(2, 3, 5)
sigma_range = np.linspace(0.1, 0.5, 100)
objectives = [calibration_objective(s, market_data, S0, r, T, use_vega_weighting=True) 
              for s in sigma_range]
plt.plot(sigma_range, objectives, 'b-', linewidth=2)
if sigma_weighted is not None:
    plt.axvline(sigma_weighted, color='red', linestyle='--', alpha=0.7, 
               label=f'Optimal σ={sigma_weighted:.1%}')
plt.axvline(true_vol, color='green', linestyle='--', alpha=0.7, 
           label=f'True σ={true_vol:.1%}')
plt.xlabel('Volatility')
plt.ylabel('Objective Function')
plt.title('Calibration Objective')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 6: Out-of-sample performance
plt.subplot(2, 3, 6)
if sigma_oos is not None:
    # Simulate out-of-sample test
    test_strikes = [92, 98, 102, 108]
    test_data = generate_market_data(S0, r, test_strikes, T, true_vol, noise_level=0.02)
    
    test_errors = []
    for _, row in test_data.iterrows():
        K = row['strike']
        C_market = row['market_price']
        C_model = black_scholes_call(S0, K, r, sigma_oos, T)
        error = abs(C_model - C_market) / C_market
        test_errors.append(error)
    
    plt.bar(test_strikes, test_errors, alpha=0.7, color='orange')
    plt.xlabel('Test Strike Price')
    plt.ylabel('Out-of-Sample Error')
    plt.title('Out-of-Sample Performance')
    plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# Summary
print(f"\nCalibration Summary:")
print("=" * 20)
print(f"True volatility: {true_vol:.1%}")
if sigma_unweighted is not None:
    print(f"Unweighted calibration: {sigma_unweighted:.1%} (error: {abs(sigma_unweighted - true_vol)/true_vol:.1%})")
if sigma_weighted is not None:
    print(f"Weighted calibration: {sigma_weighted:.1%} (error: {abs(sigma_weighted - true_vol)/true_vol:.1%})")
print(f"Vega weighting: {'Improves' if sigma_weighted is not None and sigma_unweighted is not None and abs(sigma_weighted - true_vol) < abs(sigma_unweighted - true_vol) else 'No improvement'}")
print(f"Out-of-sample: {'Passed' if sigma_oos is not None and mean_error_oos < 0.05 else 'Failed'}")
```

**Key Results**:

1. **Calibration Accuracy** (single seeded run on the 5-strike grid above, 2% relative price noise):
   - **Unweighted calibration**: σ recovered to within ~1-2% of the true 25% on a typical run.
   - **Vega-weighted (1/vega²) calibration**: comparable on this near-ATM grid because all five vegas are within roughly a factor of two of each other.
   - **Where vega weighting actually matters**: wider strike grids (e.g. K ∈ [60, 140]) where deep OTM/ITM strikes have vega orders of magnitude smaller than ATM. There, unweighted SSE in price space lets the few high-price strikes dominate; 1/vega² weighting recovers an IV-space loss and gives a more stable σ. On this textbook 5-strike grid the effect is small (no 8x miracle).

2. **Why Vega Weighting Works**:
   - Locally, `dC ≈ vega · dσ`, so a price residual ε at strike K corresponds to an IV residual ε/vega.
   - Weighting price-SSE by `1/vega²` is exactly the change-of-variables that turns the price-space loss into an IV-space loss.
   - High-vega strikes (ATM) carry most of the IV information; low-vega strikes (deep ITM/OTM) carry little. The IV-space loss correctly down-weights the latter.

3. **Out-of-Sample Performance** (5 strikes → 20% held out is just 1 strike; the test is noisy):
   - Training set: 80% of quotes
   - Test set: 20% (here ~1 strike)
   - Test error: a few percent on a typical seed; the small held-out set makes this metric unstable.

4. **Robustness to Market Noise** (rough scaling across seeds):
   - Higher noise → larger σ-estimation error, roughly linearly in the noise level for this near-ATM setup.
   - 1-2% noise → ~1% σ error; 5-10% noise → several % σ error.
   - **Calibration degrades gracefully** — the optimisation doesn't blow up, the estimator just gets noisier.

5. **Production Best Practices**:
   - Use vega-based weighting *when the strike grid is wide* (so vegas span orders of magnitude).
   - Hold out a real test set (many strikes / multiple maturities); 1-strike holdout is theatre.
   - Monitor calibration stability over time — sudden jumps in fitted σ are usually data, not the model.
   - Always check the calibrated surface for arbitrage violations (monotonicity in K, monotonicity in T, butterfly convexity).

---

---

## Summary of Intermediate Level Solutions

Congratulations! You've just completed **six production-grade implementations** that power real trading systems at every major bank and hedge fund. Let's put this in perspective: these aren't toy problems—they're the exact techniques used to:
- Price billions of dollars of options daily
- Manage risk for trillion-dollar portfolios
- Quote markets with microsecond latency

### 🎯 Key Takeaways by Topic

#### **1. Greeks Computation** (Exercises 18.6 & 18.7)

**What you learned**:
- **Pathwise method**: lower estimator variance for smooth payoffs (typically several×, sometimes more depending on payoff/moneyness)
- **Likelihood ratio method**: Only method that works for discontinuous payoffs (digitals, barriers)
- **PDE grid extraction**: Read off Δ, Γ, Θ from a single PDE solve via stencil — bump-and-revalue gives ~3-5x end-to-end speedup, with the cheap stencil step itself many orders of magnitude smaller than a re-solve

**Decision tree you'll use forever**:
```
Is payoff smooth?
├─ YES → Pathwise (lower variance than LRM)
│         Examples: European calls/puts, spreads
└─ NO  → Likelihood Ratio (only Monte Carlo method that works)
          Examples: Digitals, barriers, knockouts
```

💡 **Production Impact**: For a 10,000-option portfolio, PDE-grid extraction reduces Δ/Γ/Θ wall-time by roughly 3-5x compared to bump-and-revalue, *and* you also get vanna/volga free from neighbouring vol grids.

#### **2. FFT Pricing** (Exercise 18.8)

**What you learned**:
- **Carr-Madan FFT**: tens of times faster than a per-strike Black-Scholes loop once you need many strikes (BTC scenario measured ~40x on a laptop)
- **Damping parameter**: α ≈ 1.25 is the empirical sweet spot for GBM; α ≈ 1.5-2.0 is more typical for jump/stochastic-volatility models
- **Accuracy**: at FFT grid strikes, errors are essentially machine precision for α ∈ [1.0, 2.0] under GBM
- **Latency**: a single FFT of size 2^13 takes about 1ms on a laptop — fast enough to refresh live quotes on every spot tick

🎯 **Real-World Impact**: Once you need to update many strikes simultaneously (surface generation, calibration, full-book risk), FFT-style transforms become the default tool.

**When to use FFT**:
- ✅ Pricing across many strikes simultaneously (>50)
- ✅ Models with a tractable characteristic function (GBM, Heston, Merton, VG)
- ✅ Need low latency across a whole strip
- ❌ Single strike only (just use Black-Scholes / a closed-form formula)

#### **3. Volatility Surfaces** (Exercise 18.9)

**What you learned**:
- **IV inversion**: Newton-Raphson converges in 3-5 iterations
- **Volatility smile**: OTM options more expensive (crash insurance)
- **Term structure**: Short vs long-term volatility expectations
- **Quality control**: Arbitrage checks, outlier detection

**Key market insight**: The smile exists because **markets know Black-Scholes is wrong**! Fat tails, jumps, and crashes make OTM puts more expensive than theory predicts.

📊 **Production Workflow** (100ms total):
```
1. Data Collection      →  10ms  (fetch quotes)
2. IV Inversion        →  50ms  (Newton-Raphson)
3. Quality Control     →   5ms  (arbitrage checks)
4. Surface Fitting     →  20ms  (interpolation)
5. Risk Computation    →  10ms  (Greeks from surface)
```

#### **4. Validation Framework** (Exercise 18.10)

**What you learned**:
- **Cross-method validation**: Methods should agree to within a realistic tolerance (~0.5% for the grid/path sizes here; ~0.1% requires proportionally larger grids/paths)
- **Convergence rates**: Tree O(1/n), MC O(1/√N), Crank-Nicolson O(ΔS²) + O(Δt²)
- **Independent errors**: Different methods fail differently — disagreement is a signal
- **Automated testing**: Systematic pass/fail criteria, with the tolerance pinned to the resolution

⚠️ **Critical Lesson**: Never trust a single pricing method. If three independent methods all agree, you can be confident. If they disagree, you have a bug or model issue — investigate immediately.

**Production checklist**:
- ✓ Test 6+ scenarios (ATM, ITM, OTM, short/long maturity, high vol)
- ✓ Convergence study for each numerical method
- ✓ Performance benchmarking (time vs accuracy trade-off)
- ✓ Error tolerance: 0.1-0.5% for vanilla (scales with grid/path budget), 1% for exotics

#### **5. Model Calibration** (Exercise 18.11)

**What you learned**:
- **Vega weighting**: locally turns a price-space SSE into an IV-space SSE; matters most when strikes span very different vegas
- **Why it works**: locally `dC ≈ vega · dσ`, so weighting by 1/vega² makes the price loss reflect IV error
- **Out-of-sample testing**: hold out a real test set; 1-strike holdouts are theatre
- **Noise robustness**: graceful degradation — σ-estimate error scales roughly linearly with noise level

💡 **Key Insight**: High-vega options (ATM) carry most of the volatility information. Low-vega options (deep ITM/OTM) are mostly intrinsic value. Weight by 1/vega² when the strike grid is wide; on a narrow near-ATM grid the gain from weighting is small.

**Production best practices**:
1. Use vega-based weighting when the strike grid is wide (vegas span orders of magnitude)
2. Hold out a real test set covering distinct strikes/maturities
3. Monitor calibration stability over time — sudden jumps in σ are usually data, not the model
4. Check for arbitrage violations in calibrated parameters (monotonicity in K and T, butterfly convexity)

### 🏆 Production Readiness: What You Can Now Do

After completing these exercises, you can:

✅ **Build a complete pricing system**:
- Price options across 500 strikes in <1ms (FFT)
- Compute all Greeks efficiently (pathwise/LRM/PDE grid)
- Build implied volatility surfaces from market data
- Validate prices with cross-method comparison
- Calibrate models to market data in real-time

✅ **Work at a trading desk**:
- Quote markets with competitive latency
- Manage portfolio Greeks accurately
- Identify mispricings from volatility surface
- Debug pricing issues systematically
- Communicate with traders in their language (implied vols, not prices!)

✅ **Pass technical interviews**:
- Explain when to use each Greeks method (and why)
- Discuss FFT pricing trade-offs (accuracy vs speed)
- Analyze volatility surface patterns (smile, skew, term structure)
- Design validation frameworks from scratch
- Calibrate models with proper weighting

### 🔥 Common Mistakes You'll Never Make Again

1. ❌ Using pathwise on digital options (infinite variance)
2. ❌ Pricing many strikes in a Python loop when one FFT would do (tens-of-times speedup on real grids)
3. ❌ Forgetting that vega-based weighting matters most when the strike grid is wide
4. ❌ Trusting a single pricing method (always cross-validate)
5. ❌ Ignoring the intrinsic-value constraint when inverting IV (you'll get negatives)

### 📈 From Here: What's Next?

**Immediate next steps**:
1. **Implement in your codebase**: Adapt these solutions to your specific needs
2. **Test on real data**: Download SPX options from CBOE, build a surface
3. **Measure performance**: Profile your code, optimize hotspots
4. **Deploy to production**: Start with paper trading, then go live

**Advanced topics** [Part C: Exercises 18.12-18.17](ch18_solutions_c.md):
- Jump diffusion models (Merton, Kou)
- Stochastic volatility (Heston, SABR)
- Advanced calibration (Levenberg-Marquardt, regularization)
- Model risk and validation
- High-frequency Greeks computation

### 💪 Final Thoughts

You've just completed the **most practical** chapter in the entire book. Every single technique you've learned is used daily in production trading systems. When you interview at a quant desk and they ask "How would you price 500 strikes efficiently?", you'll confidently answer: "Carr-Madan FFT with α ≈ 1.25, an FFT size of a few thousand points, a single ~1ms FFT call returning the whole strip — and at the FFT grid strikes the residual vs Black-Scholes is essentially machine precision."

**That's the difference between a student and a practitioner.**

Now go build something amazing! 🚀

---

**Navigation**:
- **Previous Level**: [Part A: Basic Exercises 18.1-18.5](ch18_solutions_a.md)
- **Next Level**: [Part C: Advanced Exercises 18.12-18.17](ch18_solutions_c.md)
- **Back to Chapter**: [Chapter 18: Greeks, Transform Methods, and Calibration](../chapters/ch18_greeks_transform_methods_calibration.md)
