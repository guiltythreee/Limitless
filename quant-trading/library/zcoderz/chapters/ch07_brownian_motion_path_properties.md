# Chapter 7: Brownian Motion & Path Properties

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 6](ch06_martingales_fair_games.md) | [Ch 8 →](ch08_stochastic_integration.md) | [💡 Solutions](../solutions/ch07_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐☆ (path properties are counterintuitive and surprising)
- Mathematical: ⭐⭐⭐☆☆ (probabilistic arguments, almost sure convergence)
- Implementation: ⭐⭐⭐☆☆ (simulating Brownian motion with correct properties)
- Production: ⭐⭐☆☆☆ (foundational for all continuous-time models)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Foundation for all continuous-time stochastic models
- **Quant Trader**: Important - Understanding random price path behavior
- **Quant Developer**: Essential - Simulating Brownian paths for Monte Carlo pricing
- **Model Risk**: Important - Validating Brownian motion assumptions in models

**Prerequisites**: 
- Ch 6: Martingales (understanding random processes)
- Ch 1: Calculus Review (bounded variation, quadratic variation preview)

**After this chapter, you can claim on your CV**:
- "Simulated Brownian motion paths with correct quadratic variation and path properties"
- "Implemented path property tests for stochastic process validation in Monte Carlo frameworks"

---

## Table of Contents
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Section 7.1: Definition and Construction](#section-7-1-definition-and-construction-8-pages)
- [Section 7.2: Path Properties](#section-7-2-path-properties-10-pages)
- [Section 7.3: Quadratic Variation of Brownian Motion](#section-7-3-quadratic-variation-of-brownian-motion-15-pages)
- [Section 7.4: Martingale Properties](#section-7-4-martingale-properties-8-pages)
- [Section 7.5: First Passage Times and Reflection Principle](#section-7-5-first-passage-times-and-reflection-principle-8-pag)
- [Section 7.6: Simulating Brownian Motion in Practice](#section-7-6-simulating-brownian-motion-in-practice)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-7-brownian-motion-path-properties)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

- **Definition**: Brownian motion has independent Gaussian increments with $W(t)-W(s)\sim N(0,t-s)$ and continuous paths.
- **Scaling**: $W_t \stackrel{d}{=} \sqrt{t}\\,W_1$ (this drives the ubiquitous $\sqrt{t}$ volatility scaling).
- **Paths are wild**: almost surely continuous but nowhere differentiable; total variation is infinite.
- **Quadratic variation**: $[W]_t = t$ is the “reason” Itô calculus differs from classical calculus.
- **Reflection principle**: converts questions about the running maximum / hitting times into Normal probabilities (core tool for barrier options).
- **Simulation**: use $W_{t_{k+1}}-W_{t_k}=\sqrt{\Delta t}\\,Z_k$ with i.i.d. $Z_k\sim N(0,1)$; verify variance $\approx t$ and independence of increments.

---

## Chapter Overview

Brownian motion is the continuous-time idealization of cumulative random shocks. This chapter builds it from the definition and then focuses on the properties that matter most for finance:

1. **Definition + Gaussian structure** (how the entire process is pinned down by independent Normal increments).
2. **Path regularity** (continuous, but extremely rough).
3. **Quadratic variation** (the key object behind Itô’s lemma and stochastic integration).
4. **Martingale structure** (Brownian motion and related functionals are martingales).
5. **Reflection principle + first passage times** (power tools for extrema/hitting events and barrier-style payoffs).
6. **Simulation** (how to generate paths without breaking the defining properties).

---

## Section 7.1: Definition and Construction (8 pages)

### The Problem (Motivation)

Imagine you're watching a particle suspended in a fluid under a microscope. The particle moves in a completely random, jittery fashion - never in a straight line, never predictable. This is exactly what Robert Brown observed in 1828 when examining pollen grains in water, and what we now call **Brownian motion**.

Here's why this matters profoundly: In 1900, Louis Bachelier—a French mathematician studying options at the Paris stock exchange—used Brownian motion to model stock price fluctuations. He was decades ahead of his time. In 1905, Einstein independently derived the same model to explain the physical phenomenon Brown had observed, arguing that the jittery movement comes from bombardment by fluid molecules. Finally, in 1923, Norbert Wiener provided the rigorous mathematical foundation, which is why Brownian motion is also called the **Wiener process**.

**Why should you care?** If you're in finance, Brownian motion is the fundamental building block of modern quantitative finance. Every option pricing model, every risk management framework, every hedging strategy—they all trace back to this mathematical idealization of random movement. If you're looking at a stock price chart, you're essentially watching a form of Brownian motion (with drift and possibly jumps).

**The central challenge**: Stock prices, interest rates, and asset returns don't move smoothly. They fluctuate randomly, unpredictably, with no pattern. How do we build mathematics rigorous enough to price derivatives and manage risk in this chaotic environment? Brownian motion is our answer—and as we'll see, it's surprisingly elegant.

### The Intuition (Before Math)

Think of Brownian motion as the mathematical idealization of a completely random walk in continuous time. At each moment, the process takes a tiny random step - sometimes up, sometimes down, with no pattern or memory of where it's been.

**What makes it special?** Unlike smooth functions you studied in calculus, Brownian motion paths are so wildly irregular that they're nowhere differentiable. Let that sink in: at *no point* can you draw a tangent line. This isn't just rough—it's infinitely rough. This is exactly why we can't use ordinary calculus and need to develop stochastic calculus.

> **💡 Key Intuition**  
> Brownian motion W(t) models pure, accumulated randomness. Think of it as nature's "white noise" in continuous time. Every little push, every random fluctuation, every unpredictable shock—they all add up. The result? A path that's continuous (no jumps) but incredibly jagged.

**The memory-less property**: Here's something profound: Brownian motion has no memory. Where it goes next depends *only* on where it is now, not on the path it took to get there. In finance, this is the "efficient market" assumption—past price movements don't predict future ones (conditional on the present price).

**Why "the cumulative effect of pure noise"?** If $W(t)$ denotes the position of a particle at time $t$, then the displacement $W(t) - W(0)$ represents the cumulative effect of countless random molecular collisions. In finance, if $W(t)$ represents cumulative market shocks, then the geometric-Brownian-motion stock price

$$S(t) = S(0)\exp\bigl((\mu - \tfrac{1}{2}\sigma^2)t + \sigma W(t)\bigr)$$

captures both systematic growth — through the log-drift $(\mu - \tfrac{1}{2}\sigma^2)t$, chosen so that $E[S(t)] = S(0)e^{\mu t}$ — and random fluctuations $\sigma W(t)$.

### The Mathematics (Formal Treatment)

**Definition (Brownian Motion)**: A **Brownian motion** (or Wiener process) is a stochastic process {W(t), t ≥ 0} with the following properties:

1. **W(0) = 0** (starts at zero)
2. **Independent increments**: For s < t, W(t) - W(s) is independent of the past, that is, of W(u) for all u ≤ s, or of ℱₛ, the σ-field generated by W(u), u ≤ s
3. **Normal increments**: W(t) - W(s) has Normal distribution with mean 0 and variance t-s. This implies (taking s=0) that W(t) - W(0) has N(0, t) distribution
4. **Continuous paths**: W(t), t ≥ 0 are continuous functions of t

**Key Properties**:
- **Gaussian process**: All finite-dimensional distributions are multivariate normal
- **Covariance function**: Cov(W(s), W(t)) = min(s, t)
- **Space homogeneity**: W^x(t) = x + W^0(t) (Brownian motion started at x)
- **Integrability**: E[W(t)] = 0 and E[W²(t)] = t

> **💡 Key Intuition**  
> Let's unpack each defining property:
> 
> 1. **W(0) = 0**: We start somewhere specific. This is just for convenience—we can shift it anywhere.
> 2. **Independent increments**: What happens in [0,1] doesn't affect what happens in [1,2]. The future is independent of the past, given the present. This is the Markov property.
> 3. **Normal increments**: Each step W(t) - W(s) is Gaussian with variance proportional to time elapsed. Why normal? Central Limit Theorem—countless tiny random shocks add up to normality.
> 4. **Continuous paths**: No jumps. The particle doesn't teleport, it moves continuously (though jerkily).

**Why these four properties are perfect**: They completely characterize Brownian motion—no more, no less. The independence and normality make it analytically tractable (we can compute expectations, distributions, everything!). The continuity lets us work with it as a function of time. And together, they create a process that's both simple enough to analyze and rich enough to model real phenomena.

**The Gaussian magic**: The Gaussian property means all finite-dimensional distributions are multivariate normal. Why? Because (W(t₁), W(t₂), ..., W(tₙ)) is just a linear transformation of independent normal increments. This makes Brownian motion incredibly tractable—we can compute any joint distribution we need.

### Transition Probability Functions

If the process is started at x, W(0) = x, then W(t) has the N(x, t) distribution. More generally, the conditional distribution of W(t+s) given that W(s) = x is N(x, t). The transition function P(y, t, x, s) is the cumulative distribution function of this distribution:

P(y, t, x, s) = P(W(t+s) ≤ y | W(s) = x) = P_x(W(t) ≤ y)

The density function of this distribution is the transition probability density function of Brownian motion:

$$p_t(x, y) = \frac{1}{\sqrt{2\pi t}} e^{-\frac{(y-x)^2}{2t}}$$

The finite-dimensional distributions can be computed with the help of the transition probability density function, by using independence of increments:

$$P_x(W(t_1) ≤ x_1, W(t_2) ≤ x_2, \ldots, W(t_n) ≤ x_n) = \int_{-\infty}^{x_1} p_{t_1}(x, y_1) dy_1 \int_{-\infty}^{x_2} p_{t_2-t_1}(y_1, y_2) dy_2 \ldots \int_{-\infty}^{x_n} p_{t_n-t_{n-1}}(y_{n-1}, y_n) dy_n$$

### Space Homogeneity

It is easy to see that the one-dimensional distributions of Brownian motion satisfy P₀(W(t) ∈ A) = P_x(W(t) ∈ x+A), where A is an interval on the line.

If W^x(t) denotes Brownian motion started at x, then it follows that all finite-dimensional distributions of W^x(t) and x + W^0(t) are the same. Thus W^x(t) - x is Brownian motion started at 0, and W^0(t) + x is Brownian motion started at x, in other words:

$$W^x(t) = x + W^0(t)$$

The property above is called the **space homogeneous property** of Brownian motion.

### Brownian Motion as a Gaussian Process

Recall that a process is called Gaussian if all its finite-dimensional distributions are multivariate Normal.

**Theorem 7.1**: A Brownian motion is a Gaussian process with zero mean function, and covariance function min(t, s). Conversely, a Gaussian process with zero mean function, and covariance function min(t, s) is a Brownian motion.

**Proof**: Since the mean of the Brownian motion is zero,

$$\gamma(s, t) = \text{Cov}(W(t), W(s)) = E[W(t)W(s)]$$

If t < s then W(s) = W(t) + W(s) - W(t), and

$$E[W(t)W(s)] = E[W^2(t)] + E[W(t)(W(s) - W(t))] = E[W^2(t)] = t$$

where we used independence of increments property. Similarly if t > s, E[W(t)W(s)] = s. Therefore

$$E[W(t)W(s)] = \min(t, s)$$

**Converse**: Let X(t) be a Gaussian process with zero mean and covariance function min(t, s). For any t and s ≥ 0, the joint distribution of X(t) and X(t+s) is bivariate normal with zero mean. The variables X(t) and X(t+s) - X(t) are uncorrelated since:

$$\text{Cov}(X(t), X(t+s) - X(t)) = \text{Cov}(X(t), X(t+s)) - \text{Cov}(X(t), X(t)) = t - t = 0$$

For multivariate normal distributions, uncorrelated implies independent. Thus the increment X(t+s) - X(t) is independent of X(t) and has N(0, s) distribution, satisfying the Brownian motion properties.

### Example (Concrete Application)

**Worked Example**: Computing probabilities for Brownian motion

Suppose W(t) is a Brownian motion. What is P(W(1) > 0.5)?

Since W(1) ~ N(0, 1), we have:
P(W(1) > 0.5) = 1 - Φ(0.5) ≈ 1 - 0.6915 = 0.3085

**Worked Example**: Computing joint probabilities

Let W(0) = 0. We calculate P(W(t) ≤ 0 for t = 2) and P(W(t) ≤ 0 for t = 0, 1, 2).

Since W(2) has Normal distribution with mean zero and variance 2, P(W(t) ≤ 0 for t = 2) = 1/2.

Since W(0) = 0, P(W(t) ≤ 0 for t = 0, 1, 2) = P(W(1) ≤ 0, W(2) ≤ 0). Note that W(2) and W(1) are not independent, therefore this probability cannot be calculated as a product P(W(1) ≤ 0)P(W(2) ≤ 0) = 1/4. 

Using the decomposition $W(2) = W(1) + (W(2) - W(1))$ — and writing $\widetilde{W} := W(2) - W(1) \sim N(0, 1)$, which is independent of $W(1)$ by the independent-increments property — we have:

$$P(W(1) \le 0,\ W(2) \le 0) = P(W(1) \le 0,\ W(1) + \widetilde{W} \le 0) = P(W(1) \le 0,\ \widetilde{W} \le -W(1)).$$

Conditioning on $W(1) = x$ and using independence of $\widetilde{W}$ and $W(1)$, with $\varphi$ and $\Phi$ denoting the $N(0,1)$ density and cdf:

$$P(W(1) \le 0,\ \widetilde{W} \le -W(1)) = \int_{-\infty}^{0} P(\widetilde{W} \le -x)\\,\varphi(x)\\,dx = \int_{-\infty}^{0} \Phi(-x)\\,d\Phi(x).$$

Substitute $u = -x$. Then $du = -dx$, and since the standard-normal density is even (so the integrand is unchanged), the limits flip:

$$\int_{-\infty}^{0} \Phi(-x)\\,\varphi(x)\\,dx = \int_{0}^{\infty} \Phi(u)\\,\varphi(u)\\,du = \int_{0}^{\infty} \Phi(u)\\,d\Phi(u).$$

Now substitute $y = \Phi(u)$, $dy = \varphi(u)\\,du$, with $\Phi(0) = 1/2$ and $\Phi(\infty) = 1$:

$$\int_{0}^{\infty} \Phi(u)\\,d\Phi(u) = \int_{1/2}^{1} y\\,dy = \tfrac{1}{2}\bigl(1^2 - (1/2)^2\bigr) = \tfrac{3}{8}.$$

**Worked Example**: Finding distributions of Brownian motion sums

Let W(t) be Brownian motion with W(0) = 0. Find the distribution of W(1) + W(2) + W(3) + W(4).

**Solution**: Since Brownian motion is a Gaussian process, the vector **X** = (W(1), W(2), W(3), W(4)) has a multivariate normal distribution with mean vector zero and covariance matrix:

$$\Sigma = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 2 & 2 \\ 1 & 2 & 3 & 3 \\ 1 & 2 & 3 & 4 \end{pmatrix}$$

where each entry $\Sigma_{ij} = \mathrm{Cov}(W(i), W(j)) = \min(i, j)$.

Now, let $\mathbf{a} = (1, 1, 1, 1)$. Then:

$$\mathbf{a}\mathbf{X}^\top = W(1) + W(2) + W(3) + W(4)$$

This has a normal distribution with mean zero and variance $\mathbf{a}\Sigma\mathbf{a}^\top$, which equals the sum of all entries of $\Sigma$:

$$\text{Var}(W(1) + W(2) + W(3) + W(4)) = \sum_{i,j} \text{Cov}(W(i), W(j)) = 30$$

Therefore W(1) + W(2) + W(3) + W(4) ~ N(0, 30).

### Financial Application

**Real-world usage**: The foundation of modern option pricing

Let's make this concrete. Suppose you're modeling Apple (AAPL) stock:
- Current price: S(0) = USD 150
- Expected annual return: μ = 12% (0.12)
- Annual volatility: σ = 25% (0.25)

The geometric Brownian motion model (solution to $dS = \mu S dt + \sigma S dW$) is:

$$S(t) = S(0)\exp\bigl((\mu - \tfrac{1}{2}\sigma^2) t + \sigma W(t)\bigr) = 150 \exp\bigl((0.12 - 0.5 \cdot 0.25^2) t + 0.25\\,W(t)\bigr)$$

**What does each component mean?**
- **Drift in the exponent (μ - ½σ²) t ≈ 0.08875 t**: The log-drift term. Note E[S(t)] = S(0)e^{μ t}, so the expected return over 1 year is 12% even though the exponent uses μ - ½σ².
- **σW(t) = 0.25W(t)**: Random fluctuations. Since W(1) ~ N(0,1), this adds randomness with standard deviation 25%.
- **Together**: Average expected return 12% with volatility 25%.

**Why traders care**: 
- **Options pricing**: The σW(t) term is what makes options valuable. Without randomness, no options!
- **Risk management**: Understanding W(t) properties lets us compute Value-at-Risk (VaR) and other risk metrics.
- **Hedging**: The independent increments property means we can hedge continuously (Delta hedging in Black-Scholes).

> **🎯 Practical Application**  
> On any given trading day, if AAPL moves from $150 to $152, is that drift or noise? 
> - Daily drift: μΔt = 0.12 × (1/252) ≈ 0.0005 (0.05%)
> - Daily noise std dev: σ√Δt = 0.25 × √(1/252) ≈ 0.0157 (1.57%)
> 
> The noise dominates! Most daily movements are random fluctuations, not systematic drift. This is why short-term trading is so hard—you're fighting noise.

**Practical considerations**: 
- **Jumps**: Real stocks have overnight gaps, earnings surprises, news shocks. Pure Brownian motion misses these (we'll add jumps in **Chapter 19**).
- **Stochastic volatility**: σ isn't constant—it changes with market conditions (VIX goes up in crashes). We'll fix this in **Chapter 21**.
- **Fat tails**: Real returns have heavier tails than normal distributions. The Gaussian assumption understates extreme events.
- **Microstructure**: At very high frequencies (milliseconds), the continuous-time assumption breaks down.

But here's the thing: despite these limitations, Brownian motion captures the *essential* randomness of markets. It's the starting point that makes everything else possible.

### Common Pitfalls

**⚠️ Watch out for**: 
- Don't confuse Brownian motion with a random walk (discrete time)
- Remember that W(t) - W(s) is independent of the past, not W(t) itself
- Brownian motion is continuous but nowhere differentiable

---

## Section 7.2: Path Properties (10 pages)

### The Problem (Motivation)

We've defined Brownian motion mathematically, but what do its paths actually look like? This isn't just academic curiosity—the irregularity of these paths is *exactly* why we need an entirely new calculus.

Here's the paradox: Brownian motion is continuous (no jumps), yet it's nowhere differentiable (you can't draw a tangent line anywhere). It seems impossible—how can something be continuous but never smooth? Yet this is precisely what happens, and it has profound consequences for finance.

**An occurrence of Brownian motion** observed from time 0 to time T is a random function of t on the interval [0, T]. We call it a **realization**, **path**, or **trajectory**. Each time you simulate or observe Brownian motion, you get a different path. But remarkably, almost every single one of these random paths shares the same extreme properties.

### The Intuition (Before Math)

Let's build intuition for how strange these paths really are.

**The continuous but jagged paradox**: Brownian motion paths are continuous—no jumps, no gaps, no discontinuities. You can draw them without lifting your pen. Yet they're so wildly jagged that at no point can you draw a tangent line. Think about that: continuous everywhere, differentiable nowhere.

> **💡 Key Intuition**  
> Imagine looking at a coastline from an airplane. It looks smooth. Zoom in closer—it gets jagged. Zoom in more—still jagged. Keep zooming forever—it never smooths out. That's Brownian motion. The roughness is **fractal**—it looks the same at every scale.

**The √Δt scaling**: Here's the crucial insight. For a smooth function f(t), if you wait time Δt, it changes by roughly Δt (first-order). But Brownian motion changes by roughly √Δt. Let's see why:

- Expected change: E[W(t+Δt) - W(t)] = 0 (fair game, no drift)
- Expected squared change: E[(W(t+Δt) - W(t))²] = Δt
- Therefore, typical magnitude: |ΔW| ~ √Δt

This √Δt scaling is the signature of Brownian motion. It's larger than Δt (so no derivative exists), but smaller than constant changes (so total variation is infinite).

**Self-similarity**: Zoom in by a factor of c in time, and zoom out by √c in space—the process looks statistically identical. This self-similarity at all scales is what makes Brownian motion fractal-like.

### The Mathematics (Formal Treatment)

**Theorem 7.2 (Path Properties)**: Almost every Brownian motion path W(t), 0 ≤ t ≤ T, has the following properties:

1. **Continuous**: W(t) is a continuous function of t
2. **Not monotone**: Never increasing or decreasing on any interval, no matter how small
3. **Nowhere differentiable**: W(t) is not differentiable at any point
4. **Unbounded variation**: The total variation is infinite on any interval, no matter how small
5. **Quadratic variation = t**: QV_t = t for any t

Let's understand what each property means and why it's true:

**Property 1 (Continuous)**: No jumps, no gaps. You can draw the path without lifting your pen. This follows directly from our definition—we explicitly required continuous paths.

**Property 3 (Nowhere differentiable)**: This is the shocking one. At *no point* does the derivative dW/dt exist. Here's why:

> **💡 Key Intuition - Why No Derivative Exists**  
> The derivative is the limit of (W(t+Δ) - W(t))/Δ as Δ → 0. For smooth functions, this limit exists and is finite. But for Brownian motion:
> 
> $$\frac{W(t+\Delta) - W(t)}{\Delta} = \frac{\sqrt{\Delta} \cdot Z}{\Delta} = \frac{Z}{\sqrt{\Delta}}$$
> 
> where Z ~ N(0,1). As Δ → 0, we get Z/√Δ → ∞ (in distribution). The "derivative" explodes to infinity!

**Property 4 (Infinite variation)**: If you try to compute the total distance traveled:

$$V_0^T W = \sup_\pi \sum_{i=1}^n |W(t_i) - W(t_{i-1})| = \infty$$

This is infinite on *any* interval, even [0, 0.001]. Why? Because at fine scales, Brownian motion zigzags infinitely much.

**Property 5 (Quadratic variation = t)**: This is the **most important** property for stochastic calculus:

$$QV_t = \lim_{\text{mesh} \to 0} \sum_{i=1}^n (W(t_i) - W(t_{i-1}))^2 = t$$

This is deterministic (not random!) and non-zero. We'll devote the entire next section to this.

**The hierarchy of properties**:
```
Property 5 (QV = t)
    ↓ implies
Property 4 (Infinite variation)
    ↓ implies  
Property 2 (Not monotone)
```

Why? Because positive quadratic variation implies infinite variation (Theorem 1.10 from Chapter 1), and monotone functions have finite variation.

> **⚠️ Watch out for**  
> Don't confuse:
> - **Total variation** (sum of absolute changes): INFINITE
> - **Quadratic variation** (sum of squared changes): FINITE (equals t)
> 
> For smooth functions, both are finite. For Brownian motion, total variation is infinite but quadratic variation is finite. This is the signature of √Δt scaling.

**Theorem 7.3**: For any t, almost all trajectories of Brownian motion are not differentiable at t.

**Proof sketch (intuition)**: Consider the would-be derivative:

$$\frac{W(t+\Delta) - W(t)}{\Delta} = \frac{\sqrt{\Delta} \cdot Z}{\Delta} = \frac{Z}{\sqrt{\Delta}}$$

where Z ~ N(0,1) is a standard normal random variable. As Δ → 0, the ratio Z/√Δ converges to ∞ in distribution, since:

$$P\left(\left|\frac{Z}{\sqrt{\Delta}}\right| \gt K\right) \to 1 \text{ for any } K$$

This shows the difference quotient is **unbounded in probability** as Δ → 0. A fully rigorous proof of nowhere differentiability uses a pathwise regularity result (e.g. Lévy’s modulus of continuity below / the law of the iterated logarithm).

> **💻 Computational Illustration**  
> Let's make this concrete. Take Δ = 10⁻²⁰ (incredibly small):
> - Brownian increment: ΔW(t) = √(10⁻²⁰) · Z = 10⁻¹⁰ · Z
> - "Derivative": ΔW(t)/Δ = 10⁻¹⁰Z / 10⁻²⁰ = 10¹⁰ · Z
> 
> Since Z is typically O(1), the "derivative" is around **10 billion**! And this is for a tiny time step. As you make Δ smaller, the "derivative" explodes to infinity. This is why Brownian motion is nowhere differentiable.

**Why this matters profoundly**: 
1. **Can't use ordinary calculus**: Since dW/dt doesn't exist, we can't write integrals like ∫f(t)(dW/dt)dt. We need stochastic integration.
2. **Can't use Riemann-Stieltjes**: The unbounded variation means ∫f(t)dW(t) isn't defined in the Riemann-Stieltjes sense. We need Itô integration.
3. **Need quadratic variation**: The key to stochastic calculus is recognizing that (dW)² = dt, not zero. This comes from quadratic variation being t.

### Lévy's Modulus of Continuity

**Theorem 7.4 (P. Lévy's modulus of continuity)**: Let W be a real Brownian motion. For every T > 0:

$$P\left(\lim_{\delta \to 0+} \frac{1}{(2\delta \log \frac{1}{\delta})^{1/2}} \sup_{\substack{0 \leq s \lt t \leq T \\ t-s \leq \delta}} |W_t - W_s| = 1\right) = 1$$

**Intuitive interpretation**: This theorem quantifies precisely how "rough" Brownian motion paths are. The modulus of continuity w(δ) measures the maximum variation of W over any interval of length δ. Lévy's theorem says that:

$$w(\delta) \approx \sqrt{2\delta \log(1/\delta)}$$

This is larger than √δ by a factor of √log(1/δ), which grows (slowly) to infinity as δ → 0.

**Key consequence**: Since w(δ)/δ^{1/2} → +∞ as δ → 0+, Brownian motion paths cannot be Hölder continuous of exponent 1/2. For a Hölder continuous function with exponent γ, we would have w(δ) ≤ Cδ^γ. But Brownian motion has w(δ) ~ √(δ log(1/δ)), which is "barely worse" than √δ.

**Corollary 7.5**: Outside a set of probability 0, no Brownian motion path is Hölder continuous with exponent γ ≥ 1/2 in any time interval I ⊂ ℝ⁺ having non-empty interior. However, Brownian motion paths are Hölder continuous with exponent γ < 1/2 almost surely.

### Variation Properties

Let us recall that, given a function f: ℝ → ℝ, its variation in the interval [a, b] is the quantity:

$$V_b^a f = \sup_\pi \sum_{i=1}^n |f(t_{i+1}) - f(t_i)|$$

the supremum being taken among all finite partitions a = t₀ < t₁ < ... < t_{n+1} = b of the interval [a, b]. f is said to have finite variation if V_b^a f < +∞ for every a, b ∈ ℝ.

**Theorem 7.6**: Brownian motion paths have infinite variation on any interval, no matter how small it is.

**Proof**: By Theorem 1.10, a positive quadratic variation implies infinite variation, so that Property 4 follows from Property 5. Since a monotone function has finite variation, Property 2 follows from Property 4.

By Theorem 1.8 a continuous function with a bounded derivative is of finite variation. Therefore it follows from Property 4 that W(t) can not have a bounded derivative on any interval, no matter how small the interval is.

### Example (Concrete Application)

**Worked Example**: Computing quadratic variation

For a partition 0 = t₀ < t₁ < ... < tₙ = t, the quadratic variation is:
QV_t = lim_{mesh→0} Σᵢ₌₁ⁿ (W(tᵢ) - W(tᵢ₋₁))² = t

**Worked Example**: Modulus of continuity

For a Brownian motion path, if we take δ = 0.01, then the modulus of continuity w(0.01) is approximately:
w(0.01) ≈ (2 × 0.01 × log(100))^(1/2) ≈ (0.02 × 4.605)^(1/2) ≈ 0.303

This means that over any interval of length 0.01, the Brownian motion path can change by about 0.303 units.

**Try It**: Show that for any partition, E[Σᵢ₌₁ⁿ (W(tᵢ) - W(tᵢ₋₁))²] = t

### Financial Application

**Real-world usage**: Why these path properties matter for traders

Let's connect these abstract properties to concrete trading scenarios.

**Scenario**: You're trading SPY (S&P 500 ETF) with 15% annualized volatility.

**Path property implications**:

1. **Continuous but nowhere differentiable** → **Delta hedging must be continuous**
   - If stock prices were smooth (differentiable), you could predict the instantaneous rate of change
   - Since they're not, you need to constantly rehedge your options portfolio
   - Market makers rehedge every few minutes precisely because of this property

2. **Infinite variation** → **Transaction costs matter**
   - If you tried to "perfectly" hedge by trading at every instant, you'd trade infinitely often
   - With transaction costs of USD 0.01 per share, infinite variation means infinite costs
   - This is why perfect replication is impossible in practice—you must balance hedging frequency against costs

3. **Quadratic variation ≈ σ²t for GBM logs** → **Realized volatility is measurable**
- Over one day (t = 1/252 years), log-return quadratic variation ≈ σ²/252
   - For σ = 15%, daily QV ≈ (0.15)²/252 ≈ 0.000089
- You can estimate σ from high-frequency data by computing Σ(log-return changes)²
- Note: VIX reflects implied volatility from option prices, not realized quadratic variation; compare implied vs realized as a diagnostic

> **🎯 Practical Application: Estimating Volatility from High-Frequency Data**  
> Suppose SPY is trading at USD 400. Using 5-minute returns over one day (78 intervals):
> 
> ```
> Quadratic variation = Σᵢ(Sₜᵢ - Sₜᵢ₋₁)²/S²
> Annual volatility σ = √(QV × 252)
> ```
> 
> This is called **realized volatility** and is used by:
> - Risk managers to measure actual market risk
> - Traders to compare implied vs. realized vol
> - Regulators to detect market stress

**Why Black-Scholes works**:
The Black-Scholes formula fundamentally relies on:
- Continuous paths (can replicate continuously)
- Nowhere differentiable (can't front-run the hedge)
- Quadratic variation = σ²t (can estimate and trade volatility)

If stock prices were smooth, options would be trivial to hedge perfectly. The irregularity is what creates option value!

**Practical limitations**:
- **Jumps**: Overnight gaps violate continuity (we'll handle this in **Chapter 19** with jump-diffusion)
- **Stochastic volatility**: σ isn't constant (**Chapter 21**)
- **Microstructure noise**: At tick-by-tick level, bid-ask bounce distorts quadratic variation
- **Discrete trading**: We can't really hedge continuously—must choose optimal frequency

### Common Pitfalls

**⚠️ Watch out for**: 
- Don't assume Brownian motion is differentiable just because it's continuous
- Remember that unbounded variation ≠ infinite quadratic variation
- The path properties hold "almost surely" (with probability 1)
- The modulus of continuity shows that Brownian motion is "rougher" than any Hölder continuous function with exponent ≥ 1/2

---

### 🎯 Interview Checkpoint — Section 7.2: Path Properties

**Quick Questions** (2-3 minutes each):
1. **Recall**: List three key path properties of Brownian motion.
2. **Concept**: Why is Brownian motion continuous everywhere but differentiable nowhere?
3. **Application**: How does the √Δt scaling explain why perfect delta hedging is impossible in practice?

**Whiteboard Challenge** (5-7 minutes):
- Show that the "derivative" ΔW(t)/Δt = Z/√Δt → ∞ as Δt → 0, proving nowhere differentiability.
- Hint: Start with W(t+Δt) - W(t) ~ N(0, Δt), then divide by Δt and take the limit.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 7.3: Quadratic Variation of Brownian Motion (15 pages)

### The Problem (Motivation)

In ordinary calculus, we have df = f'(x)dx. But for Brownian motion, we need to account for the fact that (dW)² = dt, not zero! This is the fundamental insight that makes stochastic calculus different from ordinary calculus.

The quadratic variation of Brownian motion QV(t) is defined as:

$$QV(t) = QV([0, t]) = \lim \sum_{i=1}^n |W(t_i^n) - W(t_{i-1}^n)|^2$$

where the limit is taken over all shrinking partitions of [0, t], with δₙ = maxᵢ(t_{i+1}^n - tᵢⁿ) → 0 as n → ∞. It is remarkable that although the sums in the definition are random, their limit is non-random, as the following result shows.

### The Intuition (Before Math)

**Why quadratic variation matters**: In classical calculus, when we zoom in on a smooth function, it becomes more and more like a straight line. The "roughness" disappears as we take smaller and smaller steps. But Brownian motion is fundamentally different - no matter how much we zoom in, it remains just as rough and jagged.

**The key insight**: For smooth functions f(t), we have:
- Small changes: Δf ≈ f'(t)Δt  
- Squared changes: (Δf)² ≈ [f'(t)]²(Δt)²

Since (Δt)² becomes negligible compared to Δt as Δt → 0, the quadratic variation of smooth functions is zero.

But for Brownian motion:
- Small changes: ΔW ≈ √Δt (in magnitude)
- Squared changes: (ΔW)² ≈ Δt

The crucial difference is that (ΔW)² doesn't become negligible - it stays proportional to Δt! This is why QV_t = t, not zero.

**Think of it this way**: Imagine you're walking a dog on a leash. If you walk smoothly in a straight line, the leash length changes gradually and smoothly. But if the dog zigzags randomly, the leash length changes dramatically at each step, and these changes accumulate. The quadratic variation measures this "accumulated zigzagging."

**What we're trying to capture**: The "second-order" behavior of Brownian motion that's missing in smooth functions - the fact that the randomness doesn't average out when we look at squared increments.

### The Mathematics (Formal Treatment)

**Definition (Quadratic Variation of Brownian Motion)**: The **quadratic variation** of Brownian motion over [0, t] is:

$$QV_t = \lim_{\text{mesh} \to 0} \sum_{i=1}^n (W(t_i) - W(t_{i-1}))^2$$

where the limit is taken over all partitions 0 = t₀ < t₁ < ... < tₙ = t with mesh = maxᵢ(tᵢ - tᵢ₋₁) → 0.

**Theorem 7.7**: Quadratic variation of a Brownian motion over [0, t] is t.

**Detailed Proof**: We'll prove this step by step to build intuition.

**Step 1: Setup and Expected Value**

Let Πₙ = {0 = t₀ⁿ < t₁ⁿ < ... < tₙⁿ = t} be a sequence of partitions with mesh δₙ = maxᵢ(tᵢⁿ - tᵢ₋₁ⁿ) → 0.

Define the quadratic variation sum:

$$T_n = \sum_{i=1}^n (W(t_i^n) - W(t_{i-1}^n))^2$$

**Step 2: Expected Value Calculation**

Since W(tᵢⁿ) - W(tᵢ₋₁ⁿ) ~ N(0, tᵢⁿ - tᵢ₋₁ⁿ), we have:

$$E[(W(t_i^n) - W(t_{i-1}^n))^2] = t_i^n - t_{i-1}^n$$

Therefore:

$$E[T_n] = E\left[\sum_{i=1}^n (W(t_i^n) - W(t_{i-1}^n))^2\right] = \sum_{i=1}^n (t_i^n - t_{i-1}^n) = t$$

This is already remarkable - the expected value is exactly t, regardless of the partition!

**Step 3: Variance Calculation**

Now let's compute the variance of Tₙ. Since the increments are independent:

$$\text{Var}(T_n) = \sum_{i=1}^n \text{Var}((W(t_i^n) - W(t_{i-1}^n))^2)$$

For a N(0, σ²) random variable Z, we have E[Z⁴] = 3σ⁴, so:

$$\text{Var}(Z^2) = E[Z^4] - (E[Z^2])^2 = 3σ^4 - σ^4 = 2σ^4$$

Since W(tᵢⁿ) - W(tᵢ₋₁ⁿ) ~ N(0, tᵢⁿ - tᵢ₋₁ⁿ):

$$\text{Var}((W(t_i^n) - W(t_{i-1}^n))^2) = 2(t_i^n - t_{i-1}^n)^2$$

Therefore:

$$\text{Var}(T_n) = \sum_{i=1}^n 2(t_i^n - t_{i-1}^n)^2 \leq 2 \cdot \max_i(t_i^n - t_{i-1}^n) \cdot \sum_{i=1}^n (t_i^n - t_{i-1}^n) = 2\delta_n \cdot t$$

**Step 4: Convergence Analysis**

We need to show that Tₙ → t almost surely. Let's use the fact that for dyadic partitions (dividing intervals in half repeatedly), we have Σₙ δₙ < ∞.

For such partitions:

$$\sum_{n=1}^{\infty} \text{Var}(T_n) \leq \sum_{n=1}^{\infty} 2\delta_n \cdot t \lt \infty$$

By Tonelli's theorem (and finite variance bound):

$$E\left[\sum_{n=1}^{\infty} (T_n - E[T_n])^2\right] = \sum_{n=1}^{\infty} \text{Var}(T_n) \lt \infty$$

This implies that Σₙ₌₁^∞ (Tₙ - E[Tₙ])² < ∞ almost surely, which means:

$$T_n - E[T_n] = T_n - t \to 0 \text{ a.s.}$$

Therefore Tₙ → t almost surely.

**Step 5: General Partitions**

For general partitions with δₙ → 0, the result still holds, but the proof is more technical and uses the fact that Brownian motion has continuous paths.

**Key insight**: This is why we need the extra ½σ²f'' term in Itô's lemma!

### Understanding the Proof Intuition

Let's break down why this proof works:

**Why the expected value is t**: Each squared increment (W(tᵢ) - W(tᵢ₋₁))² has expected value (tᵢ - tᵢ₋₁). When we sum them up, we get the total time interval t.

**Why the variance goes to zero**: The variance of each squared increment is proportional to (tᵢ - tᵢ₋₁)². Since we're taking finer and finer partitions, these terms become very small, and their sum goes to zero.

**Why the limit is deterministic**: Even though each Tₙ is random, the randomness averages out as we take finer partitions. The law of large numbers kicks in, and we get the deterministic limit t.

### Alternative Intuitive Derivation

Here's another way to think about it that builds more intuition:

**Heuristic argument**: For small time intervals Δt, Brownian motion changes by roughly √Δt in magnitude. So:

$$(\Delta W)^2 \approx (\sqrt{\Delta t})^2 = \Delta t$$

When we sum these up over [0, t]:

$$\sum (\Delta W)^2 \approx \sum \Delta t = t$$

**More precise version**: Since E[(ΔW)²] = Δt and Var[(ΔW)²] = 2(Δt)², the squared increments have the right expected value, and their variance becomes negligible as Δt → 0.

### Comparison with Classical Calculus

Let's see why smooth functions have zero quadratic variation:

**For a differentiable function f(t)**:

$$f(t_i) - f(t_{i-1}) \approx f'(t_i)(t_i - t_{i-1})$$

Therefore:

$$(f(t_i) - f(t_{i-1}))^2 \approx [f'(t_i)]^2(t_i - t_{i-1})^2$$

When we sum these:

$$\sum (f(t_i) - f(t_{i-1}))^2 \approx \sum [f'(t_i)]^2(t_i - t_{i-1})^2 \leq \max[f'(t)]^2 \cdot \text{mesh} \cdot \sum (t_i - t_{i-1})$$

As mesh → 0, this sum → 0.

**For Brownian motion**: The increments are much larger - roughly √(tᵢ - tᵢ₋₁) - so the quadratic variation doesn't vanish.

### Properties of Quadratic Variation

**Theorem 7.8**: The quadratic variation QV_t has the following properties:

1. **QV_t = t** almost surely
2. **QV_t is deterministic** (not random)
3. **QV_t is increasing** in t
4. **QV_t is continuous** in t

**Proof**: Properties 1 and 2 follow from Theorem 7.7. Property 3 (increasing) follows from additivity: for s < t,

$$QV_t - QV_s = QV_{[s,t]} = t - s \ge 0,$$

so QV is non-decreasing (in fact strictly increasing) in t. Property 4 follows from the continuity of Brownian motion paths together with this additivity.

### The Fundamental Insight

**Why this matters for stochastic calculus**: In ordinary calculus, we have:

$$df = f'(x)dx$$

But for a function f(W(t)) of Brownian motion, we need to account for the fact that (dW)² = dt, not zero. This leads to Itô's lemma:

$$df(W(t)) = f'(W(t))dW(t) + \frac{1}{2}f''(W(t))dQV(t) = f'(W(t))dW(t) + \frac{1}{2}f''(W(t))dt$$

The extra ½f''(W(t))dt term comes directly from the quadratic variation QV_t = t.

**Intuitive explanation**: When we apply the chain rule to f(W(t)), we get:

$$df = f'(W(t))dW(t) + \frac{1}{2}f''(W(t))(dW)^2$$

But (dW)² = dt, not zero, so we get the extra term. This is the fundamental difference between ordinary calculus and stochastic calculus.

### Example (Concrete Application)

**Worked Example**: Computing quadratic variation for a specific partition

For the partition 0 < 0.5 < 1, we have:

$$QV_1 \approx (W(0.5) - W(0))^2 + (W(1) - W(0.5))^2$$

The expected value is E[(W(0.5))²] + E[(W(1) - W(0.5))²] = 0.5 + 0.5 = 1, which matches the theorem.

**Worked Example**: Numerical approximation

For a partition with n = 1000 points on [0, 1], we have:

$$QV_1 \approx \sum_{i=1}^{1000} (W(i/1000) - W((i-1)/1000))^2$$

The expected value is Σᵢ₌₁¹⁰⁰⁰ (1/1000) = 1.

**Worked Example**: Understanding the convergence

Let's see what happens as we take finer partitions. For a partition with n points on [0, 1]:

- Each increment has variance 1/n
- Each squared increment has expected value 1/n
- Total expected value = n × (1/n) = 1
- Total variance = n × 2(1/n)² = 2/n → 0 as n → ∞

This shows how the randomness averages out as we take finer partitions.

**Try It**: Show that for any partition of [0, t], the expected quadratic variation is t.

### Financial Application

**Real-world usage**: Option pricing
- Under geometric Brownian motion $dS = \mu S\\,dt + \sigma S\\,dW$ (or $dS = rS\\,dt + \sigma S\\,dW^{\ast}$ under the pricing measure)
- The $(dS)^2$ term gives us $\sigma^2 S^2 dt$ regardless of the drift (not zero!)
- This is why the Black-Scholes PDE has the $\tfrac{1}{2}\sigma^2 S^2\\,\partial^2 V/\partial S^2$ second-order term

**Practical considerations**: The quadratic variation is what makes options valuable - without it, there would be no convexity to exploit.

**Detailed example**: Consider geometric Brownian motion $S(t) = S(0)\exp\bigl((\mu - \tfrac{1}{2}\sigma^2) t + \sigma W(t)\bigr)$, which solves the SDE

$$dS = \mu S\\,dt + \sigma S\\,dW.$$

The quadratic variation of $S$ is:

$$d[S, S] = \sigma^2 S^2\\,dt.$$

This means that the "volatility" of the stock price accumulates at rate σ² per unit time. This is exactly what we need for option pricing!

### Connection to Itô Calculus

The quadratic variation is the key insight that leads to Itô's lemma. For a smooth function f(x), we have:

$$df = f'(x)dx$$

But for a function f(W(t)) of Brownian motion, we need:

$$df = f'(W(t))dW(t) + \frac{1}{2}f''(W(t))dQV(t) = f'(W(t))dW(t) + \frac{1}{2}f''(W(t))dt$$

The extra ½f''(W(t))dt term comes from the fact that QV_t = t, not zero.

**Why this matters**: This extra term is what makes stochastic calculus fundamentally different from ordinary calculus. It's the source of the "convexity adjustment" that appears in many financial formulas.

### Visual Intuition

**Think of quadratic variation as "accumulated roughness"**:

- For smooth functions: As you zoom in, the function becomes more and more like a straight line. The "roughness" disappears.
- For Brownian motion: No matter how much you zoom in, it remains just as rough. The "roughness" accumulates.

**The dog leash analogy**: Imagine walking a dog on a leash:
- If you walk in a straight line, the leash length changes smoothly
- If the dog zigzags randomly, the leash length changes dramatically at each step
- The quadratic variation measures how much "extra length" the zigzagging adds

### Common Pitfalls

**⚠️ Watch out for**: 
- Don't confuse quadratic variation with total variation
- Remember that QV_t = t is deterministic, not random
- The quadratic variation is what makes stochastic calculus different from ordinary calculus
- Don't forget that QV_t = t is the key insight that makes Itô's lemma necessary
- Don't think that QV_t = t means Brownian motion is "predictable" - it's still completely random, but the quadratic variation is deterministic

### Summary of Key Insights

1. **Quadratic variation QV_t = t** is the fundamental property that distinguishes Brownian motion from smooth functions
2. **The proof** shows that while each squared increment is random, their sum converges to the deterministic value t
3. **The intuition** is that Brownian motion is so rough that its "roughness" accumulates at a constant rate
4. **The financial significance** is that this is what makes options valuable and stochastic calculus necessary
5. **The connection to Itô's lemma** is that (dW)² = dt, not zero, which gives us the extra term in the chain rule

---

### 🎯 Interview Checkpoint — Section 7.3: Quadratic Variation

**Quick Questions** (2-3 minutes each):
1. **Recall**: State the quadratic variation formula QV_t for Brownian motion.
2. **Concept**: Why is quadratic variation finite while total variation is infinite?
3. **Connection**: How does (dW)² = dt relate to the extra term in Itô's lemma?

**Whiteboard Challenge** (5-7 minutes):
- Prove that E[Σᵢ(W(tᵢ) - W(tᵢ₋₁))²] = t for any partition, and explain why Var(Tₙ) → 0.
- Hint: Use independent increments and the fact that E[Z⁴] = 3 for Z ~ N(0,1).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 7.4: Martingale Properties (8 pages)

### The Problem (Motivation)

Brownian motion isn't just random—it's a **martingale**, which is a fancy way of saying it's a "fair game" with no drift. This seemingly abstract property is the *foundation* of modern option pricing.

**Why should you care?** Here's the profound connection: In the Black-Scholes world, discounted stock prices are martingales under the risk-neutral measure. This single fact lets us price options as expected values, without needing to know the true drift μ of the stock! This is why option pricing works—and it all traces back to the martingale property of Brownian motion.

**What we'll discover**: Brownian motion actually gives us three important martingales, each with deep financial significance. Let's start with the definition.

**Definition 7.9**: A stochastic process {X(t), t ≥ 0} is a **martingale** if:
1. E|X(t)| < ∞ for all t (integrable)
2. For any s > 0: E[X(t+s) | ℱ_t] = X(t) almost surely

where ℱ_t represents all information up to time t.

> **💡 Key Intuition: The Fair Game Property**  
> A martingale is a mathematical "fair game." Imagine a fair casino game where:
> - You know your current winnings: X(t)
> - You know the entire history: ℱ_t (all past bets, outcomes, everything)
> - Your expected future winnings: E[X(t+s) | ℱ_t] = X(t)
> 
> No matter what strategy you use, on average you neither gain nor lose. The best prediction of where you'll be is *exactly where you are now*. This is what "fair" means mathematically.

**In plain English**: If X(t) = x and we know everything up to time t, then the expected future value at any time t+s is still x. The process has no tendency to drift up or down—it's perfectly balanced.

### The Intuition (Before Math)

**Why three martingales?** Brownian motion $W(t)$ itself is a martingale — that's the basic fair-game property. But remarkably, we can construct two other important martingales from it: $W^2(t) - t$ and $e^{uW(t) - u^2 t/2}$. Each reveals different aspects of Brownian motion and has distinct financial applications.

**Think of it this way**:
- $W(t)$: The basic fair game — zero drift, pure noise.
- $W^2(t) - t$: Captures the quadratic variation — essential for understanding volatility.
- $e^{uW(t) - u^2 t/2}$: The exponential martingale — key to changing probability measures (Girsanov).

**What makes these special?** They're not just any martingales—they're the *fundamental* martingales associated with Brownian motion. Almost everything in stochastic calculus builds on these three.

### The Mathematics (Formal Treatment)

**Theorem 7.10**: Let $W(t)$ be Brownian motion. Then:

1. $W(t)$ is a martingale.
2. $W^2(t) - t$ is a martingale.
3. For any $u \in \mathbb{R}$, $e^{uW(t) - u^2 t/2}$ is a martingale.

**Proof**: The key idea in establishing the martingale property is that for any function g, the conditional expectation of g(W(t+s) - W(t)) given ℱ_t equals to the unconditional one:

$$E[g(W(t+s) - W(t)) | ℱ_t] = E[g(W(t+s) - W(t))]$$

due to independence of W(t+s) - W(t) and ℱ_t. The latter expectation is just E[g(X)], where X ~ N(0, s).

**1. W(t) is a martingale**:
By definition, W(t) ~ N(0, t), so that W(t) is integrable with E[W(t)] = 0.

$$E[W(t+s) | ℱ_t] = E[W(t) + (W(t+s) - W(t)) | ℱ_t] = E[W(t) | ℱ_t] + E[W(t+s) - W(t) | ℱ_t] = W(t) + E[W(t+s) - W(t)] = W(t)$$

**2. W²(t) - t is a martingale**:
By definition, E[W²(t)] = t < ∞, therefore W²(t) is integrable. Since:

$$W²(t+s) = (W(t) + W(t+s) - W(t))² = W²(t) + 2W(t)(W(t+s) - W(t)) + (W(t+s) - W(t))²$$

$$E[W²(t+s) | ℱ_t] = W²(t) + 2E[W(t)(W(t+s) - W(t)) | ℱ_t] + E[(W(t+s) - W(t))² | ℱ_t] = W²(t) + s$$

where we used that W(t+s) - W(t) is independent of ℱ_t and has mean 0, and the independence property. Subtracting (t+s) from both sides gives the martingale property of W²(t) - t.

**3. $e^{uW(t) - u^2 t/2}$ is a martingale**:
Consider the moment generating function of $W(t)$:

$$E[e^{uW(t)}] = e^{tu^2/2} \lt \infty$$

since $W(t)$ has the $N(0, t)$ distribution. This implies integrability of $e^{uW(t) - tu^2/2}$, and moreover:

$$E[e^{uW(t) - tu^2/2}] = 1.$$

The martingale property is established by using the independence property with $g(x) = e^{ux}$:

$$E[e^{uW(t+s)} | \mathcal{F}_t] = E[e^{uW(t) + u(W(t+s) - W(t))} | \mathcal{F}_t] = e^{uW(t)} E[e^{u(W(t+s) - W(t))} | \mathcal{F}_t] = e^{uW(t)} E[e^{u(W(t+s) - W(t))}] = e^{u^2 s/2}\\, e^{uW(t)}.$$

The martingale property of $e^{uW(t) - tu^2/2}$ follows by multiplying both sides by $e^{-u^2(t+s)/2}$.

### Key Martingales and Their Properties

**Remark 7.11**: Let's understand what each martingale tells us and why it matters.

**1. W(t) martingale: The Basic Fair Game**

This is the fundamental property: E[W(t+s) | ℱ_t] = W(t).

> **💡 Key Intuition**  
> Brownian motion has zero drift. Where it is now is the best prediction of where it will be—not because we can predict the path, but because the random fluctuations are perfectly balanced. On average, it goes nowhere.

**Financial significance**: 
- Under the risk-neutral measure, the discounted stock price e^{-rt}S(t) is a martingale
- This is why option pricing doesn't depend on the real-world drift μ
- We can price by taking expectations without estimating expected returns

**2. W²(t) - t martingale: The Compensated Square**

This is profound: E[W²(t+s) - (t+s) | ℱ_t] = W²(t) - t.

> **💡 Key Intuition**  
> W²(t) naturally has positive drift (it's always increasing in expectation). The "-t" compensation removes this drift, making it a fair game. This captures the *predictable* part of W²(t), which is exactly t (the quadratic variation).

**Why this matters**:
- Provides **Lévy's characterization**: If X(t) is a continuous martingale with X(0) = 0 and X²(t) − t is also a martingale, then X(t) *must* be Brownian motion. (Equivalently: continuous martingale with X(0) = 0 and quadratic variation [X, X]_t = t.) This completely characterizes BM among continuous martingales.
- Shows that E[W²(t+s) | ℱ_t] = W²(t) + s, so the expected future squared value is current squared value plus time elapsed
- Crucial for understanding quadratic variation and Itô's lemma

**Financial significance**:
- Used in volatility trading and variance swaps
- The "t" term is the realized variance accumulation
- Variance swaps pay off based on realized variance, which is the quadratic variation

**3. Exponential Martingale: The Radon-Nikodym Derivative**

The exponential martingale $M(t) = e^{uW(t) - tu^2/2}$ has $E[M(t)] = 1$ for all $t$.

> **💡 Key Intuition**  
> $e^{uW(t)}$ would grow exponentially (since $E[e^{uW(t)}] = e^{tu^2/2}$). The correction term $-tu^2/2$ removes this exponential growth, making it a martingale with constant expectation 1.

**Why this is magical**:
- This martingale is the **Radon-Nikodym derivative** for changing probability measures
- It's the key to Girsanov's theorem (Chapter 14), which lets us change drift
- In finance, this is how we move from the real-world measure (with drift μ) to the risk-neutral measure (with drift r)

**Financial significance**:
- **Change of measure**: How we convert from physical probabilities to risk-neutral probabilities
- **Girsanov's theorem**: The foundation of risk-neutral pricing
- **Equivalent martingale measures**: Different choices of u give different equivalent measures
- **Derivative pricing**: This is how we make discounted asset prices into martingales

### Example (Concrete Application)

**Worked Example**: Using the martingale property

If W(0) = 0 and we want E[W(5) | W(2) = 3], then:
E[W(5) | W(2) = 3] = 3

This follows from the martingale property.

**Worked Example**: Computing expectations using the compensated square

Show that E[W²(t) | ℱ_s] = W²(s) + (t-s).

Since W²(t) - t is a martingale, we have:
E[W²(t) - t | ℱ_s] = W²(s) - s

Therefore:
E[W²(t) | ℱ_s] = W²(s) - s + t = W²(s) + (t-s)

**Worked Example**: Exponential martingale

For the exponential martingale $M(t) = e^{\lambda W(t) - \lambda^2 t/2}$, we have $E[M(t) | \mathcal{F}_s] = M(s)$.

This follows from the martingale property of the exponential martingale.

**Try It**: Show that E[W²(t) | ℱ_s] = W²(s) + (t-s).

### Financial Application

**Real-world usage**: The foundation of risk-neutral pricing

Let's make the martingale connection to finance crystal clear with a concrete example.

**Scenario**: You're pricing a European call option on Microsoft (MSFT)
- Current stock price: S(0) = USD 300
- Strike price: K = USD 320
- Time to expiration: T = 0.25 years (3 months)
- Risk-free rate: r = 4%
- Volatility: σ = 30%

**Under the physical measure** (real world):

$$S(t) = S(0)\exp\left((\mu - \frac{1}{2}\sigma^2)t + \sigma W(t)\right)$$

where μ ≈ 10% is the expected stock return. The discounted stock price e^{-rt}S(t) is **NOT a martingale** because μ ≠ r.

**Under the risk-neutral measure** (pricing measure):

$$S(t) = S(0)\exp\left((r - \frac{1}{2}\sigma^2)t + \sigma W^{\ast}(t)\right)$$

where W^{\ast}(t) is Brownian motion under the risk-neutral measure. Now e^{-rt}S(t) **IS a martingale**!

> **💡 Key Insight**  
> The martingale property under risk-neutral measure means:
> 
> $$
> e^{-rt}S(0) = E^{\ast}[e^{-rT}S(T)]
> $$
> 
> In other words: today's stock price equals the expected discounted future price. This is the **fundamental theorem of asset pricing**. No arbitrage ⟺ existence of martingale measure.

**Why this matters for option pricing**:

The option value is:

$$V(0) = e^{-rT}E^{\ast}[(S(T) - K)^+]$$

Notice:
1. We use the risk-neutral measure (hence $E^{\ast}$), not the physical measure
2. We use drift r, not μ—the actual expected return doesn't matter!
3. We only need σ (volatility), which we can observe from option prices

**The miracle**: Two traders can completely disagree about μ (one thinks MSFT will return 10%, another thinks 15%), yet they'll agree on the option price! Why? Because option pricing depends only on:
- Current stock price S(0) (observable)
- Volatility σ (observable from options)
- Risk-free rate r (observable)
- Martingale property (mathematical fact)

No need to estimate μ!

> **🎯 Practical Application: Variance Swaps**  
> A **variance swap** pays the difference between *annualized realized variance* and a fixed variance strike $K_{\text{var}}$ at maturity $T$:
> 
> $$\text{Payoff} = N_{\text{var}}\left(\sigma_{\text{realized}}^2 - K_{\text{var}}\right), \qquad \sigma_{\text{realized}}^2 = \tfrac{1}{T}\int_0^T \sigma^2(t)\\,dt.$$
> 
> The factor $1/T$ annualizes: for constant $\sigma$ the realized variance is $\sigma^2$, matching the units of $K\_{\text{var}}$. The unnormalized integral $\int_0^T \sigma^2(t)\\,dt$ is the quadratic variation $[\ln S]\_T$ of log-price, so $\sigma\_{\text{realized}}^2 = [\ln S]\_T / T$. The fair strike $K\_{\text{var}}$ is set so that the swap has zero initial value, which uses the $W^2(t)-t$ martingale property.

**Practical considerations**:
- **Physical vs. Risk-Neutral**: Markets trade at risk-neutral prices, but risk management uses physical measure
- **Model risk**: The martingale property holds only if our model is correct (geometric Brownian motion)
- **Incomplete markets**: With jumps or stochastic volatility, there may be infinitely many martingale measures
- **Market price of risk**: The difference between μ and r is the market price of equity risk

### Connection to Option Pricing

The martingale property is fundamental to option pricing. If $S(t) = S(0)\exp\bigl((r - \tfrac{1}{2}\sigma^2)t + \sigma W^{\ast}(t)\bigr)$ is the stock price under the risk-neutral measure $\mathbb{Q}$, then the discounted stock price $e^{-rt}S(t)$ is a $\mathbb{Q}$-martingale:

$$E^{\ast}\bigl[e^{-rT}S(T) \mid \mathcal{F}_t\bigr] = e^{-rt}S(t).$$

This is the foundation of risk-neutral pricing.

### Common Pitfalls

**⚠️ Watch out for**: 
- Don't confuse the martingale property with being a random walk
- Remember that W²(t) - t is a martingale, not W²(t)
- The exponential martingale is crucial for Girsanov's theorem
- Don't forget that the martingale property is what makes risk-neutral pricing work

---

### 🎯 Interview Checkpoint — Section 7.4: Martingale Properties

**Quick Questions** (2-3 minutes each):
1. **Recall**: Name the three fundamental martingales associated with Brownian motion W(t).
2. **Concept**: Why is W²(t) - t a martingale, but W²(t) is not?
3. **Application**: How does the exponential martingale $e^{uW(t) - u^2 t/2}$ relate to Girsanov's theorem?

**Whiteboard Challenge** (5-7 minutes):
- Prove that W(t) is a martingale by showing E[W(t+s) | ℱₜ] = W(t).
- Hint: Use independent increments to separate W(t+s) = W(t) + (W(t+s) - W(t)).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 7.5: First Passage Times and Reflection Principle (8 pages)

### The Problem (Motivation)

Here's a question that matters for real trading: "What's the probability that my stock hits USD 110 before the option expires?" Or more dramatically: "What's the chance my knock-out barrier option gets hit and becomes worthless?"

These are **first passage time** problems, and they're everywhere in finance:
- **Barrier options**: Knock-out options that die if a barrier is hit
- **Stop-loss orders**: Triggering when price hits a level
- **Credit risk**: Default when asset value hits a threshold
- **Risk management**: Probability of breaching a VaR limit

The mathematics of first passage times gives us exact formulas for these probabilities. Even better, there's an elegant symmetry called the **reflection principle** that makes calculations tractable.

**Definitions**:
- First hitting time of level a: τₐ = inf{t > 0: W(t) = a}
- Exit time from interval (a, b): τ = min(τₐ, τ_b)

### The Intuition (Before Math)

The reflection principle is one of the most beautiful ideas in probability. Here's the intuition:

**The symmetry argument**: Suppose Brownian motion starts at 0 and we want to know the probability it hits level a > 0 and then ends below a at time t. 

By symmetry, if the path hits a, it's equally likely to end above or below a. Why? Because after hitting a, the future path is just a new Brownian motion starting from a—and Brownian motion is symmetric (W and -W have the same distribution).

> **💡 Key Intuition: The Reflection Principle**  
> Imagine Brownian motion as a ball bouncing randomly up and down. When it hits level a for the first time, imagine placing a mirror at that level. Every path that hits a and ends below it has a perfect "mirror twin" that hits a and ends equally far above it.
> 
> This symmetry means: P(hits a and ends below) = P(hits a and ends above) = P(ends above a)

**Think of it this way**: 
- Paths that end above a obviously hit a first
- Paths that hit a and end below a can be reflected to give paths ending above a
- By this symmetry: P(max ≥ a) = 2 × P(end ≥ a)

### The Mathematics (Formal Treatment)

**Definition (First Passage Time)**: The **first passage time** to level a is:
τₐ = inf{t > 0: W(t) = a}

**Theorem 7.12**: Let a < x < b, and τ = min(τₐ, τ_b). Then P_x(τ < ∞) = 1 and E_x[τ] < ∞.

**Proof**: {τ > 1} = {a < W(s) < b, for all 0 ≤ s ≤ 1} ⊂ {a < W(1) < b}. Therefore we have:

$$P_x(τ \gt 1) ≤ P_x(W(1) ∈ (a, b)) = \frac{1}{\sqrt{2π}} \int_a^b e^{-(x-y)²/2} dy$$

The function P_x(W(1) ∈ (a, b)) is continuous in x on [a, b], hence it reaches its maximum θ < 1. By using the strong Markov property we can show that P_x(τ > n) ≤ θⁿ. For any non-negative random variable X ≥ 0, E[X] ≤ Σₙ₌₀^∞ P(X > n). Therefore:

$$E_x[τ] ≤ \sum_{n=0}^∞ θⁿ = \frac{1}{1-θ} \lt \infty$$

**Theorem 7.13**: P_a(τ_b < ∞) = 1, P_a(τ_a < ∞) = 1

**Proof**: The second statement follows from the first, since:

$$P_a(τ_a \lt \infty) ≥ P_a(τ_b \lt \infty) P_b(τ_a \lt \infty) = 1$$

We show now that P₀(τ₁ < ∞) = 1, for other points the proof is similar. Observe firstly that by the previous result and by symmetry, for any a and b:

$$P_{\frac{a+b}{2}}(τ_a \lt τ_b) = \frac{1}{2}$$

Hence P₀(τ₋₁ < τ₁) = 1/2, P₋₁(τ₋₃ < τ₁) = 1/2, P₋₃(τ₋₇ < τ₁) = 1/2, etc. Consider now P₀(τ_{-(2ⁿ-1)} < τ₁). Since the paths of Brownian motion are continuous, to reach -(2ⁿ-1) the path must reach -1 first, then it must go from -1 to -3, etc. Hence we obtain:

$$P₀(τ_{-(2ⁿ-1)} \lt τ₁) = P₀(τ₋₁ \lt τ₁) P₋₁(τ₋₃ \lt τ₁) \ldots P_{-(2^{n-1}-1)}(τ_{-(2ⁿ-1)} \lt τ₁) = \frac{1}{2ⁿ}$$

If Aₙ denotes the event that Brownian motion hits -(2ⁿ-1) before it hits 1, then we showed that P(Aₙ) = 2⁻ⁿ. Notice that Aₙ ⊂ A_{n-1}, as if Brownian motion hits -(2ⁿ-1) before 1, it also hits the points bigger than -(2ⁿ-1). Thus:

$$\bigcap_{i=1}^n A_i = A_n$$

and:

$$P\left(\bigcap_{i=1}^∞ A_i\right) = \lim_{n \to ∞} P(A_n) = \lim_{n \to ∞} 2^{-n} = 0$$

This implies that:

$$P\left(\bigcup_{n=1}^∞ A_n^c\right) = 1$$

In other words, with probability 1, one of the events complementary to Aₙ occurs, that is, there is n such that Brownian motion hits 1 before it hits -(2ⁿ-1). This implies that P₀(τ₁ < ∞) = 1.

### Maximum and Minimum of Brownian Motion

In this section we establish the distribution of the maximum and the minimum of Brownian motion on [0, t]:

$$M(t) = \max_{0 \le s \le t} W(s), \qquad m(t) = \min_{0 \le s \le t} W(s).$$

as well as the distribution of the first hitting (passage) time of x, τₓ = inf{t > 0: W(t) = x}.

**Theorem 7.14**: For any x > 0:

$$P₀(M(t) ≥ x) = 2P₀(W(t) ≥ x) = 2\left(1 - Φ\left(\frac{x}{\sqrt{t}}\right)\right)$$

where Φ(x) stands for the standard Normal distribution function.

**Proof**: Notice that the events {M(t) ≥ x} and {τₓ ≤ t} are the same: if the maximum at time t is at least x then by continuity Brownian motion takes the value x at some s ≤ t, and conversely if it takes value x by time t then the maximum is at least x. Now since W(t) ≥ x ⟹ M(t) ≥ x:

$$P(W(t) ≥ x) = P(W(t) ≥ x,\ τₓ ≤ t) = P(τₓ ≤ t,\ W(t) - W(τₓ) ≥ 0),$$

using W(τₓ) = x on the event {τₓ ≤ t}. By Theorem 7.13, τₓ < ∞ almost surely, and by the strong Markov property the process W̃(s) := W(τₓ + s) − W(τₓ), s ≥ 0, is itself a Brownian motion, independent of ℱ_{τₓ}. Therefore, conditional on τₓ ≤ t, the random variable W̃(t − τₓ) is symmetric about 0, so:

$$P(W(t) ≥ x) = P(τₓ ≤ t,\ W̃(t - τₓ) ≥ 0) = \tfrac{1}{2}\\,P(τₓ ≤ t).$$

Hence P(τₓ ≤ t) = 2 P(W(t) ≥ x), which equals P(M(t) ≥ x).

**Theorem 7.15 (Reflection Principle)**: For any x > 0:

$$P₀(τₓ ≤ t) = 2P₀(W(t) ≥ x) = 2\left(1 - Φ\left(\frac{x}{\sqrt{t}}\right)\right)$$

**Proof**: We have, from the previous theorem, P₀(M(t) ≥ x, W(t) ≤ x) = P₀(W(t) ≥ x). Moreover, {M(t) ≥ x, W(t) ≥ x} = {W(t) ≥ x}. Hence:

$$P₀(M(t) ≥ x) = P₀(M(t) ≥ x, W(t) ≤ x) + P₀(M(t) ≥ x, W(t) ≥ x) = 2P₀(W(t) ≥ x)$$

**Geometric interpretation**: The reflection principle states that if we reflect the Brownian motion path about the horizontal line y = x after the first hitting time τₓ, the resulting process is also a Brownian motion. This symmetry implies that paths that hit level x and end below x are equally likely as paths that hit level x and end above x.

### Distribution of Hitting Times

τₓ is finite by Theorem 7.13. The result below gives the distribution of τₓ and establishes that τₓ has infinite mean.

**Theorem 7.16**: For any x ≠ 0, the probability density of τₓ on (0, ∞) is given by:

$$f_{τₓ}(t) = \frac{|x|}{\sqrt{2π}}\\,t^{-3/2}\\,e^{-x²/(2t)},\quad t \gt 0,$$

which is the Inverse Gamma density with shape 1/2 and scale x²/2. Moreover, E₀[τₓ] = +∞.

**Proof**: Take x > 0. The events {M(t) ≥ x} and {τₓ ≤ t} are the same, so that:

$$P(τₓ ≤ t) = P(M(t) ≥ x) = 2P(W(t) ≥ x) = \int_x^∞ \sqrt{\frac{2}{πt}} e^{-y²/(2t)} dy$$

The formula for the density is obtained by differentiation after a change of variables u = y/√t in the integral:

$$f_{τₓ}(t) = \frac{d}{dt} P(τₓ ≤ t) = \frac{x}{\sqrt{2π}} t^{-3/2} e^{-x²/(2t)}$$

Finally, the expected value is infinite:

$$E₀[τₓ] = \frac{|x|}{\sqrt{2π}} \int_0^∞ t^{-1/2} e^{-x²/(2t)} dt = ∞$$

since t^{-1/2}e^{-x²/(2t)} ~ 1/√t as t → ∞, and the integral ∫₁^∞ 1/√t dt diverges.

**Remark (Recurrence)**: Theorem 7.16 captures the **recurrence property** of Brownian motion: every level x ≠ 0 is visited with probability one (P(τₓ < ∞) = 1), but the expected time to do so is infinite. This seemingly paradoxical result reflects the highly irregular nature of Brownian motion paths.

### Example (Concrete Application)

**Worked Example**: Computing hitting probabilities

What is P(τ₁ ≤ 2) for a Brownian motion?

P(τ₁ ≤ 2) = 2P(W(2) ≥ 1) = 2(1 - Φ(1/√2)) = 2(1 - Φ(0.707)) ≈ 2(1 - 0.76) = 0.48

**Worked Example**: Distribution of maximum

What is the probability that the maximum of Brownian motion over [0, 1] exceeds 2?

P₀(M(1) ≥ 2) = 2P₀(W(1) ≥ 2) = 2(1 - Φ(2)) = 2(1 - 0.977) = 0.046

**Worked Example**: Time to hit a level

What is the expected time for Brownian motion to hit level 1?

E₀[τ₁] = +∞ (by Theorem 7.16)

**Try It**: For $a \gt 0$, show that $P(\tau_a \le t) = 2\bigl(1 - \Phi(a/\sqrt{t})\bigr)$. (For $a \lt 0$, apply the same formula to $|a|$ via the $W \leftrightarrow -W$ symmetry.)

### Financial Application

**Real-world usage**: Barrier options and risk management

Let's price a real barrier option using the reflection principle.

**Scenario**: Down-and-out call option on Tesla (TSLA)
- Current stock price: S(0) = USD 200
- Strike price: K = USD 210
- Barrier level: B = USD 180
- Time to expiration: T = 0.5 years (6 months)
- Volatility: σ = 50% (Tesla is volatile!)
- Risk-free rate: r = 4%

**The option payoff**:
```
If min{S(t): 0 ≤ t ≤ T} > $180:  Pay (S(T) - 210)⁺
If min{S(t): 0 ≤ t ≤ T} ≤ $180:  Pay $0 (knocked out)
```

The option becomes worthless if the stock ever hits the barrier USD 180.

**Step 1: Convert to a Brownian-with-drift problem**

Let

$$X(t) = \frac{\ln S(t) - \ln S(0)}{\sigma} = mt + W(t), \quad m = \frac{r - \tfrac{1}{2}\sigma^2}{\sigma}.$$

The down barrier $B$ corresponds to the level

$$b = \frac{\ln(B/S(0))}{\sigma}, \quad \text{and survival is } \min_{0\le t\le T} X(t) \gt b.$$

Numerically: S(0)=200, B=180, σ=0.5, r=0.04, T=0.5 ⇒ m = -0.17, b = ln(0.9)/0.5 ≈ -0.2107.

**Step 2: Apply reflection principle for Brownian motion with drift**

We need $P(\min_{0 \le t \le T} X(t) \gt b)$, with $b \lt 0$. Note that $\min X(t) \gt b \iff \max(-X(t)) \lt -b$, and $-X(t) = -mt - W(t)$. Since $-W$ is itself a Brownian motion (call it $W$ again, by symmetry of distributions), set $Y(t) := -mt + W(t)$ and $a := -b \gt 0$. Then $P(\text{survival}) = P(\max_{0 \le t \le T} Y(t) \le a)$, and standard reflection-with-drift gives:

$$P\big(\max_{0\le s\le T} Y(s) \le a\big) = \Phi\left(\frac{a + mT}{\sqrt{T}}\right) - e^{-2 m a}\\,\Phi\left(\frac{-a + mT}{\sqrt{T}}\right), \quad a \gt 0.$$

Here a = -b > 0. Plugging numbers (a ≈ 0.2107, m = -0.17, T = 0.5) gives:

$$P(\text{survival}) \approx \Phi(0.1778) - e^{-2 m a}\\,\Phi(-0.4184) \approx 0.5704 - 1.0743\times 0.3375 \approx 0.208.$$

**The result**: About 20.8% chance the option survives; roughly 79.2% probability it gets knocked out.

**Why this matters**:
- **Cheaper than vanilla**: This down-and-out call is much cheaper than a regular call because it often gets knocked out
- **Hedging challenges**: As the stock approaches USD 180, delta and gamma explode (the option is very sensitive)
- **Model risk**: This calculation assumes continuous monitoring and no jumps—real markets have both

> **🎯 Practical Application: Structured Products**  
> Retail structured products often use barrier options to enhance yield:
> 
> **Example**: "Enhanced return note" on S&P 500
> - Maturity: 1 year
> - Barrier: 20% below current level
> - Payoff: 12% if barrier not hit, 0% if barrier hit
> 
> Using reflection principle:
> - P(survival) = 1 - 2Φ(-0.20/(σ√T)) ≈ 1 - 2Φ(-1.33) ≈ 82% (for σ=15%)
> - Expected return: 0.82 × 12% + 0.18 × 0% = 9.84%
> 
> Banks sell these because the expected return (9.84%) is higher than risk-free rate (say 4%), but investors face significant downside risk.

**Real-world complications**:
1. **Discrete monitoring**: Real barriers checked daily/hourly, not continuously
   - Discrete monitoring reduces knock-out probability
   - Continuity correction (rule of thumb): price the continuously monitored formula using an adjusted barrier  
     $B_{\text{adj}} = B\\,\exp(\pm 0.5826\\,\sigma\sqrt{\Delta t})$ where $\Delta t$ is the monitoring interval (sign depends on up/down barrier and knock-in/knock-out convention)

2. **Rebates**: Some knock-out options pay a small rebate if knocked out
   - Sweetens the deal for buyers
   - Changes valuation formula

3. **Multiple barriers**: Double barrier options (upper and lower)
   - Used in range accrual notes
   - Requires more sophisticated analysis

4. **Path-dependent**: Unlike vanilla options, history matters
   - Cannot use simple binomial trees
   - Need Monte Carlo or PDE methods (but reflection principle gives exact formula!)

**Credit risk application**: 

First passage times also model default risk. In a simplified **structural** setup, firm value is modeled as a diffusion and default is triggered when the firm value hits a barrier from above (a **first-passage-time** model, often attributed to Black–Cox rather than the original Merton-at-maturity setup).

For example, if $V_t$ follows a geometric Brownian motion and default occurs when $V_t$ hits a debt barrier $D$, then in log space default is a hitting event for a Brownian motion with drift. In the driftless-log special case (so $\log V_t$ is a Brownian motion with volatility $\sigma$), the reflection principle gives

$$P(\tau_D \le T)=2\left(1-\Phi\left(\frac{\ln(V_0/D)}{\sigma\sqrt{T}}\right)\right).$$

With nonzero drift, the hitting probability includes an additional exponential term; see the references on first-passage times for Brownian motion with drift.

### Joint Distribution of Brownian Motion and its Maximum

An important application of the reflection principle is computing the joint distribution of W(t) and M(t).

**Theorem 7.17**: The joint distribution of (W(t), M(t)) has the density:

$$f_{W,M}(x, y) = \sqrt{\frac{2}{\pi}}\\,\frac{2y - x}{t^{3/2}}\\, e^{-(2y-x)^2/(2t)}, \qquad \text{for } y \ge 0,\ x \le y.$$

**Proof sketch**: For y > 0 and y > x, let Ŵ(t) be W(t) reflected at τᵧ. Using the reflection principle:

$$P(W(t) ≤ x, M(t) ≥ y) = P(τᵧ ≤ t, W(t) ≤ x)$$

Since {M(t) ≥ y} = {τᵧ ≤ t}, and on {τᵧ ≤ t}, Ŵ(t) = 2y - W(t):

$$P(W(t) ≤ x, M(t) ≥ y) = P(τᵧ ≤ t, Ŵ(t) ≥ 2y - x) = P(W(t) ≥ 2y - x)$$

Since y - x > 0 and {W(t) ≥ 2y - x} ⊂ {τᵧ ≤ t}, we have:

$$P(W(t) ≤ x, M(t) ≥ y) = 1 - Φ\left(\frac{2y-x}{\sqrt{t}}\right)$$

The density is obtained by differentiation with respect to x and y.

**Remark 7.18**: An interesting consequence is that |W(t)| and M(t) - W(t) have the same distribution. Both are Markov processes with transition density pₜ(x, y) + pₜ(x, -y), where pₜ(x, y) = (1/√(2πt))e^{-(y-x)²/(2t)} is the Brownian motion transition density.

### Connection to Option Pricing

The reflection principle and joint distributions are fundamental to pricing barrier options. In the **driftless-log** case where $\ln(S(t)/S(0)) = \sigma W(t)$ (no drift), the probability that the stock price hits a barrier $B$ before time $T$ reduces to a hitting probability for $W$:

$$P\Bigl(\max_{0 \le s \le T} S(s) \ge B\Bigr) = P\Bigl(\max_{0 \le s \le T} W(s) \ge \tfrac{1}{\sigma}\ln(B/S(0))\Bigr).$$

(With drift, an extra exponential term appears — see the down-and-out option example above.)

This can be computed using the reflection principle. The joint distribution of (S(T), M(T)) is essential for pricing:
- **Knock-out options**: Pay off only if the maximum stays below a barrier
- **Knock-in options**: Pay off only if the maximum exceeds a barrier
- **Lookback options**: Payoff depends on the maximum (or minimum) price attained

**Remark 7.19**: Joint distributions given above are used extensively in pricing exotic barrier options. The analytical formulas derived from the reflection principle provide exact pricing results, avoiding the need for Monte Carlo simulation in many cases.

### Common Pitfalls

**⚠️ Watch out for**: 
- The closed-form $P(M(t) \ge a) = 2P(W(t) \ge a)$ assumes $a \gt 0$ and BM started at 0; for $a \lt 0$ use the symmetry $W \stackrel{d}{=} -W$ and apply the formula to $-a$ on the minimum.
- Don't confuse first passage time with last passage time.
- Remember that $\tau_a$ is a stopping time, not a fixed time.
- The hitting time has infinite expectation (for $a \ne 0$), which is counterintuitive.
- The reflection principle is what makes barrier option pricing tractable in closed form.

---

### 🎯 Interview Checkpoint — Section 7.5: First Passage Times and Reflection Principle

**Quick Questions** (2-3 minutes each):
1. **Recall**: State the distribution of P(max₀≤s≤t W(s) ≥ a) for a > 0.
2. **Concept**: Explain the reflection principle in one sentence.
3. **Application**: How are first passage times used in pricing barrier options?

**Whiteboard Challenge** (5-7 minutes):
- Derive P(max₀≤s≤t W(s) ≥ a) = 2P(W(t) ≥ a) using the reflection principle.
- Hint: Condition on paths that hit level a, then reflect the portion after hitting.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 7.6: Simulating Brownian Motion in Practice

### The Problem (Motivation)

Here's the question every quant must answer on day one: "How do I actually simulate Brownian motion on a computer?" You've learned the beautiful mathematical theory—independent increments, continuous paths, quadratic variation. But when you open Python and need to generate 10,000 Monte Carlo paths for pricing an exotic option, theory alone won't help you.

The disconnect is real: mathematical Brownian motion is a continuous-time process with uncountably infinite sample points. Your computer has finite memory and operates in discrete time. How do you bridge this gap without destroying the essential properties that make Brownian motion useful?

**Why this matters profoundly**: Virtually every derivative pricing model—Black-Scholes, Heston, SABR—requires simulating Brownian motion. Get the simulation wrong, and every price you compute is garbage. Your options are mispriced, your hedges are wrong, your risk metrics are misleading. This isn't academic—it's the foundation of production pricing systems.

The core challenge: discretization. You can't simulate every instant of time, so you pick a time step Δt. But what should Δt be? Too large, and you lose accuracy (discretization error dominates). Too small, and simulation becomes prohibitively slow. The key is understanding the √Δt scaling.

### The Mathematics (Discrete-Time Approximation)

**Euler-Maruyama discretization for Brownian motion**:

For time step Δt and time grid t₀, t₁, ..., tₙ with tᵢ = i·Δt:

$$W(t_{i+1}) = W(t_i) + \sqrt{\Delta t} \cdot Z_i$$

where $Z_i \sim N(0, 1)$ are independent standard normal random variables.

**Key properties preserved**:
1. **Independent increments**: Each $Z_i$ is independent
2. **Normal distribution**: $W(t_i) \sim N(0, t_i)$ exactly
3. **Quadratic variation**: $\sum (W(t_{i+1}) - W(t_i))^2 \approx T$ as $\Delta t \to 0$

**Why √Δt not Δt?**

This is crucial: Brownian increments scale as √Δt, not Δt. Why?

$$\text{Var}[W(t + \Delta t) - W(t)] = \Delta t$$

Therefore, the standard deviation is √Δt, giving us:

$$\Delta W \sim \sqrt{\Delta t}\\,Z, \qquad Z \sim N(0,1).$$

### Implementation Considerations

**1. Time discretization trade-offs**:
- **Δt too large** (e.g., Δt = 1 year): Discretization error dominates; path-dependent options mispriced
- **Δt too small** (e.g., Δt = 10⁻⁶ for a 1-year horizon → 10⁶ steps per path): Simulation time explodes and floating-point round-off in the cumulative sum can start to matter; the discretization itself, however, only gets *more* accurate.
- **Sweet spot**: Δt = T/1000 to T/10000 for most applications (e.g., 1-year option → 250-2500 steps)

**2. Random number generation quality**:
- **DO NOT USE**: Simple linear congruential generators (LCGs)—they have terrible high-dimensional correlation
- **USE INSTEAD**: Mersenne Twister (Python default), PCG, or crypto-quality RNGs
- **Why it matters**: Bad RNGs create spurious correlations across paths, biasing Monte Carlo prices

**3. Brownian bridge for variance reduction**:
- Simulate endpoints W(0) and W(T) first
- Interpolate intermediate points using conditional distribution
- Reduces variance in barrier option pricing (see Chapter 17)

### Code Pattern (Python Production Example)

```python
import numpy as np

def brownian_path(T, n_steps, seed=None):
    """
    Generate a single Brownian motion path.
    
    Parameters:
    -----------
    T : float
        Terminal time (e.g., 1.0 for 1 year)
    n_steps : int
        Number of time steps (e.g., 252 for daily)
    seed : int, optional
        Random seed for reproducibility
        
    Returns:
    --------
    times : ndarray
        Time grid [0, Δt, 2Δt, ..., T]
    W : ndarray
        Brownian motion path W(t) at each time
    """
    if seed is not None:
        np.random.seed(seed)
    
    dt = T / n_steps
    dW = np.sqrt(dt) * np.random.randn(n_steps)
    W = np.concatenate(([0], np.cumsum(dW)))  # Start at 0
    times = np.linspace(0, T, n_steps + 1)
    
    return times, W

# Example usage
times, W = brownian_path(T=1.0, n_steps=252, seed=42)
```

**Vectorized multi-path generation** (for Monte Carlo):

```python
def brownian_paths(T, n_steps, n_paths, seed=None):
    """
    Generate multiple independent Brownian motion paths.
    
    Returns:
    --------
    times : ndarray, shape (n_steps + 1,)
    W : ndarray, shape (n_paths, n_steps + 1)
        Each row is an independent Brownian path
    """
    if seed is not None:
        np.random.seed(seed)
    
    dt = T / n_steps
    dW = np.sqrt(dt) * np.random.randn(n_paths, n_steps)
    W = np.concatenate(
        (np.zeros((n_paths, 1)), np.cumsum(dW, axis=1)), 
        axis=1
    )
    times = np.linspace(0, T, n_steps + 1)
    
    return times, W
```

### Common Pitfalls

**⚠️ Watch out for**:

1. **Forgetting √Δt scaling** → Wrong variance
   - **Symptom**: Simulated paths have variance ≈ (Δt)² instead of Δt
   - **Fix**: Use `np.sqrt(dt) * Z`, not `dt * Z`

2. **Using correlated RNG** → Non-independent increments
   - **Symptom**: Paths look "too smooth" or systematically biased
   - **Fix**: Use high-quality RNG (Mersenne Twister, not simple LCG)

3. **Time step too large** → Discretization error dominates
   - **Symptom**: Barrier option prices wrong by 5-10%
   - **Fix**: Increase n_steps until prices converge (e.g., 1000-10000 steps)

4. **Starting at W(0) ≠ 0**
   - **Symptom**: Inconsistent with Brownian motion definition
   - **Fix**: Always initialize with `W[0] = 0` or adjust for drift

### Validation Checks (Production Quality Assurance)

Before trusting your simulation in production, validate these properties:

**1. Variance check**: E[W²(T)] ≈ T

```python
# Empirical validation
times, W = brownian_paths(T=1.0, n_steps=1000, n_paths=10000)
empirical_var = np.mean(W[:, -1]**2)
print(f"Empirical variance: {empirical_var:.4f}, Expected: 1.0")
# Should be within ±2% for 10k paths
```

**2. Distribution check**: W(T)/√T ~ N(0,1)

```python
from scipy.stats import normaltest

normalized = W[:, -1] / np.sqrt(T)
stat, p_value = normaltest(normalized)
print(f"Normality test p-value: {p_value:.4f}")
# p > 0.05 → consistent with normal distribution
```

**3. Independence check**: Cov(ΔW_i, ΔW_j) ≈ 0 for i ≠ j

```python
increments = np.diff(W, axis=1)
cov_matrix = np.cov(increments.T)
off_diag_mean = (np.sum(np.abs(cov_matrix)) - np.trace(np.abs(cov_matrix))) / (n_steps * (n_steps - 1))
print(f"Mean off-diagonal |covariance|: {off_diag_mean:.6f}")
# Should be < 0.01 for good independence
```

### Connection to Option Pricing

**Real-world usage**: This simulation is the foundation of Monte Carlo pricing (see Chapter 17).

For pricing a European call option C = e^{-rT} E[(S(T) - K)^+]:

1. Simulate Brownian motion paths under the risk-neutral measure: $W^{\ast}(0), W^{\ast}(\Delta t), \ldots, W^{\ast}(T)$.
2. Compute stock paths with **risk-neutral drift** $r$ (not the physical drift $\mu$): $S(t) = S(0)\exp\bigl((r - \tfrac{1}{2}\sigma^2)t + \sigma W^{\ast}(t)\bigr)$.
3. Calculate the payoff $\max(S(T) - K, 0)$ for each path.
4. Average and discount: $C \approx e^{-rT}\\,(1/N)\sum \text{payoffs}$.

**Production considerations**:
- **Variance reduction**: Antithetic variates (use both W and -W)
- **Importance sampling**: Bias paths toward in-the-money region
- **Quasi-random numbers**: Sobol sequences for better convergence

→ See [Ch 17: Finite Difference Methods & Advanced Monte Carlo](ch17_finite_difference_methods_advanced_monte_carlo.md) for advanced simulation techniques and variance reduction.

### Common Pitfalls

**⚠️ Watch out for**: 
- Don't confuse Δt with √Δt in the discretization scheme
- Remember to use high-quality random number generators
- Validate simulation properties (variance, distribution, independence) before production use

---

### 🎯 Interview Checkpoint — Section 7.6: Simulating Brownian Motion in Practice

**Quick Questions** (2-3 minutes each):
1. **Recall**: What is the discrete-time approximation for Brownian motion? Why √Δt not Δt?
2. **Concept**: What are three validation checks you should perform on simulated Brownian paths?
3. **Application**: How does time step Δt affect discretization error and simulation speed?

**Coding Challenge** (10 minutes):
- Implement `brownian_paths(T, n_steps, n_paths)` that generates multiple independent Brownian motion paths.
- Validate that empirical variance ≈ T and that W(T)/√T ~ N(0,1).
- Hint: Use `np.random.randn()` and cumulative sum with proper √Δt scaling.

**Self-Check**: Can you implement and validate Brownian motion simulation confidently? If not, review this section before moving on.

---

## Summary

### Core Concepts

- ✅ **Brownian motion** is defined by four properties: starts at 0, independent increments, normal increments, continuous paths
- ✅ **Gaussian process characterization**: Brownian motion is the unique Gaussian process with zero mean and covariance function min(t, s)
- ✅ **Path properties** are remarkable: continuous but nowhere differentiable, unbounded variation, non-monotone, with modulus of continuity ~√(δ log(1/δ))

### Quadratic Variation - The Foundation of Stochastic Calculus

- ✅ **Quadratic variation** QV_t = t is the key insight that distinguishes stochastic from ordinary calculus
- ✅ **Why it matters**: This deterministic quadratic variation (even though each path is random) leads to the extra ½σ²f'' term in Itô's lemma
- ✅ **Heuristic**: Since increments are ~√Δt, squared increments are ~Δt, and these don't vanish in the limit

### Martingale Properties - Essential for Finance

- ✅ **Three key martingales**: $W(t)$, $W^2(t) - t$, and $e^{uW(t) - tu^2/2}$
- ✅ **Lévy's characterization**: A continuous martingale X(t) with X(0) = 0 and X²(t) − t also a martingale must be Brownian motion
- ✅ **Financial significance**: The martingale property is the foundation of risk-neutral pricing

### First Passage Times and Reflection Principle

- ✅ **Reflection principle** provides elegant solutions to hitting time problems and barrier option pricing
- ✅ **Joint distributions**: The joint density of (W(t), M(t)) enables exact pricing of exotic options
- ✅ **Recurrence property**: P(τₓ < ∞) = 1 but E[τₓ] = ∞ - every level is hit eventually, but it takes infinite expected time

**Next:** [Chapter 8: Stochastic Integration →](ch08_stochastic_integration.md)

---

<a id="quick-reference-card-chapter-7-brownian-motion-path-properties"></a>
## 📋 Quick Reference Card — Chapter 7: Brownian Motion & Path Properties

### 🎯 Five Must-Knows

1. **Definition**: $W_t$ is Brownian motion if: (1) $W_0 = 0$, (2) independent increments, (3) $W_t - W_s \sim N(0, t-s)$, (4) continuous paths  
   The fundamental building block of stochastic calculus; models pure randomness → See [§7.1](#section-7-1-definition-and-construction-8-pages)

2. **Quadratic Variation**: $QV_T = T$ (non-zero!), while total variation is infinite  
   Key property enabling Itô calculus; explains the $\frac{1}{2}\sigma^2$ term in Black-Scholes → See [§7.3](#section-7-3-quadratic-variation-of-brownian-motion-15-pages)

3. **Nowhere Differentiable**: $W_t$ is continuous everywhere but differentiable nowhere (a.s.)  
   Classical calculus fails; need stochastic calculus for integration and differentiation → See [§7.2](#section-7-2-path-properties-10-pages)

4. **Martingale Property**: $\mathbb{E}[W_t | \mathcal{F}_s] = W_s$ and $W_t^2 - t$ is also a martingale  
   BM is the canonical continuous martingale; foundation of risk-neutral pricing → See [§7.4](#section-7-4-martingale-properties-8-pages)

5. **Reflection Principle**: $P(\max_{0 \le s \le t} W_s \ge a) = 2P(W_t \ge a)$ for $a \gt 0$  
   Elegant symmetry for first passage times; enables exact barrier option pricing → See [§7.5](#section-7-5-first-passage-times-and-reflection-principle-8-pag)

---

### ⚠️ Three Common Pitfalls

1. **Thinking BM is differentiable somewhere**: It's continuous but nowhere differentiable (a.s.)  
   → **Fix**: Use $dW_t$ notation (stochastic differential), not $dW/dt$

2. **Confusing $(dW_t)^2 = dt$ with $(dW_t) = \sqrt{dt}$**: First is quadratic variation, second is wrong  
   → **Fix**: $(dW_t)^2 = dt$ in Itô calculus; don't take square roots of differentials

3. **Assuming increments over overlapping intervals are independent**: Only *non-overlapping* increments are independent  
   → **Fix**: $W_t - W_s$ and $W_u - W_v$ are independent only if $[s,t] \cap [u,v] = \emptyset$

---

### 💡 Three Interview Questions

1. **What are the defining properties of Brownian motion?**  
   **Answer**: (1) $W_0 = 0$, (2) independent increments, (3) $W_t - W_s \sim N(0, t-s)$, (4) continuous paths. These four properties uniquely characterize Brownian motion.

2. **Why is Brownian motion not differentiable?**  
   **Answer**: BM has infinite total variation, so $dW_t/dt$ would be infinite a.s. The paths are too rough—zooming in reveals more randomness, not smoothness. This is why we need stochastic calculus.

3. **What is the quadratic variation of Brownian motion and why does it matter?**  
   **Answer**: $[W, W]_T = T$ (non-zero, unlike smooth functions). This non-zero quadratic variation is the foundation of Itô calculus and explains the second-order correction term in Itô's lemma.

---

### ✓ Two Production Checks

1. **Increment Normality**: For simulated paths, verify $W_t - W_s \sim N(0, t-s)$ using K-S test  
   Deviations indicate incorrect random number generation or drift

2. **Quadratic Variation Convergence**: Compute $\sum_{i=1}^{n} [W(t_i) - W(t_{i-1})]^2$ for fine partition of $[0,T]$  
   Should converge to $T$ (within 2-3% for $n \geq 1000$)

---

### 🔗 Related Chapters

- [Ch 1: Calculus Review](ch01_calculus_review_functions.md) — Quadratic variation preview; why classical calculus fails for BM
- [Ch 8: Stochastic Integration](ch08_stochastic_integration.md) — Defines $\int H_t dW_t$ using BM path properties
- [Ch 9: Itô's Lemma](ch09_ito_lemma_applications.md) — The $\frac{1}{2}\sigma^2$ term comes from $QV_t = t$

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- *Introduction to Stochastic Calculus with Applications* — Brownian motion as a Gaussian process; maxima/hitting times; quadratic variation.
- Lawler, *Stochastic Calculus: An Introduction* — reflection principle and first passage times; strong Markov property.
- *Stochastic Calculus: An Introduction Through Theory and Exercises* — Lévy modulus of continuity; passage times for Brownian motion with drift (via Girsanov).
- Brandimarte, *Numerical Methods in Finance and Economics* — discretely monitored barrier options and the 0.5826·σ·√Δt continuity correction.
- *The Volatility Surface: A Practitioner’s Guide* — practical treatment of discrete monitoring adjustments (Broadie–Glasserman–Kou style corrections).

---

## Exercises

### Section 7.1: Definition and Basic Properties

**Exercise 7.1** (Basic Properties)  
Let W(t) be a standard Brownian motion starting at W(0) = 0.
(a) Compute E[W(3)W(5)].
(b) Find Cov(W(2), W(5) - W(3)).
(c) Show that W(t) - W(s) is independent of W(u) for all u ≤ s < t.

**Exercise 7.2** (Transformations of Brownian Motion)  
For each of the following processes, determine whether it is a Brownian motion:
(a) X(t) = -W(t)
(b) Y(t) = W(t+1) - W(1)
(c) Z(t) = 2W(t/4)
(d) V(t) = W(2t) - W(t)

*Hint: Check all four defining properties.*

**Exercise 7.3** (Transition Densities)  
Let W(t) be Brownian motion with W(0) = 2.
(a) What is the distribution of W(3)?
(b) What is P(W(3) > 5 | W(1) = 3)?
(c) Compute E[W(4) | W(2) = 1, W(1) = 0].

**Exercise 7.4** (Joint Distributions)  
Let W(t) be standard Brownian motion. Find:
(a) The joint distribution of (W(1), W(2), W(3))
(b) P(W(1) ≤ 1, W(2) ≤ 2)
(c) P(W(1) ≤ 0, W(2) ≤ 0, W(3) ≤ 0)

*Hint: For (c), use independent increments and symmetry.*

### Section 7.2: Path Properties

**Exercise 7.5** (Nowhere Differentiability)  
Consider the difference quotient [W(t+h) - W(t)]/h.
(a) What is the distribution of this quotient?
(b) Show that P(|[W(t+h) - W(t)]/h| > K) → 1 as h → 0 for any fixed K > 0.
(c) Explain why this proves W(t) is not differentiable at t.

**Exercise 7.6** (Lévy's Modulus of Continuity)  
Recall that Lévy's theorem states w(δ) ≈ √(2δ log(1/δ)) for small δ.
(a) Compute w(0.01) and w(0.0001).
(b) Show that w(δ)/√δ → ∞ as δ → 0⁺.
(c) Explain why this implies Brownian motion is not Hölder continuous with exponent γ ≥ 1/2.

**Exercise 7.7** (Total vs Quadratic Variation)  
Let f(t) = t² on [0, 1].
(a) Compute the total variation V₀¹f.
(b) Compute the quadratic variation [f, f]₁.
(c) Compare with Brownian motion: why does BM have infinite total variation but finite quadratic variation?

### Section 7.3: Quadratic Variation

**Exercise 7.8** (Computing Quadratic Variation)  
Let W(t) be Brownian motion and consider the partition Πₙ = {0, 1/n, 2/n, ..., 1}.
(a) Write out the quadratic variation sum Tₙ = Σᵢ₌₁ⁿ (W(i/n) - W((i-1)/n))².
(b) Compute E[Tₙ] and Var(Tₙ).
(c) Show that Var(Tₙ) → 0 as n → ∞.

**Exercise 7.9** (Why (dW)² = dt)  
(a) For small Δt, explain why ΔW ≈ √Δt in magnitude.
(b) Show that E[(ΔW)²] = Δt exactly.
(c) Compute Var[(ΔW)²] and show it's O((Δt)²).
(d) Explain why this means (dW)² = dt in the limit.

**Exercise 7.10** (Quadratic Variation of Functions of BM)  
Let W(t) be Brownian motion.
(a) Find the quadratic variation of X(t) = 2W(t).
(b) Find the quadratic variation of Y(t) = W(t) + t.
(c) Find the quadratic variation of Z(t) = W²(t).

*Hint: For (c), you'll need Itô's lemma from Chapter 9 or use the definition directly.*

**Exercise 7.11** (Cross-Quadratic Variation)  
Let W₁(t) and W₂(t) be independent Brownian motions.
(a) Define the cross-quadratic variation [W₁, W₂]ₜ = lim Σᵢ (W₁(tᵢ) - W₁(tᵢ₋₁))(W₂(tᵢ) - W₂(tᵢ₋₁)).
(b) Show that [W₁, W₂]ₜ = 0.
(c) What if W₂(t) = ρW₁(t) + √(1-ρ²)W₃(t) where W₃ is independent of W₁?

### Section 7.4: Martingale Properties

**Exercise 7.12** (Verifying Martingale Properties)  
Let W(t) be Brownian motion. Verify the martingale property for:
(a) M₁(t) = W(t)
(b) M₂(t) = W²(t) - t
(c) M₃(t) = W³(t) - 3tW(t)

**Exercise 7.13** (Exponential Martingale Applications)  
For the exponential martingale M(t) = exp(θW(t) - θ²t/2):
(a) Verify that E[M(t)] = 1 for all t.
(b) Compute E[exp(θW(t))] using the martingale property.
(c) Show that M(t) can be used to compute P(W(T) ≥ a) by choosing θ appropriately.

**Exercise 7.14** (Optional Stopping)  
Let τ = inf{t : W(t) = 2 or W(t) = -1} be a stopping time.
(a) Show that E[τ] < ∞ using Theorem 7.12.
(b) Use the martingale property to find E[W(τ)].
(c) Use the W²(t) - t martingale to find E[W²(τ)].
(d) Solve for E[τ] using your results from (b) and (c).

**Exercise 7.15** (Lévy's Characterization)  
Suppose X(t) is a continuous martingale with X(0) = 0 and [X, X]ₜ = t.
(a) Show that X(t) has the same finite-dimensional distributions as Brownian motion.
(b) Why is this a powerful characterization?
(c) Give an example where you might use this to prove something is Brownian motion.

### Section 7.5: First Passage Times and Reflection Principle

**Exercise 7.16** (First Passage Time Calculations)  
Let τₐ = inf{t : W(t) = a} for a > 0.
(a) Compute P(τ₂ ≤ 4).
(b) Find the median of τ₁ (the time t such that P(τ₁ ≤ t) = 1/2).
(c) Verify numerically that E[τₐ] = ∞ by computing ∫₀^M f_{τₐ}(t)dt for large M.

**Exercise 7.17** (Reflection Principle Application)  
Use the reflection principle to find:
(a) P(max₀≤s≤1 W(s) ≥ 1.5)
(b) P(min₀≤s≤1 W(s) ≤ -1)
(c) P(max₀≤s≤1 W(s) ≥ 2, W(1) ≤ 1)

**Exercise 7.18** (Maximum and Minimum)  
Let M(t) = max₀≤s≤t W(s) and m(t) = min₀≤s≤t W(s).
(a) Find the distribution of M(1) - W(1).
(b) Show that M(t) and -m(t) have the same distribution.
(c) Compute E[M(1)] using the density from Theorem 7.14.

### Financial Applications

**Exercise 7.19** (Stock Price Probabilities)  
A stock follows S(t) = 100exp(0.08t + 0.20W(t)).
(a) What is P(S(1) > 110)?
(b) What is P(S(1) > 110 | S(0.5) = 105)?
(c) Find the 95th percentile of S(1).

**Exercise 7.20** (Down-and-Out Barrier Option)  
Consider a down-and-out call option with:
- Current stock: S(0) = USD 50
- Strike: K = USD 55
- Barrier: B = USD 45
- Maturity: T = 0.25 years
- Volatility: σ = 30%
- Risk-free rate: r = 5%

(a) What is the probability the option survives (barrier not hit)?
(b) How does this compare to a regular call option?
(c) How would your answer change if the barrier were B = USD 40?

**Exercise 7.21** (Realized Volatility Estimation)  
You observe SPY returns at 5-minute intervals over one trading day (78 observations).
(a) Write the formula for estimating daily quadratic variation.
(b) If the estimated daily QV is 0.000121, what is the annualized volatility estimate?
(c) Why might this differ from implied volatility from options?

*Hint: Annualize using 252 trading days.*

**Exercise 7.22** (Variance Swap Payoff)  
A variance swap on the S&P 500 has:
- Variance strike: K_var = 0.04 (20% vol)
- Notional: USD 1,000,000 per variance point
- Maturity: 1 month (T = 1/12 years)

(a) If the annualized realized variance over the month is $\sigma^2\_{\text{realized}} = 0.0625$ (i.e. 25% vol), what is the payoff?
(b) Explain why E[realized variance] is related to QV_t.
(c) How would you hedge a short position in this variance swap?

### Advanced Topics

**Exercise 7.23** (Time Inversion)  
Define Y(t) = tW(1/t) for t > 0 and Y(0) = 0.
(a) Show that Y(t) is continuous at t = 0 almost surely.
(b) Verify that Y(t) is also a Brownian motion.
(c) What does this tell you about the behavior of W(t) as t → ∞?

**Exercise 7.24** (Scaling Properties)  
For c > 0, define W^(c)(t) = W(ct)/√c.
(a) Show that W^(c)(t) is Brownian motion.
(b) Use this to prove that W(t)/√t has the N(0, 1) distribution.
(c) Find the distribution of max₀≤s≤T W(s)/√T.

**Exercise 7.25** (Hitting Two Barriers)  
Let a < 0 < b and τ = min{τₐ, τ_b}.
(a) Using martingales, show that P₀(τₐ < τ_b) = b/(b - a).
(b) Compute E₀[τ] using the W²(t) - t martingale.
(c) Verify your formula by setting a = -1, b = 2.

**Exercise 7.26** (Brownian Bridge)  
A Brownian bridge B(t) on [0, 1] is defined as B(t) = W(t) - tW(1).
(a) Show that B(0) = B(1) = 0.
(b) Compute E[B(t)] and Cov(B(s), B(t)).
(c) Is B(t) a martingale?
(d) Where might you encounter Brownian bridges in finance?

### Computational Exercises

**Exercise 7.27** (Path Simulation and Properties)  
Write code to simulate Brownian motion paths and:
(a) Generate 1000 paths up to t = 1 with n = 1000 steps.
(b) For each path, compute the quadratic variation and verify QV_1 ≈ 1.
(c) Plot a histogram of the quadratic variation estimates.
(d) Estimate the variance of your QV estimator and compare to the theoretical value 2/n.

**Exercise 7.28** (First Passage Time Simulation)  
(a) Simulate 10,000 Brownian motion paths and estimate P(τ₂ ≤ 1).
(b) Compare your estimate to the theoretical value 2(1 - Φ(2)).
(c) For paths where τ₂ ≤ 1, record the hitting time and plot a histogram.
(d) Compare the empirical distribution to the theoretical density f_{τ₂}(t).

**Exercise 7.29** (Barrier Option Pricing via Simulation)  
Price a down-and-out call option using Monte Carlo:
- S(0) = 100, K = 105, B = 90, T = 0.5, σ = 0.25, r = 0.04
(a) Simulate the stock price path using geometric Brownian motion.
(b) For each path, check if the barrier was hit.
(c) Compute the discounted payoff for surviving paths.
(d) Compare your Monte Carlo price to the analytical formula using the reflection principle.

**Exercise 7.30** (Realized Volatility Surface)  
Using high-frequency data (if available) or simulated data:
(a) Compute realized volatility at different time scales (1-min, 5-min, 15-min, 1-hour).
(b) Compare the estimates and discuss the effect of microstructure noise.
(c) Plot the "signature plot" of RV vs sampling frequency.
(d) What is the optimal sampling frequency for volatility estimation?

---

**Notes on Exercises:**
- Exercises 7.1-7.7 focus on fundamental properties and path behavior
- Exercises 7.8-7.11 develop quadratic variation intuition (critical for Itô calculus)
- Exercises 7.12-7.15 connect to martingale theory (essential for pricing)
- Exercises 7.16-7.18 apply the reflection principle
- Exercises 7.19-7.22 provide concrete financial applications
- Exercises 7.23-7.26 explore deeper theoretical properties
- Exercises 7.27-7.30 build computational skills

**Difficulty Guide:**
- ⭐ Straightforward (7.1, 7.2, 7.3, 7.16, 7.19)
- ⭐⭐ Moderate (7.4, 7.5, 7.8, 7.9, 7.12, 7.17, 7.20, 7.21, 7.27, 7.28)
- ⭐⭐⭐ Challenging (7.7, 7.10, 7.11, 7.13, 7.14, 7.18, 7.22, 7.25, 7.29)
- ⭐⭐⭐⭐ Advanced (7.15, 7.23, 7.24, 7.26, 7.30)

---

**Cross-References**:
- **Prerequisites**: Ch 1 (variation), Ch 6 (martingales)
- **Used in**: Ch 8 (stochastic integration), Ch 10 (SDEs), Ch 11 (Black-Scholes)
- **Related**: Ch 22 (rigorous proofs), Ch 23 (financial applications)

---

## Solutions

**📚 [Complete Solutions →](../solutions/ch07_solutions_a.md)**

All exercises have detailed solutions with step-by-step derivations, intuitive explanations, and financial applications.
