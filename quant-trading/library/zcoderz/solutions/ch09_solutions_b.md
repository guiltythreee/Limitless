# Chapter 9 Solutions Part B: Exercise 9.25 + Summary

**Navigation**: [← Part A](ch09_solutions_a.md) | [Chapter 9 →](../chapters/ch09_ito_lemma_applications.md)

This file contains the solution for Exercise 9.25 and the chapter wrap-up. For Exercises 9.1–9.24, see Part A: [ch09_solutions_a.md](ch09_solutions_a.md).

---

## Quick Navigation

Jump to:
- [Exercise 9.25: Tanaka's Formula Preview](#exercise-9-25)
- [Summary](#summary)

---

<a id="exercise-9-25"></a>
### Exercise 9.25: Tanaka's Formula Preview

**Problem**: For the absolute value function $f(x) = |x|$, the classical $f''(x)$ doesn't exist at $x=0$. However, there's a generalized Itô formula:

$$
|W(t)| = \int_0^t \text{sgn}(W(s)) dW(s) + L_t
$$

where $L_t$ is the local time at zero.

- (a) Formally apply Itô's lemma away from zero and identify the issue
- (b) Numerically simulate $|W(t)|$ and the integral $\int_0^t \text{sgn}(W(s)) dW(s)$
- (c) Compute the difference and observe it grows with $t$
- (d) Research: what is local time and why does it appear?

**Solution**:

**(a) Formally apply Itô's lemma away from zero**

**Step 1**: For $f(x) = |x|$, we have:
- $f'(x) = \text{sgn}(x)$, where $\text{sgn}(x) = 1$ if $x \gt 0$ and $\text{sgn}(x) = -1$ if $x \lt 0$. (Convention: $\text{sgn}(0) = 0$ — the value at the origin is irrelevant for stochastic integration because Brownian motion spends Lebesgue-measure-zero time at $0$, and NumPy's `np.sign` follows this convention.)
- $f''(x) = 0$ for $x \neq 0$

**Step 2**: Apply Itô's lemma formally

$$
d|W(t)| = \text{sgn}(W(t)) dW(t) + \frac{1}{2} \cdot 0 \cdot dt = \text{sgn}(W(t)) dW(t)
$$


**Step 3**: Integrate

$$
|W(t)| = \int_0^t \text{sgn}(W(s)) dW(s)
$$


**Step 4**: The issue: This formula is **wrong**! The problem is that $f''(x)$ doesn't exist at $x=0$, and Brownian motion hits zero infinitely often. More precisely: $f''$ exists in the *distributional* sense as $2\delta_0$ (a Dirac mass at the origin). The missing **Itô second-order correction** $\frac{1}{2}\int_0^t f''(W_s) ds = \int_0^t \delta_0(W_s) ds$ is exactly the cumulative local time $L_t$ at zero (equivalently, $dL_t = \delta_0(W_t) dt$ in the formal differential form) — see part (d).

**Result**: $\boxed{\text{Formal Itô gives } |W(t)| = \int_0^t \text{sgn}(W(s)) dW(s); \text{ it is missing the local-time term } L_t}$

**(b) Numerically simulate $|W(t)|$ and the integral**

```python
import numpy as np
import matplotlib.pyplot as plt

def simulate_absolute_brownian(T=1.0, n_steps=10000):
    """
    Simulate |W(t)| and the integral of sgn(W(s))dW(s)
    """
    dt = T / n_steps
    t = np.linspace(0, T, n_steps + 1)
    
    # Generate Brownian motion
    dW = np.sqrt(dt) * np.random.normal(0, 1, n_steps)
    W = np.cumsum(np.concatenate([[0], dW]))
    
    # Compute |W(t)|
    abs_W = np.abs(W)
    
    # Compute integral of sgn(W(s))dW(s)
    sgn_W = np.sign(W[:-1])  # sgn(W(t_i))
    integral_sgn = np.cumsum(sgn_W * dW)
    
    return t, W, abs_W, integral_sgn

# Simulate
t, W, abs_W, integral_sgn = simulate_absolute_brownian()

# Plot results
plt.figure(figsize=(12, 8))

plt.subplot(2, 2, 1)
plt.plot(t, W, 'b-', label='W(t)')
plt.axhline(y=0, color='k', linestyle='--', alpha=0.5)
plt.xlabel('Time')
plt.ylabel('W(t)')
plt.title('Brownian Motion')
plt.legend()
plt.grid(True)

plt.subplot(2, 2, 2)
plt.plot(t, abs_W, 'r-', label='|W(t)|')
plt.xlabel('Time')
plt.ylabel('|W(t)|')
plt.title('Absolute Value of Brownian Motion')
plt.legend()
plt.grid(True)

plt.subplot(2, 2, 3)
plt.plot(t[1:], integral_sgn, 'g-', label='∫sgn(W(s))dW(s)')
plt.xlabel('Time')
plt.ylabel('Integral')
plt.title('Integral of sgn(W(s))dW(s)')
plt.legend()
plt.grid(True)

plt.subplot(2, 2, 4)
difference = abs_W[1:] - integral_sgn
# Note: discrete approximation; the true L_t is monotone non-decreasing and continuous.
# Euler noise of order sqrt(dt) can make this simulated proxy zig-zag or briefly turn negative.
plt.plot(t[1:], difference, 'm-', label='|W(t)| - ∫sgn(W(s))dW(s)')
plt.xlabel('Time')
plt.ylabel('Difference')
plt.title('Local Time L_t')
plt.legend()
plt.grid(True)

plt.tight_layout()
plt.show()
```

**Note:** The plotted curve is a discrete approximation — the true $L_t$ is monotone non-decreasing and continuous; the small oscillations you see are Euler-scheme noise of order $\sqrt{dt}$.

**(c) Compute the difference and observe it grows with $t$**

```python
# Compute the difference (local time)
local_time = abs_W[1:] - integral_sgn

# Plot local time
plt.figure(figsize=(10, 6))
plt.plot(t[1:], local_time, 'b-', linewidth=2)
plt.xlabel('Time')
plt.ylabel('Local Time L_t')
plt.title('Local Time at Zero')
plt.grid(True)

# Show that it grows with time
print(f"Local time at t=1 (single-path realization; varies): {local_time[-1]:.4f}")
```

**Sanity check (Monte Carlo)**

On a single path, $L_t$ is a random quantity; we compare its **mean** over many simulated paths to the theoretical $\mathbb{E}[L_t] = \sqrt{2t/\pi}$.

```python
# Monte Carlo: compare sample mean of L_1 to E[L_1] = sqrt(2/pi)
np.random.seed(123)
n_paths = 5000
N = 1000
T = 1.0
dt = T / N

L_T_samples = np.empty(n_paths)
for k in range(n_paths):
    dW = np.sqrt(dt) * np.random.randn(N)
    W = np.concatenate(([0.0], np.cumsum(dW)))
    sgn_W = np.sign(W[:-1])
    integral_sgn = np.sum(sgn_W * dW)
    L_T_samples[k] = abs(W[-1]) - integral_sgn  # Tanaka: L_T = |W_T| - ∫ sgn(W) dW

mean_L1 = L_T_samples.mean()
se_L1 = L_T_samples.std(ddof=1) / np.sqrt(n_paths)
print(f"Sample mean of L_1 over {n_paths} paths: {mean_L1:.4f} (SE ≈ {se_L1:.4f})")
print(f"Theoretical E[L_1] = E[|W_1|] = sqrt(2/pi) = {np.sqrt(2/np.pi):.4f}")
print(f"Discrepancy: {abs(mean_L1 - np.sqrt(2/np.pi)):.4f} (should be O(SE))")
```

**Expected result**: The local time $L_t$ grows over time and represents the *occupation density* at zero accumulated up to time $t$ — informally, how often the path returns to and lingers near zero, rescaled so the $\epsilon\downarrow 0$ limit is finite.

**(d) Research: what is local time and why does it appear?**

**Local Time Definition**:
Local time $L_t$ is the density of the occupation measure at a particular level — informally, the rescaled count of how often the path visits a neighbourhood of that level (here, zero). For Brownian motion:

$$
L_t = \lim_{\epsilon \downarrow 0} \frac{1}{2\epsilon} \int_0^t \mathbf{1}_{|W(s)| \le \epsilon} ds
$$


**Why it appears**:
1. **Non-differentiability**: The function $f(x) = |x|$ is not differentiable at $x=0$
2. **Infinite crossings**: Brownian motion crosses zero infinitely often in any time interval
3. **Quadratic variation**: The "jaggedness" of Brownian motion creates accumulation at zero
4. **Generalized Itô formula**: When $f''$ doesn't exist, we need to add local time

**Mathematical explanation**:
- The formal Itô formula gives: $|W(t)| = \int_0^t \text{sgn}(W(s)) dW(s)$
- But this is wrong because it ignores the contribution from the path crossing zero — formally, the missing distributional second derivative $f'' = 2\delta_0$ at the origin
- The correct formula is: $|W(t)| = \int_0^t \text{sgn}(W(s)) dW(s) + L_t$
- The local time $L_t$ compensates for that missing $\delta_0$ contribution at the origin

**Financial interpretation**:
- **Barrier options**: Local time appears in pricing barrier options that depend on hitting levels
- **Reflected Brownian motion**: Used in queueing theory and inventory management
- **Risk management**: Local time represents the "stickiness" of prices at certain levels

**Result**: $\boxed{\text{Local time } L_t \text{ is the occupation density at zero accumulated up to time } t \text{ and compensates for the non-differentiability of } |x| \text{ at zero}}$

**Key insight**: This demonstrates that Itô's lemma can be extended to functions that are not twice differentiable, but we need to add local time terms to account for the non-smooth behavior.

---

## Summary

**🎯 What We've Accomplished**: 

We've just climbed the most important mountain in quantitative finance. Itô's lemma isn't just another calculus trick—it's the Rosetta Stone that translates between random price movements and deterministic option values, between chaos and order, between gambling and science.

Look at what you now understand:

**The Mathematical Power**:
- You can differentiate functions of random processes (polynomial, exponential, trigonometric, radical—anything!)
- You grasp why $(dW)^2 = dt$ is the key that unlocks everything
- You see how the "extra term" $\frac{1}{2}f''(x)dt$ emerges from randomness itself
- You can work with two-variable formulas, products, and integration by parts in the stochastic world

**The Financial Reality**:
- Every Greek (delta, gamma, theta, vega) you see on a trading screen comes from Itô's lemma
- Volatility drag isn't a market inefficiency—it's pure mathematics
- Leveraged ETFs decay not due to fees but due to path-dependent rebalancing
- The Black-Scholes formula is just Itô's lemma + risk-neutral pricing

**The Practical Skills**:
- 25 progressively harder exercises mastered
- Python implementations for verification
- Real trading floor stories connecting theory to practice
- Both beginner intuition AND expert rigor

**💥 The Big Insights That Change How You See Markets**:

1. **Randomness squared becomes deterministic**: $(dW)^2 = dt$ means chaos has structure

2. **Convex functions of martingales drift upward**: Even zero-drift processes create positive second-order effects (this is why volatility has value!)

3. **The Greeks aren't independent**: They're all pieces of one mathematical object—the Taylor expansion of $V(S,t)$ under stochastic dynamics

4. **Path dependency matters**: Leveraged ETFs, Asian options, barrier options—whenever the path matters, Itô's lemma shows you exactly how

5. **Local time exists**: Even when functions aren't differentiable, we can extend Itô's lemma via local time (the Tanaka–Meyer–Itô formula for convex/semi-convex functions of semimartingales — see Karatzas–Shreve §3.7 and Revuz–Yor Ch VI)

**🎓 From Beginner to Expert**:

If you're a **beginner**, you now understand:
- Why options have value even with zero expected stock return
- Why high-volatility stocks need higher returns (volatility drag)
- How delta hedging works mathematically
- Why you should never hold leveraged ETFs long-term

If you're an **expert**, you now appreciate:
- The elegant structure of Itô's lemma as a second-order Taylor expansion
- How quadratic variation makes stochastic calculus fundamentally different
- The submartingale property of convex functions
- Extensions to local time and non-smooth functions

**🚀 What's Next**: 

In Chapter 10, everything comes together. We'll use Itô's lemma to derive the Black-Scholes equation—the most famous formula in quantitative finance. You'll see that Black-Scholes isn't magic; it's just:

$$
\text{Itô's lemma} + \text{Delta hedging} + \text{No arbitrage} = \text{Black-Scholes PDE}
$$


Every tool we've built in these 25 exercises will be essential:
- The two-variable formula → Black-Scholes PDE
- The product rule → Portfolio dynamics  
- GBM solutions → Stock price distributions
- Greeks from Itô → Hedging strategies
- Martingale properties → Risk-neutral pricing

You're now equipped to understand why options are priced the way they are, how market makers hedge billions of dollars of exposure, and how volatility trading actually works.

**📚 What You've Built**:

These aren't just solutions—they're a complete reference guide you can return to whenever you need to:
- Apply Itô's lemma to a new function
- Understand a Greek you encounter in practice  
- Debug a numerical simulation
- Explain to someone why stochastic calculus matters

Bookmark this chapter. You'll use it for years.

**The Journey Continues** →

The mathematics of randomness is now yours to command. Let's go price some options.
