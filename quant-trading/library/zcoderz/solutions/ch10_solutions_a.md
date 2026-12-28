# Chapter 10 Solutions: Stochastic Differential Equations

**📖 [← Back to Chapter 10](../chapters/ch10_stochastic_differential_equations.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

> **🎯 Learning Journey**
> Welcome to the heart of quantitative finance! These solutions aren't just answers—they're your roadmap to understanding how randomness shapes financial markets. We'll build intuition layer by layer, from simple concepts to sophisticated applications that power modern trading systems.

> **What You'll Master**:
> - How to think about randomness in finance (the intuition)
> - Mathematical tools that make sense of chaos (the formalism)  
> - Real-world applications that move billions (the practice)
> - Numerical methods that actually work (the implementation)

> **How to Use These Solutions**
> - Beginners: Skim the intuition, then follow the numbered steps. Use the 📌 Checkpoints to self-test.
> - Intermediates: Compare your steps with ours. Do the 🧪 Try It prompt before reading the final line.
> - Experts: Focus on the 🔬 Expert Insight/📚 Deeper Dive callouts and numerical notes for edge cases.
> - Everyone: Treat each solution as a mini-lesson. Pause where we suggest. Do the quick calculations.

---

## Quick Navigation

**Warm-Up Solutions (1–5)**
- [Problem 1: SDE Integral Form](#problem-1)
- [Problem 2: Arithmetic Brownian Motion](#problem-2)
- [Problem 3: The Famous Log Trick](#problem-3)
- [Problem 4: Ornstein-Uhlenbeck Process](#problem-4)
- [Problem 5: CIR Positivity](#problem-5)

**Conceptual & Theory (6–10)**
- [Problem 6: Strong vs Weak Solutions](#problem-6)
- [Problem 7: Pathwise Uniqueness vs Uniqueness in Law](#problem-7)
- [Problem 8: Yamada–Watanabe Principle](#problem-8)
- [Problem 9: Itô vs Stratonovich Conversion](#problem-9)
- [Problem 10: Stochastic Exponential](#problem-10)

**Generators, Kolmogorov, and Girsanov (11–14)**
- [Problem 11: Generator of GBM](#problem-11)
- [Problem 12: Fokker–Planck for OU](#problem-12)
- [Problem 13: Novikov Check](#problem-13)
- [Problem 14: Measure-Changed GBM](#problem-14)

**Self-Financing & Pricing (15–18)**
- [Problem 15: Self-Financing Identity](#problem-15)
- [Problem 16: Dividends](#problem-16)
- [Problem 17: Exchange Option Reduction](#problem-17)
- [Problem 18: Discrete Hedging Error](#problem-18)

**Numerical & Computational (19–25)**
- [Problem 19: Euler–Maruyama GBM Implementation](#problem-19)
- [Problem 20: Milstein vs EM (Strong Error)](#problem-20)
- [Problem 21: OU Statistics](#problem-21)
- [Problem 22: CIR Positivity](#problem-22)
- [Problem 23: Correlated GBMs & Exchange Option](#problem-23)
- [Problem 24: Brownian Bridge for Barriers](#problem-24)
- [Problem 25: Adaptive Time Stepping](#problem-25)

---

## 🚀 Warm-Up Solutions: Building Your Intuition (1–5)

<a id="problem-1"></a>
### Problem 1: SDE Integral Form - The Foundation

**The Scenario**: Imagine you're tracking Apple stock. At any moment, the price changes due to two forces: predictable trends (earnings, market sentiment) and random shocks (news, rumors, market noise). How do we capture this mathematically?

**The Question**: Write the integral form of the SDE $dX_t = \mu(X_t,t)dt + \sigma(X_t,t)dW_t$ and explain each term in one sentence.

**💡 The Intuition First**:
Think of $X_t$ as your stock price at time $t$. The SDE says: "Small changes in price = predictable part + random part." The integral form shows how these small changes accumulate over time.

**🔧 The Mathematics**:

The integral form is:

$$
X_t = X_0 + \int_0^t \mu(X_s, s)ds + \int_0^t \sigma(X_s, s)dW_s
$$


**🎯 What Each Term Means** (in plain English):
- **$X_0$**: Where we started (Apple at USD 150 yesterday)
- **$\int_0^t \mu(X_s, s)ds$**: All the predictable changes added up (earnings growth, market trends)
- **$\int_0^t \sigma(X_s, s)dW_s$**: All the random shocks added up (surprise news, market volatility)

**💰 Financial Reality Check**:
This equation captures the essence of stock price evolution: **Starting Price + Systematic Drift + Random Noise = Current Price**

**🔍 Why This Matters**:
- **For Traders**: This is how option pricing models work
- **For Risk Managers**: This is how we model portfolio risk
- **For Quants**: This is the foundation of everything we do

**⚠️ Common Mistake**: Don't think of $\mu$ and $\sigma$ as constants—they can depend on both the current price and time, making the math much richer!

> 📌 Checkpoint
> - Can you write the integral form from the differential without looking?
> - Which term averages to zero and why?
> - If $\sigma(\cdot)$ doubles, what happens to uncertainty over time?

> 🧪 Try It
> With $X_0=100$, $\mu(x,t)=0.05x$, $\sigma(x,t)=0.2x$, write the integral form for $S_t$.

---

<a id="problem-2"></a>
### Problem 2: Arithmetic Brownian Motion - The Simplest Case

**The Scenario**: You're modeling a financial quantity (like an interest rate or log stock price) that changes randomly over time. This is the simplest possible stochastic process—like a random walk with drift.

**The Question**: Solve $dX_t = \mu dt + \sigma dW_t$ with $X_0 = x_0$. Compute $\mathbb{E}[X_t]$ and $\text{Var}[X_t]$.

**💡 The Intuition**:
This is like tracking a particle that:
- Moves at constant speed $\mu$ (the drift)
- Gets random kicks of size $\sigma$ (the volatility)
- The kicks are independent and normally distributed

**🔧 Step-by-Step Solution**:

**Step 1: Solve the SDE** 
*Why this works*: Since $\mu$ and $\sigma$ are constants, we can integrate each term separately:

$$
X_t = X_0 + \int_0^t \mu ds + \int_0^t \sigma dW_s = x_0 + \mu t + \sigma W_t
$$


*What this means*: The process equals its starting value plus a linear trend plus a scaled Brownian motion.

**Step 2: Find the Expected Value**
*The math*:

$$
\mathbb{E}[X_t] = \mathbb{E}[x_0 + \mu t + \sigma W_t] = x_0 + \mu t + \sigma \mathbb{E}[W_t] = x_0 + \mu t
$$


*The intuition*: On average, the process grows linearly at rate $\mu$. The random part averages to zero.

**Step 3: Find the Variance**
*The math*:

$$
\text{Var}[X_t] = \text{Var}[x_0 + \mu t + \sigma W_t] = \sigma^2 \text{Var}[W_t] = \sigma^2 t
$$


*The intuition*: Uncertainty grows linearly with time. After time $t$, we're uncertain by about $\sigma\sqrt{t}$.

**💰 Financial Applications**:
- **Interest Rates**: Vasicek model uses this for short rates
- **Log Stock Prices**: Black-Scholes assumes log prices follow this
- **Currency Rates**: Many FX models start with this foundation

**🎯 Key Insight**: This process has **linear drift** and **linear variance growth**—the hallmark of Brownian motion!

**📊 Visual Check**: Plot $X_t$ vs $t$ and you'll see a jagged line trending upward (if $\mu \\gt 0$) with increasing "wiggliness" over time.

> 📌 Checkpoint
> - Starting from $X_t = x_0 + \mu t + \sigma W_t$, can you re-derive $\mathbb{E}[X_t]$ and $\mathrm{Var}(X_t)$ without looking?
> - How does $\mathrm{Var}(X_t)$ scale with $t$? What does that imply about uncertainty growth?

> 🧪 Try It
> Let $x_0=1$, $\mu=-0.2$, $\sigma=0.5$, $t=3$. Compute $\mathbb{E}[X_t]$ and $\mathrm{std}(X_t)$. Interpret the sign of the drift with the randomness magnitude.

---

<a id="problem-3"></a>
### Problem 3: The Famous Log Trick - Why Black-Scholes Works

**The Scenario**: You're modeling Apple stock price $S_t$. The price changes randomly, but you want to work with log prices $\ln S_t$ because they're easier to handle mathematically. This is the secret sauce behind Black-Scholes!

**The Question**: Starting from $dS_t = \mu S_t dt + \sigma S_t dW_t$, apply Itô to $f(S)=\ln S$ to derive the log dynamics.

**💡 The Big Picture**:
- Stock prices are multiplicative (percentage changes)
- Log prices are additive (absolute changes)
- Itô's lemma connects these two worlds
- The result is the foundation of option pricing!

**🔧 Step-by-Step Magic**:

**Step 1: Apply Itô's Lemma to $f(S) = \ln S$**
*What Itô tells us*: For any smooth function $f(S)$, we have:

$$
df(S_t) = f'(S_t)dS_t + \frac{1}{2}f''(S_t)(dS_t)^2
$$


For $f(S) = \ln S$:
- $f'(S) = \frac{1}{S}$ (the derivative of ln)
- $f''(S) = -\frac{1}{S^2}$ (the second derivative)

So:

$$
d(\ln S_t) = \frac{1}{S_t}dS_t - \frac{1}{2S_t^2}(dS_t)^2
$$

**Step 2: Plug in the Stock SDE**
*Substitute*: $dS_t = \mu S_t dt + \sigma S_t dW_t$

$$
d(\ln S_t) = \frac{1}{S_t}(\mu S_t dt + \sigma S_t dW_t) - \frac{1}{2S_t^2}\sigma^2 S_t^2 dt
$$


**Step 3: The Beautiful Simplification**
Cancel the $S_t$ terms:

$$
d(\ln S_t) = \mu dt + \sigma dW_t - \frac{1}{2}\sigma^2 dt = \left(\mu - \frac{1}{2}\sigma^2\right)dt + \sigma dW_t
$$


**🎯 The "Aha!" Moment**:
The log of stock price follows **arithmetic Brownian motion** with drift $\mu - \frac{1}{2}\sigma^2$!

**💰 Why This Is Revolutionary**:
- **Before**: Stock prices are multiplicative and hard to work with
- **After**: Log prices are additive and follow simple Brownian motion
- **The Magic**: The $\frac{1}{2}\sigma^2$ term is Jensen's inequality in action!

**🔍 The Famous Correction**:
- **Naive expectation**: Log return should be $\mu$
- **Reality**: Log return is $\mu - \frac{1}{2}\sigma^2$
- **Why**: Volatility creates a "drag" on expected log returns
- **Finance**: This is why high-volatility stocks need higher expected returns!

**📊 Real Example**:
If Apple has $\mu = 10\\%$ and $\sigma = 20\\%$:
- Expected log return = $10\\% - \frac{1}{2}(20\\%)^2 = 8\\%$
- The 2% difference is the "volatility drag"!

**⚠️ Common Confusion**: 
- $\mu$ is the expected **arithmetic** return
- $\mu - \frac{1}{2}\sigma^2$ is the expected **logarithmic** return
- These are different! The difference is the volatility penalty.

> 📌 Checkpoint
> - Why does the $\tfrac12\sigma^2$ term appear when taking logs?
> - Which grows faster on average: $\mathbb{E}[S_t]$ or $\exp(\mathbb{E}[\ln S_t])$?

> 🔬 Expert Insight
> The correction $-\tfrac12\sigma^2$ is the second cumulant / quadratic-variation correction: it converts the arithmetic drift $\mu$ into the geometric (log) drift, exactly the term that converts $\mathbb{E}[S_T]$ into $\exp(\mathbb{E}[\ln S_T])$ via Jensen.

> 🧪 Try It
> For $\mu=6\\%$, $\sigma=30\\%$, $T=2$, compute $\mathbb{E}[\ln S_T]-\ln S_0$ and compare to $\ln\mathbb{E}[S_T]-\ln S_0$.

---

<a id="problem-4"></a>
### Problem 4: Ornstein-Uhlenbeck Process - The Mean Reverter

**The Scenario**: You're modeling interest rates or volatility. These quantities don't just drift forever—they tend to return to some "normal" level. This is the famous mean-reverting process that powers many financial models!

**The Question**: For $dX_t = \kappa(\theta - X_t)dt + \sigma dW_t$ with $X_0$ given, show $\mathbb{E}[X_t] = X_0 e^{-\kappa t} + \theta(1 - e^{-\kappa t})$ and find $\text{Var}(X_t)$.

**💡 The Intuition**:
Think of a rubber band attached to a wall at position $\theta$:
- If you stretch it to $X_0$, it wants to snap back to $\theta$
- The force pulling it back is $\kappa(\theta - X_t)$
- But random shocks $\sigma dW_t$ keep disturbing it
- **$\kappa$**: How strong the "rubber band" is (mean reversion speed)
- **$\theta$**: The "wall" position (long-term mean)
- **$\sigma$**: How much random noise there is

**🔧 Step-by-Step Solution**:

**Step 1: Find the Mean (The Rubber Band Effect)**
*The strategy*: Take expectations of both sides of the SDE:

$$
\mathbb{E}[dX_t] = \mathbb{E}[\kappa(\theta - X_t)dt + \sigma dW_t]
$$


Since $\mathbb{E}[dW_t] = 0$:

$$
\frac{d}{dt}\mathbb{E}[X_t] = \kappa(\theta - \mathbb{E}[X_t])
$$


*This is a linear ODE!* The solution is:

$$
\mathbb{E}[X_t] = X_0 e^{-\kappa t} + \theta(1 - e^{-\kappa t})
$$


**🎯 What This Means**:
- **Short term**: Process remembers where it started ($X_0$)
- **Long term**: Process forgets its starting point and heads to $\theta$
- **The speed**: Determined by $\kappa$ (bigger $\kappa$ = faster mean reversion)

**Step 2: Find the Variance (The Randomness)**
*The trick*: Let $Y_t = X_t - \mathbb{E}[X_t]$ (the deviation from mean)

*Then*: $dY_t = dX_t - d\mathbb{E}[X_t] = \kappa(\theta - X_t)dt + \sigma dW_t - \kappa(\theta - \mathbb{E}[X_t])dt$

*Simplify*: $dY_t = -\kappa Y_t dt + \sigma dW_t$

*This is OU with zero mean!* The variance satisfies:

$$
\frac{d}{dt}\text{Var}[Y_t] = -2\kappa \text{Var}[Y_t] + \sigma^2
$$


*Solve*: $\text{Var}[Y_t] = \frac{\sigma^2}{2\kappa}(1 - e^{-2\kappa t})$

Since $\text{Var}[X_t] = \text{Var}[Y_t]$:

$$
\text{Var}[X_t] = \frac{\sigma^2}{2\kappa}(1 - e^{-2\kappa t})
$$


**💰 Financial Applications**:
- **Interest Rates**: Vasicek model (rates mean-revert to long-term level)
- **Volatility**: Heston model (volatility mean-reverts)
- **Currency**: Many FX models use mean reversion
- **Commodities**: Oil prices tend to return to production costs

**🎯 The Long-Term Behavior**:
As $t \to \infty$:
- **Mean**: $\mathbb{E}[X_t] \to \theta$ (converges to long-term level)
- **Variance**: $\text{Var}[X_t] \to \frac{\sigma^2}{2\kappa}$ (reaches steady state)

**📊 Real Example**:
If interest rates have $\kappa = 2$, $\theta = 5\\%$, $\sigma = 1\\%$:
- **Mean reversion**: Rates are pulled toward 5% at speed 2
- **Steady-state volatility**: $\sqrt{\frac{\sigma^2}{2\kappa}} = \sqrt{\frac{0.01^2}{4}} = 0.5\\%$
- **Interpretation**: In the long run, rates fluctuate around 5% with 0.5% standard deviation

**⚠️ Key Insight**: Mean reversion creates **stationarity**—the process doesn't explode to infinity like geometric Brownian motion!

> 📌 Checkpoint
> - What happens to $\mathbb{E}[X_t]$ and $\mathrm{Var}(X_t)$ as $t\to\infty$?
> - If $\kappa$ doubles, how do the mean and variance curves change?

> 🧪 Try It
> Plot $\mathbb{E}[X_t]$ and $\pm$ one standard deviation bands for two different $\kappa$ values on the same chart. Describe the difference.

---

<a id="problem-5"></a>
### Problem 5: CIR Positivity - The Volatility Guardian

**The Scenario**: You're modeling volatility (like in the Heston model). Volatility can never be negative—it's a measure of uncertainty, not a financial asset. But your SDE $dV_t = \kappa(\theta - V_t)dt + \sigma\sqrt{V_t}dW_t$ could theoretically hit zero. How do we prevent this disaster?

**The Question**: State the Feller condition and explain (intuitively) why it helps prevent $V_t$ from hitting zero.

**💡 The Problem**:
The CIR process has a square root in the diffusion term: $\sigma\sqrt{V_t}dW_t$
- When $V_t \approx 0$, the random term becomes tiny
- But the drift $\kappa(\theta - V_t)$ might not be strong enough to pull it away
- If the process hits zero, it could get "stuck" there
- **Disaster**: Negative volatility makes no financial sense!

**🔧 The Feller Condition**:
**$2\kappa\theta \geq \sigma^2$**

**🎯 The Intuition - A Tug of War**:

**When $V_t$ is near zero**:
- **Random force**: $\sigma\sqrt{V_t}dW_t \approx 0$ (tiny because $\sqrt{V_t} \approx 0$)
- **Deterministic force**: $\kappa(\theta - V_t) \approx \kappa\theta$ (pulls toward $\theta$)

**The Battle**:
- **Random forces** try to keep $V_t$ at zero (they're small but persistent)
- **Deterministic forces** try to pull $V_t$ away from zero (they're strong if $\kappa\theta$ is big)

**The Feller Condition Ensures Victory**:
- **$2\kappa\theta \geq \sigma^2$** means the deterministic pull is strong enough
- The drift can overcome any random fluctuations
- The process gets "kicked away" from zero before it can get stuck

**💰 Financial Reality Check**:
- **Volatility**: Must stay positive (measures uncertainty)
- **Interest Rates**: In CIR model, rates must stay positive
- **Variance**: In Heston model, variance must stay positive
- **All these**: Need Feller condition to prevent negative values!

**📊 Real Example**:
If $\kappa = 2$, $\theta = 0.04$, $\sigma = 0.3$:
- **Feller check**: $2 \times 2 \times 0.04 = 0.16$ vs $\sigma^2 = 0.09$
- **Result**: $0.16 \\gt 0.09$ ✓ (Feller condition satisfied — but only barely, ratio $\approx 1.78$)
- **Interpretation**: The mean reversion is strong enough to prevent volatility from hitting zero *almost surely*; in simulation, however, paths can still spend long stretches near zero, so naive Euler discretisations may still produce small or negative values.

**⚠️ What Happens If Feller Fails**:
- Process can hit zero and get "absorbed"
- Volatility becomes zero forever (unrealistic!)
- Option pricing breaks down
- Risk models fail catastrophically

**🎯 The Deep Insight**:
The Feller condition is about **balance**:
- **Too much randomness** ($\sigma^2$ large) → Process can get stuck at zero
- **Too little mean reversion** ($\kappa\theta$ small) → Process can't escape zero
- **Perfect balance** ($2\kappa\theta \geq \sigma^2$) → Process stays positive forever

**🔍 Why This Matters in Practice**:
- **Model Validation**: Always check Feller condition before using CIR
- **Parameter Calibration**: Ensure parameters satisfy the condition
- **Risk Management**: Models that violate Feller can give wrong prices
- **Regulatory**: Many risk models require positive volatility

> 📌 Checkpoint
> - State the Feller condition. What happens qualitatively if it is violated?
> - Near zero, which force dominates—drift back to $\theta$ or diffusion? Why?

> 🧪 Try It
> With $(\kappa,\theta,\sigma)=(1.5,0.04,0.5)$, does the Feller condition hold? What risk does this pose in simulations and in pricing?

---

## 🧠 Conceptual & Theory Solutions: The Deep Stuff (6–10)

<a id="problem-6"></a>
### Problem 6: Strong vs Weak Solutions - The Path vs Distribution Debate

**The Scenario**: You're building a quantitative trading system. Sometimes you need to know exactly what path an asset will take (for hedging). Other times, you only care about the final distribution (for pricing). These are fundamentally different mathematical concepts!

**The Question**: Define both. Give one finance task that requires a strong solution and one where a weak solution suffices.

**💡 The Intuition**:
- **Strong solution**: "I know the exact path the asset will take"
- **Weak solution**: "I know the distribution of where the asset will end up"

**🔧 The Mathematical Definitions**:

**Strong Solution**:
- Given a **specific** Brownian motion $W_t$, we can construct the solution $X_t$ path-by-path
- The solution is adapted to the filtration generated by $W_t$
- **Think**: "If I know the exact random shocks, I know the exact asset path"

**Weak Solution**:
- We only care about the **distribution** of $X_t$, not the specific path
- We can construct a Brownian motion and solution together on some probability space
- **Think**: "I don't care about the exact path, just the final probabilities"

**💰 Financial Applications**:

**Strong Solution Required - Dynamic Hedging**:
- **Task**: Delta hedging an option portfolio
- **Why strong**: You need to know the exact path to determine hedge ratios at each time
- **Example**: "If the stock goes to USD 105 at 2pm, I need to buy 0.3 shares"
- **Reality**: Traders need strong solutions for real-time hedging

**Weak Solution Sufficient - Option Pricing**:
- **Task**: Pricing a European call option
- **Why weak**: You only care about the distribution of the final stock price
- **Example**: "What's the probability the stock ends up above USD 110?"
- **Reality**: Risk-neutral pricing only needs distributions

**🎯 The Key Insight**:
- **Strong solutions**: For **path-dependent** problems (hedging, American options, barriers)
- **Weak solutions**: For **distribution-dependent** problems (European options, risk measures)

**⚠️ Common Confusion**:
- **Not about difficulty**: Strong ≠ hard, Weak ≠ easy
- **About information**: Strong = path-dependent vs distribution-dependent
- **Both are useful**: Different problems need different types of solutions

**🔍 Why This Matters**:
- **Model Choice**: Some SDEs have weak solutions but no strong solutions
- **Numerical Methods**: Strong solutions need path-by-path simulation
- **Risk Management**: Some risks are path-dependent, others are terminal
- **Regulatory**: Some models require strong solutions for stress testing

> 📌 Checkpoint
> - Which do you need for pricing a European option? For delta-hedging a barrier option?
> - Why can weak existence be sufficient for many pricing problems?

> 🔬 Expert Insight
> In calibration, weak solutions often suffice because likelihoods or moment conditions depend on marginal laws, not sample-path adaptiveness. For hedging backtests, you need strong solutions to define predictable strategies.

> 🧪 Try It
> Give an example of a model with weak existence but no strong solution, and explain the practical implication for pricing vs hedging.

---

<a id="problem-7"></a>
### Problem 7: Pathwise Uniqueness vs Uniqueness in Law - The Uniqueness Twins

**The Scenario**: You've solved an SDE and got a solution. But wait—could there be other solutions? And if so, are they the "same" solution? This gets tricky because there are two different ways to think about "sameness" in stochastic calculus!

**The Question**: Define and give a brief example where they differ.

**💡 The Intuition**:
- **Pathwise uniqueness**: "If I give you the same random shocks, you get the same path"
- **Uniqueness in law**: "All solutions have the same distribution, even if they live in different universes"

**🔧 The Mathematical Definitions**:

**Pathwise Uniqueness**:
- Given the **same** Brownian motion and initial condition, any two solutions are indistinguishable a.s.
- **Think**: "Same random shocks → Same path"
- **Reality**: This is what we usually want for practical applications

**Uniqueness in Law**:
- All solutions have the **same distribution**, but may live on different probability spaces
- **Think**: "Different universes, same probabilities"
- **Reality**: This is weaker but sometimes all we can get

**🎯 The Famous Example - Tanaka Equation**:
**$dX_t = \text{sgn}(X_t)dW_t$ with $X_0 = 0$**

**Why This Is Tricky**:
- **$\text{sgn}(0)$ is undefined!** (What's the sign of zero?)
- **No strong solution exists**: there is no solution adapted to the filtration of a *given* $W$.
- **Weak solutions exist** (a Brownian motion $X$ together with a Brownian motion $W = \int_0^\cdot \text{sgn}(X_s) dX_s$ can be constructed on some space), and **uniqueness in law holds**.
- **Pathwise uniqueness fails**: if $X$ solves $dX = \mathrm{sgn}(X)dW$, then by symmetry of the sign function — $\mathrm{sgn}(-x) = -\mathrm{sgn}(x)$ — the process $-X$ also solves $dX = \mathrm{sgn}(X)dW$ against the same $W$, giving two distinct solutions for the same driving Brownian motion.

**🔍 What This Means**:
- **No strong solution**: you cannot reconstruct $X$ from the path of $W$ alone.
- **Pathwise uniqueness fails**: $X$ and $-X$ are both weak solutions.
- **Uniqueness in law holds**: every weak solution is a Brownian motion, so all solutions have the same distribution.

**💰 Financial Implications**:
- **Model Validation**: Some models lack pathwise uniqueness (or even strong solutions), yet still have a well-defined distribution
- **Numerical Methods**: Different algorithms might give different paths
- **Risk Management**: Distribution matters more than specific paths
- **Regulatory**: Focus on uniqueness in law for risk measures

**⚠️ The Deep Insight**:
- **Pathwise uniqueness**: Stronger condition, easier to work with
- **Uniqueness in law**: Weaker condition, but sufficient for pricing
- **Tanaka example**: Shows they're genuinely different concepts
- **Practical takeaway**: Focus on what you actually need for your application

> 📌 Checkpoint
> - Provide one example where pathwise uniqueness fails but uniqueness in law holds (name the SDE).
> - Why is uniqueness in law often enough for distributional pricing questions?

> 🧪 Try It
> Consider $dX_t = |X_t|^{1/2} dW_t$, $X_0=0$. Discuss (at a high level) existence/uniqueness issues and what this implies about using this model for hedging vs pricing.

**🔍 Why This Matters**:
- **Model Choice**: Some SDEs have uniqueness in law but not pathwise
- **Numerical Stability**: Pathwise uniqueness ensures stable algorithms
- **Risk Management**: Uniqueness in law is enough for most applications
- **Theoretical Foundation**: Understanding these concepts prevents modeling errors

---

<a id="problem-8"></a>
### Problem 8: Yamada–Watanabe Principle - The Existence-Uniqueness Bridge

**The Scenario**: You're building a financial model and need to prove that your SDE has a unique solution. But proving existence and uniqueness separately is hard! The Yamada–Watanabe principle gives you a clever shortcut that's used throughout quantitative finance.

**The Question**: State (informally) the principle and explain why it is useful in finance modeling.

**💡 The Intuition**:
- **Weak existence**: "I can construct some solution with the right distribution"
- **Pathwise uniqueness**: "Given the same randomness, there's only one path"
- **Yamada–Watanabe**: "If both are true, then there's a unique strong solution!"

**🔧 The Yamada–Watanabe Principle**:
**If there exists a weak solution and pathwise uniqueness holds, then there exists a unique strong solution.**

**🎯 Why This Is Brilliant**:
- **Two-step proof**: Prove weak existence + pathwise uniqueness → get strong solution
- **Easier than direct proof**: Proving strong existence directly is often very hard
- **Practical bridge**: Connects theoretical existence to practical uniqueness

**💰 Finance Applications**:

**Step 1: Weak Existence (Often Easy)**:
- Use compactness arguments
- Apply martingale methods
- Use Girsanov transformations
- **Example**: "I can construct a solution with the right distribution"

**Step 2: Pathwise Uniqueness (Often Harder)**:
- Use Lipschitz conditions
- Apply Gronwall's inequality
- Use coefficient regularity
- **Example**: "Given the same randomness, there's only one path"

**Step 3: Yamada–Watanabe Magic**:
- **Conclusion**: "Therefore, there exists a unique strong solution!"
- **Reality**: This is what we need for practical applications

**🔍 Real Finance Examples**:

**Black-Scholes Model**:
- **Weak existence**: Easy (geometric Brownian motion exists)
- **Pathwise uniqueness**: Easy (Lipschitz coefficients)
- **Result**: Unique strong solution for stock prices

**Heston Model**:
- **Weak existence**: Harder (CIR process with Feller condition)
- **Pathwise uniqueness**: Harder (square root diffusion)
- **Result**: Unique strong solution for volatility

**🎯 The Deep Insight**:
- **Weak existence**: About distributions (what we can construct)
- **Pathwise uniqueness**: About paths (what we can control)
- **Strong solution**: About both (what we actually need)
- **The bridge**: Connects the theoretical to the practical

**⚠️ Common Applications**:
- **Model Validation**: Prove your SDE has a unique solution
- **Numerical Methods**: Ensure algorithms converge to the right answer
- **Risk Management**: Guarantee that models are well-posed
- **Regulatory**: Meet requirements for model approval

**🔍 Why This Matters**:
- **Theoretical Foundation**: Ensures models are mathematically sound
- **Practical Implementation**: Enables reliable numerical methods
- **Risk Management**: Prevents model failures and arbitrage
- **Regulatory Compliance**: Meets requirements for model approval

---

<a id="problem-9"></a>
### Problem 9: Itô vs Stratonovich Conversion - The Integration Wars

**The Scenario**: You're working with stochastic integrals and notice there are two different ways to define them: Itô and Stratonovich. They give different answers! But there's a beautiful conversion formula that connects them. This is crucial for understanding why different numerical methods work.

**The Question**: For smooth $\sigma(x)$, prove the conversion formula $\int\sigma(X_s)\circ dW_s = \int\sigma(X_s)dW_s + \frac{1}{2}\int\sigma'(X_s)\sigma(X_s)ds$.

**💡 The Intuition**:
- **Itô integral**: Uses the left endpoint (like Riemann sums)
- **Stratonovich integral**: Uses the midpoint (like trapezoidal rule)
- **The difference**: Comes from the quadratic variation of Brownian motion
- **The conversion**: Connects these two different approaches

**🔧 Step-by-Step Proof**:

**Step 1: Stratonovich Definition**
*The average-endpoint rule* (note: the average is taken in *state*, $\tfrac12(X_{t_i}+X_{t_{i+1}})$, not in time):

$$
\int_0^t \sigma(X_s) \circ dW_s = \lim_{|\Pi| \to 0} \sum_{i} \sigma\left(\frac{X_{t_i} + X_{t_{i+1}}}{2}\right)(W_{t_{i+1}} - W_{t_i})
$$


*Why average-endpoint?* It is symmetric in the two endpoints and recovers the classical chain rule for smooth functions of $X$.

**Step 2: Taylor Expansion**
*Expand around the left endpoint*:

$$
\sigma\left(\frac{X_{t_i} + X_{t_{i+1}}}{2}\right) \approx \sigma(X_{t_i}) + \sigma'(X_{t_i})\frac{X_{t_{i+1}} - X_{t_i}}{2}
$$


*The key insight*: The midpoint is approximately the left endpoint plus half the increment.

**Step 3: Itô's Lemma for the Increment**
What happens to $X_{t_{i+1}} - X_{t_i}$? Writing $\mu_i = \mu(X_{t_i})$ and $\sigma_i = \sigma(X_{t_i})$,

$$
X_{t_{i+1}} - X_{t_i} \approx \mu_i \Delta t + \sigma_i \Delta W_i
$$


*The crucial point*: The increment has both drift and diffusion terms.

**Step 4: The Magic Combination**
*Substitute the increment into the Taylor expansion*:

$$
\sigma\left(\frac{X_{t_i} + X_{t_{i+1}}}{2}\right) \approx \sigma(X_{t_i}) + \sigma'(X_{t_i})\frac{\mu_i \Delta t + \sigma_i \Delta W_i}{2}
$$


*Now multiply by the Brownian increment*:

$$
\sigma\left(\frac{X_{t_i} + X_{t_{i+1}}}{2}\right)(W_{t_{i+1}} - W_{t_i}) \approx \sigma(X_{t_i})\Delta W_i + \tfrac12 \sigma'(X_{t_i})\sigma(X_{t_i})(\Delta W_i)^2
$$


**Step 5: The Limit**
As $|\Pi| \to 0$:
- $\sum \sigma(X_{t_i})\Delta W_i \to \int\sigma(X_s)dW_s$ (Itô integral)
- $\sum \tfrac12 \sigma'(X_{t_i})\sigma(X_{t_i})(\Delta W_i)^2 \to \tfrac12 \int\sigma'(X_s)\sigma(X_s) ds$ (quadratic variation!)

**🎯 The Beautiful Result**:

$$
\int\sigma(X_s)\circ dW_s = \int\sigma(X_s)dW_s + \frac{1}{2}\int\sigma'(X_s)\sigma(X_s)ds
$$


**💰 Financial Applications**:

**Numerical Methods**:
- **Itô**: Used in most financial models (Black-Scholes, Heston)
- **Stratonovich**: Used in some numerical schemes (midpoint methods)
- **Conversion**: Allows switching between approaches

**Model Interpretation**:
- **Itô**: "No look-ahead" (causal, realistic for trading)
- **Stratonovich**: "Symmetric" (follows chain rule, easier math)
- **Choice**: Depends on your application and interpretation

**🔍 Why This Matters**:
- **Numerical Stability**: Different methods use different integrals
- **Model Consistency**: Ensures your model is well-defined
- **Theoretical Foundation**: Connects different approaches to stochastic calculus
- **Practical Implementation**: Allows conversion between methods

**⚠️ The Deep Insight**:
- **Itô integral**: "I can't see the future" (realistic for finance)
- **Stratonovich integral**: "I can see the midpoint" (mathematically convenient)
- **The difference**: Comes from the quadratic variation of Brownian motion
- **The conversion**: Bridges the gap between these approaches

> 📌 Checkpoint
> - Which integral obeys the classical chain rule without correction?
> - Where does the extra $\tfrac12\sigma\sigma'$ term come from in conversion?

> 🔬 Expert Insight
> Midpoint Riemann sums converge to Stratonovich limits by Wong–Zakai approximations; mollified noise restores classical calculus, explaining the chain-rule behavior.

---

<a id="problem-10"></a>
### Problem 10: Stochastic Exponential - The Martingale Multiplier

**The Scenario**: You're working with martingales and need a way to "multiply" them that preserves the martingale property. The stochastic exponential is the perfect tool—it's like the exponential function but for stochastic processes!

**The Question**: Let $M_t$ be a continuous local martingale. Define $\mathcal{E}(M)_t$ and show $d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t$. Explain why $\mathcal{E}(M) \\gt 0$.

**💡 The Intuition**:
- **Ordinary exponential**: $e^x$ solves $df = f dx$
- **Stochastic exponential**: $\mathcal{E}(M)$ solves $df = f dM$ (but with a correction term!)
- **The magic**: It preserves the martingale property
- **The positivity**: It's always positive (like $e^x$)

**🔧 Step-by-Step Solution**:

**Step 1: The Definition**

$$
\mathcal{E}(M)_t = \exp\left(M_t - \frac{1}{2}[M,M]_t\right)
$$


*Why this form?* The $-\frac{1}{2}[M,M]_t$ term is the "stochastic correction" that makes it work!

**Step 2: Apply Itô's Lemma**
Let $f(x,y) = e^{x-y/2}$ and set $x = M_t$, $y = [M,M]_t$

*The partial derivatives*:
- $\frac{\partial f}{\partial x} = e^{x-y/2} = \mathcal{E}(M)_t$
- $\frac{\partial f}{\partial y} = -\frac{1}{2}e^{x-y/2} = -\frac{1}{2}\mathcal{E}(M)_t$
- $\frac{\partial^2 f}{\partial x^2} = e^{x-y/2} = \mathcal{E}(M)_t$

*Itô's lemma gives*:

$$
df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{1}{2}\frac{\partial^2 f}{\partial x^2}(dx)^2
$$


**Step 3: Substitute the Variables**
Substitute $x = M_t$, $y = [M,M]_t$:

$$
d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t - \frac{1}{2}\mathcal{E}(M)_t d[M,M]_t + \frac{1}{2}\mathcal{E}(M)_t (dM_t)^2
$$


**Step 4: The Beautiful Cancellation**
Use $(dM_t)^2 = d[M,M]_t$:

$$
d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t - \frac{1}{2}\mathcal{E}(M)_t d[M,M]_t + \frac{1}{2}\mathcal{E}(M)_t d[M,M]_t
$$


The $d[M,M]_t$ terms cancel!:

$$
d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t
$$


**🎯 The "Aha!" Moment**:
The stochastic exponential satisfies the **simplest possible SDE**: $d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t$!

**💰 Why This Is Revolutionary**:
- **Local-martingale preservation**: If $M$ is a (local) martingale, then $\mathcal{E}(M)$ is a positive local martingale; under integrability conditions (e.g., Novikov/Kazamaki), it is a true martingale
- **Yor's product formula**: for two continuous local martingales $M, N$, $\mathcal{E}(M)\mathcal{E}(N) = \mathcal{E}(M + N + [M,N])$ (the extra $[M,N]$ term is the stochastic correction)
- **Positivity**: Always positive (crucial for financial applications)
- **Foundation**: This is how we build positive martingales!

**🔍 The Positivity Proof**:
Why $\mathcal{E}(M) \\gt 0$?
- **$\mathcal{E}(M)_t = \exp(\text{something})$** (exponential of something)
- **$\exp(\text{anything}) \\gt 0$** (exponential is always positive)
- **Therefore**: $\mathcal{E}(M)_t \\gt 0$ always!

**💰 Financial Applications**:

**Risk-Neutral Pricing**:
- **Girsanov theorem**: Uses stochastic exponentials to change measures
- **Radon-Nikodym derivative**: $\frac{d\mathbb{Q}}{d\mathbb{P}} = \mathcal{E}(-\int \theta dW)$
- **Measure changes**: Essential for risk-neutral pricing

**Portfolio Theory**:
- **Self-financing portfolios**: Use stochastic exponentials
- **Numeraire changes**: Transform between different reference assets
- **Arbitrage-free pricing**: Foundation of modern finance

**🎯 The Deep Insight**:
- **Ordinary exponential**: $e^x$ solves $df = f dx$
- **Stochastic exponential**: $\mathcal{E}(M)$ solves $df = f dM$ (with correction!)
- **The correction**: $-\frac{1}{2}[M,M]_t$ accounts for quadratic variation
- **The result**: A positive martingale that's easy to work with

**⚠️ Common Applications**:
- **Change of measure**: Girsanov theorem
- **Positive martingales**: Building blocks for pricing
- **Numeraire changes**: Switching between different reference assets
- **Risk-neutral pricing**: Foundation of derivative pricing

> 📌 Checkpoint
> - Starting from $\mathcal{E}(M)_t=\exp(M_t-\tfrac12[M,M]_t)$, can you derive $d\mathcal{E}(M)_t=\mathcal{E}(M)_t dM_t$ using Itô?
> - Why is $\mathcal{E}(M)_t\\gt0$ always? Why is this important in finance?

> 🧪 Try It
> Let $M_t=\int_0^t \theta  dW_s$ with constant $\theta$. Write $\mathcal{E}(M)_t$ explicitly and verify it's a martingale (hint: Novikov).

---

## 🎯 Generators, Kolmogorov, and Girsanov Solutions: The PDE Connection (11–14)

<a id="problem-11"></a>
### Problem 11: Generator of GBM - The PDE Machine

**The Scenario**: You're pricing options and need to understand how the stock price affects option values. The generator is like a "PDE machine" that converts stochastic processes into partial differential equations. This is the foundation of Black-Scholes!

**The Question**: For $dS_t = \mu S_t dt + \sigma S_t dW_t$, compute $\mathcal{L} f(s)$ and write the backward equation for $u(t,s)$ with terminal data $u(T,s)=\varphi(s)$.

**💡 The Intuition**:
- **Generator**: Tells you how a function changes as the process evolves
- **Backward equation**: Describes how option prices evolve backward in time
- **The connection**: Generators create PDEs that govern option pricing
- **The magic**: Stochastic processes become deterministic PDEs!

**🔧 Step-by-Step Solution**:

**Step 1: The Generator Formula**
For any SDE $dX_t = \mu(X_t)dt + \sigma(X_t)dW_t$, the generator is:

$$
\mathcal{L} f(x) = \mu(x) f'(x) + \frac{1}{2}\sigma^2(x) f''(x)
$$


*Why this form?* It captures both the drift (first derivative) and diffusion (second derivative) effects.

**Step 2: Apply to GBM**
For $dS_t = \mu S_t dt + \sigma S_t dW_t$:
- $\mu(s) = \mu s$ (drift is proportional to price)
- $\sigma(s) = \sigma s$ (volatility is proportional to price)

*Substitute into the generator*:

$$
\mathcal{L} f(s) = \mu s f'(s) + \frac{1}{2}\sigma^2 s^2 f''(s)
$$


**Step 3: The Backward Kolmogorov Equation**
*The backward equation is*:

$$
\frac{\partial u}{\partial t} + \mathcal{L} u = 0
$$


*Substitute the generator*:

$$
\frac{\partial u}{\partial t} + \mu s \frac{\partial u}{\partial s} + \frac{1}{2}\sigma^2 s^2 \frac{\partial^2 u}{\partial s^2} = 0
$$


*With terminal condition*: $u(T,s) = \varphi(s)$

**🎯 The "Aha!" Moment**:
This connects GBM to a deterministic PDE. To go from the generator equation to the **option pricing** PDE, take the discounted-payoff representation under $\mathbb{Q}$: $v(t,s) = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\varphi(S_T)\mid S_t = s]$. Differentiating the discount factor produces the $-rv$ term, while the $\mathbb{Q}$-drift on $S$ replaces $\mu$ by $r$. The pricing PDE for $v(t,s)$ is therefore:

$$
\frac{\partial v}{\partial t} + r s   \frac{\partial v}{\partial s} + \frac{1}{2}\sigma^2 s^2   \frac{\partial^2 v}{\partial s^2} - r v = 0,
$$

with terminal condition $v(T,s)=\varphi(s)$.

**💰 Financial Applications**:

**Option Pricing**:
- **Call option**: $\varphi(s) = \max(s - K, 0)$
- **Put option**: $\varphi(s) = \max(K - s, 0)$
- **Barrier option**: $\varphi(s) = \max(s - K, 0) \mathbf{1}_{s \\gt H}$

**Risk Management**:
- **Delta**: $\frac{\partial u}{\partial s}$ (sensitivity to stock price)
- **Gamma**: $\frac{\partial^2 u}{\partial s^2}$ (sensitivity of delta)
- **Theta**: $\frac{\partial u}{\partial t}$ (time decay)

**🔍 Why This Matters**:
- **PDE methods**: Solve the equation numerically (finite differences)
- **Analytical solutions**: Black-Scholes formula comes from solving this PDE
- **Risk management**: Greeks come from partial derivatives
- **Model extension**: Add jumps, stochastic volatility, etc.

**⚠️ The Deep Insight**:
- **Stochastic process**: $dS_t = \mu S_t dt + \sigma S_t dW_t$ (random)
- **Generator**: $\mathcal{L} f(s) = \mu s f'(s) + \frac{1}{2}\sigma^2 s^2 f''(s)$ (deterministic)
- **PDE**: $\frac{\partial u}{\partial t} + \mathcal{L} u = 0$ (deterministic)
- **The magic**: Randomness becomes deterministic through expectations!

> 📌 Checkpoint
> - Write $\mathcal{L}$ for GBM and for OU. What changes?
> - Which term in the PDE maps to delta and which to gamma?

---

<a id="problem-12"></a>
### Problem 12: Fokker–Planck for OU - The Density Evolution

**The Scenario**: You're modeling interest rates with the Vasicek model (which uses OU process). You need to understand how the probability distribution of rates evolves over time. The Fokker–Planck equation is your tool—it tells you how probability densities change!

**The Question**: Derive the forward Kolmogorov PDE for the density $p(t,x)$ of the OU process.

**💡 The Intuition**:
- **Backward equation**: "Given where I end up, what's the probability of getting there?"
- **Forward equation**: "Given where I start, where am I likely to end up?"
- **The density**: $p(t,x)$ is the probability density at time $t$ and position $x$
- **The evolution**: How does this density change over time?

**🔧 Step-by-Step Derivation**:

**Step 1: The OU Process**

$$
dX_t = \kappa(\theta - X_t)dt + \sigma dW_t
$$


*What this means*:
- **Drift**: $\kappa(\theta - X_t)$ (pulls toward $\theta$)
- **Diffusion**: $\sigma dW_t$ (random shocks)
- **Mean reversion**: $\kappa$ controls the speed

**Step 2: The Forward Kolmogorov Equation**
For any SDE $dX_t = \mu(X_t)dt + \sigma(X_t)dW_t$, the forward equation is:

$$
\frac{\partial p}{\partial t} = -\frac{\partial}{\partial x}[\mu(x)p] + \frac{1}{2}\frac{\partial^2}{\partial x^2}[\sigma^2(x)p]
$$


*Why this form?* It describes how probability "flows" through the process.

**Step 3: Apply to OU Process**
For OU: $\mu(x) = \kappa(\theta - x)$ and $\sigma(x) = \sigma$

*Substitute*:

$$
\frac{\partial p}{\partial t} = -\frac{\partial}{\partial x}[\kappa(\theta - x)p] + \frac{1}{2}\frac{\partial^2}{\partial x^2}[\sigma^2 p]
$$


**Step 4: Expand the Derivatives**
*First term*: $-\frac{\partial}{\partial x}[\kappa(\theta - x)p] = \kappa \frac{\partial}{\partial x}\big[(x-\theta)p\big]$

*Second term*: $\frac{1}{2}\frac{\partial^2}{\partial x^2}[\sigma^2 p] = \frac{\sigma^2}{2}\frac{\partial^2 p}{\partial x^2}$

*Combine*:

$$
\frac{\partial p}{\partial t} = -\frac{\partial}{\partial x}\big[\kappa(\theta - x)p\big] + \frac{\sigma^2}{2}\frac{\partial^2 p}{\partial x^2} = \kappa \frac{\partial}{\partial x}\big[(x-\theta)p\big] + \frac{\sigma^2}{2}\frac{\partial^2 p}{\partial x^2}
$$


**🎯 The "Aha!" Moment**:
This PDE describes how the probability density of interest rates evolves over time!

**💰 Financial Applications**:

**Interest Rate Modeling**:
- **Vasicek model**: Uses OU process for short rates
- **Bond pricing**: Need to know the distribution of rates
- **Risk management**: VaR calculations require density evolution
- **Regulatory**: Stress testing needs distribution forecasts

**Volatility Modeling**:
- **Heston model**: Uses OU for volatility
- **Option pricing**: Need volatility distribution
- **Risk management**: Volatility risk requires density evolution

**🔍 What Each Term Means**:

**$\kappa \frac{\partial}{\partial x}[(x-\theta)p]$**: **Mean-reverting drift term**
- Transports probability mass toward the long-run mean $\theta$
- Stronger mean reversion → faster relaxation to stationarity

**$\frac{\sigma^2}{2}\frac{\partial^2 p}{\partial x^2}$**: **Diffusion effect**
- Spreads out the probability mass
- Higher volatility → wider distribution

**📊 Real Example**:
If $\kappa = 2$, $\theta = 5\\%$, $\sigma = 1\\%$:
- **Mean reversion**: Rates pulled toward 5% at speed 2
- **Steady state**: Distribution centered at 5% with stationary variance $\frac{\sigma^2}{2\kappa} = \frac{0.01^2}{4} = 2.5\times 10^{-5}$
- **Interpretation**: In the long run, rates fluctuate around 5% with standard deviation $\sqrt{2.5\times 10^{-5}} = 0.5\\%$

**⚠️ The Deep Insight**:
- **Backward equation**: "Where did I come from?" (option pricing)
- **Forward equation**: "Where am I going?" (density evolution)
- **The connection**: Both describe the same process from different perspectives
- **The utility**: Forward equation is perfect for risk management and forecasting

> 📌 Checkpoint
> - For OU, which coefficients of the PDE depend on $x$? Which are constants?
> - How would the forward equation change if $\sigma$ depended on $x$?

---

<a id="problem-13"></a>
### Problem 13: Novikov Check - The Martingale Guardian

**The Scenario**: You're working with Girsanov's theorem to change probability measures (essential for risk-neutral pricing). But before you can use it, you need to check that your "change of measure" process is actually a martingale. Novikov's condition is your guardian—it tells you when this works!

**The Question**: For $\theta_t \equiv \theta \in \mathbb{R}$, verify Novikov's condition over $[0,T]$ and conclude that $Z_T = \exp(-\theta W_T - \frac{1}{2}\theta^2 T)$ is a martingale.

**💡 The Intuition**:
- **Change of measure**: Transform from real-world to risk-neutral probabilities
- **The process**: $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$ is the "exchange rate"
- **The problem**: $Z_t$ might not be a martingale (could explode!)
- **Novikov's condition**: Ensures $Z_t$ is well-behaved

**🔧 Step-by-Step Solution**:

**Step 1: Novikov's Condition**
*The condition*: $\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T \theta_s^2 ds\right)\right] \\lt \infty$

*What this means*: The "volatility" of the change of measure can't be too large, or the process explodes.

**Step 2: Apply to Constant $\theta$**
For $\theta_t \equiv \theta$:

$$
\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T \theta^2 ds\right)\right] = \exp\left(\frac{1}{2}\theta^2 T\right) \\lt \infty
$$

(the inner integral is deterministic, so the outer expectation drops away).


*Why this works*: The expectation is finite for any finite $T$ and $\theta$.

**Step 3: Martingale Property**
*Since Novikov's condition holds*, $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$ is a martingale.

*The magic*: This means the change of measure is well-defined and doesn't explode.

**Step 4: Verification**
Apply Itô's lemma to $Z_t$:

$$
dZ_t = Z_t(-\theta dW_t - \frac{1}{2}\theta^2 dt + \frac{1}{2}\theta^2 dt) = -\theta Z_t dW_t
$$


**The result**: $dZ_t = -\theta Z_t dW_t$ (no drift term!), so $Z$ is a continuous local martingale — in fact, $Z = \mathcal{E}(-\theta W)$ is the stochastic exponential.

*Conclusion (Girsanov density theorem)*: because Novikov's condition holds, $Z$ is not just a local martingale but a **true martingale** on $[0,T]$. Novikov directly implies $\mathbb{E}[Z_T] = 1$ and the closure property needed for the conditional-expectation identities.

**🎯 The "Aha!" Moment**:
Novikov's condition ensures that the change of measure process is well-behaved and doesn't explode!

**💰 Financial Applications**:

**Risk-Neutral Pricing**:
- **Black-Scholes**: $\theta = \frac{\mu - r}{\sigma}$ (market price of risk)
- **Girsanov theorem**: Changes the drift from $\mu$ to $r$
- **Option pricing**: Essential for risk-neutral valuation

**Model Validation**:
- **Parameter bounds**: $\theta$ can't be too large
- **Numerical stability**: Prevents explosion in simulations
- **Risk management**: Ensures models are well-posed

**🔍 Why This Matters**:

**Without Novikov's Condition**:
- **Explosion**: $Z_t$ could grow to infinity
- **Arbitrage**: Risk-neutral pricing breaks down
- **Numerical failure**: Simulations become unstable
- **Model collapse**: The entire framework fails

**With Novikov's Condition**:
- **Stability**: $Z_t$ stays bounded
- **Arbitrage-free**: Risk-neutral pricing works
- **Numerical stability**: Simulations converge
- **Model validity**: The framework is sound

**📊 Real Example**:
If $\mu = 10\\%$, $r = 5\\%$, $\sigma = 20\\%$:
- **Market price of risk**: $\theta = \frac{0.10 - 0.05}{0.20} = 0.25$
- **Novikov check**: $\exp(0.5 \times 0.25^2 \times T) = \exp(0.03125 \times T)$
- **Result**: Finite for any $T$ ✓ (condition satisfied)

**⚠️ The Deep Insight**:
- **Novikov's condition**: Prevents the change of measure from exploding
- **The process**: $Z_t$ is the "exchange rate" between probability measures
- **The stability**: Ensures that risk-neutral pricing is well-defined
- **The utility**: Foundation of modern derivative pricing theory

---

<a id="problem-14"></a>
### Problem 14: Measure-Changed GBM

**Question**: Under $\mathbb{P}: dS_t = \mu S_t dt + \sigma S_t dW_t$. Define $\theta = (\mu-r)/\sigma$ and set $Z_t = \mathcal{E}(-\int\theta dW)_t$. Show that under $\mathbb{Q}$ with $d\mathbb{Q} = Z_T d\mathbb{P}$, $S$ follows $dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$.

**Solution**:

**Step 0: Novikov precondition**
The Girsanov change of measure requires $\mathcal{E}(-\int\theta dW)$ to be a true martingale. By Problem 13, Novikov's condition for the integrand $-\theta$ (which has the same modulus as $\theta$) holds for all finite $T$ when $\theta$ is constant. With that in hand:

**Step 1: Girsanov's theorem**
Under $\mathbb{Q}$, $W_t^{\mathbb{Q}} = W_t + \int_0^t \theta ds$ is a Brownian motion.

**Step 2: Transform the SDE**

$$
dS_t = \mu S_t dt + \sigma S_t dW_t = \mu S_t dt + \sigma S_t (dW_t^{\mathbb{Q}} - \theta dt)
$$


**Step 3: Simplify**

$$
dS_t = (\mu - \sigma\theta) S_t dt + \sigma S_t dW_t^{\mathbb{Q}}
$$


**Step 4: Substitute $\theta = (\mu-r)/\sigma$**

$$
dS_t = \left(\mu - \sigma \cdot \frac{\mu-r}{\sigma}\right) S_t dt + \sigma S_t dW_t^{\mathbb{Q}} = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}
$$


**Financial interpretation**: Under the risk-neutral measure, the stock grows at the risk-free rate $r$.

> 📌 Checkpoint
> - Under $\mathbb{Q}$, what changes in the SDE for $S$ compared to $\mathbb{P}$?
> - What role does $\theta=(\mu-r)/\sigma$ play in the measure change?

> 🧪 Try It
> Suppose $\mu=8\\%$, $r=3\\%$, $\sigma=25\\%$. Write $\theta$, the RN derivative $Z_t$, and the drift of $S$ under $\mathbb{Q}$.

---

## Self-Financing & Pricing Solutions (15–18)

<a id="problem-15"></a>
### Problem 15: Self-Financing Identity

**Question**: Starting from $V_t = \sum_i \theta_i(t) S_i(t)$, derive $dV_t = \sum_i \theta_i(t) dS_i(t)$ under the self-financing condition.

**Solution**:

**Step 1: Apply the Itô product rule to $V_t = \sum_i \theta_i(t) S_i(t)$**
For each $i$, $d(\theta_i S_i) = \theta_i dS_i + S_i d\theta_i + d\theta_i \cdot dS_i$ (the last term is the quadratic covariation), so

$$
dV_t = \sum_i \theta_i(t) dS_i(t) + \sum_i \big[ S_i(t) d\theta_i(t) + d\theta_i(t)\cdot dS_i(t) \big].
$$


**Step 2: Self-financing condition (continuous time)**
The strategy is self-financing if changes in $V$ are entirely due to gains from price moves, i.e.

$$
\sum_i \big[ S_i(t) d\theta_i(t) + d\theta_i(t)\cdot dS_i(t) \big] = 0.
$$

The covariation term $d\theta_i \cdot dS_i$ vanishes automatically when $\theta_i$ has **finite variation** (in particular, when $\theta$ is piecewise-constant or absolutely continuous in time) — which is the standard hypothesis used in continuous-time portfolio models. Under that hypothesis, the condition reduces to $\sum_i S_i d\theta_i = 0$.

**Step 3: Conclusion**

$$
dV_t = \sum_i \theta_i(t) dS_i(t).
$$


**Financial interpretation**: Changes in portfolio value come only from changes in asset prices, not from external cash flows. (The cross-variation term encodes the fact that, in general continuous-time trading, the holdings and prices are *simultaneously* random — for finite-variation $\theta$ it is identically zero.)

> 📌 Checkpoint
> - Why must $\sum_i S_i d\theta_i=0$ for a self-financing strategy?
> - What trading actions would violate self-financing?

> 🧪 Try It
> Show that, in Black–Scholes, choosing $\Delta=\partial_S C$ eliminates the $dW$ term in the replication error.

---

<a id="problem-16"></a>
### Problem 16: Dividends

**Question**: For continuous dividend yield $q$, derive the Black–Scholes PDE with $(r-q)S\partial_S C$.

**Solution**:

**Step 1: Stock dynamics with dividends**
Under $\mathbb{P}$, the cum-dividend stock price evolves as

$$
dS_t = (\mu - q) S_t dt + \sigma S_t dW_t,
$$

i.e. the price ex-distributes dividends continuously at rate $q$ while the total return is $\mu$.

**Step 2: Self-financing portfolio with dividend reinvestment**
Hold $\Delta_t$ shares and $V_t - \Delta_t S_t$ in the bank. Shares throw off cash dividends $\Delta_t q S_t dt$ which are reinvested in the strategy. The self-financing condition therefore reads

$$
dV_t = \Delta_t\big(dS_t + q S_t dt\big) + r\big(V_t - \Delta_t S_t\big) dt.
$$

Expanding using Step 1, the $-q$ drift inside $dS_t$ cancels the dividend reinvestment $+\Delta_t q S_t dt$, leaving

$$
dV_t = \Delta_t \mu S_t dt + \Delta_t \sigma S_t dW_t + r\big(V_t - \Delta_t S_t\big) dt.
$$

**Step 3: Option dynamics**

$$
dC = \frac{\partial C}{\partial t}dt + \frac{\partial C}{\partial S}dS_t + \frac{1}{2}\frac{\partial^2 C}{\partial S^2}(dS_t)^2.
$$

Substituting $dS_t = (\mu - q)S_t dt + \sigma S_t dW_t$ and $(dS_t)^2 = \sigma^2 S_t^2 dt$:

$$
dC = \Big[\tfrac{\partial C}{\partial t} + (\mu - q) S_t \tfrac{\partial C}{\partial S} + \tfrac12 \sigma^2 S_t^2 \tfrac{\partial^2 C}{\partial S^2}\Big]dt + \sigma S_t \tfrac{\partial C}{\partial S} dW_t.
$$

**Step 4: Matching coefficients**
For replication $dC = dV_t$, choose $\Delta_t = \partial C / \partial S$ (this matches the $dW$ terms). The $dt$-coefficient equation becomes

$$
\frac{\partial C}{\partial t} + (\mu - q) S_t \frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S_t^2 \frac{\partial^2 C}{\partial S^2} = \Delta_t \mu S_t + r\big(V_t - \Delta_t S_t\big).
$$

Using $V_t = C$ and $\Delta_t = \partial C/\partial S$, the right side equals $\mu S_t \tfrac{\partial C}{\partial S} + rC - rS_t \tfrac{\partial C}{\partial S}$. Cancel the $\mu S_t \tfrac{\partial C}{\partial S}$ on both sides and rearrange.

**Step 5: The dividend-adjusted Black–Scholes PDE**

$$
\frac{\partial C}{\partial t} + (r-q)S \frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 C}{\partial S^2} - rC = 0.
$$

(Equivalently: under $\mathbb{Q}$, $dS_t = (r-q)S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$, and the discounted cum-dividend gains process $e^{-rt}V_t$ is a $\mathbb{Q}$-martingale.)


> 📌 Checkpoint
> - Where exactly does the $(r-q)$ appear in the PDE? Why is it not $(\mu-q)$?
> - Interpret $q$ financially in continuous time. What does it do to replication?

> 🧪 Try It
> For $q=2\\%$, $r=5\\%$, write the Black–Scholes PDE for a call. What happens to the forward price drift compared to no dividends?

---

<a id="problem-17"></a>
### Problem 17: Exchange Option Reduction

**Question**: With two correlated GBMs, derive the SDE for $Z_t = S_{1,t}/S_{2,t}$ and identify the effective volatility $\sigma^2 = \sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2$.

**Solution**:

**Step 1: Apply Itô's lemma to $Z_t = S_{1,t}/S_{2,t}$**

$$
dZ_t = \frac{1}{S_{2,t}}dS_{1,t} - \frac{S_{1,t}}{S_{2,t}^2}dS_{2,t} + \frac{S_{1,t}}{S_{2,t}^3}(dS_{2,t})^2 - \frac{1}{S_{2,t}^2}dS_{1,t}dS_{2,t}
$$


**Step 2: Substitute the SDEs**

$$
dS_{1,t} = \mu_1 S_{1,t} dt + \sigma_1 S_{1,t} dW_1(t)
$$

$$
dS_{2,t} = \mu_2 S_{2,t} dt + \sigma_2 S_{2,t} dW_2(t)
$$


**Step 3: Compute cross-terms**

$$
(dS_{2,t})^2 = \sigma_2^2 S_{2,t}^2 dt
$$

$$
dS_{1,t}dS_{2,t} = \sigma_1\sigma_2 S_{1,t} S_{2,t} \rho dt
$$


**Step 4: Simplify**

$$
dZ_t = Z_t\left[(\mu_1 - \mu_2 + \sigma_2^2 - \rho\sigma_1\sigma_2)dt + (\sigma_1 dW_1(t) - \sigma_2 dW_2(t))\right]
$$


**Step 5: Effective volatility**
The variance of the diffusion term is:

$$
\text{Var}[\sigma_1 dW_1(t) - \sigma_2 dW_2(t)] = \sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2
$$


> 📌 Checkpoint
> - Why does the variance involve $-2\rho\sigma_1\sigma_2$? What happens when $\rho=1$ or $\rho=-1$?
> - What is the financial meaning of higher effective volatility for the exchange option?

> 🧪 Try It
> Fix $\sigma_1=20\\%$, $\sigma_2=25\\%$. Compute the effective vol for $\rho\in\\{-0.5,0,0.5,0.9\\}$.

---

<a id="problem-18"></a>
### Problem 18: Discrete Hedging Error

**Question**: For Black–Scholes delta-hedging rebalanced at intervals of length $\Delta t$, show that the per-step hedging error has the form $\mathrm{HE}_{\Delta t} \approx \tfrac12 \Gamma S^2 \sigma^2 (Z^2 - 1)\Delta t$ with $Z\sim\mathcal N(0,1)$ — mean-zero with per-step magnitude $O(\Delta t)$ and variance $O((\Delta t)^2)$. Conclude that the accumulated error over horizon $T$ has standard deviation of order $\sqrt{\Delta t}$, and explain why this implies "four times more rebalancing halves the replication error."

**Solution**:

**Step 1: Continuous vs discrete self-financing**
Continuous: $dV_t = \Delta_t dS_t + r(V_t - \Delta_t S_t) dt$. Discrete (over one step):

$$
V_{t+\Delta t} - V_t = \Delta_t(S_{t+\Delta t} - S_t) + r(V_t - \Delta_t S_t)\Delta t.
$$

If $V_t = C(t,S_t)$ (the option value being replicated) and $\Delta_t = \partial_S C$, then by Itô + the BS PDE, the discrete hedged portfolio drifts away from $C(t+\Delta t,S_{t+\Delta t})$ by exactly the second-order curvature term we ignored on the rebalancing interval.

**Step 2: Taylor expansion of $C$**
Expand $C(t+\Delta t, S_{t+\Delta t})$ around $(t, S_t)$ and write $\Delta S = S_{t+\Delta t} - S_t$:

$$
\Delta C \approx C_t \Delta t + C_S \Delta S + \tfrac12 C_{SS}(\Delta S)^2.
$$

The discrete hedge holds the first two terms exactly (delta-hedge gives the $C_S \Delta S$ piece; the BS PDE absorbs the $C_t$ and bank-account terms). What it cannot capture is the $\tfrac12 C_{SS}(\Delta S)^2 = \tfrac12 \Gamma (\Delta S)^2$ curvature piece versus the **expected** curvature absorbed by the PDE.

**Step 3: Per-step hedging error**
Replace $(\Delta S)^2$ by its decomposition into its mean and a fluctuation. For BS dynamics, $\Delta S \approx \sigma S \sqrt{\Delta t} Z + O(\Delta t)$ with $Z\sim\mathcal N(0,1)$, so $(\Delta S)^2 \approx \sigma^2 S^2 \Delta t \cdot Z^2$. The PDE prices in the expectation $\mathbb E[(\Delta S)^2] = \sigma^2 S^2 \Delta t$. The residual is

$$
\mathrm{HE}_{\Delta t} \approx \tfrac12 \Gamma\big[(\Delta S)^2 - \sigma^2 S^2 \Delta t\big] \approx \tfrac12 \Gamma S^2 \sigma^2 (Z^2 - 1) \Delta t.
$$

Equivalently — using the exact identity $\int_t^{t+\Delta t}(W_s - W_t) dW_s = \tfrac12\big[(W_{t+\Delta t}-W_t)^2 - \Delta t\big]$ — the error is a centered Itô increment of $L^2$-norm $\Theta(\Delta t)$, not $(\Delta t)^{3/2}$.

**Step 4: First two moments of $\mathrm{HE}_{\Delta t}$**
Since $Z\sim\mathcal N(0,1)$, $\mathbb E[Z^2-1] = 0$ and $\mathrm{Var}(Z^2-1) = \mathrm{Var}(Z^2) = 2$. Therefore

$$
\mathbb E[\mathrm{HE}_{\Delta t}] = 0, \qquad \mathrm{Var}(\mathrm{HE}_{\Delta t}) = \tfrac12 \big(\Gamma S^2 \sigma^2\big)^2 (\Delta t)^2.
$$

So per step the error has **magnitude $O(\Delta t)$ and variance $O((\Delta t)^2)$**, with mean zero.

**Step 5: Accumulated error over $[0,T]$**
There are $T/\Delta t$ rebalancing steps, and (to leading order) successive per-step errors are uncorrelated because they involve disjoint Brownian increments. Variances add:

$$
\mathrm{Var}\bigg(\sum_{i=1}^{T/\Delta t} \mathrm{HE}_{\Delta t}^{(i)}\bigg) \approx \frac{T}{\Delta t}\cdot \mathcal{O}\big((\Delta t)^2\big) = \mathcal{O}(T \Delta t).
$$

Hence the accumulated **standard deviation is $O(\sqrt{T \Delta t}) = O(\sqrt{\Delta t})$**.

**Step 6: "Rebalance 4× to halve the error"**
Total SD scales as $\sqrt{\Delta t}$. Cutting $\Delta t$ by a factor of 4 multiplies the SD by $\sqrt{1/4} = 1/2$. So rebalancing four times as often halves the replication error — but each halving costs four times the transaction-cost bill, which sets the practical sweet spot.

**Financial interpretation**: The per-step residual is linear in $\Delta t$ but mean zero, so when summed over many steps the cancellation yields a $\sqrt{\Delta t}$ asymptotic — discrete hedging is robust at moderate frequency, with the trade-off against trading costs determining the optimal schedule.

---

## Numerical & Computational Solutions (19–25)

<a id="problem-19"></a>
### Problem 19: Euler–Maruyama GBM Implementation

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def euler_maruyama_gbm(S0, mu, sigma, T, N):
    """Euler-Maruyama for GBM"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    # Generate Brownian increments
    dW = np.random.normal(0, np.sqrt(dt), N)
    
    # Initialize
    S = np.zeros(N+1)
    S[0] = S0
    
    # Euler-Maruyama iteration
    for n in range(N):
        S[n+1] = S[n] + mu * S[n] * dt + sigma * S[n] * dW[n]
    
    return t, S

def monte_carlo_gbm(S0, mu, sigma, T, N_steps, N_paths):
    """Monte Carlo simulation for GBM"""
    results = []
    
    for _ in range(N_paths):
        _, S = euler_maruyama_gbm(S0, mu, sigma, T, N_steps)
        results.append(S[-1])
    
    return np.array(results)

# Parameters
S0, mu, sigma, T = 100, 0.1, 0.2, 1
N_paths = 100000

# Different time steps
steps = [50, 200, 1000]
empirical_means = []
empirical_vars = []

for N in steps:
    results = monte_carlo_gbm(S0, mu, sigma, T, N, N_paths)
    empirical_means.append(np.mean(results))
    empirical_vars.append(np.var(results))

# Theoretical values
theoretical_mean = S0 * np.exp(mu * T)
theoretical_var = S0**2 * np.exp(2*mu*T) * (np.exp(sigma**2 * T) - 1)

print(f"Theoretical mean: {theoretical_mean:.4f}")
print(f"Theoretical variance: {theoretical_var:.4f}")
print(f"Empirical means: {empirical_means}")
print(f"Empirical variances: {empirical_vars}")

# Plot convergence
plt.figure(figsize=(10, 6))
plt.subplot(1, 2, 1)
plt.plot(steps, empirical_means, 'o-', label='Empirical')
plt.axhline(y=theoretical_mean, color='r', linestyle='--', label='Theoretical')
plt.xlabel('Time Steps')
plt.ylabel('Mean')
plt.title('Convergence of Mean')
plt.legend()

plt.subplot(1, 2, 2)
plt.plot(steps, empirical_vars, 'o-', label='Empirical')
plt.axhline(y=theoretical_var, color='r', linestyle='--', label='Theoretical')
plt.xlabel('Time Steps')
plt.ylabel('Variance')
plt.title('Convergence of Variance')
plt.legend()

plt.tight_layout()
plt.show()
```

**Results**: The empirical means and variances converge to the theoretical values as the number of time steps increases, consistent with the weak (order 1) convergence of Euler–Maruyama.

**Caveat on measuring the bias**: with $N_{\text{paths}} = 10^5$, the Monte Carlo standard error on $\mathbb E[S_T]$ is roughly $\sigma_{\text{path}} S_0/\sqrt{N_{\text{paths}}} \approx 0.07$, which is comparable in magnitude to the EM weak bias on $\mathbb E[S_T]$, which is $\mathcal{O}(\Delta t) \sim 10^{-2}$ at $N=50$. To cleanly demonstrate weak order 1 on $\mathbb E[S_T]$, use common Brownian path refinement (couple coarse and fine grids on the same underlying Brownian path) or apply a control variate — otherwise the MC noise dominates the bias signal.

> 📌 Checkpoint
> - Is this convergence strong or weak? How can you tell from the statistic collected?
> - What happens if you increase $N$ but reduce the number of paths?

> 🧪 Try It
> Modify the code to compute the empirical bias of $\mathbb{E}[S_T]$ vs theory for different $N$. Plot the bias on a log-log scale.

---

<a id="problem-20"></a>
### Problem 20: Milstein vs EM (Strong Error)

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def milstein_gbm(S0, mu, sigma, T, N):
    """Milstein scheme for GBM"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    # Generate Brownian increments
    dW = np.random.normal(0, np.sqrt(dt), N)
    
    # Initialize
    S = np.zeros(N+1)
    S[0] = S0
    
    # Milstein iteration
    for n in range(N):
        S[n+1] = S[n] + mu * S[n] * dt + sigma * S[n] * dW[n] + \
                 0.5 * sigma**2 * S[n] * (dW[n]**2 - dt)
    
    return t, S

def strong_error_analysis(S0, mu, sigma, T, N_paths=1000):
    """Analyze strong error for EM vs Milstein.

    Strong error requires *path coupling*: the coarse and fine grids must be
    driven by the same underlying Brownian motion. We build one fine path at
    resolution N_max per draw, then downsample its increments to each coarser
    grid by summing block-wise. Each coarser dW vector still has the correct
    distribution (sum of independent N(0, dt_fine) is N(0, step * dt_fine)),
    and all schemes share the same terminal W_T, so |S_em - S_exact| measures
    strong (pathwise) error rather than independent-sample MC noise.
    """
    time_steps = [10, 20, 40, 100, 200, 1000]
    N_max = max(time_steps)
    dt_fine = T / N_max

    em_errors_acc = [0.0 for _ in time_steps]
    milstein_errors_acc = [0.0 for _ in time_steps]

    np.random.seed(42)  # For reproducibility across runs
    for _ in range(N_paths):
        # One fine Brownian path drives every refinement on this draw
        Z = np.random.randn(N_max)
        dW_fine = np.sqrt(dt_fine) * Z
        W_T = dW_fine.sum()

        # Exact GBM endpoint coupled to the same fine BM
        S_exact = S0 * np.exp((mu - 0.5*sigma**2)*T + sigma*W_T)

        for k, N in enumerate(time_steps):
            step = N_max // N  # divides evenly by construction of time_steps
            dW = dW_fine.reshape(N, step).sum(axis=1)
            dt = T / N

            # EM simulation
            S_em = S0
            for n in range(N):
                S_em = S_em + mu * S_em * dt + sigma * S_em * dW[n]

            # Milstein simulation
            S_milstein = S0
            for n in range(N):
                S_milstein = S_milstein + mu * S_milstein * dt + \
                           sigma * S_milstein * dW[n] + \
                           0.5 * sigma**2 * S_milstein * (dW[n]**2 - dt)

            # Strong errors (same W_T for exact, EM, and Milstein on this draw)
            em_errors_acc[k] += abs(S_em - S_exact)
            milstein_errors_acc[k] += abs(S_milstein - S_exact)

    em_errors = [e / N_paths for e in em_errors_acc]
    milstein_errors = [e / N_paths for e in milstein_errors_acc]

    return time_steps, em_errors, milstein_errors

# Run analysis
time_steps, em_errors, milstein_errors = strong_error_analysis(100, 0.1, 0.2, 1)

# Plot results
plt.figure(figsize=(10, 6))
plt.loglog(time_steps, em_errors, 'o-', label='Euler-Maruyama', base=2)
plt.loglog(time_steps, milstein_errors, 's-', label='Milstein', base=2)

# Reference lines for order
dt_values = 1/np.array(time_steps)
plt.loglog(time_steps, dt_values**0.5, '--', label='O(Δt^0.5)', alpha=0.7)
plt.loglog(time_steps, dt_values, '--', label='O(Δt)', alpha=0.7)

plt.xlabel('Time Steps')
plt.ylabel('Strong Error')
plt.title('Strong Error: EM vs Milstein')
plt.legend()
plt.grid(True)
plt.show()

print("EM errors:", em_errors)
print("Milstein errors:", milstein_errors)
```

**Results**: The plot shows that EM has strong order 0.5 while Milstein has strong order 1, as expected from theory.

> 📌 Checkpoint
> - Why must we use the same Brownian path for both schemes when measuring strong error?
> - On a log-log plot of error vs $\Delta t$, what slopes do you expect for EM and Milstein?

> 🧪 Try It
> Replace $\text{abs}(\cdot)$ by squared error and verify the slope remains consistent with strong order predictions.

---

<a id="problem-21"></a>
### Problem 21: OU Statistics

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def simulate_ou(X0, kappa, theta, sigma, T, N):
    """Simulate Ornstein-Uhlenbeck process"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    # Generate Brownian increments
    dW = np.random.normal(0, np.sqrt(dt), N)
    
    # Initialize
    X = np.zeros(N+1)
    X[0] = X0
    
    # OU simulation
    for n in range(N):
        X[n+1] = X[n] + kappa * (theta - X[n]) * dt + sigma * dW[n]
    
    return t, X

def ou_statistics(X0, kappa, theta, sigma, T, N_paths=1000):
    """Compute OU statistics over time.

    Simulate one long path of length N per draw and read off X[i] at every
    grid time. Cost is O(N * N_paths), not O(N^2 * N_paths).
    """
    # Time-grid resolution is fixed at 1000 steps regardless of T;
    # for very large T (or stiff regimes) you may want to parametrize N
    # so that dt = T / N stays well below 1 / kappa.
    N = 1000
    t = np.linspace(0, T, N+1)

    # Theoretical mean and variance
    theoretical_mean = theta + (X0 - theta) * np.exp(-kappa * t)
    theoretical_var = (sigma**2 / (2*kappa)) * (1 - np.exp(-2*kappa * t))

    # Stack all paths and reduce over the path axis
    paths = np.zeros((N_paths, N+1))
    for p in range(N_paths):
        _, X = simulate_ou(X0, kappa, theta, sigma, T, N)
        paths[p] = X

    empirical_means = paths.mean(axis=0)
    empirical_vars = paths.var(axis=0)

    return t, theoretical_mean, theoretical_var, empirical_means, empirical_vars

# Parameters
X0, kappa, theta, sigma, T = 0.05, 2, 0.03, 0.1, 2

# Compute statistics
t, theo_mean, theo_var, emp_mean, emp_var = ou_statistics(X0, kappa, theta, sigma, T)

# Plot results
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.plot(t, theo_mean, 'r-', label='Theoretical Mean', linewidth=2)
plt.plot(t, emp_mean, 'b--', label='Empirical Mean', linewidth=2)
plt.xlabel('Time')
plt.ylabel('Mean')
plt.title('OU Process Mean')
plt.legend()
plt.grid(True)

plt.subplot(1, 3, 2)
plt.plot(t, theo_var, 'r-', label='Theoretical Variance', linewidth=2)
plt.plot(t, emp_var, 'b--', label='Empirical Variance', linewidth=2)
plt.xlabel('Time')
plt.ylabel('Variance')
plt.title('OU Process Variance')
plt.legend()
plt.grid(True)

plt.subplot(1, 3, 3)
# Plot sample paths
for _ in range(10):
    _, X = simulate_ou(X0, kappa, theta, sigma, T, 1000)
    plt.plot(t, X, alpha=0.3)

plt.plot(t, theo_mean, 'r-', label='Theoretical Mean', linewidth=2)
plt.fill_between(t, theo_mean - np.sqrt(theo_var), theo_mean + np.sqrt(theo_var), 
                 alpha=0.2, label='±1 std')
plt.xlabel('Time')
plt.ylabel('X_t')
plt.title('OU Sample Paths')
plt.legend()
plt.grid(True)

plt.tight_layout()
plt.show()
```

**Results**: The empirical statistics match the theoretical curves, demonstrating the accuracy of the simulation method.

> 📌 Checkpoint
> - Does the empirical mean approach $\theta$ as $t$ grows? At what speed?
> - How does $\kappa$ affect the width of the $\pm$ one-std band over time?

> 🧪 Try It
> For two sets of parameters with the same $\frac{\sigma^2}{2\kappa}$ but different $\kappa$, compare the transient behavior of mean and variance.

---

<a id="problem-22"></a>
### Problem 22: CIR Positivity

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def simulate_cir_em(V0, kappa, theta, sigma, T, N):
    """Standard Euler-Maruyama for CIR"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    dW = np.random.normal(0, np.sqrt(dt), N)
    
    V = np.zeros(N+1)
    V[0] = V0
    
    for n in range(N):
        V[n+1] = V[n] + kappa * (theta - V[n]) * dt + sigma * np.sqrt(max(V[n], 0)) * dW[n]
    
    return t, V

def simulate_cir_ft(V0, kappa, theta, sigma, T, N):
    """Lord-Koekkoek-Van Dijk full truncation for CIR.

    The scheme allows V to go negative but uses V_+ = max(V, 0) in the
    drift and diffusion of the next step. The state is never reflected.
    """
    dt = T / N
    t = np.linspace(0, T, N+1)

    dW = np.random.normal(0, np.sqrt(dt), N)

    V = np.zeros(N+1)
    V[0] = V0

    for n in range(N):
        V_plus = max(V[n], 0)
        V[n+1] = V[n] + kappa * (theta - V_plus) * dt + sigma * np.sqrt(V_plus) * dW[n]
        # Note: no reflection — V[n+1] may be negative; next step uses V_+.

    return t, V

def qe_scheme(V0, kappa, theta, sigma, T, N):
    """Quadratic-Exponential scheme for CIR (Andersen 2008)."""
    dt = T / N
    t = np.linspace(0, T, N+1)

    V = np.zeros(N+1)
    V[0] = V0

    for n in range(N):
        # Conditional mean and variance of V[n+1] | V[n] under the exact CIR law
        m = theta + (V[n] - theta) * np.exp(-kappa*dt)
        s2 = (V[n] * sigma**2 / kappa) * (np.exp(-kappa*dt) - np.exp(-2*kappa*dt)) \
             + (theta * sigma**2 / (2*kappa)) * (1 - np.exp(-kappa*dt))**2

        if V[n] < 1e-8:  # Near zero, sample exactly from the non-central chi-squared
            # CIR transition: c V_{t+dt} | V_t  is non-central chi-sq with
            # df = 4 kappa theta / sigma^2  and  ncp = c V_t exp(-kappa dt).
            c = 4*kappa / (sigma**2 * (1 - np.exp(-kappa*dt)))
            df = 4*kappa*theta / sigma**2
            ncp = c * V[n] * np.exp(-kappa*dt)
            V[n+1] = np.random.noncentral_chisquare(df=df, nonc=ncp) / c
        else:
            # Moment-matched Gaussian approximation (high-variance branch
            # of the QE scheme would use an exponential mixture instead).
            V[n+1] = m + np.sqrt(s2) * np.random.normal()
            V[n+1] = max(V[n+1], 0)

    return t, V

# Parameters
V0, kappa, theta, sigma, T = 0.04, 2, 0.04, 0.3, 1
N = 1000

# Test different schemes
schemes = {
    'Standard EM': simulate_cir_em,
    'Full Truncation': simulate_cir_ft,
    'QE Scheme': qe_scheme
}

plt.figure(figsize=(15, 5))

for i, (name, scheme) in enumerate(schemes.items()):
    plt.subplot(1, 3, i+1)
    
    # Plot multiple paths
    for _ in range(5):
        t, V = scheme(V0, kappa, theta, sigma, T, N)
        plt.plot(t, V, alpha=0.7)
    
    plt.axhline(y=0, color='r', linestyle='--', label='Zero boundary')
    plt.xlabel('Time')
    plt.ylabel('V_t')
    plt.title(f'{name}\nFeller: {2*kappa*theta:.3f} vs σ²: {sigma**2:.3f}')
    plt.grid(True)
    plt.legend()

plt.tight_layout()
plt.show()

# Count negative values
N_paths = 1000
negative_counts = {}

for name, scheme in schemes.items():
    negative_count = 0
    for _ in range(N_paths):
        t, V = scheme(V0, kappa, theta, sigma, T, N)
        if np.any(V < 0):
            negative_count += 1
    negative_counts[name] = negative_count

print("Negative value counts:")
for name, count in negative_counts.items():
    print(f"{name}: {count}/{N_paths} ({count/N_paths*100:.1f}%)")

# Bias comparison on a variance-dependent payoff.
# Analytical CIR conditional mean: E[V_T | V_0] = theta + (V_0 - theta) e^{-kappa T}
# (same linear-drift result as for OU; the sqrt(V) diffusion has zero mean).
# Each scheme should reproduce this in the limit; we report scheme bias on
# E[V_T] and on a simple variance call payoff max(V_T - K, 0), which is
# the kind of variance-dependent payoff the exercise asks about.
truth_mean = theta + (V0 - theta) * np.exp(-kappa * T)
K = theta  # ATM variance strike
N_paths_bias = 5000
print(f"\nAnalytical E[V_T] = theta + (V_0 - theta) e^(-kappa T) = {truth_mean:.6f}")
print("Bias on E[V_T] and on a variance-call payoff max(V_T - K, 0):")
for name, scheme in schemes.items():
    V_T_samples = np.array([scheme(V0, kappa, theta, sigma, T, N)[1][-1]
                            for _ in range(N_paths_bias)])
    mean_hat = V_T_samples.mean()
    payoff_hat = np.maximum(V_T_samples - K, 0.0).mean()
    se_mean = V_T_samples.std(ddof=1) / np.sqrt(N_paths_bias)
    print(f"  {name:<16} E[V_T] = {mean_hat:.6f} (bias {mean_hat - truth_mean:+.6f}, "
          f"MC SE {se_mean:.6f}); E[(V_T-K)+] = {payoff_hat:.6f}")
```

**Results**: Standard Euler–Maruyama (even with the $\sqrt{\max(V,0)}$ guard) can still produce negative $V_{n+1}$, since the Gaussian increment can overpower the small drift near zero. Full truncation tolerates transient negative excursions but keeps the drift and diffusion well-defined through $V_+$. The QE scheme matches the exact conditional moments and samples from the non-central chi-squared near zero, so it is positivity-preserving by construction in that regime. On the bias check, full truncation and QE reproduce the analytical $\mathbb E[V_T]$ within MC noise, while standard EM picks up a small bias from the truncated diffusion near zero — and the variance-call payoff amplifies the discrepancy because $\max(V_T - K, 0)$ depends on the tail of the $V_T$ distribution, where the schemes disagree most.

> 📌 Checkpoint
> - Why does standard EM generate negative values? What adjustment prevents this?
> - In which regimes does the QE scheme outperform truncation?

> 🧪 Try It
> Run the negative count test for a range of $\kappa,\theta,\sigma$ and summarize when each scheme is preferable.

---

<a id="problem-23"></a>
### Problem 23: Correlated GBMs & Exchange Option

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

def simulate_correlated_gbm_cholesky(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, N):
    """Simulate correlated GBMs using exact log updates with Cholesky correlation"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    # Generate independent normal random variables
    Z1 = np.random.normal(0, np.sqrt(dt), N)
    Z2 = np.random.normal(0, np.sqrt(dt), N)
    
    # Construct correlated Brownian motions
    W1 = Z1
    W2 = rho * Z1 + np.sqrt(1 - rho**2) * Z2
    
    # Initialize
    S1 = np.zeros(N+1)
    S2 = np.zeros(N+1)
    S1[0] = S1_0
    S2[0] = S2_0
    
    # Exact geometric update
    for n in range(N):
        S1[n+1] = S1[n] * np.exp((mu1 - 0.5 * sigma1**2) * dt + sigma1 * W1[n])
        S2[n+1] = S2[n] * np.exp((mu2 - 0.5 * sigma2**2) * dt + sigma2 * W2[n])
    
    return t, S1, S2

def simulate_correlated_gbm_pca(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, N):
    """Simulate correlated GBMs using exact log updates with PCA correlation"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    # Correlation matrix
    Sigma = np.array([[1, rho], [rho, 1]])
    
    # Eigenvalue decomposition
    eigenvals, eigenvecs = np.linalg.eigh(Sigma)
    
    # Generate independent normals
    Z = np.random.normal(0, np.sqrt(dt), (N, 2))
    
    # Transform to correlated: if Sigma = Q Lambda Q^T, then
    # Z @ diag(sqrt(Lambda)) @ Q^T has covariance Q Lambda Q^T = Sigma.
    W = Z @ np.diag(np.sqrt(eigenvals)) @ eigenvecs.T
    
    # Initialize
    S1 = np.zeros(N+1)
    S2 = np.zeros(N+1)
    S1[0] = S1_0
    S2[0] = S2_0
    
    # Exact geometric update
    for n in range(N):
        S1[n+1] = S1[n] * np.exp((mu1 - 0.5 * sigma1**2) * dt + sigma1 * W[n, 0])
        S2[n+1] = S2[n] * np.exp((mu2 - 0.5 * sigma2**2) * dt + sigma2 * W[n, 1])
    
    return t, S1, S2

def margrabe_formula(S1_0, S2_0, sigma1, sigma2, rho, T):
    """Margrabe formula for exchange option"""
    sigma = np.sqrt(sigma1**2 + sigma2**2 - 2*rho*sigma1*sigma2)
    
    d1 = (np.log(S1_0/S2_0) + 0.5*sigma**2*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    
    price = S1_0 * norm.cdf(d1) - S2_0 * norm.cdf(d2)
    return price

def monte_carlo_exchange_option(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, N_paths, N_steps):
    """Monte Carlo pricing of exchange option"""
    payoffs = []
    
    for _ in range(N_paths):
        t, S1, S2 = simulate_correlated_gbm_cholesky(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, N_steps)
        payoff = max(S1[-1] - S2[-1], 0)
        payoffs.append(payoff)
    
    return np.mean(payoffs)

# Parameters (risk-neutral with r=0)
S1_0, S2_0 = 100, 95
mu1, mu2 = 0.0, 0.0
sigma1, sigma2 = 0.2, 0.25
T = 1
N_paths = 100000
N_steps = 1000

# Test different correlations
rhos = [-0.5, 0, 0.3, 0.7, 0.9]
mc_prices = []
margrabe_prices = []

for rho in rhos:
    mc_price = monte_carlo_exchange_option(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, N_paths, N_steps)
    margrabe_price = margrabe_formula(S1_0, S2_0, sigma1, sigma2, rho, T)
    
    mc_prices.append(mc_price)
    margrabe_prices.append(margrabe_price)

# Plot results
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
plt.plot(rhos, mc_prices, 'o-', label='Monte Carlo', linewidth=2)
plt.plot(rhos, margrabe_prices, 's-', label='Margrabe Formula', linewidth=2)
plt.xlabel('Correlation')
plt.ylabel('Option Price')
plt.title('Exchange Option Price vs Correlation')
plt.legend()
plt.grid(True)

plt.subplot(1, 2, 2)
# Plot sample paths for different correlations
for rho in [0, 0.5, 0.9]:
    t, S1, S2 = simulate_correlated_gbm_cholesky(S1_0, S2_0, mu1, mu2, sigma1, sigma2, rho, T, 100)
    plt.plot(t, S1, label=f'S1, ρ={rho}', alpha=0.7)
    plt.plot(t, S2, '--', label=f'S2, ρ={rho}', alpha=0.7)

plt.xlabel('Time')
plt.ylabel('Price')
plt.title('Sample Paths for Different Correlations')
plt.legend()
plt.grid(True)

plt.tight_layout()
plt.show()

print("Exchange Option Prices:")
for i, rho in enumerate(rhos):
    print(f"ρ = {rho:4.1f}: MC = {mc_prices[i]:6.3f}, Margrabe = {margrabe_prices[i]:6.3f}")
```

**Results**: The Monte Carlo prices match the Margrabe formula closely, and the option price decreases as correlation increases (assets move together, reducing exchange value).

> 📌 Checkpoint
> - Why does higher correlation reduce the exchange option’s value?
> - What happens to the Margrabe price as $\rho \to 1$? As $\rho \to -1$?

> 🧪 Try It
> Using antithetic variates for the correlated normals, re-run the MC and observe variance reduction in the estimator.

---

<a id="problem-24"></a>
### Problem 24: Brownian Bridge for Barriers

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def brownian_bridge_barrier(S0, K, H, r, sigma, T, N_paths, N_steps):
    """Price up-and-out call using Brownian bridge crossing probability in log space"""
    dt = T / N_steps
    h = np.log(H)
    discount = np.exp(-r * T)
    payoffs = []
    
    for _ in range(N_paths):
        # Simulate log-price path X with exact increments
        X = np.zeros(N_steps + 1)
        X[0] = np.log(S0)
        dW = np.random.normal(0, np.sqrt(dt), N_steps)
        barrier_hit = False
        for i in range(N_steps):
            X_next = X[i] + (r - 0.5 * sigma**2) * dt + sigma * dW[i]
            # Immediate detection
            if X[i] >= h or X_next >= h:
                barrier_hit = True
                break
            # Brownian bridge crossing probability (drift removed)
            p_hit = np.exp(-2.0 * (h - X[i]) * (h - X_next) / (sigma**2 * dt))
            if np.random.uniform() < p_hit:
                barrier_hit = True
                break
            X[i+1] = X_next
        if not barrier_hit:
            # Loop ran to completion: X has been fully populated up to X[N_steps].
            S_T = np.exp(X[-1])
            payoff = discount * max(S_T - K, 0)
        else:
            payoff = 0.0
        payoffs.append(payoff)
    return np.mean(payoffs)

def standard_barrier(S0, K, H, r, sigma, T, N_paths, N_steps):
    """Standard Monte Carlo for barrier option (discrete monitoring)"""
    dt = T / N_steps
    payoffs = []
    
    for _ in range(N_paths):
        # Generate stock price path
        dW = np.random.normal(0, np.sqrt(dt), N_steps)
        S = np.zeros(N_steps + 1)
        S[0] = S0
        
        barrier_hit = False
        for i in range(N_steps):
            S[i+1] = S[i] * np.exp((r - 0.5*sigma**2)*dt + sigma*dW[i])
            if S[i+1] > H:
                barrier_hit = True
                break
        
        if not barrier_hit:
            payoff = np.exp(-r * T) * max(S[-1] - K, 0)
        else:
            payoff = 0
        
        payoffs.append(payoff)
    
    return np.mean(payoffs)

# Parameters
S0, K, H, r, sigma, T = 100, 100, 120, 0.05, 0.2, 1
N_paths = 10000

# Test different time steps
steps = [50, 100, 200, 500, 1000]
bb_prices = []
std_prices = []

for N_steps in steps:
    bb_price = brownian_bridge_barrier(S0, K, H, r, sigma, T, N_paths, N_steps)
    std_price = standard_barrier(S0, K, H, r, sigma, T, N_paths, N_steps)
    
    bb_prices.append(bb_price)
    std_prices.append(std_price)

# Plot results
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
plt.plot(steps, bb_prices, 'o-', label='Brownian Bridge', linewidth=2)
plt.plot(steps, std_prices, 's-', label='Standard MC', linewidth=2)
plt.xlabel('Time Steps')
plt.ylabel('Option Price')
plt.title('Barrier Option Pricing: BB vs Standard')
plt.legend()
plt.grid(True)

plt.subplot(1, 2, 2)
# Plot bias reduction
bias_bb = np.array(bb_prices) - bb_prices[-1]  # Use finest grid as reference
bias_std = np.array(std_prices) - std_prices[-1]

plt.loglog(steps, np.abs(bias_bb), 'o-', label='Brownian Bridge Bias')
plt.loglog(steps, np.abs(bias_std), 's-', label='Standard MC Bias')
plt.xlabel('Time Steps')
plt.ylabel('Absolute Bias')
plt.title('Bias Reduction')
plt.legend()
plt.grid(True)

plt.tight_layout()
plt.show()

print("Barrier Option Prices:")
for i, N in enumerate(steps):
    print(f"N = {N:4d}: BB = {bb_prices[i]:6.3f}, Standard = {std_prices[i]:6.3f}")
```

**Results**: The Brownian bridge method shows better convergence and reduced bias compared to standard Monte Carlo for barrier options.

> 📌 Checkpoint
> - Why does the Brownian bridge reduce bias in barrier detection between grid points?
> - What’s the expected direction of bias in the naive discretization for up-and-out options?

> 🧪 Try It
> Implement a continuity correction for the standard MC and compare its bias to the Brownian bridge approach.

---

<a id="problem-25"></a>
### Problem 25: Adaptive Time Stepping

**Solution**:

```python
import numpy as np
import matplotlib.pyplot as plt

def adaptive_euler_maruyama(S0, mu, sigma, T, epsilon):
    """Adaptive Euler-Maruyama with time step control"""
    t = [0]
    S = [S0]
    dt = T / 100  # Initial time step
    
    while t[-1] < T:
        # Current values
        S_curr = S[-1]
        t_curr = t[-1]
        
        # Compute drift and diffusion
        drift = mu * S_curr
        diffusion = sigma * S_curr
        
        # Adaptive time step
        dt_new = dt * min(2, max(0.5, epsilon / (abs(drift)*dt + abs(diffusion)*np.sqrt(dt))))
        dt_new = min(dt_new, T - t_curr)  # Don't exceed final time
        
        # Generate Brownian increment
        dW = np.random.normal(0, np.sqrt(dt_new))
        
        # Euler-Maruyama step
        S_new = S_curr + drift * dt_new + diffusion * dW
        
        # Update
        t.append(t_curr + dt_new)
        S.append(S_new)
        dt = dt_new
    
    return np.array(t), np.array(S)

def fixed_step_euler_maruyama(S0, mu, sigma, T, N):
    """Fixed time step Euler-Maruyama"""
    dt = T / N
    t = np.linspace(0, T, N+1)
    
    dW = np.random.normal(0, np.sqrt(dt), N)
    
    S = np.zeros(N+1)
    S[0] = S0
    
    for n in range(N):
        S[n+1] = S[n] + mu * S[n] * dt + sigma * S[n] * dW[n]
    
    return t, S

# Parameters
S0, mu, sigma, T = 100, 0.1, 0.2, 1
epsilon = 0.01
N_fixed = 1000

# Single-path illustration (qualitative — not a quantitative accuracy check,
# since each call to adaptive/fixed draws its own independent BM).
t_adapt, S_adapt = adaptive_euler_maruyama(S0, mu, sigma, T, epsilon)
t_fixed, S_fixed = fixed_step_euler_maruyama(S0, mu, sigma, T, N_fixed)
expected_S_T = S0 * np.exp(mu * T)  # closed-form E[S_T] for GBM

# Plot results
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.plot(t_adapt, S_adapt, 'b-', label='Adaptive (one path)', linewidth=2)
plt.plot(t_fixed, S_fixed, 'r--', label='Fixed (one path)', linewidth=2)
plt.axhline(y=expected_S_T, color='g', linestyle=':', label=r'$E[S_T] = S_0 e^{\mu T}$')
plt.xlabel('Time')
plt.ylabel('S_t')
plt.title('Path Comparison')
plt.legend()
plt.grid(True)

plt.subplot(1, 3, 2)
# Time step evolution
dt_adapt = np.diff(t_adapt)
plt.plot(t_adapt[1:], dt_adapt, 'b-', label='Adaptive dt', linewidth=2)
plt.axhline(y=T/N_fixed, color='r', linestyle='--', label='Fixed dt')
plt.xlabel('Time')
plt.ylabel('Time Step')
plt.title('Time Step Evolution')
plt.legend()
plt.grid(True)

plt.subplot(1, 3, 3)
# Function evaluations (one path)
plt.bar(['Adaptive', 'Fixed'], [len(t_adapt), N_fixed+1], alpha=0.7)
plt.ylabel('Function Evaluations')
plt.title('Computational Cost (one path)')
plt.grid(True)

plt.tight_layout()
plt.show()

# Weak-error comparison via Monte Carlo: estimate E[S_T] for each scheme and
# compare to the closed-form S_0 exp(mu T). This is an honest "weak" check
# (compares distributions, not pathwise endpoints) and avoids the path-coupling
# pitfall of using an independent W_T for the exact endpoint.
N_paths_mc = 5000
np.random.seed(0)
S_adapt_terminal = np.array([
    adaptive_euler_maruyama(S0, mu, sigma, T, epsilon)[1][-1]
    for _ in range(N_paths_mc)
])
np.random.seed(0)
S_fixed_terminal = np.array([
    fixed_step_euler_maruyama(S0, mu, sigma, T, N_fixed)[1][-1]
    for _ in range(N_paths_mc)
])

mc_se = lambda x: x.std(ddof=1) / np.sqrt(len(x))

print(f"Adaptive method: {len(t_adapt)} evaluations (one path)")
print(f"Fixed method: {N_fixed+1} evaluations (one path)")
print(f"Closed-form E[S_T] = S_0 e^(mu T): {expected_S_T:.4f}")
print(f"Adaptive empirical E[S_T]: {S_adapt_terminal.mean():.4f} "
      f"(MC SE {mc_se(S_adapt_terminal):.4f}, "
      f"bias {S_adapt_terminal.mean() - expected_S_T:+.4f})")
print(f"Fixed    empirical E[S_T]: {S_fixed_terminal.mean():.4f} "
      f"(MC SE {mc_se(S_fixed_terminal):.4f}, "
      f"bias {S_fixed_terminal.mean() - expected_S_T:+.4f})")
```

**Results**: The adaptive method adjusts time steps based on local error estimates, using fewer evaluations in smooth regions while still hitting the analytical mean within MC noise. The weak-error block compares the empirical $\mathbb E[S_T]$ for each scheme against the closed-form $S_0 e^{\mu T}$; this is the right honesty check for "adaptive vs fixed", since path-coupled strong-error comparison would require sharing the same underlying Brownian motion across both methods (non-trivial when the adaptive grid is itself random).

> 📌 Checkpoint
> - What is being controlled by $\epsilon$ in the adaptive method? How does it affect $\Delta t$?
> - Why might adaptive stepping be especially useful in barrier or high-volatility regimes?

> 🧪 Try It
> Track the distribution of chosen $\Delta t$ across runs and correlate spikes in $|dW|$ with reductions in $\Delta t$.

---

## Summary

These solutions demonstrate the key concepts of Chapter 10:

**✅ Mathematical Foundations**:
- SDE formulation and solution techniques
- Existence and uniqueness conditions
- Strong vs weak solutions

**✅ Famous SDEs**:
- Geometric Brownian Motion (Black-Scholes)
- Ornstein-Uhlenbeck (Vasicek)
- Cox-Ingersoll-Ross (Heston)

**✅ Self-Financing Portfolios**:
- Mathematical foundation of option pricing
- Replication arguments
- Black-Scholes PDE derivation

**✅ Numerical Methods**:
- Euler-Maruyama implementation
- Milstein scheme for higher accuracy
- Adaptive time stepping
- Variance reduction techniques

**✅ Correlated Processes**:
- Cholesky decomposition
- PCA methods
- Exchange option pricing
- Barrier option simulation

**🎯 Financial Applications**:
- Option pricing via Monte Carlo
- Risk management with correlations
- Stochastic volatility modeling
- Portfolio optimization

The solutions provide both theoretical understanding and practical implementation skills essential for quantitative finance.
