# Chapter 14 Solutions: Part E - Applications to Option Pricing

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (This file - Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.13: European Call—Two Methods Agreement ⭐⭐](#exercise-14-13)
- [Exercise 14.14: Digital (Binary) Option ⭐⭐](#exercise-14-14)
- [Exercise 14.15: Path-Dependent Option—Asian Call ⭐⭐⭐](#exercise-14-15)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 5 - APPLICATION (Option Pricing)

```
14.1→...→14.10 → 14.11→14.12 → [14.13→14.14→14.15] → 14.16→14.17 → 14.18→14.19→14.20
 Theory Complete   Validity        👉 YOU ARE HERE      Extensions      Implementation
```

**What you've learned**: Complete Girsanov theory and validity conditions (Parts A-D)  
**What you're learning**: SEEING THEORY IN ACTION - pricing real derivatives  
**What's next**: Advanced extensions (Part F) and coding (Part G)

🎯 **Reward**: This is where theory meets practice - exciting applications!  
💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## **PART E: Applications to Option Pricing (Exercises 14.13-14.15)**

<a id="exercise-14-13"></a>
### Exercise 14.13: European Call—Two Methods Agreement ⭐⭐

📚 **Prerequisites**: [Exercise 14.9: Market price of risk](ch14_solutions_c.md#exercise-14-9) | [Exercise 14.11: Novikov condition](ch14_solutions_d.md#exercise-14-11)

**This exercise builds toward**: [Exercise 14.14: Digital options](#exercise-14-14) | [Exercise 14.18: Monte Carlo implementation](ch14_solutions_g.md#exercise-14-18)

**Solution:**

> 💡 **The Big Picture**: This exercise demonstrates the fundamental equivalence of two approaches to option pricing: risk-neutral pricing (Method 1) and physical measure pricing with reweighting (Method 2). Both methods must give the same result, and we'll see why!

**🗺️ Two Routes to the Same Destination**

Imagine you want to travel from New York to Los Angeles by car. You have two routes:

1. **Direct Highway** (Method 1 — Risk-Neutral):
   - Take the most direct interstate, ignoring traffic and weather idealisations
   - Clean, straightforward, always the same trip
   - This is like pricing under $\mathbb{Q}$ where every asset has expected return $r$

2. **Scenic Route with GPS Corrections** (Method 2 — Reweighting):
   - Drive realistic roads with traffic and detours, but use GPS to re-weight each leg of the trip
   - The detours and the weights cancel out exactly
   - This is like pricing under $\mathbb{P}$ but reweighting each path by $Z_T$

**Both routes get you to the same destination** — that is the content of the Girsanov theorem.

**Journey Map: Two Pricing Paths**

```
START: Option Price C₀ = ?
    │
    ├─────────────────────────────┬─────────────────────────────┐
    │                             │                             │
    │ PATH 1: DIRECT FLIGHT      │ PATH 2: DRIVE WITH GPS      │
    │ (Risk-Neutral Measure)      │ (Physical + Reweighting)     │
    │                             │                             │
    ▼                             ▼                             │
┌─────────────────────────────┐ ┌─────────────────────────────┐│
│ Simulate under ℚ            │ │ Simulate under ℙ            ││
│ • Stock drift = r (5%)      │ │ • Stock drift = μ (12%)     ││
│ • Expected return lowered   │ │ • Real-world expectations   ││
│ • No reweighting needed     │ │ • Natural paths            ││
└──────────┬──────────────────┘ └──────────┬──────────────────┘│
           │                               │                    │
           ▼                               ▼                    │
┌─────────────────────────────┐ ┌─────────────────────────────┐│
│ Compute payoffs             │ │ Compute weighted payoffs    ││
│ Payoff = max(S_T - K, 0)    │ │ Weighted = payoff × Z_T     ││
│                             │ │ where Z_T = exp(-θW - ½θ²T) ││
└──────────┬──────────────────┘ └──────────┬──────────────────┘│
           │                               │                    │
           ▼                               ▼                    │
┌─────────────────────────────┐ ┌─────────────────────────────┐│
│ Discount & Average          │ │ Discount & Average          ││
│ C₀ = e⁻ʳᵀ 𝔼ℚ[payoff]       │ │ C₀ = e⁻ʳᵀ 𝔼ℙ[payoff × Z_T]  ││
└──────────┬──────────────────┘ └──────────┬──────────────────┘│
           │                               │                    │
           └───────────────┬───────────────┘                    │
                           ▼                                    │
                  ┌─────────────────┐                          │
                  │  C₀ = $10.02    │ ◄─────────────────────────┘
                  │ (SAME RESULT!)  │
                  └─────────────────┘
```

**When to Use Which Method?**

```
Decision Tree: Choosing Your Pricing Method
═══════════════════════════════════════════

Do you have access to risk-neutral simulations?
├─ YES → Use Method 1 (Risk-Neutral)
│        ✓ Simpler
│        ✓ Lower variance for ITM and near-ATM payoffs
│          (Method 2 wins for OTM with μ > r — see Variance Analysis box)
│        ✓ Standard approach
│        Example: Pricing new derivatives with known models
│
└─ NO → Consider these scenarios:
       │
       ├─ Do you have historical data only?
       │  └─ YES → Use Method 2 (Reweighting)
       │           ✓ Works with real-world paths
       │           ✓ Good for backtesting
       │           Example: "How would this option have performed?"
       │
       ├─ Are you testing model assumptions?
       │  └─ YES → Use Method 2 (Reweighting)
       │           ✓ Separates dynamics from pricing
       │           ✓ Can test different μ without resimulating
       │           Example: "What if real-world return was different?"
       │
       └─ Are you validating theoretical results?
          └─ YES → Use BOTH methods!
                   ✓ Consistency check
                   ✓ Verify implementation
                   ✓ Build confidence
                   Example: "Does my Girsanov implementation work?"

Practitioner's Rule: Method 1 for production, Method 2 for research/validation
```

**Parameters**: $S_0=100$, $K=110$, $T=1$, $r=5\\%$, $\sigma=30\\%$, $\mu=12\\%$

**(a) Method 1 (Risk-neutral pricing)**

**Step 1: Set up the risk-neutral stock process**
Under $\mathbb{Q}$, $S_T = S_0\exp((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z)$ where $Z \sim \mathcal{N}(0,1)$.

**Step 2: Apply the Black-Scholes formula**
The Black-Scholes formula for a European call is:

$$C_0 = S_0 \Phi(d_1) - Ke^{-rT} \Phi(d_2)$$

where:

$$d_1 = \frac{\ln(S_0/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$$

$$d_2 = d_1 - \sigma\sqrt{T}$$

**Step 3: Compute the parameters**

$$d_1 = \frac{\ln(100/110) + (0.05 + \frac{1}{2} \cdot 0.3^2) \cdot 1}{0.3 \cdot \sqrt{1}} = \frac{-0.09531 + 0.095}{0.3} = -0.00103$$

$$d_2 = -0.00103 - 0.3 = -0.30103$$

**Step 4: Evaluate the standard normal CDF**

$$\Phi(d_1) = \Phi(-0.00103) \approx 0.4996$$

$$\Phi(d_2) = \Phi(-0.30103) \approx 0.3817$$

**Step 5: Calculate the option price**

$$C_0 = 100 \times 0.4996 - 110 \times e^{-0.05} \times 0.3817 \approx 49.96 - 39.94 \approx 10.02$$

(Chapter §14.5.2A reports `$10.0201` from the closed-form calculation; this matches.)

**Step 6: Interpret the result**
The call option is worth USD 10.02. This makes sense because:
- The stock is currently at USD 100
- The strike price is USD 110 (out-of-the-money)
- The option has 1 year to expiration
- The volatility is 30% (moderate)

🎯 **Financial insight**: Method 1 uses the risk-neutral measure where the stock has expected return $r$ (the risk-free rate). This allows us to discount the expected payoff at the risk-free rate, which is the standard approach in option pricing.

**(b) Method 2 (Physical measure with reweighting)**

**Step 1: Set up the physical measure stock process**
Under $\mathbb{P}$, $S_T = S_0\exp((\mu - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z)$ and:

$$Z_T = \exp(-\theta\sqrt{T}Z - \frac{1}{2}\theta^2 T)$$

**Step 2: Calculate the market price of risk**
where $\theta = \frac{\mu-r}{\sigma} = \frac{0.12-0.05}{0.3} = \frac{0.07}{0.3} \approx 0.2333$.

**Step 3: Apply the change-of-measure formula**
The price is:

$$C_0 = e^{-rT}\mathbb{E}^{\mathbb{P}}[(S_T - K)^+ Z_T]$$

**Step 4: Expand the expectation**

$$
\begin{aligned}
C_0 = e^{-rT} \mathbb{E}^{\mathbb{P}} \Big[ &\big(S_0\exp((\mu - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T} Z) - K\big)^+ \\
&\cdot \exp(-\theta\sqrt{T} Z - \tfrac{1}{2}\theta^2 T)\Big]
\end{aligned}
$$

**Step 5: Reduce to the risk-neutral integral**
Recall $\theta = (\mu - r)/\sigma$, so $\mu - \tfrac{1}{2}\sigma^2 = r - \tfrac{1}{2}\sigma^2 + \sigma\theta$. On the event $\{S_T \gt K\}$ the integrand becomes

$$\big(S_0 e^{(r - \tfrac{1}{2}\sigma^2)T + \sigma\sqrt{T} Z + \sigma\theta T} - K\big) e^{-\theta\sqrt{T} Z - \tfrac{1}{2}\theta^2 T}.$$

In the $K$-term the exponent in $Z$ is just $-\theta\sqrt{T} Z$, so substitute $\tilde Z = Z + \theta\sqrt{T}$; under $\mathbb P$, $\tilde Z\sim\mathcal N(\theta\sqrt T,1)$ but the density factor $\exp(-\theta\sqrt T \cdot Z - \tfrac12\theta^2T)$ converts it to $\tilde Z\sim\mathcal N(0,1)$. In the $S_T$-term the same substitution cancels both $\sigma\theta T$ and the density. Either way the integrand becomes the standard $\mathbb Q$-integrand $\big(S_0 e^{(r-\tfrac12\sigma^2)T + \sigma\sqrt T \cdot \tilde Z} - K\big)^+$ against the $\mathcal N(0,1)$ density of $\tilde Z$ — exactly the Black–Scholes integral.

**Step 6: Verify the result**
**Analytical verification**: The integral equals:

$$C_0 = S_0 \Phi(d_1) - Ke^{-rT} \Phi(d_2)$$

where $d_1$ and $d_2$ are the same as in Method 1, giving the same result: **USD 10.02**.

**Step 7: Why both methods give the same result**
Both methods are mathematically equivalent because:
- Method 1: Changes the probability measure to make the stock have expected return $r$
- Method 2: Keeps the physical measure but reweights outcomes to remove the risk premium
- The reweighting factor $Z_T$ exactly compensates for the difference between $\mu$ and $r$

🎯 **Financial insight**: This equivalence is fundamental to option pricing theory! It shows that we can price options using either the risk-neutral measure or the physical measure with proper reweighting. Both approaches must give the same result, which is a consistency check on our pricing framework.

> 🎯 **Practitioner lens**: On a trading desk, Method 1 (risk-neutral) is standard for pricing and greeks. Method 2 (reweighting) is invaluable for backtesting and scenario analysis when you only have real-world paths but still want risk-neutral prices.

> 🧪 **Try it**: Change $\mu$ while keeping $r,\sigma$ fixed. Method 1’s price won’t change; Method 2’s reweighting will adjust so the final price remains identical—confirming drift-irrelevance for pricing.

**(c) Why reweighting works**

> 💡 **The Key Insight**: The Radon-Nikodym derivative $Z_T$ downweights high stock price outcomes by exactly the right amount to remove the risk premium $\mu - r$ from the expectation. This is the mechanism that makes risk-neutral pricing work without ever needing to know $\mu$.

**Step 1: Understand the intuition**
- Under both ℙ and ℚ the driver $Z$ is standard normal — no $Z$-value is "more probable" in either measure. What changes is the **mapping from $Z$ to $S_T$**.
- Under ℙ, the larger drift $\mu T \gt rT$ means paths leading to higher $S_T$ are *over-represented* relative to ℚ.
- The Radon–Nikodym density $Z_T$ corrects exactly this bias: it downweights the over-represented high-$S$ paths back to the ℚ-distribution, so the reweighted expectation matches the risk-neutral one.

**Step 2: Analyze the mathematical mechanism**
- $Z_T = \exp(-\theta\sqrt{T} Z - \frac{1}{2}\theta^2 T)$ where $\theta = \frac{\mu-r}{\sigma}$ and $\mu \gt r$ (so $\theta \gt 0$).
- When $Z$ is large (the path produces a high return under the ℙ-drift), $Z_T = \exp(-\theta\sqrt{T} Z - \tfrac{1}{2}\theta^2 T)$ is small — correctly downweighting the over-represented high-$S$ paths.
- When $Z$ is small/negative (low return under ℙ), $Z_T$ is large — upweighting the under-represented low-$S$ paths.
- The choice $\theta = (\mu - r)/\sigma$ is precisely what makes this correction cancel the entire risk premium $\mu - r$.

**Step 3: The two-sided view**
This is the structural symmetry of risk-neutral pricing: we can price derivatives by either:
1. Changing the measure to make all assets have expected return $r$ (Method 1)
2. Keeping the physical measure but reweighting outcomes to remove risk premiums (Method 2)

**Step 4: Why both methods work**
Both methods give identical results because they're mathematically equivalent. The choice between them is often a matter of convenience:
- Method 1 is more direct and commonly used
- Method 2 is more intuitive and shows the reweighting mechanism explicitly

**Step 5: The practical implication**
This equivalence is crucial in practice because:
- It provides a consistency check on our pricing models
- It shows that risk-neutral pricing is not just a mathematical trick
- It demonstrates the deep connection between probability measures and financial markets

🎯 **Financial insight**: This is why the Black-Scholes formula works so well! The reweighting mechanism ensures that we can price options without knowing the real-world expected returns or risk premiums. The market price of risk is "removed" through the measure change, leaving us with a simple and elegant pricing formula.

**(d) Variance Comparison: When Does Method 2 Hurt vs Help?**

> 🔍 **The Efficiency Question**: If both methods give the same price, which has lower Monte Carlo variance? The answer is *payoff-dependent* — there is no universal winner.

**Understanding the Variance Difference**

```
Variance Analysis: Method 1 vs Method 2
═══════════════════════════════════════════════════════════════

Method 1 (Risk-Neutral):
  Estimator: V̂₁ = e⁻ʳᵀ · (1/N) Σ max(S_T^i - K, 0),  S_T ~ ℚ
  Variance: Var[V̂₁] ∝ Var_ℚ[payoff]

Method 2 (Reweighting):
  Estimator: V̂₂ = e⁻ʳᵀ · (1/N) Σ max(S_T^i - K, 0) × Z_T^i,  S_T ~ ℙ
  Variance: Var[V̂₂] ∝ Var_ℙ[payoff × Z_T]

Both estimators have the SAME mean (by the change-of-measure
identity), but the *spread* depends on:
  (i)  the dispersion of Z_T (which inflates variance), and
  (ii) the placement of ℙ-paths in the indicator region
       {S_T > K} (which can REDUCE variance for rare-event
       payoffs — this is importance sampling).

═══════════════════════════════════════════════════════════════
Empirical numbers from chapter §14.5.2A (N = 500,000):
   Method 1 (ℚ): price $10.0124,  std err $0.0539
   Method 2 (ℙ): price $9.9968 ,  std err $0.0410
   Method 3 (BS exact):    $10.0201
═══════════════════════════════════════════════════════════════

For this K = 110 OTM call with μ > r, Method 2 has *lower*
standard error: the larger drift under ℙ pushes more paths
into the {S_T > K} region, acting as importance sampling.
```

**The Variance Trade-Off in One Line**

$Z_T$ is a non-trivial random weight, so $\mathrm{Var}\_{\mathbb P}[\text{payoff}\times Z_T]$ can be larger **or** smaller than $\mathrm{Var}\_{\mathbb Q}[\text{payoff}]$:

1. **Dispersion of $Z_T$**: $Z_T = \exp(-\theta W_T - \tfrac{1}{2}\theta^2 T)$ has $\mathrm{Var}_{\mathbb P}[Z_T] = e^{\theta^2 T} - 1$. For $\theta = 0.233$, $T=1$ this is only `≈ 0.056`, so the multiplicative noise is mild.

2. **Path placement**: Under ℙ the stock drifts at $\mu \gt r$, so a higher fraction of paths finish ITM. For an OTM call this concentrates the simulation effort where the payoff is non-zero — exactly what importance sampling tries to achieve.

3. **Net effect (chapter §14.5.2A)**: For $K = 110$ OTM, importance-sampling gain dominates and Method 2 wins. For ITM or near-ATM payoffs, $Z_T$ noise dominates and Method 1 wins. There is no universal ordering.

**Rule of Thumb**

| Regime | Which method has lower variance? |
|--------|---------------------------------|
| Deep ITM (most ℚ-paths in the money) | Method 1 |
| Near-ATM | Method 1 (usually) |
| OTM, μ > r | Method 2 (importance-sampling effect) |
| Far OTM, μ > r | Method 2 (potentially large gain) |
| OTM, μ < r | Method 1 (drift pushes paths *away* from strike) |

**When Does the Method Choice Matter in Practice?**

| Scenario | Recommendation |
|----------|----------------|
| **Production pricing** | Method 1 is the default — simpler code, no $Z_T$ machinery to verify |
| **Risk management** | Method 1 for vanilla Greeks; Method 2 if reusing ℙ-paths from risk system |
| **Backtesting** | Method 2 (no choice — historical paths are realized under ℙ) |
| **Model validation** | Use BOTH — agreement within statistical error is the consistency check |
| **Rare-event pricing** | Method 2 (or a more aggressive importance-sampling drift) |

**Variance Reduction Techniques for Method 2**

When Method 2 is the only choice (e.g., only historical paths are available) or when its importance-sampling effect is helpful but the $Z_T$ noise is still material, three standard variance-reduction techniques apply:

**Technique 1: Control Variates (within-sample $\mathbb{E}^{\mathbb P}[Z_T] = 1$ identity)**

When Method 2 must use ℙ-paths and no ℚ-paths are available, the simplest within-sample control is the $Z_T$ identity $\mathbb{E}^{\mathbb P}[Z_T] = 1$ (which corrects for any sampling bias in $Z_T$ itself):

```pseudo
// Within-sample control: enforce mean(Z_T) = 1
payoffs_method2 := compute_weighted_payoffs(...)   // payoff_i * Z_T_i
Z_T_samples := compute_density(...)

// Regress weighted payoff on Z_T (since E[Z_T] = 1 is known)
beta := Cov(payoffs_method2, Z_T_samples) / Var(Z_T_samples)
price_improved := mean(payoffs_method2) - beta * (mean(Z_T_samples) - 1.0)
```

When an analytical price is available (e.g., a vanilla call from Black–Scholes), use that as the external control:

```pseudo
// External control: use a payoff with known closed-form mean
known_mean := black_scholes_call(...)                // E[ payoff_vanilla ]
payoff_target := exotic_weighted_payoff(...)         // estimand
payoff_control := vanilla_payoff_same_paths(...)     // same ℙ-paths, vanilla

beta := Cov(payoff_target, payoff_control) / Var(payoff_control)
price_improved := mean(payoff_target) - beta * (mean(payoff_control) - known_mean)
```

**Technique 2: Stratified Sampling**

```pseudo
// Stratify by quantiles of W_T
FOR quantile in [0.0, 0.2, 0.4, 0.6, 0.8, 1.0]:
    W_T_strata := sample_from_quantile(W_T, quantile)
    compute_price_for_strata(W_T_strata)
// Weight by strata probabilities
```

**Technique 3: Importance Sampling (Different θ)**

```pseudo
// If current θ gives high variance, try θ* that places paths
// in the indicator region {S_T > K}
theta_optimal := find_theta_minimizing_variance(...)

// Simulate with θ* instead of true θ; reweight with the
// corresponding Z_T to get the correct ℚ-expectation.
```

> 🎯 **Practitioner Insight**: On a trading desk, Method 1 is the default for production pricing — fewer moving parts, no $Z_T$ machinery to verify. Method 2 is genuinely valuable for:
> - **Backtesting**: "How would this strategy have performed on realized paths?"
> - **Model validation**: "Do our Girsanov transformations agree with the closed form?"
> - **Rare-event pricing**: When OTM probabilities under ℚ are tiny, simulating under a measure that concentrates paths in the indicator region (and reweighting back) can dramatically cut variance — Method 2 is the simplest instance of this idea.

---

📌 **Key Takeaways - Exercise 14.13**

1. **Main Result**: Risk-neutral pricing (Method 1) and physical measure reweighting (Method 2) give identical option prices
2. **Why It Matters**: This equivalence validates the Girsanov theorem and shows risk-neutral pricing is not just a mathematical trick
3. **Common Mistake**: Thinking $\mu$ affects option prices (it doesn't! Only $\sigma$ and $r$ matter)
4. **Remember**: The variance ranking is payoff-dependent — Method 1 is the production default, but for OTM payoffs with $\mu \gt r$ the chapter shows Method 2 acts as importance sampling and reduces standard error
5. **Next Step**: Apply to digital options with discontinuous payoffs (Exercise 14.14)

---

<a id="exercise-14-14"></a>
### Exercise 14.14: Digital (Binary) Option ⭐⭐

📚 **Prerequisites**: [Exercise 14.13: European call pricing](#exercise-14-13) | [Exercise 14.8: Transformed Brownian motion](ch14_solutions_c.md#exercise-14-8)

**This exercise builds toward**: [Exercise 14.15: Asian options](#exercise-14-15) | [Exercise 14.19: Barrier options](ch14_solutions_g.md#exercise-14-19)

**Solution:**

> 💡 **The Big Picture**: This exercise shows how to price a digital (binary) option, which pays a fixed amount if the stock price is above the strike at expiration. Digital options are simpler than vanilla options but still require the same risk-neutral pricing framework!

**🧱 Digital Options: The Building Blocks of Derivatives**

Digital options are the **atoms** of derivatives pricing. While vanilla options get more attention, digitals are fundamental because:

1. **Pure probability bets**: Pay fixed amount if condition is met
2. **Building blocks**: Can construct complex payoffs from digitals
3. **State prices**: Represent prices of Arrow-Debreu securities
4. **Implied distributions**: Extract risk-neutral probabilities from market prices

**Visual: Digital vs Vanilla Call Payoff**

```
Vanilla Call: Payoff = max(S_T - K, 0)   Digital Call: Payoff = B · 𝟙{S_T > K}
═══════════════════════════════════════   ═══════════════════════════════════════

Payoff ($)                                Payoff ($)
   ▲                                         ▲
   │                    ╱                    │           ┌─────────────
100│                 ╱                      100│          │ B = $100
   │               ╱                          │          │
 50│            ╱                            50│          │
   │         ╱                                 │          │
   │     ╱╱                                    │          │
  0├──────────────────────► S_T             0 ├──────────┴────────────► S_T
   0    K=105                                  0    K=105
   
Gradual increase                              Discontinuous jump
Depends on how far ITM                        Fixed payout
```

**Decomposition: Building Complex Payoffs from Digitals**

```
═══════════════════════════════════════════════════════════════
CONSTRUCTION 1: Vanilla Call from Digitals
═══════════════════════════════════════════════════════════════

A vanilla call is a portfolio of digitals with different strikes:

Call(K) = ∫ₖ^∞ Digital(K') dK'

Interpretation: Sum of all digitals with strikes above K
               Each digital pays $1 if S_T exceeds its strike

Discrete approximation (with Δ = $1 spacing):
Call(K=100) ≈ Digital(K=100) × Δ 
            + Digital(K=101) × Δ
            + Digital(K=102) × Δ
            + ...

═══════════════════════════════════════════════════════════════
CONSTRUCTION 2: Call Spread from Two Digitals
═══════════════════════════════════════════════════════════════

Call Spread [K₁, K₂] = Digital(K₁) - Digital(K₂)

Example: K₁ = $100, K₂ = $110

Payoff = $1 if S_T > 100 and S_T ≤ 110
       = $0 otherwise

This creates a "payoff window":
    Payoff
      ▲
    1 │   ┌───────────┐
      │   │           │
    0 ├───┴───────────┴────────► S_T
      0  100        110

═══════════════════════════════════════════════════════════════
CONSTRUCTION 3: Butterfly from Three Digitals
═══════════════════════════════════════════════════════════════

Butterfly = Digital(K-Δ) - 2×Digital(K) + Digital(K+Δ)

Creates concentrated payoff near K:
    Payoff
      ▲
      │      ╱╲
      │     ╱  ╲
      │    ╱    ╲
    0 ├───────────────────► S_T
          K-Δ  K  K+Δ

Used for: Implied volatility extraction, betting on low movement

═══════════════════════════════════════════════════════════════
```

**Real-World Applications**

| Product Type | Digital Usage | Example |
|-------------|---------------|---------|
| **Binary FX Options** | Direct use | Pay USD 1M if EUR/USD > 1.10 at expiry |
| **Credit Default Swaps** | Implicit digital | Pay notional if default occurs |
| **Structured Notes** | Portfolio of digitals | "Worst-of" autocallable notes |
| **Insurance** | Pure digital | Hurricane bond pays if Category 5 hits |
| **Sports Betting** | Obvious digital | "Over/Under" bets on game scores |
| **Political Predictions** | Prediction markets | "Will candidate win? Yes/No" |

**Parameters**: $S_0=100$, $K=105$, $T=1$, $r=5\\%$, $\sigma=25\\%$, $B=100$ USD

**(a) Show the price formula**

**Step 1: Define the payoff**
A digital call pays $B$ if $S_T \gt K$, and $0$ otherwise. The price is:

$$V_0 = e^{-rT} B \cdot \mathbb{Q}(S_T \gt K)$$

**Step 2: Apply risk-neutral pricing**
This follows from the risk-neutral pricing formula:

$$V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[B \cdot \mathbf{1}_{S_T \gt K}] = e^{-rT} B \cdot \mathbb{Q}(S_T \gt K)$$

**Step 3: Interpret the result**
The digital option price is simply the discounted value of the fixed payoff $B$ times the probability that the stock price exceeds the strike under the risk-neutral measure.

🎯 **Financial insight**: Digital options are much simpler than vanilla options because they have a fixed payoff. The pricing formula is just the discounted expected payoff, where the expectation is taken under the risk-neutral measure.

**(b) Show $\mathbb{Q}(S_T \gt K) = \Phi(d_2)$**

**Step 1: Set up the lognormal distribution**
Under $\mathbb{Q}$, $S_T$ follows a lognormal distribution:

$$S_T = S_0\exp((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z)$$

where $Z \sim \mathcal{N}(0,1)$.

**Step 2: Transform the inequality**
The event $S_T \gt K$ is equivalent to:

$$\ln S_T \gt \ln K$$

**Step 3: Substitute the lognormal form**

$$\ln S_0 + (r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z \gt \ln K$$

**Step 4: Rearrange terms**

$$\sigma\sqrt{T}Z \gt \ln K - \ln S_0 - (r - \frac{1}{2}\sigma^2)T$$

**Step 5: Standardize the inequality**

$$Z \gt \frac{\ln(K/S_0) - (r - \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$$

**Step 6: Recognize the $d_2$ parameter**

$$Z \gt -d_2$$

where:

$$d_2 = \frac{\ln(S_0/K) + (r - \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$$

**Step 7: Apply the normal distribution**
Since $Z \sim \mathcal{N}(0,1)$:

$$\mathbb{Q}(S_T \gt K) = \mathbb{Q}(Z \gt -d_2) = \mathbb{Q}(Z \lt d_2) = \Phi(d_2)$$

**Step 8: Interpret the result**
The probability that the stock price exceeds the strike is exactly $\Phi(d_2)$, which is the same $d_2$ parameter that appears in the Black-Scholes formula!

🎯 **Financial insight**: This shows the deep connection between digital options and vanilla options. The $d_2$ parameter appears in both formulas, reflecting the same underlying probability calculation.

> 🧠 **Expert note**: The digital call is the derivative of the call price w.r.t. strike: $\partial_K C = -e^{-rT}\Phi(d_2)$. This makes digitals useful for constructing implied distributions from call surfaces (Breeden–Litzenberger).

> 🎯 **Hedging note**: Digitals have high gamma near the strike. Market makers hedge using tight rebalancing and often quote wide spreads close to expiry due to jump-to-default-like behavior of the payoff.

**(c) Compute the numerical price**

**Step 1: Calculate $d_2$**

$$d_2 = \frac{\ln(100/105) + \big(0.05 - \tfrac{1}{2} \cdot 0.25^2\big) \cdot 1}{0.25 \cdot \sqrt{1}} = \frac{-0.0488 + 0.0188}{0.25} \approx -0.1202$$

**Step 2: Evaluate the standard normal CDF**

$$\Phi(d_2) = \Phi(-0.1202) \approx 0.4522$$

**Step 3: Calculate the option price**

$$V_0 = e^{-0.05} \times 100 \times 0.4522 = 0.9512 \times 100 \times 0.4522 \approx 43.01$$

**Step 4: Interpret the result**
The digital option is worth USD 43.01. This makes sense because:
- The stock is currently at USD 100
- The strike price is USD 105 (out-of-the-money)
- The option has 1 year to expiration
- The probability of finishing in-the-money is about 45.2%
- The discounted value of USD 100 with 45.2% probability is about USD 43.01

🎯 **Financial insight**: Digital options are often used as building blocks for more complex derivatives. They're also popular in structured products where investors want exposure to whether a stock will finish above a certain level.

**(d) Relationship to strike sensitivity (Breeden–Litzenberger)**

The Black-Scholes call price is:

$$C = S_0 \Phi(d_1) - Ke^{-rT} \Phi(d_2)$$

Taking the derivative with respect to the *strike* $K$ (this is strike sensitivity, not delta — delta is $\partial C/\partial S_0$):

$$\frac{\partial C}{\partial K} = -e^{-rT}\Phi(d_2).$$

For a digital with unit notional ($B = 1$), $V_0 = e^{-rT}\Phi(d_2)$, so the unit-notional digital price equals $-\partial C/\partial K$.

**Interpretation (Breeden–Litzenberger)**: A digital option is (up to sign) the strike derivative of a call. Intuitively:
- The call's strike sensitivity measures by how much the call price falls if the strike rises by \$1; that fall is exactly the discounted ℚ-probability of finishing in-the-money.
- A digital pays a fixed amount if the option finishes ITM, so its present value equals the same discounted ℚ-probability.
- Taking second derivatives recovers the full risk-neutral density: $\partial^2 C/\partial K^2 = e^{-rT} f_{S_T}^{\mathbb Q}(K)$.

**(e) Hedging interpretation**

Hedging a digital option is challenging near expiry when $S_T \approx K$ because:

1. **Discontinuous payoff**: The payoff jumps from $0$ to $B$ at $S_T = K$, creating a discontinuity
2. **High gamma**: The delta changes rapidly near the strike, requiring frequent rebalancing
3. **Model sensitivity**: Small changes in the underlying price or volatility can dramatically affect the option value
4. **Liquidity issues**: Near expiry, the option becomes very sensitive to market movements, making it difficult to hedge effectively

This is why digital options are often considered more difficult to hedge than standard European options, which have continuous payoffs.

**🎢 Hedging Challenges: The Roller Coaster Near Strike**

Let's visualize why hedging digitals is so difficult:

**Delta Profile: Digital vs Vanilla Call (Near Expiry)**

The digital delta (per unit binary notional $B = 1$ USD) is

$$\Delta_{\text{digital}} = \frac{\partial V_0}{\partial S_0} = \frac{e^{-rT}\phi(d_2)}{S_0 \sigma\sqrt{T}}$$

— in units of USD of position value per USD of spot, per USD of binary notional. As $T \to 0$ with $S_0$ near $K$, $\phi(d_2) \to 1/\sqrt{2\pi}$ but $\sqrt{T} \to 0$, so the delta diverges. The charts below show the shape; absolute heights are illustrative and scale linearly with the binary notional $B$.

```
═══════════════════════════════════════════════════════════════
VANILLA CALL DELTA (smooth, bounded in [0,1])
═══════════════════════════════════════════════════════════════
Delta (per share)
  ▲
1.0│                        ╱────────────
   │                     ╱
0.5│                  ╱
   │               ╱
   │            ╱
0.0├────────────────────────────────► Stock Price
   90      100    K=105    110   120

Gradual transition from 0 to 1
Hedge adjustment is smooth
Rebalancing frequency: moderate

═══════════════════════════════════════════════════════════════
DIGITAL CALL DELTA — shape near strike (T = 1 month)
(y-axis: $/share of position, per $1 of binary notional × 100)
═══════════════════════════════════════════════════════════════
Delta
  ▲
   │                    ╱╲
   │                   ╱  ╲         ← peak at S ≈ K
   │                  ╱    ╲
   │                 ╱      ╲
   │                ╱        ╲
   │               ╱          ╲
   │              ╱            ╲
 0 ├─────────────────────────────────► Stock Price
   90    100   103 K 107  110  120
                  |←→|
                   Danger zone

Delta peaks AT the strike
Magnitude scales as 1/(σ·√T) and with the binary notional

═══════════════════════════════════════════════════════════════
DIGITAL CALL DELTA — shape near strike (T = 1 week)
═══════════════════════════════════════════════════════════════
Delta
  ▲
   │                     │
   │                     │
   │                     │    ← much sharper spike at K
   │                     │
   │                     │
   │                     │
   │    ╱╲              │   ╱╲
 0 ├────╱──╲──────────────╱──╲──────► Stock Price
   100 104 K=105 106   110

Delta becomes a spike (height ∝ 1/√T)
At expiry the derivative is undefined at S = K
```

**Illustrative Hedging Example (units shown explicitly)**

```
═══════════════════════════════════════════════════════════════
Scenario: EUR/USD Binary Option (1 week to expiry)
═══════════════════════════════════════════════════════════════
Contract: Pays $1M if EUR/USD > 1.1000 at expiry
Current:  EUR/USD spot = 1.0998 (2 pips below strike)
Vol:      σ = 8% annualised
Time:     T = 7 days = 7/365 ≈ 0.0192 yr

Delta (per unit of binary notional, per 1.0 change in EUR/USD):
   ∂V/∂S = e^{-rT} · φ(d₂) / (S₀ · σ · √T)

Plugging in (S=1.0998, K=1.10, σ=0.08, T=7/365):
   d₂  ≈ -0.022
   φ(d₂) ≈ 0.3989
   ∂V/∂S ≈ 0.3989 / (1.0998 · 0.08 · 0.139) ≈ 32.7  (per $1 notional)

So a $1M binary has a delta of roughly
    32.7 · $1M = $32.7M  of EUR exposure
when S ≈ K and T = 7 days. The exact figure depends on
the path of spot and vol; gamma is correspondingly large.

DAILY REBALANCING SKETCH (qualitative):
  Day 1 (7d):  spot 1.0998  → large EUR delta to hedge
  Day 2 (6d):  spot 1.0995  → delta SHRINKS as spot moves
                              away from strike; sell EUR back
                              (MM is short the binary, so
                              hedge is long EUR; smaller delta
                              ⇒ unwind part of the long-EUR hedge)
  Day 3 (5d):  spot 1.1002  → spot CROSSED strike; delta
                              flips sign or surges; large
                              re-hedge required
  Day 4-7:     spot oscillates around 1.1000 → repeated
                              re-hedging, each round-trip
                              incurs bid-ask + slippage cost

Rebalancing costs over the week can easily consume a
substantial fraction of the premium received.

═══════════════════════════════════════════════════════════════
The "Pinning" Problem
═══════════════════════════════════════════════════════════════

As expiry approaches with S_T ≈ K:
1. Market makers who are short digitals must hedge
2. The required hedges scale as 1/(σ·√T) → very large
3. These hedges trade in the underlying spot market
4. In thin markets the hedging flow can move spot near K
5. Together this can pin spot near K and create instability

This is well documented around FX fixings where large digital
expiries cluster: market makers quote very wide spreads close
to the fixing, liquidity thins, and regulators monitor for
manipulation.
```

**Hedging Strategies for Digital Options**

| Strategy | Description | Pros | Cons | When to Use |
|----------|-------------|------|------|-------------|
| **Static Hedge: Call Spread** | Buy call spread [K-ε, K+ε] to replicate digital | No rebalancing | Imperfect replication | Long-dated, large ε |
| **Dynamic Delta Hedge** | Continuously adjust delta hedge | Theoretically perfect | Extreme rebalancing | Only if liquid market |
| **Static Hedge: Knock-Out** | Use barrier options to cap exposure | Bounded risk | Complex to structure | Exotic option markets |
| **Vega Hedge** | Hedge volatility exposure with ATM options | Manages model risk | Expensive | High volatility |
| **No Hedge (Pass Risk)** | Quote wide spread, accept risk | Simple | Large PnL swings | Illiquid, small size |

**Practical Market Maker Approach**

```pseudo
FUNCTION hedge_digital_option(digital_position):
    """Real-world hedging strategy for digital options"""
    
    days_to_expiry := get_days_to_expiry()
    spot := get_current_spot()
    strike := digital_position.strike
    distance := abs(spot - strike) / spot
    
    // ═══════════════════════════════════════════════════════════
    // DECISION TREE: When to hedge dynamically vs statically
    // ═══════════════════════════════════════════════════════════
    
    IF days_to_expiry > 30:
        // Far from expiry: Use dynamic delta hedge
        delta := compute_digital_delta(spot, strike, days_to_expiry)
        hedge_shares := -delta * digital_position.notional
        execute_hedge(hedge_shares)
        monitor_frequency := "daily"
        
    ELSE IF days_to_expiry > 7:
        // Close to expiry but manageable
        IF distance > 0.02:  // More than 2% away from strike
            // Use dynamic hedge
            delta := compute_digital_delta(...)
            hedge_shares := -delta * digital_position.notional
            execute_hedge(hedge_shares)
            monitor_frequency := "hourly"
        ELSE:
            // Close to strike: Switch to static hedge
            WARN "Close to strike, consider static hedge"
            call_spread := buy_call_spread(strike - epsilon, strike + epsilon)
            monitor_frequency := "continuous"
    
    ELSE:  // days_to_expiry ≤ 7
        // Very close to expiry: High risk!
        IF distance < 0.01:  // Within 1% of strike
            ALERT "CRITICAL: Digital near strike with T < 7 days"
            ALERT "Gamma risk extreme, consider closing position"
            
            // Emergency protocol:
            IF can_unwind_position():
                unwind_at_market()  // Take the loss
            ELSE:
                // Static hedge is only option
                call_spread := buy_call_spread(strike - epsilon, strike + epsilon)
                // Quote very wide spreads for new trades
                bid_ask_spread := 10 * normal_spread
                monitor_frequency := "real-time"
        ELSE:
            // Not at strike, but close to expiry
            delta := compute_digital_delta(...)
            hedge_shares := -delta * digital_position.notional
            execute_hedge(hedge_shares)
            monitor_frequency := "every 15 minutes"
            
    RETURN hedge_strategy
```

> 🎯 **Practitioner rule of thumb**: digital options are easy to price but hard to hedge — near expiry and near the strike, the delta spikes and demands either a wide bid-ask spread or trading restrictions. A market maker who is short digitals in that regime is exposed to large rebalancing slippage.

> 📊 **Market observation**: digital options in FX markets typically quote at implied volatilities noticeably above those of vanillas with the same maturity. This "digital premium" compensates market makers for the gamma-spike risk near the strike at expiry; the exact size of the premium depends on the venue and the depth of the underlying spot market.

---

📌 **Key Takeaways - Exercise 14.14**

1. **Main Result**: Digital option price is $V_0 = e^{-rT}B\Phi(d_2)$, much simpler than vanilla options
2. **Why It Matters**: Digitals are building blocks for complex payoffs and appear everywhere in structured products
3. **Common Mistake**: Underestimating hedging difficulty near strike at expiry (gamma explodes!)
4. **Remember**: $\Phi(d_2) = \mathbb{Q}(S_T \gt K)$ is the risk-neutral probability of finishing ITM
5. **Next Step**: Price path-dependent Asian options (Exercise 14.15)

---

<a id="exercise-14-15"></a>
### Exercise 14.15: Path-Dependent Option—Asian Call ⭐⭐⭐

📚 **Prerequisites**: [Exercise 14.13: European call](#exercise-14-13) | [Exercise 14.9: Risk-neutral SDE](ch14_solutions_c.md#exercise-14-9)

**This exercise builds toward**: [Exercise 14.19: Asian Monte Carlo implementation](ch14_solutions_g.md#exercise-14-19)

**Solution:**

**Parameters**: $S_0=100$, $K=105$, $T=1$, $r=5\\%$, $\sigma=30\\%$, $M=252$ (daily monitoring)

**(a) SDEs under both measures**

**Under $\mathbb{P}$** (physical measure):

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$$

**Under $\mathbb{Q}$** (risk-neutral measure, via Girsanov with $\theta = \frac{\mu-r}{\sigma}$):

$$dS_t = r S_t dt + \sigma S_t d\tilde{W}_t$$

where $\tilde{W}_t = W_t^{\mathbb{P}} + \theta t$ is Brownian motion under $\mathbb{Q}$.

**(b) Key insight: Quadratic variation is unchanged**

The quadratic variation of $\ln S_t$ is:

$$\langle \ln S \rangle_t = \sigma^2 t$$

This is **unchanged** under the measure change because:
1. The volatility coefficient $\sigma$ is the same in both SDEs
2. The quadratic variation depends only on the diffusion coefficient, not the drift
3. Girsanov's theorem only changes the drift, preserving the volatility structure

**Why this matters**: The volatility structure determines the distribution of the stock price, which is crucial for path-dependent options like Asian options.

**(c) Why the Asian call price doesn't depend on $\mu$**

The Asian call price is:

$$V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\Phi]$$

where $\Phi = \big(\bar S - K\big)^+$ and $\bar S = \frac{1}{M}\sum_{i=1}^M S_{t_i}$. (Chapter §14.5.3A writes the average as the continuous-time integral $\bar A_T = \frac{1}{T}\int_0^T S_t \mathrm dt$; we approximate it here by a daily Riemann sum, matching the chapter's discretization scheme.)

Since the expectation is under $\mathbb{Q}$ (risk-neutral measure), the drift is $r$ regardless of the physical drift $\mu$. The measure change removes any dependence on $\mu$:

1. **All risk-neutral**: Under $\mathbb{Q}$, every traded asset has expected return $r$, so neither the marginal nor the joint laws of $\{S_{t_i}\}$ involve $\mu$.
2. **Drift-invariance of prices**: For a fixed payoff functional, switching from ℙ to ℚ via Girsanov absorbs the risk premium $\mu - r$ into the change of measure — what remains depends only on $r$, $\sigma$, and the payoff.

**(d) Monte Carlo setup**

To price the Asian call by simulation under $\mathbb{Q}$:

1. **Generate Brownian increments**: For each path, generate $M$ independent $\mathcal{N}(0, \Delta t)$ random variables where $\Delta t = T/M$

2. **Simulate stock path**: Using the risk-neutral SDE:
   $S_{t_{i+1}} = S_{t_i} \exp\left((r - \frac{1}{2}\sigma^2)\Delta t + \sigma\sqrt{\Delta t} Z_i\right)$ where $Z_i \sim \mathcal{N}(0,1)$ i.i.d.

3. **Compute payoff**: Calculate the arithmetic average:
   $\bar{S} = \frac{1}{M}\sum_{i=1}^M S_{t_i}$ and the payoff $\Phi = (\bar{S} - K)^+$

4. **Average and discount**: Repeat for many paths, average the payoffs, and discount:
   $V_0 = e^{-rT} \cdot \frac{1}{N}\sum_{j=1}^N \Phi_j$

**(e) Why Asian calls are typically cheaper**

An Asian call is typically cheaper than a European call with the same strike because:

1. **Variance reduction**: Averaging reduces the volatility of the "effective" terminal underlying.
   - European call: depends on $S_T$ alone (volatility $\sigma\sqrt T$ in log terms).
   - Asian call: depends on $\bar{S} = \frac{1}{M}\sum_{i=1}^M S_{t_i}$, which averages over $M$ correlated draws and has lower variance than $S_T$.

2. **Variance of the average**:
   $\mathrm{Var}[\bar{S}] = \frac{1}{M^2}\sum_{i=1}^M \mathrm{Var}[S_{t_i}] + \frac{2}{M^2}\sum_{i \lt j} \mathrm{Cov}[S_{t_i}, S_{t_j}]$.
   
   Because $\bar S$ averages over time, its variance is typically lower than $S_T$'s; under GBM the algebra is non-trivial because $\mathrm{Var}[S_{t_i}]$ and the cross-covariances all grow with $t_i$. See Glasserman, *Monte Carlo Methods in Financial Engineering* §3.2.2 (geometric Asian closed form) and §4.1.2 (Kemna–Vorst control variate).

3. **Intuition**: Averaging smooths out the extreme right-tail terminal moves that would make a European call valuable, so the Asian payoff has a less heavy upper tail and hence a smaller option price.

4. **Manipulation risk**: Asian fixings are harder to manipulate than a single-day fixing, which is why Asian options are popular in commodities and FX where end-of-day prints are vulnerable to "marking the close."

> 🎯 **Practitioner lens**: Asian options help mitigate settlement manipulation risk (fixing risk) and are popular in commodities and FX. Averaging reduces sensitivity to one-day spikes.

> 🧪 **Try it**: Increase $M$ (fixing frequency) holding $T$ fixed. Observe that the Asian price decreases toward the continuous-average limit and the variance of the average shrinks.

> 🧠 **Numerical aside — geometric control variate**: The **geometric** Asian call has payoff $(\tilde G_T - K)^+$ where $\tilde G_T = \exp(\frac{1}{M}\sum_i \ln S\_{t_i})$. This admits a closed-form Black–Scholes-style price, because $\ln \tilde G_T$ is Gaussian under ℚ. The standard variance-reduction trick for arithmetic Asian options is to use this geometric price as a control variate (Kemna–Vorst, 1990): on each MC path simulate both the arithmetic and the geometric payoff, regress one on the other, and correct the Monte Carlo estimate using the known geometric mean. This typically cuts the standard error by an order of magnitude on Asian payoffs.

---

📌 **Key Takeaways - Exercise 14.15**

1. **Main Result**: Asian options depend on path average $\bar{S}$, not just terminal value $S_T$, and are typically cheaper due to variance reduction
2. **Why It Matters**: Path-dependence requires careful simulation but Girsanov still applies - quadratic variation is preserved
3. **Common Mistake**: Thinking $\mu$ affects path-dependent option prices (it doesn't! Girsanov removes drift everywhere)
4. **Remember**: Averaging reduces volatility → lower option prices; popular in commodities/FX to reduce manipulation risk
5. **Next Step**: Implement these pricing methods in code (Part G)

---

## 📋 Part E Quick Reference Card

| Option Type | Pricing Formula | Key Feature | Use Case |
|-------------|----------------|-------------|----------|
| **European Call** | $C_0 = S_0\Phi(d_1) - Ke^{-rT}\Phi(d_2)$ | Continuous payoff, easy to hedge | Vanilla options, baseline |
| **Digital Call** | $V_0 = e^{-rT}B\Phi(d_2)$ | Discontinuous payoff, hard to hedge | Structured products, binary bets |
| **Asian Call** | No closed form, use MC | Path-dependent, variance reduction | Commodities, FX fixing risk |
| **Method 1** | Simulate under $\mathbb{Q}$ (drift $r$) | Simple, no $Z_T$ to verify | Production pricing default |
| **Method 2** | Simulate under $\mathbb{P}$ with $Z_T$ reweight | Variance is payoff-dependent — can act as importance sampling for OTM | Backtesting, rare-event pricing |
| **Girsanov Key** | Changes drift, preserves volatility | Drift-invariance of prices | All risk-neutral pricing |

---

## ✅ Self-Check: Do You Understand Part E?

Before moving to Part F, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] Why do both pricing methods (risk-neutral and reweighting) give the same price?
- [ ] Why doesn't the real-world drift $\mu$ affect option prices?
- [ ] Why are digital options harder to hedge than vanilla options?
- [ ] Why are Asian options typically cheaper than European options?
- [ ] How does Girsanov apply to path-dependent options?

**Computational Skills:**
- [ ] Can you price a European call using both methods?
- [ ] Can you price a digital option using $\Phi(d_2)$?
- [ ] Can you set up Monte Carlo simulation for Asian options?
- [ ] Can you identify which method has lower variance?

**Financial Intuition:**
- [ ] When would you use Method 1 vs Method 2 in practice?
- [ ] Why do digital options trade at higher implied vols?
- [ ] How does averaging reduce manipulation risk?
- [ ] What's the relationship between option type and hedging difficulty?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part F.**

---

## 🎯 What's Next in Part F?

You've mastered standard option pricing applications! Now explore advanced topics:
- Change of numeraire for easier pricing (Exercise 14.16)
- Multi-dimensional Girsanov for basket options (Exercise 14.17)
- Advanced techniques for practitioners

**[Continue to Part F: Advanced Topics →](ch14_solutions_f.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part F →](ch14_solutions_f.md)**
