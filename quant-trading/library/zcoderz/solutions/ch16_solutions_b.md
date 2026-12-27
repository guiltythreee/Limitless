# Chapter 16 Solutions: Part B - Conceptual Problems

**📖 [← Back to Chapter 16](../chapters/ch16_feynman_kac_computational_pricing.md) | [Part A →](ch16_solutions_a.md) | [Part C →](ch16_solutions_c.md) | [Part D →](ch16_solutions_d.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 16.5: Generator for Different Processes](#exercise-16-5)
- [Exercise 16.6: Inhomogeneous Feynman-Kac](#exercise-16-6)
- [Exercise 16.7: Why All Three Methods Agree](#exercise-16-7)
- [Exercise 16.8: Put-Call Parity via Feynman-Kac](#exercise-16-8)
- [Exercise 16.9: Variance and Confidence Intervals](#exercise-16-9)

---



## Conceptual Problems (Deeper Understanding)

<a id="exercise-16-5"></a>
### Exercise 16.5: Generator for Different Processes
**Difficulty**: ★★☆

**The Problem**: You've learned about generators in theory, but how do they actually work for real financial processes? What do the mathematical formulas tell us about how interest rates, stock prices, and other assets evolve over time?

**Solution**:

Let's build our understanding step by step. Why do we even need generators? Well, when you're trying to price a complex derivative, you need to understand how the underlying asset evolves. The generator $\mathcal L$ (FK_001) is like the "DNA" of a stochastic process—it captures the complete evolutionary behavior in one mathematical operator. Think of it as the instruction manual that converts an SDE (the dynamic story) into a PDE (the static equation we can solve).

**The General Formula**:
For any SDE $dX_t = \mu(X_t,t)dt + \sigma(X_t,t)dW_t^{\mathbb Q}$, the generator is:

$$\mathcal L = \mu(x,t)\frac{\partial}{\partial x} + \frac{1}{2}\sigma^2(x,t)\frac{\partial^2}{\partial x^2}$$

💡 **Key Intuition**: The generator has two parts that answer fundamental questions:
- **Drift term** $\mu(x,t)\frac{\partial}{\partial x}$: "How does the process drift deterministically?" (Where does it want to go?)
- **Diffusion term** $\frac{1}{2}\sigma^2(x,t)\frac{\partial^2}{\partial x^2}$: "How does randomness spread out?" (How uncertain are we about the future?)

**a) Arithmetic Brownian motion**: $dX_t = \mu dt + \sigma dW_t^{\mathbb Q}$

This is the simplest case—like a particle moving in a straight line with constant speed and random jitter. No matter where you are, you always drift at the same rate and experience the same level of volatility.

- **Drift**: $\mu(x,t) = \mu$ (constant speed, doesn't depend on where we are)
- **Diffusion**: $\sigma(x,t) = \sigma$ (constant randomness, always the same)
- **Generator**: $\mathcal L = \mu\frac{\partial}{\partial x} + \frac{1}{2}\sigma^2\frac{\partial^2}{\partial x^2}$

🎯 **Financial Application**: This models interest rates or commodity prices that can go negative. Consider WTI crude oil futures during the 2020 pandemic—prices briefly went negative! With parameters $\mu = 0.05$ (dollars/day) and $\sigma = 2.0$ (dollars/√day), we can model prices that drift upward on average but with symmetric randomness that allows negative values. The constant generator means the pricing PDE has constant coefficients—making it easier to solve analytically.

**b) Mean-reverting Ornstein-Uhlenbeck**: $dX_t = \kappa(\theta - X_t) dt + \sigma dW_t^{\mathbb Q}$

This is like a spring—the further you pull it from equilibrium $\theta$, the stronger the force pulling it back. When $X_t \gt \theta$, the drift is negative (pulling down). When $X_t \lt \theta$, the drift is positive (pushing up). This creates a restoring force!

- **Drift**: $\mu(x,t) = \kappa(\theta - x)$ (pulls toward $\theta$ with strength $\kappa$)
- **Diffusion**: $\sigma(x,t) = \sigma$ (constant randomness, doesn't depend on level)
- **Generator**: $\mathcal L = \kappa(\theta - x)\frac{\partial}{\partial x} + \frac{1}{2}\sigma^2\frac{\partial^2}{\partial x^2}$

🎯 **Financial Application**: Perfect for modeling interest rates in the Vasicek model! Consider the 10-year Treasury yield: when it spikes to 5.5% but the long-term historical mean is 4.0%, we expect mean reversion. Using parameters $\kappa = 0.15$ (15% mean reversion per year), $\theta = 0.04$ (4% long-term mean), and $\sigma = 0.01$ (1% annual volatility), we can price interest rate derivatives. If the current rate is 5.5%, the drift is $0.15 \times (0.04 - 0.055) = -0.00225$ per year—a downward pull of 22.5 basis points annually! This mean reversion makes long-dated options less valuable than they would be under GBM.

**c) Square-root (CIR) process**: $dY_t = \kappa(\theta - Y_t) dt + \sigma\sqrt{Y_t} dW_t^{\mathbb Q}$

This is mean-reverting like (b), but the randomness depends on the current level—when $Y_t$ is small, there's less randomness. Why does this matter? Because it prevents interest rates from going negative! When the rate approaches zero, the $\sqrt{Y_t}$ term shrinks the volatility to zero, creating a natural "reflecting boundary" at zero.

- **Drift**: $\mu(y,t) = \kappa(\theta - y)$ (mean-reverting, same as OU)
- **Diffusion**: $\sigma(y,t) = \sigma\sqrt{y}$ (volatility proportional to square root of level)
- **Generator**: $\mathcal L = \kappa(\theta - y)\frac{\partial}{\partial y} + \frac{1}{2}\sigma^2 y\frac{\partial^2}{\partial y^2}$

🎯 **Financial Application**: This is the famous Cox-Ingersoll-Ross (CIR) model for interest rates! Consider the Fed Funds rate during normal times: with $\kappa = 0.25$ (quarterly mean reversion), $\theta = 0.03$ (3% long-term mean), and $\sigma = 0.15$. When the rate is at 1%, the instantaneous volatility is $\sigma\sqrt{y} = 0.15\sqrt{0.01} = 0.015$ (1.5%). But when the rate rises to 4%, the volatility increases to $0.15\sqrt{0.04} = 0.03$ (3%). This "volatility smile" matches empirical observations—higher rates exhibit higher volatility. The square-root diffusion appears in the generator as the coefficient $y$ on the second derivative, making the PDE more challenging to solve than the OU case, but ensuring non-negative rates without artificial truncation.

**d) Geometric Brownian motion with dividends**: $dS_t = (r-q)S_t dt + \sigma S_t dW_t^{\mathbb Q}$

This is our familiar stock price model from Black-Scholes, but now the stock pays continuous dividends at rate $q$. Why does this matter? Because dividends reduce the growth rate! When a company pays dividends, the stock price drops by approximately the dividend amount, creating a "leak" in the price growth.

- **Drift**: $\mu(S,t) = (r-q)S$ (grows at risk-free rate minus dividend yield)
- **Diffusion**: $\sigma(S,t) = \sigma S$ (volatility proportional to price, just like regular GBM)
- **Generator**: $\mathcal L = (r-q)S\frac{\partial}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2}{\partial S^2}$

🎯 **Financial Application**: This models dividend-paying stocks like Johnson & Johnson (JNJ) with a 2.8% annual dividend yield. Consider pricing a 6-month call option on JNJ trading at USD 160 with $r = 0.05$, $q = 0.028$, $\sigma = 0.18$, and strike $K = 165$. The effective growth rate is $(r-q) = 0.022$ (2.2%) instead of 5%. Over 6 months, this reduces the expected stock price from $160e^{0.05 \times 0.5} = 164.04$ (no dividends) to $160e^{0.022 \times 0.5} = 161.77$ (with dividends). This USD 2.27 reduction in expected price directly decreases the call value! The generator's $S^2$ coefficient on the second derivative makes this a variable-coefficient PDE that can often be transformed into the heat equation via the log-transformation $x = \ln S$.

**Why This Matters: The Four Personalities**

Each generator tells a different story about how the process behaves. Let's compare them:

- **Arithmetic BM**: "I drift at constant speed with constant randomness—my future is symmetric around my current value plus drift"
- **OU Process**: "I'm pulled toward equilibrium like a spring—mean reversion dominates for long horizons"  
- **CIR Process**: "I'm pulled toward equilibrium AND my randomness shrinks near zero—I can't go negative!"
- **GBM with dividends**: "I grow exponentially but dividends leak value away—my percentage volatility stays constant"

The beauty of the generator is that it captures all this behavior in a single operator that we can apply to *any* function to see how it evolves! This is what makes Feynman-Kac so powerful—one formula works for all these different processes.

⚠️ **Common Mistake**: Students often forget that for GBM with dividends, it's the *effective* drift $(r-q)$ that appears in the generator under the risk-neutral measure, not the real-world drift. This is crucial for correct option pricing!

**🔗 Cross-References**: See [Ornstein-Uhlenbeck process](../chapters/ch10_stochastic_differential_equations.md#the-ornstein-uhlenbeck-process) (Ch 10), [CIR model](../chapters/ch10_stochastic_differential_equations.md#the-cox-ingersoll-ross-cir-process) (Ch 10), and [dividend yield adjustments](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-2-2-extensions-in-scope) (Ch 16.2.2).

---

<a id="exercise-16-6"></a>
### Exercise 16.6: Inhomogeneous Feynman-Kac
**Difficulty**: ★★☆

**The Problem**: What happens when a derivative doesn't just pay at maturity, but continuously drips cash flows along the way? How do we value such instruments? Think about dividend-paying stocks, coupon bonds, or exotic structured products that make periodic payments.

**Given**: Derivative paying continuous cash flow at rate $f(S,t) = qS$

**Solution**:

This problem introduces us to a more realistic scenario—what happens when our derivative pays continuous cash flows? So far, we've dealt with simple terminal payoffs like $\max(S_T - K, 0)$, but many real-world derivatives are more complex. A dividend-paying stock continuously pays dividends. A bond continuously accrues and pays coupons. Some structured products make running payments based on the underlying price. The Feynman-Kac theorem extends beautifully to handle these cases through the **inhomogeneous** version (FK_002)!

**Part (a): Write the inhomogeneous PDE**

Let's start with the standard Black-Scholes setup, but now our derivative pays continuous cash flows. The key question is: how do we account for these cash flows in our PDE? Well, think about it economically—if you're receiving cash at rate $f(S,t)$ per unit time, this is like adding a "source term" to your wealth. We need to include this in our pricing equation!

For Black-Scholes with continuous dividend yield $q$, we start with the generator:

$$\mathcal L = (r-q)S\frac{\partial}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2}{\partial S^2}$$

Notice that the drift is already $(r-q)$ because dividends reduce the stock's growth rate. Now, the inhomogeneous PDE becomes:

$$\frac{\partial u}{\partial t} + \mathcal Lu - ru + f = 0$$

Here's where it gets interesting! Substituting $f(S,t) = qS$ (the continuous cash flow rate we receive):

$$\frac{\partial u}{\partial t} + (r-q)S\frac{\partial u}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 u}{\partial S^2} - ru + qS = 0$$

with terminal condition $u(S,T) = g(S)$.

💡 **Key Intuition**: The extra term $+qS$ represents the continuous cash flow we receive. It's like having a faucet that drips money at rate $qS$ per unit time! When $S = 100$ and $q = 0.02$ (2% dividend yield), we're receiving USD 2 per year continuously. This adds value to our position, which is why we add (not subtract) this term in the PDE.

**Part (b): Write the FK representation**

From Section 16.1.5, the inhomogeneous Feynman-Kac representation (FK_002) is—brace yourself, it's a mouthful:

$$u(x,t) = \mathbb E\left[\exp\left(-\int_t^T c(X_s,s)ds\right)g(X_T) + \int_t^T \exp\left(-\int_t^s c(X_r,r)dr\right)f(X_s,s)ds \bigg| X_t=x\right]$$

What's happening here? We have two terms: the first is the familiar discounted terminal payoff, and the second is the present value of all intermediate cash flows. With $c = r$ (discount rate) and $f(S,t) = qS$ (cash flow rate), this simplifies to:

$$u(S,t) = \mathbb E^{\mathbb Q}\left[e^{-r(T-t)}g(S_T) + \int_t^T e^{-r(s-t)}qS_s ds \bigg| S_t = S\right]$$

The beauty of this formula is that it tells us exactly how to compute the value: simulate many paths of $S_t$, compute the terminal payoff plus all the intermediate cash flows, discount everything back to today, and average. That's Monte Carlo pricing in a nutshell!

**Part (c): Interpret the running integral term**

Let's dissect the running integral $\int_t^T e^{-r(s-t)}qS_s ds$ piece by piece. This is the **present value of all continuous cash flows** received between time $t$ and maturity $T$. Here's what each component means:

- **$qS_s$**: At time $s$, we receive cash flow proportional to the stock price. If $S_s = 150$ and $q = 0.02$, we get USD 3 per year at that instant.
- **$e^{-r(s-t)}$**: We discount this cash flow back to time $t$ using the risk-free rate. A dollar received at time $s$ is worth $e^{-r(s-t)}$ dollars at time $t$.
- **$\int_t^T$**: We sum up (integrate) all these discounted cash flows over the entire period from $t$ to maturity $T$.

🎯 **Financial Application**: This is exactly what happens with dividend-paying stocks! Consider holding MSFT stock (current price USD 380, dividend yield $q = 0.75\\%$) for 1 year with $r = 5\\%$. You'll receive approximately $380 \times 0.0075 = 2.85$ per year in dividends. If we assume constant stock price (for simplicity), the present value of these dividends over 1 year is approximately:

$$\int_0^1 e^{-0.05s} \times 2.85 \ ds = 2.85 \times \frac{1 - e^{-0.05}}{0.05} \approx 2.78$$

So the dividend stream is worth about USD 2.78 in present value terms. Of course, in reality $S_s$ fluctuates randomly, which is why we need the expectation in the Feynman-Kac formula!

**Part (d): Impact of $q \gt 0$ on call price**

This is a crucial insight that often surprises beginners! A positive dividend yield $q \gt 0$ **reduces** the call price compared to no dividends. But wait—doesn't the dividend add value? Yes, but not to the call option holder! Here's why:

**The Economic Story**:
When a stock pays dividends, the stock price drops by approximately the dividend amount on the ex-dividend date. Think about it: if Microsoft is trading at USD 380 and pays a USD 2 dividend, the stock opens at approximately USD 378 after going ex-dividend. The dividend doesn't just magically add value—it's extracted from the stock price! This means:

1. **Lower expected growth**: Under the risk-neutral measure, the stock grows at rate $(r-q)$ instead of $r$, so $S_T$ is lower on average
2. **Lower probability of finishing ITM**: Reduced growth means lower probability that $S_T \gt K$ at expiration
3. **Lower expected payoff**: Even when ITM, the payoff $\max(S_T - K, 0)$ is smaller because $S_T$ is smaller

**The Mathematical Story**:
The dividend yield acts like a "leak" in the stock price. Instead of growing at rate $r$ under ℚ, it grows at rate $(r-q)$. This directly reduces the expected terminal stock price:

$$\mathbb E^{\mathbb Q}[S_T | S_t = S] = Se^{(r-q)(T-t)}$$

The smaller expected terminal price translates directly into a lower call value.

**Real-World Example with Numbers**:
Let's price a 6-month ATM call on two otherwise identical stocks at USD 100, with $r = 5\\%$, $\sigma = 25\\%$, $K = 100$:

- **Stock A (no dividends, $q = 0$)**: Expected price in 6 months = $100e^{0.05 \times 0.5} = 102.53$, call price ≈ USD 8.26
- **Stock B (2% dividend yield, $q = 0.02$)**: Expected price in 6 months = $100e^{0.03 \times 0.5} = 101.51$, call price ≈ USD 7.68

The dividend reduces the call value by about USD 0.58 (7%)! This is why options on high-dividend stocks like utilities (3-4% yields) are typically cheaper than options on growth stocks with similar volatility but no dividends.

⚠️ **Common Mistake**: Students sometimes think "dividends add value, so call options should be more valuable." But dividends only add value if you *own the stock*! Call option holders don't receive dividends—they only get the stock if they exercise. The dividend leak makes calls less valuable but puts *more* valuable (by put-call parity).

**🔗 Cross-References**: See [dividend adjustments in Black-Scholes](../chapters/ch11_black_scholes_model_via_replication.md#dividends-carry-and-forwards-blackscholesmerton-an) (Ch 11), [put-call parity (incl. dividend adjustments)](../chapters/ch11_black_scholes_model_via_replication.md#verification-put-call-parity) (Ch 11), and [dividends and early exercise](../chapters/ch13_american_options_early_exercise.md#section-13-6-dividends-and-early-exercise) (Ch 13.6).

---

<a id="exercise-16-7"></a>
### Exercise 16.7: Why All Three Methods Agree
**Difficulty**: ★★☆

**The Problem**: We've now seen three completely different ways to price derivatives: (1) building replicating portfolios, (2) solving PDEs, and (3) computing risk-neutral expectations. Why do they all give the same answer? Is this just a coincidence, or is there deep mathematical structure connecting them?

**Solution**:

This is one of the most beautiful results in quantitative finance! Let's understand why three completely different approaches—replication, PDEs, and risk-neutral pricing—all give the same answer. It's like discovering that three different paths up a mountain all lead to the same peak. But there's no coincidence here—these methods are fundamentally linked by no-arbitrage principles and powerful mathematical theorems.

**The Three Approaches: A Family Reunion**

Think of these three methods as three siblings who all inherited the same mathematical DNA from their common ancestor: no-arbitrage pricing. Each has their own personality, but they're fundamentally connected. Let's see how!

**1. Replication ⟺ PDE: The Practical Sibling**

The hedging argument *derives* the Black-Scholes PDE! This is where it all started historically. Here's how we connect them:

- **Replication says**: "I can build a dynamic portfolio $\Pi = V - \Delta S$ that perfectly replicates the option"
- **To eliminate risk**: We choose $\Delta = \frac{\partial V}{\partial S}$ so that the random terms cancel in $d\Pi$
- **No arbitrage says**: This risk-free portfolio must earn the risk-free rate: $d\Pi = r\Pi dt$
- **PDE emerges**: Applying Itô's lemma and the no-arbitrage condition forces $V$ to satisfy the Black-Scholes PDE!

💡 **Key Insight**: Replication is like a construction manual—it tells us exactly how to build the option using stocks and bonds. The PDE is like the blueprint—it tells us what the finished product must look like. They're the same thing viewed from different angles! The hedge ratio $\Delta$ isn't just a Greek—it's literally the number of shares in your replicating portfolio.

**2. PDE ⟺ Risk-Neutral: The Mathematical Sibling**

The Feynman-Kac theorem (FK_001) is the star of this connection—it's the magical bridge between two completely different mathematical worlds:

- **PDE says**: "Solve this differential equation $\frac{\partial V}{\partial t} + \mathcal LV - rV = 0$ with terminal condition $V(S,T) = g(S)$"
- **Risk-neutral says**: "Compute this expectation $V(S,t) = \mathbb E^{\mathbb Q}[e^{-r(T-t)}g(S_T) | S_t = S]$"
- **Feynman-Kac says**: "These are *exactly* the same thing!"

This is the most profound connection—it shows that solving a deterministic PDE is mathematically equivalent to computing a probabilistic expectation under the risk-neutral measure. Why is this powerful? Because you can choose whichever method is easier for your problem! Simple payoffs might have closed-form PDE solutions (like Black-Scholes formula). Complex path-dependent payoffs might be easier to price via Monte Carlo simulation (risk-neutral expectation).

**3. Risk-Neutral ⟺ Replication: The Economic Sibling**

The Fundamental Theorem of Asset Pricing (FTAP) closes the loop and makes this connection:

- **Risk-neutral pricing says**: "Price under the measure ℚ that makes discounted prices $e^{-rt}S_t$ martingales"
- **Replication says**: "Build a self-financing portfolio that eliminates all risk"
- **FTAP says**: "No arbitrage ⟺ existence of equivalent martingale measure ℚ ⟺ unique pricing by replication"

Here's the beautiful logic: If you can replicate an option perfectly (no arbitrage), then there's only one fair price—the cost of the replicating portfolio. This uniqueness means there must exist a special probability measure ℚ under which all prices are fair when discounted. That measure is exactly the risk-neutral measure!

**The Bridging Tools**:

- **Hedging**: Links replication to PDE (the construction manual becomes the blueprint)
- **Feynman-Kac**: Links PDE to risk-neutral pricing (the equation becomes the expectation)
- **FTAP**: Links risk-neutral pricing to no-arbitrage (the measure exists because markets are efficient)

**The Beautiful Diagram**:

```
                    FEYNMAN-KAC THEOREM
                           ↕
    [PDE Approach] ←→ [Risk-Neutral Pricing]
         ↕                      ↕
         |                      |
    Delta Hedge          Martingale Property
         |                      |
         ↕                      ↕
    [Replication Approach] ←→  No-arbitrage
           ↕                      ↕
           └─────── FTAP ─────────┘
```

**Why This Matters: The Trinity Check**

When all three methods give the same answer, you gain tremendous confidence. It's like having three independent witnesses all telling the same story—you know you're on the right track! Specifically:

1. **Your model is internally consistent**: The mathematical structure holds together
2. **Your implementation is correct**: No coding bugs or numerical errors
3. **Your understanding is sound**: You grasp the deep connections

🎯 **Practical Wisdom**: Professional quants always cross-check using multiple methods! Here's a real-world workflow:

**Example**: Pricing a 1-year European call on AAPL at USD 150, strike USD 155, $\sigma = 28\\%$, $r = 5\\%$, $q = 0.5\\%$

1. **Black-Scholes formula** (closed-form): $C = 17.44$ → Instant answer, but only works for vanilla options
2. **Monte Carlo simulation** (50,000 paths): $C = 17.43 \pm 0.15$ → Flexible but slower, works for any payoff  
3. **Finite difference PDE** (grid solution): $C = 17.45$ → Accurate but setup is complex

All three agree within numerical precision! ✅ This gives us confidence to trade.

**But what if they disagree?** Say Monte Carlo gives USD 14.20 instead. Red flag! Something is wrong:
- Did you use the wrong measure (ℙ instead of ℚ)?
- Did you forget to discount the payoff?
- Did you use $\mu = 12\\%$ instead of $r = 5\\%$ for the drift?
- Are you comparing apples to oranges (American vs. European)?

**The Deep Truth**:

All three approaches represent the same mathematical object—the arbitrage-free option value—from different perspectives. They're like three different views of the same mountain:

- **Replication**: The engineering view → "How do I build this?"
- **PDE**: The analytical view → "What equation does this satisfy?"
- **Risk-Neutral**: The probabilistic view → "What's the expected payoff under ℚ?"

When they disagree, it indicates a fundamental problem:
- Implementation error (most common!)
- Model mismatch (wrong parameters, wrong assumptions)
- Violation of no-arbitrage (market inefficiency or model breakdown)
- Numerical precision issues (finite differences, discretization errors)

This is why understanding these connections is so powerful—it gives you multiple ways to validate your work and catch errors before they become expensive trading losses!

⚠️ **Common Mistake**: Students sometimes implement one method, get an answer, and move on. Professionals always cross-check! If your Monte Carlo disagrees with Black-Scholes for a vanilla call, you have a bug. Fix it before pricing exotic options where you have no closed form to check against.

**🔗 Cross-References**: See [Feynman-Kac theorem](../chapters/ch16_feynman_kac_computational_pricing.md#the-feynman-kac-theorem-financial-version) (Ch 16.1), [FTAP](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-3-fundamental-theorems-of-asset-pricing-discrete-and) (Ch 15.3), [Black-Scholes PDE derivation](../chapters/ch11_black_scholes_model_via_replication.md#section-11-4-deriving-the-black-scholes-pde) (Ch 11.4), and [validation playbook](../chapters/ch17_finite_difference_methods_advanced_monte_carlo.md#step-5-validation-and-cross-checking) (Ch 17).

---

<a id="exercise-16-8"></a>
### Exercise 16.8: Put-Call Parity via Feynman-Kac
**Difficulty**: ★★☆

**The Problem**: Put-call parity is often presented as an empirical relationship or an arbitrage argument. But can we prove it rigorously using the Feynman-Kac theorem? What does the risk-neutral measure reveal about this fundamental relationship?

**Solution**:

Put-call parity is one of the most fundamental relationships in options pricing—it's like a conservation law in physics. The total value of certain option combinations must equal the value of the underlying position, or arbitrage opportunities arise! Let's prove this using the Feynman-Kac theorem to see how elegantly the risk-neutral framework delivers this result.

**Statement**: For European options with same strike $K$ and maturity $T$:

$$C(S,t) - P(S,t) = S - Ke^{-r(T-t)}$$

**The Intuition Before the Math**: 
Think of this as a portfolio strategy. If you buy a call and sell a put with the same strike and maturity, what have you really created? You're essentially creating a synthetic forward contract! Here's why:

- **If $S_T \gt K$**: Call pays $S_T - K$, put expires worthless → Net payoff = $S_T - K$
- **If $S_T \lt K$**: Call expires worthless, you pay $K - S_T$ on the short put → Net payoff = $-(K - S_T) = S_T - K$

Either way, you end up with $S_T - K$ at maturity. That's exactly the payoff of buying the stock at price $K$! The left side (call minus put) is this synthetic position, and the right side is its fair value today.

**Proof using Feynman-Kac**:

Now let's see how the Feynman-Kac theorem makes this rigorous. We'll work through this step by step.

**Step 1**: Express both options using Feynman-Kac under risk-neutral measure ℚ:

$$C(S,t) = e^{-r(T-t)}\mathbb E^{\mathbb Q}[\max(S_T - K, 0) | S_t = S]$$

$$P(S,t) = e^{-r(T-t)}\mathbb E^{\mathbb Q}[\max(K - S_T, 0) | S_t = S]$$

These are just the standard risk-neutral pricing formulas—discount the expected payoff under ℚ.

**Step 2**: Consider the difference (this is the key trick!):

$$C(S,t) - P(S,t) = e^{-r(T-t)}\mathbb E^{\mathbb Q}[\max(S_T - K, 0) - \max(K - S_T, 0) | S_t = S]$$

We can combine them because expectation is linear. Now we need to simplify what's inside the expectation.

**Step 3**: Use the beautiful algebraic identity $\max(a, 0) - \max(-a, 0) = a$:

$$\max(S_T - K, 0) - \max(K - S_T, 0) = S_T - K$$

Let's verify this identity by considering both cases:
- **If $S_T \geq K$**: LHS = $(S_T - K) - 0 = S_T - K$ = RHS ✓
- **If $S_T \lt K$**: LHS = $0 - (K - S_T) = S_T - K$ = RHS ✓

💡 **Key Insight**: This identity is the algebraic heart of put-call parity! It says that the difference between a call and put payoff is exactly the forward payoff $S_T - K$, regardless of where the stock ends up. This is why long call + short put = synthetic long forward!

**Step 4**: Apply the martingale property under ℚ:

$$C(S,t) - P(S,t) = e^{-r(T-t)}\mathbb E^{\mathbb Q}[S_T - K | S_t = S]$$

$$= e^{-r(T-t)}(\mathbb E^{\mathbb Q}[S_T | S_t = S] - K)$$

Now comes the crucial step—computing $\mathbb E^{\mathbb Q}[S_T | S_t = S]$ (assuming no dividends, $q=0$):

$$= e^{-r(T-t)}(S_t e^{r(T-t)} - K) \quad \text{(martingale property)}$$

$$= S_t - Ke^{-r(T-t)}$$

Done! We've proven put-call parity using just the Feynman-Kac representation and the martingale property of the risk-neutral measure.

**The Magic of the Martingale Property**:

The crucial step is $\mathbb E^{\mathbb Q}[S_T | S_t = S] = S_t e^{r(T-t)}$. Why does this hold? Because $e^{-rt}S_t$ is a martingale under ℚ (this is what makes ℚ the risk-neutral measure!), which means:

$$\mathbb E^{\mathbb Q}[e^{-rT}S_T | \mathcal F_t] = e^{-rt}S_t$$

Rearranging: $\mathbb E^{\mathbb Q}[S_T | \mathcal F_t] = S_t e^{r(T-t)}$. This says the expected future stock price under ℚ grows at the risk-free rate—that's the essence of risk-neutral pricing (when $q=0$)!

**With continuous dividends ($q \gt 0$ )**:
Under ℚ, $e^{-(r-q)t}S_t$ is a martingale, so $\mathbb E^{\mathbb Q}[S_T | S_t] = S_t e^{(r-q)(T-t)}$. The parity becomes

$$C - P = S e^{-q(T-t)} - K e^{-r(T-t)}.$$

The same Feynman-Kac steps apply with $q$ carried through.

**Why This Matters: Theory Meets Practice**

This proof shows that put-call parity isn't just a clever trick—it's a fundamental consequence of the risk-neutral pricing framework. The Feynman-Kac theorem connects the probabilistic expectation to the deterministic relationship, revealing the deep mathematical structure underlying options pricing.

🎯 **Practical Application**: Traders use this relationship constantly! Here are real-world applications:

**1. Arbitrage Detection**:
If market prices violate put-call parity, there's a risk-free profit opportunity! For example, if you observe:
- AAPL stock at USD 150
- 3-month USD 155 call at USD 6.50
- 3-month USD 155 put at USD 10.20
- Risk-free rate $r = 5\\%$

Check: $C - P = 6.50 - 10.20 = -3.70$ vs. $S - Ke^{-rT} = 150 - 155e^{-0.05 \times 0.25} = 150 - 153.07 = -3.07$

These don't match! ($-3.70$ vs. $-3.07$ ). Since $C-P$ is too low relative to $S - Ke^{-rT}$ (i.e., the options combo is underpriced relative to the stock-minus-bond combo), we arbitrage by longing the cheap side (options combo) and shorting the expensive side (stock-minus-bond combo):
- Buy call, sell put
- Short one share of stock
- Buy the risk-free bond with face value $K$ (pay $Ke^{-rT}$ today)

Initial cash flow: $-C + P + S - Ke^{-rT} = 0.63$ received today. Terminal payoff is 0 in all states:
- If $S_T \gt K$: $(S_T - K) - 0 - S_T + K = 0$
- If $S_T \lt K$: $0 - (K - S_T) - S_T + K = 0$

You lock in USD 0.63 risk-free today with zero exposure at maturity.

**2. Synthetic Positions**:
Create calls from puts when puts are cheaper, or vice versa:
- **Synthetic call**: Buy stock, buy put, lend $Ke^{-rT}$ → Acts like a call
- **Synthetic put**: Short stock, buy call, borrow $Ke^{-rT}$ → Acts like a put

Market makers use this constantly to provide liquidity without taking inventory risk.

**3. Model Validation**:
Any pricing model must satisfy put-call parity! If your Monte Carlo simulation prices a call at USD 10 and a put at USD 5, but $S - Ke^{-rT} = 6$, you have a bug. This is a sanity check that catches many implementation errors.

The beauty is that this relationship holds *regardless* of the specific model for $S_t$—whether it's GBM, jump diffusion, stochastic volatility, or any other process—as long as we're pricing under the risk-neutral measure ℚ and markets are complete!

⚠️ **Common Mistake**: Students sometimes try to apply put-call parity to American options. It doesn't work! American options can be exercised early, breaking the relationship. The correct inequality for American options is $S - K \leq C_{\text{Am}} - P_{\text{Am}} \leq S - Ke^{-rT}$.

**🔗 Cross-References**: See [put-call parity in Black-Scholes](../chapters/ch11_black_scholes_model_via_replication.md#verification-put-call-parity) (Ch 11), [martingale property under ℚ](../chapters/ch06_martingales_fair_games.md#martingale-property-under-risk-neutral-measure) (Ch 6.4), and [arbitrage opportunities](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-1-arbitrage-notions-and-no-arbitrage-conditions) (Ch 15.1).

---

<a id="exercise-16-9"></a>
### Exercise 16.9: Variance and Confidence Intervals
**Difficulty**: ★★☆

**The Problem**: You've run a Monte Carlo simulation with 10,000 paths to price an option. Your estimate is USD 10.45 with sample standard deviation 14.30. But how confident should you be in this estimate? What if you need higher precision—how many more simulations would you need to run? And could variance reduction techniques help?

**Given**: $N = 10,000$, $\bar{C} = 10.45$, $\hat{\sigma} = 14.30$

**Solution**:

This problem teaches us about the practical realities of Monte Carlo pricing. We need to understand not just how to compute confidence intervals, but also the computational cost of achieving high accuracy. The key insight: precision improves only with the *square root* of the number of simulations—meaning you need 100× more paths to get 10× better accuracy! Let's work through this step by step and see why variance reduction is crucial.

**Part (a): Compute SE and 95% CI**

First, let's compute the standard error (SE). This tells us how much our sample mean $\bar{C}$ varies around the true option price. Think of it as the "uncertainty in our estimate."

**Standard Error** (MC_002):

$$SE = \frac{\hat{\sigma}}{\sqrt{N}} = \frac{14.30}{\sqrt{10,000}} = \frac{14.30}{100} = 0.143$$

Notice that the SE is much smaller than the sample standard deviation $\hat{\sigma} = 14.30$! Why? Because even though individual option payoffs are highly variable (some paths end deep ITM, others expire worthless), when we average 10,000 paths, the errors tend to cancel out.

Now for the 95% confidence interval. We use the factor 1.96 because approximately 95% of the probability mass of a standard normal distribution lies within $\pm 1.96$ standard deviations of the mean (by the Central Limit Theorem).

**95% Confidence Interval**:

$$CI = \bar{C} \pm 1.96 \times SE = 10.45 \pm 1.96 \times 0.143 = 10.45 \pm 0.28$$

So the 95% CI is $[10.17, 10.73]$.

💡 **Interpretation**: We're 95% confident that the true option price lies between USD 10.17 and USD 10.73. The width of this interval (about USD 0.56) tells us our uncertainty. If we ran this simulation again with different random numbers, we'd get a different estimate—but 95% of the time, it would fall in this range.

**What does this mean for trading?** If the market price is USD 10.50, it's well within our confidence interval—the option seems fairly priced. But if the market price is USD 9.80, that's outside our CI, suggesting either (1) the option is mispriced, (2) our model parameters are wrong, or (3) we just got unlucky with our random draws. This is why traders pay attention to confidence intervals!

**Part (b): Solve for N that yields SE = 0.01**

Now let's see how many simulations we need for much higher accuracy. We want $SE = 0.01$, so:

$$\frac{\hat{\sigma}}{\sqrt{N}} = 0.01$$

$$\sqrt{N} = \frac{\hat{\sigma}}{0.01} = \frac{14.30}{0.01} = 1,430$$

$$N = (1,430)^2 = 2,044,900$$

**That's over 2 million simulations!** To improve our accuracy from $14.3$ cents to $1$ cent (about 14× better), we need 204× more simulations! This is the square-root curse.

**With 4× variance reduction**:
This is where variance reduction techniques become crucial! If we can reduce the variance by a factor of 4, then $\hat{\sigma}_{new} = \frac{\hat{\sigma}}{2} = 7.15$.

For $SE = 0.01$:

$$N = \left(\frac{7.15}{0.01}\right)^2 = (715)^2 = 511,225$$

**Only about 500k simulations—a 4× speedup!**

**The Power of Variance Reduction**:

Let's compare the computational cost:

| Method | Simulations Needed | Speedup |
|--------|-------------------|---------|
| Standard MC | 2,044,900 | 1× |
| With 4× variance reduction | 511,225 | 4× |

🎯 **Practical Implications**: 
- **Without variance reduction**: Achieving 1% accuracy requires over 2 million simulations—that's expensive!
- **With variance reduction**: We need only ~500k simulations for the same accuracy
- **The bottom line**: Variance reduction gives us a 4× speedup, which means 4× faster pricing or 4× more accurate results in the same time

**Real-World Context**:

In practice, this is why variance reduction techniques are essential:
- **Antithetic variates**: Easy to implement, typically 2-4× speedup
- **Control variates**: More complex but can achieve 10-50× speedup
- **Combined techniques**: Can achieve 100×+ speedup

Without these techniques, Monte Carlo pricing would be too slow for practical use. With them, it becomes a powerful and flexible pricing method that can handle complex payoffs that have no closed-form solution.

**Key Takeaway**: The square-root relationship $SE \propto 1/\sqrt{N}$ is both a curse and a call to action:
- **The curse**: Brute-force MC converges slowly—10× better accuracy needs 100× more work
- **The solution**: Variance reduction achieves same accuracy with far fewer simulations
- **The practical reality**: Professional implementations routinely achieve 50-100× variance reduction

⚠️ **Common Mistake**: Students often think "I'll just run more simulations." But time is money! If standard MC takes 3 minutes and you need real-time pricing, you're stuck. Learning variance reduction isn't optional—it's essential.

**🔗 Cross-References**: See [Monte Carlo methods](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-minimal-monte-carlo-pricing) (Ch 16.3), [variance reduction techniques](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques) (Ch 16.3.2), and [control variates](../chapters/ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques) (Ch 16.3.2).

---

**Next**: Continue to [Part C: Exercises 16.10-16.15 →](ch16_solutions_c.md) for computational problems, or [Part D: Exercises 16.16-16.20 →](ch16_solutions_d.md) for advanced problems.
