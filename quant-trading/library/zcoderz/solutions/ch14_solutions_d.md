# Chapter 14 Solutions: Part D - Novikov Condition and Validity

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (This file - Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.11: Verifying Novikov in Standard Cases ⭐⭐](#exercise-14-11)
- [Exercise 14.12: When Novikov Fails—Pathological Examples ⭐⭐⭐](#exercise-14-12)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 4 - EXPERT (Validity Conditions)

```
14.1→...→14.6 → 14.7→14.8→14.9→14.10 → [14.11→14.12] → 14.13→14.14→14.15 → 14.16→...
  Foundation      Girsanov Theory       👉 YOU ARE HERE   Applications        Extensions
```

**What you've learned**: Girsanov's theorem and how to transform measures (Parts A-C)  
**What you're learning**: When does Girsanov work? How to diagnose failures  
**What's next**: Applying the theory to price options (Part E)

🔧 **Production focus**: Essential for implementing Girsanov in real code!  
💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## **PART D: Novikov Condition and Validity (Exercises 14.11-14.12)**

<a id="exercise-14-11"></a>
### Exercise 14.11: Verifying Novikov in Standard Cases ⭐⭐

📚 **Prerequisites**: [Exercise 14.7: Deriving the correction term](ch14_solutions_c.md#exercise-14-7) | [Exercise 14.10: Stochastic exponential](ch14_solutions_c.md#exercise-14-10)

**This exercise builds toward**: [Exercise 14.12: When Novikov fails](#exercise-14-12) | [Exercise 14.18: Monte Carlo implementation](ch14_solutions_g.md#exercise-14-18)

**Solution:**

> 💡 **The Big Picture**: This exercise shows when the Novikov condition holds, which is crucial for ensuring that the Girsanov theorem gives us a valid probability measure. The Novikov condition is sufficient for $Z_t$ to be a true martingale, so $\mathbb{E}[Z_T] = 1$ and $\mathbb{Q}$ is a probability measure.

> 📋 **Logical structure of $Z_t$ (read this first)**:
> 1. $Z_t = \mathcal{E}(M)_t$ with $M_t = -\int_0^t \theta_s dW_s$ is **always** a continuous local martingale, hence a non-negative supermartingale: $\mathbb{E}[Z_T] \le 1$.
> 2. Novikov is **sufficient** (not necessary) for $Z_t$ to be a true martingale; then $\mathbb{E}[Z_T] = 1$.
> 3. If Novikov fails, $Z_t$ **may** still be a true martingale — the only universal check is $\mathbb{E}[Z_T] = 1$.
> 4. If $Z_t$ is a strict local martingale, then $\mathbb{E}[Z_T] \lt 1$ (probability "leaks") and $\mathbb{Q}$ becomes a sub-probability measure. $\mathbb{E}[Z_T]$ is never infinite — it is always $\le 1$.

**🔍 Stability Check: Why Novikov Matters in Practice**

Before you use a Girsanov transformation in production code, you **must** verify the Novikov condition. Think of it like checking that your car has enough gas for the trip - if the condition fails, you won't reach your destination (a valid probability measure).

**Without Novikov**:
- Your Monte Carlo weights $Z_T$ may have very heavy tails (large but finite)
- Variance can be enormous, making results unreliable
- Prices become biased or meaningless
- You must separately verify $\mathbb{E}[Z_T] = 1$ to confirm $\mathbb{Q}$ is a probability measure (not a sub-probability)

**With Novikov**:
- $Z_t$ is a true martingale, so $\mathbb{E}[Z_T] = 1$ exactly
- Monte Carlo simulations are stable
- Risk-neutral pricing is valid
- No arbitrage opportunities

**Novikov Condition Quick Reference**

| $\theta_t$ Type | Novikov Holds? | Typical Use Case | Notes |
|----------------|----------------|------------------|-------|
| **Constant** | ✓ Always | Black-Scholes, constant Sharpe ratio | Simplest case: $\int_0^T \theta^2 dt = \theta^2 T \lt \infty$ |
| **Bounded** $\lvert\theta_t\rvert \leq M$ | ✓ Always | Capped volatility models, regulated risk | $\int_0^T \theta_t^2 dt \leq M^2 T \lt \infty$ |
| **Deterministic $L^2$** | ✓ Always | Time-varying risk premium | $\int_0^T \theta_t^2 dt \lt \infty$ deterministically |
| **OU process** | ✓ Usually | Mean-reverting interest rates, stoch vol | Mean-reversion bounds the integral |
| **Linear in $W_t$** | Conditional | Path-dependent feedback effects | For $\theta_t = \alpha W_t$, Novikov holds iff $\alpha T \lt \pi/2$ (equivalently $\alpha^2 T^2 \lt \pi^2/4$, Cameron-Martin); fails for large $\alpha T$ |
| **Singular at 0** | ✗ Fails | $\theta_t = c/\sqrt{t}$ | Integral diverges: $\int_0^T \frac{c^2}{t}dt = \infty$ |

> ⚠️ **Rule of Thumb**: If $\int_0^T \theta_t^2 dt$ is bounded by a **deterministic constant**, Novikov holds. If $\theta_t$ is bounded or deterministic with finite $L^2$ norm, you're typically safe.

**(a) Constant $\theta$**

**Step 1: Set up the integral**
For $\theta_t \equiv \theta$ (constant), we have:

$$\int_0^T \theta_t^2 dt = \int_0^T \theta^2 dt = \theta^2 T$$

**Step 2: Apply Novikov's condition**
Novikov's condition requires:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] = \mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\theta^2 T\right)\right] = \exp\left(\frac{1}{2}\theta^2 T\right) \lt \infty$$

**Step 3: Evaluate the condition**
Since this is a deterministic constant, it's always finite. Therefore, Novikov's condition holds for constant $\theta$.

**Step 4: Interpret the result**
This makes sense because:
- Constant $\theta$ is the simplest case
- The integral is just a deterministic constant
- The expectation of a constant is just the constant itself
- Any finite constant is less than infinity

🎯 **Financial insight**: Constant $\theta$ corresponds to a constant market price of risk, which is the standard assumption in the Black-Scholes model. This is why the Black-Scholes formula works - the Novikov condition is automatically satisfied.

**(b) Bounded $\theta_t$**

**Step 1: Set up the bound**
If $|\theta_t| \leq M$ for all $t$ (almost surely), then:

$$\int_0^T \theta_t^2 dt \leq \int_0^T M^2 dt = M^2 T$$

**Step 2: Apply the bound to Novikov's condition**
Therefore:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] \leq \mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}M^2 T\right)\right] = \exp\left(\frac{1}{2}M^2 T\right) \lt \infty$$

