# Chapter 11 Solutions: Black-Scholes Model via Replication

**📖 [← Back to Chapter 11](../chapters/ch11_black_scholes_model_via_replication.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

> **Note**: These solutions provide detailed explanations and step-by-step derivations for all exercises in Chapter 11. For computational exercises, reproducible code is provided with clear documentation.

## How to Use These Solutions

- **Beginners**: Start with the motivation and the "💡 Key Intuition" callouts. Skim the algebra first, then come back to details after the story makes sense. Focus on the worked numerical examples with real parameters.
- **Intermediates**: Work through each derivation, then verify with the code snippets. Compare analytical Greeks to finite-difference checks to build confidence.
- **Experts**: Look for the "🔬 Expert Note" and "📚 Deeper Dive" callouts. Pay attention to assumptions, stability conditions, and alternative formulations (e.g., transforms, numerics, and measure changes) that generalize beyond Black-Scholes.

---
## Quick Navigation

Jump to exercise:
- [Exercise 11.1: Binomial Warm-up](#exercise-11-1)
- [Exercise 11.2: Market Assumptions](#exercise-11-2)
- [Exercise 11.3: Historical Context](#exercise-11-3)
- [Exercise 11.4: Itô's Lemma Application](#exercise-11-4)
- [Exercise 11.5: Why μ Disappears](#exercise-11-5)
- [Exercise 11.6: Self-Financing Condition](#exercise-11-6)
- [Exercise 11.7: PDE Verification](#exercise-11-7)
- [Exercise 11.8: Put Option PDE](#exercise-11-8)
- [Exercise 11.9: Black-Scholes Formula Components](#exercise-11-9)
- [Exercise 11.10: Put-Call Parity Verification](#exercise-11-10)
- [Exercise 11.11: Greeks Computation](#exercise-11-11)
- [Exercise 11.12: Greeks Economic Intuition](#exercise-11-12)
- [Exercise 11.13: CRR Binomial Convergence](#exercise-11-13)
- [Exercise 11.14: Monte Carlo with Variance Reduction](#exercise-11-14)
- [Exercise 11.15: Implied Volatility via Newton-Raphson](#exercise-11-15)
- [Exercise 11.16: Finite Difference PDE Solver](#exercise-11-16)
- [Exercise 11.17: Discrete Hedging PnL](#exercise-11-17)
- [Exercise 11.18: Volatility Smile Calibration](#exercise-11-18)
- [Exercise 11.19: Put-Call Parity Arbitrage Check](#exercise-11-19)
- [Exercise 11.20: Dividends - PDE and Pricing](#exercise-11-20)
- [Exercise 11.21: Jump Risk and Model Failure](#exercise-11-21)
- [Exercise 11.22: Heat Equation Transform](#exercise-11-22)
- [Exercise 11.23: Boundary Conditions and Well-Posedness](#exercise-11-23)
- [Exercise 11.24: Asymptotic Regimes](#exercise-11-24)
- [Exercise 11.25: Black-76 for Forwards](#exercise-11-25)
- [Exercise 11.26: Model Risk and Stress Testing](#exercise-11-26)
- [Exercise 11.27: Risk-Neutral Measure Intuition](#exercise-11-27)
- [Exercise 11.28: Modern Extensions Overview](#exercise-11-28)
- [Exercise 11.29: Comprehensive Pricing and Hedging Case](#exercise-11-29)
- [Exercise 11.30: Historical Case Study - October 1987](#exercise-11-30)

---



## Part A: Foundational Concepts (Sections 11.1-11.2)

<a id="exercise-11-1"></a>
### Exercise 11.1: Binomial Warm-up

> **🎯 Learning Objective**: Understand how to price options using the replication argument in a simple two-state world, building intuition for the Black-Scholes model.

> **💡 The Big Picture**: We're going to build a simple "mini-market" with just two possible outcomes to understand how option pricing works. Think of it as a coin flip, but instead of heads/tails, we have "stock goes up" or "stock goes down."

> **📈 Real-World Context**: This is exactly how market makers price options in real markets - they create portfolios that replicate the option's payoff, then charge the cost of building that portfolio.

**The Setup**: Imagine you're a market maker in 1970, before Black-Scholes existed. A client wants to buy a call option on Apple stock (let's say it's trading at USD 100). You need to figure out what to charge them.

**Your Challenge**: How do you price this option without knowing where the stock will go?

**The Breakthrough**: Instead of predicting the future, we'll create a portfolio that perfectly replicates the option's payoff. If we can build this "replicating portfolio," then the option must be worth exactly what the portfolio costs to build!

**Given**: $S_0=100$, $u=1.10$, $d=0.90$, $r=5\\%$, $\Delta t=0.5$, $K=100$

**(a) Compute the payoffs $V_u$ and $V_d$**

> **Think of it this way**: We're creating a simple world where the stock can only do two things in the next 6 months:
> - Go up 10% to USD 110 (the "up" state)
> - Go down 10% to USD 90 (the "down" state)

**Visual Representation**:
```
Time 0                    Time 0.5
  S₀ = $100              ↗ Sᵤ = $110 (Vᵤ = $10)
                        ↘ Sᵈ = $90  (Vᵈ = $0)
```

In the up state: $S_u = uS_0 = 1.10 \times 100 = 110$

$$
V_u = \max(S_u - K, 0) = \max(110 - 100, 0) = 10
$$


> **What this means**: If the stock goes to USD 110, our call option is worth USD 10 (we can buy at USD 100 and sell at USD 110).

In the down state: $S_d = dS_0 = 0.90 \times 100 = 90$

$$
V_d = \max(S_d - K, 0) = \max(90 - 100, 0) = 0
$$


> **What this means**: If the stock goes to USD 90, our call option is worthless (we wouldn't want to buy at USD 100 when we can buy in the market at USD 90).

**(b) Calculate the hedge ratio $\Delta$**

> **The Magic Moment**: Here's where the replication argument gets beautiful. We need to find the right number of shares to buy so that our portfolio behaves exactly like the option.

> **Intuition**: If the stock goes up by USD 10 (from USD 100 to USD 110), our option gains USD 10. If the stock goes down by USD 10 (from USD 100 to USD 90), our option gains USD 0. So we need to find how many shares to buy to get this same behavior.

$$
\Delta = \frac{V_u - V_d}{S_0(u-d)} = \frac{10 - 0}{100(1.10 - 0.90)} = \frac{10}{100 \times 0.20} = \frac{10}{20} = 0.5
$$


> **What this means**: We need to buy 0.5 shares of stock. This makes sense! If we own half a share:
> - When stock goes up USD 10: We gain USD 5 from our half share
> - When stock goes down USD 10: We lose USD 5 from our half share
> - But we need the option to gain USD 10 in the up state and USD 0 in the down state
> - So we need to add some cash (bond) to make up the difference!

**(c) Find the bond position $B$**

> **The Missing Piece**: We have the stock position (0.5 shares), but we need to figure out how much cash to borrow or lend to make our portfolio exactly match the option's payoff.

From the replication equations:
- Up state: $\Delta uS_0 + Be^{r\Delta t} = V_u$
- Down state: $\Delta dS_0 + Be^{r\Delta t} = V_d$

Subtracting: $\Delta(uS_0 - dS_0) = V_u - V_d$ ✓ (already used in part b)

From the up state equation:

$$
Be^{r\Delta t} = V_u - \Delta uS_0 = 10 - 0.5 \times 110 = 10 - 55 = -45
$$


Therefore: $B = \frac{-45}{e^{0.05 \times 0.5}} = \frac{-45}{1.0253} = -43.89$

> **What this means**: We need to borrow USD 43.89 (that's why B is negative). This makes sense because:
> - We're buying 0.5 shares for USD 50, but we only have the option premium
> - We need to borrow the difference to finance our stock purchase
> - The borrowed money earns interest at 5% per year

**(d) Compute the option price $V_0$**

> **The Final Answer**: The option price is simply the cost of building our replicating portfolio!

$$
V_0 = \Delta S_0 + B = 0.5 \times 100 + (-43.89) = 50 - 43.89 = 6.11
$$


> **What this means**: The call option is worth USD 6.11. This is the cost of buying 0.5 shares (USD 50) minus the USD 43.89 we're borrowing. The net cost is USD 6.11.

> **🎯 Key Insight**: We've just priced an option without knowing where the stock will go! This is the magic of the replication argument.

**(e) Verify with risk-neutral formula**

> **Double-Check**: Let's verify our answer using a different method - the risk-neutral pricing formula. This should give us the same answer!

First, calculate the risk-neutral probability:

$$
p^{\ast} = \frac{e^{r\Delta t} - d}{u - d} = \frac{e^{0.05 \times 0.5} - 0.90}{1.10 - 0.90} = \frac{1.0253 - 0.90}{0.20} = \frac{0.1253}{0.20} = 0.6266
$$


Now verify:

$$
V_0 = e^{-r\Delta t}[p^{\ast}V_u + (1-p^{\ast})V_d] = \frac{1}{1.0253}[0.6266 \times 10 + 0.3734 \times 0] = 0.9753 \times 6.266 = 6.11
$$


✓ **Perfect Match**: Both methods give us USD 6.11! This confirms that our replication argument is correct.

**(f) Why doesn't the real probability appear?**

> **The Million-Dollar Question**: Why don't we need to know the real probability of the stock going up or down?

The real probability $p$ of the up move doesn't appear because we're using a **no-arbitrage argument**. The option price is determined by the cost of the replicating portfolio, which depends only on:
- Current stock price
- Up/down factors (related to volatility)
- Risk-free rate
- Strike and time

> **Why This Matters**: This is revolutionary! We don't need to predict the future or know investor risk preferences. The option price is determined purely by the cost of hedging, not by expectations.

The real probability is irrelevant because we're not betting on the stock's direction—we're creating a risk-free position through hedging.

> **⚠️ Common Mistake**: Many students think that if the stock has a 60% chance of going up, the option should be worth 60% of the maximum payoff. This is wrong! The option price doesn't depend on the real probability - it depends on the cost of hedging. This is the key insight that makes option pricing work.

> **🔗 Connection to Advanced Topics**: This binomial tree is actually a discrete approximation to the continuous Black-Scholes model. As we increase the number of steps, the binomial tree converges to the Black-Scholes formula. This connection is crucial for understanding why Black-Scholes works and when it might fail.

> **✅ Sanity Check**: Does our binomial result make sense?
> 
> We found:
> - **Option price**: USD 6.11
> - **Delta**: 0.5 (hedge with half a share)
> - **Bond position**: -USD 43.89 (borrow money)
> 
> **Let's verify this makes economic sense**:
> 
> 1. **Is the price reasonable?**
>    - Stock at USD 100, strike at USD 100 (ATM option)
>    - 6 months to expiration → some time value
>    - Price of USD 6.11 is 6% of stock price ✓ (typical for ATM options)
>    - Compare: intrinsic value = max(100-100, 0) = USD 0, so USD 6.11 is all time value ✓
> 
> 2. **Is delta = 0.5 reasonable?**
>    - ATM options typically have Δ ≈ 0.5 ✓
>    - Check extremes:
>      - Deep OTM: Δ → 0 (option doesn't move with stock)
>      - Deep ITM: Δ → 1 (option moves 1:1 with stock)
>      - ATM: Δ ≈ 0.5 (in between) ✓
> 
> 3. **Is the bond position reasonable?**
>    - We buy 0.5 shares = USD 50
>    - We collect option premium = USD 6.11
>    - We need to borrow: USD 50 - USD 6.11 ≈ USD 44 ✓ (matches our -USD 43.89!)
> 
> 4. **Does the risk-neutral probability make sense?**
>    - We found $p^{\ast} = 0.6266$
>    - This is between 0 and 1 ✓ (required for valid probability)
>    - It's close to 0.5, not extreme ✓ (typical for reasonable parameters)
>    - If $p^{\ast} \\lt 0$ or $p^{\ast} \\gt 1$, we'd have arbitrage! ✓
> 
> **Everything checks out!** Our binomial pricing is internally consistent and economically reasonable.

<a id="exercise-11-2"></a>
### Exercise 11.2: Market Assumptions

> **🎯 Learning Objective**: Understand the critical assumptions behind the Black-Scholes model and what happens when they're violated in real markets.

> **💡 The Big Picture**: The Black-Scholes model is built on several assumptions that make the math work beautifully, but these assumptions are often violated in real markets. Understanding these violations is crucial for risk management.

> **📈 Real-World Context**: Every major financial crisis has involved violations of these assumptions. The 2008 crisis, the 1987 crash, and the 2020 COVID crash all involved multiple assumption violations.

**(a) Continuous trading is possible**

> **What this means**: We can rebalance our hedge portfolio continuously as the stock price changes.

- **PDE term justified**: The self-financing condition $dP = \Delta dS + \phi dB$
- **What breaks**: Discrete hedging introduces "hedging error" - the portfolio won't perfectly replicate the option between rebalancing times

> **Real-world impact**: In practice, we can only hedge at discrete intervals (e.g., every hour, day, or week). This creates "hedging error" - small losses that accumulate over time.

> **📈 Market Example**: During the 2008 crisis, many hedge funds couldn't rebalance their positions fast enough as markets moved rapidly, leading to massive losses.

**(b) No transaction costs**

> **What this means**: We can buy and sell stocks without paying any fees or spreads.

- **PDE term justified**: The self-financing condition assumes no external cash flows
- **What breaks**: Transaction costs reduce hedging profitability and can make perfect hedging unprofitable

> **Real-world impact**: Every trade costs money (bid-ask spreads, commissions, market impact). For high-frequency hedging, these costs can be substantial.

> **📈 Market Example**: High-frequency trading firms spend millions on technology to minimize transaction costs because even small costs can destroy profitability.

**(c) Stock price follows continuous paths (no jumps)**

> **What this means**: Stock prices move smoothly without sudden gaps or jumps.

- **PDE term justified**: The Itô's lemma application assumes continuous sample paths
- **What breaks**: Jumps can cause catastrophic hedging losses when delta hedging fails

> **Real-world impact**: Stock prices often gap up or down due to news, earnings, or market events. These jumps can't be hedged with continuous trading.

> **💥 The 2008 Financial Crisis in Miniature**: This is exactly what happened to many banks during the 2008 crisis. They had sophisticated delta hedging systems that worked perfectly during normal times, but when the market jumped (like when Lehman Brothers collapsed), their hedges became completely wrong. Some firms lost billions in a single day because they couldn't hedge the jump risk.

**(d) Volatility $\sigma$ is constant**

> **What this means**: The stock's volatility doesn't change over time or with the stock price.

- **PDE term justified**: The $\frac{1}{2}\sigma^2 S^2 \frac{\partial^2 C}{\partial S^2}$ term assumes constant $\sigma$
- **What breaks**: Time-varying volatility changes the hedging strategy and option values

> **Real-world impact**: Volatility is highly variable and often clusters (high vol periods followed by high vol periods). This creates the "volatility smile" we see in real markets.

> **📈 Market Example**: During the 2020 COVID crash, volatility spiked from 15% to 80% in a matter of days. Options priced with 15% volatility were severely underpriced.

**(e) Markets are complete (any claim can be replicated)**

> **What this means**: We can create any payoff we want by trading stocks and bonds.

- **PDE term justified**: The replication argument assumes we can construct the hedging portfolio
- **What breaks**: Incomplete markets mean some risks can't be hedged, breaking the no-arbitrage argument

> **Real-world impact**: Some risks simply can't be hedged (e.g., systemic risk, liquidity risk, model risk). This is why we need capital buffers and risk management.

> **📈 Market Example**: During the 2008 crisis, many risks became unhedgeable as markets froze and correlations broke down. This is why banks needed government bailouts.

<a id="exercise-11-3"></a>
### Exercise 11.3: Historical Context

> **🎯 Learning Objective**: Understand the historical development of option pricing and why the Black-Scholes model was revolutionary.

> **💡 The Big Picture**: Before Black-Scholes, option pricing was more art than science. Traders relied on intuition, experience, and guesswork. The Black-Scholes model changed everything by providing a systematic, mathematical approach.

> **📈 Real-World Context**: The development of Black-Scholes in 1973 coincided with the opening of the Chicago Board Options Exchange (CBOE), the first organized options exchange. This timing was no coincidence - the model made options trading viable on a large scale.

**(a) Why couldn't traders use expected returns to price options consistently?**

> **The Old Way**: Before Black-Scholes, traders tried to price options based on their expectations of where the stock would go. This approach was fundamentally flawed.

Traders couldn't use expected returns because:
1. **Different risk preferences**: Each trader had different risk tolerance, leading to different required returns
2. **No systematic method**: There was no mathematical framework to connect expected returns to option prices
3. **Arbitrage opportunities**: Inconsistent pricing created arbitrage opportunities that sophisticated traders could exploit
4. **Market inefficiency**: Without standardized pricing, the same option could trade at vastly different prices

> **📈 Market Example**: In the pre-Black–Scholes era, broker quotes for the same listed call could differ by several dollars across the street, simply because each desk priced from its own view of the underlying. This created large arbitrage opportunities for the few traders willing to mark options against a consistent model.

> **⚠️ The Fundamental Problem**: The old approach was trying to predict the future, which is impossible. The Black-Scholes insight was to stop trying to predict and start hedging instead.

**(b) How does the replication argument eliminate the need to predict future stock prices?**

> **The Revolutionary Insight**: Instead of predicting where the stock will go, we create a portfolio that behaves exactly like the option, regardless of where the stock goes.

The replication argument works by:
1. **Hedging away risk**: Instead of predicting where the stock will go, we hedge the option's exposure to stock price changes
2. **Risk-free position**: The hedged portfolio becomes risk-free, so it must earn the risk-free rate
3. **No prediction needed**: We don't need to know the stock's expected return—only its volatility and the risk-free rate
4. **Deterministic pricing**: The option price equals the cost of the replicating portfolio, which is deterministic

> **🎯 Key Insight**: This is like creating a "synthetic option" using stocks and bonds. If we can build it, we know exactly what it costs, and that's the option price.

> **📈 Real-World Impact**: This approach works regardless of market conditions, investor sentiment, or economic forecasts. It's purely mathematical and objective.

**(c) What was the key innovation that made systematic option pricing possible?**

> **The Breakthrough**: The key innovation was the **replication principle**: instead of trying to predict the future, create a portfolio that perfectly replicates the option's payoff. This transforms a stochastic (random) pricing problem into a deterministic one, eliminating the need to know investor risk preferences or stock expected returns.

> **🔬 Why This Was Revolutionary**:
> - **No more guessing**: Option prices became mathematically determined
> - **Risk-free pricing**: No need to know investor risk preferences
> - **Universal method**: Same approach works for any option on any stock
> - **Arbitrage-free**: Prices are consistent across all market participants

> **📈 Historical Impact**: This innovation led to:
> - The creation of the CBOE in 1973
> - The development of the options market as we know it today
> - The birth of quantitative finance
> - The foundation for all modern derivative pricing

> **🔗 Connection to Modern Finance**: Every derivative pricing model today (swaps, futures, exotic options) is built on this same replication principle. Black-Scholes didn't just solve the option pricing problem - it created a new way of thinking about financial markets.

---

## Part B: The PDE Derivation (Section 11.3)

> **📋 Section Roadmap**: The Heart of Black-Scholes
> 
> We're about to see the **core mathematical machinery** of Black-Scholes—how the PDE emerges from the replication argument. This is where the magic happens!
> 
> **The Journey**:
> 1. **Apply Itô's Lemma** (Ex 11.4) → Get option dynamics with θ, Δ, Γ
> 2. **Match Portfolio Dynamics** (Ex 11.5) → See μ cancel (the breakthrough!)
> 3. **Self-Financing Constraint** (Ex 11.6) → No cash in/out requirement
> 4. **Verify the PDE** (Ex 11.7) → Check that BS formula actually satisfies it
> 5. **Apply to Puts** (Ex 11.8) → Same PDE, different boundary conditions
> 
> **Why This Section Matters**: This derivation shows that option pricing doesn't depend on predicting the future—only on hedging the present. The stock's expected return μ vanishes completely, replaced by the risk-free rate r. This is the conceptual breakthrough that makes option pricing objective and model-based rather than subjective and opinion-based.
> 
> **What You'll Learn**:
> - Why $(dS)^2 = \sigma^2 S^2 dt$ is not negligible (stochastic calculus!)
> - How hedging eliminates the stock's drift μ (no prediction needed!)
> - Why the PDE has only r and σ, never μ (risk-neutral pricing)
> - How the same mathematical framework applies to puts and calls
> 
> **Prerequisites**: You should be comfortable with:
> - Ordinary calculus (partial derivatives, chain rule)
> - Basic probability (normal distribution, expectations)
> - The binomial model from Part A (provides intuition)
> 
> **Time Investment**: ~2-3 hours to work through all exercises carefully

<a id="exercise-11-4"></a>
### Exercise 11.4: Itô's Lemma Application

> **🎯 Learning Objective**: Understand how Itô's lemma applies to option pricing and why the quadratic variation term is crucial.

> **💡 The Big Picture**: We're about to see why stochastic calculus is different from ordinary calculus. The key insight is that when dealing with random processes, we need to account for the "quadratic variation" - the cumulative effect of all the small random movements.

> **📈 Real-World Context**: This is the mathematical foundation that makes Black-Scholes work. Without understanding Itô's lemma, we can't derive the Black-Scholes PDE.

> **💡 Key Intuition (Beginner)**
> A Brownian path is so jagged that its tiny moves, when squared and added up, no longer vanish—they add up to ordinary time. That's why in stochastic calculus we keep the $(dS)^2$ term: randomness squared becomes deterministic time. This extra curvature term is exactly where option value comes from.

> **🔬 Expert Note**
> Quadratic variation satisfies $[W]_t = t$ almost surely, and for $S$ solving a geometric SDE, $[S]_t = \int_0^t \sigma^2 S_u^2   du$. Itô's formula is the Stratonovich-to-Itô correction in disguise; the 1/2 term comes from this finite quadratic variation.

**(a) Write out Itô's lemma showing all three partial derivative terms**

> **The Stochastic Chain Rule**: Just like the ordinary chain rule, but with an extra term for the randomness.

For $C(S,t)$ where $dS = \mu S dt + \sigma S dW$:

$$
dC = \frac{\partial C}{\partial t}dt + \frac{\partial C}{\partial S}dS + \frac{1}{2}\frac{\partial^2 C}{\partial S^2}(dS)^2
$$


> **What each term means**:
> - $\displaystyle\frac{\partial C}{\partial t}dt$ — How the option value changes with time (theta)
> - $\displaystyle\frac{\partial C}{\partial S}dS$ — How the option value changes with stock price (delta)
> - $\displaystyle\frac{1}{2}\frac{\partial^2 C}{\partial S^2}(dS)^2$ — The "convexity correction" from randomness (gamma)

**(b) Why does $(dS)^2$ contribute $\sigma^2 S^2 dt$ and not a higher-order term?**

> **The Key Insight**: In stochastic calculus, $(dW)^2 = dt$ is not negligible! This is what makes stochastic calculus different from ordinary calculus.

From the stock dynamics: $dS = \mu S dt + \sigma S dW$

$$
(dS)^2 = (\mu S dt + \sigma S dW)^2 = (\mu S)^2(dt)^2 + 2\mu\sigma S^2 dt \cdot dW + (\sigma S)^2(dW)^2
$$


Using the multiplication rules:
- $(dt)^2 = 0$ (higher-order, negligible)
- $dt \cdot dW = 0$ (independent, cross terms vanish)  
- $(dW)^2 = dt$ (quadratic variation of Brownian motion)

Therefore: $(dS)^2 = \sigma^2 S^2 dt$

> **🎯 Why This Matters**: This is the "magic" of stochastic calculus. The randomness doesn't just add up to zero - it accumulates in a predictable way. This is what gives options their value!

> **📊 Visual Intuition**: Imagine walking on two different surfaces:
> 
> **Highway (Ordinary Calculus)**: Smooth ride
> - Small bumps → when squared → negligible ($(dt)^2 \approx 0$)
> - Over 1 hour, cumulative "bumpiness squared" ≈ 0
> 
> **Cobblestone Street (Brownian Motion)**: Constant jostling
> - Continuous jitters → when squared → adds up!
> - Over 1 hour, cumulative "bumpiness squared" = 1 hour of accumulated roughness
> 
> **Mathematically**: $(dW)^2 = dt$ means the "squared randomness" accumulates at rate 1. This is why we can't ignore it—it creates real, measurable effects that give options their time value.

> **📈 Real-World Analogy**: Think of it like a drunk person walking. Each step is random, but over time, the total distance traveled is proportional to the square root of time. The $(dW)^2 = dt$ rule captures this mathematically.

**(c) Identify theta, delta, and gamma terms**

> **The Three Greeks**: These are the three main ways an option's value can change.

- **Theta (time decay)**: $\frac{\partial C}{\partial t}dt$ - how option value changes with time
- **Delta (price sensitivity)**: $\frac{\partial C}{\partial S}dS$ - how option value changes with stock price
- **Gamma (convexity)**: $\frac{1}{2}\frac{\partial^2 C}{\partial S^2}(dS)^2$ - the convexity correction from randomness

> **🎯 Key Insight**: Gamma is what makes options special. In ordinary calculus, we'd ignore the $(dS)^2$ term, but in options, this term is crucial because it represents the "convexity effect" - the fact that options become more valuable as the stock becomes more volatile.

**(d) What would go wrong with ordinary calculus?**

> **The Fatal Error**: Using ordinary calculus would give us the wrong answer!

Using ordinary calculus would give:

$$
dC = \frac{\partial C}{\partial t}dt + \frac{\partial C}{\partial S}dS
$$


This **ignores the $(dS)^2$ term**, which is crucial because:
- For Brownian motion, $(dW)^2 = dt$ (not negligible!)
- This term represents the "convexity effect" that gives options their value
- Without it, we'd get the wrong PDE and wrong option prices

> **⚠️ Common Mistake**: Many students try to use ordinary calculus for stochastic processes. This is like trying to use Newton's laws for quantum mechanics - the math just doesn't work!

> **📈 Real-World Impact**: If we used ordinary calculus, we'd severely underprice options, especially out-of-the-money options. The gamma term is what makes these options valuable even when they're unlikely to be exercised.

> **🔗 Connection to Advanced Topics**: This is why we need stochastic calculus for option pricing. The quadratic variation term is what makes the Black-Scholes PDE different from a simple heat equation.

> **🔗 Connections to Other Exercises**:
> - **⬅️ Builds On**: 
>   - Exercise 11.1 (Binomial) - discrete version of these continuous dynamics
>   - Ordinary calculus chain rule - Itô's lemma is the stochastic generalization
> - **➡️ Used In**:
>   - Exercise 11.5 (μ disappears) - uses Itô's lemma to derive option dynamics
>   - Exercise 11.7 (PDE verification) - Greeks come from the partial derivatives here
>   - Exercise 11.22 (Heat equation) - the PDE structure originates from Itô's lemma
> - **🔄 Related**:
>   - Chapter 8 (Stochastic Integration) - formal foundations of Itô calculus
>   - Chapter 9 (Itô's Lemma) - general multi-dimensional version

> **📚 Deeper Dive: Quadratic Covariation and Measure Theory**
> 
> The formal statement is that the **quadratic variation** $[W]_t = t$ holds **almost surely** (a.s.), meaning it's true for almost every path ω ∈ Ω. For the geometric SDE $dS = \mu S dt + \sigma S dW$, the quadratic variation is $[S]_t = \int_0^t \sigma^2 S_u^2  du$.
> 
> **Key Insight**: This is **deterministic given the path**, despite $S$ being stochastic. The quadratic variation depends only on the realized path of $S$, not on future randomness.
> 
> **Connection to Itô vs. Stratonovich**: The Itô correction $\frac{1}{2}f''(S)[S]_t$ is exactly the difference between Itô and Stratonovich integrals:
> $\int_0^t f'(S_u) \circ dS_u = \int_0^t f'(S_u) dS_u + \frac{1}{2}\int_0^t f''(S_u) \sigma^2 S_u^2 du$.
> 
> The $\frac{1}{2}$ term appears because Brownian motion has finite, non-zero quadratic variation.
> 
> **Numerical Implications**: This affects discretization schemes:
> - **Euler-Maruyama** (order 0.5): Neglects $O(\Delta t^2)$ terms but keeps $O(\Delta t)$ from $(dW)^2$
> - **Milstein** (order 1.0): Corrects for quadratic variation via $\Delta S \approx \mu S \Delta t + \sigma S \Delta W + \frac{1}{2}\sigma^2 S [(\Delta W)^2 - \Delta t]$.
> - **Stochastic Runge-Kutta** (higher order): Requires multiple Brownian increments
> 
> **When It Matters**: For options with high gamma (ATM near expiry), the Milstein correction significantly improves Monte Carlo accuracy.

<a id="exercise-11-5"></a>
### Exercise 11.5: Why $\mu$ Disappears

> **🎯 Learning Objective**: Understand why the stock's expected return (μ) doesn't appear in the Black-Scholes formula - one of the most counterintuitive results in finance.

> **💡 The Big Picture**: This is the "magic" of the Black-Scholes model. We're about to see why we don't need to know where the stock is going - we just need to know how volatile it is.

> **📈 Real-World Context**: This is why options can be priced without predicting the market direction. It's also why the Black-Scholes model works regardless of whether you're bullish or bearish on the stock.

> **💡 Key Intuition (Beginner)**
> We build a seesaw: long option on one side, dynamic stock position on the other. Set the number of shares to perfectly counteract random wiggles. Once risk is neutralized, only the risk-free rate can remain—so the stock’s expected return cancels out.

> **🔬 Expert Note**
> Matching $dW$ terms forces $\Delta = C_S$. The remaining drift of the replicating strategy is $r$ due to self-financing under no-arbitrage. Equivalently, under $\mathbb{Q}$ the stock drift is $r$, so pricing is an $\mathbb{Q}$-expectation. Both views are equivalent via Girsanov.

**(a) Write out both expressions**

> **The Setup**: We have two things changing over time:
> 1. The option value (from Itô's lemma)
> 2. Our hedging portfolio (from self-financing condition)

**Option dynamics** (from Itô's lemma):

$$
dC = \left(\frac{\partial C}{\partial t} + \mu S\frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2}\right)dt + \sigma S\frac{\partial C}{\partial S}dW
$$


**Portfolio dynamics** (self-financing):

$$
dP = (\Delta \mu S + \phi rB)dt + \Delta \sigma S dW
$$


> **What we're trying to do**: Make these two expressions equal by choosing the right $\Delta$ and $\phi$.

**(b) Show that matching $dW$ coefficients forces $\Delta = \partial C/\partial S$**

> **The Random Part**: The random parts must be equal, otherwise our hedge won't work.

For $dC = dP$, the random coefficients must match:

$$
\sigma S\frac{\partial C}{\partial S} = \Delta \sigma S
$$


Dividing by $\sigma S$: $\Delta = \frac{\partial C}{\partial S}$ ✓

> **What this means**: We need to hold exactly $\frac{\partial C}{\partial S}$ shares to hedge the option. This is the famous "delta hedging" strategy.

**(c) Show that matching $dt$ coefficients with $\Delta = \partial C/\partial S$ makes $\mu S C_S$ terms cancel**

> **The Magic Moment**: Here's where the $\mu$ disappears!

Setting the deterministic parts equal:

$$
\frac{\partial C}{\partial t} + \mu S\frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2} = \Delta \mu S + \phi rB
$$


Substituting $\Delta = \frac{\partial C}{\partial S}$:

$$
\frac{\partial C}{\partial t} + \mu S\frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2} = \frac{\partial C}{\partial S}\mu S + \phi rB
$$


The $\mu S\frac{\partial C}{\partial S}$ terms cancel, leaving:

$$
\frac{\partial C}{\partial t} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2} = \phi rB
$$


> **🎯 The Key Insight**: The $\mu$ terms cancel out! This means the stock's expected return doesn't matter for option pricing.

**(d) Economic intuition: why doesn't the stock's expected return affect option prices?**

> **The Beautiful Logic**: The hedging strategy **eliminates all exposure to the stock's risk**. Since we're holding exactly $\Delta$ shares to hedge the option, the stock's drift $\mu$ affects both the option and the hedge in the same way, so it cancels out. Only the risk-free rate $r$ matters for a risk-free position.

> **💡 The Escalator Analogy**:
> 
> Imagine two people standing on side-by-side escalators:
> - **Person A** (the stock): Riding up at speed μ (expected return)
> - **Person B** (your hedge position): Also riding up at speed μ
> 
> **The Key Insight**: If you're measuring the *distance between them*, the escalator speed cancels out!
> 
> - Escalators going fast (μ = 10%): Both rise fast → distance stays constant
> - Escalators going slow (μ = 2%): Both rise slow → distance stays constant  
> - Escalators going down (μ = -5%): Both fall → distance stays constant
> 
> **In Options**: The option payoff is like measuring the distance between your hedged position and the strike price. The stock's drift (μ) affects both the option value and the hedge value equally, so it **cancels out completely**. Only the *relative movement* (volatility σ) matters!
> 
> **Why This Is Mind-Blowing**: A bullish investor (expects μ = 15%) and a bearish investor (expects μ = -5%) will agree on the same option price, because μ doesn't appear in the formula!

> **📈 Seesaw Analogy**: It's like having a perfectly balanced seesaw. No matter how hard you push on one side, if the other side is perfectly balanced, the seesaw won't move. The $\mu$ is like the force - it affects both sides equally, so it cancels out.

> **🎯 Why This Is Revolutionary**: This means we can price options without knowing where the stock will go! We just need to know how volatile it is (σ) and the risk-free rate (r).

**(e) What if we couldn't hedge continuously?**

> **The Reality Check**: In practice, we can't hedge continuously. What happens then?

If we couldn't hedge continuously, we'd have **hedging error** between rebalancing times. The stock's drift $\mu$ would no longer cancel out perfectly, and the option price would depend on both $\mu$ and $r$. This is why continuous hedging is crucial for the Black-Scholes argument.

> **📈 Real-World Impact**: This is why high-frequency trading firms invest so much in technology. They need to hedge as frequently as possible to minimize this error.

> **⚠️ Common Mistake**: Many students think that if a stock is expected to go up, call options should be more expensive. This is wrong! The expected return doesn't matter - only the volatility does.

> **🔗 Connection to Advanced Topics**: This is why the Black-Scholes model is so powerful. It eliminates the need to predict market direction, making option pricing purely mathematical and objective.

<a id="exercise-11-6"></a>
### Exercise 11.6: Self-Financing Condition

**(a) Mathematical definition of self-financing portfolio**

$$
dP_t = \theta_t dS_t + \phi_t dB_t
$$


where $\theta_t$ = number of shares, $\phi_t$ = number of bonds at time $t$.

**(b) Why does $S_t d\theta_t + B_t d\phi_t = 0$ ensure no external cash flows?**

The full portfolio dynamics are:

$$
dP_t = \theta_t dS_t + \phi_t dB_t + S_t d\theta_t + B_t d\phi_t
$$


The self-financing condition eliminates the last two terms:

$$
S_t d\theta_t + B_t d\phi_t = 0
$$


This means: any change in stock position must be financed by a change in bond position, and vice versa. No external money can be added or withdrawn.

**(c) Show that if portfolio replicates option, then $\phi B = C - (\partial C/\partial S)S$**

If $P = C$ (replication), then:

$$
P = \theta S + \phi B = C
$$


With $\theta = \frac{\partial C}{\partial S}$:

$$
\frac{\partial C}{\partial S}S + \phi B = C
$$


Therefore: $\phi B = C - \frac{\partial C}{\partial S}S$ ✓

**(d) Economic interpretation of $\phi B \\lt 0$**

If $\phi B \\lt 0$, we're **borrowing money** (short bonds). This happens when:
- The option value $C$ is less than the value of our stock position $\frac{\partial C}{\partial S}S$
- We need to borrow to finance the option purchase
- The borrowed amount earns interest at rate $r$, which appears in the PDE

<a id="exercise-11-7"></a>
### Exercise 11.7: PDE Verification

**(a) Derive formulas for the partial derivatives**

**Delta**: $\frac{\partial C}{\partial S} = \Phi(d_1)$

**Gamma**: $\frac{\partial^2 C}{\partial S^2} = \frac{\phi(d_1)}{S\sigma\sqrt{\tau}}$

**Theta**: $\frac{\partial C}{\partial t} = -\frac{S\phi(d_1)\sigma}{2\sqrt{\tau}} - rKe^{-r\tau}\Phi(d_2)$

**(b) Implement function to evaluate partial derivatives**

```python
import numpy as np
from scipy.stats import norm

def black_scholes_greeks(S, K, r, sigma, tau):
    """Calculate Black-Scholes price and Greeks"""
    if tau <= 0:
        return {'price': max(S - K, 0), 'delta': 1 if S > K else 0, 
                'gamma': 0, 'theta': 0, 'vega': 0, 'rho': 0}
    
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma*np.sqrt(tau))
    d2 = d1 - sigma*np.sqrt(tau)
    
    price = S*norm.cdf(d1) - K*np.exp(-r*tau)*norm.cdf(d2)
    delta = norm.cdf(d1)
    gamma = norm.pdf(d1) / (S*sigma*np.sqrt(tau))
    theta = -S*norm.pdf(d1)*sigma/(2*np.sqrt(tau)) - r*K*np.exp(-r*tau)*norm.cdf(d2)
    vega = S*np.sqrt(tau)*norm.pdf(d1)
    rho = K*tau*np.exp(-r*tau)*norm.cdf(d2)
    
    return {'price': price, 'delta': delta, 'gamma': gamma, 
            'theta': theta, 'vega': vega, 'rho': rho}

def verify_pde(S, K, r, sigma, tau):
    """Verify Black-Scholes PDE holds"""
    greeks = black_scholes_greeks(S, K, r, sigma, tau)
    
    # PDE: C_t + rSC_S + 0.5*sigma^2*S^2*C_SS - rC = 0
    pde_lhs = (greeks['theta'] + r*S*greeks['delta'] + 
               0.5*sigma**2*S**2*greeks['gamma'] - r*greeks['price'])
    
    return pde_lhs, abs(pde_lhs)

# Test with given parameters
S, K, r, sigma, tau = 100, 100, 0.05, 0.20, 0.25
pde_value, error = verify_pde(S, K, r, sigma, tau)
print(f"PDE value: {pde_value:.6f}")
print(f"Absolute error: {error:.2e}")
```

**(c) Verify PDE holds to within numerical precision**

For $S=100, K=100, r=5\\%, \sigma=20\\%, \tau=0.25$:
- PDE value: ≈ 0.000000 (within machine precision)
- Absolute error: < 1e-10

**(d) Plot PDE as function of S**

```python
import matplotlib.pyplot as plt

S_range = np.linspace(50, 150, 100)
pde_values = []

for S in S_range:
    pde_val, _ = verify_pde(S, K, r, sigma, tau)
    pde_values.append(pde_val)

plt.figure(figsize=(10, 6))
plt.plot(S_range, pde_values, 'b-', linewidth=2)
plt.axhline(y=0, color='r', linestyle='--', alpha=0.7)
plt.xlabel('Stock Price S')
plt.ylabel('PDE Left-Hand Side')
plt.title('Black-Scholes PDE Verification')
plt.grid(True, alpha=0.3)
plt.show()
```

The plot shows the PDE is satisfied (near zero) across all stock prices.

> **⚠️ Common Pitfalls (PDE Verification)**:
> 
> **Pitfall 1: Forgetting the time decay sign**
> - **Mistake**: Using $+\theta$ instead of $-\theta$ in the PDE
> - **Why It Happens**: Theta is typically negative for long options (time decay)
> - **The Truth**: The PDE is $\frac{\partial C}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 C}{\partial S^2} + rS\frac{\partial C}{\partial S} - rC = 0$
> - **How to Catch It**: If verification fails by a constant multiple, check signs!
> 
> **Pitfall 2: Using the wrong risk-free rate**
> - **Mistake**: Using expected return μ instead of r in the PDE
> - **Why It Happens**: Confusion about which rate appears where
> - **The Truth**: Only the risk-free rate r appears in the PDE, never μ
> - **Red Flag**: If μ appears in your PDE, you've gone wrong somewhere
> 
> **Pitfall 3: Numerical precision issues near boundaries**
> - **Mistake**: Testing PDE at S=0 or S→∞ where formulas break down
> - **Why It Happens**: Normal distribution functions fail at extremes
> - **The Truth**: Test in the "interesting" region (0.5K < S < 2K)
> - **Fix**: Limit verification to $S \in [0.5K, 2K]$ where Greeks are well-behaved
> 
> **Pitfall 4: Forgetting tau vs. t**
> - **Mistake**: Using time-to-maturity τ when you mean calendar time t
> - **Why It Happens**: Black-Scholes formula uses τ, but PDE uses t
> - **The Truth**: $\tau = T - t$ (they're related but opposite direction)
> - **How to Catch It**: If theta has the wrong sign, check your time convention

<a id="exercise-11-8"></a>
### Exercise 11.8: Put Option PDE

**(a) Derive Black-Scholes PDE for European put**

For a **short put position** with **long $\Delta$ shares**:

**Put dynamics** (from Itô's lemma):

$$
dP = \left(\frac{\partial P}{\partial t} + \mu S\frac{\partial P}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 P}{\partial S^2}\right)dt + \sigma S\frac{\partial P}{\partial S}dW
$$


**Hedging portfolio dynamics**:

$$
d\Pi = \Delta dS + \phi dB = (\Delta \mu S + \phi rB)dt + \Delta \sigma S dW
$$


**Matching random components**: $\Delta = \frac{\partial P}{\partial S}$

**Matching deterministic components**:

$$
\frac{\partial P}{\partial t} + \mu S\frac{\partial P}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 P}{\partial S^2} = \frac{\partial P}{\partial S}\mu S + \phi rB
$$


The $\mu S\frac{\partial P}{\partial S}$ terms cancel, giving:

$$
\frac{\partial P}{\partial t} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 P}{\partial S^2} = \phi rB
$$


**Self-financing condition**: $\phi B = P - \frac{\partial P}{\partial S}S$

**Final PDE**:

$$
\frac{\partial P}{\partial t} + rS\frac{\partial P}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 P}{\partial S^2} - rP = 0
$$


**(b) Show PDE is identical to call PDE**

Yes! The differential operator is the same:

$$
\frac{\partial}{\partial t} + rS\frac{\partial}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2}{\partial S^2} - r
$$


Only the boundary conditions differ.

**(c) Boundary conditions for puts**

- **Terminal condition**: $P(S,T) = \max(K-S, 0)$
- **As $S \to 0$**: $P(0,t) = Ke^{-r(T-t)}$ (certain exercise)
- **As $S \to \infty$**: $P(S,t) \to 0$ (certain to expire worthless)

**(d) Economic interpretation of deep ITM put**

As $S \to 0$, the put is certain to be exercised, so it's worth the discounted strike $Ke^{-r(T-t)}$. This is the present value of receiving $K$ at maturity.

---

## Part C: Closed-Form Solution and Greeks (Sections 11.4-11.5)

> **📋 Section Roadmap**: The Formula and Its Sensitivities
> 
> Now that we understand *why* the Black-Scholes formula works (from Part B), let's see *how* to use it effectively. This section focuses on the practical toolkit every quant needs.
> 
> **The Journey**:
> 1. **Decode the Formula** (Ex 11.9) → Understand $d_1$, $d_2$, and $\Phi(\cdot)$
> 2. **Put-Call Parity** (Ex 11.10) → Connect calls and puts via no-arbitrage
> 3. **Compute Greeks** (Ex 11.11) → The five key sensitivities (Δ, Γ, θ, ν, ρ)
> 4. **Economic Intuition** (Ex 11.12) → Why Greeks behave as they do
> 
> **Why This Section Matters**: The Black-Scholes formula is not just a theoretical result—it's a practical tool used millions of times per day in financial markets. But using it correctly requires understanding:
> - What the terms $\Phi(d_1)$ and $\Phi(d_2)$ actually mean (not just "normal CDFs")
> - How to compute sensitivities (Greeks) for risk management
> - Why certain Greeks are always positive/negative and when they peak
> - How to validate your calculations against numerical methods
> 
> **What You'll Learn**:
> - **The Formula**: $C = S\Phi(d_1) - Ke^{-r\tau}\Phi(d_2)$ where every term has economic meaning
> - **Delta (Δ)**: Hedge ratio, ranges from 0 (OTM) to 1 (ITM)
> - **Gamma (Γ)**: Curvature, peaks ATM near expiration (hedging frequency!)
> - **Vega (ν)**: Vol sensitivity, highest ATM (where uncertainty matters most)
> - **Theta (θ)**: Time decay, typically negative for long options
> - **Rho (ρ)**: Rate sensitivity, often overlooked but crucial for long-dated options
> 
> **Real-World Applications**:
> - Market makers use delta to hedge their option books continuously
> - Gamma tells you how often to rebalance (high gamma = high frequency)
> - Vega drives PnL when implied volatility changes (often more than stock moves!)
> - Theta shows the "burn rate" of time value
> 
> **Prerequisites**: 
> - Part B (PDE derivation)
> - Normal distribution and its CDF
> - Basic differentiation
> 
> **Time Investment**: ~2 hours for theory + 1 hour for computational exercises

<a id="exercise-11-9"></a>
### Exercise 11.9: Black-Scholes Formula Components

**(a) Calculate $d_1$ and $d_2$ for Apple example**

Given: $S_0=150, K=160, r=5\\%, \sigma=25\\%, \tau=0.25$

$$
d_1 = \frac{\ln(150/160) + (0.05 + 0.25^2/2)(0.25)}{0.25\sqrt{0.25}} = \frac{\ln(0.9375) + 0.0203}{0.125} = \frac{-0.0645 + 0.0203}{0.125} = -0.354
$$


$$
d_2 = d_1 - \sigma\sqrt{\tau} = -0.354 - 0.25 \times 0.5 = -0.479
$$


**(b) Interpret $\Phi(d_2)$ as risk-neutral probability of exercise**

$\Phi(d_2)$ is the risk-neutral probability that $S_T \\gt K$, i.e., the option expires in-the-money. Under the risk-neutral measure, the stock grows at rate $r$, so:

$$
\mathbb{Q}(S_T \\gt K) = \mathbb{Q}\left(\ln(S_T/S_0) \\gt \ln(K/S_0)\right) = \Phi(d_2)
$$


**(c) Interpret $S\Phi(d_1)$ as expected stock price conditional on exercise**

$S\Phi(d_1) = e^{-r\tau}\mathbb E^{\mathbb Q}[S_T \mathbf{1}_{\{S_T \gt K\}}]$ — the discounted expected stock-leg payoff restricted to the exercise event. **It is not** the conditional expectation $\mathbb E^{\mathbb Q}[S_T \mid S_T \gt K]$; that conditional expectation would instead equal $S e^{r\tau}\Phi(d_1)/\Phi(d_2)$. The quantity $S\Phi(d_1)$ is therefore the present value of receiving $S_T$ on the exercise event, not the conditional mean of $S_T$ given exercise.

**(d) Why is $d_1 = d_2 + \sigma\sqrt{\tau}$?**

This relationship comes from the definition:
- $d_1 = \frac{\ln(S/K) + (r + \sigma^2/2)\tau}{\sigma\sqrt{\tau}}$
- $d_2 = \frac{\ln(S/K) + (r - \sigma^2/2)\tau}{\sigma\sqrt{\tau}}$

The difference is exactly $\sigma\sqrt{\tau}$:

$$
d_1 - d_2 = \frac{\sigma^2\tau}{\sigma\sqrt{\tau}} = \sigma\sqrt{\tau}
$$


**Volatility's role**: Higher volatility increases both $d_1$ and $d_2$, but affects the exercise probability and expected stock value differently.

> **⚠️ Common Pitfalls (Black-Scholes Formula)**:
> 
> **Pitfall 1: Thinking Φ(d₂) is the real-world probability**
> - **Mistake**: "There's a 60% chance this option expires ITM, so Φ(d₂) = 0.60"
> - **Why It's Wrong**: Φ(d₂) is the probability under the **risk-neutral measure** ℚ, not the real-world measure ℙ
> - **The Truth**: Real-world probability might be 60% ITM, but risk-neutral might be 45% ITM
> - **Why This Matters**: Risk-neutral probabilities incorporate risk premiums, not expectations
> - **Key Insight**: We use ℚ for pricing because it eliminates the need to know investor risk preferences
> 
> **Pitfall 2: "I'm bullish, so calls should be worth more"**
> - **Mistake**: Thinking your opinion of μ affects option prices
> - **Why It's Wrong**: The stock's expected return μ doesn't appear in the BS formula!
> - **The Truth**: Option prices depend only on volatility σ, not drift μ
> - **Real Example**: A bull (expects μ = 15%) and a bear (expects μ = -5%) agree on the same call price
> - **Why**: Hedging eliminates exposure to μ (see Exercise 11.5)
> 
> **Pitfall 3: Confusing Φ(d₁) and Φ(d₂)**
> - **Mistake**: "They're almost the same, so it doesn't matter which I use"
> - **Why It's Wrong**: They represent fundamentally different quantities
> - **The Truth**: 
>   - Φ(d₂) = risk-neutral probability of exercise
>   - Φ(d₁) = delta (hedge ratio), also called "share equivalent"
> - **The Difference**: $d_1 - d_2 = \sigma\sqrt{\tau}$ (volatility effect)
> - **When It Matters**: For high-vol or long-dated options, they diverge significantly
> 
> **Pitfall 4: Forgetting to annualize inputs**
> - **Mistake**: Using τ = 3 months instead of τ = 0.25 years
> - **Why It Happens**: Mixing time units (days, months, years)
> - **The Truth**: Everything must be in consistent units (typically years)
>   - r = 0.05 means 5% per **year**
>   - σ = 0.20 means 20% per **year**  
>   - τ must be in **years** (90 days = 90/365 = 0.246 years)
> - **Red Flag**: If option price seems 10x too large/small, check units!
> 
> **Pitfall 5: Using the formula when it doesn't apply**
> - **Mistake**: Applying BS to American options, dividends, or illiquid stocks
> - **Why It's Wrong**: BS assumptions are violated
> - **The Truth**: Standard BS only works for:
>   - European options (no early exercise)
>   - No dividends (or use adjusted formula)
>   - Liquid markets (can hedge continuously)
>   - Constant volatility (approximately true for short dates)
> - **Fix**: Use appropriate extensions (American = binomial/LSM, dividends = adjusted BS)

<a id="exercise-11-10"></a>
### Exercise 11.10: Put-Call Parity Verification

**(a) Compute call price using Black-Scholes**

```python
def black_scholes_call(S, K, r, sigma, tau):
    """
    Calculate Black-Scholes call price with robust edge case handling
    
    Parameters:
    -----------
    S : float - Current stock price (must be > 0)
    K : float - Strike price (must be > 0)
    r : float - Risk-free rate (annualized)
    sigma : float - Volatility (annualized, must be >= 0)
    tau : float - Time to maturity in years
    
    Returns:
    --------
    float - Call option price
    
    Edge Cases Handled:
    -------------------
    - Expiration (tau <= 0): Returns intrinsic value
    - Zero volatility: Returns discounted forward intrinsic
    - Deep ITM (S/K > 100): Returns approximation to avoid numerical issues
    - Very small tau or sigma: Handles numerical stability
    """
    
    # Input validation
    if S <= 0 or K <= 0:
        raise ValueError(f"Stock price and strike must be positive: S={S}, K={K}")
    
    # Edge case 1: At or past expiration
    if tau <= 0:
        return max(S - K, 0)
    
    # Edge case 2: Zero or near-zero volatility
    if sigma < 1e-10:
        # Deterministic case: worth discounted intrinsic if forward > strike
        forward = S * np.exp(r * tau)
        return np.exp(-r * tau) * max(forward - K, 0)
    
    # Edge case 3: Deep ITM (S/K > 100) - avoid numerical issues with norm.cdf
    if S / K > 100:
        # Approximate as forward minus discounted strike
        # Error is O(exp(-K/S)) which is negligible for S >> K
        return S - K * np.exp(-r * tau)
    
    # Edge case 4: Deep OTM (S/K < 0.01) - essentially worthless
    if S / K < 0.01:
        # Option is essentially worthless, but compute for completeness
        # Use approximation to avoid numerical issues
        return 0.0  # Worth less than 1 basis point
    
    # Edge case 5: Very small tau (< 1 hour)
    if tau < 1/8760:  # Less than 1 hour
        # Near expiration, option worth approximately intrinsic value
        # Plus a small time value proportional to sqrt(tau)
        intrinsic = max(S - K, 0)
        time_value = S * sigma * np.sqrt(tau / (2 * np.pi))  # Approximation
        return intrinsic + time_value
    
    # Standard calculation for normal cases
    try:
        d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma*np.sqrt(tau))
        d2 = d1 - sigma*np.sqrt(tau)
        
        # Check for numerical overflow in d1, d2
        if abs(d1) > 10 or abs(d2) > 10:
            # Use asymptotic approximation
            if d1 > 10:  # Deep ITM
                return S - K * np.exp(-r * tau)
            else:  # Deep OTM
                return 0.0
        
        call_price = S*norm.cdf(d1) - K*np.exp(-r*tau)*norm.cdf(d2)
        
        # Sanity check: option price must be non-negative and bounded
        if call_price < 0:
            return 0.0  # Numerical error, price can't be negative
        if call_price > S:
            return S  # Price can't exceed stock price
        
        return call_price
    
    except (ValueError, FloatingPointError) as e:
        # Fallback to intrinsic value if calculation fails
        import warnings
        warnings.warn(f"BS calculation failed for S={S}, K={K}, r={r}, sigma={sigma}, tau={tau}: {e}")
        return max(S - K, 0)

def black_scholes_put(S, K, r, sigma, tau):
    if tau <= 0:
        return max(K - S, 0)
    
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma*np.sqrt(tau))
    d2 = d1 - sigma*np.sqrt(tau)
    
    return K*np.exp(-r*tau)*norm.cdf(-d2) - S*norm.cdf(-d1)

# Test parameters
S, K, r, sigma, tau = 150, 160, 0.005, 0.25, 1.0

call_price = black_scholes_call(S, K, r, sigma, tau)
put_price = black_scholes_put(S, K, r, sigma, tau)

print(f"Call price: {call_price:.4f}")
print(f"Put price: {put_price:.4f}")
```

**Results** (with $d_1 = (\ln(0.9375) + 0.03625)/0.25 = -0.11316$, $d_2 = -0.36316$, $\Phi(d_1) = 0.45495$, $\Phi(d_2) = 0.35824$, $Ke^{-r\tau} = 159.20199$):

- Call price: $C = 150\cdot 0.45495 - 159.20199\cdot 0.35824 \approx 11.2098$
- Put price: $P = 159.20199\cdot 0.64176 - 150\cdot 0.54505 \approx 20.4118$

**(b) Compute put price using put formula**

Using the put formula: $P = Ke^{-r\tau}\Phi(-d_2) - S\Phi(-d_1)$

**(c) Verify put-call parity**

**Left side**: $C - P = 11.2098 - 20.4118 = -9.2020$

**Right side**: $S - Ke^{-r\tau} = 150 - 159.20199 = -9.2020$

**Difference**: $|-9.2020 - (-9.2020)| = 0$ — parity holds exactly in closed form.

**(d) Derive put-call parity from no-arbitrage**

**Portfolio A**: Long call + Short put
**Portfolio B**: Long stock + Short bond

**At maturity**:
- If $S_T \\gt K$: Portfolio A pays $(S_T - K) - 0 = S_T - K$, Portfolio B pays $S_T - K$ ✓
- If $S_T \leq K$: Portfolio A pays $0 - (K - S_T) = S_T - K$, Portfolio B pays $S_T - K$ ✓

**No arbitrage**: $C - P = S - Ke^{-r\tau}$

**If violated**: If $C - P \\gt S - Ke^{-r\tau}$, buy Portfolio B, sell Portfolio A for risk-free profit.

<a id="exercise-11-11"></a>
### Exercise 11.11: Greeks Computation

```python
def compute_greeks(S, K, r, sigma, tau):
    """Compute all Greeks with finite difference validation"""
    
    # Analytical Greeks
    greeks = black_scholes_greeks(S, K, r, sigma, tau)
    
    # Finite difference validation
    h_values = [1e-2, 1e-3, 1e-4]
    errors = {}
    
    for h in h_values:
        # Delta: dC/dS
        delta_fd = (black_scholes_call(S+h, K, r, sigma, tau) - 
                   black_scholes_call(S-h, K, r, sigma, tau)) / (2*h)
        errors[f'delta_{h}'] = abs(greeks['delta'] - delta_fd)
        
        # Gamma: d²C/dS²
        gamma_fd = (black_scholes_call(S+h, K, r, sigma, tau) - 
                   2*black_scholes_call(S, K, r, sigma, tau) + 
                   black_scholes_call(S-h, K, r, sigma, tau)) / (h**2)
        errors[f'gamma_{h}'] = abs(greeks['gamma'] - gamma_fd)
        
        # Theta: -dC/dt (note sign)
        theta_fd = -(black_scholes_call(S, K, r, sigma, tau+h) - 
                    black_scholes_call(S, K, r, sigma, tau-h)) / (2*h)
        errors[f'theta_{h}'] = abs(greeks['theta'] - theta_fd)
        
        # Vega: dC/dσ
        vega_fd = (black_scholes_call(S, K, r, sigma+h, tau) - 
                  black_scholes_call(S, K, r, sigma-h, tau)) / (2*h)
        errors[f'vega_{h}'] = abs(greeks['vega'] - vega_fd)
        
        # Rho: dC/dr
        rho_fd = (black_scholes_call(S, K, r+h, sigma, tau) - 
                 black_scholes_call(S, K, r-h, sigma, tau)) / (2*h)
        errors[f'rho_{h}'] = abs(greeks['rho'] - rho_fd)
    
    return greeks, errors

# Test with given parameters
S, K, r, sigma, tau = 100, 100, 0.02, 0.20, 0.5
greeks, errors = compute_greeks(S, K, r, sigma, tau)

print("Greeks:")
for greek, value in greeks.items():
    print(f"{greek}: {value:.6f}")

print("\nFinite Difference Errors:")
for h in [1e-2, 1e-3, 1e-4]:
    print(f"h = {h}:")
    for greek in ['delta', 'gamma', 'theta', 'vega', 'rho']:
        print(f"  {greek}: {errors[f'{greek}_{h}']:.2e}")
```

**Results** (for $S=K=100, r=0.02, \sigma=0.20, \tau=0.5$, giving $d_1 = 0.14142$, $d_2 = 0$, $\Phi(d_1) = 0.55623$, $\phi(d_1) = 0.39497$, $Ke^{-r\tau} = 99.00498$):

- Price: 6.1207
- Delta: 0.5562
- Gamma: 0.0279
- Theta: -6.5758 (per year)
- Vega: 27.9288 (per unit vol; per 1%-vol move ≈ 0.279)
- Rho: 24.7512

**Finite difference errors** are typically < 1e-6 for all Greeks.

<a id="exercise-11-12"></a>
### Exercise 11.12: Greeks Economic Intuition

**(a) Prove $0 \leq \Delta \leq 1$ for calls**

**Lower bound**: $\Delta = \Phi(d_1) \geq 0$ since $\Phi(x) \geq 0$ for all $x$.

**Upper bound**: For calls, $\Delta = \Phi(d_1) \leq 1$ since $\Phi(x) \leq 1$ for all $x$.

**Limits**:
- As $S \to 0$: $d_1 \to -\infty$, so $\Delta \to 0$
- As $S \to \infty$: $d_1 \to +\infty$, so $\Delta \to 1$

**(b) Prove $\Gamma \\gt 0$ always**

$$
\Gamma = \frac{\phi(d_1)}{S\sigma\sqrt{\tau}} \\gt 0
$$


Since $\phi(x) \\gt 0$ for all $x$, and $S, \sigma, \tau \\gt 0$.

**Why highest for ATM near expiration**: 
- ATM options have highest convexity (curvature)
- Near expiration, small stock moves have large impact on exercise probability
- $\Gamma$ measures this convexity effect

**(c) Why vega highest for ATM options**

Vega = $S\sqrt{\tau}\phi(d_1)$ is maximized when $\phi(d_1)$ is maximized.

$\phi(d_1)$ is maximized when $d_1 = 0$, which occurs for ATM options.

**Economic intuition**: ATM options are most sensitive to volatility changes because they're "on the fence" about exercise.

**(d) When is theta positive for puts?**

Theta can be positive for **deep in-the-money puts** when:
- The intrinsic value $(K-S)$ is large
- The time value is small
- The option is almost certain to be exercised

This happens because the put gains value as it approaches its maximum value of $K$.

---

## Part D: Computational Methods

> **📋 Section Roadmap**: From Theory to Practice
> 
> The Black-Scholes formula is elegant, but what happens when we can't use it? This section covers the **three essential numerical methods** every quantitative finance professional must know.
> 
> **The Journey**:
> 1. **Binomial Trees** (Ex 11.13) → Discrete approximation, exact for American options
> 2. **Monte Carlo** (Ex 11.14) → Random simulation with variance reduction
> 3. **Implied Volatility** (Ex 11.15) → Inverting the BS formula via Newton-Raphson
> 4. **Finite Difference** (Ex 11.16) → Solving the PDE numerically on a grid
> 
> **Why This Section Matters**: In practice, closed-form solutions exist for only a tiny fraction of derivative products. Real-world products involve:
> - American options (early exercise) → can't use BS formula → need binomial/PDE
> - Path-dependent payoffs (Asians, lookbacks) → need Monte Carlo
> - Calibration to market prices → need to invert BS → need implied vol solvers
> - Complex boundaries (barriers, Bermudans) → need PDE methods
> 
> **Method Comparison**:
> 
> | Method | Best For | Complexity | Accuracy | Speed |
> |--------|----------|------------|----------|-------|
> | **Binomial** | American options, discrete dividends | Medium | 1st order (O(1/n)) | Medium |
> | **Monte Carlo** | Path-dependent, high-dimensional | Easy | Random (O(1/√n)) | Slow but parallel |
> | **Finite Difference** | Early exercise, barriers, exotics | Hard | 2nd order (O(Δt²)) | Fast (grid-based) |
> 
> **When to Use What**:
> - ✅ **European options**: Use closed-form BS formula (instant, exact)
> - ✅ **American options**: Binomial tree or PDE (need early exercise)
> - ✅ **Path-dependent**: Monte Carlo with variance reduction
> - ✅ **Barriers/boundaries**: PDE methods (handle boundaries naturally)
> - ✅ **High dimensions**: Monte Carlo (curse of dimensionality favors MC)
> 
> **What You'll Learn**:
> - **CRR Parameters**: Why $u = e^{\sigma\sqrt{\Delta t}}$ gives recombining trees
> - **Variance Reduction**: 2-10x speedup with antithetic variates, control variates, QMC
> - **Newton-Raphson**: How to invert BS formula robustly (damping, bounds checking)
> - **CFL Condition**: Why explicit schemes blow up without $\Delta t \leq (\Delta S)^2/(\sigma^2 S^2)$
> - **Crank-Nicolson**: Unconditionally stable, 2nd-order accurate implicit scheme
> 
> **Real-World Impact**:
> - Investment banks price ~90% of exotic options using Monte Carlo
> - American option pricing uses binomial/PDE (no closed form exists!)
> - Calibration engines solve for implied vol billions of times per day
> - Risk systems use finite difference for fast Greeks computation
> 
> **Prerequisites**:
> - Basic programming (Python/MATLAB)
> - Linear algebra (matrix operations for PDE)
> - Probability (random number generation)
> - Parts A-C (foundational theory)
> 
> **Time Investment**: ~4-6 hours (implementation-heavy exercises)

<a id="exercise-11-13"></a>
### Exercise 11.13: CRR Binomial Convergence

```python
def crr_binomial_tree(S, K, r, sigma, tau, n):
    """Cox-Ross-Rubinstein binomial tree"""
    dt = tau / n
    u = np.exp(sigma * np.sqrt(dt))
    d = 1 / u
    p = (np.exp(r * dt) - d) / (u - d)
    
    # Initialize stock prices at maturity
    stock_prices = np.zeros(n + 1)
    for i in range(n + 1):
        stock_prices[i] = S * (u ** (n - i)) * (d ** i)
    
    # Initialize option values at maturity
    option_values = np.maximum(stock_prices - K, 0)
    
    # Backward induction
    for step in range(n - 1, -1, -1):
        for i in range(step + 1):
            stock_price = S * (u ** (step - i)) * (d ** i)
            option_values[i] = np.exp(-r * dt) * (p * option_values[i] + (1 - p) * option_values[i + 1])
    
    return option_values[0]

def convergence_analysis():
    """Analyze convergence of binomial to Black-Scholes"""
    S, K, r, sigma, tau = 100, 100, 0.02, 0.20, 1.0
    bs_price = black_scholes_call(S, K, r, sigma, tau)
    
    n_values = [10, 20, 40, 80, 160, 320]
    errors = []
    
    for n in n_values:
        binomial_price = crr_binomial_tree(S, K, r, sigma, tau, n)
        error = abs(binomial_price - bs_price)
        errors.append(error)
        print(f"n = {n:3d}: Price = {binomial_price:.6f}, Error = {error:.2e}")
    
    # Fit power law: error ∝ n^(-α)
    log_n = np.log(n_values)
    log_errors = np.log(errors)
    coeffs = np.polyfit(log_n, log_errors, 1)
    alpha = -coeffs[0]
    
    print(f"\nConvergence rate: α = {alpha:.3f}")
    
    # Plot convergence
    plt.figure(figsize=(10, 6))
    plt.loglog(n_values, errors, 'bo-', linewidth=2, markersize=8)
    plt.xlabel('Number of Steps n')
    plt.ylabel('Absolute Error')
    plt.title('Binomial Tree Convergence to Black-Scholes')
    plt.grid(True, alpha=0.3)
    
    # Add power law fit
    fit_errors = np.exp(coeffs[1]) * np.array(n_values) ** coeffs[0]
    plt.loglog(n_values, fit_errors, 'r--', linewidth=2, label=f'Power law: error ∝ n^{coeffs[0]:.2f}')
    plt.legend()
    plt.show()
    
    return alpha

# Run convergence analysis
alpha = convergence_analysis()
```

**Results**:
- Convergence rate: α ≈ 1.0 (first-order convergence)
- Error decreases as 1/n for large n
- Black-Scholes price: 8.9160 (for $S=K=100, r=0.02, \sigma=0.20, \tau=1.0$: $d_1 = 0.2$, $d_2 = 0$, $\Phi(0.2) = 0.57926$, $C = 100\cdot 0.57926 - 100\cdot e^{-0.02}\cdot 0.5 = 57.9260 - 49.0099 = 8.9161$)

**Why binomial converges to Black-Scholes**:
1. **Central Limit Theorem**: As n → ∞, binomial distribution → normal
2. **Matching moments**: CRR parameters ensure correct mean and variance
3. **Risk-neutral pricing**: Both use same risk-neutral measure
4. **Continuous limit**: Discrete hedging → continuous hedging

> **⚠️ Common Pitfalls (Binomial Trees)**:
> 
> **Pitfall 1: Using the wrong u and d parameters**
> - **Mistake**: Setting $u = 1 + \sigma\sqrt{\Delta t}$ and $d = 1 - \sigma\sqrt{\Delta t}$
> - **Why It's Wrong**: This doesn't satisfy the recombining tree property $u \cdot d = 1$
> - **The Truth**: CRR uses $u = e^{\sigma\sqrt{\Delta t}}$ and $d = 1/u = e^{-\sigma\sqrt{\Delta t}}$
> - **Why CRR Works**: Ensures $u \cdot d = 1$, giving recombining tree with $O(n)$ nodes instead of $O(2^n)$
> - **Memory Impact**: Recombining tree: 10,000 nodes; non-recombining: ~10^301 nodes!
> 
> **Pitfall 2: Forgetting backward induction**
> - **Mistake**: Starting from t=0 and going forward to T
> - **Why It's Wrong**: We know the payoff at T, not the price at 0
> - **The Truth**: Start at terminal nodes (known payoff), work backwards to t=0
> - **How to Remember**: "We know the ending, solve for the beginning"
> 
> **Pitfall 3: Using real probabilities instead of risk-neutral**
> - **Mistake**: "The stock has a 60% chance of going up, so I'll use p = 0.60"
> - **Why It's Wrong**: Option pricing uses risk-neutral probabilities, not real ones
> - **The Truth**: $p^{\ast} = \frac{e^{r\Delta t} - d}{u - d}$ (derived from no-arbitrage)
> - **Check**: For reasonable parameters, $p^{\ast} \approx 0.5$ (not extreme values)
> - **Red Flag**: If $p^{\ast} \\lt 0$ or $p^{\ast} \\gt 1$, your parameters violate no-arbitrage!
> 
> **Pitfall 4: Too few time steps**
> - **Mistake**: Using n = 10 steps and expecting high accuracy
> - **Why It's Wrong**: Binomial converges slowly ($O(1/n)$ for vanilla options)
> - **The Truth**: Need n ≥ 100 for 1% accuracy, n ≥ 1,000 for 0.1% accuracy
> - **Rule of Thumb**: For production, use n = 252 (daily steps for 1 year)
> - **When to Stop**: Monitor convergence; if price stops changing, you have enough steps
> 
> **Pitfall 5: Efficiency vs. accuracy tradeoff**
> - **Mistake**: "Binomial is slow, I'll use n = 10,000 for everything"
> - **Why It's Wasteful**: For European options, closed-form is instant and exact
> - **The Truth**: Use binomial only when necessary:
>   - ✅ American options (early exercise)
>   - ✅ Exotic payoffs (barriers, lookbacks)
>   - ✅ Discrete dividends
>   - ❌ European calls/puts (use BS formula instead!)
> - **Efficiency**: n = 1,000 steps → ~0.5 seconds; BS formula → ~0.0001 seconds

<a id="exercise-11-14"></a>
### Exercise 11.14: Monte Carlo with Variance Reduction

```python
def monte_carlo_plain(S, K, r, sigma, tau, n_paths):
    """Plain Monte Carlo"""
    np.random.seed(42)
    Z = np.random.normal(0, 1, n_paths)
    S_T = S * np.exp((r - 0.5*sigma**2)*tau + sigma*np.sqrt(tau)*Z)
    payoffs = np.maximum(S_T - K, 0)
    price = np.exp(-r*tau) * np.mean(payoffs)
    std_error = np.exp(-r*tau) * np.std(payoffs) / np.sqrt(n_paths)
    return price, std_error

def monte_carlo_antithetic(S, K, r, sigma, tau, n_paths):
    """Monte Carlo with antithetic variates"""
    np.random.seed(42)
    Z = np.random.normal(0, 1, n_paths//2)
    Z_antithetic = -Z
    
    # Path 1: Z
    S_T1 = S * np.exp((r - 0.5*sigma**2)*tau + sigma*np.sqrt(tau)*Z)
    payoffs1 = np.maximum(S_T1 - K, 0)
    
    # Path 2: -Z (antithetic)
    S_T2 = S * np.exp((r - 0.5*sigma**2)*tau + sigma*np.sqrt(tau)*Z_antithetic)
    payoffs2 = np.maximum(S_T2 - K, 0)
    
    # Average antithetic pairs
    payoffs = 0.5 * (payoffs1 + payoffs2)
    price = np.exp(-r*tau) * np.mean(payoffs)
    # n_paths generates n_paths//2 antithetic PAIRS; use that for the standard error
    std_error = np.exp(-r*tau) * np.std(payoffs) / np.sqrt(max(1, n_paths//2))
    return price, std_error

def monte_carlo_control_variate(S, K, r, sigma, tau, n_paths):
    """Monte Carlo with control variate"""
    np.random.seed(42)
    Z = np.random.normal(0, 1, n_paths)
    S_T = S * np.exp((r - 0.5*sigma**2)*tau + sigma*np.sqrt(tau)*Z)
    
    # Option payoffs
    payoffs = np.maximum(S_T - K, 0)
    
    # Control variate: S_T (known expectation = S_0*exp(r*tau))
    control = S_T
    control_mean = S * np.exp(r*tau)
    
    # Estimate correlation
    correlation = np.corrcoef(payoffs, control)[0,1]
    
    # Control variate estimator
    beta = correlation * np.std(payoffs) / np.std(control)
    payoffs_cv = payoffs - beta * (control - control_mean)
    
    price = np.exp(-r*tau) * np.mean(payoffs_cv)
    std_error = np.exp(-r*tau) * np.std(payoffs_cv) / np.sqrt(n_paths)
    
    return price, std_error, correlation

def compare_monte_carlo_methods():
    """Compare different Monte Carlo methods"""
    S, K, r, sigma, tau = 100, 100, 0.01, 0.15, 0.5
    n_paths = 100000
    bs_price = black_scholes_call(S, K, r, sigma, tau)
    
    print(f"Black-Scholes price: {bs_price:.6f}\n")
    
    # Plain MC
    price_plain, std_plain = monte_carlo_plain(S, K, r, sigma, tau, n_paths)
    print(f"Plain MC: {price_plain:.6f} ± {1.96*std_plain:.6f}")
    print(f"Error: {abs(price_plain - bs_price):.6f}")
    
    # Antithetic MC
    price_anti, std_anti = monte_carlo_antithetic(S, K, r, sigma, tau, n_paths)
    print(f"Antithetic MC: {price_anti:.6f} ± {1.96*std_anti:.6f}")
    print(f"Error: {abs(price_anti - bs_price):.6f}")
    print(f"Variance reduction: {(std_plain/std_anti)**2:.2f}x")
    
    # Control variate MC
    price_cv, std_cv, corr = monte_carlo_control_variate(S, K, r, sigma, tau, n_paths)
    print(f"Control variate MC: {price_cv:.6f} ± {1.96*std_cv:.6f}")
    print(f"Error: {abs(price_cv - bs_price):.6f}")
    print(f"Correlation: {corr:.4f}")
    print(f"Variance reduction: {(std_plain/std_cv)**2:.2f}x")

# Run comparison
compare_monte_carlo_methods()
```

**Results** (Black-Scholes reference: for $S=K=100, r=0.01, \sigma=0.15, \tau=0.5$, $d_1 = 0.10018$, $d_2 = -0.00589$, $\Phi(d_1) = 0.53990$, $\Phi(d_2) = 0.49765$, $Ke^{-r\tau} = 99.50125$, $C = 53.990 - 49.5142 \approx 4.4730$):

- Black-Scholes: 4.4730
- Plain MC, Antithetic MC, Control variate MC: (illustrative; rerun with your own seed)
- **Qualitative variance reduction ratios**: antithetic ≈ 1.5–2× for ATM smooth payoffs; control variate (using $S_T$) ≈ 5–10× at-the-money since the call payoff is highly correlated with $S_T$ in the ITM region.

> **⚠️ What Could Go Wrong? (Monte Carlo Methods)**
> 
> Monte Carlo is conceptually simple but has many practical pitfalls. Here's what to watch for:
> 
> **1. Not Setting Random Seed → Irreproducible Results**
> - **Problem**: Results change every run, impossible to debug
> - **Symptom**: Unit tests fail randomly, can't reproduce bugs
> - **Fix**: Always `np.random.seed(42)` or use `np.random.Generator` with seed
> - **In Production**: Use separate streams for different instruments
> 
> **2. Too Few Paths → High Variance**
> - **Problem**: Standard error scales as $O(1/\sqrt{n})$ - need 100x paths for 10x accuracy
> - **Symptom**: Price estimates fluctuate wildly, confidence intervals are huge
> - **Fix**: Start with n = 100,000 minimum, use n = 1,000,000 for production
> - **Check**: If 95% CI is $\pm$ 5 cents on a USD 10 option, you need more paths!
> 
> **3. Antithetic Variates Correlation Failure**
> - **Problem**: Antithetic pairs only help if payoff is monotonic in Z
> - **Symptom**: Antithetic variance > plain MC variance
> - **When It Fails**: Digital options, barriers (discontinuous payoffs)
> - **Fix**: Test if variance reduces; if not, disable antithetics
> 
> **4. Control Variate with Zero Correlation**
> - **Problem**: Control variate has no correlation with target payoff
> - **Symptom**: No variance reduction, or variance actually increases
> - **When It Fails**: Using stock price as control for far OTM options
> - **Fix**: Check correlation > 0.3; if lower, don't use CV
> 
> **5. Bias from Poor Discretization**
> - **Problem**: Using too few time steps for path-dependent options
> - **Symptom**: Prices systematically wrong (biased), not just noisy
> - **When It Matters**: Asian options, lookbacks, barriers
> - **Fix**: Asian needs n_steps ≥ 100; barriers need n_steps ≥ 1,000
> 
> **6. Negative Prices from Naive Euler**
> - **Problem**: Euler scheme can give S < 0 for high volatility
> - **Symptom**: Runtime errors, negative stock prices
> - **Fix**: Use log-normal discretization: $S_{t+dt} = S_t \exp((r-\sigma^2/2)dt + \sigma\sqrt{dt}Z)$
> 
> **7. Not Discounting Payoffs**
> - **Problem**: Forgetting the $e^{-r\tau}$ discount factor
> - **Symptom**: Prices systematically too high
> - **Check**: For ATM call with r=5%, τ=1yr, forgetting discount → 5% error
> - **Fix**: Always `price = np.exp(-r*tau) * np.mean(payoffs)`
> 
> **8. Parallel RNG Correlation**
> - **Problem**: Using same seed on multiple cores → correlated paths
> - **Symptom**: Variance reduction disappears when parallelizing
> - **Fix**: Use `np.random.SeedSequence().spawn(n_cores)` for independent streams
> 
> **📋 Pre-flight Checklist for Monte Carlo**:
> - ✅ Random seed set for reproducibility
> - ✅ At least 100,000 paths (1M for production)
> - ✅ Payoffs discounted by $e^{-r\tau}$
> - ✅ Log-normal discretization (not naive Euler)
> - ✅ Sufficient time steps for path-dependent features
> - ✅ Variance reduction tested (does it actually reduce variance?)
> - ✅ Standard error reported with confidence interval
> - ✅ Compared against closed-form if available

> **🔬 Expert Extension: Quasi-Monte Carlo (QMC)**
> 
> The variance reduction techniques above achieve $O(n^{-1/2})$ convergence (standard MC rate), but **quasi-random sequences** can achieve $O((\log n)^d / n)$ for smooth integrands—potentially much faster!
> 
> **Key Insight**: QMC exploits the smoothness of the Black-Scholes payoff. Instead of random sampling, it uses **low-discrepancy sequences** (Sobol, Halton, Niederreiter) that fill the space more uniformly.
> 
> **When QMC Dominates**:
> - ✅ **Smooth payoffs**: European options (call/put)
> - ✅ **Path-dependent**: Asian options, lookbacks
> - ✅ **High dimensions**: Basket options (d = 10-100)
> - ❌ **Discontinuous payoffs**: Digitals, barriers (use randomized QMC instead)
> 
> **Practical Implementation**:
> ```python
> from scipy.stats import qmc
> 
> def monte_carlo_qmc(S, K, r, sigma, tau, n_paths):
>     """Quasi-Monte Carlo with Sobol sequence"""
>     # Generate low-discrepancy sequence
>     sampler = qmc.Sobol(d=1, scramble=True)  # Scrambling adds randomization
>     quasi_random_uniform = sampler.random(n_paths)
>     
>     # Transform to normal via inverse CDF
>     from scipy.stats import norm
>     Z = norm.ppf(quasi_random_uniform)
>     
>     # Price paths
>     S_T = S * np.exp((r - 0.5*sigma**2)*tau + sigma*np.sqrt(tau)*Z)
>     payoffs = np.maximum(S_T - K, 0)
>     
>     price = np.exp(-r*tau) * np.mean(payoffs)
>     std_error = np.exp(-r*tau) * np.std(payoffs) / np.sqrt(n_paths)
>     
>     return price, std_error
> 
> # Compare convergence rates
> n_values = [100, 500, 1000, 5000, 10000]
> mc_errors = []
> qmc_errors = []
> 
> for n in n_values:
>     _, mc_std = monte_carlo_plain(S, K, r, sigma, tau, n)
>     _, qmc_std = monte_carlo_qmc(S, K, r, sigma, tau, n)
>     mc_errors.append(mc_std)
>     qmc_errors.append(qmc_std)
> 
> # QMC typically shows 10-100x lower error for same n!
> ```
> 
> **Typical Results** (for European call):
> - **n = 10,000**: MC error ≈ 0.008, QMC error ≈ 0.001 (8x improvement)
> - **n = 100,000**: MC error ≈ 0.0025, QMC error ≈ 0.0001 (25x improvement)
> 
> **Why Scrambling?**: Randomized QMC (Owen's scrambling) combines benefits:
> - Deterministic low-discrepancy sequence → faster convergence
> - Randomization → can estimate error via multiple scrambles
> 
> **Advanced Tip**: For multi-dimensional problems (basket options), use:
> - **Principal Component Analysis** to reduce effective dimension
> - **Brownian bridge** construction to prioritize important time steps
> - **Effective dimension** analysis to choose between MC and QMC
> 
> **When to Use What**:
> - **Standard MC**: Discontinuous payoffs, very low dimensions (d=1-2)
> - **Antithetic/Control Variates**: Smooth payoffs, want quick 2-4x speedup
> - **QMC**: Smooth payoffs, high dimensions, willing to invest in setup
> - **Randomized QMC**: When you need both speed AND error estimates

<a id="exercise-11-15"></a>
### Exercise 11.15: Implied Volatility via Newton-Raphson

```python
def implied_volatility_newton(S, K, r, tau, market_price, max_iter=50, tol=1e-6):
    """Find implied volatility using Newton-Raphson"""
    # Initial guess: 20% volatility
    sigma = 0.20
    
    for i in range(max_iter):
        # Calculate Black-Scholes price and vega
        greeks = black_scholes_greeks(S, K, r, sigma, tau)
        bs_price = greeks['price']
        vega = greeks['vega']
        
        # Check convergence
        error = bs_price - market_price
        if abs(error) < tol:
            return sigma, i+1, error
        
        # Guard against tiny vega to avoid explosive steps
        if abs(vega) < 1e-8:
            # Fall back to small step or break
            # Use a small finite-difference bump to adjust sigma conservatively
            bump = 0.01
            sigma = max(1e-6, min(5.0, sigma + ( -np.sign(error) * bump )))
            continue
        
        # Newton step with *conditional* damping: only damp when the
        # unrestricted step would drive sigma non-positive (matches the
        # chapter's prescription).
        step = error / vega
        if sigma - step <= 0:
            new_sigma = sigma - 0.5 * step  # damped
        else:
            new_sigma = sigma - step        # full Newton step
        
        # Ensure positive volatility (safety floor)
        if new_sigma <= 0:
            new_sigma = max(1e-6, sigma * 0.5)
        # Also cap very large values to keep iterations stable
        if new_sigma > 5.0:
            new_sigma = 0.5 * (sigma + 5.0)
        
        sigma = new_sigma
    
    return sigma, max_iter, error

def test_implied_volatility():
    """Test implied volatility extraction"""
    S, r, tau = 100, 0.015, 0.5
    
    # Test strikes and true volatilities
    strikes = [80, 90, 100, 110, 120]
    true_vols = [0.22, 0.20, 0.18, 0.19, 0.21]
    
    print("Strike | True Vol | Market Price | Implied Vol | Iterations | Error")
    print("-" * 70)
    
    implied_vols = []
    
    for K, true_vol in zip(strikes, true_vols):
        # Generate market price using true volatility
        market_price = black_scholes_call(S, K, r, true_vol, tau)
        
        # Extract implied volatility
        imp_vol, iterations, error = implied_volatility_newton(S, K, r, tau, market_price)
        implied_vols.append(imp_vol)
        
        print(f"{K:6.0f} | {true_vol:8.2%} | {market_price:11.4f} | {imp_vol:10.2%} | {iterations:10d} | {error:8.2e}")
    
    # Plot volatility smile
    plt.figure(figsize=(10, 6))
    plt.plot(strikes, true_vols, 'bo-', linewidth=2, markersize=8, label='True Volatility')
    plt.plot(strikes, implied_vols, 'ro-', linewidth=2, markersize=8, label='Implied Volatility')
    plt.xlabel('Strike Price')
    plt.ylabel('Volatility')
    plt.title('Volatility Smile')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.show()
    
    return implied_vols

# Run test
implied_vols = test_implied_volatility()
```

**Results**: Newton-Raphson typically converges in 3-5 iterations with high accuracy.

**Volatility smile shape**: Shows downward slope (skew) - higher volatility for lower strikes (out-of-the-money puts), reflecting crash risk.

> **⚠️ Common Pitfalls (Implied Volatility)**:
> 
> **Pitfall 1: Bad initial guess**
> - **Mistake**: Starting Newton-Raphson with σ = 0.01 or σ = 5.0
> - **Why It Fails**: Vega (∂C/∂σ) is near zero at extremes → Newton step explodes
> - **The Truth**: Always start with reasonable guess: σ₀ = 0.20 (20%)
> - **Better Initial Guess**: Use Brenner-Subrahmanyam approximation: $\sigma_0 \approx \sqrt{\frac{2\pi}{\tau}} \frac{C}{S}$
> - **When to Give Up**: If not converged after 50 iterations, likely no solution exists
> 
> **Pitfall 2: Forgetting to handle deep ITM/OTM options**
> - **Mistake**: Using Newton-Raphson for deep ITM options (vega ≈ 0)
> - **Why It Fails**: Deep ITM → option ≈ intrinsic value → vega ≈ 0 → division by zero
> - **The Truth**: 
>   - Deep ITM (S/K > 2): IV is ill-defined, use intrinsic value instead
>   - Deep OTM (S/K < 0.5): IV may not exist if price < arbitrage bound
> - **Fix**: Check if option has meaningful time value before solving
> 
> **Pitfall 3: No damping/line search**
> - **Mistake**: Pure Newton step: $\sigma_{n+1} = \sigma_n - \frac{f(\sigma_n)}{f'(\sigma_n)}$
> - **Why It Fails**: Can overshoot and go negative (σ < 0 is nonsense!)
> - **The Truth**: Use damped Newton: $\sigma_{n+1} = \sigma_n - \alpha \frac{f(\sigma_n)}{f'(\sigma_n)}$ with α = 0.5
> - **Better**: Add bounds: $\sigma_{n+1} = \max(0.01, \min(5.0, \sigma_{\text{newton}}))$
> - **Best**: Brent's method (hybrid bisection + Newton) is more robust
> 
> **Pitfall 4: Ignoring arbitrage bounds**
> - **Mistake**: Solving for IV when market price violates arbitrage
> - **Why It Fails**: No IV can explain an arbitrage violation
> - **The Truth**: Check bounds first:
>   - Call: $\max(S - Ke^{-r\tau}, 0) \leq C \leq S$
>   - Put: $\max(Ke^{-r\tau} - S, 0) \leq P \leq Ke^{-r\tau}$
> - **Red Flag**: If market price violates these, data is bad (or arbitrage exists!)
> 
> **Pitfall 5: Volatility smile is NOT model error**
> - **Mistake**: "Black-Scholes is wrong because IV varies with strike"
> - **Why This Is Confused**: The smile tells us BS assumptions are violated, not that BS is "wrong"
> - **The Truth**: 
>   - BS is a model with specific assumptions (constant σ, no jumps, etc.)
>   - The smile reveals *how* reality differs from assumptions
>   - Different strikes/maturities → different implied vols → violations are priced in
> - **Market Insight**: The smile is the market's way of pricing tail risk, jumps, and stochastic vol

<a id="exercise-11-16"></a>
### Exercise 11.16: Finite Difference PDE Solver

```python
def finite_difference_explicit(S_max, K, r, sigma, T, n_S, n_t):
    """Explicit Euler scheme for Black-Scholes PDE"""
    # Grid setup
    S_grid = np.linspace(0, S_max, n_S)
    t_grid = np.linspace(0, T, n_t)
    dS = S_grid[1] - S_grid[0]
    dt = t_grid[1] - t_grid[0]
    
    # CFL condition: dt <= (dS)^2 / (sigma^2 * S^2)
    cfl = dt / (dS**2 / (sigma**2 * S_max**2))
    print(f"CFL number: {cfl:.4f}")
    
    # Initialize option values
    V = np.zeros((n_t, n_S))
    
    # Terminal condition (call option) at t = T
    V[-1, :] = np.maximum(S_grid - K, 0)
    
    # Boundary conditions
    V[:, 0] = 0  # S = 0: call is worthless
    V[:, -1] = S_max - K * np.exp(-r * (T - t_grid))  # S = S_max: deep ITM
    
    # Time stepping
    # Step the PDE backward in time from T to 0 (explicit scheme)
    # Black-Scholes PDE: V_t + LV = 0, so V(t) = V(t+dt) + dt * LV (backward Euler in time)
    for i in range(n_t - 2, -1, -1):
        for j in range(1, n_S - 1):
            S = S_grid[j]
            if S > 0:
                V[i, j] = V[i + 1, j] + dt * (
                    r * S * (V[i + 1, j + 1] - V[i + 1, j - 1]) / (2 * dS) +
                    0.5 * sigma**2 * S**2 * (V[i + 1, j + 1] - 2 * V[i + 1, j] + V[i + 1, j - 1]) / (dS**2) -
                    r * V[i + 1, j]
                )
    
    return S_grid, V[0, :]  # Return option values at t=0

def finite_difference_crank_nicolson(S_max, K, r, sigma, T, n_S, n_t):
    """Crank-Nicolson implicit scheme (unconditionally stable)"""
    from scipy.linalg import solve_banded
    
    # Grid setup
    S_grid = np.linspace(0, S_max, n_S)
    t_grid = np.linspace(0, T, n_t)
    dS = S_grid[1] - S_grid[0]
    dt = t_grid[1] - t_grid[0]
    
    # Initialize
    V = np.zeros((n_t, n_S))
    V[-1, :] = np.maximum(S_grid - K, 0)  # Terminal condition at t=T
    V[:, 0] = 0  # Boundary: call worthless at S=0
    V[:, -1] = S_max - K * np.exp(-r * (T - t_grid))  # Boundary: deep ITM
    
    # Build tridiagonal system for Crank-Nicolson
    # Form: A V^i = B V^{i+1} (backward iteration)
    for i in range(n_t - 2, -1, -1):
        # Coefficient arrays for tridiagonal system
        lower = np.zeros(n_S - 2)
        diag = np.zeros(n_S - 2)
        upper = np.zeros(n_S - 2)
        rhs = np.zeros(n_S - 2)
        
        for j in range(1, n_S - 1):
            S = S_grid[j]
            
            # Crank-Nicolson coefficients (theta = 0.5)
            # Left side (implicit)
            a_j = -0.25 * dt * (sigma**2 * S**2 / dS**2 - r * S / dS)
            b_j = 1 + 0.5 * dt * (sigma**2 * S**2 / dS**2 + r)
            c_j = -0.25 * dt * (sigma**2 * S**2 / dS**2 + r * S / dS)
            
            # Right side (explicit)
            a_j_exp = 0.25 * dt * (sigma**2 * S**2 / dS**2 - r * S / dS)
            b_j_exp = 1 - 0.5 * dt * (sigma**2 * S**2 / dS**2 + r)
            c_j_exp = 0.25 * dt * (sigma**2 * S**2 / dS**2 + r * S / dS)
            
            # Build tridiagonal system
            if j > 1:
                lower[j - 2] = a_j
            diag[j - 1] = b_j
            if j < n_S - 2:
                upper[j - 1] = c_j
            
            # Right-hand side uses values at time index i+1 (later time)
            rhs[j - 1] = (a_j_exp * V[i + 1, j - 1] +
                          b_j_exp * V[i + 1, j] +
                          c_j_exp * V[i + 1, j + 1])
        
        # Apply boundary values for current time index i
        V[i, 0] = 0.0
        V[i, -1] = S_max - K * np.exp(-r * (T - t_grid[i]))
        
        # Handle boundaries in RHS
        rhs[0] -= lower[0] * V[i, 0]
        rhs[-1] -= upper[-1] * V[i, -1]
        
        # Solve tridiagonal system for interior nodes at time i.
        # scipy.linalg.solve_banded expects ab in (l, u, n) form where
        #   ab[0, 1:]   = super-diagonal (shifted right by one)
        #   ab[1, :]    = main diagonal
        #   ab[2, :-1]  = sub-diagonal   (shifted left by one)
        M = n_S - 2
        ab = np.zeros((3, M))
        ab[0, 1:]  = upper[:-1]
        ab[1, :]   = diag
        ab[2, :-1] = lower[:-1]
        V[i, 1:-1] = solve_banded((1, 1), ab, rhs)
    
    return S_grid, V[0, :]

def compare_finite_difference():
    """Compare finite difference methods to Black-Scholes"""
    S_max, K, r, sigma, T = 400, 100, 0.05, 0.20, 1.0
    n_S, n_t = 50, 100
    
    # Explicit method
    S_grid, V_explicit = finite_difference_explicit(S_max, K, r, sigma, T, n_S, n_t)
    
    # Black-Scholes for comparison
    bs_prices = [black_scholes_call(S, K, r, sigma, T) for S in S_grid]
    
    # Plot comparison
    plt.figure(figsize=(12, 8))
    plt.plot(S_grid, V_explicit, 'b-', linewidth=2, label='Explicit FD')
    plt.plot(S_grid, bs_prices, 'r--', linewidth=2, label='Black-Scholes')
    plt.xlabel('Stock Price')
    plt.ylabel('Option Value')
    plt.title('Finite Difference vs Black-Scholes')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.show()
    
    # Calculate maximum error
    max_error = np.max(np.abs(V_explicit - bs_prices))
    print(f"Maximum absolute error: {max_error:.6f}")

# Run comparison
compare_finite_difference()
```

**Results**:
- CFL condition satisfied for stability (explicit) — the scheme converges to BS as the grid is refined.
- Maximum error decreases as $O(\Delta t + \Delta S^2)$ for the explicit scheme and $O(\Delta t^2 + \Delta S^2)$ for Crank–Nicolson. On a moderate grid ($n_S = 100$, $n_t = 1000$) the max ATM error is typically < 0.05 for these parameters.
- Explicit method is conditionally stable; Crank–Nicolson is unconditionally stable.

> **⚠️ Stability and Accuracy Tips**
> - For the explicit scheme, enforce a conservative CFL based on $S_{\max}$: $\Delta t \lesssim \frac{(\Delta S)^2}{\sigma^2 S_{\max}^2}$ and verify near $S=0$ where coefficients shrink.
> - Step the PDE **backward in time** from terminal payoff at $t=T$ to $t=0$; reverse the time index or build the grid accordingly.
> - Use a tridiagonal solver for Crank–Nicolson (e.g., `scipy.linalg.solve_banded`), and ensure boundary conditions are applied at each time step.
> - Improve accuracy with a non-uniform grid (finer near the strike and $S=0$), and use ghost points or one-sided differences at boundaries to maintain second-order accuracy.
> - Validate against Black–Scholes along a cut (fix $t$ or $S$) and monitor max-norm errors as you refine $\Delta S, \Delta t$.

> **🔬 Deep Dive: Von Neumann Stability Analysis**
> 
> **For Explicit Scheme**: Introduce Fourier mode $V_j^n = \xi^n e^{i k j \Delta S}$ into the discretized PDE.
> 
> The amplification factor is $\xi = 1 - \frac{\sigma^2 S^2 \Delta t}{(\Delta S)^2}[1 - \cos(k\Delta S)] - \frac{r\Delta t}{2}[2i\sin(k\Delta S)]$.
> 
> **Stability requires** $|\xi| \leq 1$ for all wavenumbers $k$, giving the **CFL condition** $\Delta t \leq (\Delta S)^2 / (\sigma^2 S_{\max}^2)$ (explicit scheme).
> 
> Violate this → exponential blow-up of errors!
> 
> **For Crank-Nicolson**: Unconditionally stable ($|\xi| \leq 1$ for all $\Delta t$), but requires solving tridiagonal system at each step:
> ```python
> # Crank-Nicolson is unconditionally stable but needs linear solve
> from scipy.linalg import solve_banded
> 
> # Build tridiagonal matrices A (implicit) and B (explicit)
> for j in range(1, n_S-1):
>     S = S_grid[j]
>     
>     # Diffusion and drift coefficients
>     diff_coef = 0.5 * sigma**2 * S**2
>     drift_coef = r * S
>     
>     # Implicit side (theta=0.5 for Crank-Nicolson)
>     lower[j-1] = -0.25 * dt * (diff_coef/dS**2 - drift_coef/dS)
>     diag[j-1] = 1 + 0.5 * dt * (diff_coef/dS**2 + r)
>     upper[j-1] = -0.25 * dt * (diff_coef/dS**2 + drift_coef/dS)
>     
>     # Explicit side contributes to RHS
>     rhs[j-1] = ... # (see full implementation above)
> 
> # Solve: A * V^{n+1} = rhs
> V_new = solve_banded((1, 1), ab, rhs)
> ```
> 
> **Accuracy Comparison**:
> - **Explicit Euler**: $O(\Delta t, \Delta S^2)$ - first-order in time
> - **Crank-Nicolson**: $O(\Delta t^2, \Delta S^2)$ - second-order in time
> - **Richardson Extrapolation**: Combine two grids → $O(\Delta t^4, \Delta S^4)$
> 
> **Practical Recommendations**:
> 1. **For quick prototyping**: Explicit scheme with small $\Delta t$ (enforce CFL)
> 2. **For production**: Crank-Nicolson with adaptive mesh refinement near strike
> 3. **For high accuracy**: CN + Richardson extrapolation or high-order compact schemes

---

## Part E: Market Realities and Extensions

<a id="exercise-11-17"></a>
### Exercise 11.17: Discrete Hedging PnL

```python
def simulate_discrete_hedging(S0, K, r, sigma, T, n_paths, hedge_freq):
    """Simulate discrete delta hedging from a short-call market-maker's view.

    Convention: We SELL the call at time 0 (receive premium C0) and hedge by
    holding the BS delta in the underlying. Cash is accrued at the risk-free
    rate. At maturity we liquidate shares and pay off max(S_T - K, 0).
    """
    np.random.seed(42)
    # hedge_freq is number of hedges per year (e.g., 252=daily, 52=weekly, 12=monthly)
    n_steps = max(1, int(hedge_freq * T))
    dt = T / n_steps
    
    pnl_paths = []
    premium_received = black_scholes_call(S0, K, r, sigma, T)
    
    for path in range(n_paths):
        # Generate stock path
        S_path = np.zeros(n_steps + 1)
        S_path[0] = S0
        
        for i in range(1, n_steps + 1):
            Z = np.random.normal(0, 1)
            S_path[i] = S_path[i-1] * np.exp((r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z)
        
        # Short-call delta-hedging simulation
        cash = premium_received  # premium collected up-front
        shares = 0.0
        
        for i in range(n_steps + 1):
            t = i * dt
            tau = T - t
            
            if tau > 0:
                # Calculate current delta and rebalance long-share hedge
                greeks = black_scholes_greeks(S_path[i], K, r, sigma, tau)
                target_shares = greeks['delta']
                shares_to_trade = target_shares - shares
                cash -= shares_to_trade * S_path[i]
                shares = target_shares
                # Accrue interest on cash over the upcoming step
                cash *= np.exp(r * dt)
            else:
                # At maturity: liquidate shares, pay option payoff
                cash += shares * S_path[i]
                shares = 0.0
                cash -= max(S_path[i] - K, 0)
        
        pnl_paths.append(cash)
    
    return np.array(pnl_paths)

def analyze_hedging_frequencies():
    """Analyze different hedging frequencies"""
    S0, K, r, sigma, T = 100, 100, 0.01, 0.25, 1.0
    n_paths = 10000
    
    # Daily, weekly, monthly (hedges per year)
    frequencies = [252, 52, 12]
    labels = ['Daily', 'Weekly', 'Monthly']
    
    plt.figure(figsize=(15, 5))
    
    for i, (freq, label) in enumerate(zip(frequencies, labels)):
        pnl = simulate_discrete_hedging(S0, K, r, sigma, T, n_paths, freq)
        
        plt.subplot(1, 3, i+1)
        plt.hist(pnl, bins=50, alpha=0.7, density=True)
        plt.xlabel('Terminal P&L')
        plt.ylabel('Density')
        plt.title(f'{label} Hedging')
        plt.grid(True, alpha=0.3)
        
        print(f"{label} Hedging:")
        print(f"  Mean P&L: {np.mean(pnl):.4f}")
        print(f"  Std P&L: {np.std(pnl):.4f}")
        print(f"  5th percentile: {np.percentile(pnl, 5):.4f}")
        print(f"  95th percentile: {np.percentile(pnl, 95):.4f}")
        print()
    
    plt.tight_layout()
    plt.show()

# Run analysis
analyze_hedging_frequencies()
```

**Results (qualitative; depends on seed and parameters)**:
- Mean terminal PnL ≈ 0 across all three frequencies — the BS premium prices the hedge correctly when the model is exact.
- Hedging-error standard deviation scales as $\sigma S_0\sqrt{\Delta t}$ per step (Toft 1996; see also Hull §19). Going from daily ($\Delta t = 1/252$) to weekly ($1/52$) to monthly ($1/12$) the per-period $\sqrt{\Delta t}$ grows by $\sqrt{5} \approx 2.24$ and $\sqrt{21} \approx 4.58$ respectively, so the terminal-PnL std ratio is roughly **1 : 2.24 : 4.58**.

**Discussion**:
- Hedging error scales as $\sqrt{\Delta t}$ between rebalances.
- Gamma drives the residual: high gamma (near ATM, short maturity) requires more frequent hedging.
- Transaction costs trade off against rebalancing variance; in practice there is an optimal frequency (see Whalley–Wilmott bands).

<a id="exercise-11-18"></a>
### Exercise 11.18: Volatility Smile Calibration

```python
def extract_volatility_smile():
    """Extract implied volatilities from market data"""
    S, r, tau = 100, 0.015, 0.5
    strikes = [80, 90, 100, 110, 120]
    market_prices = [21.1, 12.8, 6.7, 3.2, 1.5]
    
    implied_vols = []
    
    for K, market_price in zip(strikes, market_prices):
        imp_vol, _, _ = implied_volatility_newton(S, K, r, tau, market_price)
        implied_vols.append(imp_vol)
    
    # Plot smile/skew
    plt.figure(figsize=(10, 6))
    plt.plot(strikes, implied_vols, 'bo-', linewidth=2, markersize=8)
    plt.xlabel('Strike Price')
    plt.ylabel('Implied Volatility')
    plt.title('Volatility Smile/Skew')
    plt.grid(True, alpha=0.3)
    
    # Analyze shape
    print("Strike | Market Price | Implied Vol")
    print("-" * 40)
    for K, price, vol in zip(strikes, market_prices, implied_vols):
        print(f"{K:6.0f} | {price:11.1f} | {vol:11.2%}")
    
    # Describe shape using full-curve information, not just endpoints
    mid = len(implied_vols) // 2
    if min(implied_vols) == implied_vols[mid]:
        print("\nShape: U-shape (volatility smile - both wings higher than ATM)")
    elif all(implied_vols[i] >= implied_vols[i+1] for i in range(len(implied_vols)-1)):
        print("\nShape: Downward skew (monotonically decreasing - puts more expensive than calls)")
    elif all(implied_vols[i] <= implied_vols[i+1] for i in range(len(implied_vols)-1)):
        print("\nShape: Upward skew (monotonically increasing)")
    elif implied_vols[0] > implied_vols[-1]:
        print("\nShape: Mostly downward (left wing > right wing)")
    else:
        print("\nShape: Relatively flat or irregular")
    
    return implied_vols

def explain_smile_extensions():
    """Explain model extensions for volatility smile"""
    print("\nModel Extensions to Explain Volatility Smile:")
    print("=" * 50)
    
    print("\n1. JUMP-DIFFUSION MODELS (Merton):")
    print("   - Captures sudden price movements (earnings, news)")
    print("   - Explains why out-of-the-money puts are expensive")
    print("   - Mechanism: Jumps create fat tails, increasing tail risk")
    
    print("\n2. STOCHASTIC VOLATILITY MODELS (Heston):")
    print("   - Volatility itself is random and mean-reverting")
    print("   - Explains volatility clustering and smile persistence")
    print("   - Mechanism: High vol periods increase option values")
    
    print("\n3. LOCAL VOLATILITY MODELS (Dupire):")
    print("   - Volatility depends on both time and stock price")
    print("   - Fits the entire volatility surface exactly")
    print("   - Mechanism: Different strikes have different local vols")
    
    print("\n4. REGIME-SWITCHING MODELS:")
    print("   - Market switches between different volatility regimes")
    print("   - Explains sudden changes in smile shape")
    print("   - Mechanism: Different regimes have different option values")

# Run analysis
implied_vols = extract_volatility_smile()
explain_smile_extensions()
```

**Results**: Shows downward skew (puts more expensive than calls), reflecting crash risk.

**Model Extensions**:
1. **Jump-diffusion**: Captures sudden moves, explains expensive OTM puts
2. **Stochastic volatility**: Volatility itself is random, explains smile persistence
3. **Local volatility**: Vol depends on S and t, fits entire surface
4. **Regime-switching**: Market switches between vol regimes

<a id="exercise-11-19"></a>
### Exercise 11.19: Put-Call Parity Arbitrage Check

```python
def check_put_call_parity_arbitrage():
    """Check for put-call parity violations"""
    S, r, tau = 100, 0.02, 0.5
    
    # Market data
    strikes = [90, 100, 110]
    call_prices = [12.1, 6.1, 2.7]
    put_prices = [1.1, 5.3, 11.0]
    
    print("Put-Call Parity Check:")
    print("=" * 50)
    print("Strike | Call | Put  | C-P    | S-K*exp(-r*τ) | Difference | Violation")
    print("-" * 70)
    
    violations = []
    
    for K, C, P in zip(strikes, call_prices, put_prices):
        left_side = C - P
        right_side = S - K * np.exp(-r * tau)
        difference = abs(left_side - right_side)
        violation = difference > 0.20
        
        print(f"{K:6.0f} | {C:4.1f} | {P:4.1f} | {left_side:6.1f} | {right_side:13.1f} | {difference:9.1f} | {'YES' if violation else 'NO'}")
        
        if violation:
            violations.append((K, C, P, left_side, right_side, difference))
    
    # Propose arbitrage for largest violation
    if violations:
        largest = max(violations, key=lambda x: x[5])
        K, C, P, left, right, diff = largest
        
        print(f"\nLargest violation at strike {K}:")
        print(f"Difference: ${diff:.2f}")
        
        if left > right:
            print("\nArbitrage Strategy (C-P too high):")
            print("1. Sell call, buy put (receive C-P)")
            print("2. Buy stock, borrow K*exp(-r*τ)")
            print("3. Net cash flow: (C-P) - S + K*exp(-r*τ) = (C-P) - (S-K*exp(-r*τ)) = positive")
            print("4. At maturity: Portfolio worth exactly K (certain)")
            print("5. Risk-free profit: difference amount")
        else:
            print("\nArbitrage Strategy (C-P too low):")
            print("1. Buy call, sell put (pay C-P)")
            print("2. Sell stock, lend K*exp(-r*τ)")
            print("3. Net cash flow: S - K*exp(-r*τ) - (C-P) = (S-K*exp(-r*τ)) - (C-P) = positive")
            print("4. At maturity: Portfolio worth exactly K (certain)")
            print("5. Risk-free profit: difference amount")

# Run check
check_put_call_parity_arbitrage()
```

**Results**: Identifies violations and proposes specific arbitrage strategies.

<a id="exercise-11-20"></a>
### Exercise 11.20: Dividends - PDE and Pricing

**(a) Modify Black-Scholes PDE for continuous dividend yield $q$**

**Stock dynamics with dividends**: $dS = (r-q)S dt + \sigma S dW^{\mathbb{Q}}$

**Hedging portfolio**: Same as before, but stock pays dividend yield $q$

**Modified PDE**:

$$
\frac{\partial C}{\partial t} + (r-q)S\frac{\partial C}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2} - rC = 0
$$


**(b) Show the PDE becomes the stated form**

The dividend yield $q$ affects the stock's drift term:
- Original: $rS\frac{\partial C}{\partial S}$
- With dividends: $(r-q)S\frac{\partial C}{\partial S}$

This is because the stock grows at rate $(r-q)$ under the risk-neutral measure when it pays continuous dividends.

**(c) Write the adjusted call formula**

$$
C = Se^{-q\tau}\Phi(d_1^q) - Ke^{-r\tau}\Phi(d_2^q)
$$


where:

$$
d_1^q = \frac{\ln(S/K) + (r-q+\frac{1}{2}\sigma^2)\tau}{\sigma\sqrt{\tau}}
$$

$$
d_2^q = d_1^q - \sigma\sqrt{\tau}
$$


**(d) Numerical example**

```python
def black_scholes_dividends(S, K, r, q, sigma, tau):
    """Black-Scholes with continuous dividend yield"""
    if tau <= 0:
        return max(S - K, 0)
    
    d1 = (np.log(S/K) + (r - q + 0.5*sigma**2)*tau) / (sigma*np.sqrt(tau))
    d2 = d1 - sigma*np.sqrt(tau)
    
    return S*np.exp(-q*tau)*norm.cdf(d1) - K*np.exp(-r*tau)*norm.cdf(d2)

# Test case
S, K, r, q, sigma, tau = 100, 95, 0.03, 0.015, 0.22, 0.75
call_price = black_scholes_dividends(S, K, r, q, sigma, tau)
print(f"Call price with dividends: {call_price:.4f}")

# Compare with no-dividend case
call_no_div = black_scholes_call(S, K, r, sigma, tau)
print(f"Call price without dividends: {call_no_div:.4f}")
print(f"Difference: {call_price - call_no_div:.4f}")
```

**Results** (for $S=100, K=95, r=0.03, q=0.015, \sigma=0.22, \tau=0.75$):
- With dividends ($q=0.015$): $F = S e^{(r-q)\tau} = 100 e^{0.01125} = 101.1314$, $d_1 = 0.42353$, $d_2 = 0.23314$, $\Phi(d_1) = 0.66409$, $\Phi(d_2) = 0.59218$ → $C_{\text{div}} = 100 e^{-0.01125} \cdot 0.66409 - 95 e^{-0.0225} \cdot 0.59218 \approx 10.6617$.
- Without dividends ($q=0$): $F = 100 e^{0.0225} = 102.2755$, $d_1 = 0.48249$, $d_2 = 0.29196$, $\Phi(d_1) = 0.68528$, $\Phi(d_2) = 0.61484$ → $C \approx 11.4166$.
- Difference: $\approx -0.7548$ (dividends reduce call value, as expected).

**(e) Why higher dividends reduce call values and increase put values**

**For calls**:
- Dividends reduce the stock price (ex-dividend effect)
- Lower stock price → lower call value
- Call holders don't receive dividends, so they lose value

**For puts**:
- Dividends reduce the stock price
- Lower stock price → higher put value
- Put holders benefit from stock price decline

**Economic intuition**: Dividends transfer value from the stock to shareholders, benefiting put holders and hurting call holders.

---

## Part F: Advanced Topics and Extensions

<a id="exercise-11-21"></a>
### Exercise 11.21: Jump Risk and Model Failure

> **🎯 Learning Objective**: Understand why delta hedging can fail catastrophically when stock prices jump, and how this relates to real market crashes.

> **💡 The Big Picture**: This is one of the most important lessons in financial risk management. The Black-Scholes model assumes smooth price movements, but real markets have jumps that can destroy hedging strategies.

> **📈 Real-World Context**: Every major market crash involves jumps that break delta hedging. The 2008 crisis, the 1987 crash, and the 2020 COVID crash all involved massive overnight gaps that destroyed hedging portfolios.

**(a) Why delta hedging can fail catastrophically with jumps**

**The Problem**: Delta hedging assumes continuous price movements, but jumps create **discontinuous gaps** that can't be hedged.

**Specific failure mechanism**:
1. **Before jump**: Hedge with $\Delta$ shares, position is "delta-neutral"
2. **Jump occurs**: Stock gaps from $S$ to $S'$ (e.g., -20% overnight)
3. **Hedge breaks**: $\Delta$ was calculated for $S$, but now stock is at $S'$
4. **Massive loss**: The hedge is completely wrong for the new stock price
5. **No recovery**: Can't hedge the jump risk with continuous trading

**Example**: Biotech stock at USD 100, FDA rejects drug, gaps to USD 50 overnight. Delta hedge calculated for USD 100 is worthless at USD 50.

> **💥 The 2008 Financial Crisis in Miniature**: This is exactly what happened to many banks during the 2008 crisis. They had sophisticated delta hedging systems that worked perfectly during normal times, but when the market jumped (like when Lehman Brothers collapsed), their hedges became completely wrong. Some firms lost billions in a single day because they couldn't hedge the jump risk.

**(b) Which Black-Scholes assumption is violated?**

> **The Critical Assumption**: The "no jumps" assumption is violated.

**"No jumps" assumption**: Stock prices must follow continuous paths.

**Mathematical violation**: $(dW)^2 = dt$ assumes continuous Brownian motion, but jumps create discontinuous sample paths.

> **📈 Real-World Impact**: This is why we see "volatility smiles" in real markets. The Black-Scholes model underprices out-of-the-money options because it doesn't account for jump risk.

**(c) Sketch of hedging PnL distribution**

> **The Risk Profile**: Jumps completely change the risk profile of hedging strategies.

**No jumps (Black-Scholes)**:
- PnL distribution: Approximately Gaussian, centered near zero (under continuous hedging it is exact; under discrete hedging there is a small, symmetric residual driven by gamma · $(\Delta S)^2$ noise).
- Small variance from discrete hedging error
- Predictable risk

**With jumps (short-call hedger)**:
- PnL distribution: Skewed with a long **left** tail — the gamma-exposure of a short-call position loses on large moves of either sign, but the asymmetry between the typical drift and large negative jumps makes the left tail much fatter.
- High probability of small profits (collecting theta between jumps)
- Low probability of catastrophic losses on a single down-jump
- Unpredictable tail risk

> **📊 Visual Representation**:
```
No-jump diffusion: nearly symmetric bell, tight, centered ≈ 0

         ▆
       ▃ █ ▃
     ▁ █ █ █ ▁
   _ █ █ █ █ █ _
PnL: -3σ        +3σ

With jumps (short-call hedger): bulk near zero, **long left tail** of crash losses

                 ▆
               ▃ █ ▃
              ▁█ █ █▁
▁  ▂   ▃    _█  █  █ _
PnL: -10σ ←   crash losses                +2σ
```

**(d) Model modification for jump risk**

> **The Solution**: We need models that account for jumps.

**Jump-diffusion models** (Merton, Kou):
- Add a jump component (Merton convention): $dS_t = \mu S_{t^-}dt + \sigma S_{t^-}dW_t + S_{t^-}(J - 1)dN_t$, where $N_t$ is a Poisson process with intensity $\lambda$ and $J \gt 0$ is the (random) gross jump multiplier.
- The pre-jump notation $S_{t^-}$ ensures the size of the jump scales with the pre-jump price; $(J-1)$ is the percentage change.
- Captures sudden price movements (earnings, default, news).
- Requires more sophisticated hedging strategies (jump risk cannot be perfectly hedged with the underlying alone).

> **🔬 Expert Insight**: Jump-diffusion models are much more complex than Black-Scholes because:
> - The PDE becomes an integro-differential equation
> - Hedging requires more than just delta
> - Pricing requires numerical methods
> - Risk management becomes much more challenging

> **📈 Real-World Applications**: Jump-diffusion models are used for:
> - Pricing options on stocks with earnings announcements
> - Risk management for portfolios with jump risk
> - Pricing exotic options with barrier features
> - Stress testing under extreme scenarios

<a id="exercise-11-22"></a>
### Exercise 11.22: Heat Equation Transform

> **🎯 Learning Objective**: Understand the profound connection between option pricing and heat diffusion, and how this led to closed-form solutions.

> **💡 The Big Picture**: This transformation reveals a deep connection between option pricing and physics. The Black-Scholes PDE is essentially a heat equation with a drift term, which means we can leverage centuries of research in heat diffusion to solve option pricing problems.

> **📈 Real-World Context**: This connection was crucial for the development of Black-Scholes. Without it, we might not have the closed-form formula we use today.

> **💡 Key Intuition (Beginner)**
> Logs turn multiplicative growth into additive changes; reversing time lets us start from the known payoff; rescaling peels away finance-specific drift/discounting. What’s left is pure diffusion—the heat equation—we already know how to solve.

> **🔬 Expert Note**
> The exponential ansatz $v=e^{\alpha x+\beta \tau}u$ removes the first-order and zeroth-order terms. This is equivalent to choosing a numeraire that trivializes discounting and drift, making the PDE self-adjoint. It clarifies why BS is a shifted heat kernel.

**(a) Let $x = \ln(S/K)$, $\tau = T - t$, and $v(x,\tau) = C/K$**

> **🗺️ Transformation Roadmap** (Before diving into algebra):
> 
> Think of this as a three-step "translation" process to convert the Black-Scholes PDE into something we already know how to solve:
> 
> **Step 1: Switch from stock price S to log-returns x = ln(S/K)**
>   - **Why?** Turns exponential growth → linear growth (easier math)
>   - **Real-World Analogy**: Instead of "price doubled from \$100 to \$200", we say "100% return"
>   - **Mathematical Benefit**: Eliminates the $S$ and $S^2$ coefficients that make the PDE non-uniform
> 
> **Step 2: Reverse time (τ = T - t)**
>   - **Why?** We know the end (payoff at T) but not the start (price at t=0)
>   - **Real-World Analogy**: Like rewinding a movie from the ending to see how we got there
>   - **Mathematical Benefit**: Converts final-value problem → initial-value problem
> 
> **Step 3: Remove financial "drift" (r) and "discounting" (exp(-rτ))**
>   - **Why?** These are just constants that obscure the core dynamics
>   - **Real-World Analogy**: Like converting between currencies—strips away exchange rates
>   - **Mathematical Benefit**: Leaves pure diffusion with constant coefficients
> 
> **The Payoff**: What remains is the heat equation—a thoroughly solved problem from physics! We can use 200 years of research on heat diffusion to price options.

> **Why these transformations?**
> - $x = \ln(S/K)$: Converts multiplicative stock dynamics to additive log-returns
> - $\tau = T - t$: Reverses time so we solve forward from terminal condition
> - $v(x,\tau) = C/K$: Normalizes by strike to make the problem dimensionless

**Transformations**:
- $x = \ln(S/K)$ → $S = Ke^x$
- $\tau = T - t$ → $t = T - \tau$
- $v(x,\tau) = C(S,t)/K$

**(b) Show the PDE becomes the stated form**

> **🔬 Deep Dive**: The chain rule applications here reveal the mathematical structure. Notice how the $1/S$ factors from the log transformation create the drift term $(r - \frac{1}{2}\sigma^2)$.

**Chain rule applications**:

$$
\frac{\partial C}{\partial t} = \frac{\partial v}{\partial \tau} \frac{\partial \tau}{\partial t} = -\frac{\partial v}{\partial \tau}
$$


$$
\frac{\partial C}{\partial S} = \frac{\partial v}{\partial x} \frac{\partial x}{\partial S} = \frac{\partial v}{\partial x} \frac{1}{S}
$$


$$
\frac{\partial^2 C}{\partial S^2} = \frac{\partial}{\partial S}\left(\frac{\partial v}{\partial x} \frac{1}{S}\right) = \frac{\partial^2 v}{\partial x^2} \frac{1}{S^2} - \frac{\partial v}{\partial x} \frac{1}{S^2}
$$


**Substituting into Black-Scholes PDE**:

$$
-\frac{\partial v}{\partial \tau} + rS \frac{\partial v}{\partial x} \frac{1}{S} + \frac{1}{2}\sigma^2 S^2 \left(\frac{\partial^2 v}{\partial x^2} \frac{1}{S^2} - \frac{\partial v}{\partial x} \frac{1}{S^2}\right) - rv = 0
$$


**Simplifying**:

$$
\frac{\partial v}{\partial \tau} = \frac{1}{2}\sigma^2 \frac{\partial^2 v}{\partial x^2} + (r - \frac{1}{2}\sigma^2) \frac{\partial v}{\partial x} - rv
$$


> **🔬 Expert Note**: Both the convection term from $rS V_S$ and the convexity-correction from $\frac{1}{2}\sigma^2 S^2 V_{SS}$ combine to produce the $(r - \frac{1}{2}\sigma^2)v_x$ drift after the $x = \ln S$ substitution. The first $1/S$ factor from $\partial x/\partial S$ cancels the $S$ in $rS V_S$ to give an $rv_x$ contribution; the second-derivative chain rule produces both $v_{xx}/S^2$ and a $-v_x/S^2$ piece, and the latter is what shifts the drift by $-\frac{1}{2}\sigma^2 v_x$.

**(c) Set $v(x,\tau) = e^{\alpha x + \beta\tau}u(x,\tau)$ and choose $\alpha, \beta$**

> **🔬 Advanced Technique**: This is a classic method from PDE theory called "separation of variables" combined with an exponential ansatz. The goal is to eliminate the drift and reaction terms to get a pure heat equation.

**Calculating derivatives**:

$$
\frac{\partial v}{\partial \tau} = e^{\alpha x + \beta\tau}(\beta u + \frac{\partial u}{\partial \tau})
$$


$$
\frac{\partial v}{\partial x} = e^{\alpha x + \beta\tau}(\alpha u + \frac{\partial u}{\partial x})
$$


$$
\frac{\partial^2 v}{\partial x^2} = e^{\alpha x + \beta\tau}(\alpha^2 u + 2\alpha \frac{\partial u}{\partial x} + \frac{\partial^2 u}{\partial x^2})
$$


**Substituting and collecting terms**:

$$
\beta u + \frac{\partial u}{\partial \tau} = \frac{1}{2}\sigma^2(\alpha^2 u + 2\alpha \frac{\partial u}{\partial x} + \frac{\partial^2 u}{\partial x^2}) + (r - \frac{1}{2}\sigma^2)(\alpha u + \frac{\partial u}{\partial x}) - ru
$$


**Choose $\alpha, \beta$ to eliminate $u$ and $\frac{\partial u}{\partial x}$ terms**:

$$
\alpha = -\frac{r - \frac{1}{2}\sigma^2}{\sigma^2},   \beta = -\frac{1}{2}\sigma^2 \alpha^2 - r
$$


> **🔬 Why These Values Work**: 
> - $\alpha$ eliminates the drift term: $(r - \frac{1}{2}\sigma^2) + \sigma^2 \alpha = 0$
> - $\beta$ eliminates the reaction term: $r + \frac{1}{2}\sigma^2 \alpha^2 + \beta = 0$
> - The result is a pure heat equation: $\frac{\partial u}{\partial \tau} = \frac{1}{2}\sigma^2 \frac{\partial^2 u}{\partial x^2}$

**Result**: $\frac{\partial u}{\partial \tau} = \frac{1}{2}\sigma^2 \frac{\partial^2 u}{\partial x^2}$ ✓

**(d) Why is this connection useful?**

> **🔬 Historical Perspective**: This connection to the heat equation was crucial for the development of option pricing theory. Black and Scholes could leverage the vast literature on heat diffusion to solve their PDE.

**Historical perspective**:
- Heat equation was well-studied in physics
- Black-Scholes could use existing mathematical techniques
- Led to closed-form solutions

**Computational perspective**:
- Heat equation has efficient numerical methods
- Finite difference schemes are well-developed
- Can transform back to get option prices

> **🔬 Modern Applications**: This transformation is still used today in:
> - High-frequency trading algorithms
> - Risk management systems
> - Exotic option pricing
> - The connection to heat equations has led to new numerical methods like the Crank-Nicolson scheme

> **📈 Real-World Impact**: This connection made Black-Scholes practical. Without it, we'd need to solve the PDE numerically every time we wanted to price an option, making real-time trading impossible.

<a id="exercise-11-23"></a>
### Exercise 11.23: Boundary Conditions and Well-Posedness

**(a) Boundary conditions for European calls**

- **Terminal condition**: $C(S,T) = \max(S-K, 0)$
- **As $S \to 0$**: $C(0,t) = 0$ (worthless stock → worthless call)
- **As $S \to \infty$**: $C(S,t) \to S - Ke^{-r(T-t)}$ (certain exercise)

**(b) Economic justification for each condition**

- **Terminal**: This is the option's payoff at maturity
- **$S \to 0$**: If stock is worthless, call can never be exercised
- **$S \to \infty$**: Deep ITM call ≈ stock minus discounted strike

**(c) Role in well-posedness**

- **Terminal condition**: Provides final data for backward solution
- **Boundary conditions**: Ensure unique solution by fixing behavior at extremes
- **Together**: Guarantee existence and uniqueness of solution

**(d) Boundary conditions for European puts**

- **Terminal condition**: $P(S,T) = \max(K-S, 0)$
- **As $S \to 0$**: $P(0,t) = Ke^{-r(T-t)}$ (certain exercise)
- **As $S \to \infty$**: $P(S,t) \to 0$ (certain to expire worthless)

**Economic justification**:
- **Terminal**: Put's payoff at maturity
- **$S \to 0$**: Worthless stock → put worth strike
- **$S \to \infty$**: High stock price → put worthless

<a id="exercise-11-24"></a>
### Exercise 11.24: Asymptotic Regimes

```python
def test_asymptotic_regimes():
    """Test asymptotic properties of Black-Scholes"""
    
    # (a) Short maturity
    print("(a) Short Maturity Test:")
    S, K, r, sigma = 100, 100, 0.02, 0.20
    tau_values = [0.001, 0.01, 0.05, 0.1]
    
    print("τ      | C(BS) | max(S-K,0) | Difference")
    print("-" * 40)
    for tau in tau_values:
        bs_price = black_scholes_call(S, K, r, sigma, tau)
        intrinsic = max(S - K, 0)
        diff = abs(bs_price - intrinsic)
        print(f"{tau:6.3f} | {bs_price:6.4f} | {intrinsic:10.4f} | {diff:10.4f}")
    
    # (b) Deep ITM
    print("\n(b) Deep ITM Test:")
    K, r, sigma, tau = 100, 0.02, 0.20, 0.5
    S_values = [150, 200, 300, 500]
    
    print("S      | C(BS) | S-K*exp(-r*τ) | Difference")
    print("-" * 45)
    for S in S_values:
        bs_price = black_scholes_call(S, K, r, sigma, tau)
        approx = S - K * np.exp(-r * tau)
        diff = abs(bs_price - approx)
        print(f"{S:6.0f} | {bs_price:6.2f} | {approx:13.2f} | {diff:10.4f}")
    
    # (c) High volatility
    print("\n(c) High Volatility Test:")
    S, K, r, tau = 100, 100, 0.02, 0.5
    sigma_values = [0.5, 1.0, 2.0, 5.0]
    
    print("σ      | C(BS) | 0.5*S - 0.5*K*exp(-r*τ)")
    print("-" * 45)
    for sigma in sigma_values:
        bs_price = black_scholes_call(S, K, r, sigma, tau)
        approx = 0.5 * S - 0.5 * K * np.exp(-r * tau)
        print(f"{sigma:6.1f} | {bs_price:6.2f} | {approx:25.2f}")

# Run tests
test_asymptotic_regimes()
```

**Results**:
- **Short maturity**: $C \to \max(S-K, 0)$ as $\tau \to 0$
- **Deep ITM**: $C \approx S - Ke^{-r\tau}$ as $S \gg K$
- **High volatility**: $C \to \frac{1}{2}S - \frac{1}{2}Ke^{-r\tau}$ for ATM options

<a id="exercise-11-25"></a>
### Exercise 11.25: Black-76 for Forwards

**(a) How pricing options on forwards changes the numeraire**

**Forward pricing**: Instead of spot price $S$, we have forward price $F$ that already incorporates the risk-free rate.

**Key insight**: Forward contracts have zero initial value, so the numeraire changes from spot to forward.

**(b) Black-76 call formula**

$$
C = e^{-r\tau}[F_0\Phi(d_1^F) - K\Phi(d_2^F)]
$$


where:

$$
d_1^F = \frac{\ln(F_0/K) + \frac{1}{2}\sigma_F^2\tau}{\sigma_F\sqrt{\tau}}
$$

$$
d_2^F = d_1^F - \sigma_F\sqrt{\tau}
$$


**(c) Practical use case**

**Interest rate caps/floors**: Options on interest rate forwards
- Cap: Option to receive max(rate - strike, 0)
- Floor: Option to receive max(strike - rate, 0)

**Commodity options**: Options on commodity futures
- Oil, gold, agricultural products
- Futures prices already incorporate storage costs and convenience yields

**(d) Comparison to Black-Scholes**

**Black-Scholes**: $C = S\Phi(d_1) - Ke^{-r\tau}\Phi(d_2)$
**Black-76**: $C = e^{-r\tau}[F_0\Phi(d_1^F) - K\Phi(d_2^F)]$

**What simplifies**:
- No need to model spot price dynamics
- Forward price already incorporates risk-free rate
- Simpler drift term (no $r$ in $d_1^F$)

<a id="exercise-11-26"></a>
### Exercise 11.26: Model Risk and Stress Testing

**(a) Three assumptions most likely violated**

1. **Constant volatility**: Reality shows volatility clustering and regime changes
2. **No jumps**: Markets have sudden jumps from news, earnings, events
3. **Continuous trading**: Real hedging is discrete with transaction costs

**(b) Impact on pricing and hedging**

**Constant volatility violation**:
- **Pricing**: Model may misprice options during vol changes
- **Hedging**: Delta hedging becomes less effective when vol changes

**No jumps violation**:
- **Pricing**: Model underestimates tail risk, underprices OTM options
- **Hedging**: Delta hedging can fail catastrophically during jumps

**Continuous trading violation**:
- **Pricing**: Discrete hedging introduces error
- **Hedging**: Transaction costs reduce profitability

**(c) Stress test scenario**

**Scenario**: Realized vol = 30%, Model assumes 20%

**Impact on delta-hedged short call**:
- **Underestimated risk**: Model thinks vol is 20%, but it's 30%
- **Hedging errors**: Delta calculated for 20% vol is wrong for 30% vol
- **Losses**: Portfolio will lose money due to incorrect hedge ratios
- **Magnitude**: Losses scale with the vol difference and option's vega

**(d) Why models failed in 2008**

**Specific assumption violations**:
1. **Volatility spiked**: From 20% to 80%+ (violating constant vol)
2. **Large jumps**: Market gaps and circuit breakers (violating continuous paths)
3. **Liquidity dried up**: Couldn't hedge (violating perfect markets)
4. **Correlations increased**: Diversification failed (violating independence)

**Result**: Models severely underpriced risk, leading to massive losses.

<a id="exercise-11-27"></a>
### Exercise 11.27: Risk-Neutral Measure Intuition

**(a) Risk-neutral pricing formula**

$$
C = e^{-r\tau}\mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)]
$$


**(b) What "risk-neutral" means**

**No, investors are NOT actually risk-neutral!** 

**Risk-neutral** is a **mathematical construct** that:
- Makes pricing consistent with no-arbitrage
- Eliminates the need to know investor risk preferences
- Uses the risk-free rate for discounting
- Is equivalent to assuming all investors are risk-neutral

**(c) Show stock grows at rate $r$ under $\mathbb{Q}$**

Under $\mathbb{Q}$: $dS = rS dt + \sigma S dW^{\mathbb{Q}}$

Solution: $S_T = S_0 \exp((r - \frac{1}{2}\sigma^2)\tau + \sigma\sqrt{\tau}Z)$

Expected value: $\mathbb{E}^{\mathbb{Q}}[S_T] = S_0 \exp((r - \frac{1}{2}\sigma^2)\tau) \mathbb{E}^{\mathbb{Q}}[\exp(\sigma\sqrt{\tau}Z)]$

Since $Z \sim N(0,1)$: $\mathbb{E}^{\mathbb{Q}}[\exp(\sigma\sqrt{\tau}Z)] = \exp(\frac{1}{2}\sigma^2\tau)$

Therefore: $\mathbb{E}^{\mathbb{Q}}[S_T] = S_0 \exp(r\tau)$ ✓

**(d) Connect to disappearance of $\mu$**

The physical drift $\mu$ disappears because:
- **Hedging eliminates risk**: We hedge away all exposure to stock movements
- **Risk-free position**: Hedged portfolio earns risk-free rate $r$
- **No prediction needed**: We don't need to know where stock will go
- **Arbitrage argument**: Option price determined by replication cost, not expectations

**(e) When would knowledge of $\mu$ matter?**

**Portfolio choice and asset allocation**:
- **Not for pricing**: Option prices don't depend on $\mu$
- **For investment decisions**: Expected returns matter for portfolio optimization
- **For risk management**: Understanding market expectations helps with strategy
- **For market timing**: Knowing $\mu$ helps with entry/exit decisions

<a id="exercise-11-28"></a>
### Exercise 11.28: Modern Extensions Overview

**(a) Stochastic volatility (Heston)**

**What it adds**: Volatility itself is random and mean-reverting
**Captures smile**: Different strikes have different implied vols
**Mechanism**: High vol periods increase option values, creating smile

**(b) Jump-diffusion (Merton)**

**Market phenomenon**: Sudden price movements from news, earnings, events
**Impact on OTM options**: Makes them more expensive due to tail risk
**Mechanism**: Jumps create fat tails, increasing probability of extreme moves

**(c) Local volatility (Dupire)**

**Difference from stochastic vol**: Vol depends on $(S,t)$, not just time
**What it fits**: Entire volatility surface (all strikes and maturities)
**Mechanism**: Different $(S,t)$ points have different local volatilities

**(d) Priority for SPX options**

**Recommendation**: **Stochastic volatility** (Heston, or a local-stochastic-vol hybrid)

**Why**:
- **SPX shows strong volatility smile**: Stochastic vol captures this well
- **Volatility clustering**: SPX has persistent high/low vol periods
- **Regime changes**: Market conditions change, affecting vol
- **Liquidity**: SPX options are liquid enough to calibrate complex models

(SABR is more common in rates/swaptions; for SPX, Heston or local-stochastic-vol hybrids dominate.)

**Alternative**: **Jump-diffusion** for crash risk, but stochastic vol is more important for SPX.

---

## Part G: Synthesis and Real-World Application

<a id="exercise-11-29"></a>
### Exercise 11.29: Comprehensive Pricing and Hedging Case

```python
def comprehensive_hedging_simulation():
    """Comprehensive market maker hedging simulation"""
    S0, K, r, sigma, tau = 100, 100, 0.03, 0.25, 0.25
    n_options = 1000
    n_paths = 1000
    n_days = 63  # 3 months of trading days
    
    # Calculate initial option price and delta
    greeks = black_scholes_greeks(S0, K, r, sigma, tau)
    option_price = greeks['price']
    initial_delta = greeks['delta']
    
    print(f"Initial Option Price: ${option_price:.4f}")
    print(f"Initial Delta: {initial_delta:.4f}")
    print(f"Premium Collected: ${n_options * option_price:,.2f}")
    print(f"Initial Hedge: {n_options * initial_delta:,.0f} shares")
    print()
    
    # Simulate hedging
    np.random.seed(42)
    terminal_pnl = []
    
    dt_step = tau / n_days

    for path in range(n_paths):
        # Generate stock path
        S_path = np.zeros(n_days + 1)
        S_path[0] = S0
        for day in range(1, n_days + 1):
            Z = np.random.normal(0, 1)
            S_path[day] = S_path[day-1] * np.exp((r - 0.5*sigma**2)*dt_step + sigma*np.sqrt(dt_step)*Z)

        # Short-call delta-hedging accounting (per path):
        # - We SOLD n_options calls at the BS premium (cash credit at t=0).
        # - We hedge by holding n_options * delta_t shares (long stock).
        # - Cash earns r over each rebalance interval.
        # - At maturity we liquidate shares and pay max(S_T - K, 0) per option.
        cash = n_options * option_price  # premium collected
        shares_held = 0.0

        for day in range(n_days + 1):
            t = day * dt_step
            current_tau = tau - t

            if current_tau > 0:
                # Compute current delta and rebalance the long-stock hedge
                greeks = black_scholes_greeks(S_path[day], K, r, sigma, current_tau)
                target_shares = n_options * greeks['delta']
                shares_to_trade = target_shares - shares_held
                cash -= shares_to_trade * S_path[day]  # buy/sell shares
                shares_held = target_shares
                # Accrue interest over the upcoming step
                cash *= np.exp(r * dt_step)
            else:
                # At maturity: liquidate shares, pay option payoff
                cash += shares_held * S_path[day]
                shares_held = 0.0
                cash -= n_options * max(S_path[day] - K, 0)

        # Terminal PnL: all hedges closed, cash fully reconciled
        terminal_pnl.append(cash)
    
    # Analyze results
    terminal_pnl = np.array(terminal_pnl)
    
    print("Hedging Results:")
    print(f"Mean P&L: ${np.mean(terminal_pnl):,.2f}")
    print(f"Std P&L: ${np.std(terminal_pnl):,.2f}")
    print(f"5th percentile: ${np.percentile(terminal_pnl, 5):,.2f}")
    print(f"95th percentile: ${np.percentile(terminal_pnl, 95):,.2f}")
    
    # Plot distribution
    plt.figure(figsize=(10, 6))
    plt.hist(terminal_pnl, bins=50, alpha=0.7, density=True)
    plt.axvline(np.mean(terminal_pnl), color='r', linestyle='--', linewidth=2, label='Mean')
    plt.xlabel('Terminal P&L')
    plt.ylabel('Density')
    plt.title('Distribution of Hedging P&L')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.show()
    
    return terminal_pnl

# Run simulation
pnl = comprehensive_hedging_simulation()
```

**Results (qualitative; depends on seed)**:
- Mean terminal PnL ≈ 0 (within Monte-Carlo error): under the BS measure the discounted hedged portfolio is a martingale, so on average the premium exactly pays for the realized payoff.
- Std PnL ≈ $n_{\text{options}} \cdot \sigma S_0 \sqrt{\Delta t / 2} \cdot \overline{\Gamma S_0^2}$ — the residual variance scales as $\sqrt{\Delta t}$ in rebalance step size, and as the average dollar-gamma of the book (Toft 1996).
- 5th / 95th percentiles are symmetric about zero for ATM exposure (gamma-PnL distribution is approximately Gaussian for a single ATM call book hedged many times).

**Discussion**:
- **Mean near zero**: Confirms no-arbitrage pricing works.
- **Variance**: Caused by discrete hedging and gamma risk; in continuous-hedge limit the standard deviation vanishes.
- **Transaction costs**: Would shift mean PnL negative and require trading off rebalance frequency vs. spread.

<a id="exercise-11-30"></a>
### Exercise 11.30: Historical Case Study - October 1987

**(a) How options traded before vs. after the crash**

**Before the crash**:
- Options priced using Black-Scholes with historical volatility
- Implied volatility surface was relatively flat
- Market makers confident in delta hedging

**After the crash**:
- Massive spike in implied volatility (from 20% to 80%+)
- Volatility smile became pronounced (skew)
- Market makers realized model limitations

**(b) Why delta hedging failed**

**Specific failures**:
1. **Volatility spike**: Model assumed 20% vol, but realized vol was 80%+
2. **Large jumps**: Market gaps couldn't be hedged with continuous trading
3. **Liquidity crisis**: Couldn't rebalance hedges when markets were closed
4. **Correlation breakdown**: Diversification failed as all assets moved together

**Result**: Massive losses for market makers who were short options

**(c) Most severely violated assumptions**

1. **Constant volatility**: Volatility spiked dramatically
2. **No jumps**: Market had large gaps
3. **Continuous trading**: Markets closed, couldn't hedge
4. **Perfect markets**: Liquidity dried up

**(d) Lessons learned**

**Risk management practices**:
- **Stress testing**: Test models under extreme scenarios
- **Model validation**: Compare model prices to market prices
- **Capital requirements**: Higher capital for model risk
- **Diversification**: Don't rely on single model

**Model extensions**:
- **Stochastic volatility**: Heston, SABR models
- **Jump-diffusion**: Merton, Kou models
- **Local volatility**: Dupire model
- **Regime-switching**: Models that adapt to changing conditions

**Modern practices**:
- **Volatility surface modeling**: Fit entire surface, not just single vol
- **Tail risk management**: Focus on extreme events
- **Model risk capital**: Reserve capital for model uncertainty
- **Continuous monitoring**: Real-time model validation

---

## References

- **Black, F., and Scholes, M.** (1973). "The Pricing of Options and Corporate Liabilities," *Journal of Political Economy* 81(3), 637–654 — the original replication-PDE derivation and closed-form European call/put formulas (Exercises 11.5, 11.7, 11.9, 11.10).
- **Merton, R. C.** (1973). "Theory of Rational Option Pricing," *Bell Journal of Economics and Management Science* 4(1), 141–183 — extends the framework, treats dividends, and introduces the jump-diffusion model (Exercises 11.20, 11.21).
- **Hull, J. C.** *Options, Futures, and Other Derivatives* — Ch 13–17: hedging Greeks (Δ, Γ, Θ, ν, ρ), volatility smile and skew, dividend adjustments, and discrete-hedging error scaling. Used in Exercises 11.11–11.12, 11.17–11.18, 11.20.
- **Shreve, S. E.** *Stochastic Calculus for Finance II: Continuous-Time Models* — Ch 4 (Itô calculus, Black–Scholes PDE) and Ch 5 (risk-neutral pricing, Girsanov). Foundation for Exercises 11.4–11.7, 11.27.
- **Wilmott, P.** *Paul Wilmott on Quantitative Finance* (2nd ed.) — Ch 5–6: PDE methods, finite differences, Crank–Nicolson stability, and practical hedging-PnL distributions. Used in Exercises 11.16, 11.17, 11.29.
- **Karatzas, I., and Shreve, S. E.** *Methods of Mathematical Finance* — measure-theoretic treatment of the risk-neutral measure and the change-of-numéraire framework used in Exercises 11.25 and 11.27.

---

## Summary

> **🎯 What We've Accomplished**: This comprehensive set of solutions covers all aspects of the Black-Scholes model, from basic intuition to advanced mathematical techniques.

**Mathematical Foundations**: From binomial trees to continuous-time PDEs
**Computational Methods**: Monte Carlo, finite differences, binomial trees
**Market Applications**: Hedging, Greeks, volatility smiles
**Model Extensions**: Jumps, stochastic volatility, dividends
**Real-World Considerations**: Transaction costs, model risk, stress testing

The solutions demonstrate both theoretical understanding and practical implementation, providing a complete toolkit for working with the Black-Scholes model and its extensions.

### **🎯 Key Takeaways for Beginners**:

> **💡 The Big Picture**: The Black-Scholes model is built on one revolutionary insight: instead of predicting the future, we hedge away all the risk. This makes option pricing purely mathematical and objective.

- **Replication is Everything**: Options are priced by the cost of creating a portfolio that perfectly replicates their payoff
- **No Prediction Needed**: We don't need to know where the stock will go - only how volatile it is
- **Hedging Eliminates Risk**: By holding the right number of shares, we can make any option risk-free
- **Assumptions Matter**: The model works beautifully when its assumptions hold, but fails catastrophically when they don't

### **🔬 Key Insights for Experts**:

> **Advanced Perspective**: The Black-Scholes model is not just a pricing formula - it's a complete framework for understanding derivatives markets.

- **Mathematical Elegance**: The connection to heat equations reveals deep mathematical structure
- **Risk Management**: Understanding model limitations is crucial for real-world application
- **Model Extensions**: Jump-diffusion and stochastic volatility models address real-world complexities
- **Computational Methods**: Numerical methods enable practical implementation of complex models

### **📈 Real-World Applications**:

> **Why This Matters**: Every major financial institution uses these concepts daily for pricing, hedging, and risk management.

- **Market Making**: Creating liquid markets for options requires sophisticated hedging strategies
- **Risk Management**: Understanding model limitations prevents catastrophic losses
- **Regulatory Compliance**: Capital requirements depend on accurate risk measurement
- **Trading Strategies**: Advanced models enable sophisticated trading strategies

### **⚠️ Critical Lessons**:

> **The Hard Truths**: These solutions reveal both the power and limitations of mathematical finance.

1. **Models Are Tools, Not Truth**: Black-Scholes is incredibly powerful, but it's not reality
2. **Assumptions Matter**: Every model fails when its assumptions are violated
3. **Risk Management Is Everything**: Understanding model limitations is more important than perfect pricing
4. **Continuous Learning**: Financial markets evolve, and so must our models

### **🔗 Connections to Advanced Topics**:

> **Where to Go Next**: These solutions provide the foundation for understanding modern quantitative finance.

- **Stochastic Volatility Models**: Heston, SABR, and other advanced models
- **Jump-Diffusion Models**: Merton, Kou, and other jump models
- **Local Volatility Models**: Dupire and other surface-fitting models
- **Machine Learning**: Modern approaches to option pricing and risk management

### **📊 Visual Summary**:

```
Black-Scholes Model
├── Mathematical Foundation
│   ├── Binomial Trees (Discrete)
│   ├── Itô's Lemma (Continuous)
│   └── PDE Derivation (Heat Equation)
├── Practical Implementation
│   ├── Greeks (Risk Management)
│   ├── Hedging Strategies
│   └── Computational Methods
├── Real-World Extensions
│   ├── Jump-Diffusion Models
│   ├── Stochastic Volatility
│   └── Transaction Costs
└── Risk Management
    ├── Model Validation
    ├── Stress Testing
    └── Capital Requirements
```

### **🎯 Final Thoughts**:

> **The Journey**: From simple binomial trees to sophisticated jump-diffusion models, we've seen how mathematical finance has evolved to address real-world complexities.

The Black-Scholes model is not just a formula - it's a way of thinking about financial markets. It teaches us that:

- **Mathematics Can Be Beautiful**: The connection between option pricing and heat equations is profound
- **Intuition Matters**: Understanding why μ disappears is more important than memorizing formulas
- **Reality Is Complex**: Real markets have jumps, changing volatility, and transaction costs
- **Risk Management Is Key**: The goal is not perfect pricing, but robust risk management

> **🔗 The Bigger Picture**: These solutions are just the beginning. The concepts we've explored form the foundation for understanding modern quantitative finance, from high-frequency trading to risk management systems.

The exercises progress from basic concepts to advanced applications, ensuring students develop both theoretical knowledge and practical skills for working with options in real markets. Whether you're a beginner learning the basics or an expert exploring advanced topics, these solutions provide the tools you need to understand and apply the Black-Scholes model in practice.
