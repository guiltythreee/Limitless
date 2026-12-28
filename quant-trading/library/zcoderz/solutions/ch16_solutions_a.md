# Chapter 16 Solutions: Feynman-Kac Formula & Computational Pricing

**📖 [← Back to Chapter 16](../chapters/ch16_feynman_kac_computational_pricing.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 16.1: Understanding the Generator](#exercise-16-1)
- [Exercise 16.2: From SDE to PDE (Black-Scholes)](#exercise-16-2)
- [Exercise 16.3: The Feynman-Kac Bridge](#exercise-16-3)
- [Exercise 16.4: Measure Check](#exercise-16-4)
---



## Solution File Organization
- **[Part A: Exercises 16.1-16.4 →](ch16_solutions_a.md)** (This file - Warm-up & Conceptual)
- **[Part B: Exercises 16.5-16.9 →](ch16_solutions_b.md)** (Conceptual Problems)
- **[Part C: Exercises 16.10-16.15 →](ch16_solutions_c.md)** (Computational Problems)
- **[Part D: Exercises 16.16-16.20 →](ch16_solutions_d.md)** (Advanced Problems)

## Navigation
**Back to Chapter**: [Chapter 16: Feynman-Kac Formula & Computational Pricing →](../chapters/ch16_feynman_kac_computational_pricing.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---

## Warm-Up Problems (Building Foundations)

<a id="exercise-16-1"></a>
### Exercise 16.1: Understanding the Generator
**Difficulty**: ★☆☆

**Given**: SDE $dX_t = 2X_t dt + 3X_t dW_t$

**💡 Key Intuition**: The generator $\mathcal{L}$ is like a "recipe" that tells us how any function of our stochastic process evolves over time. Think of it as the mathematical machinery that converts our SDE into a PDE. If the SDE tells us "how the process moves," the generator tells us "how functions of the process change."

**Real-World Analogy**: Imagine tracking the temperature in your house. The temperature itself changes over time (that's the SDE). But you also care about your heating bill (a function of temperature). The generator tells you how your bill changes as the temperature changes!

**Solution**:

**Part (a): Derive the generator $\mathcal{L}$**

Let's build this step by step, from intuition to mathematics.

**Step 1: Why do we need the generator?**

When pricing derivatives, we need to know how the option value $V(X_t, t)$ changes as the underlying process $X_t$ moves. The generator is the tool that captures this relationship. It's the "infinitesimal evolution operator" - it tells us the expected change in any function per unit time.

**Step 2: The general formula**

For any SDE $dX_t = \mu(X_t,t)dt + \sigma(X_t,t)dW_t$, the generator is:

$$\mathcal{L} = \mu(x,t)\frac{\partial}{\partial x} + \frac{1}{2}\sigma^2(x,t)\frac{\partial^2}{\partial x^2}$$

Let's understand each piece:
- **First term** $\mu(x,t)\frac{\partial}{\partial x}$: Captures the **deterministic drift** - how the process moves on average. Think of this as "which direction is the process heading?"
- **Second term** $\frac{1}{2}\sigma^2(x,t)\frac{\partial^2}{\partial x^2}$: Captures the **random diffusion** - how uncertainty affects the evolution. Think of this as "how much does randomness matter?"
- **Why the factor of $\frac{1}{2}$?**: This comes from Itô's lemma and the quadratic variation of Brownian motion!

**Step 3: Apply to our specific SDE**

From $dX_t = 2X_t dt + 3X_t dW_t$, we identify:
- Drift coefficient: $\mu(x,t) = 2x$ 
  - *Interpretation*: The process grows proportionally to its current value - bigger $x$ means faster growth!
- Diffusion coefficient: $\sigma(x,t) = 3x$
  - *Interpretation*: The randomness also scales with the current value - bigger $x$ means more volatility!

**Step 4: Construct the generator**

$$\mathcal{L} = 2x\frac{\partial}{\partial x} + \frac{1}{2}(3x)^2\frac{\partial^2}{\partial x^2} = 2x\frac{\partial}{\partial x} + \frac{9}{2}x^2\frac{\partial^2}{\partial x^2}$$

**✨ Try It Yourself**: What would the generator be if $\sigma(x,t) = 2x$ instead of $3x$? 
<details>
<summary>Click to reveal answer</summary>
$\mathcal{L} = 2x\frac{\partial}{\partial x} + 2x^2\frac{\partial^2}{\partial x^2}$ (the diffusion term becomes $\frac{1}{2}(2x)^2 = 2x^2$)
</details>

**🎯 Practical Application**: This generator would be used to price derivatives on a stock that follows geometric Brownian motion with drift coefficient 2 and volatility coefficient 3 (large unit numbers chosen here for clean arithmetic — not realistic for a stock). In practice, we'd typically see $dS_t = rS_t dt + \sigma S_t dW_t$ where $r$ is the risk-free rate and $\sigma$ is the volatility.

**Part (b): Compute $\mathcal{L}f(x)$ for $f(x) = x^2$**

Now let's see what happens when we apply our generator to a simple function. 

**Why $f(x) = x^2$?** This represents the squared value of our process - think of it as the "energy" or "second moment" of the system. In finance, if $X_t$ is a stock price, $X_t^2$ could represent a power payoff or a variance swap!

**The Calculation**:

$$\mathcal{L}f(x) = 2x \cdot \frac{\partial}{\partial x}(x^2) + \frac{9}{2}x^2 \cdot \frac{\partial^2}{\partial x^2}(x^2)$$

Let's compute the derivatives step by step:
- First derivative: $\frac{\partial}{\partial x}(x^2) = 2x$
- Second derivative: $\frac{\partial^2}{\partial x^2}(x^2) = 2$

Substituting:

$$\mathcal{L}f(x) = 2x \cdot (2x) + \frac{9}{2}x^2 \cdot (2)$$

$$= 4x^2 + 9x^2 = 13x^2$$

**What does this mean? Let's unpack it:**

The generator tells us that $X_t^2$ grows at rate $13x^2$ per unit time. This is the **expected infinitesimal rate of change**!

**Breaking down the contributions**:
- **Drift contribution**: $4x^2$ comes from $\mu(x) \frac{\partial f}{\partial x} = 2x \cdot 2x$
  - This is what we'd get if the process were deterministic: $\frac{d}{dt}(x^2) = 2x \frac{dx}{dt}$
- **Diffusion contribution**: $9x^2$ comes from $\frac{1}{2}\sigma^2(x) \frac{\partial^2 f}{\partial x^2} = \frac{9x^2}{2} \cdot 2$
  - This is the **extra growth** due to randomness! This is pure Itô calculus magic.

**Key Insight**: The stochastic term contributes MORE than the drift term ($9x^2 \\gt 4x^2$)! This is because squaring amplifies the effect of volatility.

**Part (c): Cross-check via Itô's lemma**

Let's verify this using Itô's lemma — this is like double-checking our work by taking a different route to the same destination!

**Why this cross-check matters**: The generator gives us the expected infinitesimal change. Itô's lemma gives us the actual stochastic differential. They should match in the drift term!

**Applying Itô's lemma to $f(X_t) = X_t^2$**:

The general Itô formula for $f(X_t,t)$ when $dX_t = \mu dt + \sigma dW_t$ is:

$$d f(X_t,t) = \left(\frac{\partial f}{\partial t} + \mu\frac{\partial f}{\partial x} + \frac{1}{2}\sigma^2\frac{\partial^2 f}{\partial x^2}\right)dt + \sigma\frac{\partial f}{\partial x}dW_t$$

For our specific case $f(x,t) = x^2$ with $\mu = 2x$, $\sigma = 3x$:

**Step 1: Compute the partial derivatives**
- $\frac{\partial f}{\partial t} = 0$ (no explicit time dependence - $f$ doesn't change with time directly)
- $\frac{\partial f}{\partial x} = 2x$ (first derivative)
- $\frac{\partial^2 f}{\partial x^2} = 2$ (second derivative - constant!)

**Step 2: Substitute into Itô's formula**

$$d(X_t^2) = \left(0 + 2x \cdot 2x + \frac{1}{2}(3x)^2 \cdot 2\right)dt + 3x \cdot 2x \cdot dW_t$$

$$= (4x^2 + 9x^2)dt + 6x^2 dW_t$$

$$= 13x^2 dt + 6x^2 dW_t$$

**Step 3: Extract the expected change**

Taking expectations (recall $\mathbb{E}[dW_t] = 0$):

$$\mathbb{E}[d(X_t^2)] = 13x^2 dt$$

**This matches $\mathcal{L}f(x) = 13x^2$ exactly!** ✅

**The Beautiful Connection**:
- **Generator**: Tells us the expected rate of change = $13x^2$
- **Itô's lemma**: Gives us the full SDE = $13x^2 dt + 6x^2 dW_t$
- **Relationship**: The generator = the drift term in the SDE!

**🎯 Financial Interpretation**: If $X_t$ represents a stock price, then $X_t^2$ could represent:
- A **power option** with payoff proportional to $S^2$
- A **variance swap** position
- A **leveraged position** that amplifies both gains and losses

The positive drift $13x^2$ means this position grows on average, but with **significant volatility** (coefficient $6x^2$ on the Brownian motion term).

**📊 Numerical Example**: If $X_0 = 100$:
- Expected growth rate: $13 \times 100^2 = 130,000$ per unit time
- Volatility: $6 \times 100^2 = 60,000$ times the Brownian motion
- This is a highly volatile position!

**⚠️ Common Mistakes**:
1. **Forgetting the $\frac{1}{2}$ factor**: Students often write $\sigma^2 \frac{\partial^2 f}{\partial x^2}$ instead of $\frac{1}{2}\sigma^2 \frac{\partial^2 f}{\partial x^2}$. This comes from the quadratic variation property and is essential!
2. **Ignoring the stochastic term**: Some students think $\mathcal{L}f = 4x^2$ (just the drift), forgetting the diffusion contribution $9x^2$
3. **Sign errors**: Watch out for signs in the drift vs diffusion terms

**✨ Try It Yourself**: Apply Itô's lemma to $f(x) = x^3$. What is $\mathcal{L}f(x)$?
<details>
<summary>Click to reveal answer</summary>
$\frac{\partial f}{\partial x} = 3x^2$, $\frac{\partial^2 f}{\partial x^2} = 6x$, so:

$\mathcal{L}f(x) = 2x \cdot 3x^2 + \frac{9x^2}{2} \cdot 6x = 6x^3 + 27x^3 = 33x^3$

</details>

**Cross-References**: This connects to [Itô's lemma](../chapters/ch09_ito_lemma_applications.md#section-9-1-itôs-lemma---one-dimension) (Ch 9.1) and [generator theory](../chapters/ch16_feynman_kac_computational_pricing.md#understanding-the-generator) (Ch 16.1).

---

<a id="exercise-16-2"></a>
### Exercise 16.2: From SDE to PDE (Black-Scholes)
**Difficulty**: ★☆☆

**Given**: Black-Scholes SDE under risk-neutral measure ℚ: $dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$

**💡 Key Intuition**: This exercise reveals the magical connection between stochastic processes and partial differential equations. We're going to see how the Black-Scholes SDE (which describes how stock prices move randomly) gets converted into the famous Black-Scholes PDE (which tells us how option prices change). This is the Feynman-Kac theorem in action!

**Why This Matters**: This single exercise shows you the foundation of all modern option pricing. Once you understand this connection, everything else falls into place!

**Solution**:

**Part (a): Identify drift, diffusion, and write generator**

Let's build our understanding step by step, starting with what each term means.

**Step 1: Decode the SDE**

The SDE $dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$ has two components:

- **Drift term** $rS_t dt$: The stock grows at the risk-free rate $r$ (like money in a bank account)
  - Why $r$ and not the stock's actual expected return $\mu$? Because we're under the risk-neutral measure ℚ! (More on this in part c)
  - This is *deterministic* growth - happens with certainty
  
- **Diffusion term** $\sigma S_t dW_t^{\mathbb{Q}}$: Random fluctuations with volatility $\sigma$
  - This is *stochastic* - the source of uncertainty
  - Scales with stock price: higher price → larger absolute moves

**Step 2: Identify the coefficients**

From the SDE $dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$, we extract:
- **Drift coefficient**: $\mu(S,t) = rS$ 
  - Proportional to current stock price
  - Constant $r$ is the risk-free rate (typically 2-5% annually)
- **Diffusion coefficient**: $\sigma(S,t) = \sigma S$ 
  - Also proportional to price
  - Constant $\sigma$ is the volatility (typically 15-40% annually for stocks)

**Step 3: Construct the generator**

Using the general formula:

$$\mathcal{L} = \mu(S,t)\frac{\partial}{\partial S} + \frac{1}{2}\sigma^2(S,t)\frac{\partial^2}{\partial S^2}$$

Substituting our coefficients:

$$\mathcal{L} = rS\frac{\partial}{\partial S} + \frac{1}{2}(\sigma S)^2\frac{\partial^2}{\partial S^2}$$

Simplifying:

$$\mathcal{L} = rS\frac{\partial}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2}{\partial S^2}$$

**Understanding Each Term**:
- **First term** $rS\frac{\partial}{\partial S}$: How option value changes due to *deterministic* price growth
- **Second term** $\frac{1}{2}\sigma^2 S^2 \frac{\partial^2}{\partial S^2}$: How option value changes due to *volatility* (convexity effects)

**📊 Numerical Example**: For a stock at $S = 100$ with $r = 5\\%$ and $\sigma = 20\\%$:
- Drift term coefficient: $rS = 0.05 \times 100 = 5$ per year
- Diffusion term coefficient: $\frac{1}{2}\sigma^2 S^2 = 0.5 \times 0.04 \times 10,000 = 200$

**Part (b): Specify killing term and write PDE**

Now comes the crucial step - we need to account for **discounting**. 

**Why Discounting?** In finance, money today is worth more than money tomorrow (time value of money). If I can earn $r = 5\\%$ risk-free, then USD 100 today is worth USD 105 in one year. Going backwards, USD 105 in one year is only worth USD 95.24 today (discounted at 5%).

**The "Killing Term"**:
- Name origin: In probability theory, this represents particles "dying" at rate $c$
- In finance: Represents continuous discounting at the risk-free rate
- For Black-Scholes: $c = r$ (constant)

**Step 1: The General PDE Framework**

The Feynman-Kac theorem tells us that the option value $V(S,t)$ satisfies:

$$\frac{\partial V}{\partial t} + \mathcal{L}V - cV = 0$$

with terminal condition $V(S,T) = g(S)$ (payoff at maturity).

**Breaking this down**:
- $\frac{\partial V}{\partial t}$: How option value changes with time (theta decay)
- $\mathcal{L}V$: How option value changes due to stock price movements (drift + volatility)
- $-cV = -rV$: Continuous discounting effect

**Step 2: Substitute Our Components**

Substituting $\mathcal{L}$ from part (a) and $c = r$:

$$\frac{\partial V}{\partial t} + rS\frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} - rV = 0$$

**This is the famous Black-Scholes PDE!** 🎉

**Understanding Each Term**:
1. $\frac{\partial V}{\partial t}$: **Time decay** (theta)
2. $rS\frac{\partial V}{\partial S}$: **Directional risk** from price drift (delta effect)
3. $\frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}$: **Convexity effect** from volatility (gamma)
4. $-rV$: **Discounting** at risk-free rate

**The Greeks Connection**:
If we denote $\Delta = \frac{\partial V}{\partial S}$, $\Gamma = \frac{\partial^2 V}{\partial S^2}$, and $\Theta = \frac{\partial V}{\partial t}$, we can rewrite this as:

$$\Theta + rS\Delta + \frac{1}{2}\sigma^2 S^2 \Gamma = rV$$

This is the **Greeks identity** - it must hold for any option satisfying the Black-Scholes PDE!

**🎯 Practical Application**: Let's price a call option on AAPL stock:
- Current price: $S = 150$
- Risk-free rate: $r = 5\\%$ annually
- Volatility: $\sigma = 25\\%$ annually
- Strike: $K = 150$ (at-the-money)
- Time to expiry: $T - t = 3$ months = 0.25 years

This PDE tells us exactly how the option price $V(S,t)$ changes as:
- Time passes (theta decay)
- Stock moves (delta and gamma effects)
- Each factor evolves according to the PDE!

**✨ Try It Yourself**: If we added a dividend yield $q$, how would the PDE change?
<details>
<summary>Click to reveal answer</summary>
The drift term becomes $(r-q)S\frac{\partial V}{\partial S}$, giving:

$\frac{\partial V}{\partial t} + (r-q)S\frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} - rV = 0$

The dividend yield reduces the effective drift of the stock!
</details>

**Part (c): Why real-world drift μ drops out under ℚ**

This is one of the **most important insights** in quantitative finance! Let me explain why the real-world expected return $\mu$ (which might be 12% for a risky stock) completely disappears from our pricing equation, while volatility $\sigma$ stays.

**The Puzzle**: In the real world, AAPL stock might have:
- Expected return: $\mu = 12\\%$ annually (what investors demand for taking risk)
- Volatility: $\sigma = 25\\%$ annually (how much it actually fluctuates)

Yet when we price options, we use $r = 5\\%$ (risk-free rate) instead of $\mu = 12\\%$. Why?!

**The Three-Step Journey from ℙ to ℚ**:

**Step 1: Real World (Physical Measure ℙ)**

In reality, the stock follows:

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$$

where:
- $\mu = 12\\%$: Actual expected return (includes risk premium)
- $W_t^{\mathbb{P}}$: Brownian motion under real-world measure
- This is what you'd observe in historical data!

**Step 2: Change of Measure (Girsanov's Theorem)**

Girsanov's theorem allows us to change probability measures. We define a new measure ℚ such that:

$$dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$$

where:
- $r = 5\\%$: Risk-free rate (no risk premium!)
- $W_t^{\mathbb{Q}}$: New Brownian motion under risk-neutral measure
- The measures ℙ and ℚ are **equivalent** (same zero-probability events)

**The Magic**: Girsanov transforms $\mu \to r$ while keeping $\sigma$ unchanged! The relationship is:

$$dW_t^{\mathbb{Q}} = dW_t^{\mathbb{P}} + \frac{\mu - r}{\sigma}dt$$

This $\frac{\mu-r}{\sigma}$ is called the **market price of risk**.

**Step 3: Pricing Under ℚ (Risk-Neutral Measure)**

Under ℚ, the discounted stock price $e^{-rt}S_t$ becomes a martingale:

$$\mathbb{E}^{\mathbb{Q}}[e^{-rT}S_T \mid S_t] = e^{-rt}S_t$$

This martingale property is the key to no-arbitrage pricing!

**Why We Use ℚ for Pricing**:

1. **Replication Argument**: We can build a risk-free hedge portfolio by trading stock + bond
2. **No-Arbitrage**: The hedge portfolio must earn the risk-free rate $r$
3. **Unique Pricing**: Under ℚ, option value = $e^{-r(T-t)}\mathbb{E}^{\mathbb{Q}}[\text{payoff}]$

**The Key Insight**: 
> Option prices don't depend on $\mu$ because we can **replicate** the option using a portfolio that earns $r$. The replication doesn't care about the stock's expected return - only its volatility!

**Real-World Example**: AAPL Call Option
- AAPL current price: $S_0 = 150$
- Strike: $K = 150$
- Time to expiry: $T = 1$ year
- Volatility: $\sigma = 25\\%$
- Risk-free rate: $r = 5\\%$
- Real-world expected return: $\mu = 12\\%$ ← **We ignore this!**

**Using ℚ** (correct):

$$C = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)] \approx 18.50$$

**Using ℙ** (wrong):

$$\text{Wrong price} = e^{-rT}\mathbb{E}^{\mathbb{P}}[\max(S_T - K, 0)] \approx 25.89$$

Using $\mu$ instead of $r$ materially overprices the option (about a USD 7 gap on a one-year ATM call).

**Intuitive Explanation**:

Think of it this way: You're buying insurance on your house. The insurance premium doesn't depend on:
- ❌ How much your neighbor *thinks* the house will appreciate
- ❌ Your expected return on house ownership
- ✅ The actual **risk** (volatility) of house prices
- ✅ The **risk-free rate** for discounting

Same with options! The price depends on volatility $\sigma$ and the risk-free rate $r$, not on expected returns $\mu$.

**Why Volatility σ Survives the Measure Change**:

The quadratic variation $[S]_t$ is the same under ℙ and ℚ:

$$[S]_t^{\mathbb{P}} = [S]_t^{\mathbb{Q}} = \int_0^t \sigma^2 S_s^2 ds$$

Girsanov changes the drift but **not** the quadratic variation! This is why $\sigma$ appears in both the real-world SDE and the risk-neutral SDE.

**⚠️ Common Mistakes**:

1. **Using $\mu$ in pricing**: Students think "if the stock grows at 12%, the call should be worth more!" Wrong! The replication argument uses $r$, not $\mu$.

2. **Confusing volatility**: Some think volatility also changes under ℚ. No! Only drift changes: $\mu \to r$, but $\sigma$ stays the same.

3. **Forgetting discounting**: Even under ℚ, we discount at rate $r$: $V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\text{payoff}]$

**✨ Try It Yourself**: If $\mu = 15\\%$ and $r = 3\\%$, what is the market price of risk $\lambda$?
<details>
<summary>Click to reveal answer</summary>

$\lambda = \frac{\mu - r}{\sigma} = \frac{0.15 - 0.03}{0.25} = 0.48$

This is the Sharpe ratio - the excess return per unit of volatility!
</details>

**Cross-References**: 
- [Girsanov's theorem](../chapters/ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition) (Ch 14.3)
- [Risk-neutral pricing](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-4-risk-neutral-pricing-sdf-identity-and-numeraires) (Ch 15.4)
- [Fundamental Theorem of Asset Pricing](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing-discrete-and) (Ch 15.3)

---

<a id="exercise-16-3"></a>
### Exercise 16.3: The Feynman-Kac Bridge
**Difficulty**: ★☆☆

**Given**: Feynman-Kac theorem connecting PDE to expectation

**💡 Key Intuition**: The Feynman-Kac theorem is like a magical bridge that connects two completely different worlds: the deterministic world of partial differential equations and the probabilistic world of expectations. It tells us that solving a PDE is exactly the same as computing an expectation!

**Solution**:

**Part (a): Define generator and killing term, state their roles**

Let's understand what each component does in our pricing machinery. Think of them as the two essential ingredients in the Feynman-Kac recipe!

**Component 1: The Generator $\mathcal{L}$**

**Definition**: The generator is the infinitesimal evolution operator for the stochastic process. For SDE $dX_t = \mu(X_t,t)dt + \sigma(X_t,t)dW_t$:

$$\mathcal{L} = \mu(x,t)\frac{\partial}{\partial x} + \frac{1}{2}\sigma^2(x,t)\frac{\partial^2}{\partial x^2}$$

**Role**: The generator is the "DNA" of our stochastic process. It tells us:
- **What it does**: Encodes how any function of our process evolves infinitesimally
- **Drift component** $\mu\frac{\partial}{\partial x}$: Captures deterministic evolution (where the process "wants" to go)
- **Diffusion component** $\frac{1}{2}\sigma^2\frac{\partial^2}{\partial x^2}$: Captures random evolution (how uncertainty affects the process)

**Intuitive meaning**: For any function $f(X_t)$, the generator gives:

$$\mathcal{L}f(x) = \lim_{\Delta t \to 0} \frac{\mathbb{E}[f(X_{t+\Delta t}) \mid X_t = x] - f(x)}{\Delta t}$$

This is the **expected infinitesimal rate of change** of $f$!

**Financial example**: If $X_t$ is a stock price and $f(X_t)$ is an option value, $\mathcal{L}f$ tells us how the option value changes per unit time due to stock price movements.

**Component 2: The Killing Term $c$**

**Definition**: A function $c(x,t) \geq 0$ representing a "decay rate." In finance, typically $c = r$ (constant).

**Role**: The killing term represents continuous discounting. In the PDE:

$$\frac{\partial u}{\partial t} + \mathcal{L}u - cu = 0$$

The term $-cu$ corresponds to:
- **Mathematical interpretation**: Particles "dying" at rate $c$
- **Financial interpretation**: Money losing value at rate $c$ due to the time value of money

**Why $c = r$ in finance**: Money today is worth more than money tomorrow. If I can earn $r$ risk-free:
- 1 USD today → $e^{rT}$ USD in $T$ years (future value)
- 1 USD in $T$ years → $e^{-rT}$ USD today (present value)

The killing term $-ru$ ensures proper discounting in our pricing equation!

**The Feynman-Kac Connection**:

Together, $\mathcal{L}$ and $c$ determine both:
1. **The PDE**: $\frac{\partial u}{\partial t} + \mathcal{L}u - cu = 0$
2. **The expectation**: $u(x,t) = \mathbb{E}\left[e^{-\int_t^T c ds} g(X_T) \mid X_t = x\right]$

The discount factor $e^{-\int_t^T c ds}$ comes directly from the killing term $c$!

**Part (b): Explain expectation representation in plain English**

The Feynman-Kac expectation representation says:

$$u(x,t) = \mathbb{E}\left[\exp\left(-\int_t^T c(X_s,s)ds\right) g(X_T) \bigg| X_t = x\right]$$

This might look intimidating, but it's beautifully simple! Here's what it means in plain English:

**The Recipe** (in 5 steps):

1. **Start here**: Begin with the process at state $X_t = x$ at time $t$
2. **Let it evolve**: Allow the process to evolve randomly according to its SDE until time $T$
3. **Compute the payoff**: Evaluate the terminal payoff $g(X_T)$ at maturity
4. **Discount back**: Multiply by the discount factor $\exp\left(-\int_t^T c(X_s,s)ds\right)$ to get present value
5. **Average**: Take the expected value over all possible random paths

**In One Sentence**:
> "To find the option value at time $t$ and state $x$, start the underlying process at $x$, let it evolve randomly until maturity $T$, compute the payoff, discount it back to time $t$, and take the average over all possible paths."

**Visual Representation**:

```
Time t                               Time T
  |                                     |
  x ────────────────────────────────> X_T^(1) → payoff₁ → discount → value₁
  x ────────────────────────────────> X_T^(2) → payoff₂ → discount → value₂
  x ────────────────────────────────> X_T^(3) → payoff₃ → discount → value₃
  x ────────────────────────────────> X_T^(4) → payoff₄ → discount → value₄
  .                                     .
  .                                     .
  .                                     .
  x ────────────────────────────────> X_T^(N) → payoffₙ → discount → valueₙ
  
  u(x,t) = Average of all discounted values
```

**Real-World Analogy**: Imagine you're a weather forecaster trying to predict tomorrow's temperature:

- **PDE Approach**: Solve complex atmospheric equations (deterministic but hard)
- **Monte Carlo Approach**: Run 10,000 weather simulations and average them (probabilistic but easy)
- **Feynman-Kac**: Says both give the same answer!

**Concrete Example - European Call Option**:

Let's price a call option with strike $K = 100$:

1. **Start**: Stock price at $t$ is $S_t = 100$
2. **Evolve**: Simulate stock price paths under ℚ until maturity $T$
   - Path 1: $S_T^{(1)} = 120$ 
   - Path 2: $S_T^{(2)} = 95$
   - Path 3: $S_T^{(3)} = 110$
   - ... and so on for millions of paths
3. **Payoffs**: 
   - Path 1: $\max(120-100, 0) = 20$
   - Path 2: $\max(95-100, 0) = 0$
   - Path 3: $\max(110-100, 0) = 10$
4. **Discount**: Multiply each by $e^{-r(T-t)}$
5. **Average**: $C = e^{-r(T-t)} \times \frac{1}{N}\sum_{i=1}^N \max(S_T^{(i)} - K, 0)$

This is **exactly** what the Feynman-Kac formula tells us to do!

**Part (c): Why this equivalence is powerful in practice**

This PDE ⟺ Expectation connection is one of the most powerful tools in quantitative finance! Here's why it matters in the real world:

**Reason 1: Flexibility - Choose Your Weapon**

Different problems call for different methods. The Feynman-Kac equivalence gives you options:

| Problem Type | Best Method | Why |
|--------------|-------------|-----|
| European vanilla | **Closed-form** (when available) | Instant, exact, no errors |
| Low-dimensional PDEs | **Finite differences** | Fast, gives full surface $V(S,t)$ |
| High-dimensional | **Monte Carlo** | Only viable approach |
| Path-dependent | **Monte Carlo** | Easy to implement |
| American options | **Hybrid** (trees, LSM, PSOR) | Need early exercise handling |

**Example**: Pricing a basket option on 10 stocks:
- PDE approach: Need 10-dimensional grid → computationally infeasible
- Monte Carlo: Easy! Just simulate 10 correlated paths → $O(N)$ complexity

**Reason 2: Validation - Cross-Check Your Work**

The equivalence provides a powerful debugging tool:

```
If PDE solution ≠ Monte Carlo expectation → Something is wrong!
```

**Common culprits**:
1. **Implementation error**: Bug in your code
2. **Parameter mismatch**: Using $\mu$ instead of $r$, or wrong $\sigma$
3. **Model mismatch**: Different SDEs in PDE vs Monte Carlo
4. **Numerical error**: Insufficient grid points or too few paths
5. **Boundary conditions**: Wrong terminal/boundary conditions in PDE

**Real-World Workflow**:
```
Step 1: Implement Monte Carlo (easy, flexible)
Step 2: Validate against closed-form (if available)
Step 3: If no closed-form, cross-check with PDE solver
Step 4: If methods disagree → Debug systematically
```

**Reason 3: Computational Efficiency - Pick the Fastest**

The **curse of dimensionality** matters!

**PDE Methods**:
- **Low dimensions (d ≤ 3)**: Very fast! $O(N^d)$ where $N$ is grid points
  - 1D: $N = 1000$ points → 1,000 evaluations
  - 2D: $N = 1000$ per dimension → 1,000,000 evaluations  
  - 3D: $N = 1000$ per dimension → 1,000,000,000 evaluations (getting slow!)
- **High dimensions (d ≥ 4)**: Infeasible due to exponential growth

**Monte Carlo**:
- **Any dimension**: $O(N_{paths})$ - complexity independent of dimension!
  - 1D: 10,000 paths
  - 10D: Still 10,000 paths (same computational cost!)
- **Drawback**: Convergence is slow ($O(1/\sqrt{N})$ )

**The Sweet Spot**:
- $d \leq 2$: Use PDEs (faster, more accurate)
- $d \geq 4$: Use Monte Carlo (only viable option)
- $d = 3$: It depends on the problem!

**Reason 4: Theoretical Insight - Deeper Understanding**

Understanding the Feynman-Kac bridge reveals deep connections:

1. **PDEs are expectations in disguise**: Every pricing PDE corresponds to an expected payoff
2. **Expectations solve PDEs**: Monte Carlo "solves" the PDE without explicitly writing it down
3. **Martingales and PDEs**: The martingale property under ℚ is equivalent to the PDE having no drift relative to discounting

**Philosophical Insight**:
> The Feynman-Kac theorem shows that deterministic (PDE) and probabilistic (expectation) approaches are **two sides of the same coin**. This duality is at the heart of modern mathematical finance!

**Reason 5: Practical Extensions**

Once you understand the connection, you can:
- **Design hybrid methods**: Start with MC, use PDE for Greeks
- **Handle exotic features**: Path-dependence via MC, early exercise via PDE
- **Validate models**: If PDE and MC disagree, your model might be misspecified
- **Choose implementations wisely**: Match method to problem structure

**🎯 Practical Example: Barrier Option Pricing**

Consider a down-and-out call option with barrier $B = 80$, strike $K = 100$, $S_0 = 100$:

**Method A: PDE with boundary conditions**
- Solve Black-Scholes PDE on domain $[B, \infty) \times [0, T]$
- Boundary condition: $V(B, t) = 0$ (option knocked out)
- Terminal condition: $V(S, T) = \max(S - K, 0)$ for $S \\gt B$
- **Pro**: Elegant, gives full price surface
- **Con**: Requires sophisticated PDE solver

**Method B: Monte Carlo simulation**
- Simulate stock paths under ℚ
- Check if any path hits barrier $B$
- If barrier hit: payoff = 0
- If barrier not hit: payoff = $\max(S_T - K, 0)$
- Average discounted payoffs
- **Pro**: Easy to implement (20 lines of code!)
- **Con**: Need many paths for accuracy

**Feynman-Kac guarantees**: Both methods give the same answer (within numerical error)!

**✨ Try It Yourself**: Which method would you use for:
1. A 5-dimensional basket option?
2. A European put with closed-form solution?
3. An American option?

<details>
<summary>Click to reveal answers</summary>
1. **Monte Carlo** - PDE infeasible in 5D
2. **Closed-form** - why compute when you have the formula?
3. **Tree or LSM** - need to handle early exercise (plain MC doesn't work; see Ch 13)
</details>

**⚠️ Common Mistakes**:

1. **"Feynman-Kac is just math"**: No! It's a practical tool used daily by quants
2. **"Always use closed-form"**: Not available for most exotic options
3. **"Monte Carlo is always better"**: Wrong! PDEs are faster for low dimensions
4. **Ignoring numerical errors**: Both methods have errors - understand them!

**Cross-References**: 
- [Feynman-Kac theorem](../chapters/ch16_feynman_kac_computational_pricing.md#the-feynman-kac-theorem-financial-version) (Ch 16.1)
- [Monte Carlo methods](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) (Ch 17.2)
- [PDE methods](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-finite-difference-methods-for-pdes-12-14-pages) (Ch 17.1)

---

<a id="exercise-16-4"></a>
### Exercise 16.4: Measure Check
**Difficulty**: ★☆☆

**Given**: A student implements Monte Carlo pricing for a European call option and gets a price significantly higher than the Black-Scholes formula. Upon inspection, you find they used:

$$S_T = S_0 \exp\left((\mu - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right)$$

where $\mu = 12\\%$ (the stock's historical average return).

Parameters: $S_0 = 100$, $K = 100$, $r = 5\\%$, $\sigma = 20\\%$, $T = 1$ year

**💡 Key Intuition**: This is one of the **most common and dangerous mistakes** in quantitative finance! Using the wrong measure can lead to massive pricing errors and create arbitrage opportunities. This mistake has cost traders millions in real markets. Let's see exactly what goes wrong and why.

**The Detective Story**: You're debugging someone's code. The Black-Scholes formula gives $C = 10.45$, but their Monte Carlo gives $C = 15.53$. That's a 49% error! Where did they go wrong?

**Solution**:

**Part (a): Identify measure error and provide correct drift**

**The Error Diagnosed**: 

The student is using the **physical measure ℙ** (real-world probabilities) with drift $\mu = 12\\%$ instead of the **risk-neutral measure ℚ** (pricing probabilities) with drift $r = 5\\%$.

This is like using weather data from Miami (hot and sunny) when you should be using data from Seattle (cool and rainy). Wrong input → wrong output!

**Why This Is Wrong**: 

In option pricing, we **must** use the risk-neutral measure ℚ, not the real-world measure ℙ. Here's why:

1. **Replication argument**: Options can be replicated using a portfolio that earns the risk-free rate $r$
2. **No-arbitrage**: The replicating portfolio determines the unique price
3. **Independence from risk preferences**: Option price doesn't depend on how much return investors demand for taking risk ($\mu$)

**The Real-World Drift $\mu$**:
- Represents what investors **actually expect** to earn from holding the stock
- Includes a **risk premium** for taking equity risk
- Example: $\mu = 12\\% = r + \text{risk premium} = 5\\% + 7\\%$

**The Risk-Neutral Drift $r$**:
- Represents the **risk-free rate** of return
- No risk premium - just the time value of money
- Used for **all derivative pricing** under the no-arbitrage framework

**The Correct Formula**:

Under the risk-neutral measure ℚ, the stock price at maturity should be:

$$S_T = S_0 \exp\left((r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right)$$

where:
- $r = 5\\%$ is the **risk-free rate** (not $\mu = 12\\%$!)
- $Z \sim N(0,1)$ under ℚ
- The $-\tfrac{1}{2}\sigma^2$ term is the Itô correction in the closed-form solution $S_t = S_0 \exp\big((\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t\big)$ of geometric Brownian motion

**Visual Comparison**:

```
WRONG (using μ = 12%):
Real World ℙ → E[S_T] = 100 × e^{0.12} = 112.75 → Higher call prices

CORRECT (using r = 5%):
Risk-Neutral ℚ → E^ℚ[S_T] = 100 × e^{0.05} = 105.13 → Correct call prices
```

**Key Insight**: The volatility $\sigma$ is the same under both measures (quadratic variation is measure-independent), but the drift changes from $\mu$ to $r$ via Girsanov's theorem!

**Part (b): Estimate overpricing magnitude**

Let's quantify just how wrong this gets! We'll calculate the pricing error step by step.

**Step 1: Compare expected terminal prices**

**Wrong approach** (using $\mu = 12\\%$ under ℙ):

$$\mathbb{E}^{\mathbb{P}}[S_T] = S_0 e^{\mu T} = 100 \cdot e^{0.12 \cdot 1} = 100 \cdot 1.1275 = 112.75$$

**Correct approach** (using $r = 5\\%$ under ℚ):

$$\mathbb{E}^{\mathbb{Q}}[S_T] = S_0 e^{rT} = 100 \cdot e^{0.05 \cdot 1} = 100 \cdot 1.0513 = 105.13$$

**Difference**: $112.75 - 105.13 = 7.62$ (7.2% overestimate!)

**Step 2: Calculate exact option prices**

For an ATM call ($S_0 = K = 100$), we can use the Black-Scholes formula:

**Correct price** (using $r = 5\\%$):

$$d_1 = \frac{\ln(S_0/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}} = \frac{0 + (0.05 + 0.02)(1)}{0.2} = 0.35$$

$$d_2 = d_1 - \sigma\sqrt{T} = 0.35 - 0.2 = 0.15$$

$$C_{\text{correct}} = S_0\Phi(d_1) - Ke^{-rT}\Phi(d_2) = 100(0.6368) - 95.12(0.5596) = 10.45$$

**Wrong "price"** (using $\mu = 12\\%$):

We can compute this in closed form — the integrand is still lognormal, just with $\mu$ in place of $r$ in the drift, and we still discount at $r$:

$$C_{\text{wrong}} = e^{-rT}\big[S_0 e^{\mu T}\Phi(d_1^\ast) - K\Phi(d_2^\ast)\big]$$

with

$$d_1^\ast = \frac{\ln(S_0/K) + (\mu + \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}, \qquad d_2^\ast = d_1^\ast - \sigma\sqrt{T}.$$

Plugging in $\mu = 0.12$ gives:

$$C_{\text{wrong}} \approx 15.53$$

**The Overpricing Error**:

$$\text{Error} = 15.53 - 10.45 = 5.08 \text{ per option}$$

$$\text{Percentage error} = \frac{5.08}{10.45} \approx 48.6\\%$$

**This is HUGE!** A 49% error is unacceptable in any trading desk.

**Step 3: Impact analysis**

**Why the overpricing occurs**:
1. **Higher expected stock price**: $112.75 \\gt 105.13$ → stock more likely to finish ITM
2. **Higher probability of profit**: $P(S_T \\gt K)$ increases significantly
3. **Higher expected payoff**: When ITM, payoff is larger on average

**Monte Carlo Simulation Breakdown**:

```
Using μ = 12% (WRONG):
- Average S_T = 112.75
- % paths ITM (S_T > 100) ≈ 69%
- Average payoff when ITM ≈ 23.61
- Discounted value ≈ 15.53

Using r = 5% (CORRECT):
- Average S_T = 105.13  
- % paths ITM (S_T > 100) ≈ 56%
- Average payoff when ITM ≈ 19.63
- Discounted value ≈ 10.45
```

**🎯 Real-World Trading Impact**:

Imagine you're a market maker on AAPL options:

| Scenario | Wrong Price | Correct Price | Error per Contract |
|----------|-------------|---------------|-------------------|
| Single contract (100 shares) | USD 1,553 | USD 1,045 | **USD 508** |
| 10 contracts | USD 15,530 | USD 10,450 | **USD 5,080** |
| 100 contracts | USD 155,300 | USD 104,500 | **USD 50,800** |
| 1,000 contracts | USD 1,553,000 | USD 1,045,000 | **USD 508,000** |

**If you sell options at the wrong (high) price**: You'll get filled immediately! Sophisticated traders will arbitrage you, buying "cheap" options from you.

**If you buy options at the wrong (high) price**: You'll overpay and lose money when you try to hedge or sell.

**Real-World Consequences**:
- **Trading loss**: USD 508 per contract × 1000 contracts = **USD 508,000** loss!
- **Reputational damage**: Word spreads fast that your prices are wrong
- **Regulatory issues**: May violate best execution requirements
- **Job security**: This mistake could cost you your job!

**✨ Try It Yourself**: What would the error be for an out-of-the-money call with $K = 110$?
<details>
<summary>Click to reveal answer</summary>
For OTM options the percentage error is even larger. With $K = 110$, the correct call is about 6.04 and the wrong-measure call is about 9.81 — roughly a 62% overpricing, because the wrong measure substantially overstates the probability of finishing ITM.
</details>

**Part (c): Justify ℚ-pricing (martingale + no-arbitrage)**

This is where the beautiful theory justifies why we MUST use the risk-neutral measure! Let's build the argument from the ground up.

**The Foundation: No-Arbitrage Principle**

The entire edifice of derivative pricing rests on one assumption: **No arbitrage opportunities exist**.

> **Arbitrage**: A trading strategy that requires no initial investment, has no risk of loss, but has a positive probability of profit.

If arbitrage exists, rational traders will exploit it until it disappears. So in efficient markets, we assume no arbitrage.

**The Fundamental Theorem of Asset Pricing**:

The FTAP connects no-arbitrage to measure theory:

**First FTAP**: 

$$\text{No arbitrage} \iff \text{There exists an equivalent martingale measure ℚ}$$

**Second FTAP**:

$$\text{Market is complete} \iff \text{The martingale measure ℚ is unique}$$

For the Black-Scholes model, the market is complete, so ℚ is unique!

**The Martingale Property Under ℚ**:

Under the risk-neutral measure ℚ, the **discounted stock price** $e^{-rt}S_t$ becomes a martingale:

$$\mathbb{E}^{\mathbb{Q}}[e^{-rT}S_T \mid \mathcal{F}_t] = e^{-rt}S_t$$

**What this means**: 
- The expected discounted future price equals the current discounted price
- No systematic bias in either direction
- The stock price "drifts" at exactly the risk-free rate (no risk premium!)

**Why Martingales Matter**:

**Under ℙ** (using $\mu = 12\\%$):

$$\mathbb{E}^{\mathbb{P}}[e^{-rT}S_T \mid \mathcal{F}_t] = e^{-rt}S_t \cdot e^{(\mu - r)(T-t)} = e^{-rt}S_t \cdot e^{0.07(T-t)}$$

This is **not a martingale** under ℙ: the discounted stock has a positive expected drift of $\mu - r = 7\\%$. That excess drift is the *required excess return for bearing equity risk* — not an arbitrage. You can't lock it in without exposing yourself to the very volatility $\sigma$ that justifies it.

The point for option pricing is purely mechanical: the replicating portfolio is built from stock and bond, and self-financing constraints force the bond leg to grow at $r$. So the option price must also be computed by discounting at $r$ — not at $\mu$. That requires a measure under which the discounted stock has zero drift; this is ℚ.

**Under ℚ** (using $r = 5\\%$):

$$\mathbb{E}^{\mathbb{Q}}[e^{-rT}S_T \mid \mathcal{F}_t] = e^{-rt}S_t$$

This **is a martingale** — no systematic bias.

**The Connection to Girsanov's Theorem**:

Girsanov's theorem provides the **construction** of ℚ from ℙ:

**Step 1**: Define the Radon-Nikodym derivative (change-of-measure density):

$$\frac{d\mathbb{Q}}{d\mathbb{P}} = \exp\left(-\frac{\mu - r}{\sigma}\sqrt{T}Z - \frac{1}{2}\left(\frac{\mu - r}{\sigma}\right)^2 T\right)$$

where $Z \sim N(0,1)$ under ℙ.

**Step 2**: Transform the Brownian motion:

$$W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \frac{\mu - r}{\sigma}t$$

**Step 3**: Under ℚ, the SDE becomes:

$$dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$$

The drift has changed from $\mu$ to $r$, but volatility $\sigma$ is unchanged!

**Why We Must Use ℚ for Pricing**:

**Reason 1: Replication**
- We can build a self-financing portfolio (stock + bond) that replicates any option payoff
- This portfolio earns the risk-free rate $r$ (no arbitrage!)
- Therefore, the option must also be priced using drift $r$

**Reason 2: Uniqueness**
- In a complete market, there's a **unique** arbitrage-free price
- This unique price is given by: $V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\text{payoff}]$
- Using ℙ gives a different (wrong) price that allows arbitrage

**Reason 3: Independence from Risk Preferences**
- Option prices don't depend on investor risk aversion
- Two investors with different $\mu$ estimates should still agree on the option price
- This is only possible if we use $r$ (which everyone observes) instead of $\mu$ (which is subjective)

**The Beautiful Insight**:

> The risk-neutral measure ℚ is not a statement about reality. It's a **mathematical tool** that ensures no-arbitrage pricing. 
>
> Under ℙ, stocks grow at $\mu$ (high, because risky).
> Under ℚ, stocks "grow" at $r$ (low, because we're in a risk-neutral world).
>
> We live in ℙ, but we **price** in ℚ!

**Visual Summary**:

```
Real World ℙ:
• Drift: μ = 12% (includes risk premium)
• Used for: Forecasting, portfolio allocation, risk management
• NOT used for: Derivative pricing

Risk-Neutral World ℚ:
• Drift: r = 5% (no risk premium)  
• Used for: Derivative pricing, hedging
• Created via: Girsanov's theorem (measure change)

Connection:
No Arbitrage ⟹ ℚ exists ⟹ Prices = 𝔼^ℚ[discounted payoffs]
```

**⚠️ Common Mistakes**:

1. **"The stock really grows at 12%, so I should use μ"**: Wrong! Options are priced using replication, which earns $r$, not $\mu$.

2. **"Risk-neutral means investors are risk-neutral"**: Wrong! Real investors are risk-averse. "Risk-neutral" is just the name of the pricing measure.

3. **"Using ℚ is just a mathematical trick"**: Partially true! It's a trick that works because of the fundamental no-arbitrage principle.

4. **"I can use ℙ if I adjust for risk"**: Dangerous! The "risk adjustment" is precisely the measure change to ℚ. Don't try to do it manually.

**✨ Try It Yourself**: If the market price of risk is $\lambda = \frac{\mu - r}{\sigma} = 0.35$, what is $\mu$ given $r = 3\\%$ and $\sigma = 20\\%$?
<details>
<summary>Click to reveal answer</summary>

$\mu = r + \lambda\sigma = 0.03 + 0.35 \times 0.20 = 0.03 + 0.07 = 0.10 = 10\\%$

The stock's expected return is 10%, but we still price options using $r = 3\\%$!
</details>

**Cross-References**: 
- [Fundamental Theorem of Asset Pricing](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing-discrete-and) (Ch 15.3)
- [Girsanov's theorem](../chapters/ch14_change_of_measure_girsanov.md#section-14-3-girsanov-theorem---statement-and-intuition) (Ch 14.3)
- [Martingales](../chapters/ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples) (Ch 6.1)
- [Equivalent Martingale Measure](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing-discrete-and) (Ch 15.3)

---

## Next

- Continue to [Part B: Exercises 16.5-16.9 →](ch16_solutions_b.md)
- Continue to [Part C: Exercises 16.10-16.15 →](ch16_solutions_c.md)
- Continue to [Part D: Exercises 16.16-16.20 →](ch16_solutions_d.md)