**Step 3: Interpret the result**
Since the expectation is bounded above by a finite constant, Novikov's condition holds.

**Step 4: Why this works**
This makes sense because:
- Bounded functions can't grow too large
- The integral is bounded by $M^2 T$
- The exponential of a bounded quantity is finite
- The expectation of a bounded random variable is finite

🎯 **Financial insight**: Bounded $\theta_t$ corresponds to a market price of risk that doesn't grow too large. This is a reasonable assumption in practice, as extreme market prices of risk would indicate market instability.

> 🧪 **Try it**: Suppose $|\theta_t|\le 3$ and $T=2$. Show that $\mathbb{E}^{\mathbb{P}}\left[\exp\left(\tfrac12\int_0^T\theta_t^2 dt\right)\right]\le e^{\tfrac12 \cdot 3^2\cdot 2}$.

**(c) Deterministic $\theta_t$**

**Step 1: Set up the expectation**
If $\theta_t$ is deterministic with $\int_0^T \theta_t^2 dt \lt \infty$, then:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] = \exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)$$

**Step 2: Interpret the result**
Since the integral is finite by assumption, the expectation is finite, so Novikov's condition holds.

**Step 3: Why this works**
This makes sense because:
- Deterministic functions don't have randomness
- The expectation of a deterministic quantity is just the quantity itself
- If the integral is finite, the exponential is finite
- No additional randomness means no additional complications

🎯 **Financial insight**: Deterministic $\theta_t$ corresponds to a market price of risk that changes over time in a predictable way. This is more realistic than constant $\theta$ but still manageable mathematically.

> ⚠️ **Common mistake**: Confusing Novikov (an exponential moment condition) with $\mathbb{E}[\int \theta^2] \lt \infty$ (a second-moment condition). The latter is not sufficient; Novikov controls the exponential.

**(d) Stochastic but light-tailed: Ornstein-Uhlenbeck process**

**Step 1: Set up the Ornstein-Uhlenbeck process**
For $\theta_t = \beta Y_t$ where $Y_t$ is an Ornstein-Uhlenbeck process:

$$dY_t = -\kappa Y_t dt + \sigma dW_t, \quad Y_0=0$$

**Step 2: Find the solution**
The solution is:

$$Y_t = \sigma \int_0^t e^{-\kappa(t-s)} dW_s$$

**Step 3: Analyze the distribution**
This is a Gaussian process with:
- Mean: $\mathbb{E}[Y_t] = 0$
- Variance: $\mathrm{Var}[Y_t] = \sigma^2 \int_0^t e^{-2\kappa(t-s)} ds = \frac{\sigma^2}{2\kappa}(1 - e^{-2\kappa t})$

**Step 4: A rigorous sufficient condition via Fernique**
Because $Y$ is a centered continuous Gaussian process on $[0,T]$, by Fernique's theorem there exists some $\alpha \gt 0$ such that

$$\mathbb{E}\big[\exp\{\alpha \sup_{0\le s\le T} Y_s^2\}\big] \lt \infty.$$

Moreover, for all $T \gt 0$ we have the pathwise bound

$$\int_0^T Y_t^2 dt \le T \sup_{0\le s\le T} Y_s^2.$$

Hence for $\theta_t = \beta Y_t$,

$$
\mathbb{E}\Big[\exp\Big(\tfrac12\int_0^T \theta_t^2 dt\Big)\Big]
\le \mathbb{E}\Big[\exp\Big(\tfrac12\beta^2 T \sup_{0\le s\le T} Y_s^2\Big)\Big] \lt \infty
$$

