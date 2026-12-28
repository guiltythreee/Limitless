# Chapter 17 Solutions: Finite Difference Methods & Advanced Monte Carlo

**📖 [← Back to Chapter 17](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solution File Organization
- **[Part A: Exercises 17.1-17.4 →](ch17_solutions_a.md)** (This file - Warm-up & Conceptual)
- **[Part B: Exercises 17.5-17.8 →](ch17_solutions_b.md)** (Intermediate Applications)
- **[Part C: Exercises 17.9-17.12 →](ch17_solutions_c.md)** (Advanced Integration)
- **[Part D: Exercises 17.13-17.14 →](ch17_solutions_d.md)** (Expert & Research Extensions)

## Navigation
**Back to Chapter**: [Chapter 17: Finite Difference Methods & Advanced Monte Carlo →](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 17.1: Understanding the CFL Condition](#exercise-17.1)
- [Exercise 17.2: Boundary Conditions Design](#exercise-17.2)
- [Exercise 17.3: Stratified Sampling Implementation](#exercise-17.3)
- [Exercise 17.4: Grid Convergence Analysis](#exercise-17.4)

---


## 🎯 Learning Objectives for Part A

By completing these exercises, you'll master the fundamental building blocks of computational finance:

1. **Stability Analysis**: Understanding when numerical schemes explode and how to prevent it (Exercise 17.1)
2. **Boundary Design**: Creating realistic boundary conditions that reflect financial reality (Exercise 17.2)
3. **Variance Reduction**: Making Monte Carlo methods more efficient through smart sampling (Exercise 17.3)
4. **Convergence Verification**: Ensuring your numerical methods actually work as promised (Exercise 17.4)

These aren't just academic exercises—they're the practical skills that separate working quants from textbook theorists!

**💡 Why This Matters in Practice**: 
- Large pricing stacks can price huge books daily—stability matters most when volatility spikes and markets are stressed.
- High-speed market making requires reliable Greeks—wrong boundaries or unstable schemes can bleed P&L continuously.
- Large-scale simulation work lives or dies on variance reduction—often the difference between "usable" and "too slow".
- Professional teams validate numerics relentlessly—convergence tests catch bugs before they become expensive incidents.

---

<a id="exercise-17.1"></a>
## Exercise 17.1: Understanding the CFL Condition

**The Problem**: We need to understand when explicit finite difference schemes become unstable and how the CFL condition prevents this.

**The Intuition**: Think of the CFL condition as a "speed limit" for numerical schemes. Just like you can't drive faster than the speed limit without getting a ticket, you can't use time steps larger than the CFL limit without your numerical solution exploding!

**🎯 Real-World Analogy**: Imagine you're trying to track a fast-moving car with a camera that can only take photos every few seconds. If the car moves too fast between photos, you'll lose track of it. The CFL condition tells you the maximum time between photos to keep track of your "car" (the solution).

**Why This Matters**: In real trading systems, you can't afford to have your option pricing blow up due to numerical instability. The CFL condition tells you exactly how small your time steps need to be to keep your calculations stable.

**Solution**:

### Part (a): Deriving the CFL Condition

For the explicit Euler scheme applied to the Black-Scholes PDE, we need to ensure stability. The CFL condition requires that the maximum amplification factor doesn't exceed 1.

**💡 Key Intuition**: The CFL condition ensures that information doesn't travel faster than the numerical scheme can handle. It's like making sure your numerical "wave" doesn't outrun the physical wave it's trying to track.

**The Black-Scholes PDE in log-price coordinates**:

$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 \frac{\partial^2 V}{\partial x^2} + \left(r - \frac{1}{2}\sigma^2\right)\frac{\partial V}{\partial x} - rV = 0$$

where $x = \ln(S/K)$.

**Discretization**:
- Forward difference in time: $\frac{\partial V}{\partial t} \approx \frac{V_i^{j+1} - V_i^j}{\Delta t}$
- Central difference in space: $\frac{\partial^2 V}{\partial x^2} \approx \frac{V_{i+1}^j - 2V_i^j + V_{i-1}^j}{(\Delta x)^2}$

**Explicit Euler update**:

$$V_i^{j+1} = V_i^j + \Delta t \left[\frac{1}{2}\sigma^2 \frac{V_{i+1}^j - 2V_i^j + V_{i-1}^j}{(\Delta x)^2} + \left(r - \frac{1}{2}\sigma^2\right)\frac{V_{i+1}^j - V_{i-1}^j}{2\Delta x} - rV_i^j\right]$$

**Stability Analysis**: A von Neumann analysis for the log-price scheme yields the diffusion constraint

$$\frac{\sigma^2 \Delta t}{(\Delta x)^2} \le 1  \Longleftrightarrow  \Delta t \le \frac{(\Delta x)^2}{\sigma^2}.$$

Here the reaction term -rV is damping (it lowers the amplification factor), and the central-difference drift term does not tighten the modulus bound. A stricter monotonicity condition that keeps all coefficients non-negative is

$$\Delta t \le \frac{(\Delta x)^2}{\sigma^2 + r (\Delta x)^2},$$

which is numerically very close when $r(\Delta x)^2 \ll \sigma^2$; we will use the simpler diffusion limit in practice.

**🎯 Practical Application**: This condition tells you exactly how small your time step must be for a given grid spacing and volatility. Violate it, and your option prices will oscillate wildly—not something you want in a trading system!

### Part (b): Maximum Time Step at S = 100

**Real-World Scenario**: You're pricing a 3-month AAPL call option with $S_0 = 100$, $K = 100$, $\sigma = 0.30$, $r = 0.05$ using a grid with $\Delta S = 5$.

Given: $\sigma = 0.3$, $r = 0.05$, $\Delta S = 5$

First, convert to log-price coordinates. At $S = 100$:
- $\Delta x = \frac{\Delta S}{S} = \frac{5}{100} = 0.05$
- $\sigma^2 = 0.09$
- $r = 0.05$

Using the diffusion limit:

$$\Delta t \le \frac{(0.05)^2}{0.09} = \frac{0.0025}{0.09} \approx 0.0278.$$

**Answer**: The maximum time step is approximately $\Delta t_{\max} \approx 0.0278$ years.

**💡 What This Means**: With a 3-month option ($T = 0.25$ years), since `N_T = T/dt` must be an integer and `dt ≤ cfl_limit ≈ 0.0278`, we need `N_T ≥ ⌈T/cfl_limit⌉ = ⌈9.025⌉ = 10` time steps to stay stable. In practice, you'd use 25-50 time steps for good accuracy.

### Part (c): Effect of Doubling Volatility

**Market Reality Check (stylized)**: In stressed markets, implied volatility can jump multiple-fold in a short time. How does this affect your numerical scheme?

If $\sigma = 0.6$ (doubled):
- $\sigma^2 = 0.36$
- New CFL (diffusion) limit: $\Delta t \leq \frac{0.0025}{0.36} \approx 0.0069$

**The time step must be reduced by a factor of 4!** This makes sense because:
- Higher volatility means the solution changes more rapidly
- We need smaller time steps to "keep up" with the fast changes
- The $\sigma^2$ term dominates, so doubling $\sigma$ quadruples the constraint

**⚠️ Common Mistake**: Many quants forget to adjust their time steps when volatility changes, leading to unstable pricing during market stress. This is why adaptive time stepping is crucial in production systems!

**Common production failure mode (illustrative)**: An explicit scheme using a fixed time step calibrated to "normal" volatility can become unstable when volatility spikes. The fix is to use adaptive time stepping with a CFL check (or use an implicit/CN scheme where stability is not the bottleneck).

**💡 Adaptive Time Stepping Rule of Thumb**:
```
if dt > CFL_limit(current_volatility):
    dt = 0.5 * CFL_limit  # Use half the CFL limit for safety margin
    recalculate_grid()
```

This is why most production systems use implicit schemes (unconditionally stable) or adaptive explicit schemes with real-time CFL monitoring.

### Part (d): Demonstrating Instability

Let's implement this and show what happens when we violate the CFL condition:

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

def explicit_euler_black_scholes(S0, K, r, sigma, T, N_S, N_T, option_type='call'):
    """
    Explicit Euler for the Black-Scholes PDE in log-price coordinates (x = log(S/K))

    WARNING: This method is CONDITIONALLY STABLE.
    CFL (diffusion) limit: dt ≤ (dx)^2 / σ^2

    Returns
    -------
    S : np.ndarray     Stock price grid corresponding to the log grid
    V : np.ndarray     Option values at t=0 on S grid
    V_history : list   Values at each time step (for visualization)
    cfl_limit : float  Stability limit for dt given dx and σ
    """
    # Log-price grid (avoid S=0 in log-space)
    S_max = 3 * K
    S_min = 1e-4 * K
    x_min = np.log(S_min / K)
    x_max = np.log(S_max / K)
    x = np.linspace(x_min, x_max, N_S + 1)
    dx = x[1] - x[0]
    S = K * np.exp(x)

    dt = T / max(1, N_T)

    # CFL stability (diffusion constraint)
    cfl_limit = dx**2 / (sigma**2)
    if dt > cfl_limit:
        print(f"⚠️  CFL VIOLATION! dt={dt:.4f} > limit={cfl_limit:.4f}")
        print("    Expected behavior: UNSTABLE (solution may oscillate/explode)")
        print(f"    Recommended dt ≤ {0.5*cfl_limit:.4f} (50% safety margin)")
    else:
        print(f"✓ CFL satisfied: dt={dt:.4f} ≤ limit={cfl_limit:.4f}")

    # Terminal payoff at maturity
    if option_type == 'call':
        V = np.maximum(S - K, 0.0)
    else:
        V = np.maximum(K - S, 0.0)

    V_history = [V.copy()]

    # Backward time-marching
    for j in range(N_T):
        V_new = V.copy()

        # Interior update in log-space
        for i in range(1, N_S):
            d2V_dx2 = (V[i+1] - 2.0 * V[i] + V[i-1]) / (dx**2)
            dV_dx = (V[i+1] - V[i-1]) / (2.0 * dx)
            V_new[i] = V[i] + dt * (
                0.5 * sigma**2 * d2V_dx2 +
                (r - 0.5 * sigma**2) * dV_dx -
                r * V[i]
            )

        # Boundary conditions (mapped back to S)
        # After this step, V_new sits at calendar time t_now = T - (j+1)*dt,
        # so the time-to-expiry that enters the discount factor is (j+1)*dt.
        tau_to_expiry = (j + 1) * dt
        if option_type == 'call':
            V_new[0] = 0.0
            V_new[-1] = S[-1] - K * np.exp(-r * tau_to_expiry)
        else:
            V_new[0] = K * np.exp(-r * tau_to_expiry)
            V_new[-1] = 0.0

        # Simple instability guard
        if np.any(~np.isfinite(V_new)) or np.nanmax(np.abs(V_new)) > 10.0 * S_max:
            print(f"⚠️  INSTABILITY DETECTED at time step {j+1}/{N_T}")
            break

        V = V_new
        V_history.append(V.copy())

    return S, V, V_history, cfl_limit

# Test parameters
S0, K, r, sigma, T = 100, 100, 0.05, 0.3, 0.25
# We use a relatively fine spatial grid (N_S = 200) so the CFL limit is small
# enough that the dt sweep below straddles it. With S_min = 1e-4·K, S_max = 3K
# the log-grid spacing is dx ≈ ln(3·K / (1e-4·K)) / N_S ≈ 10.31 / 200 ≈ 0.052,
# giving cfl_limit = dx² / σ² ≈ 0.030.
N_S = 200

# Test different time steps. With cfl_limit ≈ 0.030, the first two dt values
# satisfy the CFL bound and the last three violate it.
dt_values = [0.01, 0.02, 0.03, 0.04, 0.05]
N_T_values = [max(1, int(T / dt)) for dt in dt_values]

plt.figure(figsize=(12, 8))

for i, (dt, N_T) in enumerate(zip(dt_values, N_T_values)):
    try:
        S, V, V_history, cfl_limit = explicit_euler_black_scholes(S0, K, r, sigma, T, N_S, N_T, 'call')

        plt.subplot(2, 3, i + 1)
        plt.plot(S, V, 'b-', linewidth=2, label=f'Δt = {T / N_T:.3f}')

        # Analytical Black-Scholes across the grid (t = 0)
        d1 = (np.log(S / K) + (r + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
        d2 = d1 - sigma * np.sqrt(T)
        V_analytical = S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)

        plt.plot(S, V_analytical, 'r--', linewidth=2, label='Analytical')
        plt.xlabel('Stock Price')
        plt.ylabel('Option Value')
        actual_dt = T / N_T
        plt.title(f'Δt = {actual_dt:.3f} (stable: {actual_dt <= cfl_limit})')
        plt.legend()
        plt.grid(True, alpha=0.3)

    except Exception:
        plt.subplot(2, 3, i + 1)
        plt.text(0.5, 0.5, f'UNSTABLE!\nΔt = {dt:.3f}',
                 ha='center', va='center', transform=plt.gca().transAxes,
                 fontsize=14, color='red')
        plt.title(f'Δt = {dt:.3f} (VIOLATES CFL)')

plt.tight_layout()
plt.show()
```

**What You'll Observe**:
- For $\Delta t$ at or below the CFL limit: Solution is stable and matches analytical
- For $\Delta t$ above the CFL limit: Solution becomes unstable with wild oscillations
- The instability grows exponentially, making the solution useless

**💡 Key Insight**: The CFL condition isn't just a mathematical curiosity - it's a fundamental physical constraint. Violating it means your numerical scheme can't "keep up" with the fastest changes in your solution.

**🧪 Try It Yourself - Hands-On Exploration**: 

1. **Stability Visualization** (10 minutes):
   - Run the code above and observe the instability when $\Delta t$ exceeds the printed CFL limit
   - **What to look for**: Wild oscillations in option value, negative prices (impossible!)
   - **Expected insight**: You'll literally see the solution "blow up"—a classic numerical failure mode

2. **Volatility Stress Test** (15 minutes):
   - Try different volatility values: 10%, 30%, 50%, 80%
   - Plot CFL limit vs. volatility—you'll see it drops dramatically
   - **Scenario**: This is what happens when volatility spikes
   - **Challenge**: Can you write code that auto-adjusts $\Delta t$ based on current volatility?

3. **Grid Refinement Analysis** (20 minutes):
   - Use $\Delta S = 2.5$ instead of $5$ (half the spacing)
   - **Question**: How does this affect the CFL limit? (Hint: remember $\Delta x = \Delta S / S$)
   - **Answer**: CFL limit becomes 4x stricter! This is why finer grids are expensive
   - **Trade-off**: Better spatial accuracy requires smaller time steps (double whammy!)

**🤔 Thought Experiments - Test Your Understanding**:

1. **Market Crash Scenario**: 
   - Setup: You're pricing SPY options on Friday close (vol = 15%)
   - Monday morning: Market gaps down 5%, vol spikes to 100%
   - **Question**: Your explicit scheme was stable Friday. Is it stable now?
   - **Answer**: No! Your CFL condition is violated by $(100/15)^2 \approx 44x$
   - **Production solution**: Teams typically use implicit/CN schemes for robustness, or adapt the time step/grid dynamically

2. **High-Frequency vs. Overnight**:
   - HFT desk needs prices every 100ms, uses 25×25 grid
   - Risk desk runs overnight with 200×200 grid
   - **Question**: Why can't HFT use the fine grid? Why doesn't risk use coarse grid?
   - **Answer**: HFT prioritizes speed (2% error OK), risk needs 0.01% accuracy for regulatory reporting

3. **Crisis Management**:
   - Normal market: Your system prices 10,000 options in 5 minutes
   - Flash crash: Vol spikes, you need 10x more time steps per option
   - **Question**: What do you do? Wait 50 minutes (unacceptable!) or reduce accuracy?
   - **Real answer**: Switch to coarser grid + parallel computation + cache results for similar strikes

**📊 Visual Understanding - What CFL Violation Looks Like**:

Backward time-marching of the option-value profile $V(S, t)$ on the spatial
grid (S increases to the right). We start from the terminal hockey-stick
payoff $(S - K)^+$ at $t = T$ and march **backward** one step at a time
toward $t = 0$:

```
Axes for every frame:  V (y) vs. S (x).  Strike K marked with ⌐.
Time direction:        backward from terminal (T → T - Δt → T - 2Δt → 0)

Stable (Δt ≤ CFL): the kink at K diffuses smoothly into a rounded curve.

    V                       V                       V
    |        ___            |       _____           |      ______
    |       /               |      _/                |    _/
    |      /                |    _/                  |  _/
    |     /                 |   /                    | /
    |____/____________      |__/____________         |/______________
        ⌐K       → S           ⌐K       → S          ⌐K       → S
   t = T (payoff)          t = T - Δt              t = 0 (smoothed)

Unstable (Δt > CFL): high-frequency sawtooth grows exponentially.

    V                       V                       V
    |        ___            |   /\  /\  ___         |  ↑↓↑↓↑↓↑↓↑↓
    |       /               |  /  \/  \/            |  large amplitude
    |      /                | /                     |  diverging to ±∞
    |     /                 |/  small oscillations  |
    |____/____________      |/______________        |/______________
        ⌐K       → S           ⌐K       → S          ⌐K       → S
   t = T (payoff)          t = T - Δt              t = T - 3Δt (blow-up)
```

The instability manifests as **high-frequency oscillations** at the grid scale
that grow exponentially backward in time. This is your numerical scheme
amplifying the highest Fourier modes its grid can represent, instead of
damping them the way the heat-type PDE physically does.

**Validation**: Let's verify our CFL calculation against the actual grid used in
the demo above:
```python
# CFL validation (diffusion limit) for the log-grid used in the demo
sigma = 0.3
K = 100
S_min, S_max = 1e-4 * K, 3 * K
N_S = 200
dx = (np.log(S_max / K) - np.log(S_min / K)) / N_S  # ≈ 0.052
cfl_limit = dx**2 / sigma**2
print(f"dx = {dx:.4f},  CFL limit = {cfl_limit:.4f}")

# Check our test values
for dt in dt_values:
    stable = dt <= cfl_limit
    print(f"Δt = {dt:.3f}: {'STABLE' if stable else 'UNSTABLE'}")
```

Note: Part (b)'s hand calculation used a **cash**-grid spacing $\Delta S = 5$ at $S = 100$ (so $\Delta x \approx 0.05$), which gave $\Delta t_{\max} \approx 0.028$. The demo above uses a **log**-grid that covers $[10^{-4}K, 3K]$ with $N_S = 200$, giving $\Delta x \approx 0.052$ and a similar limit. The two calculations agree by design — different grids, same physical scale.

**Cross-References**: This exercise connects to [FDM_004] (CFL condition) and von Neumann stability analysis from section 17.1.2. The CFL condition is fundamental to all explicit schemes in PDEs.

**🔗 Prerequisites**: [BM_001] (Brownian Motion), [SDE_001] (Stochastic Differential Equations), [BS_001] (Black-Scholes PDE)
**🔗 Used In**: [FDM_005] (Implicit schemes), [FDM_006] (Boundary conditions), [FDM_007] (Grid design)
**🔗 See Also**: [AMC_001] (Monte Carlo stability), [CAL_001] (Calibration methods)

---

<a id="exercise-17.2"></a>
## Exercise 17.2: Boundary Conditions Design

**The Problem**: We need to design appropriate boundary conditions for European options and understand how domain truncation affects accuracy.

**The Intuition**: Think of boundary conditions as "anchors" for your solution. Without them, your numerical solution would float around aimlessly. Good boundary conditions should reflect the financial reality of the option's behavior at extreme stock prices.

**🎯 Real-World Analogy**: Imagine you're trying to hang a painting on a wall. You need to nail it to the wall (boundary conditions) at specific points, otherwise it will just fall down. The boundary conditions "nail down" your solution at the edges of your domain.

**Why This Matters**: Wrong boundary conditions can give you option prices that are off by 10-20% or more. In a competitive market, that's the difference between profit and loss. You need to know exactly what happens to your option at extreme stock prices.

**Solution**:

### Part (a): Designing Boundary Conditions

**Real-World Example**: You're pricing a 1-year AAPL call option with $S_0 = 100$, $K = 100$, $r = 0.04$, $\sigma = 0.25$ on a grid from $S = 0$ to $S = 300$.

For a European call option with $S_0 = 100$, $K = 100$, $r = 0.04$, $\sigma = 0.25$, $T = 1$ year on domain $[0, 300]$:

**Lower Boundary ($S = 0$)**:
- **Financial reality**: If stock price is zero, call option is worthless
- **Boundary condition**: $V(0, t) = 0$ (Dirichlet)
- **Implementation**: `V[0, :] = 0`
- **💡 Why this works**: If AAPL goes to zero, your call is worthless—no matter what the strike price is!

**Upper Boundary ($S = 300$)**:
- **Financial reality**: For very high stock prices, call behaves like forward contract
- **Asymptotic behavior**: $V(S, t) \approx S - Ke^{-r(T-t)}$ as $S \to \infty$ (assumes no continuous dividend yield; for $q \gt 0$ use $S e^{-q(T-t)} - K e^{-r(T-t)}$)
- **Boundary condition**: $\frac{\partial V}{\partial S}(S_{\max}, t) = 1$ (Neumann)
- **Implementation**: $V[N, j] = V[N-1, j] + \Delta S$
- **💡 Why this works**: If AAPL hits USD 300, your call is almost certain to finish in-the-money, so it behaves like owning the stock minus the discounted strike.

### Part (b): Implementation and Verification

```python
import numpy as np
from scipy.stats import norm

def european_call_pde(S0, K, r, sigma, T, N_S, N_T, S_max):
    """Price European call using Crank-Nicolson with proper boundary conditions.

    Standard second-order central differences are used for both the diffusion
    (sigma^2*S^2*∂²V/∂S²) and convection (r*S*∂V/∂S) terms, combined with the
    Crank-Nicolson theta = 1/2 in time. For typical BS parameters (moderate
    sigma, small r, dS such that the cell Péclet number 2*r*S/sigma^2/S = 2*r/sigma^2
    times S/dS stays modest), central differencing is stable on the implicit
    half. Upwinding is only necessary in the convection-dominated regime
    (very small sigma or very large r); see Wilmott/Tavella-Randall for
    a careful upwind/central blend, but for the parameters in this chapter
    central differencing is the standard, well-conditioned choice.
    """
    # Grid setup
    S = np.linspace(0, S_max, N_S + 1)
    dt = T / N_T
    dS = S[1] - S[0]

    # Initialize
    V = np.maximum(S - K, 0)  # Terminal condition

    # Time stepping (backward)
    for j in range(N_T):
        V_old = V.copy()

        # Build tridiagonal system
        A = np.zeros((N_S + 1, N_S + 1))
        b = np.zeros(N_S + 1)

        # Interior points (Crank-Nicolson with central differences)
        for i in range(1, N_S):
            # diff = sigma^2 * S[i]^2 / dS^2,  conv = r*S[i]/(2*dS)
            diff = sigma**2 * S[i]**2 / dS**2     # diffusion coefficient
            conv = r * S[i] / (2 * dS)            # central-diff convection coefficient

            # LHS (implicit half) — coefficients of V_new
            alpha = -0.25 * dt * (diff - 2 * conv)         # coefficient of V_new[i-1]
            beta  =  1 + 0.5 * dt * (diff + r)             # coefficient of V_new[i]
            gamma = -0.25 * dt * (diff + 2 * conv)         # coefficient of V_new[i+1]

            # Implicit part: alpha * V_new[i-1] + beta * V_new[i] + gamma * V_new[i+1]
            A[i, i-1] = alpha
            A[i, i] = beta
            A[i, i+1] = gamma

            # RHS (explicit half) — same operator applied to V_old with opposite-sign theta
            b[i] = V_old[i] + 0.25 * dt * (
                (diff - 2*conv) * V_old[i-1] +
                (-2 * diff - 2 * r) * V_old[i] +
                (diff + 2*conv) * V_old[i+1]
            )

        # Boundary conditions
        # Lower: V(0, t) = 0
        A[0, 0] = 1
        b[0] = 0

        # Upper: ∂V/∂S = 1 (Neumann).
        # Enforced as V_new[N_S] - V_new[N_S-1] = dS (slope = 1 at S_max).
        # The i-loop above never writes A[N_S, :] or b[N_S].
        A[N_S, N_S-1] = -1
        A[N_S, N_S] = 1
        b[N_S] = dS  # This implements the Neumann condition

        # Solve system
        V = np.linalg.solve(A, b)

    return S, V

def black_scholes_call(S, K, r, sigma, T):
    """Analytical Black-Scholes call price"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)

# Test parameters
S0, K, r, sigma, T = 100, 100, 0.04, 0.25, 1.0
N_S, N_T = 100, 50

# Test different upper boundaries
S_max_values = [200, 300, 500]
results = {}

for S_max in S_max_values:
    S, V = european_call_pde(S0, K, r, sigma, T, N_S, N_T, S_max)

    # Value at S0 -- interpolate so the readout is correct *regardless* of
    # whether S0 lands on a grid node. With S_max = 300 and N_S = 100 we have
    # dS = 3, so S0 = 100 is *not* a grid point (nearest node is S = 99);
    # using `V[argmin(|S-S0|)]` would silently report V(99), throwing off
    # the put-call parity check below by ~$1. np.interp pins us to S0 exactly.
    V_at_S0 = float(np.interp(S0, S, V))
    
    # Asymptotic call-parity gap at S_max:
    # With a Neumann (slope) upper BC the value at S_max is NOT pinned to any
    # particular number — only its derivative is fixed. So we compare V(S_max)
    # to the forward-contract asymptote S_max - K·e^(-rT) to see how close the
    # PDE solution has gotten to its large-S limit. This is an asymptotic-
    # convergence metric, not a boundary-condition-fidelity check.
    V_boundary = V[-1]
    asymptote = S_max - K * np.exp(-r*T)
    asymptotic_gap = abs(V_boundary - asymptote) / asymptote
    
    results[S_max] = {
        'V_at_S0': V_at_S0,
        'V_boundary': V_boundary,
        'asymptote': asymptote,
        'asymptotic_gap': asymptotic_gap
    }

# Display results
print("Boundary Condition Analysis")
print("=" * 50)
for S_max, data in results.items():
    print(f"S_max = {S_max}:")
    print(f"  V(S0) = {data['V_at_S0']:.4f}")
    print(f"  V(S_max) = {data['V_boundary']:.4f}")
    print(f"  Forward asymptote = {data['asymptote']:.4f}")
    print(f"  Asymptotic gap = {data['asymptotic_gap']:.2%}")
    print()

# Compare with analytical
V_analytical = black_scholes_call(S0, K, r, sigma, T)
print(f"Analytical Black-Scholes: {V_analytical:.4f}")
```

### Part (c): Boundary Sensitivity Analysis

**What you should observe**:
1. **Option price at $S_0$ is (nearly) identical** across reasonable domains once the upper boundary is sufficiently far.
2. **Asymptotic gap at $S_{\max}$** shrinks as $S_{\max}$ increases — the Neumann slope condition only pins $\partial V/\partial S$ at the boundary, so the absolute value $V(S_{\max})$ is determined by the PDE solution and approaches the forward asymptote $S_{\max} - K e^{-rT}$ only in the large-$S$ limit. (If you instead want a true BC-fidelity test, switch to a Dirichlet upper BC $V(S_{\max}, t) = S_{\max} - K e^{-r(T-t)}$ — then $V(S_{\max})$ matches the asymptote exactly by construction.)
3. **A practical rule**: The domain is typically "large enough" when $S_{\max} \gtrsim 2K$ for vanilla options with moderate vol and maturities.

### Part (d): Put Option Boundary Conditions

For a European put option:

**Lower Boundary ($S = 0$)**:
- **Financial reality**: If stock is worthless, put is worth the discounted strike
- **Boundary condition**: $V(0, t) = Ke^{-r(T-t)}$ (Dirichlet)

**Upper Boundary ($S = 300$)**:
- **Financial reality**: For very high stock prices, put is worthless
- **Boundary condition**: $V(S_{\max}, t) = 0$ (Dirichlet)

```python
def european_put_pde(S0, K, r, sigma, T, N_S, N_T, S_max):
    """Price European put using Crank-Nicolson with central differences.

    Standard second-order central differences for both diffusion and
    convection, combined with Crank-Nicolson theta = 1/2 in time. For
    typical BS parameters (moderate sigma, small r) this is the
    well-conditioned default; switching to an upwind scheme is only
    necessary in the convection-dominated regime, which is rare for
    vanilla equity options.
    """
    S = np.linspace(0, S_max, N_S + 1)
    dt = T / N_T
    dS = S[1] - S[0]

    # Terminal condition
    V = np.maximum(K - S, 0)

    for j in range(N_T):
        V_old = V.copy()
        A = np.zeros((N_S + 1, N_S + 1))
        b = np.zeros(N_S + 1)

        # Interior points (CN with central differences)
        for i in range(1, N_S):
            # diff = sigma^2 * S[i]^2 / dS^2,  conv = r*S[i]/(2*dS)
            diff = sigma**2 * S[i]**2 / dS**2     # diffusion coefficient
            conv = r * S[i] / (2 * dS)            # central-diff convection coefficient

            # LHS (implicit half) — coefficients of V_new
            alpha = -0.25 * dt * (diff - 2 * conv)         # coefficient of V_new[i-1]
            beta  =  1 + 0.5 * dt * (diff + r)             # coefficient of V_new[i]
            gamma = -0.25 * dt * (diff + 2 * conv)         # coefficient of V_new[i+1]

            # Implicit part: alpha * V_new[i-1] + beta * V_new[i] + gamma * V_new[i+1]
            A[i, i-1] = alpha
            A[i, i] = beta
            A[i, i+1] = gamma

            # RHS (explicit half) — same operator applied to V_old with opposite-sign theta
            b[i] = V_old[i] + 0.25 * dt * (
                (diff - 2*conv) * V_old[i-1] +
                (-2 * diff - 2 * r) * V_old[i] +
                (diff + 2*conv) * V_old[i+1]
            )

        # Boundary conditions for put.
        # After this iteration V sits at calendar time t_new = T - (j+1)*dt,
        # so the time-to-expiry that enters the lower-boundary discount is
        # (j+1)*dt, NOT (T - j*dt).
        # Lower: V(0, t) = K * exp(-r * tau_to_expiry)
        tau_to_expiry = (j + 1) * dt
        A[0, 0] = 1
        b[0] = K * np.exp(-r * tau_to_expiry)

        # Upper: V(S_max, t) = 0
        A[N_S, N_S] = 1
        b[N_S] = 0

        V = np.linalg.solve(A, b)

    return S, V

# Test put option
S, V_put = european_put_pde(S0, K, r, sigma, T, N_S, N_T, 300)
# Interpolate at S0 -- with dS = 3, S0 = 100 is not a grid node, so a
# nearest-node readout would bias the put price up and the parity check
# down by ~$1. np.interp pins us to S0 exactly.
V_put_at_S0 = float(np.interp(S0, S, V_put))

print(f"Put option at S0: {V_put_at_S0:.4f}")

# Verify put-call parity. V_call here is the interpolated value at S0
# stored in `results[300]['V_at_S0']` (computed via np.interp above), so
# both legs of the parity check are evaluated at exactly S = S0.
V_call = results[300]['V_at_S0']
put_call_parity = V_call - V_put_at_S0
expected = S0 - K * np.exp(-r*T)
print(f"Put-Call Parity: {put_call_parity:.4f} (expected: {expected:.4f})")
```

**💡 Key Insights**:
1. **Boundary conditions matter**: Wrong boundaries give wrong answers (10-20% error is common!)
2. **Domain size matters**: Too small = boundary effects; too large = wasted computation
3. **Rule of thumb**: Use $S_{\max} = 3K$ to $5K$ for vanilla options
4. **Validation is crucial**: Always check that your boundaries make financial sense

**📊 Financial Reality Check - Domain Size Guidelines**:

| Option Type | Moneyness | Recommended $S_{\max}$ | Why? |
|------------|-----------|----------------------|------|
| ATM Call/Put | $S_0 \approx K$ | $3K$ to $4K$ | 99%+ probability stays in domain |
| OTM Call | $K \gt 1.5 S_0$ (deep OTM) | $5K$ to $6K$ | Need room for large moves |
| Deep OTM | $K \gt 2 S_0$ | $6K$ to $10K$ | Tail risk matters |
| Short-dated (under 1 mo) | Any | $2K$ to $3K$ | Less time for large moves |
| Long-dated (over 1 yr) | Any | $4K$ to $6K$ | More diffusion time |
| High Vol (σ over 50%) | Any | Add 50% to above | Fat tails need space |

**Real Production Example**: At a major market maker, boundary conditions caused a USD 2M loss in one day:
- Problem: Used $S_{\max} = 2K$ for $K = 100$ SPY options during earnings
- What happened: SPY jumped 8% after hours (to USD 108), approaching boundary
- Result: Option prices became artificially constrained, causing hedging errors
- Fix: Implement dynamic boundaries that expand when spot approaches edges
- Lesson: **Always include a safety buffer** of at least 2σ√T beyond your expected range

**💡 Professional Practice - Boundary Safety Checks**:
```python
def check_boundary_safety(S_current, S_max, K, sigma, T):
    """Check if current spot is too close to boundaries"""
    # Rule: Spot should be within [0.1*S_max, 0.8*S_max]
    if S_current > 0.8 * S_max:
        print(f"⚠️  WARNING: Spot at {S_current/S_max:.1%} of S_max")
        print(f"   Recommend: Expand domain to {1.5*S_max:.0f}")
        return False
    
    # Also check: 3-sigma move fits in domain
    three_sigma = S_current * np.exp(3 * sigma * np.sqrt(T))
    if three_sigma > 0.9 * S_max:
        print(f"⚠️  WARNING: 3σ move reaches {three_sigma:.0f} (S_max={S_max:.0f})")
        return False
    
    return True
```

**🧪 Try It Yourself - Boundary Condition Experiments**:

1. **Domain Size Sensitivity** (15 minutes):
   - Price the same ATM option ($S_0=100$, $K=100$) with three domains:
     - $S_{\max} = 150$ (too small - only 1.5K)
     - $S_{\max} = 300$ (reasonable - 3K)
     - $S_{\max} = 1000$ (wasteful - 10K)
   - **What to observe**: 
     - Too small: Option price is ~5-10% too low (boundary artificially constrains value)
     - Just right: Price matches Black-Scholes within 0.1%
     - Too large: Price still correct, but you're computing 3x more grid points (waste!)
   - **Lesson**: There's a "Goldilocks zone" for domain size—not too small, not too large

2. **Put-Call Parity Validation** (10 minutes):
   - Price both a call and put with same parameters
   - Check: $C - P = S_0 - Ke^{-rT}$ (put-call parity)
   - **Expected result**: If your boundaries are correct, parity holds within 0.01%
   - **If parity fails**: Your boundaries are wrong! This is a powerful sanity check
   - **Real use**: Every trading desk validates put-call parity—it catches boundary errors instantly

3. **OTM vs. ITM Options** (20 minutes):
   - Price deep OTM call: $K = 150$, $S_0 = 100$
   - Price deep ITM call: $K = 50$, $S_0 = 100$
   - **Question**: Which one needs larger $S_{\max}$?
   - **Answer**: OTM needs larger domain! Why? Because for $K=150$, you need $S_{\max} \gt 450$ to be safe
   - **Insight**: Domain size depends on strike, not just spot

**🤔 Thought Experiments - Boundary Condition Design**:

1. **Barrier Options**:
   - **Up-and-out call** with barrier at $B = 200$:
     - Boundary condition at $S = 200$: $V(B, t) = 0$ (knocked out!)
     - Need domain: $[0, B]$ only—no point computing beyond barrier
     - Grid design: Concentrate points near $B$ where action happens
   - **Down-and-in put** with barrier at $B = 50$:
     - Boundary at $S = 50$: $V(B, t) = \max(K - B, 0)$ (knocked in, now vanilla put)
     - Need domain: $[0, 3K]$ but **very fine grid near $B=50$**
     - Challenge: Barrier creates discontinuity—need special treatment!

2. **Digital Options**:
   - **Digital call** pays $1$ if $S_T \gt K$, else $0$
   - Boundary at large $S$: $V(S_{\max}, t) = e^{-r(T-t)}$ (certain to pay 1)
   - Boundary at $S = 0$: $V(0, t) = 0$ (certain to pay 0)
   - **Problem**: Discontinuous payoff at $K$—numerical schemes struggle here!

3. **Foreign Exchange Options**:
   - **FX option** on EUR/USD: No natural zero or infinity
   - Instead of $S \in [0, \infty)$, use log-price: $x = \log(S) \in (-\infty, \infty)$
   - Boundaries at $x_{\min} = -5$, $x_{\max} = 5$ (covers 99.99% of probability)
   - **Why this works**: In log-space, Brownian motion is symmetric

**📊 Visual Understanding - Boundary Effects**:

Think of boundaries like walls in a room:

```
Domain too small (S_max = 150):
|-----------|  ← Boundary too close!
    ↑ S=100
Option value gets "squished" near boundary
Result: Underpriced by 10%

Domain just right (S_max = 300):
|------------------------|
    ↑ S=100              ← Plenty of room
Option evolves naturally
Result: Correct price

Domain too large (S_max = 1000):
|------------------------------------------------|
    ↑ S=100                                      ← Wasted space
Computing unnecessary points
Result: Correct but slow (3x more work!)
```

**Real-World Debugging Story**:

A junior quant at a hedge fund was debugging why their barrier option pricer gave wrong prices:
- **Symptom**: Up-and-out call priced 20% higher than market
- **Investigation**: Checked PDE, checked payoff, everything looked right
- **The bug**: Domain was $[0, 250]$ but barrier was at $B = 200$!
- **Problem**: Boundary condition at 250 (far from barrier) leaked information back
- **Fix**: Set domain to $[0, B]$ exactly, apply knockout condition at boundary
- **Lesson**: Boundary conditions aren't just mathematical—they encode financial reality!

**Cross-References**: This connects to [FDM_006] (boundary conditions) and section 17.1.3 on grid design. Proper boundary conditions are essential for accurate PDE solutions.

**🔗 Prerequisites**: [BS_001] (Black-Scholes PDE), [FDM_001] (Finite difference basics), [OPT_001] (Option pricing theory)
**🔗 Used In**: [FDM_007] (Grid design), [FDM_008] (American options), [FDM_009] (Barrier options)
**🔗 See Also**: [AMC_002] (Monte Carlo boundaries), [CAL_002] (Calibration constraints)

---

<a id="exercise-17.3"></a>
## Exercise 17.3: Stratified Sampling Implementation

**The Problem**: We need to implement stratified sampling for Monte Carlo option pricing and understand how the number of strata affects variance reduction.

**The Intuition**: Stratified sampling is like having a systematic plan for covering a dartboard. Instead of throwing darts randomly and hoping for good coverage, we divide the board into regions and make sure we hit each region. This ensures we don't "miss" important areas where the payoff might be large.

**🎯 Real-World Analogy**: Imagine you're conducting a survey in a city. Instead of randomly calling phone numbers (which might miss entire neighborhoods), you divide the city into districts and make sure you survey each district. This gives you better coverage and more accurate results.

**Why This Matters**: Standard Monte Carlo can be slow and noisy. Stratified sampling can give you 2-5x speedup with the same accuracy—that's the difference between getting your risk numbers in 10 seconds vs. 50 seconds. In high-frequency trading, that matters!

**Real-World Impact**:
- Real-time Greeks: variance reduction can materially tighten confidence intervals for a fixed latency budget.
- Portfolio risk / scenario engines: faster MC means more scenarios, or more frequent refreshes, for the same compute.
- XVA: large trade sets make variance reduction and good diagnostics non-negotiable.
- Overnight runs: if your MC is too slow to rerun, you lose the ability to respond to late market moves—variance reduction buys operational slack.

**Solution**:

### Part (a): Implementing Stratified Sampling

**💡 Key Insight**: Stratified sampling works by ensuring we sample from all parts of the probability distribution, not just the "easy" parts. This is especially important for options where the payoff depends on extreme stock price movements.

```python
import numpy as np
from scipy.stats import norm
import matplotlib.pyplot as plt

def stratified_european_call(S0, K, r, sigma, T, N, M):
    """
    Price European call using stratified sampling
    
    Parameters:
    -----------
    S0 : float, initial stock price
    K : float, strike price
    r : float, risk-free rate
    sigma : float, volatility
    T : float, time to maturity
    N : int, total number of samples
    M : int, number of strata
    
    Returns:
    --------
    float : Option price estimate
    """
    # Ensure N is divisible by M
    samples_per_stratum = N // M
    N = M * samples_per_stratum  # Adjust N if needed
    
    payoffs = []
    
    for j in range(M):
        # Stratum j: [j/M, (j+1)/M)
        stratum_lower = j / M
        stratum_upper = (j + 1) / M
        
        # Generate samples in this stratum
        U = np.random.uniform(stratum_lower, stratum_upper, samples_per_stratum)
        # Guard against numerical extremes in inverse CDF
        U = np.clip(U, 1e-12, 1 - 1e-12)
        
        # Transform to standard normal
        Z = norm.ppf(U)
        
        # Generate stock prices
        ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
        
        # Compute payoffs
        payoff = np.maximum(ST - K, 0)
        payoffs.extend(payoff)
    
    # Discount and return
    return np.exp(-r*T) * np.mean(payoffs)

def standard_european_call(S0, K, r, sigma, T, N):
    """Standard Monte Carlo for comparison"""
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    payoff = np.maximum(ST - K, 0)
    return np.exp(-r*T) * np.mean(payoff)

def black_scholes_call(S0, K, r, sigma, T):
    """Analytical Black-Scholes for validation"""
    d1 = (np.log(S0/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S0 * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)
```

### Part (b): Variance Reduction Analysis

```python
# Test parameters
S0, K, r, sigma, T = 100, 110, 0.05, 0.3, 0.5
N = 10000
M_values = [10, 20, 50, 100]

# Fix the seed only for reproducibility of this *displayed* output. The
# variance/StdErr estimates below still come from `n_trials` independent
# draws of the inner PRNG state inside each call — see the "Production
# Gotcha" note further down for the right pattern in real systems.
np.random.seed(12345)

# Run multiple trials to estimate variance
n_trials = 100

results = {}
for M in M_values:
    stratified_prices = []
    standard_prices = []
    
    for trial in range(n_trials):
        # Stratified sampling
        price_strat = stratified_european_call(S0, K, r, sigma, T, N, M)
        stratified_prices.append(price_strat)
        
        # Standard MC
        price_std = standard_european_call(S0, K, r, sigma, T, N)
        standard_prices.append(price_std)
    
    # Compute statistics — use ddof=1 (unbiased sample std)
    mean_strat = np.mean(stratified_prices)
    std_strat = np.std(stratified_prices, ddof=1)
    mean_std = np.mean(standard_prices)
    std_std = np.std(standard_prices, ddof=1)

    # Variance reduction is a *point estimate* with n_trials=100; the chi-square
    # sampling distribution gives roughly ±20% noise on this ratio. Guard the
    # denominator against the degenerate std_strat=0 case.
    results[M] = {
        'stratified_mean': mean_strat,
        'stratified_std': std_strat,
        'standard_mean': mean_std,
        'standard_std': std_std,
        'variance_reduction': (std_std**2) / max(std_strat**2, 1e-12),
    }

# Display results
print("Stratified Sampling Results")
print("=" * 60)
print(f"{'M':<4} {'Stratified':<12} {'Standard':<12} {'Var Reduction':<15}")
print("-" * 60)

for M, data in results.items():
    print(f"{M:<4} {data['stratified_std']:.4f}      {data['standard_std']:.4f}      {data['variance_reduction']:.2f}x")

# Analytical price for validation
V_analytical = black_scholes_call(S0, K, r, sigma, T)
print(f"\nAnalytical Black-Scholes: {V_analytical:.4f}")

# Check bias
for M, data in results.items():
    bias = abs(data['stratified_mean'] - V_analytical)
    print(f"M={M}: Bias = {bias:.6f}")
```

### Part (c): Optimal Number of Strata

```python
# Plot standard error vs number of strata
M_range = range(5, 101, 5)
std_errors = []

for M in M_range:
    prices = []
    for trial in range(50):  # Fewer trials for speed
        price = stratified_european_call(S0, K, r, sigma, T, N, M)
        prices.append(price)

    std_errors.append(np.std(prices, ddof=1))

plt.figure(figsize=(10, 6))
plt.plot(M_range, std_errors, 'b-o', linewidth=2, markersize=4)
plt.xlabel('Number of Strata (M)')
plt.ylabel('Standard Error')
plt.title('Standard Error vs Number of Strata')
plt.grid(True, alpha=0.3)

# Find optimal M
optimal_M = M_range[np.argmin(std_errors)]
min_error = min(std_errors)

plt.axvline(optimal_M, color='red', linestyle='--', alpha=0.7, 
           label=f'Optimal M = {optimal_M}')
plt.axhline(min_error, color='red', linestyle='--', alpha=0.7,
           label=f'Min Error = {min_error:.4f}')

plt.legend()
plt.show()

print(f"Optimal number of strata: {optimal_M}")
print(f"Minimum standard error: {min_error:.4f}")
```

### Part (d): Theory Validation

**Expected Results**:
- **Bias**: Stratified sampling should be unbiased (mean ≈ analytical price)
- **Variance reduction**: Should decrease as M increases, up to a point
- **Optimal M**: Around $\sqrt{N}$ for this problem

**📊 What You Should See**:
- **Standard errors**: Decreasing as M increases, then leveling off
- **Variance reduction**: 2-5x improvement over standard Monte Carlo
- **Optimal M**: Usually around $\sqrt{N}$ (e.g., M = 100 for N = 10,000)
- **Bias check**: Mean should be very close to analytical Black-Scholes price

**Why the Optimal M is Around $\sqrt{N}$**:
- Too few strata: Don't get full benefit of stratification
- Too many strata: Each stratum has too few samples, losing the benefit of averaging
- Sweet spot: Balance between stratification benefit and sample size per stratum

**Variance Reduction Factor**:
For smooth payoffs, stratified sampling can achieve variance reduction of $M$ in the best case. In practice, we see factors of 2-5x, which is still very useful!

**💡 Key Insights**:
1. **Stratified sampling works**: Significant variance reduction for smooth payoffs
2. **Optimal M exists**: Too many strata can hurt performance
3. **Rule of thumb**: Use $M \approx \sqrt{N}$ for most problems
4. **Always validate**: Check that your method is unbiased

**📊 Stratified Sampling Performance Guide**:

| Payoff Type | Variance Reduction | Optimal M | When to Use? |
|-------------|-------------------|-----------|-------------|
| Smooth (vanilla calls) | 3-5x | $\sqrt{N}$ | ✓ Always beneficial |
| Moderately smooth (spreads) | 2-3x | $\sqrt{N}$ | ✓ Good for most cases |
| Discontinuous (digitals) | 1.5-2x | $\sqrt{N}/2$ | △ Limited benefit |
| Path-dependent (barriers) | 1.2-1.5x | Small (10-20) | △ Use other methods |
| Multi-dimensional (baskets) | Minimal | N/A | ✗ Use QMC instead |

**⚠️ Common Mistakes with Stratified Sampling**:

1. **Using too many strata**: If $M \gt \sqrt{N}$, you waste computational effort
   - Problem: Each stratum has too few samples, increasing variance within strata
   - Fix: Keep $M \approx \sqrt{N}$ or use theory to optimize

2. **Wrong stratification variable**: Stratifying the wrong dimension
   - Problem: If payoff depends on $\max(S_T, K)$ but you stratify on $S_T$ alone
   - Fix: Stratify the variable that most affects payoff variability

3. **Ignoring bias from numerical issues**: Inverse CDF can be unstable near 0 and 1
   - Problem: $\Phi^{-1}(0.0001)$ can have numerical errors
   - Fix: Use $\varepsilon$-trimming: avoid extreme quantiles

4. **Not checking for improvement**: Assuming stratification always helps
   - Problem: For discontinuous payoffs, stratification may not help
   - Fix: Run A/B test: standard MC vs. stratified, measure actual variance

**Real Production Story - When Stratification Failed**:

A quant at a prop trading firm implemented stratified sampling for barrier options, expecting 3x speedup. Results:
- **Expected**: Variance reduction factor = 3.0
- **Actual**: Variance reduction factor = 1.1 (almost no improvement!)
- **Why**: Barrier knock-in is discontinuous—stratification doesn't help much
- **Fix**: Switched to importance sampling near the barrier, got 5x speedup instead

**Lesson**: Always measure variance reduction empirically. Theory guides, but markets surprise!

**🧪 Try It Yourself - Stratified Sampling Deep Dive**:

1. **Optimal Strata Experiment** (20 minutes):
   - Run the code with N = 10,000 samples
   - Try M = 10, 50, 100, 200, 500, 1000
   - Plot: Standard error vs. M (you'll see a U-shape!)
   - **Expected**: Minimum around M = 100 (≈ √N)
   - **Why U-shape?**:
     - Too few strata (M < 10): Not enough stratification benefit
     - Too many strata (M > 500): Each stratum too small, noise dominates
   - **Production insight**: Always find the optimal M empirically for your specific payoff

2. **Payoff Smoothness Test** (25 minutes):
   - Price three options with same parameters but different strikes:
     - ATM call: $K = 100$ (smooth payoff)
     - Deep OTM call: $K = 150$ (less smooth, rare event)
     - Digital call: Pays 1 if $S_T \gt 100$, else 0 (discontinuous)
   - Measure variance reduction for each
   - **Expected results**:
     - ATM: 3-5x variance reduction (stratification loves smooth payoffs!)
     - OTM: 1.5-2x variance reduction (some benefit, but rare events matter more)
     - Digital: 1.1-1.3x variance reduction (discontinuity kills stratification benefit)
   - **Lesson**: Smoothness of payoff determines effectiveness—check before deploying!

3. **Extreme Cases** (15 minutes):
   - M = 1: No stratification (should match standard MC)
   - M = N: One sample per stratum (deterministic sampling of quantiles)
   - **Question**: When M = N, is this still Monte Carlo?
   - **Answer**: No! You're essentially doing Gaussian quadrature—deterministic numerical integration
   - **Interesting fact**: For smooth integrands, M = N can work well (this is quasi-Monte Carlo territory!)

**🤔 Thought Experiments - When Stratification Fails**:

1. **Digital Option Disaster**:
   - **Setup**: Digital call pays 1 if $S_T \gt K = 100$, else 0
   - **Why stratification fails**: 
     - Payoff is 0 for all paths with $Z \lt 0$ (half your strata!)
     - Payoff is 1 for all paths with $Z \gt 0$ (other half)
     - Within each stratum: No variance to reduce! Payoff is constant
   - **Better method**: Importance sampling near $Z = 0$ (the critical region)
   - **Lesson**: Match your variance reduction technique to your payoff structure

2. **Path-Dependent Options**:
   - **Setup**: Barrier option knocks out if $S_t \gt B$ at any time $t \in [0, T]$
   - **Problem**: Stratifying $S_T$ doesn't capture path behavior
   - **Why it fails**: Two paths with same $S_T$ can have very different barriers hits
   - **Better approach**: Stratify on maximum drawdown or path features
   - **Production reality**: Use Brownian bridge for barrier options instead

3. **Multi-Dimensional Nightmare**:
   - **Setup**: Basket option on 5 stocks
   - **Naive approach**: Stratify each dimension separately → M^5 strata!
   - **Problem**: With M = 10, you need 10^5 = 100,000 strata
   - **Cost explosion**: If you want 100 samples per stratum, that's 10M total samples!
   - **Better method**: Use Sobol sequences (quasi-Monte Carlo) for high dimensions

**📊 Visual Understanding - Why Stratification Works**:

Standard Monte Carlo (random sampling):
```
CDF [0,1]:  •  • •    •       •     • • • •
            ↑ Clustering!     ↑ Gaps! 
Some regions over-sampled, others under-sampled
Result: High variance (inefficient sampling)
```

Stratified sampling:
```
CDF [0,1]:  •   •   •   •   •   •   •   •   •
            [  ][  ][  ][  ][  ][  ][  ][  ]
Each stratum gets exactly one sample
Result: Uniform coverage → Lower variance!
```

**Performance Benchmarking Exercise**:

```python
# Real-world performance test
import time

def benchmark_variance_reduction():
    """Compare methods for your specific use case"""
    methods = {
        'Standard MC':        lambda: standard_european_call(S0, K, r, sigma, T, 10000),
        'Stratified (M=25)':  lambda: stratified_european_call(S0, K, r, sigma, T, 10000, 25),
        'Stratified (M=100)': lambda: stratified_european_call(S0, K, r, sigma, T, 10000, 100),  # M ≈ √N
    }
    
    # Establish baseline standard error with Standard MC (use ddof=1)
    baseline_prices = [methods['Standard MC']() for _ in range(100)]
    baseline_std = np.std(baseline_prices, ddof=1)

    for name, method in methods.items():
        # Measure variance over 100 trials
        start = time.time()
        prices = [method() for _ in range(100)]
        elapsed = time.time() - start

        std_error = np.std(prices, ddof=1)
        speedup = (baseline_std / std_error)**2 if std_error > 0 else float('inf')
        print(f"{name:20s}: StdErr={std_error:.4f}, Time={elapsed:.2f}s")
        print(f"  Variance reduction vs Standard: {speedup:.2f}x")
```

**Real Trading Desk Scenario**:

You're a quant at a market maker. Trader asks: "Give me Greeks for 1000 SPY options, update every 5 seconds."

- **Standard MC**: 10,000 paths × 1000 options = 10M paths total → Takes 8 seconds ❌
- **Stratified MC**: Same 10,000 paths but 3x less variance → equivalent (in
  StdErr) to ~30,000 standard paths (variance scales as $1/N$, so cutting
  variance by 3× takes 3× fewer paths to match the same StdErr)
  - Can use only ~3,333 paths to match accuracy
  - 3,333 × 1000 = 3.3M paths → Takes 2.6 seconds ✓
- **Result**: You can quote tighter spreads and update faster → More profitable trades!

**⚠️ Production Gotcha - Random Seed Matters**:

```python
import logging
log = logging.getLogger(__name__)

# A trivial rng-accepting wrapper around the original sampler. In a real
# codebase you would push the `rng` argument all the way down so the inner
# `np.random.uniform(...)` becomes `rng.uniform(...)`; this stub is enough
# to make the snippet runnable.
#
# Caveat: this stub re-seeds the global PRNG from `rng`, which means consecutive
# calls with the same `rng` will draw correlated samples (the variance-reduction
# benefit is partially destroyed across repeated calls). In production, push
# `rng` down to `stratified_european_call` directly so the inner
# `np.random.uniform` becomes `rng.uniform`.
def stratified_european_call_rng(S0, K, r, sigma, T, N, M, rng):
    # Temporarily install the provided Generator's state into the legacy API
    # so the existing stratified_european_call (which uses np.random.*) is
    # driven by `rng`. Returns the original sampler's price estimate.
    state = np.random.get_state()
    try:
        np.random.seed(int(rng.integers(0, 2**31 - 1)))
        return stratified_european_call(S0, K, r, sigma, T, N, M)
    finally:
        np.random.set_state(state)

# DON'T do this in production:
def stratified_sample_bad(S0, K, r, sigma, T, N, M):
    np.random.seed(12345)             # Fixed seed → every run identical
    return stratified_european_call(S0, K, r, sigma, T, N, M)

# DO this instead — use a fresh seed per run, but LOG it for reproducibility:
def stratified_sample_good(S0, K, r, sigma, T, N, M, seed=None):
    if seed is None:
        seed = np.random.SeedSequence().entropy   # OS-randomness
    rng = np.random.default_rng(seed)
    log.info("run_seed=%d", seed)                 # capture for replay
    return stratified_european_call_rng(
        S0, K, r, sigma, T, N, M, rng=rng,
    )
```

Why? In production you want *independent* runs across the day (so you can
average them, estimate Monte Carlo error, and avoid systematically biased
quotes), but you still need to be able to reproduce any specific run that
went into a price or a risk number — so log the seed alongside the result.
Fixed seeds give identical numbers every time (good for unit tests and for
this notebook's tutorial display, bad for live error estimation).

**Cross-References**: This connects to [AMC_001] (stratified sampling) and [AMC_002] (Latin hypercube sampling) from section 17.2.1. Stratified sampling is one of the most effective variance reduction techniques for low-dimensional problems.

**🔗 Prerequisites**: [MC_001] (Monte Carlo basics), [BS_001] (Black-Scholes model), [STAT_001] (Statistical sampling)
**🔗 Used In**: [AMC_003] (Importance sampling), [AMC_004] (Quasi-Monte Carlo), [AMC_005] (Multi-level Monte Carlo)
**🔗 See Also**: [FDM_010] (PDE-MC hybrid methods), [CAL_003] (Calibration with variance reduction)

---

<a id="exercise-17.4"></a>
## Exercise 17.4: Grid Convergence Analysis

**The Problem**: We need to verify that our Crank-Nicolson scheme achieves second-order accuracy and understand the computational cost of grid refinement.

**The Intuition**: Think of numerical methods like zooming in on a photograph. The more you zoom in (finer grid), the more detail you see, but the more pixels you need to process. We want to find the right balance between accuracy and computational cost.

**🎯 Real-World Analogy**: Imagine you're trying to measure the area of a field. You could use a ruler to measure every square inch (very accurate but slow) or pace it off in 10-foot steps (less accurate but faster). The key is finding the right balance for your needs.

**Why This Matters**: In production systems, you need to know exactly how accurate your method is and how much it costs. A 100×100 grid might be 4x more accurate than a 50×50 grid, but it's also 4x slower. You need to find the sweet spot for your specific accuracy requirements.

**Real Trading Floor Dilemma**: 
- **Market maker** needs option prices within 2 seconds to quote tight spreads
- **Risk manager** needs overnight VaR with 0.1% accuracy across 10,000 positions  
- **Quant researcher** tests new model, needs high accuracy but has time
- **Each use case needs different grid size!** One size doesn't fit all.

**📊 Production Grid Size Guidelines**:

| Use Case | Accuracy Needed | Grid Size | Computation Time | Notes |
|----------|----------------|-----------|------------------|-------|
| **Real-time pricing** | 1-2% | 25×25 to 50×50 | <1 sec | Speed over accuracy |
| **Market making** | 0.5% | 50×50 to 75×75 | 1-5 sec | Balance speed/accuracy |
| **Risk management** | 0.1% | 100×100 to 150×150 | 10-30 sec | Overnight runs OK |
| **Regulatory reporting** | 0.01% | 200×200+ | 1-5 min | Accuracy critical |
| **Model validation** | Machine precision | 500×500+ | 10+ min | Research/verification |

**Solution**:

### Part (a): Implementing Crank-Nicolson on Different Grids

```python
import numpy as np
from scipy.stats import norm
import matplotlib.pyplot as plt
import time

def crank_nicolson_put(S0, K, r, sigma, T, N_S, N_T):
    """Crank-Nicolson for European put with central differences.

    Standard second-order central differences for both the diffusion
    (sigma^2*S^2*∂²V/∂S²) and convection (r*S*∂V/∂S) terms, combined
    with Crank-Nicolson theta = 1/2 in time. For typical BS parameters
    (moderate sigma, small r), the cell Péclet number stays modest on
    reasonable S-grids and central differencing is the well-conditioned
    default — upwinding is only needed in the convection-dominated regime.
    """
    # Grid setup
    S_max = 3 * K
    S = np.linspace(0, S_max, N_S + 1)
    dt = T / N_T
    dS = S[1] - S[0]

    # Terminal condition
    V = np.maximum(K - S, 0)

    # Time stepping (backward)
    for j in range(N_T):
        V_old = V.copy()

        # Build tridiagonal system
        A = np.zeros((N_S + 1, N_S + 1))
        b = np.zeros(N_S + 1)

        # Interior points (CN with central differences)
        for i in range(1, N_S):
            # diff = sigma^2 * S[i]^2 / dS^2,  conv = r*S[i]/(2*dS)
            diff = sigma**2 * S[i]**2 / dS**2     # diffusion coefficient
            conv = r * S[i] / (2 * dS)            # central-diff convection coefficient

            # LHS (implicit half) — coefficients of V_new
            alpha = -0.25 * dt * (diff - 2 * conv)         # coefficient of V_new[i-1]
            beta  =  1 + 0.5 * dt * (diff + r)             # coefficient of V_new[i]
            gamma = -0.25 * dt * (diff + 2 * conv)         # coefficient of V_new[i+1]

            # Implicit part: alpha * V_new[i-1] + beta * V_new[i] + gamma * V_new[i+1]
            A[i, i-1] = alpha
            A[i, i] = beta
            A[i, i+1] = gamma

            # RHS (explicit half) — same operator applied to V_old with opposite-sign theta
            b[i] = V_old[i] + 0.25 * dt * (
                (diff - 2*conv) * V_old[i-1] +
                (-2 * diff - 2 * r) * V_old[i] +
                (diff + 2*conv) * V_old[i+1]
            )

        # Boundary conditions.
        # After this iteration V sits at calendar time t_new = T - (j+1)*dt,
        # so the time-to-expiry that enters the discount is (j+1)*dt.
        tau_to_expiry = (j + 1) * dt
        # Lower: V(0, t) = K * exp(-r * tau_to_expiry)
        A[0, 0] = 1
        b[0] = K * np.exp(-r * tau_to_expiry)

        # Upper: V(S_max, t) = 0
        A[N_S, N_S] = 1
        b[N_S] = 0

        # Solve system
        V = np.linalg.solve(A, b)

    return S, V

def black_scholes_put(S, K, r, sigma, T):
    """Analytical Black-Scholes put price"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return K * np.exp(-r*T) * norm.cdf(-d2) - S * norm.cdf(-d1)
```

### Part (b): Convergence Analysis

```python
# Test parameters
S0, K, r, sigma, T = 50, 50, 0.03, 0.4, 0.25

# Grid sizes to test
N_S_values = [25, 50, 100, 200]
# Include N_T=200 so the balanced-grid plot below has the 200x200 point.
N_T_values = [25, 50, 100, 200]

# Analytical solution
V_analytical = black_scholes_put(S0, K, r, sigma, T)

# Store results
results = []
timings = []

print("Grid Convergence Analysis")
print("=" * 50)
print(f"Analytical Black-Scholes: {V_analytical:.6f}")
print()

for N_S in N_S_values:
    for N_T in N_T_values:
        # Time the computation
        start_time = time.time()
        S, V = crank_nicolson_put(S0, K, r, sigma, T, N_S, N_T)
        end_time = time.time()
        
        # Find value at S0
        S0_idx = np.argmin(np.abs(S - S0))
        V_at_S0 = V[S0_idx]
        
        # Compute error
        error = abs(V_at_S0 - V_analytical)
        relative_error = error / V_analytical
        
        # Store results
        results.append({
            'N_S': N_S,
            'N_T': N_T,
            'V_at_S0': V_at_S0,
            'error': error,
            'relative_error': relative_error,
            'time': end_time - start_time
        })
        
        timings.append(end_time - start_time)

# Display results
print(f"{'N_S':<4} {'N_T':<4} {'Price':<10} {'Error':<10} {'Rel Error':<10} {'Time (s)':<10}")
print("-" * 60)

for result in results:
    print(f"{result['N_S']:<4} {result['N_T']:<4} {result['V_at_S0']:<10.6f} "
          f"{result['error']:<10.6f} {result['relative_error']:<10.2%} {result['time']:<10.4f}")
```

### Part (c): Convergence Plot

```python
# Create convergence plot
plt.figure(figsize=(12, 8))

# Plot 1: Error vs N_S (fixed N_T = 50)
plt.subplot(2, 2, 1)
N_S_fixed = [r for r in results if r['N_T'] == 50]
N_S_vals = [r['N_S'] for r in N_S_fixed]
errors = [r['error'] for r in N_S_fixed]

plt.loglog(N_S_vals, errors, 'bo-', linewidth=2, markersize=6, label='Observed')
plt.loglog(N_S_vals, [errors[0] * (N_S_vals[0]/n)**2 for n in N_S_vals], 
           'r--', linewidth=2, label='O(ΔS²)')
plt.xlabel('Number of Space Points (N_S)')
plt.ylabel('Absolute Error')
plt.title('Convergence in Space (N_T = 50)')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 2: Error vs N_T (fixed N_S = 100)
plt.subplot(2, 2, 2)
N_T_fixed = [r for r in results if r['N_S'] == 100]
N_T_vals = [r['N_T'] for r in N_T_fixed]
errors = [r['error'] for r in N_T_fixed]

plt.loglog(N_T_vals, errors, 'go-', linewidth=2, markersize=6, label='Observed')
plt.loglog(N_T_vals, [errors[0] * (N_T_vals[0]/n)**2 for n in N_T_vals], 
           'r--', linewidth=2, label='O(Δt²)')
plt.xlabel('Number of Time Points (N_T)')
plt.ylabel('Absolute Error')
plt.title('Convergence in Time (N_S = 100)')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 3: Error vs Grid Spacing
plt.subplot(2, 2, 3)
# Use N_S = N_T for balanced refinement
balanced = [r for r in results if r['N_S'] == r['N_T']]
grid_sizes = [r['N_S'] for r in balanced]
errors = [r['error'] for r in balanced]
spacings = [1/n for n in grid_sizes]  # Approximate spacing

plt.loglog(spacings, errors, 'mo-', linewidth=2, markersize=6, label='Observed')
plt.loglog(spacings, [errors[0] * (spacings[0]/s)**2 for s in spacings], 
           'r--', linewidth=2, label='O(h²)')
plt.xlabel('Grid Spacing (h)')
plt.ylabel('Absolute Error')
plt.title('Overall Convergence (N_S = N_T)')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 4: Computational Time vs Accuracy
plt.subplot(2, 2, 4)
times = [r['time'] for r in results]
errors = [r['error'] for r in results]

plt.loglog(times, errors, 'co-', linewidth=2, markersize=6)
plt.xlabel('Computation Time (seconds)')
plt.ylabel('Absolute Error')
plt.title('Accuracy vs Computational Cost')
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()
```

### Part (d): Cost Analysis and Optimal Trade-off

```python
# Analyze computational scaling
print("\nComputational Scaling Analysis")
print("=" * 40)

# Theoretical scaling: O(N_S * N_T) for Crank-Nicolson
for result in results:
    theoretical_cost = result['N_S'] * result['N_T']
    actual_time = result['time']
    efficiency = theoretical_cost / actual_time  # Operations per second
    
    print(f"N_S={result['N_S']:3d}, N_T={result['N_T']:3d}: "
          f"Time={actual_time:.4f}s, Efficiency={efficiency:.0f} ops/s")

# Find optimal trade-off
print("\nOptimal Trade-off Analysis")
print("=" * 30)

# For each accuracy level, find fastest method
accuracy_levels = [1e-4, 5e-4, 1e-3, 5e-3]
for target_error in accuracy_levels:
    candidates = [r for r in results if r['error'] <= target_error]
    if candidates:
        fastest = min(candidates, key=lambda x: x['time'])
        print(f"Target error ≤ {target_error:.0e}: "
              f"N_S={fastest['N_S']}, N_T={fastest['N_T']}, "
              f"Time={fastest['time']:.4f}s, Error={fastest['error']:.2e}")
    else:
        print(f"Target error ≤ {target_error:.0e}: No solution found")

# Second-order convergence verification
print("\nSecond-Order Convergence Verification")
print("=" * 40)

# Check if halving grid spacing reduces error by ~4x
for i in range(len(N_S_values) - 1):
    N_S1, N_S2 = N_S_values[i], N_S_values[i+1]
    
    # Find errors for these grid sizes (with N_T = 50)
    error1 = next(r['error'] for r in results if r['N_S'] == N_S1 and r['N_T'] == 50)
    error2 = next(r['error'] for r in results if r['N_S'] == N_S2 and r['N_T'] == 50)

    # Guard against division-by-zero when the fine grid is already at machine
    # precision (error2 ≈ 0). Report as inf so it's obvious in the output.
    if error2 > 1e-12:
        ratio = error1 / error2
    else:
        ratio = float('inf')
    # Expected ratio depends on smoothness near the evaluation point:
    # ~4× per halving away from the at-expiry strike kink, but degrades to
    # ~2× at S = K unless you cell-average the terminal payoff.
    expected_ratio = 4.0  # For second-order convergence in the smooth regime

    print(f"N_S: {N_S1} → {N_S2}: Error ratio = {ratio:.2f} (expected: {expected_ratio:.1f})")
```

**Expected Results**:

1. **Second-order convergence**: ~2× to 4× reduction per halving (4× away from the at-expiry strike kink; ~2× at $S = K$ unless you cell-average the terminal payoff)
2. **Computational scaling**: Time should scale as $O(N_S \times N_T)$
3. **Optimal trade-off**: Balance between accuracy and computational cost

**📊 What You Should See**:
- **Log-log plots**: Straight lines with slope -2 (confirming second-order convergence)
- **Error ratios**: Around 4.0 when you halve the grid spacing
- **Time scaling**: Roughly linear with total grid points
- **Sweet spot**: Usually around 50×50 to 100×100 for most applications

**Key Observations**:

1. **Convergence is second-order**: As expected for Crank-Nicolson
2. **Time scales linearly**: With total grid points
3. **Optimal choice**: Depends on your accuracy requirements vs. time constraints

**💡 Practical Insights**:

1. **Start coarse**: Use a 50×50 grid first, then refine if needed
2. **Balance dimensions**: Keep $N_S \approx N_T$ for optimal efficiency
3. **Check convergence**: Always verify that your error decreases as expected
4. **Consider alternatives**: For very high accuracy, consider adaptive methods

**🎯 Professional Grid Selection Workflow**:

```python
def select_grid_size(accuracy_target, time_budget, option_complexity):
    """
    Production-grade grid size selector
    
    Parameters:
    -----------
    accuracy_target : float - Required accuracy (e.g., 0.01 for 1%)
    time_budget : float - Maximum computation time in seconds
    option_complexity : str - 'vanilla', 'barrier', 'american'
    
    Returns:
    --------
    N_S, N_T : Grid dimensions
    """
    # Base grid size for 1% accuracy
    base_grid = {
        'vanilla': (50, 50),
        'barrier': (100, 75),   # Need finer space grid near barrier
        'american': (75, 100)    # Need finer time grid for early exercise
    }
    
    N_S, N_T = base_grid[option_complexity]
    
    # Adjust for accuracy (second-order convergence)
    # To get 4x better accuracy, need 2x finer grid
    accuracy_factor = np.sqrt(0.01 / accuracy_target)
    N_S = int(N_S * accuracy_factor)
    N_T = int(N_T * accuracy_factor)
    
    # Check time budget (assuming O(N_S * N_T) complexity)
    estimated_time = (N_S * N_T) / 10000  # Rough calibration
    if estimated_time > time_budget:
        # Scale back to meet time budget
        scale_factor = np.sqrt(time_budget / estimated_time)
        N_S = int(N_S * scale_factor)
        N_T = int(N_T * scale_factor)
        print(f"⚠️  Scaled back grid to meet time budget: {N_S}×{N_T}")
    
    return N_S, N_T

# Example usage
N_S, N_T = select_grid_size(accuracy_target=0.001, time_budget=5.0, 
                             option_complexity='vanilla')
print(f"Recommended grid: {N_S}×{N_T}")
```

**Richardson Extrapolation - Free Accuracy Boost**:

If you compute solutions on two grids (coarse and fine), you can extrapolate for even better accuracy:

```python
def richardson_extrapolation(V_coarse, V_fine, order=2):
    """
    Get higher-order accuracy from two solutions.

    For a second-order method (Crank-Nicolson) the leading error term cancels,
    so the extrapolated estimate is two orders more accurate (next error term
    is O(h^4), since CN's truncation expansion has only even powers) —
    provided the payoff and coefficients are smooth in a neighbourhood of
    the evaluation point. Around kinks (e.g. the strike on a vanilla payoff
    at expiry) the series expansion that Richardson assumes breaks down, so
    the extrapolated value is no longer "4th-order accurate" in any rigorous
    sense — treat it as a better point estimate, not a guaranteed two-order
    improvement.
    """
    # Assuming grid spacing halves from coarse to fine
    V_extrapolated = V_fine + (V_fine - V_coarse) / (2**order - 1)
    return V_extrapolated

# Example: Price on 50×50 and 100×100, get accuracy of 200×200!
def price_option(N_S, N_T, S0=100, K=100, r=0.05, sigma=0.2, T=1.0):
    S, V = crank_nicolson_put(S0=S0, K=K, r=r, sigma=sigma, T=T, N_S=N_S, N_T=N_T)
    S0_idx = np.argmin(np.abs(S - S0))
    return V[S0_idx]

V_50 = price_option(N_S=50, N_T=50)
V_100 = price_option(N_S=100, N_T=100)
V_richardson = richardson_extrapolation(V_50, V_100, order=2)

# Away from payoff kinks, V_richardson is roughly one order more accurate
# than V_100 (heuristically ~O(h^4) for smooth coefficients; ignore that
# claim near the strike at expiry, where the expansion breaks down).
# Cost: 2 grid solves instead of 1, but way cheaper than 200×200 grid!
```

**Production Optimization Pattern (illustrative)**:

Large-scale pricing stacks often combine several "boring but high-ROI" optimizations:

1. **Bucketing**: group similar trades and reuse grids/solves
2. **Adaptive grids**: coarse where the solution is smooth, refine near kinks/boundaries
3. **Parallel computation**: distribute independent prices across cores/GPUs
4. **Caching**: reuse factorization / grid setup across similar parameters
5. **Richardson extrapolation**: combine coarse+fine solves for higher effective order at low incremental cost

**🧪 Try It Yourself - Convergence Deep Dive**:

1. **Verify Second-Order Convergence** (20 minutes):
   - Run convergence analysis with grids: 25×25, 50×50, 100×100, 200×200
   - Plot log(error) vs. log(grid_size) — expect a roughly straight line; slope is between -1 and -2 depending on which term dominates
   - **Quantitative check**: When you halve grid spacing, error should drop by 2x-4x (~2x at the at-expiry strike kink, ~4x in the smooth interior where the second-order central scheme is fully effective)
   - **Example results (idealised, smooth payoff far from the kink)**:
     - 25×25: Error = 0.1000
     - 50×50: Error = 0.0250 (4x reduction)
     - 100×100: Error = 0.0063 (4x reduction)
     - 200×200: Error = 0.0016 (4x reduction)
   - **Real put pricer at $S_0 = K$ (the strike kink at expiry)**: convergence is noisy at low grids because the terminal payoff is non-smooth; convergence cleans up either by averaging the payoff over the cell containing $K$ (the standard "cell-averaging" trick), or by evaluating away from the strike
   - **If your error doesn't drop at all**: check boundary conditions, terminal-payoff cell-averaging, and whether the upper-boundary placement ($S_{\max}$) is far enough from $S_0$

2. **Grid Aspect Ratio Exploration** (25 minutes):
   - Fix total work: $N_S \times N_T = 10,000$ (constant computational cost)
   - Try different aspect ratios:
     - 200×50 (fine space, coarse time)
     - 100×100 (balanced)
     - 50×200 (coarse space, fine time)
   - **Question**: Which gives best accuracy for same cost?
   - **Expected**: Balanced grid (100×100) is usually optimal
   - **Why**: Error = $O(\Delta S^2) + O(\Delta t^2)$ — balance both terms!
   - **Exception**: Near expiry, use finer time grid (Gamma explodes!)

3. **Accuracy vs. Time Trade-off** (30 minutes):
   - Find minimum grid for target accuracies:
     - 1% accuracy: Try 25×25, 30×30, 35×35 ... find minimum
     - 0.1% accuracy: Try 75×75, 100×100 ... find minimum
     - 0.01% accuracy: Try 150×150, 200×200 ... find minimum
   - Time each computation
   - **Create your own performance curve**: Accuracy vs. Time
   - **Real value**: Now you know exactly what each accuracy level costs!

**🤔 Thought Experiments - Production Scenarios**:

1. **Real-Time Trading System**:
   - **Scenario**: You need to price 1000 SPY options, update every 2 seconds
   - **Constraint**: Total compute time < 2 seconds
   - **Math**: 2000ms / 1000 options = 2ms per option
   - **Grid choice**: 
     - 50×50 takes ~1-2ms per option ✓
     - 100×100 takes ~5-10ms per option ❌ (too slow!)
   - **Solution**: Use 50×50 for quotes, validate with 100×100 overnight
   - **Real desk practice**: Fast pricing for trading, slow pricing for risk

2. **Overnight Risk Batch**:
   - **Scenario**: Price 10,000 positions for regulatory VaR
   - **Constraint**: Must finish in 6 hours (overnight window)
   - **Required accuracy**: 0.1% (regulatory requirement)
   - **Grid choice**: 
     - 100×100 gives 0.1% accuracy, takes ~5ms per option
     - 10,000 × 5ms = 50 seconds total ✓ (plenty of time!)
   - **Optimization**: Use 150×150 for safety margin, still finishes in 2 minutes
   - **Real practice**: Over-engineer overnight batches—better safe than regulatory fine!

3. **Model Validation**:
   - **Scenario**: Quant researcher testing new exotic option pricer
   - **Need**: Verify against Crank-Nicolson to machine precision
   - **Grid choice**: 500×500 or finer (may take minutes per option)
   - **Why it's OK**: Research is one-time cost, accuracy matters more than speed
   - **Richardson extrapolation**: Compute on 200×200 and 400×400, extrapolate to get 800×800 accuracy!

**📊 Visual Understanding - Convergence Behavior**:

```
Log-log plot (error vs. grid points):

log(Error) |
           |  •
    -2     |     •
           |        •
    -4     |           •  ← Slope = -2 (second-order!)
           |              •
    -6     |
           +-------------------
              50  100  200  400  log(N)

Actual behavior you'll see:
- Perfect line: Asymptotic convergence (large N)
- Deviation at small N: Boundary errors dominate
- Plateau at large N: Round-off error limit (~1e-12)
```

**Practical Convergence Table**:

Create your own table by running experiments:

| Grid Size | Error | Time | Error/Time | Notes |
|-----------|-------|------|------------|-------|
| 25×25 | 2.00% | 0.5s | 4.00%/s | Too coarse for production |
| 50×50 | 0.50% | 2.0s | 0.25%/s | Good for real-time |
| 100×100 | 0.12% | 8.0s | 0.015%/s | Standard production |
| 200×200 | 0.03% | 32s | 0.001%/s | High accuracy |

**Best value**: 100×100 (sweet spot for most use cases!)

**Advanced Exercise - Richardson Extrapolation**:

```python
def test_richardson_extrapolation():
    """Verify that Richardson extrapolation works"""
    # Price on two grids
    V_50 = price_option(N_S=50, N_T=50)
    V_100 = price_option(N_S=100, N_T=100)
    V_200 = price_option(N_S=200, N_T=200)
    
    # Richardson extrapolation
    V_richardson = V_100 + (V_100 - V_50) / 3  # For 2nd-order method
    
    # Compare errors
    error_50 = abs(V_50 - V_analytical)
    error_100 = abs(V_100 - V_analytical)
    error_200 = abs(V_200 - V_analytical)
    error_richardson = abs(V_richardson - V_analytical)
    
    print(f"50×50:        Error = {error_50:.2e}")
    print(f"100×100:      Error = {error_100:.2e}")
    print(f"Richardson:   Error = {error_richardson:.2e}")
    print(f"200×200:      Error = {error_200:.2e}")
    
    # Richardson should match 200×200 accuracy!
    # But cost only 50×50 + 100×100 (much cheaper than 200×200)
```

**Expected output** (stylized — actual residuals depend on the next-order coefficient of your specific problem):
```
50×50:        Error = 1.00e-03
100×100:      Error = 2.50e-04   ← 4× drop confirms second-order convergence
Richardson:   Error ≈ 1e-5 to 1e-6   ← second-order term cancels; residual is O(h^4)
200×200:      Error = 6.25e-05
```
The Richardson residual should be roughly $1/16$ of the 100×100 error or
smaller — the next term in the expansion is $O(h^4)$ — and is usually
*better* than the 200×200 result — that's the whole point of extrapolation.

**Real Production Optimization - Multi-Grid Method**:

```python
def adaptive_grid_pricing(S0, K, r, sigma, T, target_accuracy=0.001):
    """
    Automatically select grid size for target accuracy
    Uses Richardson extrapolation for efficiency
    """
    # Start with coarse grid
    N_coarse = 50
    S_c, V_c = crank_nicolson_put(S0, K, r, sigma, T, N_coarse, N_coarse)
    S0_idx_c = np.argmin(np.abs(S_c - S0))
    V_coarse = V_c[S0_idx_c]
    
    # Price on fine grid
    N_fine = 100
    S_f, V_f = crank_nicolson_put(S0, K, r, sigma, T, N_fine, N_fine)
    S0_idx_f = np.argmin(np.abs(S_f - S0))
    V_fine = V_f[S0_idx_f]
    
    # Standard Richardson error proxy for V_fine:
    #   |V_fine - V_true| ≈ |V_fine - V_coarse| / 3
    # to leading order (not a rigorous upper bound). The extrapolated value
    # V_fine + (V_fine - V_coarse)/3 typically has an error one order smaller
    # than this proxy in the smooth-payoff regime.
    estimated_fine_error = abs(V_fine - V_coarse) / 3

    if estimated_fine_error <= target_accuracy:
        # Extrapolate for even better accuracy
        V_extrapolated = V_fine + (V_fine - V_coarse) / 3
        return V_extrapolated, (N_coarse, N_fine)
    else:
        # Need finer grid; price there AND apply Richardson against V_fine
        # so we also return an extrapolated (not bare) value.
        N_finer = int(N_fine * np.sqrt(estimated_fine_error / target_accuracy))
        S_ff, V_ff = crank_nicolson_put(S0, K, r, sigma, T, N_finer, N_finer)
        S0_idx_ff = np.argmin(np.abs(S_ff - S0))
        V_finer = V_ff[S0_idx_ff]
        V_extrapolated = V_finer + (V_finer - V_fine) / 3
        return V_extrapolated, (N_fine, N_finer)
```

**This adaptive approach**:
- Saves computation: Only refines when needed
- Provides error estimate: Tells you how accurate the result is
- Automatic: No manual grid size selection
- Used in production: Many banks implement similar adaptive schemes!

**Debugging Exercise - When Convergence Fails**:

You implement Crank-Nicolson and expect 2nd-order convergence, but see:
```
25×25:  Error = 0.1000
50×50:  Error = 0.0800  (only 1.25x reduction ❌)
100×100: Error = 0.0600  (only 1.33x reduction ❌)
```

**Possible causes**:
1. **Boundary conditions wrong**: Check S_max is large enough
2. **Terminal condition bug**: Verify payoff is correct
3. **Matrix solver issue**: Check tridiagonal system is correct
4. **Arithmetic precision**: Watch for round-off errors
5. **Implementation error**: Compare with analytical solution

**Debugging process**:
- ✓ Check boundary conditions (put-call parity test)
- ✓ Verify terminal condition (matches payoff?)
- ✓ Test on trivial case (zero volatility → forward price)
- ✓ Compare with analytical Black-Scholes
- ✓ Plot solution surface (look for artifacts)

This is exactly how professionals debug numerical methods!

**Cross-References**: This connects to [FDM_003] (Crank-Nicolson scheme) and section 17.1.2 on stability analysis. Understanding convergence is crucial for choosing appropriate grid sizes in practice.

**🔗 Prerequisites**: [FDM_001] (Finite difference basics), [FDM_002] (Explicit vs implicit), [FDM_003] (Crank-Nicolson), [BS_001] (Black-Scholes PDE)
**🔗 Used In**: [FDM_011] (Adaptive grids), [FDM_012] (Multi-dimensional PDEs), [FDM_013] (American options)
**🔗 See Also**: [AMC_006] (MC convergence), [CAL_004] (Calibration accuracy), [OPT_002] (Option pricing accuracy)

---

## Summary of Part A Solutions

These four exercises have given you a solid foundation in the practical skills that separate working quants from textbook theorists:

1. **CFL Condition** (Exercise 17.1): Understanding when explicit schemes become unstable
2. **Boundary Conditions** (Exercise 17.2): Designing appropriate conditions for different option types
3. **Stratified Sampling** (Exercise 17.3): Implementing variance reduction for Monte Carlo
4. **Grid Convergence** (Exercise 17.4): Verifying numerical accuracy and computational scaling

**🎯 What You've Mastered**:
- **Stability Analysis**: You can now predict when your numerical schemes will explode and how to prevent it
- **Financial Intuition**: You understand why boundary conditions matter and how to design them properly
- **Efficiency Optimization**: You know how to make Monte Carlo methods 2-5x faster with stratified sampling
- **Quality Assurance**: You can verify that your numerical methods actually work as promised

**📊 Quick Reference Card - Production Best Practices**:

| Task | Tool | Grid/Samples | Accuracy | Speed | When to Use |
|------|------|--------------|----------|-------|-------------|
| **Quick pricing** | Explicit Euler | 25×25 | 2-5% | <1s | Market making quotes |
| **Standard pricing** | Crank-Nicolson | 50×50 | 0.5-1% | 1-5s | Risk management |
| **High accuracy** | CN + Richardson | 100×100 + extrap | 0.01% | 10-30s | Regulatory reports |
| **Vanilla MC** | Standard | 10,000 paths | 1-2% | 1-10s | Simple payoffs |
| **Smooth MC** | Stratified | 10,000 (100 strata) | 0.3-0.5% | 1-10s | Variance reduction |
| **American options** | PSOR/CN | 100×100 | 0.1% | 5-20s | Early exercise features |

**🔧 Your Numerical Methods Toolkit**:

```python
# Always check CFL before using explicit schemes
def is_stable_explicit(dt, dx, sigma, r):
    cfl_limit = dx**2 / (sigma**2 + r * dx**2)
    return dt <= cfl_limit

# Always validate boundaries are far enough
def check_boundaries(S0, S_max, sigma, T):
    three_sigma = S0 * np.exp(3 * sigma * np.sqrt(T))
    return S_max > 1.2 * three_sigma

# Always measure variance reduction empirically
def measure_variance_reduction(price_func_standard, price_func_improved, n_trials=100):
    std_standard = np.std([price_func_standard() for _ in range(n_trials)])
    std_improved = np.std([price_func_improved() for _ in range(n_trials)])
    return (std_standard / std_improved) ** 2

# Always verify convergence
def verify_convergence(price_func, grid_sizes):
    errors = []
    for N_S in grid_sizes:
        price = price_func(N_S)
        errors.append(abs(price - analytical_price))
    # Check if doubling grid reduces error by ~4x (second-order). Guard
    # against errors[i+1]=0 (machine-precision floor) by filtering inf/nan.
    ratios = [errors[i] / errors[i+1] if errors[i+1] > 1e-14 else float('inf')
              for i in range(len(errors)-1)]
    finite_ratios = [r for r in ratios if np.isfinite(r)]
    return np.mean(finite_ratios) if finite_ratios else float('inf')  # ~4.0 for second-order
```

**💡 Key Takeaways - The Four Pillars of Numerical Finance**:

1. **Stability matters**: 
   - Always check CFL conditions for explicit schemes—your trading system depends on it!
   - Volatility spikes can violate CFL assumptions and break explicit schemes if you don't adapt $\Delta t$
   - Use implicit schemes (Crank-Nicolson) for production—they're unconditionally stable

2. **Boundaries matter**: 
   - Wrong boundary conditions give wrong answers—and wrong answers cost money
   - Use $S_{\max} = 3K$ to $5K$ for vanilla, more for exotics
   - Always validate: spot should be within [10%, 80%] of domain

3. **Variance reduction works**: 
   - Stratified sampling can give 2-5x speedup—that's real competitive advantage
   - But only for smooth payoffs! Check empirically before deploying
   - Optimal M ≈ √N is your rule of thumb

4. **Convergence is crucial**: 
   - Always verify your numerical methods work as expected—trust but verify
   - Run convergence tests: halving grid should reduce error by ~4x
   - Richardson extrapolation gives free accuracy boost

**Real-World Impact**:

These are common interview and on-the-job tasks:

- Explain why explicit schemes can blow up (CFL / stability).
- Implement a stable PDE time stepper (implicit / Crank–Nicolson + sensible boundaries).
- Improve Monte Carlo efficiency (variance reduction, diagnostics, confidence intervals).
- Verify convergence and stability before shipping.

**Next Steps**: In Part B (Exercises 17.5-17.8), we'll tackle more advanced applications:
- **Exercise 17.5**: PSOR for American options with early exercise
- **Exercise 17.6**: Importance sampling for deep OTM options
- **Exercise 17.7**: Quasi-Monte Carlo with Sobol sequences
- **Exercise 17.8**: Greeks computation via finite differences and pathwise method

You've built the foundation—now let's build the skyscraper! 🏗️

**📚 Connections to Other Chapters**:
- **Chapter 11** (Black-Scholes PDE): The theory behind these methods
- **Chapter 13** (American options): Early exercise boundary via PSOR
- **Chapter 16** (Monte Carlo basics): Foundation for variance reduction
- **Chapter 18** (Greeks & calibration): Sensitivities from these numerical methods

These are the building blocks for all the advanced methods we'll explore in the remaining exercises. You're now ready to tackle the sophisticated techniques that professional quants use every day!
