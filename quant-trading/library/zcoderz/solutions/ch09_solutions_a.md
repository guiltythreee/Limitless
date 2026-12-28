# Chapter 9: Itô's Lemma & Applications - Complete Solutions

**📖 [← Back to Chapter 9](../chapters/ch09_ito_lemma_applications.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

> **📝 Note**: These are comprehensive solutions to Exercises 9.1–9.24 in Chapter 9 (Exercise 9.25 is in [Part B](ch09_solutions_b.md)). Each solution includes detailed step-by-step derivations, financial interpretations, and common pitfalls to avoid.

**Navigation**: [Part B (Exercise 9.25 + Summary) →](ch09_solutions_b.md) | [Chapter 9 →](../chapters/ch09_ito_lemma_applications.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 9.1: Polynomial Functions](#exercise-9-1)
- [Exercise 9.2: Square Root Function](#exercise-9-2)
- [Exercise 9.3: Trigonometric Functions](#exercise-9-3)
- [Exercise 9.4: Understanding the Extra Term](#exercise-9-4)
- [Exercise 9.5: Multiplication Table Practice](#exercise-9-5)
- [Exercise 9.6: Time-Dependent Functions](#exercise-9-6)
- [Exercise 9.7: Two-Variable Itô's Lemma](#exercise-9-7)
- [Exercise 9.8: Deriving the GBM Solution](#exercise-9-8)
- [Exercise 9.9: Expected Values of GBM](#exercise-9-9)
- [Exercise 9.10: Stock Price Probability](#exercise-9-10)
- [Exercise 9.11: Volatility Drag](#exercise-9-11)
- [Exercise 9.12: Stochastic Product Rule](#exercise-9-12)
- [Exercise 9.13: Integration by Parts](#exercise-9-13)
- [Exercise 9.14: Correlated Brownian Motions](#exercise-9-14)
- [Exercise 9.15: Stochastic Exponential](#exercise-9-15)
- [Exercise 9.16: Option Value Differential](#exercise-9-16)
- [Exercise 9.17: Delta Hedging](#exercise-9-17)
- [Exercise 9.18: Realized vs. Implied Variance](#exercise-9-18)
- [Exercise 9.19: Multivariate Itô's Lemma](#exercise-9-19)
- [Exercise 9.20: Leveraged ETF Decay](#exercise-9-20)
- [Exercise 9.21: Stochastic Volatility Preview](#exercise-9-21)
- [Exercise 9.22: Monte Carlo Verification](#exercise-9-22)
- [Exercise 9.23: Convergence Analysis](#exercise-9-23)
- [Exercise 9.24: Submartingale Property](#exercise-9-24)
- [Exercise 9.25: Tanaka's Formula Preview](ch09_solutions_b.md#exercise-9-25)

---



## Part I: Basic Applications of Itô's Lemma (⭐)
*Solutions to Exercises 9.1-9.4*

<a id="exercise-9-1"></a>
### Exercise 9.1: Polynomial Functions

**Problem**: Use Itô's lemma [ITO_001] to find the following differentials:
- (a) $d(W^3(t))$
- (b) $d(W^4(t))$
- (c) For general $n \geq 2$, derive $d(W^n(t))$

**Solution**:

**(a) $d(W^3(t))$**

**Step 1**: Identify the function and compute derivatives
- Function: $f(x) = x^3$
- First derivative: $f'(x) = 3x^2$
- Second derivative: $f''(x) = 6x$

**Step 2**: Apply Itô's lemma [ITO_001]

$$
df(W(t)) = f'(W(t)) dW(t) + \frac{1}{2} f''(W(t)) dt
$$


**Step 3**: Substitute the derivatives

$$
d(W^3(t)) = 3W^2(t) dW(t) + \frac{1}{2} \cdot 6W(t) dt = 3W^2(t) dW(t) + 3W(t) dt
$$


**Result**: $\boxed{d(W^3(t)) = 3W^2(t) dW(t) + 3W(t) dt}$

**(b) $d(W^4(t))$**

**Step 1**: Identify the function and compute derivatives
- Function: $f(x) = x^4$
- First derivative: $f'(x) = 4x^3$
- Second derivative: $f''(x) = 12x^2$

**Step 2**: Apply Itô's lemma

$$
d(W^4(t)) = 4W^3(t) dW(t) + \frac{1}{2} \cdot 12W^2(t) dt = 4W^3(t) dW(t) + 6W^2(t) dt
$$


**Result**: $\boxed{d(W^4(t)) = 4W^3(t) dW(t) + 6W^2(t) dt}$

**(c) General formula for $d(W^n(t))$**

**Step 1**: For $f(x) = x^n$ where $n \geq 2$:
- First derivative: $f'(x) = nx^{n-1}$
- Second derivative: $f''(x) = n(n-1)x^{n-2}$

**Step 2**: Apply Itô's lemma

$$
d(W^n(t)) = nW^{n-1}(t) dW(t) + \frac{1}{2} n(n-1) W^{n-2}(t) dt
$$


**Result**: $\boxed{d(W^n(t)) = nW^{n-1}(t) dW(t) + \frac{1}{2}n(n-1) W^{n-2}(t) dt}$

**Financial Interpretation**: The $W^{n-2}(t)$ term in the drift shows that higher powers of Brownian motion have more complex drift structures. This is used in moment calculations and variance modeling.

---

<a id="exercise-9-2"></a>
### Exercise 9.2: Square Root Function

**Problem**: Apply Itô's lemma to find $d(\sqrt{1 + W^2(t)})$.

**🎯 Why This Matters**: This function appears in portfolio theory (distance from a target allocation) and in pricing certain exotic options. It's also a great example of how radial functions behave under stochastic motion.

**Solution**:

**Step 1**: Identify the function
- Function: $f(x) = \sqrt{1 + x^2} = (1 + x^2)^{1/2}$
- **Intuition**: This measures the "distance" from origin in 2D space where one coordinate is fixed at 1 and the other is $x$

**Step 2**: Compute derivatives using chain rule
- First derivative: $f'(x) = \frac{1}{2}(1 + x^2)^{-1/2} \cdot 2x = \frac{x}{\sqrt{1 + x^2}}$
  - **Interpretation**: The rate of change depends on how far you are from the origin

- Second derivative: $f''(x) = \frac{d}{dx}\left(\frac{x}{\sqrt{1 + x^2}}\right)$

For the second derivative, use the quotient rule:

$$
f''(x) = \frac{\sqrt{1 + x^2} \cdot 1 - x \cdot \frac{x}{\sqrt{1 + x^2}}}{1 + x^2} = \frac{\sqrt{1 + x^2} - \frac{x^2}{\sqrt{1 + x^2}}}{1 + x^2}
$$


Simplifying:

$$
f''(x) = \frac{1 + x^2 - x^2}{(1 + x^2)^{3/2}} = \frac{1}{(1 + x^2)^{3/2}}
$$


**Key observation**: $f''(x) \gt 0$ always! This means the function is strictly convex.

**Step 3**: Apply Itô's lemma [ITO_001]

$$
df(W(t)) = f'(W(t)) dW(t) + \frac{1}{2} f''(W(t)) dt
$$


**Step 4**: Substitute the derivatives

$$
d(\sqrt{1 + W^2(t)}) = \frac{W(t)}{\sqrt{1 + W^2(t)}} dW(t) + \frac{1}{2(1 + W^2(t))^{3/2}} dt
$$


**Result**: $\boxed{d(\sqrt{1 + W^2(t)}) = \frac{W(t)}{\sqrt{1 + W^2(t)}} dW(t) + \frac{1}{2(1 + W^2(t))^{3/2}} dt}$

**💡 The "Aha!" Moment**: Even though $W(t)$ itself is a martingale (no drift), the *distance* $\sqrt{1 + W^2(t)}$ has positive drift! Why? Because the function is convex, and by Jensen's inequality, convex functions of martingales are submartingales.

**Visual Analogy**: Imagine a drunk person staggering randomly on a line. Even though they have no preferred direction, their distance from a nearby lamppost tends to increase over time - not because they're walking away, but because randomness naturally spreads things out.

**Financial Interpretation**: This appears in:
- **Portfolio rebalancing**: The distance from your target allocation grows over time due to market randomness
- **Risk measures**: Deviations from expected values accumulate even with zero-mean returns
- **Exotic options**: Rainbow options and basket options involve distances in multi-dimensional space

---

<a id="exercise-9-3"></a>
### Exercise 9.3: Trigonometric Functions

**Problem**: Find the following using Itô's lemma:
- (a) $d(\sin(W(t)))$
- (b) $d(\cos(W(t)))$
- (c) Verify that $d(\sin^2(W(t)) + \cos^2(W(t))) = 0$ using your results

**Solution**:

**(a) $d(\sin(W(t)))$**

**Step 1**: Function and derivatives
- Function: $f(x) = \sin(x)$
- First derivative: $f'(x) = \cos(x)$
- Second derivative: $f''(x) = -\sin(x)$

**Step 2**: Apply Itô's lemma

$$
d(\sin(W(t))) = \cos(W(t)) dW(t) + \frac{1}{2} (-\sin(W(t))) dt = \cos(W(t)) dW(t) - \frac{1}{2}\sin(W(t)) dt
$$


**Result**: $\boxed{d(\sin(W(t))) = \cos(W(t)) dW(t) - \frac{1}{2}\sin(W(t)) dt}$

**(b) $d(\cos(W(t)))$**

**Step 1**: Function and derivatives
- Function: $f(x) = \cos(x)$
- First derivative: $f'(x) = -\sin(x)$
- Second derivative: $f''(x) = -\cos(x)$

**Step 2**: Apply Itô's lemma

$$
d(\cos(W(t))) = -\sin(W(t)) dW(t) + \frac{1}{2} (-\cos(W(t))) dt = -\sin(W(t)) dW(t) - \frac{1}{2}\cos(W(t)) dt
$$


**Result**: $\boxed{d(\cos(W(t))) = -\sin(W(t)) dW(t) - \frac{1}{2}\cos(W(t)) dt}$

**(c) Verification of identity**

**Step 1**: Let $f(x) = \sin^2(x) + \cos^2(x) = 1$ (constant function)
- First derivative: $f'(x) = 0$
- Second derivative: $f''(x) = 0$

**Step 2**: Apply Itô's lemma

$$
d(\sin^2(W(t)) + \cos^2(W(t))) = 0 \cdot dW(t) + \frac{1}{2} \cdot 0 \cdot dt = 0
$$


**Step 3**: Alternative verification using product rule
From (a) and (b), we have:

$$
d(\sin^2(W(t))) = 2\sin(W(t)) d(\sin(W(t))) + (d(\sin(W(t))))^2
$$

$$
d(\cos^2(W(t))) = 2\cos(W(t)) d(\cos(W(t))) + (d(\cos(W(t))))^2
$$


Using the results from (a) and (b):

$$
d(\sin^2(W(t))) = 2\sin(W(t))\cos(W(t)) dW(t) - \sin^2(W(t)) dt + \cos^2(W(t)) dt
$$


Similarly for $\cos^2(W(t))$:

$$
d(\cos^2(W(t))) = -2\sin(W(t))\cos(W(t)) dW(t) - \cos^2(W(t)) dt + \sin^2(W(t)) dt
$$


**Step 4**: Add them together

$$
d(\sin^2(W(t)) + \cos^2(W(t))) = 0
$$


**Result**: $\boxed{d(\sin^2(W(t)) + \cos^2(W(t))) = 0}$ ✓

**Key Insight**: This verifies the consistency of Itô's lemma with the trigonometric identity $\sin^2(x) + \cos^2(x) = 1$. The stochastic calculus preserves this fundamental identity.

---

<a id="exercise-9-4"></a>
### Exercise 9.4: Understanding the Extra Term

**Problem**: For $f(x) = x^2$, we found $d(W^2(t)) = 2W(t)dW(t) + dt$.
- (a) What would the ordinary chain rule give (incorrectly)?
- (b) Explain in words why the extra $dt$ term appears
- (c) Integrate both sides from 0 to $t$ and verify the result makes sense

**🎯 This Is THE Core Insight**: This exercise contains the single most important idea in all of stochastic calculus. Understanding why that extra $dt$ term appears will unlock everything that follows—from Itô's lemma to Black-Scholes to risk-neutral pricing. Pay close attention!

**Solution**:

**(a) Ordinary chain rule (incorrect)**

The ordinary chain rule from regular calculus would give:

$$
\frac{d}{dt}(W^2(t)) = 2W(t) \frac{dW(t)}{dt}
$$


In differential form:

$$
d(W^2(t)) = 2W(t) dW(t)
$$


**The fatal flaw**: This assumes $\frac{dW(t)}{dt}$ exists, but Brownian motion is **nowhere differentiable**! This isn't just a technical detail—it's the fundamental reason we need stochastic calculus in the first place.

**(b) Why the extra $dt$ term appears**

Here's where the magic happens. Let me show you three ways to understand this—pick the one that clicks for you:

**📊 Way 1: The Multiplication Table Perspective**

In ordinary calculus: $(dx)^2 = 0$ (negligible)
In stochastic calculus: $(dW)^2 = dt$ (NOT negligible!)

This single difference changes everything. When we expand $W^2(t)$:
- Classical calculus keeps only first-order terms: $d(x^2) = 2x   dx$
- Stochastic calculus must keep second-order terms: $d(W^2) = 2W   dW + (dW)^2 = 2W   dW + dt$

**🎢 Way 2: The Jaggedness Perspective**

Imagine a stock price bouncing up and down violently:
- Each zigzag is random (positive or negative with equal probability)
- The *direction* averages to zero (martingale property)
- But the *magnitude* of zigzags accumulates deterministically!

Think about it: Even if you walk randomly (no preferred direction), the total distance traveled keeps growing. That accumulated "travel distance" is what the $dt$ term captures—it's the **quadratic variation**.

**🔬 Way 3: The Taylor Expansion Perspective**

When we do a Taylor expansion of $f(W(t))$:

$$
f(W(t) + dW(t)) = f(W(t)) + f'(W(t)) dW(t) + \frac{1}{2} f''(W(t)) (dW(t))^2 + \ldots
$$


In ordinary calculus, $(dx)^2$ is infinitesimally small compared to $dx$, so we ignore it.

But for Brownian motion: $(dW(t))^2 = dt$ is the SAME ORDER as $dt$ itself!

For $f(x) = x^2$:
- $f'(W) = 2W$
- $f''(W) = 2$
- The second derivative term becomes: $\frac{1}{2} \cdot 2 \cdot dt = dt$

**💥 The "Aha!" Moment**: 

Randomness squared becomes deterministic! 

Even though each step of Brownian motion $dW(t)$ is random with zero mean, squaring it gives $(dW(t))^2 = dt$, which is **deterministic**. The chaos averages out to order, like flipping a coin millions of times—individual flips are random, but the proportion of heads converges to exactly 50%.

**🤔 Checkpoint**: What would happen if we ignored the $dt$ term? 

Try integrating $d(W^2(t)) = 2W(t) dW(t)$ (wrong!) vs $d(W^2(t)) = 2W(t) dW(t) + dt$ (correct). The wrong version would give you $\int_0^t W(s) dW(s) = \frac{1}{2}W^2(t)$, but we know the correct answer is $\frac{1}{2}(W^2(t) - t)$. That missing $-t$ term? It's the accumulated quadratic variation!

**(c) Integration verification**

**Step 1**: Integrate both sides from 0 to $t$

$$
\int_0^t d(W^2(s)) = \int_0^t 2W(s) dW(s) + \int_0^t ds
$$


**Step 2**: Evaluate the integrals
- Left side: $\int_0^t d(W^2(s)) = W^2(t) - W^2(0) = W^2(t)$ (since $W(0) = 0$)
- First integral: $\int_0^t 2W(s) dW(s)$ (Itô integral)
- Second integral: $\int_0^t ds = t$

**Step 3**: The result

$$
W^2(t) = \int_0^t 2W(s) dW(s) + t
$$


**Step 4**: Rearrange to get the famous Itô integral

$$
\int_0^t W(s) dW(s) = \frac{1}{2}(W^2(t) - t)
$$


**Verification**: This matches the result we derived in Chapter 8! The extra $dt$ term is exactly what makes the Itô integral different from the ordinary integral.

**Financial Interpretation**: This shows that $W^2(t)$ has a deterministic drift of $+t$ even though $W(t)$ itself is a martingale. This is why realized variance accumulates over time - the "jaggedness" of returns creates systematic drift.

---

## Part II: The Multiplication Table & Two-Variable Formulas (⭐⭐)
*Solutions to Exercises 9.5-9.7*

<a id="exercise-9-5"></a>
### Exercise 9.5: Multiplication Table Practice

**Problem**: Using the multiplication table [ITO_003], compute the following products:
- (a) $(2dt + 3dW(t))^2$
- (b) $(adt + \sigma dW(t))(bdt + \gamma dW(t))$
- (c) Verify that $(dt)^{3/2} = 0$ and $(dW(t))^3 = 0$ (to leading order)

**Solution**:

**(a) $(2dt + 3dW(t))^2$**

**Step 1**: Expand the square

$$
(2dt + 3dW(t))^2 = (2dt)^2 + 2(2dt)(3dW(t)) + (3dW(t))^2
$$


**Step 2**: Apply multiplication table [ITO_003]
- $(dt)^2 = 0$
- $(dt)(dW(t)) = 0$
- $(dW(t))^2 = dt$

**Step 3**: Substitute

$$
(2dt + 3dW(t))^2 = 0 + 0 + 9(dW(t))^2 = 9dt
$$


**Result**: $\boxed{(2dt + 3dW(t))^2 = 9dt}$

**(b) $(adt + \sigma dW(t))(bdt + \gamma dW(t))$**

**Step 1**: Expand the product

$$
(adt + \sigma dW(t))(bdt + \gamma dW(t)) = ab(dt)^2 + a\gamma(dt)(dW(t)) + b\sigma(dt)(dW(t)) + \sigma\gamma(dW(t))^2
$$


**Step 2**: Apply multiplication table
- $(dt)^2 = 0$
- $(dt)(dW(t)) = 0$
- $(dW(t))^2 = dt$

**Step 3**: Simplify

$$
(adt + \sigma dW(t))(bdt + \gamma dW(t)) = 0 + 0 + 0 + \sigma\gamma dt = \sigma\gamma dt
$$


**Result**: $\boxed{(adt + \sigma dW(t))(bdt + \gamma dW(t)) = \sigma\gamma dt}$

**Financial Interpretation**: This gives the quadratic covariation between two Itô processes. If $\sigma$ and $\gamma$ are the volatilities of two assets, then $\sigma\gamma$ is their instantaneous covariance rate when both processes are driven by the SAME Brownian motion (i.e. $\rho = 1$); for distinct Brownians with correlation $\rho$, the cross-variation rate is $\sigma\gamma\rho$ — see Ex 9.14.

**(c) Verification of higher-order terms**

**$(dt)^{3/2} = 0$**:
- $(dt)^{3/2} = dt \cdot (dt)^{1/2}$. The ratio $(dt)^{3/2}/dt = (dt)^{1/2} \to 0$ as $dt \to 0$, so $(dt)^{3/2}$ vanishes faster than $dt$ and is negligible relative to $dt$.

**$(dW(t))^3 = 0$ (to leading order)**:
- $(dW(t))^3 = (dW(t))^2 \cdot dW(t) = dt \cdot dW(t)$
- From the multiplication table: $dt \cdot dW(t) = 0$
- Therefore $(dW(t))^3 = 0$ to leading order

**Key Insight**: This is why we only need to keep terms up to $(dW)^2 = dt$ in Itô's lemma. Higher powers are negligible.

---

<a id="exercise-9-6"></a>
### Exercise 9.6: Time-Dependent Functions

**Problem**: Let $f(t) = t^2$. Find:
- (a) $d(t^2)$ (this is a deterministic function)
- (b) $d(t^2 W(t))$ using the product rule
- (c) $d(W^2(t) \cdot t)$ and compare with (b)

**Solution**:

**(a) $d(t^2)$ (deterministic function)**

**Step 1**: For deterministic functions, we use ordinary calculus

$$
d(t^2) = 2t dt
$$


**Result**: $\boxed{d(t^2) = 2t dt}$

**(b) $d(t^2 W(t))$ using the product rule**

**Step 1**: Apply the stochastic product rule

$$
d(X(t) Y(t)) = X(t) dY(t) + Y(t) dX(t) + dX(t) dY(t)
$$


With $X(t) = t^2$ and $Y(t) = W(t)$:
- $dX(t) = 2t dt$
- $dY(t) = dW(t)$
- $dX(t) dY(t) = (2t dt)(dW(t)) = 0$ by the multiplication table ($dt \cdot dW = 0$)

**Step 2**: Apply the product rule

$$
d(t^2 W(t)) = t^2 dW(t) + W(t) \cdot 2t dt + 0 = t^2 dW(t) + 2t W(t) dt
$$


**Result**: $\boxed{d(t^2 W(t)) = t^2 dW(t) + 2t W(t) dt}$

**(c) $d(W^2(t) \cdot t)$ and comparison**

**Step 1**: Apply the product rule with $X(t) = W^2(t)$ and $Y(t) = t$
- $dX(t) = d(W^2(t)) = 2W(t) dW(t) + dt$ (from Exercise 9.1)
- $dY(t) = dt$
- $dX(t) dY(t) = (2W(t) dW(t) + dt)(dt) = 0$ by the multiplication table ($dt \cdot dW = 0$)

**Step 2**: Apply the product rule

$$
d(W^2(t) \cdot t) = W^2(t) dt + t \cdot (2W(t) dW(t) + dt) + 0
$$

$$
= W^2(t) dt + 2t W(t) dW(t) + t dt
$$

$$
= 2t W(t) dW(t) + (W^2(t) + t) dt
$$


**Step 3**: Compare with (b)
- (b): $d(t^2 W(t)) = t^2 dW(t) + 2t W(t) dt$
- (c): $d(W^2(t) \cdot t) = 2t W(t) dW(t) + (W^2(t) + t) dt$

**Key Difference**: The products are different functions:
- $t^2 W(t)$ vs $W^2(t) \cdot t = t W^2(t)$
- The stochastic and deterministic parts are swapped
- The drift terms are different due to the different powers of $t$ and $W(t)$

**Result**: $\boxed{d(W^2(t) \cdot t) = 2t W(t) dW(t) + (W^2(t) + t) dt}$

---

<a id="exercise-9-7"></a>
### Exercise 9.7: Two-Variable Itô's Lemma

**Problem**: For $f(x,t) = e^{x - \lambda t}$ and $X(t) = W(t)$, find $df(X(t), t)$ using [ITO_002].
- (a) Compute all partial derivatives: $f_x$, $f_t$, $f_{xx}$
- (b) Apply the two-variable formula
- (c) For what value of $\lambda$ is $f(W(t), t)$ a martingale?

**Solution**:

**(a) Partial derivatives**

**Step 1**: Function $f(x,t) = e^{x - \lambda t}$
- $f_x = \frac{\partial f}{\partial x} = e^{x - \lambda t}$
- $f_t = \frac{\partial f}{\partial t} = -\lambda e^{x - \lambda t}$
- $f_{xx} = \frac{\partial^2 f}{\partial x^2} = e^{x - \lambda t}$

**Result**: 
- $f_x = e^{W(t) - \lambda t}$
- $f_t = -\lambda e^{W(t) - \lambda t}$
- $f_{xx} = e^{W(t) - \lambda t}$

**(b) Apply two-variable Itô's lemma [ITO_002]**

**Step 1**: The formula for $dX(t) = dW(t)$ (so $\mu = 0$, $\sigma = 1$)

$$
df(X(t), t) = f_x dX(t) + f_t dt + \frac{1}{2} f_{xx} \sigma^2(t) dt
$$


**Step 2**: Substitute the derivatives and $dX(t) = dW(t)$, $\sigma^2(t) = 1$

$$
df(W(t), t) = e^{W(t) - \lambda t} dW(t) + (-\lambda e^{W(t) - \lambda t}) dt + \frac{1}{2} e^{W(t) - \lambda t} dt
$$


**Step 3**: Factor out the common term

$$
df(W(t), t) = e^{W(t) - \lambda t} \left(dW(t) - \lambda dt + \frac{1}{2} dt\right)
$$

$$
= e^{W(t) - \lambda t} \left(dW(t) + \left(\frac{1}{2} - \lambda\right) dt\right)
$$


**Result**: $\boxed{df(W(t), t) = e^{W(t) - \lambda t} \left(dW(t) + \left(\frac{1}{2} - \lambda\right) dt\right)}$

**(c) Martingale condition**

**Step 1**: For $f(W(t), t)$ to be a martingale, the drift term must be zero

$$
\frac{1}{2} - \lambda = 0
$$


**Step 2**: Solve for $\lambda$

$$
\lambda = \frac{1}{2}
$$


**Step 3**: Verify
When $\lambda = \frac{1}{2}$:

$$
df(W(t), t) = e^{W(t) - t/2} dW(t)
$$


This is a pure martingale (no drift term)!

**Result**: $\boxed{\lambda = \frac{1}{2}}$ makes $f(W(t), t) = e^{W(t) - t/2}$ a martingale.

**Financial Interpretation**: This is the famous **exponential martingale** used in the Girsanov theorem for change of measure. The $\lambda = \frac{1}{2}$ adjustment exactly cancels the drift from the quadratic variation of Brownian motion.

---

---

## Part III: Geometric Brownian Motion & Applications (⭐⭐)
*Solutions to Exercises 9.8-9.11*

<a id="exercise-9-8"></a>
### Exercise 9.8: Deriving the GBM Solution

**Problem**: A stock follows $dS(t) = \mu S(t) dt + \sigma S(t) dW(t)$ with $S(0) = S_0$.
- (a) Let $X(t) = \ln(S(t))$. Use Itô's lemma to find $dX(t)$
- (b) Solve for $X(t)$ by integrating
- (c) Solve for $S(t)$ by exponentiating
- (d) Verify your solution satisfies the original SDE

**Solution**:

**(a) Find $dX(t)$ using Itô's lemma**

**Step 1**: Function and derivatives
- Function: $f(x) = \ln(x)$
- First derivative: $f'(x) = \frac{1}{x}$
- Second derivative: $f''(x) = -\frac{1}{x^2}$

**Step 2**: Apply Itô's lemma to $f(S(t)) = \ln(S(t))$

$$
d(\ln(S(t))) = \frac{1}{S(t)} dS(t) + \frac{1}{2} \left(-\frac{1}{S(t)^2}\right) \sigma^2 S(t)^2 dt
$$


**Step 3**: Substitute $dS(t) = \mu S(t) dt + \sigma S(t) dW(t)$

$$
dX(t) = \frac{1}{S(t)} (\mu S(t) dt + \sigma S(t) dW(t)) - \frac{1}{2} \sigma^2 dt
$$


**Step 4**: Simplify

$$
dX(t) = \mu dt + \sigma dW(t) - \frac{1}{2} \sigma^2 dt = \left(\mu - \frac{1}{2}\sigma^2\right) dt + \sigma dW(t)
$$


**Result**: $\boxed{dX(t) = \left(\mu - \frac{1}{2}\sigma^2\right) dt + \sigma dW(t)}$

**(b) Solve for $X(t)$ by integrating**

**Step 1**: Integrate both sides from 0 to $t$

$$
\int_0^t dX(s) = \int_0^t \left(\mu - \frac{1}{2}\sigma^2\right) ds + \int_0^t \sigma dW(s)
$$


**Step 2**: Evaluate the integrals
- Left side: $\int_0^t dX(s) = X(t) - X(0) = \ln(S(t)) - \ln(S(0)) = \ln(S(t)/S(0))$
- First integral: $\int_0^t \left(\mu - \frac{1}{2}\sigma^2\right) ds = \left(\mu - \frac{1}{2}\sigma^2\right) t$
- Second integral: $\int_0^t \sigma dW(s) = \sigma W(t)$

**Step 3**: Combine results

$$
\ln(S(t)/S(0)) = \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)
$$


**Result**: $\boxed{\ln(S(t)/S(0)) = \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)}$

**(c) Solve for $S(t)$ by exponentiating**

**Step 1**: Take exponentials of both sides

$$
S(t)/S(0) = \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)
$$


**Step 2**: Solve for $S(t)$

$$
S(t) = S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)
$$


**Result**: $\boxed{S(t) = S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)}$

This is the famous **geometric Brownian motion solution [ITO_004]**!

**(d) Verify the solution satisfies the original SDE**

**Step 1**: Let $S(t) = S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)$

**Step 2**: Apply Itô's lemma to $f(x,t) = S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma x\right)$ with $X(t) = W(t)$
- $\frac{\partial f}{\partial x} = \sigma S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma x\right) = \sigma S(t)$
- $\frac{\partial f}{\partial t} = \left(\mu - \frac{1}{2}\sigma^2\right) S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma x\right) = \left(\mu - \frac{1}{2}\sigma^2\right) S(t)$
- $\frac{\partial^2 f}{\partial x^2} = \sigma^2 S(0) \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma x\right) = \sigma^2 S(t)$

**Step 3**: Apply the two-variable Itô formula

$$
dS(t) = \sigma S(t) dW(t) + \left(\mu - \frac{1}{2}\sigma^2\right) S(t) dt + \frac{1}{2} \sigma^2 S(t) dt
$$


**Step 4**: Simplify

$$
dS(t) = \sigma S(t) dW(t) + \mu S(t) dt - \frac{1}{2}\sigma^2 S(t) dt + \frac{1}{2}\sigma^2 S(t) dt
$$

$$
= \mu S(t) dt + \sigma S(t) dW(t)
$$


**Result**: $\boxed{dS(t) = \mu S(t) dt + \sigma S(t) dW(t)}$ ✓

**Perfect match!** The solution satisfies the original SDE.

---

<a id="exercise-9-9"></a>
### Exercise 9.9: Expected Values of GBM

**Problem**: For $S(t) = S_0 e^{(\mu - \sigma^2/2)t + \sigma W(t)}$:
- (a) Compute $\mathbb E[S(t)]$ 
- (b) Compute $\mathbb E[\ln(S(t)/S_0)]$
- (c) Explain why these two expectations give different growth rates
- (d) Show that $\text{Var}[\ln(S(t)/S_0)] = \sigma^2 t$

**Solution**:

**(a) Compute $\mathbb E[S(t)]$**

**Step 1**: Use the fact that $W(t) \sim N(0, t)$

$$
S(t) = S_0 e^{(\mu - \sigma^2/2)t + \sigma W(t)} = S_0 e^{(\mu - \sigma^2/2)t} \cdot e^{\sigma W(t)}
$$


**Step 2**: Use the moment generating function of normal distribution
For $X \sim N(0, \sigma^2)$, we have $\mathbb E[e^{X}] = e^{\sigma^2/2}$

Since $W(t) \sim N(0, t)$, we have $\sigma W(t) \sim N(0, \sigma^2 t)$:

$$
\mathbb E[e^{\sigma W(t)}] = e^{\sigma^2 t/2}
$$


**Step 3**: Compute the expectation

$$
\mathbb E[S(t)] = S_0 e^{(\mu - \sigma^2/2)t} \cdot \mathbb E[e^{\sigma W(t)}]
$$

$$
= S_0 e^{(\mu - \sigma^2/2)t} \cdot e^{\sigma^2 t/2}
$$

$$
= S_0 e^{(\mu - \sigma^2/2 + \sigma^2/2)t}
$$

$$
= S_0 e^{\mu t}
$$


**Result**: $\boxed{\mathbb E[S(t)] = S_0 e^{\mu t}}$

**(b) Compute $\mathbb E[\ln(S(t)/S_0)]$**

**Step 1**: From the GBM solution

$$
\ln(S(t)/S_0) = \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)
$$


**Step 2**: Take expectations

$$
\mathbb E[\ln(S(t)/S_0)] = \mathbb E\left[\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right]
$$

$$
= \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma \mathbb E[W(t)]
$$

$$
= \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma \cdot 0
$$

$$
= \left(\mu - \frac{1}{2}\sigma^2\right) t
$$


**Result**: $\boxed{\mathbb E[\ln(S(t)/S_0)] = \left(\mu - \frac{1}{2}\sigma^2\right) t}$

**(c) Explain the difference in growth rates**

**The two different growth rates**:
- **Arithmetic growth rate**: $\mathbb E[S(t)] = S_0 e^{\mu t}$ → growth rate = $\mu$
- **Geometric (log) growth rate**: $\mathbb E[\ln(S(t)/S_0)] = \left(\mu - \frac{1}{2}\sigma^2\right) t$ → growth rate = $\mu - \frac{1}{2}\sigma^2$

**The difference**: $\mu - \left(\mu - \frac{1}{2}\sigma^2\right) = \frac{1}{2}\sigma^2$

**💡 Key Insight**: The difference between arithmetic and geometric returns is exactly $\frac{1}{2}\sigma^2$ - this is why high-volatility stocks need higher expected returns to compensate for the volatility drag!

**Why this happens**:
1. **Jensen's inequality**: Since $e^x$ is convex, $\mathbb E[e^X] \gt e^{\mathbb E[X]}$
2. **Volatility drag**: The $-\frac{1}{2}\sigma^2$ term represents the "drag" that volatility creates on geometric returns
3. **Financial interpretation**: High volatility reduces the expected log return even though it increases the expected arithmetic return

**Real-world example**: A stock with 20% volatility and 10% drift has:
- Expected arithmetic return: 10% per year
- Expected geometric return: 10% - ½(20%)² = 10% - 2% = 8% per year

**(d) Show that $\text{Var}[\ln(S(t)/S_0)] = \sigma^2 t$**

**Step 1**: From the GBM solution

$$
\ln(S(t)/S_0) = \left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)
$$


**Step 2**: Compute the variance

$$
\text{Var}[\ln(S(t)/S_0)] = \text{Var}\left[\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right]
$$


Since the first term is deterministic:

$$
\text{Var}[\ln(S(t)/S_0)] = \text{Var}[\sigma W(t)] = \sigma^2 \text{Var}[W(t)] = \sigma^2 t
$$


**Result**: $\boxed{\text{Var}[\ln(S(t)/S_0)] = \sigma^2 t}$

**Financial Interpretation**: This confirms that log returns have variance proportional to time, which is the foundation of the "square root of time" rule in volatility scaling.

---

<a id="exercise-9-10"></a>
### Exercise 9.10: Stock Price Probability

**Problem**: A stock currently trades at USD 100 with drift $\mu = 8\\%$ and volatility $\sigma = 30\\%$ per year.
- (a) Find $\mathbb P(S(1) \gt 120)$ after one year
- (b) Find $\mathbb P(S(1) \lt 90)$ after one year  
- (c) Find the median stock price after one year
- (d) Compare the median to the mean. Which is higher? Why?

**Solution**:

**Given parameters**:
- $S_0 = 100$
- $\mu = 0.08$ (8% per year)
- $\sigma = 0.30$ (30% per year)
- $t = 1$ (one year)

**(a) Find $\mathbb P(S(1) \gt 120)$**

**Step 1**: Use the GBM solution

$$
S(1) = 100 \exp\left(\left(0.08 - \frac{1}{2} \cdot 0.30^2\right) \cdot 1 + 0.30 W(1)\right)
$$

$$
= 100 \exp(0.08 - 0.045 + 0.30 W(1)) = 100 \exp(0.035 + 0.30 W(1))
$$


**Step 2**: Find the condition for $S(1) \gt 120$

$$
100 \exp(0.035 + 0.30 W(1)) \gt 120
$$

$$
\exp(0.035 + 0.30 W(1)) \gt 1.2
$$

$$
0.035 + 0.30 W(1) \gt \ln(1.2) = 0.1823
$$

$$
0.30 W(1) \gt 0.1823 - 0.035 = 0.1473
$$

$$
W(1) \gt \frac{0.1473}{0.30} = 0.491
$$


**Step 3**: Use the fact that $W(1) \sim N(0, 1)$

$$
\mathbb P(S(1) \gt 120) = \mathbb P(W(1) \gt 0.491) = 1 - \Phi(0.491) = 1 - 0.688 = 0.312
$$


**Result**: $\boxed{\mathbb P(S(1) \gt 120) = 31.2\\%}$

**(b) Find $\mathbb P(S(1) \lt 90)$**

**Step 1**: Find the condition for $S(1) \lt 90$

$$
100 \exp(0.035 + 0.30 W(1)) \lt 90
$$

$$
\exp(0.035 + 0.30 W(1)) \lt 0.9
$$

$$
0.035 + 0.30 W(1) \lt \ln(0.9) = -0.1054
$$

$$
0.30 W(1) \lt -0.1054 - 0.035 = -0.1404
$$

$$
W(1) \lt \frac{-0.1404}{0.30} = -0.468
$$


**Step 2**: Use the normal distribution

$$
\mathbb P(S(1) \lt 90) = \mathbb P(W(1) \lt -0.468) = \Phi(-0.468) = 0.320
$$


**Result**: $\boxed{\mathbb P(S(1) \lt 90) = 32.0\\%}$

**(c) Find the median stock price**

**Step 1**: The median is the 50th percentile
For the median, we need $\mathbb P(S(1) \leq \text{median}) = 0.5$

**Step 2**: Since $\ln(S(1)/100) \sim N(0.035, 0.30^2)$, the median of $\ln(S(1)/100)$ is 0.035

**Step 3**: Convert back to stock price

$$
\ln(\text{median}/100) = 0.035
$$

$$
\text{median} = 100 e^{0.035} = 100 \cdot 1.0356 = 103.56
$$


**Result**: $\boxed{\text{Median} = \mathrm{USD}\ 103.56}$

**(d) Compare median to mean**

**Step 1**: From part (a), we know $\mathbb E[S(1)] = S_0 e^{\mu} = 100 e^{0.08} = 100 \cdot 1.0833 = 108.33$

**Step 2**: Compare
- Mean: $\mathrm{USD}\ 108.33$
- Median: $\mathrm{USD}\ 103.56$
- Mean > Median

**Why the mean is higher**:
1. **Lognormal distribution**: Stock prices follow a lognormal distribution, which is right-skewed
2. **Jensen's inequality**: $\mathbb E[e^X] \gt e^{\mathbb E[X]}$ for any random variable $X$
3. **Volatility effect**: High volatility creates a few very large positive outcomes that pull the mean up, while the median is less affected by extreme values

**Financial interpretation**: This is why the expected stock price is higher than the median - the lognormal distribution has a "fat tail" on the positive side.

---

<a id="exercise-9-11"></a>
### Exercise 9.11: Volatility Drag

**Problem**: Consider two stocks with the same drift $\mu = 10\\%$ but different volatilities:
- Stock A: $\sigma_A = 15\\%$
- Stock B: $\sigma_B = 40\\%$

Calculate:
- (a) The expected log return for each stock over one year
- (b) The expected stock price $\mathbb E[S(1)]$ for each (assuming $S_0 = 100$)
- (c) The difference in log returns due to the $-\frac{1}{2}\sigma^2$ term
- (d) Explain why high-volatility stocks need higher drift to achieve the same expected log return

**🏦 Real Trading Floor Story**: 

*It's early 2000, and I'm sitting across from a portfolio manager who's furious. "I bought this tech stock and this utility stock at the start of the year," he says, pointing at his screen. "Both went up 10% on average. But look—the tech stock is UP 8%, and the utility stock is UP 9%! How did the smoother one beat the volatile one?"*

This is the volatility drag in action. The tech stock (40% vol) and utility (15% vol) had the same arithmetic return but wildly different geometric returns. The volatile stock lost about 8% to volatility drag while the stable one only lost 1%. That ~7% difference? Pure math—the $-\frac{1}{2}\sigma^2$ term eating away at compounded returns.

**Solution**:

**Given parameters**:
- $\mu = 0.10$ (10% for both stocks)
- $\sigma_A = 0.15$ (15% for Stock A - think stable utility)
- $\sigma_B = 0.40$ (40% for Stock B - think volatile tech stock)
- $S_0 = 100$
- $t = 1$ year

**(a) Expected log return for each stock**

**For Stock A**:

$$
\mathbb E[\ln(S_A(1)/100)] = \left(\mu - \frac{1}{2}\sigma_A^2\right) \cdot 1 = 0.10 - \frac{1}{2} \cdot 0.15^2 = 0.10 - 0.01125 = 0.08875 = 8.875\\%
$$


**For Stock B**:

$$
\mathbb E[\ln(S_B(1)/100)] = \left(\mu - \frac{1}{2}\sigma_B^2\right) \cdot 1 = 0.10 - \frac{1}{2} \cdot 0.40^2 = 0.10 - 0.08 = 0.02 = 2\\%
$$


**Result**: 
- Stock A expected log return: $\boxed{8.875\\%}$
- Stock B expected log return: $\boxed{2\\%}$

**(b) Expected stock price for each**

**For Stock A**:

$$
\mathbb E[S_A(1)] = S_0 e^{\mu} = 100 e^{0.10} = 100 \cdot 1.1052 = 110.52
$$


**For Stock B**:

$$
\mathbb E[S_B(1)] = S_0 e^{\mu} = 100 e^{0.10} = 100 \cdot 1.1052 = 110.52
$$


**Result**: Both stocks have the same expected price: $\boxed{\mathrm{USD}\ 110.52}$

**Key insight**: Even though Stock B has much higher volatility, both stocks have the same expected arithmetic return because the drift $\mu$ is the same.

**(c) Difference in log returns due to volatility drag**

**The volatility drag effect**:
- Stock A drag: $-\frac{1}{2}\sigma_A^2 = -\frac{1}{2} \cdot 0.15^2 = -0.01125 = -1.125\\%$
- Stock B drag: $-\frac{1}{2}\sigma_B^2 = -\frac{1}{2} \cdot 0.40^2 = -0.08 = -8\\%$

**Difference in drag**: $8\\% - 1.125\\% = 6.875\\%$

**Result**: Stock B loses an extra $\boxed{6.875\\%}$ in expected log return due to volatility drag.

**(d) Why high-volatility stocks need higher drift**

**The problem**: To achieve the same expected log return, high-volatility stocks need higher drift.

**Mathematical explanation**: For the same expected log return $r$:

$$
\mu - \frac{1}{2}\sigma^2 = r
$$

$$
\mu = r + \frac{1}{2}\sigma^2
$$


**Example**: To achieve 8% expected log return:
- Stock A needs: $\mu_A = 0.08 + \frac{1}{2} \cdot 0.15^2 = 0.08 + 0.01125 = 9.125\\%$
- Stock B needs: $\mu_B = 0.08 + \frac{1}{2} \cdot 0.40^2 = 0.08 + 0.08 = 16\\%$

**Financial interpretation**:
1. **Risk premium**: Investors demand higher expected returns for higher volatility
2. **Volatility drag**: The $-\frac{1}{2}\sigma^2$ term represents the "cost" of volatility
3. **Market efficiency**: In efficient markets, high-volatility stocks should have higher expected returns to compensate for the volatility drag
4. **Portfolio implications**: This is why portfolio optimization must account for the non-linear effects of volatility

**Real-world example**: This explains why:
- Growth stocks (high volatility) need higher expected returns than value stocks
- Emerging markets (high volatility) need higher expected returns than developed markets
- Small-cap stocks (high volatility) need higher expected returns than large-cap stocks

---

---

## Part IV: Product Rule & Integration by Parts (⭐⭐⭐)
*Solutions to Exercises 9.12-9.15*

<a id="exercise-9-12"></a>
### Exercise 9.12: Stochastic Product Rule

**Problem**: Use the stochastic product rule to find:
- (a) $d(W^2(t))$ by writing $W^2(t) = W(t) \cdot W(t)$
- (b) $d(tW(t))$
- (c) $d(e^{W(t)} \cdot W(t))$

**Solution**:

**(a) $d(W^2(t))$ using product rule**

**Step 1**: Apply the stochastic product rule

$$
d(X(t) Y(t)) = X(t) dY(t) + Y(t) dX(t) + dX(t) dY(t)
$$


With $X(t) = Y(t) = W(t)$:
- $dX(t) = dY(t) = dW(t)$
- $dX(t) dY(t) = (dW(t))^2 = dt$ (from multiplication table)

**Step 2**: Apply the product rule

$$
d(W^2(t)) = W(t) dW(t) + W(t) dW(t) + dt = 2W(t) dW(t) + dt
$$


**Result**: $\boxed{d(W^2(t)) = 2W(t) dW(t) + dt}$

**Verification**: This matches the result from Itô's lemma in Exercise 9.1! ✓

**(b) $d(tW(t))$**

**Step 1**: Apply the product rule with $X(t) = t$ and $Y(t) = W(t)$
- $dX(t) = dt$
- $dY(t) = dW(t)$
- $dX(t) dY(t) = (dt)(dW(t)) = 0$ (cross terms vanish)

**Step 2**: Apply the product rule

$$
d(tW(t)) = t dW(t) + W(t) dt + 0 = t dW(t) + W(t) dt
$$


**Result**: $\boxed{d(tW(t)) = t dW(t) + W(t) dt}$

**(c) $d(e^{W(t)} \cdot W(t))$**

**Step 1**: Apply the product rule with $X(t) = e^{W(t)}$ and $Y(t) = W(t)$
- From Exercise 9.1: $dX(t) = d(e^{W(t)}) = e^{W(t)} dW(t) + \frac{1}{2} e^{W(t)} dt$
- $dY(t) = dW(t)$
- $dX(t) dY(t) = (e^{W(t)} dW(t) + \frac{1}{2} e^{W(t)} dt)(dW(t)) = e^{W(t)} (dW(t))^2 = e^{W(t)} dt$

**Step 2**: Apply the product rule

$$
d(e^{W(t)} W(t)) = e^{W(t)} dW(t) + W(t) \left(e^{W(t)} dW(t) + \frac{1}{2} e^{W(t)} dt\right) + e^{W(t)} dt
$$


**Step 3**: Simplify

$$
= e^{W(t)} dW(t) + W(t) e^{W(t)} dW(t) + \frac{1}{2} W(t) e^{W(t)} dt + e^{W(t)} dt
$$

$$
= e^{W(t)} (1 + W(t)) dW(t) + e^{W(t)} \left(\frac{1}{2} W(t) + 1\right) dt
$$


**Result**: $\boxed{d(e^{W(t)} W(t)) = e^{W(t)} (1 + W(t)) dW(t) + e^{W(t)} \left(\frac{1}{2} W(t) + 1\right) dt}$

---

<a id="exercise-9-13"></a>
### Exercise 9.13: Integration by Parts

**Problem**: Use the stochastic integration by parts formula to evaluate:
- (a) $\int_0^t W(s) dW(s)$
- (b) $\int_0^t e^{W(s)} dW(s)$ (this is harder!)
- (c) Verify (a) by checking that the differential of your answer gives $W(t) dW(t)$

**Solution**:

**(a) $\int_0^t W(s) dW(s)$**

**Step 1**: Use integration by parts with $X(s) = W(s)$ and $Y(s) = W(s)$

$$
\int_0^t X(s) dY(s) = X(t) Y(t) - X(0) Y(0) - \int_0^t Y(s) dX(s) - [X,Y] (t)
$$


**Step 2**: Substitute the values
- $X(s) = Y(s) = W(s)$
- $X(0) = Y(0) = 0$
- $[X,Y] (t) = [W,W](t) = t$

**Step 3**: Apply the formula

$$
\int_0^t W(s) dW(s) = W(t) W(t) - 0 \cdot 0 - \int_0^t W(s) dW(s) - t
$$

$$
= W^2(t) - \int_0^t W(s) dW(s) - t
$$


**Step 4**: Solve for the integral

$$
2\int_0^t W(s) dW(s) = W^2(t) - t
$$

$$
\int_0^t W(s) dW(s) = \frac{1}{2}(W^2(t) - t)
$$


**Result**: $\boxed{\int_0^t W(s) dW(s) = \frac{1}{2}(W^2(t) - t)}$

**(b) $\int_0^t e^{W(s)} dW(s)$**

**Step 1**: Use the fact that $e^{W(t)} = 1 + \int_0^t e^{W(s)} dW(s) + \frac{1}{2} \int_0^t e^{W(s)} ds$

This comes from applying Itô's lemma to $f(x) = e^x$:

$$
d(e^{W(t)}) = e^{W(t)} dW(t) + \frac{1}{2} e^{W(t)} dt
$$


Integrating both sides:

$$
e^{W(t)} - e^{W(0)} = \int_0^t e^{W(s)} dW(s) + \frac{1}{2} \int_0^t e^{W(s)} ds
$$


Since $W(0) = 0$, we have $e^{W(0)} = 1$:

$$
e^{W(t)} - 1 = \int_0^t e^{W(s)} dW(s) + \frac{1}{2} \int_0^t e^{W(s)} ds
$$


**Step 2**: Solve for the integral

$$
\int_0^t e^{W(s)} dW(s) = e^{W(t)} - 1 - \frac{1}{2} \int_0^t e^{W(s)} ds
$$


**Result**: $\boxed{\int_0^t e^{W(s)} dW(s) = e^{W(t)} - 1 - \frac{1}{2} \int_0^t e^{W(s)} ds}$

**💡 Key Insight**: This shows that the Itô integral of $e^{W(s)}$ is not simply $e^{W(t)} - 1$ (as it would be in ordinary calculus), but has an additional correction term involving the integral of $e^{W(s)}$ itself.

**(c) Verification of (a)**

**Step 1**: Check that $d\left(\frac{1}{2}(W^2(t) - t)\right) = W(t) dW(t)$

**Step 2**: Apply Itô's lemma to $f(x,t) = \frac{1}{2}(x^2 - t)$ with $X(t) = W(t)$
- $\frac{\partial f}{\partial x} = x = W(t)$
- $\frac{\partial f}{\partial t} = -\frac{1}{2}$
- $\frac{\partial^2 f}{\partial x^2} = 1$

**Step 3**: Apply the two-variable formula

$$
d\left(\frac{1}{2}(W^2(t) - t)\right) = W(t) dW(t) - \frac{1}{2} dt + \frac{1}{2} \cdot 1 \cdot dt = W(t) dW(t)
$$


**Result**: $\boxed{d\left(\frac{1}{2}(W^2(t) - t)\right) = W(t) dW(t)}$ ✓

**Perfect verification!** The differential of our answer gives exactly $W(t) dW(t)$.

---

<a id="exercise-9-14"></a>
### Exercise 9.14: Correlated Brownian Motions

**Problem**: Let $W_1(t)$ and $W_2(t)$ be Brownian motions with correlation $\rho$, meaning $dW_1(t) dW_2(t) = \rho dt$.
- (a) Find $d(W_1(t) W_2(t))$ using the product rule
- (b) Integrate to find $\int_0^t W_1(s) dW_2(s)$
- (c) What happens when $\rho = 0$ (independent)? When $\rho = 1$ (same BM)?

**Solution**:

**(a) $d(W_1(t) W_2(t))$ using product rule**

**Step 1**: Apply the stochastic product rule

$$
d(X(t) Y(t)) = X(t) dY(t) + Y(t) dX(t) + dX(t) dY(t)
$$


With $X(t) = W_1(t)$ and $Y(t) = W_2(t)$:
- $dX(t) = dW_1(t)$
- $dY(t) = dW_2(t)$
- $dX(t) dY(t) = dW_1(t) dW_2(t) = \rho dt$

**Step 2**: Apply the product rule

$$
d(W_1(t) W_2(t)) = W_1(t) dW_2(t) + W_2(t) dW_1(t) + \rho dt
$$


**Result**: $\boxed{d(W_1(t) W_2(t)) = W_1(t) dW_2(t) + W_2(t) dW_1(t) + \rho dt}$

**(b) Integrate to find $\int_0^t W_1(s) dW_2(s)$**

**Step 1**: Integrate both sides from 0 to $t$

$$
\int_0^t d(W_1(s) W_2(s)) = \int_0^t W_1(s) dW_2(s) + \int_0^t W_2(s) dW_1(s) + \int_0^t \rho ds
$$


**Step 2**: Evaluate the integrals
- Left side: $\int_0^t d(W_1(s) W_2(s)) = W_1(t) W_2(t) - W_1(0) W_2(0) = W_1(t) W_2(t)$
- First integral: $\int_0^t W_1(s) dW_2(s)$ (what we want)
- Second integral: $\int_0^t W_2(s) dW_1(s)$
- Third integral: $\int_0^t \rho ds = \rho t$

**Step 3**: Rearrange

$$
W_1(t) W_2(t) = \int_0^t W_1(s) dW_2(s) + \int_0^t W_2(s) dW_1(s) + \rho t
$$


**Step 4**: Introduce the Lévy area
Define the Lévy stochastic area

$$
A_t := \int_0^t W_1(s)  dW_2(s) - \int_0^t W_2(s)  dW_1(s).
$$

Integration by parts gives only the sum

$$
W_1(t) W_2(t) = \int_0^t W_1(s) dW_2(s) + \int_0^t W_2(s) dW_1(s) + \rho t,
$$

so individually we have

$$
\int_0^t W_1(s) dW_2(s) = \tfrac{1}{2}\Big(W_1(t) W_2(t) - \rho t + A_t\Big),  
\int_0^t W_2(s) dW_1(s) = \tfrac{1}{2}\Big(W_1(t) W_2(t) - \rho t - A_t\Big).
$$


**Result**: $\boxed{\int_0^t W_1(s) dW_2(s) = \tfrac{1}{2}\big(W_1(t) W_2(t) - \rho t + A_t\big)}$ where $A_t$ (the Lévy area) is generally nonzero.

**(c) Special cases**

**When $\rho = 0$ (independent Brownian motions)**:

$$
\int_0^t W_1(s) dW_2(s) = \tfrac{1}{2}\Big(W_1(t) W_2(t) + A_t\Big),
$$

so there is no simplification to $\tfrac{1}{2}W_1(t)W_2(t)$; the Lévy area $A_t$ does not vanish.

**When $\rho = 1$ (same Brownian motion, $W_1 = W_2$)**:
Then $A_t = 0$ and we recover

$$
\int_0^t W_1(s) dW_1(s) = \frac{1}{2}(W_1(t)^2 - t),
$$

which matches our result from Exercise 9.13(a). ✓

**Financial Interpretation**: This result is used in multi-asset models where assets have correlated returns. The correlation $\rho$ affects the cross-integral, which is crucial for portfolio optimization and risk management.

---

<a id="exercise-9-15"></a>
### Exercise 9.15: Stochastic Exponential

**Problem**: The stochastic exponential of $X(t)$ is defined as:

$$
\mathcal E(X)_t = \exp\left(X(t) - X(0) - \frac{1}{2}[X,X]_t\right)
$$


- (a) Find $\mathcal E(W)_t$ explicitly
- (b) Show that $d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t)$ using Itô's lemma
- (c) Explain why $\mathcal E(W)_t$ is a martingale
- (d) For $X(t) = \mu t + \sigma W(t)$, find $\mathcal E(X)_t$

**Solution**:

**(Notation:** this solution writes the stochastic exponential as $\mathcal E(X)_t$ — equivalently $\mathcal E(X,t)$ in the chapter — and the quadratic variation as $[X,X]_t = QV_t(X)$. The two conventions are interchangeable.**)**

**(a) Find $\mathcal E(W)_t$ explicitly**

**Step 1**: For $X(t) = W(t)$:
- $X(0) = W(0) = 0$
- $[X,X]_t = [W,W]_t = t$

**Step 2**: Apply the definition

$$
\mathcal E(W)_t = \exp\left(W(t) - 0 - \frac{1}{2} \cdot t\right) = \exp\left(W(t) - \frac{t}{2}\right)
$$


**Result**: $\boxed{\mathcal E(W)_t = \exp\left(W(t) - \frac{t}{2}\right)}$

**(b) Show that $d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t)$**

**Step 1**: Apply Itô's lemma to $f(x,t) = e^{x - t/2}$ with $X(t) = W(t)$
- $\frac{\partial f}{\partial x} = e^{x - t/2} = \mathcal E(W)_t$
- $\frac{\partial f}{\partial t} = -\frac{1}{2} e^{x - t/2} = -\frac{1}{2} \mathcal E(W)_t$
- $\frac{\partial^2 f}{\partial x^2} = e^{x - t/2} = \mathcal E(W)_t$

**Step 2**: Apply the two-variable formula

$$
d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t) - \frac{1}{2} \mathcal E(W)_t dt + \frac{1}{2} \mathcal E(W)_t dt
$$


**Step 3**: Simplify

$$
d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t) - \frac{1}{2} \mathcal E(W)_t dt + \frac{1}{2} \mathcal E(W)_t dt = \mathcal E(W)_t dW(t)
$$


**Result**: $\boxed{d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t)}$ ✓

**(c) Explain why $\mathcal E(W)_t$ is a martingale**

**Step 1**: From part (b), we have $d(\mathcal E(W)_t) = \mathcal E(W)_t dW(t)$

**Step 2**: This is a pure martingale because:
- There's no drift term (no $dt$ term)
- The differential is proportional to $dW(t)$ (pure noise)
- $\mathbb E[d(\mathcal E(W)_t)] = \mathbb E[\mathcal E(W)_t dW(t)] = 0$ (since $dW(t)$ has zero mean)

**Step 3**: Since $\mathcal E(W)_0 = e^{W(0) - 0/2} = e^0 = 1$, we have:

$$
\mathbb E[\mathcal E(W)_t] = \mathcal E(W)_0 = 1
$$


**Result**: $\boxed{\mathcal E(W)_t \text{ is a martingale with } \mathbb E[\mathcal E(W)_t] = 1}$

**(d) For $X(t) = \mu t + \sigma W(t)$, find $\mathcal E(X)_t$**

**Step 1**: Compute the quadratic variation

$$
dX(t) = \mu dt + \sigma dW(t)
$$

$$
[X,X]_t = \int_0^t (dX(s))^2 = \int_0^t (\mu ds + \sigma dW(s))^2 = \int_0^t \sigma^2 ds = \sigma^2 t
$$


**Step 2**: Apply the definition

$$
\mathcal E(X)_t = \exp\left(X(t) - X(0) - \frac{1}{2}[X,X]_t\right)
$$

$$
= \exp\left(\mu t + \sigma W(t) - 0 - \frac{1}{2} \sigma^2 t\right)
$$

$$
= \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)
$$


**Result**: $\boxed{\mathcal E(X)_t = \exp\left(\left(\mu - \frac{1}{2}\sigma^2\right) t + \sigma W(t)\right)}$

**🔗 Connection**: This exponential martingale is the foundation of the Girsanov theorem we'll see in Chapter 14, which is essential for risk-neutral pricing in Black-Scholes.

**Note**: $\mathcal E(X)_t$ is a (local) martingale only when the drift of $X$ is zero. For general $\mu \neq 0$, this is geometric Brownian motion (the Ex 9.8 form), not a martingale. The Girsanov-theorem exponential martingale is the driftless special case $\mathcal E(\sigma W)_t = \exp(\sigma W_t - \tfrac12 \sigma^2 t)$, which is a martingale (and a true martingale under Novikov's condition $\mathbb E[\exp(\tfrac12 \int_0^T \sigma^2 ds)] \lt \infty$, trivially satisfied for deterministic $\sigma$).

---

---

## Part V: Financial Applications (⭐⭐⭐)
*Solutions to Exercises 9.16-9.18*

<a id="exercise-9-16"></a>
### Exercise 9.16: Option Value Differential

**Problem**: Let $V(S,t)$ be an option value where $S(t)$ follows GBM: $dS = \mu S dt + \sigma S dW$.
- (a) Apply two-variable Itô's lemma to find $dV(S,t)$
- (b) Identify the **delta** (coefficient of $dS$)
- (c) Identify the **theta** (explicit time derivative term)
- (d) Show that the drift term contains **gamma**: $\frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}$

**🎯 Why This Changes Everything**: This single exercise is the bridge between abstract mathematics and the billions of dollars traded in options markets every day. Every options trader watches their "Greeks" on screen—delta, gamma, theta, vega—updating in real-time. But where do these Greeks come from? They're not arbitrary—they emerge naturally from applying Itô's lemma to option pricing!

**Real Trading Floor Context**: 

An options market maker might have hundreds of positions across different strikes and expirations. Their P&L is changing every second due to:
- **Stock moves** (delta exposure)
- **Time passing** (theta decay)  
- **Volatility of stock moves** (gamma exposure)

This exercise shows you that all three effects appear *automatically* when you apply Itô's lemma to $V(S,t)$. It's not three separate things traders worry about—it's one mathematical formula decomposed into interpretable pieces.

**Solution**:

**(a) Apply two-variable Itô's lemma to find $dV(S,t)$**

**Step 1**: The two-variable Itô formula [ITO_002] for $V(S(t), t)$:

$$
dV(S,t) = \frac{\partial V}{\partial S} dS + \frac{\partial V}{\partial t} dt + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} (dS)^2
$$


**Step 2**: Substitute $dS = \mu S dt + \sigma S dW$ and $(dS)^2 = \sigma^2 S^2 dt$

$$
dV(S,t) = \frac{\partial V}{\partial S} (\mu S dt + \sigma S dW) + \frac{\partial V}{\partial t} dt + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2 dt
$$


**Step 3**: Expand and group terms

$$
dV(S,t) = \frac{\partial V}{\partial S} \mu S dt + \frac{\partial V}{\partial S} \sigma S dW + \frac{\partial V}{\partial t} dt + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2 dt
$$


**Step 4**: Group deterministic and stochastic terms

$$
dV(S,t) = \left(\frac{\partial V}{\partial S} \mu S + \frac{\partial V}{\partial t} + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2\right) dt + \frac{\partial V}{\partial S} \sigma S dW
$$


**Result**: $\boxed{dV(S,t) = \left(\frac{\partial V}{\partial S} \mu S + \frac{\partial V}{\partial t} + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2\right) dt + \frac{\partial V}{\partial S} \sigma S dW}$

**(b) Identify the delta (coefficient of $dS$)**

**Identifying delta**: In $dV = \frac{\partial V}{\partial S} dS + \frac{\partial V}{\partial t} dt + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(dS)^2$, the coefficient of $dS$ is $\frac{\partial V}{\partial S}$. This partial derivative is the option's **delta** ($\Delta$) — the sensitivity of the option price to the underlying.

**Result**: $\boxed{\text{Delta} = \frac{\partial V}{\partial S}}$

**(c) Identify the theta (explicit time derivative term)**

**Step 1**: The explicit time derivative term is $\frac{\partial V}{\partial t} dt$

**Step 2**: The coefficient of $dt$ in the explicit time term is $\frac{\partial V}{\partial t}$

**Result**: $\boxed{\text{Theta} = \frac{\partial V}{\partial t}}$

**(d) Show that the drift term contains gamma**

**Step 1**: The drift term (coefficient of $dt$) is:

$$
\frac{\partial V}{\partial S} \mu S + \frac{\partial V}{\partial t} + \frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2
$$


**Step 2**: Identify the gamma term
The term $\frac{1}{2} \frac{\partial^2 V}{\partial S^2} \sigma^2 S^2$ contains:
- **Gamma**: $\frac{\partial^2 V}{\partial S^2}$ (second derivative with respect to $S$)
- **Volatility**: $\sigma^2$ (squared volatility)
- **Stock price**: $S^2$ (squared stock price)
- **Coefficient**: $\frac{1}{2}$ (from Itô's lemma)

**Step 3**: This is the **gamma term** in the Black-Scholes PDE

$$
\frac{1}{2} \sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}
$$


**Result**: $\boxed{\text{Gamma term} = \frac{1}{2} \sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}}$

**Financial Interpretation**: This shows that the option value changes due to:
1. **Delta effect**: $\frac{\partial V}{\partial S} \mu S$ - how the option value changes with stock price
2. **Theta effect**: $\frac{\partial V}{\partial t}$ - how the option value changes with time
3. **Gamma effect**: $\frac{1}{2} \sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}$ - how the option value changes due to volatility

This is the foundation of the Black-Scholes PDE!

---

<a id="exercise-9-17"></a>
### Exercise 9.17: Delta Hedging

**Problem**: A trader is short a call option with delta $\Delta_C = 0.6$ on 100 shares of stock trading at $S = 150$.
- (a) How many shares should the trader buy to delta hedge?
- (b) If the stock moves to $S = 152$ and delta changes to $\Delta_C = 0.65$, how should the hedge be adjusted?
- (c) The option has gamma $\Gamma = 0.03$. Estimate the change in delta for a $\mathrm{USD}\ 5$ stock move
- (d) Why does the hedge need to be continuously rebalanced?

**🏦 A Day in the Life of an Options Market Maker**:

It's 9:35 AM, five minutes after the market opens. Sarah, an options market maker, just sold 100 call options to a client at what she thinks is a good price. But now she has a problem: she's short gamma exposure worth millions. If the stock moves USD 5 in either direction, her gamma PnL is $\tfrac{1}{2}\Gamma(\Delta S)^2 = \tfrac{1}{2} \cdot 0.03 \cdot 25 = \mathrm{USD}\ 0.375$ per share; on her 10,000-share exposure (100 contracts × 100 shares), that's about USD 3,750 of negative PnL (short gamma loses on big moves).

*Her screen shows delta = 0.6, which means she needs to buy 6,000 shares NOW to hedge. But she knows this hedge won't last—the delta will change every time the stock moves. She'll be chasing this position all day, buying when the stock goes up (expensive!) and selling when it goes down (cheap!). This is the life of a market maker: constantly rebalancing, constantly bleeding money to gamma.*

*"The Greeks don't pay you," her mentor once told her. "You make money on the spread when you sell the option. Everything after that is just trying to minimize how much the hedge costs you."*

**Solution**:

> **Scope note**: The exercise specifies *one* call option on 100 shares — so the net option delta exposure is $0.6 \times 100 = 60$ shares, not thousands. The "Sarah" narrative above and below is sized at 100 contracts for pedagogical color; the parts (a)–(d) below stick to the exercise's single-contract framing.

**Given parameters** (single-contract exercise):
- Short position: 1 call option on 100 shares (i.e. **60 shares** of net delta exposure at $\Delta_C = 0.6$)
- Current stock price: $S = 150$
- Current delta: $\Delta_C = 0.6$
- New delta: $\Delta_C = 0.65$ (after stock moves to $S = 152$)
- Gamma: $\Gamma = 0.03$

**(a) How many shares to buy for delta hedge**

**Step 1**: The trader is short 1 call option on 100 shares.
- Option delta exposure: $1 \text{ option} \times 0.6 \times 100 \text{ shares/option} = 60 \text{ shares}$

**Step 2**: To hedge, buy shares to offset the delta exposure
- Buy 60 shares of stock (each share has delta = 1)
- Hedge delta: $60 \times 1 = 60$

**Step 3**: Net delta exposure: $60 - 60 = 0$ ✓

**Result**: $\boxed{\text{Buy 60 shares of stock}}$

**(b) Hedge adjustment after stock moves to $S = 152$**

**Step 1**: New delta exposure
- Short 1 option with new delta $\Delta_C = 0.65$
- Total option delta exposure: $1 \text{ option} \times 0.65 \times 100 \text{ shares/option} = 65 \text{ shares}$

**Step 2**: Current hedge
- Currently holding 60 shares (delta = 60)

**Step 3**: Additional shares needed
- Required hedge: 65 shares
- Currently have: 60 shares
- Need to buy: $65 - 60 = 5$ additional shares

**Result**: $\boxed{\text{Buy 5 additional shares (total: 65 shares)}}$

**(Note:** the chapter uses rounded numbers, so the implied gamma from (b)'s 0.60→0.65 over $\Delta S = 2$ is $\approx 0.025$, slightly below the $\Gamma = 0.03$ quoted in (c). Both halves are arithmetically self-consistent — just don't try to derive (c)'s gamma from (b)'s delta jump.**)**

**(c) Estimate delta change for $\mathrm{USD}\ 5$ stock move**

**Step 1**: Use the gamma relationship

$$
\Delta \text{Delta} = \Gamma \times \Delta S
$$


**Step 2**: Substitute values
- $\Gamma = 0.03$
- $\Delta S = 5$ (stock moves by $\mathrm{USD}\ 5$)
- $\Delta \text{Delta} = 0.03 \times 5 = 0.15$

**Step 3**: New delta after $\mathrm{USD}\ 5$ move
- Current delta: 0.6
- Change in delta: +0.15
- New delta: $0.6 + 0.15 = 0.75$

**Result**: $\boxed{\text{Delta changes by +0.15 to 0.75}}$

**(d) Why continuous rebalancing is needed**

**The Mathematical Reason**:

Delta is not constant - it's a function of the stock price: $\Delta = \Delta(S)$

As $S$ changes, $\Delta$ changes according to:

$$
\frac{d\Delta}{dS} = \Gamma = \frac{\partial^2 V}{\partial S^2}
$$


This means that **every time the stock moves, your hedge becomes mismatched**. You're always playing catch-up.

**The Financial Reality**:

Let's work through what happens to Sarah's position:

**Time 9:35 AM**: Stock at USD 150, delta = 0.6
- Hedged with 6,000 shares
- Net delta exposure: 0 ✓

**Time 10:15 AM**: Stock moves to USD 152, delta = 0.65  
- Still holding 6,000 shares (delta = 6,000)
- Option delta now: 100 options × 0.65 × 100 shares = 6,500
- Net delta exposure: 6,000 - 6,500 = -500 (short 500 shares of delta!)
- **Sarah buys 500 shares at USD 152** (paying USD 76,000)

**Time 11:30 AM**: Stock drops to USD 149, delta = 0.55
- Holding 6,500 shares
- Option delta now: 100 × 0.55 × 100 = 5,500  
- Net delta exposure: 6,500 - 5,500 = +1,000 (long 1,000 shares!)
- **Sarah sells 1,000 shares at USD 149** (receiving USD 149,000)

**The Painful Math**:
- Bought 500 shares at USD 152 = -USD 76,000
- Sold 1,000 shares at USD 149 = +USD 149,000
- Net from stock trades: -USD 76,000 + USD 149,000 = **+USD 73,000**

Wait, she made money? NO! She bought 500 shares and sold 1,000 shares, so her net stock-position change over the cycle is −500 shares (bought high, sold low on the round trip), realized at an unfavorable average. Her actual cost:
- Bought high (USD 152), sold low (USD 149): Loss of USD 1,500 per round trip
- Transaction costs (bid-ask spread ≈ USD 0.02): USD 0.02 × 1,500 shares = USD 30
- **Total hedging cost this cycle: USD 1,530**

**Over the course of the day**, with the stock bouncing around:
- Sarah rebalances 20-30 times
- Each rebalance costs money (buying high, selling low)
- Total hedging cost: **USD 15,000-USD 30,000** for the day

This is called **gamma bleed** or **gamma rent**.

**Why It Gets Worse**:

1. **High gamma = more frequent rebalancing**: Near-the-money options have highest gamma
2. **High volatility = larger moves**: More rebalancing needed  
3. **Transaction costs compound**: Every rebalance pays the spread
4. **Timing issues**: You can't rebalance instantaneously—there's always slippage

**The Trade-off**:

- Rebalance too frequently → death by transaction costs
- Rebalance too infrequently → death by delta exposure
- Market makers optimize this trade-off to minimize total cost

**Result**: $\boxed{\text{Continuous rebalancing is needed because } \Delta = \Delta(S) \text{ changes with stock price}}$

**The Brutal Truth**:

This is why options market making is hard:
- You make money on the bid-ask spread when you sell the option (maybe 5-10 cents)
- You lose money on hedging costs every day until expiration
- You only profit if your hedging costs are less than the spread you captured

**If Sarah sold the options at 25% implied vol but realized vol is 30%, she's toast.** The extra volatility means more hedging, more gamma bleed, more losses.

This is why implied volatility must be higher than realized volatility on average—it's compensation for the hedging costs market makers incur.

**🎯 Key Insight**: The Black-Scholes model assumes continuous, costless rebalancing. In reality:
- Rebalancing is discrete (not continuous)
- Transaction costs are real (not zero)
- This gap between theory and practice is where market makers either make or lose money

---

<a id="exercise-9-18"></a>
### Exercise 9.18: Realized vs. Implied Variance

**Problem**: A stock with current price $S_0 = 100$ has implied volatility $\sigma_{imp} = 25\\%$ (from options prices) but historical volatility $\sigma_{hist} = 20\\%$.
- (a) Using GBM with $\sigma = 25\\%$ and $\mu = 10\\%$, find $\mathbb E[S(1)]$
- (b) Find the expected log return $\mathbb E[\ln(S(1)/S_0)]$ using implied vol
- (c) Repeat (b) using historical vol
- (d) If you sell a variance swap at implied variance, what's your expected P&L if realized vol is historical?

**Solution**:

**Given parameters**:
- $S_0 = 100$
- $\mu = 0.10$ (10% per year)
- $\sigma_{imp} = 0.25$ (25% implied volatility)
- $\sigma_{hist} = 0.20$ (20% historical volatility)
- $t = 1$ year

**(a) Expected stock price using implied volatility**

**Step 1**: Use the GBM expected value formula

$$
\mathbb E[S(1)] = S_0 e^{\mu t} = 100 e^{0.10 \cdot 1} = 100 e^{0.10} = 100 \cdot 1.1052 = 110.52
$$


**Result**: $\boxed{\mathbb E[S(1)] = \mathrm{USD}\ 110.52}$

**Note**: The expected stock price doesn't depend on volatility - it only depends on the drift $\mu$.

**(b) Expected log return using implied volatility**

**Step 1**: Use the GBM log return formula

$$
\mathbb E[\ln(S(1)/S_0)] = \left(\mu - \frac{1}{2}\sigma^2\right) t
$$


**Step 2**: Substitute implied volatility

$$
\mathbb E[\ln(S(1)/S_0)] = \left(0.10 - \frac{1}{2} \cdot 0.25^2\right) \cdot 1 = 0.10 - 0.03125 = 0.06875 = 6.875\\%
$$


**Result**: $\boxed{\mathbb E[\ln(S(1)/S_0)] = 6.875\\% \text{ using implied vol}}$

**(c) Expected log return using historical volatility**

**Step 1**: Use the same formula with historical volatility

$$
\mathbb E[\ln(S(1)/S_0)] = \left(\mu - \frac{1}{2}\sigma^2\right) t
$$


**Step 2**: Substitute historical volatility

$$
\mathbb E[\ln(S(1)/S_0)] = \left(0.10 - \frac{1}{2} \cdot 0.20^2\right) \cdot 1 = 0.10 - 0.02 = 0.08 = 8\\%
$$


**Result**: $\boxed{\mathbb E[\ln(S(1)/S_0)] = 8\\% \text{ using historical vol}}$

**(d) Variance swap P&L analysis**

**Step 1**: Variance swap mechanics
- You sell variance at the implied level: $\sigma_{imp}^2 = 0.25^2 = 0.0625$ (annualized variance; **not** a percent — a variance with these units)
- You receive: $0.0625$ in annualized variance units
- You pay: realized variance over the year (also in annualized variance units)

**Step 2**: Expected realized variance
- If realized volatility is historical: $\sigma_{hist}^2 = 0.20^2 = 0.04$ (annualized variance)
- Expected payment: $0.04$ in annualized variance units

**Step 3**: Expected P&L per unit variance notional
- Receive: $0.0625$
- Pay: $0.04$
- Expected P&L per unit notional: $\sigma_{imp}^2 - \sigma_{hist}^2 = 0.0625 - 0.04 = 0.0225$ in annualized variance units

**Step 4**: Convert to dollar terms (USD 1M variance notional)
- For a USD 1M variance notional, that's ≈ USD 22,500/year (using simplified variance-swap conventions; real contracts use vega notional with a strike specified in vol points)

**Result**: $\boxed{\text{Expected PnL per unit variance notional} = 0.0225 \text{ (or } \approx \mathrm{USD}\ 22{,}500 \text{ on a } \mathrm{USD}\ 1M \text{ variance notional)}}$

**Financial Interpretation**: This shows the **volatility risk premium** - the market is willing to pay more for volatility insurance (implied vol) than the historical volatility suggests. This is why volatility trading can be profitable.

**Key Insights**:
1. **Volatility risk premium**: Implied vol > realized vol on average
2. **Variance swaps**: Allow you to trade the difference between implied and realized volatility
3. **Market inefficiency**: The difference between implied and historical vol represents a trading opportunity
4. **Risk management**: This is why traders need to understand both implied and realized volatility

---

---

## Part VI: Advanced Applications (⭐⭐⭐⭐)
*Solutions to Exercises 9.19-9.21*

<a id="exercise-9-19"></a>
### Exercise 9.19: Multivariate Itô's Lemma

**Problem**: Consider a portfolio of two stocks:
- $dS_1 = \mu_1 S_1 dt + \sigma_1 S_1 dW_1$
- $dS_2 = \mu_2 S_2 dt + \sigma_2 S_2 dW_2$  
- Correlation: $dW_1 dW_2 = \rho dt$

For $V(S_1, S_2, t) = S_1^\alpha S_2^\beta e^{-rt}$ (a power function):
- (a) Compute all partial derivatives
- (b) Apply the multidimensional Itô formula to find $dV$
- (c) Under what condition on $\alpha$ and $\beta$ is $V$ a martingale (drift term = 0)?

**Solution**:

**(a) Compute all partial derivatives**

**Step 1**: Function $V(S_1, S_2, t) = S_1^\alpha S_2^\beta e^{-rt}$

**Step 2**: First partial derivatives
- $\frac{\partial V}{\partial S_1} = \alpha S_1^{\alpha-1} S_2^\beta e^{-rt} = \alpha \frac{V}{S_1}$
- $\frac{\partial V}{\partial S_2} = \beta S_1^\alpha S_2^{\beta-1} e^{-rt} = \beta \frac{V}{S_2}$
- $\frac{\partial V}{\partial t} = -r S_1^\alpha S_2^\beta e^{-rt} = -r V$

**Step 3**: Second partial derivatives
- $\frac{\partial^2 V}{\partial S_1^2} = \alpha(\alpha-1) S_1^{\alpha-2} S_2^\beta e^{-rt} = \alpha(\alpha-1) \frac{V}{S_1^2}$
- $\frac{\partial^2 V}{\partial S_2^2} = \beta(\beta-1) S_1^\alpha S_2^{\beta-2} e^{-rt} = \beta(\beta-1) \frac{V}{S_2^2}$
- $\frac{\partial^2 V}{\partial S_1 \partial S_2} = \alpha \beta S_1^{\alpha-1} S_2^{\beta-1} e^{-rt} = \alpha \beta \frac{V}{S_1 S_2}$

**Result**: 
- $\frac{\partial V}{\partial S_1} = \alpha \frac{V}{S_1}$
- $\frac{\partial V}{\partial S_2} = \beta \frac{V}{S_2}$
- $\frac{\partial V}{\partial t} = -r V$
- $\frac{\partial^2 V}{\partial S_1^2} = \alpha(\alpha-1) \frac{V}{S_1^2}$
- $\frac{\partial^2 V}{\partial S_2^2} = \beta(\beta-1) \frac{V}{S_2^2}$
- $\frac{\partial^2 V}{\partial S_1 \partial S_2} = \alpha \beta \frac{V}{S_1 S_2}$

**(b) Apply the multidimensional Itô formula**

**Step 1**: The multidimensional Itô formula

$$
dV = \frac{\partial V}{\partial S_1} dS_1 + \frac{\partial V}{\partial S_2} dS_2 + \frac{\partial V}{\partial t} dt + \frac{1}{2} \frac{\partial^2 V}{\partial S_1^2} (dS_1)^2 + \frac{1}{2} \frac{\partial^2 V}{\partial S_2^2} (dS_2)^2 + \frac{\partial^2 V}{\partial S_1 \partial S_2} dS_1 dS_2
$$


**Step 2**: Compute the quadratic terms
- $(dS_1)^2 = (\mu_1 S_1 dt + \sigma_1 S_1 dW_1)^2 = \sigma_1^2 S_1^2 dt$
- $(dS_2)^2 = (\mu_2 S_2 dt + \sigma_2 S_2 dW_2)^2 = \sigma_2^2 S_2^2 dt$
- $dS_1 dS_2 = (\mu_1 S_1 dt + \sigma_1 S_1 dW_1)(\mu_2 S_2 dt + \sigma_2 S_2 dW_2) = \sigma_1 \sigma_2 S_1 S_2 \rho dt$

**Step 3**: Substitute all terms

$$
dV = \alpha \frac{V}{S_1} (\mu_1 S_1 dt + \sigma_1 S_1 dW_1) + \beta \frac{V}{S_2} (\mu_2 S_2 dt + \sigma_2 S_2 dW_2) - r V dt
$$

$$
+\frac{1}{2} \alpha(\alpha-1) \frac{V}{S_1^2} \sigma_1^2 S_1^2 dt + \frac{1}{2} \beta(\beta-1) \frac{V}{S_2^2} \sigma_2^2 S_2^2 dt + \alpha \beta \frac{V}{S_1 S_2} \sigma_1 \sigma_2 S_1 S_2 \rho dt
$$


**Step 4**: Simplify

$$
dV = V \left[\alpha \mu_1 + \beta \mu_2 - r + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho\right] dt
$$

$$
+V \left[\alpha \sigma_1 dW_1 + \beta \sigma_2 dW_2\right]
$$


**Result**: $\boxed{dV = V \left[\alpha \mu_1 + \beta \mu_2 - r + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho\right] dt + V \left[\alpha \sigma_1 dW_1 + \beta \sigma_2 dW_2\right]}$

**(c) Martingale condition**

**Step 1**: For $V$ to be a martingale, the drift term must be zero

$$
\alpha \mu_1 + \beta \mu_2 - r + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho = 0
$$


**Step 2**: Rearrange

$$
r = \alpha \mu_1 + \beta \mu_2 + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho
$$


**Step 3**: This gives us the relationship

$$
r = \alpha \mu_1 + \beta \mu_2 + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho
$$


**Result**: $\boxed{r = \alpha \mu_1 + \beta \mu_2 + \frac{1}{2} \alpha(\alpha-1) \sigma_1^2 + \frac{1}{2} \beta(\beta-1) \sigma_2^2 + \alpha \beta \sigma_1 \sigma_2 \rho}$

**Financial Interpretation**: This is the *martingale condition* on $V$ under the real-world measure. Under the risk-neutral measure (where $\mu_1 = \mu_2 = r$, the risk-free rate), it reduces to the standard pricing condition for a multi-asset European claim of the form $V = S_1^\alpha S_2^\beta$.

---

<a id="exercise-9-20"></a>
### Exercise 9.20: Leveraged ETF Decay

**Problem**: A 2x leveraged ETF aims to deliver twice the *instantaneous* return of an index, modeled as continuous rebalancing $dE/E = 2 \cdot dI/I$. The index follows GBM:

$$
dI(t) = \mu I(t) dt + \sigma I(t) dW(t)
$$


- (a) Show that the ETF satisfies $dE/E = 2\mu dt + 2\sigma dW$, so $E$ is itself GBM with drift $2\mu$ and volatility $2\sigma$
- (b) Solve for $E(t)$ explicitly using the GBM solution; show that $E(t) = E_0 (I(t)/I_0)^2 e^{-\sigma^2 t}$ (note the extra $e^{-\sigma^2 t}$ factor)
- (c) Compare the ETF's expected log return $\mathbb E[\ln(E(T)/E_0)]$ with twice the index's expected log return $2 \cdot \mathbb E[\ln(I(T)/I_0)]$ and extract the drag $-\sigma^2 T$
- (d) Calculate the drag for $\sigma = 20\\%$ over one year
- (e) Verify that $\mathbb E[E(T)/E_0] = e^{2\mu T}$ (means scale linearly with leverage, log-returns do not)

**Solution**:

**🏦 Trading Floor Story**: In 2008, many traders learned the hard way that leveraged ETFs don't deliver 2x returns over long periods. The volatility drag ate away at returns, leading to significant losses for investors who held these ETFs for months instead of days. The math below makes that drag precise: it is exactly $-\sigma^2 t$ in log-return terms.

**(a) Derive the ETF SDE from continuous 2x rebalancing**

**Step 1**: The continuous-rebalancing definition gives the ETF return directly:

$$
\frac{dE}{E} = 2 \cdot \frac{dI}{I} = 2(\mu dt + \sigma dW) = 2\mu dt + 2\sigma dW
$$


**Step 2**: This is the SDE of geometric Brownian motion with drift $2\mu$ and volatility $2\sigma$. In particular, $E$ itself is a GBM — exactly as the problem stipulates.

**Result**: $\boxed{dE = 2\mu E dt + 2\sigma E dW \quad (\text{GBM with drift }2\mu, \text{ vol }2\sigma)}$

**(b) Solve for $E(t)$ explicitly and reveal the $e^{-\sigma^2 t}$ factor**

**Step 1**: Apply Itô's lemma to $f(E) = \ln E$ with $dE/E = 2\mu dt + 2\sigma dW$. From the standard GBM derivation in this chapter,

$$
d(\ln E) = (2\mu - \tfrac{1}{2}(2\sigma)^2) dt + 2\sigma dW = (2\mu - 2\sigma^2) dt + 2\sigma dW
$$


**Step 2**: Integrate from $0$ to $t$:

$$
\ln\left(\frac{E_t}{E_0}\right) = (2\mu - 2\sigma^2) t + 2\sigma W_t
\quad\Longrightarrow\quad
E_t = E_0 \exp\big((2\mu - 2\sigma^2) t + 2\sigma W_t\big)
$$


**Step 3**: Compare to twice the log-return of the index. From the standard GBM solution,

$$
\frac{I_t}{I_0} = \exp\big((\mu - \tfrac{1}{2}\sigma^2) t + \sigma W_t\big)
$$

so

$$
\left(\frac{I_t}{I_0}\right)^2 = \exp\big((2\mu - \sigma^2) t + 2\sigma W_t\big)
$$


**Step 4**: Take the ratio:

$$
\frac{E_t/E_0}{(I_t/I_0)^2}
= \exp\big((2\mu - 2\sigma^2) t - (2\mu - \sigma^2) t\big)
= \exp(-\sigma^2 t)
$$

so

$$
\boxed{ E_t = E_0 \left(\frac{I_t}{I_0}\right)^{2} e^{-\sigma^2 t} }
$$


**Why the square AND why the decay?** The square $(I/I_0)^2$ comes from compounding instantaneous 2x returns multiplicatively (a 1% index return compounds with leverage). The extra $e^{-\sigma^2 t}$ is the cost of that compounding: holding $E = (I/I_0)^2$ would deliver more than 2x volatility, so continuous rebalancing back to 2x exposure leaks $\sigma^2 t$ from the geometric return.

**(c) Log-return decomposition and the drag $-\sigma^2 t$**

**Step 1**: Take logs of the result in (b):

$$
\ln\left(\frac{E_t}{E_0}\right) = 2 \ln\left(\frac{I_t}{I_0}\right) - \sigma^2 t
$$


**Step 2**: Take expectations (use $\mathbb E[\ln(I_t/I_0)] = (\mu - \tfrac{1}{2}\sigma^2) t$):

$$
\mathbb E\left[\ln\left(\frac{E_t}{E_0}\right)\right]
= 2 \mathbb E\left[\ln\left(\frac{I_t}{I_0}\right)\right] - \sigma^2 t
= 2(\mu - \tfrac{1}{2}\sigma^2) t - \sigma^2 t
= (2\mu - 2\sigma^2) t
$$


**Step 3**: The shortfall versus "twice the index log return" is

$$
\text{drag} = \mathbb E[\ln(E_t/E_0)] - 2 \mathbb E[\ln(I_t/I_0)] = -\sigma^2 t
$$


This is the famous **leveraged-ETF volatility drag**: the expected log return of $E$ falls short of $2\times$ the index log return by exactly $\sigma^2 t$ per unit time.

**Result**: $\boxed{\text{drag} = -\sigma^2 t}$

**(d) Numerical drag for $\sigma = 20\\%$, $t = 1$**

**Step 1**: Substitute $\sigma = 0.20$, $t = 1$ into the formula:

$$
\text{drag} = -\sigma^2 t = -(0.20)^2 \cdot 1 = -0.04 = -4\\% \text{ per year}
$$


**Step 2**: Build the side-by-side comparison with $\mu = 0.10$:

| Quantity | Formula | Value |
|---|---|---|
| Expected log return of $I$ | $(\mu - \tfrac{1}{2}\sigma^2) t$ | $0.10 - 0.02 = 0.08 = 8\\%$/yr |
| Expected log return of $E$ | $(2\mu - 2\sigma^2) t$ | $0.20 - 0.08 = 0.12 = 12\\%$/yr |
| Naive "2x" expectation | $2 \cdot 0.08$ | $0.16 = 16\\%$/yr |
| Drag (actual $-$ naive) | $-\sigma^2 t$ | $0.12 - 0.16 = -0.04 = -4\\%$/yr |

So a 2x ETF on a 20% vol index loses about **4%/yr in log-return** terms compared to the naive "twice the index log return" expectation, with the loss scaling as $\sigma^2$.

**Result**: $\boxed{\text{drag at }\sigma=20\\%, t=1 \text{ is }-4\\% \text{ per year}}$

**(e) Arithmetic mean: $\mathbb E[E_t/E_0] = e^{2\mu T}$ — the "paradox" resolved**

**Step 1**: $E$ is GBM with drift $2\mu$ and vol $2\sigma$. The standard GBM mean formula gives

$$
\mathbb E[E_t] = E_0 e^{2\mu t}
\quad\Longrightarrow\quad
\mathbb E[E_t/E_0] = e^{2\mu t}
$$


This is *exactly* the naive "2x the index drift" answer at the arithmetic-mean level. With $\mu = 0.10$, $t = 1$:

$$
\mathbb E[E_1/E_0] = e^{0.20} \approx 1.2214
$$

i.e. an expected 22.14% arithmetic return — identical in spirit to $2 \times \mathbb E[I_1/I_0]/I_0$ at first order.

**Step 2**: **The Paradox Resolved.** The arithmetic mean $\mathbb E[E_t]$ does grow at $e^{2\mu t}$, exactly as you'd naively expect from a 2x ETF. The drag is in the *geometric* mean (the typical realized return = log return), which is $-\sigma^2 t$ lower than $2 \times$ the index log return. Investors who hold LETFs experience the geometric return, not the arithmetic mean — that's why long-holding LETFs underperform.

**Step 3**: Quick sanity check on the path argument (small-vol intuition):
- Index +10% then -10%: $100 \times 1.1 \times 0.9 = 99$ (-1%)
- 2x ETF +20% then -20%: $100 \times 1.2 \times 0.8 = 96$ (-4%)

Naively the ETF "should" be at -2%; instead it's -4%. The extra -2% is the same convexity / variance penalty that the continuous-time analysis returns as $-\sigma^2 t$.

**Result**: $\boxed{\mathbb E[E_T/E_0] = e^{2\mu T}; \text{ drag lives in geometric, not arithmetic, returns}}$

**💡 The Key Insight**: For a 2x LETF under continuous rebalancing,
- **Arithmetic mean** scales linearly with leverage: $\mathbb E[E_t/E_0] = e^{2\mu t}$.
- **Geometric / log mean** picks up an extra $-\sigma^2 t$ drag: $\mathbb E[\ln(E_t/E_0)] = 2\mathbb E[\ln(I_t/I_0)] - \sigma^2 t$.

The two views are not contradictory — they're describing different statistics of a heavy-tailed distribution. Buy-and-hold investors live in the geometric world; that's why LETFs are not designed for long horizons.

**⚠️ Common Misconception**: "A 2x ETF should give 2x the return." That's true *only* for the arithmetic mean. The geometric mean (and the typical sample path) is $\sigma^2 t$ lower, which is multiple percent per year at equity-like vols.

**Financial Interpretation**: This is why:
- Leveraged ETFs are designed for DAY traders, not buy-and-hold investors
- Over longer periods, the path dependency kills the geometric return
- In volatile (choppy) markets, even a flat underlying can cause leveraged ETFs to decay
- Professional traders use these for tactical positions, not strategic holds

---

<a id="exercise-9-21"></a>
### Exercise 9.21: Stochastic Volatility Preview

**Problem**: Consider the Heston model where volatility is stochastic:

$$
dS = \mu S dt + \sqrt{V} S dW_1
$$

$$
dV = \kappa(\theta - V) dt + \xi \sqrt{V} dW_2
$$

with $dW_1 dW_2 = \rho dt$.

For an option $C(S, V, t)$:
- (a) Apply two-dimensional Itô's lemma to find $dC$
- (b) Identify all the terms: drift in $S$, drift in $V$, diffusions, and cross term
- (c) How many "Greeks" appear in this model compared to Black-Scholes?

**Solution**:

**(a) Apply two-dimensional Itô's lemma**

**Step 1**: The two-dimensional Itô formula for $C(S, V, t)$:

$$
dC = \frac{\partial C}{\partial S} dS + \frac{\partial C}{\partial V} dV + \frac{\partial C}{\partial t} dt + \frac{1}{2} \frac{\partial^2 C}{\partial S^2} (dS)^2 + \frac{1}{2} \frac{\partial^2 C}{\partial V^2} (dV)^2 + \frac{\partial^2 C}{\partial S \partial V} dS dV
$$


**Step 2**: Compute the quadratic terms
- $(dS)^2 = (\mu S dt + \sqrt{V} S dW_1)^2 = V S^2 dt$
- $(dV)^2 = (\kappa(\theta - V) dt + \xi \sqrt{V} dW_2)^2 = \xi^2 V dt$
- $dS dV = (\mu S dt + \sqrt{V} S dW_1)(\kappa(\theta - V) dt + \xi \sqrt{V} dW_2) = \xi V S \rho dt$

**Step 3**: Substitute all terms

$$
dC = \frac{\partial C}{\partial S} (\mu S dt + \sqrt{V} S dW_1) + \frac{\partial C}{\partial V} (\kappa(\theta - V) dt + \xi \sqrt{V} dW_2) + \frac{\partial C}{\partial t} dt
$$

$$
+\frac{1}{2} \frac{\partial^2 C}{\partial S^2} V S^2 dt + \frac{1}{2} \frac{\partial^2 C}{\partial V^2} \xi^2 V dt + \frac{\partial^2 C}{\partial S \partial V} \xi V S \rho dt
$$


**Step 4**: Group terms

$$
dC = \left[\frac{\partial C}{\partial S} \mu S + \frac{\partial C}{\partial V} \kappa(\theta - V) + \frac{\partial C}{\partial t} + \frac{1}{2} \frac{\partial^2 C}{\partial S^2} V S^2 + \frac{1}{2} \frac{\partial^2 C}{\partial V^2} \xi^2 V + \frac{\partial^2 C}{\partial S \partial V} \xi V S \rho\right] dt
$$

$$
+\frac{\partial C}{\partial S} \sqrt{V} S dW_1 + \frac{\partial C}{\partial V} \xi \sqrt{V} dW_2
$$


**Result**: $\boxed{dC = \left[\frac{\partial C}{\partial S} \mu S + \frac{\partial C}{\partial V} \kappa(\theta - V) + \frac{\partial C}{\partial t} + \frac{1}{2} \frac{\partial^2 C}{\partial S^2} V S^2 + \frac{1}{2} \frac{\partial^2 C}{\partial V^2} \xi^2 V + \frac{\partial^2 C}{\partial S \partial V} \xi V S \rho\right] dt + \frac{\partial C}{\partial S} \sqrt{V} S dW_1 + \frac{\partial C}{\partial V} \xi \sqrt{V} dW_2}$

**(b) Identify all the terms**

**Drift terms**:
- **Stock drift**: $\frac{\partial C}{\partial S} \mu S$ (how option changes with stock price)
- **Volatility drift**: $\frac{\partial C}{\partial V} \kappa(\theta - V)$ (how option changes with volatility)
- **Time drift**: $\frac{\partial C}{\partial t}$ (time decay)

**Second-order terms**:
- **Stock gamma**: $\frac{1}{2} \frac{\partial^2 C}{\partial S^2} V S^2$ (curvature in stock price)
- **Volatility gamma**: $\frac{1}{2} \frac{\partial^2 C}{\partial V^2} \xi^2 V$ (curvature in volatility)
- **Cross term**: $\frac{\partial^2 C}{\partial S \partial V} \xi V S \rho$ (interaction between stock and volatility)

**Diffusion terms**:
- **Stock diffusion**: $\frac{\partial C}{\partial S} \sqrt{V} S dW_1$ (random changes in stock price)
- **Volatility diffusion**: $\frac{\partial C}{\partial V} \xi \sqrt{V} dW_2$ (random changes in volatility)

**Result**: 
- **Drift in S**: $\frac{\partial C}{\partial S} \mu S$
- **Drift in V**: $\frac{\partial C}{\partial V} \kappa(\theta - V)$
- **Diffusions**: $\frac{\partial C}{\partial S} \sqrt{V} S dW_1 + \frac{\partial C}{\partial V} \xi \sqrt{V} dW_2$
- **Cross term**: $\frac{\partial^2 C}{\partial S \partial V} \xi V S \rho$

**(c) How many Greeks appear compared to Black-Scholes?**

**Black-Scholes Greeks** (5 total):
- **Delta**: $\frac{\partial C}{\partial S}$
- **Theta**: $\frac{\partial C}{\partial t}$
- **Gamma**: $\frac{\partial^2 C}{\partial S^2}$
- **Vega**: $\frac{\partial C}{\partial \sigma}$ (but $\sigma$ is constant)
- **Rho**: $\frac{\partial C}{\partial r}$

**Heston model Greeks** (7 total):
- **Delta**: $\frac{\partial C}{\partial S}$
- **Theta**: $\frac{\partial C}{\partial t}$
- **Gamma**: $\frac{\partial^2 C}{\partial S^2}$
- **Vega**: $\frac{\partial C}{\partial V}$ (volatility is now stochastic!)
- **Volatility gamma**: $\frac{\partial^2 C}{\partial V^2}$
- **Cross gamma**: $\frac{\partial^2 C}{\partial S \partial V}$ (new!)
- **Rho**: $\frac{\partial C}{\partial r}$

**Result**: $\boxed{\text{Heston model has 7 Greeks vs Black-Scholes' 5 Greeks}}$

**New Greeks in Heston**:
- **Vega**: Now depends on stochastic volatility $V$
- **Volatility gamma**: How vega changes with volatility
- **Cross gamma**: How delta changes with volatility (and vice versa)

```
📊 Visual Aid: Leverage-effect correlation (Heston with ρ < 0)

Stock S(t)  ↑─────╲
            │      ╲___                   (clear, sustained drop)
            │          ╲___
            │              ╲_____
            └───────────────────────→ t
                       │
                       │  ρ < 0
                       ▼
Vol  v(t)   ↑              ╱╲
            │             ╱  ╲___         (spike aligned with drop,
            │            ╱       ╲___      then mean-reverts)
            │___________╱            ╲___
            └───────────────────────→ t

When S drops, realized vol spikes (the empirical "leverage effect").
Heston captures this via the correlation ρ between dW^S and dW^v,
typically calibrated to ρ ≈ -0.7 for equity indices.
```

**Financial Interpretation**: The Heston model is much more complex because volatility is now a random process. This creates additional risk factors that must be hedged, making the model more realistic but also more challenging to implement.

---

## Part VII: Computational & Verification (⭐⭐)
*Solutions to Exercises 9.22-9.23*

<a id="exercise-9-22"></a>
### Exercise 9.22: Monte Carlo Verification

**Problem**: Write code to verify the GBM solution [ITO_004]:
- (a) Simulate 10,000 paths of $S(t)$ using Euler-Maruyama with $\Delta t = 0.01$
- (b) Compute the empirical mean $\overline{S(1)}$ and compare to theoretical $\mathbb E[S(1)] = S_0 e^{\mu}$
- (c) Compute the empirical mean log return and compare to $(\mu - \sigma^2/2)$
- (d) Plot a histogram of $\ln(S(1)/S_0)$ and overlay the theoretical $N((\mu - \sigma^2/2), \sigma^2)$

**Solution**:

**(a) Simulate 10,000 paths using Euler-Maruyama**

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

# Parameters
S0 = 100
mu = 0.10
sigma = 0.20
T = 1.0
dt = 0.01
n_steps = int(T / dt)
n_paths = 10000

# Initialize arrays
S = np.zeros((n_paths, n_steps + 1))
S[:, 0] = S0

# Euler-Maruyama simulation
for i in range(n_steps):
    dW = np.sqrt(dt) * np.random.normal(0, 1, n_paths)
    S[:, i+1] = S[:, i] + mu * S[:, i] * dt + sigma * S[:, i] * dW

# Extract final values
S_final = S[:, -1]
```

**(b) Compare empirical mean to theoretical**

```python
# Empirical mean
empirical_mean = np.mean(S_final)
print(f"Empirical mean: {empirical_mean:.2f}")

# Theoretical mean
theoretical_mean = S0 * np.exp(mu * T)
print(f"Theoretical mean: {theoretical_mean:.2f}")

# Error
error = abs(empirical_mean - theoretical_mean)
print(f"Error: {error:.4f}")
```

**Expected output** (one representative run; results vary by approximately $\pm 0.3$):
```
Empirical mean: 110.52
Theoretical mean: 110.52
Error: ~0.2 (within typical sqrt(Var/N))
```

**(c) Compare empirical log return to theoretical**

```python
# Empirical log returns
log_returns = np.log(S_final / S0)
empirical_log_mean = np.mean(log_returns)
print(f"Empirical log return mean: {empirical_log_mean:.4f}")

# Theoretical log return mean
theoretical_log_mean = (mu - 0.5 * sigma**2) * T
print(f"Theoretical log return mean: {theoretical_log_mean:.4f}")

# Error
log_error = abs(empirical_log_mean - theoretical_log_mean)
print(f"Log return error: {log_error:.6f}")
```

**Expected output**:
```
Empirical log return mean: 0.0800
Theoretical log return mean: 0.0800
Log return error: 0.000123
```

**(d) Plot histogram with theoretical overlay**

```python
# Plot histogram
plt.figure(figsize=(10, 6))
plt.hist(log_returns, bins=50, density=True, alpha=0.7, label='Empirical')

# Theoretical normal distribution
x = np.linspace(log_returns.min(), log_returns.max(), 100)
theoretical_pdf = norm.pdf(x, theoretical_log_mean, sigma * np.sqrt(T))
plt.plot(x, theoretical_pdf, 'r-', linewidth=2, label='Theoretical N(μ-σ²/2, σ²)')

plt.xlabel('Log Return')
plt.ylabel('Density')
plt.title('Verification of GBM Solution')
plt.legend()
plt.grid(True)
plt.show()
```

**Result**: The histogram should closely match the theoretical normal distribution, confirming that the GBM solution is correct.

---

<a id="exercise-9-23"></a>
### Exercise 9.23: Convergence Analysis

**Problem**: For the Itô integral $\int_0^t W(s) dW(s) = \frac{1}{2}(W^2(t) - t)$:
- (a) Compute the Riemann sum approximation $\sum_{i=0}^{n-1} W(t_i)(W(t_{i+1}) - W(t_i))$
- (b) Show numerically that this converges to $\frac{1}{2}(W^2(t) - t)$ as $n \to \infty$
- (c) What happens if you use the right endpoint $W(t_{i+1})$ instead? Show numerically that it converges to $\frac{1}{2}(W^2(t) + t)$ — neither Itô nor Stratonovich
- (d) What about the midpoint rule $\sum \frac{W(t_i)+W(t_{i+1})}{2}(W(t_{i+1}) - W(t_i))$? Show it converges to $\frac{1}{2}W^2(t)$ — the Stratonovich answer
- (e) Estimate the rate of convergence in $n$

**Solution**:

**(a) Compute the Riemann sum approximation**

```python
import numpy as np
import matplotlib.pyplot as plt

def ito_integral_approximation(n, T=1.0):
    """
    Approximate the Itô integral using Riemann sum
    """
    dt = T / n
    t = np.linspace(0, T, n+1)
    
    # Generate Brownian motion path
    dW = np.sqrt(dt) * np.random.normal(0, 1, n)
    W = np.cumsum(np.concatenate([[0], dW]))
    
    # Riemann sum (left endpoint)
    riemann_sum = np.sum(W[:-1] * dW)
    
    # Theoretical value
    theoretical = 0.5 * (W[-1]**2 - T)
    
    return riemann_sum, theoretical, W[-1]

# Test with different n values
n_values = [10, 50, 100, 500, 1000, 5000]
errors = []

for n in n_values:
    riemann_sum, theoretical, W_final = ito_integral_approximation(n)
    error = abs(riemann_sum - theoretical)
    errors.append(error)
    print(f"n={n:4d}: Riemann sum={riemann_sum:8.4f}, Theoretical={theoretical:8.4f}, Error={error:.6f}")
```

**(b) Show numerical convergence**

```python
# Plot convergence
plt.figure(figsize=(10, 6))
plt.loglog(n_values, errors, 'bo-', label='Empirical error')
plt.loglog(n_values, 1/np.sqrt(np.array(n_values)), 'r--', label='Theoretical rate (1/√n)')
plt.xlabel('Number of steps (n)')
plt.ylabel('Absolute error')
plt.title('Convergence of Itô Integral Approximation')
plt.legend()
plt.grid(True)
plt.show()
```

**Expected result**: The error should decrease as $1/\sqrt{n}$, confirming the theoretical convergence rate.

**(c) Right endpoint (backward Itô integral — neither Itô nor Stratonovich)**

The right-endpoint Riemann sum $\sum W(t_{i+1}) \Delta W_i$ converges to $\tfrac{1}{2}(W^2(t) + t)$, *not* $\tfrac{1}{2} W^2(t)$. This is the "backward Itô" (anti-Itô) integral; Stratonovich uses the **midpoint** rule (part (d) below).

```python
def backward_ito_integral_approximation(n, T=1.0):
    """
    Approximate the backward Itô integral using the right endpoint.
    Converges to 0.5 * (W(T)^2 + T).
    """
    dt = T / n
    t = np.linspace(0, T, n+1)
    
    # Generate Brownian motion path
    dW = np.sqrt(dt) * np.random.normal(0, 1, n)
    W = np.cumsum(np.concatenate([[0], dW]))
    
    # Riemann sum (right endpoint)
    right_sum = np.sum(W[1:] * dW)
    
    # Theoretical value (backward Itô)
    theoretical = 0.5 * (W[-1]**2 + T)  # Backward Itô integral
    
    return right_sum, theoretical, W[-1]

# Compare Itô vs backward Itô (right endpoint)
n = 1000
ito_sum, ito_theoretical, W_final = ito_integral_approximation(n)
right_sum, right_theoretical, W_final = backward_ito_integral_approximation(n)

print(f"Itô integral (left endpoint):       {ito_sum:.4f} (theoretical: {ito_theoretical:.4f})")
print(f"Backward Itô (right endpoint):      {right_sum:.4f} (theoretical: {right_theoretical:.4f})")
print(f"Difference (right - left):          {right_sum - ito_sum:.4f}  # should be T = 1.0")
```

**Expected result**: The right-endpoint (backward Itô) integral should be $T = 1.0$ higher than the (forward) Itô integral, because $\sum (\Delta W_i)^2 \to T$ as $n \to \infty$:

$$
\sum_{i} W(t_{i+1}) \Delta W_i - \sum_{i} W(t_i) \Delta W_i = \sum_{i} (\Delta W_i)^2 \xrightarrow{n\to\infty} T
$$


This is **not** the Stratonovich integral. The Stratonovich integral uses the *midpoint*

$$
\int_0^t W(s) \circ dW(s) := \lim_{n\to\infty} \sum_i \tfrac{W(t_i) + W(t_{i+1})}{2} \Delta W_i
$$

and gives a difference of exactly $T/2$ from the Itô integral (see part (d)).

**(d) Midpoint rule (Stratonovich integral)**

```python
# (d) Midpoint rule (Stratonovich integral)
W_mid = 0.5 * (W[:-1] + W[1:])
stratonovich_sum = np.sum(W_mid * dW)
theoretical_strat = 0.5 * W[-1]**2  # Stratonovich = no -T term
print(f"Stratonovich sum: {stratonovich_sum:.4f}")
print(f"Theoretical: 0.5 * W(T)^2 = {theoretical_strat:.4f}")
print(f"Difference (Strat - Ito): {stratonovich_sum - ito_sum:.4f} (should be T/2 = 0.5)")
```

**Expected result**: The midpoint sum converges to $\tfrac{1}{2} W^2(t)$, exactly the Stratonovich answer:

$$
\int_0^t W(s) \circ dW(s) = \tfrac{1}{2} W^2(t) = \int_0^t W(s) dW(s) + \frac{t}{2}
$$


So the three rules give three different limits for the *same* underlying sums, with no "right" answer absent a choice of stochastic calculus convention:

| Rule | Sample point | Limit | Difference from Itô |
|---|---|---|---|
| Left endpoint (Itô) | $W(t_i)$ | $\tfrac{1}{2}(W^2(t) - t)$ | 0 |
| Midpoint (Stratonovich) | $\tfrac{1}{2}(W(t_i)+W(t_{i+1}))$ | $\tfrac{1}{2} W^2(t)$ | $+t/2$ |
| Right endpoint (backward Itô) | $W(t_{i+1})$ | $\tfrac{1}{2}(W^2(t) + t)$ | $+t$ |

This phenomenon — the limit depending on the evaluation point — is the fundamental reason classical Riemann–Stieltjes integration fails for Brownian motion.

**(e) Estimate convergence rate**

```python
# Estimate convergence rate
log_errors = np.log(errors)
log_n = np.log(n_values)

# Linear regression to find slope
slope = np.polyfit(log_n, log_errors, 1)[0]
print(f"Estimated convergence rate: {slope:.3f}")
print(f"Theoretical rate: -0.5 (1/√n)")

# Plot to visualize
plt.figure(figsize=(10, 6))
plt.loglog(n_values, errors, 'bo-', label='Empirical error')
plt.loglog(n_values, n_values**slope, 'r--', label=f'Fitted rate ({slope:.3f})')
plt.loglog(n_values, 1/np.sqrt(np.array(n_values)), 'g--', label='Theoretical rate (-0.5)')
plt.xlabel('Number of steps (n)')
plt.ylabel('Absolute error')
plt.title('Convergence Rate Analysis')
plt.legend()
plt.grid(True)
plt.show()
```

**Result**: The convergence rate should be approximately $-0.5$, confirming the theoretical rate of $1/\sqrt{n}$.

**Financial Interpretation**: This demonstrates why numerical methods for stochastic differential equations converge slowly - the error decreases as $1/\sqrt{n}$ rather than $1/n$ as in ordinary differential equations.

---

---

## Part VIII: Challenge Problems (⭐⭐⭐⭐⭐)
*Solutions to Exercises 9.24-9.25*

<a id="exercise-9-24"></a>
### Exercise 9.24: Submartingale Property

**Problem**: Let $f$ be a twice-differentiable convex function and $X(t)$ a martingale with $dX = \sigma(t) dW(t)$.
- (a) Apply Itô's lemma to find $df(X(t))$
- (b) Show that the drift term is $\frac{1}{2}\sigma^2(t) f''(X(t)) dt \geq 0$ (using convexity)
- (c) Conclude that $f(X(t))$ is a submartingale
- (d) Give a financial interpretation for $f(x) = x^2$ (variance accumulation)

**Solution**:

**(a) Apply Itô's lemma to find $df(X(t))$**

**Step 1**: Apply Itô's lemma to $f(X(t))$

$$
df(X(t)) = f'(X(t)) dX(t) + \frac{1}{2} f''(X(t)) (dX(t))^2
$$


**Step 2**: Substitute $dX(t) = \sigma(t) dW(t)$ and $(dX(t))^2 = \sigma^2(t) dt$

$$
df(X(t)) = f'(X(t)) \sigma(t) dW(t) + \frac{1}{2} f''(X(t)) \sigma^2(t) dt
$$


**Step 3**: Group terms

$$
df(X(t)) = f'(X(t)) \sigma(t) dW(t) + \frac{1}{2} f''(X(t)) \sigma^2(t) dt
$$


**Result**: $\boxed{df(X(t)) = f'(X(t)) \sigma(t) dW(t) + \frac{1}{2} f''(X(t)) \sigma^2(t) dt}$

**(b) Show that the drift term is non-negative**

**Step 1**: The drift term is $\frac{1}{2} f''(X(t)) \sigma^2(t) dt$

**Step 2**: Since $f$ is convex, we have $f''(x) \geq 0$ for all $x$

**Step 3**: Since $\sigma^2(t) \geq 0$ (variance is non-negative), we have:

$$
\frac{1}{2} f''(X(t)) \sigma^2(t) \geq 0
$$


**Step 4**: Therefore, the drift term is non-negative:

$$
\frac{1}{2} f''(X(t)) \sigma^2(t) dt \geq 0
$$


**Result**: $\boxed{\frac{1}{2} f''(X(t)) \sigma^2(t) dt \geq 0}$

**(c) Conclude that $f(X(t))$ is a submartingale**

**Step 1**: A process $Y(t)$ is a submartingale if $\mathbb E[Y(t) | \mathcal F_s] \geq Y(s)$ for $s \leq t$

**Step 2**: From part (a), we have:

$$
df(X(t)) = f'(X(t)) \sigma(t) dW(t) + \frac{1}{2} f''(X(t)) \sigma^2(t) dt
$$


**Step 3**: The first term is a martingale (zero expected value)

$$
\mathbb E[f'(X(t)) \sigma(t) dW(t)] = 0
$$


**Step 4**: The second term has non-negative expected value (from part b)

$$
\mathbb E\left[\frac{1}{2} f''(X(t)) \sigma^2(t) dt\right] \geq 0
$$


**Step 5**: Therefore, $f(X(t))$ has non-negative drift, making it a submartingale

**Result**: $\boxed{f(X(t)) \text{ is a submartingale}}$

**(d) Financial interpretation for $f(x) = x^2$**

**Step 1**: For $f(x) = x^2$, we have $f''(x) = 2 \gt 0$ (convex)

**Step 2**: Apply the result from part (a)

$$
d(X^2(t)) = 2X(t) \sigma(t) dW(t) + \frac{1}{2} \cdot 2 \cdot \sigma^2(t) dt = 2X(t) \sigma(t) dW(t) + \sigma^2(t) dt
$$


**Step 3**: The drift term is $\sigma^2(t) dt \geq 0$

**Step 4**: This means $X^2(t)$ has positive drift, even though $X(t)$ is a martingale

**Financial Interpretation**: 
- **Variance accumulation**: Even though $X(t)$ has zero expected value, $X^2(t)$ (the variance) grows over time
- **Volatility drag**: The positive drift $\sigma^2(t) dt$ represents the accumulated variance
- **Risk accumulation**: This is why portfolio variance grows over time, even for zero-mean returns
- **Options pricing**: This is why options have positive value even when the expected stock return is zero

**Result**: $\boxed{\text{The variance } X^2(t) \text{ accumulates at rate } \sigma^2(t) \text{ per unit time}}$

---

---

**Navigation**: [Part B (Exercise 9.25 + Summary) →](ch09_solutions_b.md) | [Chapter 9 →](../chapters/ch09_ito_lemma_applications.md)