provided $\tfrac12\beta^2 T \lt \alpha$. Therefore, for every fixed $T$ there exists a threshold $\beta_{\max}(T,\kappa,\sigma)\gt0$ such that if $|\beta|\lt\beta_{\max}$, Novikov holds. Mean reversion (larger $\kappa$ and/or smaller $\sigma$) increases this margin.

**Step 5: Practical interpretation**
- On any finite horizon $T$, Novikov holds for OU-based $\theta_t=\beta Y_t$ whenever $|\beta|$ is sufficiently small; in typical calibrated models, this is satisfied.
- The argument avoids the incorrect claim that $\int_0^T Y_t^2 dt$ is bounded a.s.; it is not. What we use is a Gaussian tail bound (Fernique) to control exponential moments.

🎯 **Financial insight**: The Ornstein-Uhlenbeck process is a popular model for interest rates and volatility because it's mean-reverting. The mean-reversion property ensures that the process doesn't grow too large, which is exactly what we need for the Novikov condition to hold.

**Numerical Example: Ornstein-Uhlenbeck with Explicit Calculations**

Let's verify Novikov for a concrete OU process with specific parameters:

**Setup**:
- $dY_t = -\kappa Y_t dt + \sigma dW_t$ with $Y_0 = 0$
- Parameters: $\kappa = 1.0$ (mean reversion speed), $\sigma = 0.3$ (volatility)
- $\theta_t = \beta Y_t$ with $\beta = 0.5$
- Time horizon: $T = 1$ year

**Step 1: Analyze the long-run variance**

As $t \to \infty$, the OU process reaches a stationary distribution:

$$\mathrm{Var}[Y_\infty] = \frac{\sigma^2}{2\kappa} = \frac{0.3^2}{2 \times 1.0} = \frac{0.09}{2} = 0.045$$

Therefore, $Y_t \sim \mathcal{N}(0, 0.045)$ asymptotically, which means:

$$|Y_t| \lesssim 3\sqrt{0.045} \approx 0.636 \text{ with high probability}$$

**Step 2: Bound $\theta_t^2$**

Since $\theta_t = \beta Y_t = 0.5 Y_t$:

$$\theta_t^2 = 0.25 Y_t^2$$

The expected value of $Y_t^2$ is bounded:

$$\mathbb{E}[Y_t^2] = \mathrm{Var}[Y_t] \leq \frac{\sigma^2}{2\kappa} = 0.045$$

**Step 3: Heuristic magnitude check (not a proof)**

Using $\mathbb{E}[Y_t^2] = \mathrm{Var}(Y_t) \le \sigma^2/(2\kappa)$ we get

$$\mathbb{E}\Big[\int_0^T Y_t^2 dt\Big] \le \frac{\sigma^2 T}{2\kappa} = 0.045.$$

For $\beta=0.5$ this yields $\mathbb{E}[\int_0^T \theta_t^2 dt] \le 0.01125$, suggesting the exponential moment is well-behaved in practice. The rigorous guarantee, however, comes from the Fernique-based bound above.

**Step 4: Verification in practice**
In Monte Carlo, you would confirm stability via the diagnostics in this file (mean of $Z_T$ near 1, low CV, reasonable max weights) rather than relying on the expectation bound alone.

**Step 5: Sample path illustration (conceptual description)**

Imagine simulating 1000 paths of $Y_t$:
```
t = 0.0: Y = 0.000 (deterministic start)
t = 0.2: Y ≈ N(0, 0.0148) (building variance: 0.045·(1-e^(-0.4)))
t = 0.5: Y ≈ N(0, 0.0284) (approaching steady state: 0.045·(1-e^(-1.0)))
t = 1.0: Y ≈ N(0, 0.0389) (near stationary variance: 0.045·(1-e^(-2.0)))

Most paths stay within [-0.6, 0.6] with high probability
(OU has unbounded Gaussian support; 3σ ≈ 0.64 from stationary variance)
Mean reversion prevents systematic explosive growth
θ_t = 0.5 Y_t also remains bounded in distribution
```

**Conclusion**: With $\kappa = 1.0$, $\sigma = 0.3$, $\beta = 0.5$, and $T = 1$, the Novikov condition is **satisfied** because the mean-reverting OU process keeps $Y_t$ (and hence $\theta_t$) bounded in distribution, ensuring the exponential moment is finite.

> 🎯 **Practitioner tip**: In practice, check:
> 1. **Mean reversion**: Is $\kappa \gt 0$ and sufficiently large?
> 2. **Volatility**: Is $\sigma/\kappa$ small (low stationary variance)?
> 3. **Scaling**: Is $\beta$ moderate (not too large)?
> 
> If yes to all three, Novikov typically holds.

> 🧠 **Expert note**: A sufficient condition is Kazamaki's criterion (weaker than Novikov; Novikov $\Rightarrow$ Kazamaki). In many stochastic volatility models, verifying Kazamaki can succeed even when Novikov is inconclusive.

---

📌 **Key Takeaways - Exercise 14.11**

