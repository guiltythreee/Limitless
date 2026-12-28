# Chapter 14 Solutions: Part C - Girsanov Theorem Derivation

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (This file - Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.7: Deriving the -(1/2) θ^2 t Term ⭐⭐](#exercise-14-7)
- [Exercise 14.8: Verifying Brownian Motion under ℚ ⭐⭐](#exercise-14-8)
- [Exercise 14.9: Market Price of Risk and GBM Transformation ⭐⭐](#exercise-14-9)
- [Exercise 14.10: The Stochastic Exponential ⭐⭐⭐](#exercise-14-10)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 3 - ADVANCED (Girsanov Theorem)

```
14.1→14.2→14.3 → 14.4→14.5→14.6 → [14.7→14.8→14.9→14.10] → 14.11→... → 14.13→...
 Discrete         Density Proc        👉 YOU ARE HERE        Validity   Applications
```

**What you've learned**: Measure changes and density processes (Parts A-B)  
**What you're learning**: THE HEART OF RISK-NEUTRAL PRICING - Girsanov's theorem  
**What's next**: Validity conditions (Part D) and pricing applications (Part E)

⚠️ **Critical section**: Master this part to understand all modern option pricing!  
💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## **PART C: Girsanov Theorem—Deriving and Understanding (Exercises 14.7-14.10)**

<a id="exercise-14-7"></a>
### Exercise 14.7: Deriving the -(1/2) θ^2 t Term ⭐⭐

📚 **Prerequisites**: [Exercise 14.5: Normal shift](ch14_solutions_b.md#exercise-14-5) | [Exercise 14.6: Martingale property](ch14_solutions_b.md#exercise-14-6)

**This exercise builds toward**: [Exercise 14.8: Verifying Brownian motion](#exercise-14-8) | [Exercise 14.13: European call pricing](ch14_solutions_e.md#exercise-14-13)

**Solution:**

> 💡 **The Big Picture**: This exercise shows why the famous $-\frac{1}{2}\theta^2 t$ term appears in the Girsanov theorem! It's not just a mathematical trick - it's a necessary correction that ensures the Radon-Nikodym derivative has the right properties. This is one of the most important results in stochastic calculus.

**Before We Dive In: Why Do We Need a Correction Term?**

```
═══════════════════════════════════════════════════════════════════
THE PROBLEM: Exponentials in Stochastic Calculus
═══════════════════════════════════════════════════════════════════

In ordinary calculus:
  If Y(t) = exp(M(t)), then dY/dt = M'(t) · Y(t)
  Simple and clean!

In stochastic calculus with Z_t = exp(-θW_t + g(t)):
  Itô's lemma gives us EXTRA TERMS from quadratic variation!
  
  dZ_t = [∂Z/∂W_t]dW_t + [∂Z/∂t]dt + [1/2 ∂²Z/∂W_t²](dW_t)²
         ────┬────       ────┬────     ────────┬────────
         diffusion       drift        QUADRATIC VARIATION
         (what we      (what we       (NEW TERM - doesn't
          expect)       expect)        exist in ordinary calculus!)

The (dW_t)² = dt term creates an UNWANTED DRIFT!

Our goal: Choose g(t) so the drift terms cancel out
         → This makes Z_t a martingale
         → This ensures 𝔼[Z_t] = 1 for all t
```

**Visual: The Balance of Terms in Itô's Lemma**

```
                     Itô's Lemma Components
                            
        ∂f/∂x · dW_t        +       ∂f/∂t · dt      +    (1/2)∂²f/∂x² · dt
        ───────┬──────             ────┬────             ─────────┬─────────
         Diffusion                 Drift from               Drift from
         (Martingale)              time derivative          quadratic variation
                                   g'(t)                    + (1/2)θ²
         WANT THIS ✓               ─────┬─────             ──────┬──────
                                  Need to choose!         Can't control!
                                        
                                        │
                                        ▼
                    FOR MARTINGALE: Total drift must = 0
                                        │
                                        ▼
                            g'(t) + (1/2)θ² = 0
                                        │
                                        ▼
                                g'(t) = -(1/2)θ²
                                        │
                                        ▼
                            g(t) = -(1/2)θ²t    (since g(0)=0)

═══════════════════════════════════════════════════════════════════
KEY INSIGHT: The correction term -(1/2)θ²t exactly cancels
            the unwanted drift from quadratic variation!
═══════════════════════════════════════════════════════════════════
```

**(a) Apply Itô's lemma to compute $dZ_t$**

**Step 1: Set up the function**
Given $Z_t = \exp(-\theta W_t + g(t))$, let $f(x,t) = \exp(-\theta x + g(t))$.

**Step 2: Compute the partial derivatives**
- $\frac{\partial f}{\partial x} = -\theta \exp(-\theta x + g(t)) = -\theta Z_t$
- $\frac{\partial f}{\partial t} = g'(t) \exp(-\theta x + g(t)) = g'(t) Z_t$
- $\frac{\partial^2 f}{\partial x^2} = \theta^2 \exp(-\theta x + g(t)) = \theta^2 Z_t$

**Step 3: Apply Itô's lemma**
Itô's lemma for a function of two variables $(x,t)$ where $x$ follows a stochastic process is:

$$df = \frac{\partial f}{\partial x} dx + \frac{\partial f}{\partial t} dt + \frac{1}{2}\frac{\partial^2 f}{\partial x^2} (dx)^2$$

**Step 4: Substitute for our case**
Since $dW_t$ is the stochastic part and $dt$ is the deterministic part:

$$dZ_t = \frac{\partial f}{\partial x} dW_t + \frac{\partial f}{\partial t} dt + \frac{1}{2}\frac{\partial^2 f}{\partial x^2} (dW_t)^2$$

**Step 5: Substitute our partial derivatives**

$$= -\theta Z_t dW_t + g'(t) Z_t dt + \frac{1}{2}\theta^2 Z_t dt$$

**Step 6: Factor out $Z_t$**

$$= Z_t\left[g'(t)dt - \theta dW_t + \frac{1}{2}\theta^2 dt\right]$$

🎯 **Financial insight**: The term $\frac{1}{2}\theta^2 dt$ comes from the quadratic variation of Brownian motion: $(dW_t)^2 = dt$. This is the key insight that makes stochastic calculus different from ordinary calculus!

**(b) For $Z_t$ to be a $\mathbb{P}$-martingale, the $dt$ term must vanish**

**Step 1: Understand what makes a martingale**
For $Z_t$ to be a martingale, we need $dZ_t = -\theta Z_t dW_t$ (pure martingale, no drift).

**Step 2: Identify the drift term**
From part (a), we have:

$$dZ_t = Z_t\left[g'(t)dt - \theta dW_t + \frac{1}{2}\theta^2 dt\right]$$

The drift term is: $g'(t)dt + \frac{1}{2}\theta^2 dt$

**Step 3: Set the drift to zero**
For a martingale, the drift must vanish:

$$g'(t)dt + \frac{1}{2}\theta^2 dt = 0$$

**Step 4: Solve for $g'(t)$**
Therefore:

$$g'(t) = -\frac{1}{2}\theta^2$$

**Step 5: Interpret the result**
This is the key insight! The function $g(t)$ must have a derivative of $-\frac{1}{2}\theta^2$ to cancel out the drift term that comes from the quadratic variation of Brownian motion.

🎯 **Financial insight**: This is why the $-\frac{1}{2}\theta^2 t$ term appears in the Girsanov theorem! It's not arbitrary - it's the exact correction needed to make the Radon-Nikodym derivative a martingale.

**(c) Solve for $g(t)$ with initial condition $g(0)=0$**

**Step 1: Integrate the differential equation**
From part (b), we have $g'(t) = -\frac{1}{2}\theta^2$.

Integrating both sides:

$$g(t) = -\frac{1}{2}\theta^2 t + C$$

**Step 2: Apply the initial condition**
With $g(0) = 0$:

$$0 = -\frac{1}{2}\theta^2 \cdot 0 + C \Rightarrow C = 0$$

**Step 3: Write the final solution**
Therefore:

$$g(t) = -\frac{1}{2}\theta^2 t$$

**Step 4: Interpret the result**
This is the famous correction term! It's a linear function of time that grows with the square of the parameter $\theta$.

🎯 **Financial insight**: The correction term $-\frac{1}{2}\theta^2 t$ grows over time, which makes sense because the longer we wait, the more the quadratic variation of Brownian motion accumulates, and the more correction we need.

**(d) Write the final form and verify**

**Step 1: Write the final form**
Substituting $g(t) = -\frac{1}{2}\theta^2 t$ into our original expression:

$$Z_t = \exp\left(-\theta W_t - \frac{1}{2}\theta^2 t\right)$$

**Step 2: Verify the SDE**
Let's check that this indeed gives us a martingale. From part (a), we have:

$$dZ_t = Z_t\left[g'(t)dt - \theta dW_t + \frac{1}{2}\theta^2 dt\right]$$

Substituting $g'(t) = -\frac{1}{2}\theta^2$:

$$dZ_t = Z_t\left[-\frac{1}{2}\theta^2 dt - \theta dW_t + \frac{1}{2}\theta^2 dt\right]$$

**Step 3: Simplify**
The $dt$ terms cancel out:

$$dZ_t = Z_t\left[-\theta dW_t\right] = -\theta Z_t dW_t$$

✓

**Step 4: Confirm it's a martingale**
This is indeed a pure martingale (no drift term), which is exactly what we wanted!

🎯 **Financial insight**: This is the famous Girsanov density process! The form $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$ is the foundation of risk-neutral pricing in continuous time. The $-\frac{1}{2}\theta^2 t$ term is the crucial correction that makes everything work.

> ✅ **Sanity checks (expert)**
> - Limit $\theta\to 0$: $Z_t\to 1$ a.s.
> - Moments: $\mathbb{E}[Z_t]=1$; $\mathrm{Var}(Z_t)=e^{\theta^2 t}-1$ for $\theta \ne 0$ (derivation: $\mathbb{E}[Z_t^2] = \mathbb{E}[\exp(-2\theta W_t - \theta^2 t)] = \exp(2\theta^2 t - \theta^2 t) = e^{\theta^2 t}$, so $\mathrm{Var} = \mathbb{E}[Z_t^2] - 1 = e^{\theta^2 t} - 1$)
> - True martingale (not just local): for constant $\theta$, $\mathbb{E}[Z_t^2] = e^{\theta^2 t} \lt \infty$, so $Z$ is square-integrable and the local-martingale property upgrades to a true martingale. The general condition (Novikov) is treated in Part D.
> - Units: $\theta$ has units of inverse square-root time so that $\theta W_t$ is dimensionless

> 🧪 **Try it**: Replace $W_t$ by $\rho W_t$ with $|\rho| \lt 1$. Re-derive the drift condition for martingality. What changes in $g(t)$?

**(e) What goes wrong without the correction?**

> ⚠️ **Common Mistake**: Students often wonder why we need the correction term. This part shows exactly what goes wrong without it!

**Step 1: What happens without the correction**
Without the correction term, we would have $Z_t = \exp(-\theta W_t)$.

**Step 2: Compute the expectation**
Using the moment-generating function of a normal random variable:

$$\mathbb{E}^{\mathbb{P}}[\exp(-\theta W_T)] = \exp\left(\frac{1}{2}\theta^2 T\right) \gt 1 \quad (\text{for } \theta \ne 0)$$

**Step 3: Identify the problem**
This violates the requirement $\mathbb{E}^{\mathbb{P}}[Z_T] = 1$ for a valid Radon-Nikodym derivative!

**Step 4: Why this is a problem**
If $\mathbb{E}^{\mathbb{P}}[Z_T] \neq 1$, then:
- The transformed measure $\mathbb{Q}$ wouldn't be a valid probability measure
- We'd have $\mathbb{Q}(\Omega) \neq 1$ (total probability wouldn't be 1)
- The change-of-measure formula wouldn't work

**Step 5: How the correction fixes it**
The correction term $-\frac{1}{2}\theta^2 t$ exactly compensates for this, ensuring:

$$\mathbb{E}^{\mathbb{P}}[Z_T] = \mathbb{E}^{\mathbb{P}}\left[\exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right] = 1$$

**Step 6: The magic**
The correction term is exactly what's needed to make the expectation equal to 1. It's not arbitrary - it's the precise amount needed to compensate for the quadratic variation of Brownian motion.

🎯 **Financial insight**: This is why the Girsanov theorem is so powerful! The correction term ensures that we can safely change measures without breaking the fundamental properties of probability measures. Without it, risk-neutral pricing would be impossible.

---

📌 **Key Takeaways - Exercise 14.7**

1. **Main Result**: The correction term $-\frac{1}{2}\theta^2 t$ arises from applying Itô's lemma and requiring the density process to be a martingale
2. **Why It Matters**: Without this correction, $\mathbb{E}[Z_T] \neq 1$ and we wouldn't have a valid probability measure
3. **Common Mistake**: Forgetting the quadratic variation term $(dW_t)^2 = dt$ when applying Itô's lemma
4. **Remember**: The correction exactly cancels the unwanted drift from quadratic variation
5. **Next Step**: Verify that the transformed process $\tilde{W}_t$ is indeed Brownian motion under $\mathbb{Q}$ (Exercise 14.8)

---

<a id="exercise-14-8"></a>
### Exercise 14.8: Verifying Brownian Motion under ℚ ⭐⭐

📚 **Prerequisites**: [Exercise 14.7: Deriving the correction term](#exercise-14-7) | [Chapter 7: Brownian motion path properties](../chapters/ch07_brownian_motion_path_properties.md)

**This exercise builds toward**: [Exercise 14.9: Market price of risk](#exercise-14-9) | [Exercise 14.13: European call pricing](ch14_solutions_e.md#exercise-14-13)

**Solution:**

> 💡 **The Big Picture**: This exercise verifies that the transformed process $\tilde{W}_t = W_t + \theta t$ is indeed Brownian motion under the new measure $\mathbb{Q}$. This is the heart of Girsanov's theorem - we can change the drift of a Brownian motion by changing the probability measure!

**Visual: Before and After the Measure Change**

```
═══════════════════════════════════════════════════════════════════
SCENARIO: θ > 0 (positive drift adjustment)
═══════════════════════════════════════════════════════════════════

Under Measure ℙ (Original):               Under Measure ℚ (New):
─────────────────────────                ─────────────────────────

Process: W_t^ℙ                           Process: W̃_t = W_t^ℙ + θt
         
   W_t                                      W̃_t
    ▲                                        ▲
    │  ┌─────sample path                    │     ┌─────transformed path
    │  │    (random walk)                   │     │     (looks like BM!)
  3 │  │  ╱╲                               3│     │   ╱╲
    │  │ ╱  ╲╱                              │     │  ╱  ╲╱
  2 │  │╱                                  2│     │ ╱
    │  │                                    │     │╱
  1 │ ╱│                                   1│    ╱│
    │╱ │                                    │   ╱ │
  0 ├──┼────────────────► t               0├──┼────────────────► t
    0  1  2  3  4  5                        0  1  2  3  4  5

Drift: 𝔼^ℙ[W_t] = 0                      Drift: 𝔼^ℙ[W̃_t] = θt  (⚠️ NOT a martingale under ℙ!)
       (martingale under ℙ)                    BUT 𝔼^ℚ[W̃_t] = 0   (✓ martingale under ℚ!)

Quadratic variation: [W]_t = t           Quadratic variation: [W̃]_t = t  (unchanged!)

═══════════════════════════════════════════════════════════════════
THE MAGIC: How Does the Drift Disappear Under ℚ?
═══════════════════════════════════════════════════════════════════

The reweighting factor Z_t = exp(-θW_t^ℙ - (1/2)θ²t) does the trick!

When we compute expectations under ℚ:
𝔼^ℚ[W̃_t] = 𝔼^ℙ[W̃_t · Z_t]
          = 𝔼^ℙ[(W_t^ℙ + θt) · exp(-θW_t^ℙ - (1/2)θ²t)]
          
The exponential reweighting downweights paths where W_t^ℙ is large
and upweights paths where W_t^ℙ is small.
This EXACTLY CANCELS the +θt drift term!

Result: W̃_t behaves like standard Brownian motion under ℚ
        (zero drift, variance t, independent increments)

═══════════════════════════════════════════════════════════════════
Compensating Drifts Analogy (Walking on Moving Walkway)
═══════════════════════════════════════════════════════════════════

Imagine:
  • You're on a moving walkway (airport)
  • Walkway moves at speed +θ (forward)
  • You walk backward at speed -θ
  • Net result: You stay in place!

In Girsanov:
  • W_t^ℙ: Your position (Brownian motion under ℙ)
  • +θt: The walkway pushing you forward (added drift)
  • Z_t reweighting: Your backward walking (measure change)
  • W̃_t under ℚ: Net position looks like you never moved (BM)!

  (Caveat: the analogy is heuristic. The "walkway" is the
   deterministic drift added when defining W̃ = W + θt;
   the Z-reweighting is what makes that drifted process a
   ℚ-martingale, not a literal counter-motion.)

═══════════════════════════════════════════════════════════════════
```

**(a) Compute $\mathbb{E}^{\mathbb{Q}}[\tilde{W}_T]$**

**Step 1: Apply the change-of-measure formula**
Using the change-of-measure formula:

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_T] = \mathbb{E}^{\mathbb{P}}[\tilde{W}_T Z_T]$$

**Step 2: Substitute our expressions**

$$= \mathbb{E}^{\mathbb{P}}\left[(W_T + \theta T) \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right]$$

**Step 3: Split into two terms**

$$= \mathbb{E}^{\mathbb{P}}\left[W_T \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right] + \theta T \mathbb{E}^{\mathbb{P}}\left[\exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right]$$

**Step 4: Evaluate the second term**
The second term equals $\theta T \cdot 1 = \theta T$ because $\mathbb{E}^{\mathbb{P}}[Z_T] = 1$.

**Step 5: Evaluate the first term**
For the first term, since $W_T \sim \mathcal{N}(0, T)$ under $\mathbb{P}$:

$$\mathbb{E}^{\mathbb{P}}\left[W_T \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right] = \int_{-\infty}^{\infty} x \exp\left(-\theta x - \frac{1}{2}\theta^2 T\right) \frac{1}{\sqrt{2\pi T}} \exp\left(-\frac{x^2}{2T}\right) dx$$

**Step 6: Complete the square**

$$= \frac{1}{\sqrt{2\pi T}} \int_{-\infty}^{\infty} x \exp\left(-\frac{x^2 + 2\theta T x + \theta^2 T^2}{2T}\right) dx$$

$$= \frac{1}{\sqrt{2\pi T}} \int_{-\infty}^{\infty} x \exp\left(-\frac{(x + \theta T)^2}{2T}\right) dx$$

**Step 7: Recognize the normal distribution**
This is the expectation of $X$ where $X \sim \mathcal{N}(-\theta T, T)$, which equals $-\theta T$.

**Step 8: Combine the results**
Therefore:

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_T] = -\theta T + \theta T = 0$$

✓

**Step 9: Interpret the result**
The transformed process $\tilde{W}_T$ has mean 0 under $\mathbb{Q}$, which is exactly what we want for Brownian motion!

🎯 **Financial insight**: This shows that the drift term $\theta t$ exactly compensates for the reweighting effect of the Radon-Nikodym derivative. The net result is that $\tilde{W}_t$ behaves like standard Brownian motion under the new measure.

> ✅ **Brownian checklist under $\mathbb{Q}$**
> - Zero mean increments: $\mathbb{E}^{\mathbb{Q}}[\tilde W_t-\tilde W_s\mid\mathcal F_s]=0$
> - Variance of increment: $t-s$
> - Independent increments (given the filtration)

> 🧪 **Try it**: Using the change-of-measure identity with $Z_t$, show directly that $\tilde W_t$ has stationary, independent increments by conditioning on $\mathcal F_s$ and using normality of $W_t-W_s$.

**(b) Compute $\mathrm{Var}^{\mathbb{Q}}[\tilde{W}_T]$**

**Step 1: Use the variance formula**

$$\mathrm{Var}^{\mathbb{Q}}[\tilde{W}_T] = \mathbb{E}^{\mathbb{Q}}[\tilde{W}_T^2] - (\mathbb{E}^{\mathbb{Q}}[\tilde{W}_T])^2 = \mathbb{E}^{\mathbb{Q}}[\tilde{W}_T^2]$$

Since we already know $\mathbb{E}^{\mathbb{Q}}[\tilde{W}_T] = 0$ from part (a).

**Step 2: Apply the change-of-measure formula**

$$= \mathbb{E}^{\mathbb{P}}[\tilde{W}_T^2 Z_T] = \mathbb{E}^{\mathbb{P}}\left[(W_T + \theta T)^2 \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right]$$

**Step 3: Expand the squared term**

$$= \mathbb{E}^{\mathbb{P}}\left[W_T^2 \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right] + 2\theta T \mathbb{E}^{\mathbb{P}}\left[W_T \exp\left(-\theta W_T - \frac{1}{2}\theta^2 T\right)\right] + \theta^2 T^2$$

**Step 4: Evaluate each term**
- **First term**: Using the same technique as part (a), this equals the second moment of $X \sim \mathcal{N}(-\theta T, T)$: $\mathbb{E}[X^2] = \mathrm{Var}[X] + (\mathbb{E}[X])^2 = T + (-\theta T)^2 = T + \theta^2 T^2$

- **Second term**: From part (a), we know this equals $2\theta T \cdot (-\theta T) = -2\theta^2 T^2$

- **Third term**: This is just $\theta^2 T^2$

**Step 5: Combine the results**

$$\mathrm{Var}^{\mathbb{Q}}[\tilde{W}_T] = (T + \theta^2 T^2) + (-2\theta^2 T^2) + \theta^2 T^2 = T$$

✓

**Step 6: Interpret the result**
The variance is exactly $T$, which is what we expect for Brownian motion! The drift term doesn't affect the variance.

🎯 **Financial insight**: This is a crucial result! The variance (and hence the volatility) of the transformed process is unchanged under the measure change. Only the drift changes, which is exactly what we need for risk-neutral pricing.

**(c) Deeper check: Show $\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t - \tilde{W}_s \mid \mathcal{F}_s] = 0$**

> 💡 **The Key Insight**: This is the most important part! We need to show that the increments of $\tilde{W}_t$ have the martingale property, which is the defining characteristic of Brownian motion.

**Step 1: State what we need to prove**
We need to show:

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t - \tilde{W}_s \mid \mathcal{F}_s] = 0$$

**Step 2: Apply the change-of-measure formula**

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t - \tilde{W}_s \mid \mathcal{F}_s] = \frac{\mathbb{E}^{\mathbb{P}}[(\tilde{W}_t - \tilde{W}_s)Z_t \mid \mathcal{F}_s]}{Z_s}$$

(Valid here because $Z$ is a $\mathbb{P}$-martingale and $\tilde{W}_t - \tilde{W}_s$ is $\mathcal{F}_t$-measurable, so by the tower property $\mathbb{E}^{\mathbb{P}}[(\tilde{W}_t - \tilde{W}_s) Z_T \mid \mathcal{F}_s] = \mathbb{E}^{\mathbb{P}}[(\tilde{W}_t - \tilde{W}_s) Z_t \mid \mathcal{F}_s]$ — we can use $Z_t$ rather than $Z_T$ on the RHS.)

**Step 3: Express the increments**
Since $\tilde{W}_t - \tilde{W}_s = (W_t - W_s) + \theta(t-s)$ and $Z_t = Z_s \exp(-\theta(W_t - W_s) - \frac{1}{2}\theta^2(t-s))$:

$$\mathbb{E}^{\mathbb{P}}[(\tilde{W}_t - \tilde{W}_s)Z_t \mid \mathcal{F}_s] = Z_s \mathbb{E}^{\mathbb{P}}\left[(W_t - W_s + \theta(t-s)) \exp\left(-\theta(W_t - W_s) - \frac{1}{2}\theta^2(t-s)\right) \mid \mathcal{F}_s\right]$$

**Step 4: Use independence**
Since $W_t - W_s$ is independent of $\mathcal{F}_s$ and $\sim \mathcal{N}(0, t-s)$:

$$= Z_s \mathbb{E}^{\mathbb{P}}\left[(W_t - W_s + \theta(t-s)) \exp\left(-\theta(W_t - W_s) - \frac{1}{2}\theta^2(t-s)\right)\right]$$

**Step 5: Apply the same technique as part (a)**
Using the same technique as in part (a), this equals:

$$Z_s \cdot 0 = 0$$

**Step 6: Conclude**
Therefore:

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t - \tilde{W}_s \mid \mathcal{F}_s] = \frac{0}{Z_s} = 0$$

✓

**Step 7: Interpret the result**
This proves that the increments of $\tilde{W}_t$ have the martingale property under $\mathbb{Q}$, which is exactly what we need for Brownian motion!

🎯 **Financial insight**: This completes the conditional-martingale leg of the verification that $\tilde{W}_t$ is Brownian motion under $\mathbb{Q}$. The martingale property of increments is the most fundamental property of Brownian motion, and we've just proven it holds under the new measure.

> 📝 **Completing the Lévy characterization**: Parts (a)–(c) give us mean 0, variance $T$, and the conditional martingale property. To conclude that $\tilde W$ is a $\mathbb{Q}$-Brownian motion we also need: continuity (clear, since $\tilde W_t = W_t + \theta t$ is a continuous transformation of a continuous process), $\tilde W_0 = 0$ (clear), and $\langle \tilde W \rangle_t = t$ under $\mathbb{Q}$ (true: adding a deterministic drift $\theta t$ doesn't change quadratic variation, and quadratic variation is a pathwise / measure-invariant object for continuous semimartingales). With these in hand, Lévy's characterization theorem delivers the conclusion that $\tilde W$ is a standard $\mathbb{Q}$-Brownian motion.

**(d) Interpretation**

> 💡 **The Beautiful Symmetry**: This exercise reveals the elegant symmetry of Girsanov's theorem - the drift adjustment exactly compensates for the reweighting effect!

**Step 1: Understand the compensation mechanism**
Adding the drift term $\theta t$ to $W_t$ compensates for the reweighting induced by $Z_T$:

1. **Without compensation**: $W_T$ under $\mathbb{Q}$ would have mean $-\theta T$ (from the reweighting)
2. **With compensation**: $\tilde{W}_T = W_T + \theta T$ under $\mathbb{Q}$ has mean 0
3. **The drift term exactly cancels** the bias introduced by the exponential reweighting

**Step 2: The mathematical beauty**
This is the essence of Girsanov's theorem: the measure change reweights probabilities, and the drift adjustment compensates to maintain the martingale property.

**Step 3: Why this works**
- **The Radon-Nikodym derivative** $Z_T$ downweights scenarios where $W_T$ is large
- **The drift term** $\theta t$ shifts the process upward by exactly the right amount
- **The net effect** is that the transformed process has the same statistical properties as the original Brownian motion

**Step 4: Financial interpretation**
In option pricing:
- **Real-world measure**: Stock prices have drift $\mu$ (including risk premium)
- **Risk-neutral measure**: Stock prices have drift $r$ (risk-free rate)
- **The difference** $\mu - r$ is exactly what gets "removed" by the measure change

🎯 **Financial insight**: This is why risk-neutral pricing works! We can change the drift of any process by changing the probability measure, and the volatility structure remains unchanged. This allows us to price derivatives without knowing the real-world drift.

---

📌 **Key Takeaways - Exercise 14.8**

1. **Main Result**: $\tilde{W}_t = W_t + \theta t$ is Brownian motion under $\mathbb{Q}$ with $\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t] = 0$ and $\mathrm{Var}^{\mathbb{Q}}[\tilde{W}_t] = t$
2. **Why It Matters**: Girsanov changes drift but preserves the Brownian nature and volatility structure - this is fundamental for option pricing
3. **Common Mistake**: Thinking the variance changes under measure change (it doesn't! Only drift changes)
4. **Remember**: The drift adjustment $\theta t$ exactly compensates for the reweighting effect of $Z_T$
5. **Next Step**: Learn how to transform stock price SDEs using the market price of risk (Exercise 14.9)

---

<a id="exercise-14-9"></a>
### Exercise 14.9: Market Price of Risk and GBM Transformation ⭐⭐

📚 **Prerequisites**: [Exercise 14.8: Verifying Brownian motion](#exercise-14-8) | [Chapter 10: Stochastic differential equations](../chapters/ch10_stochastic_differential_equations.md) | [Chapter 9: Itô's lemma applications](../chapters/ch09_ito_lemma_applications.md)

**This exercise builds toward**: [Exercise 14.13: European call pricing](ch14_solutions_e.md#exercise-14-13) | [Exercise 14.18: Monte Carlo implementation](ch14_solutions_g.md#exercise-14-18)

**Solution:**

> 💡 **The Big Picture**: This exercise connects the abstract Girsanov theorem to concrete option pricing! We'll see how the market price of risk emerges naturally from the no-arbitrage condition, and how it's used to transform stock price processes for risk-neutral pricing.

**Visual: The Market Price of Risk θ = (μ-r)/σ**

```
═══════════════════════════════════════════════════════════════════
STOCK PRICE DYNAMICS: From Real World to Risk-Neutral
═══════════════════════════════════════════════════════════════════

Under ℙ (Real World):                    Under ℚ (Risk-Neutral):
  dS_t = μS_t dt + σS_t dW_t^ℙ             dS_t = rS_t dt + σS_t dW̃_t
         ──┬──         ──┬──                     ──┬──       ──┬──
         drift      volatility                  drift    volatility
         (μ)          (σ)                        (r)        (σ)
         
S_t trajectory under ℙ:                  S_t trajectory under ℚ:
                                        
  S                                        S
  ▲                                        ▲
  │    ╱──steep uptrend                   │    ╱──moderate uptrend
  │   ╱   (μ = 12%)                       │   ╱   (r = 5%)
  │  ╱                                    │  ╱
  │ ╱                                     │ ╱
  │╱                                      │╱
  └────────────────► t                    └────────────────► t

Expected return: μ (includes risk premium)  Expected return: r (risk-free rate)

═══════════════════════════════════════════════════════════════════
THE GAP: Market Price of Risk θ = (μ-r)/σ
═══════════════════════════════════════════════════════════════════

    Return (%)
        ▲
        │
     μ  ├─────────  ← Real-world expected return (investors demand this)
        │    ▲
        │    │ Risk Premium = μ - r
        │    │ (extra return for taking risk)
        │    ▼
     r  ├─────────  ← Risk-free return (T-bills, safe bonds)
        │
        └──────────────────────► Risk (σ)
                                    
Market Price of Risk: θ = Risk Premium / Volatility
                        = (μ - r) / σ
                        
Interpretation: "How much extra return per unit of risk?"

Example with real numbers:
  μ = 12% (stock expected return)
  r = 5%  (risk-free rate)
  σ = 30% (volatility)
  
  θ = (0.12 - 0.05) / 0.30 = 0.07 / 0.30 ≈ 0.233
  
Meaning: Investors demand 23.3% extra return per unit (100%) of volatility

═══════════════════════════════════════════════════════════════════
THE TRANSFORMATION: Girsanov Changes the Drift
═══════════════════════════════════════════════════════════════════

Step 1: Define transformed Brownian motion
        W̃_t = W_t^ℙ + θt  where θ = (μ-r)/σ

Step 2: Substitute into stock SDE
        dS_t = μS_t dt + σS_t dW_t^ℙ
             = μS_t dt + σS_t (dW̃_t - θdt)
             = μS_t dt + σS_t dW̃_t - σθS_t dt
             = (μ - σθ)S_t dt + σS_t dW̃_t
             
Step 3: Substitute θ = (μ-r)/σ
        = (μ - σ·(μ-r)/σ)S_t dt + σS_t dW̃_t
        = (μ - (μ-r))S_t dt + σS_t dW̃_t
        = rS_t dt + σS_t dW̃_t  ✓

RESULT: Stock now has drift r under ℚ!

═══════════════════════════════════════════════════════════════════
COMPARATIVE VIEW: Tech Stock vs Utility Stock
═══════════════════════════════════════════════════════════════════

                  Tech Stock           Utility Stock
                  ──────────           ─────────────
Real μ            15%                  8%
Risk-free r       5%                   5%
Volatility σ      40%                  15%
                  ──────────           ─────────────
Risk premium      10%                  3%
Market price θ    0.25                 0.20
                  ──────────           ─────────────

Interpretation:
  • Tech: Higher volatility → need bigger premium (10%) → θ = 0.25
  • Utility: Lower volatility → smaller premium (3%) → θ = 0.20
  
Under ℚ: BOTH have expected return r = 5% (risk-neutral world)

═══════════════════════════════════════════════════════════════════
```

**(a) Identify the market price of risk**

**Step 1: Understand what the market price of risk represents**
The market price of risk is:

$$\theta = \frac{\mu - r}{\sigma}$$

**Step 2: Interpret each component**
- $\mu$: Expected return under the real-world measure (includes risk premium)
- $r$: Risk-free rate (return on risk-free assets)
- $\sigma$: Volatility (measure of risk)
- $\mu - r$: Risk premium (extra return for taking risk)

**Step 3: Financial interpretation**
This represents the excess return per unit of risk (volatility). It tells us how much extra return investors demand for each unit of risk they take.

**Step 4: Why this matters**
The market price of risk is crucial because:
- It quantifies the risk-return tradeoff in the market
- It's the parameter that gets "removed" in risk-neutral pricing
- It connects the real-world measure to the risk-neutral measure

🎯 **Financial insight**: The market price of risk is the bridge between the real world (where investors demand risk premiums) and the risk-neutral world (where tradable assets, discounted by the bank-account numeraire, are $\mathbb{Q}$-martingales — equivalently, all *tradable* assets earn the risk-free rate $r$ under $\mathbb{Q}$).

**(b) Apply Girsanov with $\theta = \frac{\mu - r}{\sigma}$**

**Step 1: Write the Radon-Nikodym derivative**
The Radon-Nikodym derivative is:

$$Z_T = \exp\left(-\theta W_T^{\mathbb{P}} - \frac{1}{2}\theta^2 T\right)$$

**Step 2: Define the transformed Brownian motion**
Under $\mathbb{Q}$, the transformed Brownian motion is:

$$\tilde{W}_t = W_t^{\mathbb{P}} + \theta t = W_t^{\mathbb{P}} + \frac{\mu - r}{\sigma} t$$

**Step 3: Interpret the transformation**
- **Original process**: $W_t^{\mathbb{P}}$ is Brownian motion under $\mathbb{P}$
- **Transformed process**: $\tilde{W}_t$ is Brownian motion under $\mathbb{Q}$
- **The drift adjustment**: $\theta t = \frac{\mu - r}{\sigma} t$ compensates for the measure change

**Step 4: Why this specific form**
The drift adjustment $\theta t$ is exactly what's needed to:
- Remove the risk premium from the stock price process
- Make the stock have expected return $r$ under $\mathbb{Q}$
- Maintain the martingale property

🎯 **Financial insight**: This transformation is the mathematical foundation of risk-neutral pricing! By changing the probability measure, we can make any *tradable* risky asset have the same expected return as the risk-free rate.

**(c) Transform the stock SDE**

**Step 1: Start with the original SDE**
Starting with:

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$$

**Step 2: Substitute the transformed Brownian motion**
From part (b), we have $dW_t^{\mathbb{P}} = d\tilde{W}_t - \theta dt$. Substituting:

$$dS_t = \mu S_t dt + \sigma S_t (d\tilde{W}_t - \theta dt)$$

**Step 3: Expand the terms**

$$= \mu S_t dt + \sigma S_t d\tilde{W}_t - \sigma \theta S_t dt$$

**Step 4: Factor out the drift**

$$= (\mu - \sigma \theta) S_t dt + \sigma S_t d\tilde{W}_t$$

**Step 5: Substitute the market price of risk**

$$= \left(\mu - \sigma \cdot \frac{\mu - r}{\sigma}\right) S_t dt + \sigma S_t d\tilde{W}_t$$

**Step 6: Simplify**

$$= (\mu - (\mu - r)) S_t dt + \sigma S_t d\tilde{W}_t$$

$$= r S_t dt + \sigma S_t d\tilde{W}_t$$

**Step 7: Interpret the result**
The stock price process under $\mathbb{Q}$ has:
- **Drift**: $r$ (the risk-free rate)
- **Volatility**: $\sigma$ (unchanged)
- **Brownian motion**: $\tilde{W}_t$ (transformed)

🎯 **Financial insight**: This is the magic of risk-neutral pricing! The stock price process under the risk-neutral measure has the same volatility but the drift changes from $\mu$ (real-world expected return) to $r$ (risk-free rate). This is exactly what we need for option pricing.

**(d) Verify the risk-neutral property**

**Step 1: State the transformed SDE**
Under $\mathbb{Q}$, the stock follows:

$$dS_t = r S_t dt + \sigma S_t d\tilde{W}_t$$

**Step 2: Express the return**
This means:

$$\frac{dS_t}{S_t} = r dt + \sigma d\tilde{W}_t$$

**Step 3: Compute the expected return (integrated form)**
The clean way is to solve the SDE and take expectations. Under $\mathbb{Q}$, $S_t = S_0 \exp\bigl((r - \tfrac{1}{2}\sigma^2)t + \sigma \tilde{W}_t\bigr)$, so

$$\mathbb{E}^{\mathbb{Q}}[S_t] = S_0 e^{rt}.$$

In particular, $\mathbb{E}^{\mathbb{Q}}[e^{-rt} S_t \mid \mathcal{F}_0] = S_0$; the full $\mathbb{Q}$-martingale property of the discounted price $e^{-rt} S_t$ holds by independence-of-increments of $\tilde W$.

**Step 4: Interpret the result**
The expected growth rate under $\mathbb{Q}$ is $r$ (the risk-free rate), confirming the risk-neutral property.

**Step 5: Why this is important**
This means that under the risk-neutral measure:
- Discounted tradable assets are $\mathbb{Q}$-martingales (so all *tradable* assets grow at the risk-free rate in expectation under $\mathbb{Q}$)
- Risk premiums are "removed" through the measure change
- We can price derivatives by discounting expected payoffs at the risk-free rate

🎯 **Financial insight**: This is the fundamental principle of risk-neutral pricing! Under the risk-neutral measure, discounted tradable assets are $\mathbb{Q}$-martingales, which allows us to price derivatives without knowing the real-world expected returns or risk premiums.

> 🎯 **Practitioner lens**: $\theta=(\mu-r)/\sigma$ is the Sharpe ratio of the asset. Girsanov removes the Sharpe from the drift and leaves volatility unchanged—exactly what makes delta-hedging work while pricing at the risk-free rate.

> 🧪 **Try it**: Calibrate $\sigma$ from historical data, set $r$ from the yield curve, and pick any plausible $\mu$. Simulate both $\mathbb{P}$ and $\mathbb{Q}$ paths and confirm option prices agree when you reweight the $\mathbb{P}$ simulation by $Z_T$.

**(e) Connection to option pricing**

> 💡 **The Big Picture**: This transformation is the foundation of modern option pricing theory! It's what makes the Black-Scholes formula possible.

**Step 1: Risk-neutral pricing**
Under $\mathbb{Q}$, *tradable* assets discounted by the bank-account numeraire are $\mathbb{Q}$-martingales (so their drift becomes $r$), which is what lets us discount expected payoffs at the risk-free rate. This means:

$$V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[V_T]$$

**Step 2: No arbitrage**
The measure change eliminates arbitrage opportunities by removing risk premiums. If we didn't change measures, we'd have to account for different risk premiums for different assets.

**Step 3: Black-Scholes formula**
This transformation is the foundation of the Black-Scholes pricing formula. The formula works because:
- Stock prices follow GBM under $\mathbb{Q}$ with drift $r$
- We can discount option payoffs at the risk-free rate
- The volatility structure is preserved

**Step 4: The market price of risk**
The market price of risk $\theta = \frac{\mu - r}{\sigma}$ captures how much extra return investors demand per unit of risk, and Girsanov's theorem allows us to "remove" this risk premium for pricing purposes.

**Step 5: Why this is powerful**
This approach is powerful because:
- We don't need to know the real-world drift $\mu$
- We don't need to estimate risk premiums
- We only need the volatility $\sigma$ and risk-free rate $r$
- The pricing is consistent across all derivatives

🎯 **Financial insight**: This is why the Black-Scholes formula is so elegant! It prices options without knowing the real-world expected returns or risk premiums. The measure change does all the heavy lifting of removing risk premiums, leaving us with a simple risk-neutral pricing formula.

---

📌 **Key Takeaways - Exercise 14.9**

1. **Main Result**: The market price of risk $\theta = \frac{\mu-r}{\sigma}$ transforms stock SDEs from real-world drift $\mu$ to risk-neutral drift $r$
2. **Why It Matters**: This is the foundation of the Black-Scholes formula - we can price options without knowing $\mu$!
3. **Common Mistake**: Thinking $\mu$ affects option prices (it doesn't! Only $\sigma$ and $r$ matter under risk-neutral pricing)
4. **Remember**: $\theta$ is the Sharpe ratio - it quantifies the risk premium per unit of volatility
5. **Next Step**: Understand the stochastic exponential formulation (Exercise 14.10)

---

<a id="exercise-14-10"></a>
### Exercise 14.10: The Stochastic Exponential ⭐⭐⭐

📚 **Prerequisites**: [Exercise 14.7: Deriving the correction term](#exercise-14-7) | [Chapter 9: Itô's lemma applications](../chapters/ch09_ito_lemma_applications.md)

**This exercise builds toward**: [Exercise 14.11: Novikov condition](ch14_solutions_d.md#exercise-14-11) | [Exercise 14.13: European call pricing](ch14_solutions_e.md#exercise-14-13)

**Solution:**

> 💡 **The Big Picture**: This exercise introduces the stochastic exponential, which is the natural generalization of the ordinary exponential to stochastic processes. It's a fundamental tool in stochastic calculus and appears everywhere in mathematical finance!

**(a) Compute the partial derivatives**

**Step 1: Set up the function**
Given $f(m,q) = \exp(m - \frac{1}{2}q)$:

**Step 2: Compute the first partial derivatives**

$$\frac{\partial f}{\partial m} = \exp\left(m - \frac{1}{2}q\right) = Y_t$$

$$\frac{\partial f}{\partial q} = -\frac{1}{2}\exp\left(m - \frac{1}{2}q\right) = -\frac{1}{2}Y_t$$

**Step 3: Compute the second partial derivative**

$$\frac{\partial^2 f}{\partial m^2} = \exp\left(m - \frac{1}{2}q\right) = Y_t$$

**Step 4: Interpret the results**
- The first derivative with respect to $m$ is just $Y_t$ itself
- The first derivative with respect to $q$ is $-\frac{1}{2}Y_t$ (the correction term)
- The second derivative with respect to $m$ is also $Y_t$

🎯 **Financial insight**: The stochastic exponential has a beautiful property - its derivatives are proportional to itself, just like the ordinary exponential function. This makes it very tractable for stochastic calculus.

**(b) Apply Itô's lemma for a function of a continuous semimartingale and its quadratic variation process**

**Step 1: State Itô's lemma in this setting**
With $Y_t = f(M_t, \langle M \rangle_t)$, write $m$ for the first slot and $q$ for the second. Since $\langle M \rangle_t$ is a finite-variation, continuous process (zero quadratic variation, zero cross-bracket with $M$), Itô's formula reduces to:

$$dY_t = f_m dM_t + f_q d\langle M \rangle_t + \tfrac{1}{2} f_{mm} d\langle M \rangle_t$$

(The $f_q d\langle M \rangle_t$ term comes from the explicit $q$-dependence; the $\tfrac{1}{2} f_{mm} d\langle M \rangle_t$ term comes from the Itô correction $(dM_t)^2 = d\langle M \rangle_t$. There is no $f_{qq}$ term because $\langle M \rangle$ has zero quadratic variation, and no $f_{mq}$ cross term because the cross-variation of $M$ with $\langle M \rangle$ vanishes — $\langle M \rangle$ is of finite variation.)

**Step 2: Substitute our partial derivatives**

$$dY_t = Y_t dM_t - \tfrac{1}{2} Y_t d\langle M \rangle_t + \tfrac{1}{2} Y_t d\langle M \rangle_t$$

**Step 3: The $d\langle M \rangle_t$ terms cancel**
The $-\tfrac{1}{2}$ and $+\tfrac{1}{2}$ coefficients on $Y_t d\langle M \rangle_t$ are equal and opposite:

$$dY_t = Y_t dM_t$$

**Step 4: Interpret the result**
The stochastic exponential has a beautiful property — the quadratic variation terms cancel out exactly!

🎯 **Financial insight**: This is why the stochastic exponential is so important! The correction term $-\frac{1}{2}\langle M \rangle_t$ exactly compensates for the quadratic variation, making the stochastic exponential a martingale when $M_t$ is a martingale.

**(c) Show that the $d\langle M \rangle_t$ terms cancel**

**Step 1: Start with the expression from part (b)**

$$dY_t = Y_t dM_t - \tfrac{1}{2} Y_t d\langle M \rangle_t + \tfrac{1}{2} Y_t d\langle M \rangle_t$$

**Step 2: Factor out $Y_t d\langle M \rangle_t$**

$$= Y_t dM_t + \left(-\tfrac{1}{2} + \tfrac{1}{2}\right) Y_t d\langle M \rangle_t$$

**Step 3: Simplify the coefficient**

$$= Y_t dM_t + 0 \cdot Y_t d\langle M \rangle_t$$

**Step 4: Final result**

$$= Y_t dM_t$$

**Step 5: Interpret the cancellation**
The $d\langle M \rangle_t$ terms cancel out exactly! This is the key property of the stochastic exponential:
- The correction term $-\frac{1}{2}\langle M \rangle_t$ in the definition
- The Itô correction $\frac{1}{2}(dM_t)^2 = \frac{1}{2} d\langle M \rangle_t$ from Itô's lemma
- These two terms have opposite signs and equal magnitudes, so they cancel

🎯 **Financial insight**: This cancellation is what makes the stochastic exponential so powerful! It's the natural generalization of the ordinary exponential to stochastic processes, and it maintains the martingale property when the underlying process is a martingale.

**(d) Special case: $M_t = -\theta W_t$**

**Step 1: Compute the quadratic variation**
For $M_t = -\theta W_t$, we have $\langle M \rangle_t = \theta^2 t$.

**Step 2: Apply the stochastic exponential formula**
Therefore:

$$\mathcal{E}(-\theta W)_t = \exp\left(-\theta W_t - \frac{1}{2}\theta^2 t\right) = Z_t$$

**Step 3: Recognize the connection**
This is exactly the Girsanov density process!

**Step 4: Interpret the result**
The Girsanov density process is a special case of the stochastic exponential! This shows that:
- The Girsanov theorem is built on the foundation of the stochastic exponential
- The correction term $-\frac{1}{2}\theta^2 t$ is exactly what's needed to make the process a martingale
- The stochastic exponential is the natural way to construct martingales from Brownian motion

🎯 **Financial insight**: This connection is profound! The Girsanov density process, which is fundamental to risk-neutral pricing, is just a special case of the stochastic exponential. This shows how the stochastic exponential is the building block of modern mathematical finance.

**(e) Why "stochastic" exponential?**

> 💡 **The Key Insight**: The stochastic exponential is called "stochastic" because it accounts for the quadratic variation that doesn't exist in ordinary calculus!

**Step 1: Compare with ordinary exponential**
The ordinary exponential solves $dy = y dm$ in deterministic calculus, giving $y(t) = y(0)e^{m(t)}$.

**Step 2: The stochastic challenge**
In stochastic calculus, the extra $-\frac{1}{2}\langle M \rangle_t$ term compensates for the quadratic variation of the martingale. This is because:

1. **Itô's lemma**: When we apply Itô's lemma to $\exp(M_t)$, we get an extra $\frac{1}{2}\langle M \rangle_t$ term
2. **Martingale property**: To maintain the martingale property, we need to subtract this term
3. **Quadratic variation**: The $\langle M \rangle_t$ term represents the "noise" accumulated by the martingale

**Step 3: The fundamental difference**
The stochastic exponential is the natural generalization of the ordinary exponential to the stochastic setting, where we must account for the quadratic variation of the underlying process.

**Step 4: Why this matters**
This is why stochastic calculus is different from ordinary calculus:
- **Ordinary calculus**: Only first-order terms matter
- **Stochastic calculus**: Second-order terms (quadratic variation) also matter
- **The stochastic exponential**: Accounts for both first and second-order effects

🎯 **Financial insight**: The stochastic exponential is the foundation of modern mathematical finance because it's the natural way to construct martingales from Brownian motion. It's what makes risk-neutral pricing possible and is the building block of the Black-Scholes formula.

> ✅ **Recipe: Checking a stochastic exponential**
> 1. Write $Y_t=\exp(M_t-\tfrac12 \langle M \rangle_t)$
> 2. Compute $dY_t$ via Itô and verify the $d\langle M \rangle_t$ terms cancel
> 3. Confirm $\mathbb{E}[Y_t]=1$ for true martingales (vs local)

> 🧪 **Try it**: Let $M_t=\int_0^t \alpha_s dW_s$ with bounded $\alpha$. Show $\mathcal E(M)_t$ is a martingale by Novikov. Identify when it could fail if $\alpha$ is unbounded.

---

📌 **Key Takeaways - Exercise 14.10**

1. **Main Result**: The stochastic exponential $\mathcal{E}(M)_t = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$ solves $dY_t = Y_t dM_t$ and is a martingale when $M_t$ is a martingale
2. **Why It Matters**: The Girsanov density $Z_t = \mathcal{E}(-\theta W)_t$ is a special case - this unifies the entire theory
3. **Common Mistake**: Using the ordinary exponential $\exp(M_t)$ without the correction term (this is NOT a martingale!)
4. **Remember**: The correction $-\frac{1}{2}\langle M \rangle_t$ accounts for quadratic variation, making second-order terms matter
5. **Next Step**: Learn when Girsanov is valid via the Novikov condition (Part D)

---

## 📋 Part C Quick Reference Card

| Concept | Formula/Property | When to Use |
|---------|------------------|-------------|
| **Girsanov Density** | $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$ | Constant market price of risk |
| **Correction Term** | $-\frac{1}{2}\theta^2 t$ | Ensures martingale property, makes $\mathbb{E}[Z_T] = 1$ |
| **Transformed BM** | $\tilde{W}_t = W_t + \theta t$ | Brownian motion under $\mathbb{Q}$ |
| **Drift Change** | $dW_t^{\mathbb{P}} = d\tilde{W}_t - \theta dt$ | Converting between measures |
| **Market Price of Risk** | $\theta = \frac{\mu-r}{\sigma}$ | Sharpe ratio, transforms stock SDEs |
| **Risk-Neutral SDE** | $dS_t = rS_t dt + \sigma S_t d\tilde{W}_t$ | Stock dynamics under $\mathbb{Q}$ |
| **Stochastic Exponential** | $\mathcal{E}(M)_t = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$ | General martingale construction |
| **SDE for Density** | $dZ_t = -\theta Z_t dW_t$ | Pure martingale, no drift |

---

## ✅ Self-Check: Do You Understand Part C?

Before moving to Part D, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] Why do we need the $-\frac{1}{2}\theta^2 t$ correction term in the Girsanov density?
- [ ] What happens if we omit this term? (Hint: $\mathbb{E}[Z_T] \neq 1$)
- [ ] How does Girsanov change the drift but not the volatility?
- [ ] Why is $\theta = \frac{\mu-r}{\sigma}$ called the market price of risk?
- [ ] What's the relationship between the Girsanov density and the stochastic exponential?

**Computational Skills:**
- [ ] Can you apply Itô's lemma to derive the drift condition for $Z_t$ to be a martingale?
- [ ] Can you verify that $\mathbb{E}^{\mathbb{Q}}[\tilde{W}_t] = 0$ and $\mathrm{Var}^{\mathbb{Q}}[\tilde{W}_t] = t$?
- [ ] Can you transform a stock SDE from measure $\mathbb{P}$ to measure $\mathbb{Q}$?
- [ ] Can you compute the stochastic exponential for a given martingale $M_t$?

**Financial Intuition:**
- [ ] Why doesn't the real-world drift $\mu$ affect option prices?
- [ ] How does the measure change "remove" the risk premium?
- [ ] Why do stock prices have expected return $r$ under $\mathbb{Q}$ but $\mu$ under $\mathbb{P}$?
- [ ] What's the intuition behind the stochastic exponential's correction term?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part D.**

---

## 🎯 What's Next in Part D?

You've mastered the core Girsanov theorem! Now you need to understand when it's valid:
- When does the Novikov condition hold? (Exercise 14.11)
- What happens when Novikov fails? (Exercise 14.12)
- How to diagnose and fix failures in practice
- Production-ready checks for Monte Carlo stability

**[Continue to Part D: Novikov Condition and Validity →](ch14_solutions_d.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part D →](ch14_solutions_d.md)**