1. **Main Result**: Novikov holds for constant, bounded, or deterministic $L^2$ processes, and typically for mean-reverting processes like OU
2. **Why It Matters**: Before using Girsanov in production, you MUST verify Novikov to ensure valid probability measures
3. **Common Mistake**: Assuming Novikov always holds (it doesn't! Singular or explosive $\theta_t$ can violate it)
4. **Remember**: If $\int_0^T \theta_t^2 dt$ is bounded by a deterministic constant, Novikov holds
5. **Next Step**: Learn what happens when Novikov fails and how to diagnose it (Exercise 14.12)

---

<a id="exercise-14-12"></a>
### Exercise 14.12: When Novikov Fails—Pathological Examples ⭐⭐⭐

📚 **Prerequisites**: [Exercise 14.11: Novikov verification](#exercise-14-11) | [Exercise 14.6: Strict local martingales](ch14_solutions_b.md#exercise-14-6)

**This exercise builds toward**: [Exercise 14.18: Monte Carlo diagnostics](ch14_solutions_g.md#exercise-14-18) | [Exercise 14.19: Stability checks](ch14_solutions_g.md#exercise-14-19)

**Solution:**

> 💡 **The Big Picture**: This exercise shows what happens when the Novikov condition fails. These are pathological cases that demonstrate why the Novikov condition is necessary for the Girsanov theorem to work properly.

**(a) Singular $\theta_t$ near $t=0$**

**Step 1: Set up the singular function**
For $\theta_t = \frac{c}{\sqrt{t}}$ with $t \gt 0$:

**Step 2: Compute the integral**

$$\int_0^T \theta_t^2 dt = \int_0^T \frac{c^2}{t} dt = c^2 \lim_{\delta \to 0^+} \int_\delta^T \frac{1}{t} dt = c^2 \lim_{\delta \to 0^+} (\ln T - \ln \delta) = \infty$$

**Step 3: Identify the problem**
The integral diverges because $\ln \delta \to -\infty$ as $\delta \to 0^+$ (so we can't extend the antiderivative to the boundary $t=0$).

**Step 4: Check Novikov's condition**
Novikov's condition fails because:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] = \mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2} \cdot \infty\right)\right] = \infty$$

**Step 5: Interpret the failure**
The Novikov sufficient condition is violated. The exponent in $Z_T$ involves $\int_0^T \theta_s dW_s$ and $\int_0^T \theta_s^2 ds$; with $\int_0^T \theta_s^2 ds = \infty$ the stochastic integral is not even well-defined as an $L^2$ Itô integral. The standard construction of $Z_T$ via $\mathcal{E}(M)_T$ breaks down (the Itô integral $\int_0^t \theta_s dW_s$ is undefined for all $t \gt 0$, since $\int_0^t \theta_s^2 ds = \infty$), so $Z_T$ is not well-defined; or, alternatively, even after localization, $Z_T$ may be a strict local martingale with $\mathbb{E}[Z_T] \lt 1$, in which case $\mathbb{Q}$ defined via $Z_T$ is only a sub-probability measure.

**Step 6: Why this is pathological**
The function $\theta_t = \frac{c}{\sqrt{t}}$ has a singularity at $t=0$, which makes the integral diverge. This is a classic example of a function that's "too singular" for the Novikov condition to hold.

🎯 **Financial insight**: This pathological case shows why we need the Novikov condition. Without it, we could have "explosive" market prices of risk that would make risk-neutral pricing impossible.

> ✅ **Checklist when Novikov fails**
- Investigate alternative conditions (Kazamaki, Beneš)
- Consider truncation/localization and stopping-time arguments
- Revisit model specification (e.g., remove singularities near 0)

**(b) Explosive growth: $\theta_t = e^t$**

**Step 1: Set up the explosive function**
For $\theta_t = e^t$:

**Step 2: Compute the integral**

$$\int_0^T \theta_t^2 dt = \int_0^T e^{2t} dt = \left[\frac{1}{2}e^{2t}\right]_0^T = \frac{1}{2}(e^{2T} - 1)$$

**Step 3: Check Novikov's condition**
Novikov's condition requires:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] = \mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{4}(e^{2T} - 1)\right)\right] = \exp\left(\frac{1}{4}(e^{2T} - 1)\right) \lt \infty$$

**Step 4: Evaluate the condition**
This is finite for any finite $T$, so Novikov actually **does hold** despite rapid growth.

**Step 5: Key difference from part (a)**
In part (a), the integral diverges due to a singularity at $t=0$, while in part (b), the integral is finite (though large) for any finite $T$. Novikov's condition only requires the expectation to be finite, not small.

**Step 6: Why this works**
Even though $\theta_t = e^t$ grows very rapidly, the integral is still finite for any finite time horizon. The Novikov condition only cares about finiteness, not about how large the value is.

🎯 **Financial insight**: This shows that the Novikov condition is about finiteness, not about reasonable values. Even "explosive" growth can satisfy the Novikov condition as long as the integral remains finite.

> 🧪 **Try it**: For $\theta_t=e^t$, compute $\mathbb{E}^{\mathbb{P}}\left[\exp\left(\tfrac12\int_0^T \theta_t^2 dt\right)\right]$ and confirm it is finite for any fixed $T$.

**(c) Strict local martingale example (corrected)**

**Step 1: Use the inverse 3D Bessel process**
Let $(R_t)_{t\ge0}$ be the 3D Bessel process started at $R_0=r_0 \gt 0$, which solves

$$dR_t = dW_t + \frac{1}{R_t} dt, \quad R_0=r_0.$$

Then the process $M_t := 1/R_t$ is a nonnegative local martingale with $M_0 = 1/r_0$. To use this as a Radon-Nikodym density we need $Z_0 = 1$, so we **normalize**:

$$Z_t := \frac{M_t}{M_0} = \frac{r_0}{R_t}.$$

(Equivalently, take $r_0 = 1$ as in Lawler's convention.)

**Step 2: $M_t$ is strict (not a true martingale)**
It is known that $\mathbb{E}[M_t] \lt M_0 = 1/r_0$ for all $t \gt 0$; hence $M$ (and therefore $Z$) is a strict local martingale. Lawler (*Stochastic Calculus: An Introduction with Applications*, Example 5.3.4) gives a tilting argument showing $M_t$ reaches infinity in finite time under the tilted measure, which is the standard way to see $M_t$ cannot be a true martingale. The exact statement $\mathbb{E}[M_t] \to 0$ as $t \to \infty$ is shown via finer arguments (Revuz-Yor §VIII; Karatzas-Shreve §3.5). The intuition that $R_t$ drifts away from zero (3D Brownian motion is transient) is correct but only the qualitative half of the story; the rigorous proof is via tilting.

**Step 3: Consequence for measure changes**
Using $Z_t = r_0/R_t$ as a candidate Radon–Nikodym density, we get

$$\mathbb{Q}(\Omega) = \mathbb{E}^{\mathbb{P}}[Z_T] = \frac{\mathbb{E}[M_T]}{M_0} \lt 1,$$

so the total mass is strictly less than 1 and $\mathbb{Q}$ is not a probability measure (only a sub-probability). This is the canonical example that positive local martingales need not be true martingales.

🎯 **Financial insight**: Positive local martingale does not imply valid density. Always verify $\mathbb{E}[Z_T]=1$ (e.g., via Novikov/Kazamaki) before using a density in pricing.

**Visual contrast: true martingale vs strict local martingale density**

```
TRUE MARTINGALE Z_t                  STRICT LOCAL MARTINGALE Z_t
(Novikov holds, E[Z_T] = 1)          (E[Z_T] < 1; probability "leaks")

   Z_t                                  Z_t
    |                                    |
  3 |       *                          3 |          *  (rare spike)
    |    * *  *   *                      |
  2 |  *  * *  * *   *                 2 |
    |    *  *  *  *  *                   |
  1 |* - - - - - - - - - mean=1        1 |* - - - - - - - - - - -
    |    *    *    *                     |  *
    |       *     *                      |    *  *
  0 |____________________ t            0 |______ * *_* *_*_*_*___ t
    0                   T                0                       T

Both paths start at Z_0 = 1.         Both paths start at Z_0 = 1.
Paths fluctuate around 1.            Most paths drift toward 0;
Bounded variance.                    a few rare spikes try to
E[Z_T] = 1 exactly.                  compensate but don't quite
                                     reach E[Z_T] = 1. Probability
                                     mass is lost to "infinity".
```

(Schematic — actual $M_t = 1/R_t$ paths drift toward 0 with rare spikes; key takeaway is $\mathbb{E}[M_t] \lt 1$.)

**(d) Practical consequence**

> ⚠️ **Critical Warning**: Using an invalid Radon-Nikodym derivative can lead to serious problems in practice!

**Step 1: Not a probability measure**
$\mathbb{Q}(\Omega) \lt 1$, violating the basic definition of a probability measure. This means we don't have a valid probability space.

**Step 2: Arbitrage opportunities**
You could construct strategies that appear to have positive expected value under $\mathbb{Q}$ but are actually risk-free arbitrages. This would break the no-arbitrage principle.

**Step 3: Inconsistent pricing**
Different derivatives might be priced inconsistently, leading to arbitrage opportunities. The pricing framework would be internally inconsistent.

**Step 4: Hedging failures**
Delta-hedging strategies based on $\mathbb{Q}$ would fail because the measure doesn't properly represent the market. Hedging would be ineffective.

**Step 5: Model breakdown**
The fundamental theorem of asset pricing would fail, as the risk-neutral measure would not exist. The entire theoretical framework would collapse.

**Step 6: The key insight**
A valid Radon-Nikodym derivative must have expectation exactly equal to 1, not just finite. This ensures that the transformed measure is a proper probability measure that preserves the total probability mass.

🎯 **Financial insight**: This is why the Novikov condition is so crucial in practice. Without it, we could end up with pricing models that are internally inconsistent and lead to arbitrage opportunities. The Novikov condition is the mathematical safeguard that ensures our risk-neutral pricing framework is sound.

> 🎯 **Practitioner lens**: In Monte Carlo, a failing density process manifests as unstable or biased importance weights. Diagnostics: monitor mean of $Z_T$ vs 1, the coefficient of variation of $Z_T$, and tail mass (e.g., proportion with $Z_T \gt 10$). If unstable, reduce horizon, cap $\theta$, or switch schemes.

---

## 🚨 Failure Mode Analysis: When Novikov Fails in Production

When the Novikov condition fails, your Monte Carlo simulation will exhibit specific warning signs. Here's how to detect, diagnose, and remedy the problem:

### Detection: Warning Signs of Novikov Failure

**🔴 Red Flags (Immediate Action Required)**:
1. **Extreme weights**: $\max(Z_T) \gt 100$ or $\min(Z_T) \lt 0.01$
2. **Biased normalization**: $|\mathbb{E}[Z_T] - 1.0| \gt 0.1$
3. **High variance**: $\mathrm{CV}(Z_T) = \frac{\text{Std}(Z_T)}{\mathbb{E}[Z_T]} \gt 1.0$
4. **Tail mass**: More than 5% of paths have $Z_T \gt 10$
5. **Price instability**: Doubling $N$ changes price by more than 10%

**🟡 Yellow Flags (Monitor Carefully)**:
1. **Moderate variance**: $0.5 \lt \mathrm{CV}(Z_T) \lt 1.0$
2. **Occasional spikes**: Rare paths with $Z_T \gt 50$
3. **Slow convergence**: Standard error decreases slower than $1/\sqrt{N}$
4. **Non-normal Z distribution**: Heavy tails, high skewness

### Production Diagnostic: Checking Novikov Stability

In production code, always check these key metrics before trusting your Monte Carlo results:

```pseudo
FUNCTION check_novikov_stability(Z_T_samples):
    """Check if Girsanov transformation is stable and valid"""
    
    // Basic statistics
    mean_Z := mean(Z_T_samples)
    std_Z := std(Z_T_samples)
    max_Z := max(Z_T_samples)
    cv_Z := std_Z / mean_Z  // coefficient of variation
    
    // Effective sample size (importance sampling efficiency)
    ESS := length(Z_T_samples)^2 / sum(Z_T_samples^2)
    ESS_ratio := ESS / length(Z_T_samples)
    
    // Tail weight analysis
    extreme_high := count(Z_T_samples > 10) / length(Z_T_samples)
    very_extreme := count(Z_T_samples > 100) / length(Z_T_samples)
    
    PRINT "════════════════════════════════════════════════════════"
    PRINT "NOVIKOV STABILITY DIAGNOSTICS"
    PRINT "════════════════════════════════════════════════════════"
    PRINT "Mean(Z_T):      ", format(mean_Z, ".6f"), " (should be ≈ 1.000)"
    PRINT "Std(Z_T):       ", format(std_Z, ".6f")
    PRINT "Max(Z_T):       ", format(max_Z, ".4f")
    PRINT "CV(Z_T):        ", format(cv_Z, ".4f"), " (warning if > 0.5)"
    PRINT "ESS/N ratio:    ", format(ESS_ratio, ".4f"), " (warning if < 0.1)"
    PRINT "% paths > 10:   ", format(extreme_high * 100, ".2f"), "%"
    PRINT "% paths > 100:  ", format(very_extreme * 100, ".2f"), "%"
    PRINT "════════════════════════════════════════════════════════"
    
    // Issue warnings
    critical_issues := 0
    warnings := 0
    
    IF abs(mean_Z - 1.0) > 0.1:
        PRINT "🔴 CRITICAL: Mean deviates from 1.0 - measure not normalized"
        critical_issues += 1
    ELSE IF abs(mean_Z - 1.0) > 0.01:
        PRINT "🟡 WARNING: Mean deviates from 1.0 - may need more samples"
        warnings += 1
    
    IF cv_Z > 1.0:
        PRINT "🔴 CRITICAL: High CV - importance weights highly variable"
        critical_issues += 1
    ELSE IF cv_Z > 0.5:
        PRINT "🟡 WARNING: Moderate CV - some instability in weights"
        warnings += 1
    
    // NOTE: max_Z > 100 and very_extreme > 0.001 overlap by construction
    // (a single path with Z_T > 100 triggers both). Merge into one check
    // to avoid double-counting critical_issues.
    IF max_Z > 100 OR very_extreme > 0.001:
        PRINT "🔴 CRITICAL: Extreme weights detected (max Z_T > 100 or >0.1% of paths > 100) - potential blow-up"
        critical_issues += 1
    ELSE IF max_Z > 10:
        PRINT "🟡 WARNING: Large weights detected - monitor carefully"
        warnings += 1
    
    IF ESS_ratio < 0.01:
        PRINT "🔴 CRITICAL: Very low effective sample size (< 1%)"
        critical_issues += 1
    ELSE IF ESS_ratio < 0.1:
        PRINT "🟡 WARNING: Low effective sample size (< 10%)"
        warnings += 1
    
    // Recommendations
    IF critical_issues > 0:
        PRINT ""
        PRINT "🔴 CRITICAL ISSUES: DO NOT use these results!"
        PRINT "Remedies:"
        PRINT "  1. Reduce time horizon T (try T/2 or T/4)"
        PRINT "  2. Cap |θ_t| to maximum value (e.g., |θ| ≤ 2)"
        PRINT "  3. Use alternative scheme (Kazamaki, localization)"
        PRINT "  4. Verify Novikov condition analytically"
    ELSE IF warnings > 0:
        PRINT ""
        PRINT "🟡 WARNINGS DETECTED - proceed with caution"
        PRINT "Suggestions:"
        PRINT "  1. Increase sample size N (try 10× current)"
        PRINT "  2. Monitor convergence with increasing N"
        PRINT "  3. Consider variance reduction techniques"
        PRINT "  4. Compare with analytical/alternative methods"
    ELSE:
        PRINT ""
        PRINT "✓ ALL CHECKS PASSED - Novikov condition appears satisfied"
    
    PRINT "════════════════════════════════════════════════════════"
    
    RETURN {
        "mean_Z": mean_Z,
        "cv_Z": cv_Z,
        "ESS_ratio": ESS_ratio,
        "critical_issues": critical_issues,
        "warnings": warnings
    }
```

### Remedies: How to Fix Novikov Failures

When Novikov fails, here are practical strategies to fix the problem:

**Strategy 1: Truncate/Cap $\theta_t$** (Conservative Approach)
```pseudo
// Instead of unbounded θ:
theta_t := (mu - r) / sigma  // Can be arbitrarily large

// Use capped version:
theta_max := 2.0  // reasonable cap for Sharpe ratio
theta_t := clip((mu - r) / sigma, -theta_max, theta_max)

// Effect: Bounded θ ensures Novikov holds
// Trade-off: Model error, less accurate measure change
// When to use: Quick fix for production stability
```

**Strategy 2: Reduce Time Horizon** (Localization)
```pseudo
// Instead of simulating full period [0, T]:
T_full := 2.0  // Original horizon

// Break into smaller sub-periods:
K := 4  // Number of sub-periods
T_sub := T_full / K  // Each sub-period shorter

Z_total := 1.0
FOR k in 1:K:
    Z_k := compute_density(theta, T_sub)
    CHECK novikov_stability(Z_k)  // Verify each period
    Z_total *= Z_k

// Effect: Smaller T → smaller ∫θ²dt → better Novikov behavior
// Trade-off: More computational steps
// When to use: Long-dated options, high volatility
```

**Strategy 3: Switch to Kazamaki Condition** (Weaker Requirement)
```pseudo
// Kazamaki: E[exp((1/2) M_T)] < ∞, where M_t = -∫₀ᵗ θ_s dW_s
// is the continuous local martingale driving Z = ε(M).
// This is weaker than Novikov: Novikov ⇒ Kazamaki.
// Do NOT confuse with the L^p / reverse-Hölder condition
// E[Z_T^p] < ∞ (also a sufficient condition, but distinct).

// Check Kazamaki via MC:
M_T_samples := -∫₀ᵀ θ_s dW_s  // simulate the driving local martingale
exp_half_M := exp(0.5 * M_T_samples)
IF mean(exp_half_M) < REASONABLE_BOUND:
    PRINT "Kazamaki condition likely satisfied"
    PRINT "Proceed with caution, monitor stability"

// When to use: When Novikov fails but process is light-tailed
// Reference: Klebaner Theorem 8.15-8.16; Revuz-Yor Ch. VIII
```

**Strategy 4: Direct Simulation Under $\mathbb{Q}$** (Avoid Reweighting)
```pseudo
// Instead of: Simulate under P with importance weights
// Use: Simulate directly under Q (risk-neutral measure)

// Under Q, stock has drift r (not μ):
S_T := S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)

// No density Z_T needed - no Novikov issue!
// Trade-off: Less flexible for calibration
// When to use: When reweighting consistently fails
```

### Real-World Example: Detecting and Fixing Failure

**Scenario: Path-dependent market price of risk (can destabilize Novikov)**

```
═══════════════════════════════════════════════════════════════
INITIAL ATTEMPT (FAILS):
═══════════════════════════════════════════════════════════════
Parameters: 
  • α = 1.0 (feedback strength)
  • T = 2 years (long horizon)
  • Market price of risk: θ_t = α · W_t (path-dependent)
  
Notes:
  • Here ∫₀ᵀ θ_t² dt = α² ∫₀ᵀ W_t² dt is random. Exponential moments can be problematic for large T or α, leading to unstable importance weights.

Simulation Results (N = 100,000):
════════════════════════════════════════════════════════════════
NOVIKOV STABILITY DIAGNOSTICS
════════════════════════════════════════════════════════════════
Mean(Z_T):       0.8543  (should be ≈ 1.000)
Std(Z_T):        1.2789
Max(Z_T):        247.3   
CV(Z_T):         1.4976  (warning if > 0.5)
ESS/N ratio:     0.0087  (warning if < 0.1)
% paths > 10:    8.32%
% paths > 100:   0.14%
════════════════════════════════════════════════════════════════
🔴 CRITICAL: Mean deviates from 1.0 - measure not normalized
🔴 CRITICAL: High CV - importance weights highly variable
🔴 CRITICAL: Extreme weights detected (max Z_T > 100 or >0.1% of paths > 100) - potential blow-up
🔴 CRITICAL: Very low effective sample size (< 1%)

🔴 CRITICAL ISSUES: DO NOT use these results!

═══════════════════════════════════════════════════════════════
REMEDY APPLIED: Reduce Time Horizon
═══════════════════════════════════════════════════════════════
New Parameters:
  • T = 0.5 years (reduced from 2 years)
  • All other parameters unchanged
  
New Novikov integral (expected value; the integral itself is random):
  E[∫₀ᵀ θ_t² dt] = α² · E[∫₀ᵀ W_t² dt] = α² · T²/2 = 1.0 · 0.125 = 0.125

New Results (N = 100,000):
════════════════════════════════════════════════════════════════
Mean(Z_T):       0.9912  ✓ Good
Std(Z_T):        0.3391  ✓ Acceptable
Max(Z_T):        4.21    ✓ Reasonable
CV(Z_T):         0.3421  ✓ Low
ESS/N ratio:     0.3156  ✓ Good
% paths > 10:    0.00%   ✓ No extreme weights
% paths > 100:   0.00%   ✓ No outliers
════════════════════════════════════════════════════════════════
✓ ALL CHECKS PASSED - Novikov condition appears satisfied
════════════════════════════════════════════════════════════════

For longer maturities or larger α: Use multiple sub-periods, reduce α, or cap θ.
```

> 🎯 **Production Best Practice**: 
> - **Always** run `check_novikov_stability()` before trusting MC results
> - **Automate** the check in your pricing pipeline
> - **Set alerts** for CV > 0.5 or ESS/N < 0.1
> - **Document** when you use remedies (capping, localization)
> - **Validate** against alternative methods when possible

---

📌 **Key Takeaways - Exercise 14.12**

1. **Main Result**: Novikov fails for singular $\theta_t$ (e.g., $c/\sqrt{t}$) or when $Z_T$ is a strict local martingale with $\mathbb{E}[Z_T] \lt 1$
2. **Why It Matters**: Failure leads to invalid measures, biased Monte Carlo, and arbitrage opportunities
3. **Common Mistake**: Not checking Novikov stability before trusting simulation results
4. **Remember**: Always monitor mean of $Z_T$, CV of $Z_T$, and ESS/N ratio in production code
5. **Next Step**: Apply the theory to price real options (Part E)

---

## 📋 Part D Quick Reference Card

| Concept | Formula/Condition | Interpretation |
|---------|-------------------|----------------|
| **Novikov Condition** | $\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] \lt \infty$ | Ensures $\mathbb{Q}$ is valid probability measure |
| **Constant θ** | $\int_0^T \theta^2 dt = \theta^2 T$ | Always satisfies Novikov |
| **Bounded θ** | $\lvert\theta_t\rvert \leq M$ | Always satisfies Novikov |
| **Deterministic $L^2$** | $\int_0^T \theta_t^2 dt \lt \infty$ (deterministic) | Always satisfies Novikov |
| **Mean-Reverting** | $d\theta_t = -\kappa\theta_t dt + \sigma dW_t$ | Usually satisfies Novikov |
| **Singular at 0** | $\theta_t = c/\sqrt{t}$ | Violates Novikov |
| **Stability Check** | $\mathrm{CV}(Z_T) \lt 0.5$, $\mathrm{ESS}/N \gt 0.1$ | Production diagnostics |
| **Kazamaki** | $\mathbb{E}[\exp(\tfrac{1}{2} M_T)] \lt \infty$ where $M_T = -\int_0^T \theta_s dW_s$ | Weaker than Novikov; Novikov $\Rightarrow$ Kazamaki |
| **L^p / reverse-Hölder** | $\mathbb{E}[Z_T^p] \lt \infty$ for some $p \gt 1$ | Separate sufficient condition (do not confuse with Kazamaki) |

---

## ✅ Self-Check: Do You Understand Part D?

Before moving to Part E, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] What does the Novikov condition ensure?
- [ ] Why must $\mathbb{E}[Z_T] = 1$ for a valid measure change?
- [ ] What's the difference between a local martingale and a true martingale?
- [ ] How does mean reversion help satisfy Novikov?

**Computational Skills:**
- [ ] Can you verify Novikov for constant θ?
- [ ] Can you verify Novikov for bounded θ?
- [ ] Can you identify when Novikov fails (singular, explosive cases)?
- [ ] Can you implement `check_novikov_stability()` diagnostics?

**Practical Application:**
- [ ] When should you suspect Novikov failure in Monte Carlo?
- [ ] What are the warning signs (CV, ESS/N, extreme weights)?
- [ ] What remedies exist when Novikov fails?
- [ ] Why does reducing time horizon help?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part E.**

---

## 🎯 What's Next in Part E?

You've mastered when Girsanov works and when it fails! Now apply it to real derivatives:
- Price European calls using two methods (Exercise 14.13)
- Price digital (binary) options with hedging challenges (Exercise 14.14)
- Price path-dependent Asian options (Exercise 14.15)
- See theory translate directly into option prices

**[Continue to Part E: Applications to Option Pricing →](ch14_solutions_e.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part E →](ch14_solutions_e.md)**
