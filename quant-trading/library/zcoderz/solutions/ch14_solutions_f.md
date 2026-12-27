# Chapter 14 Solutions: Part F - Advanced Topics

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (This file - Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.16: Change of Numeraire—Equity as Numeraire ⭐⭐⭐](#exercise-14-16)
- [Exercise 14.17: Multi-Dimensional Girsanov with Correlation Preservation ⭐⭐⭐](#exercise-14-17)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 6 - EXPERT II (Advanced Extensions)

```
14.1→...→14.12 → 14.13→14.14→14.15 → [14.16→14.17] → 14.18→14.19→14.20
 Theory+Validity   Applications         👉 YOU ARE HERE   Implementation
```

**What you've learned**: Full Girsanov theory and applications (Parts A-E)  
**What you're learning**: Advanced techniques - numeraire changes, multi-asset pricing  
**What's next**: Implementing everything in code (Part G)

🚀 **Advanced material**: For those pursuing quantitative finance careers!  
💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## **PART F: Advanced Topics (Exercises 14.16-14.17)**

<a id="exercise-14-16"></a>
### Exercise 14.16: Change of Numeraire—Equity as Numeraire ⭐⭐⭐

📚 **Prerequisites**: [Exercise 14.9: Market price of risk](ch14_solutions_c.md#exercise-14-9) | [Exercise 14.13: Risk-neutral pricing](ch14_solutions_e.md#exercise-14-13)

**This exercise builds toward**: [Exercise 14.17: Multi-dimensional Girsanov](#exercise-14-17) | Advanced pricing techniques

**Solution:**

> 💡 **The Big Picture**: This exercise introduces the powerful concept of change of numeraire, which allows us to use different assets as the "unit of account" for pricing. Using the stock as numeraire is particularly useful for exchange options and other derivatives that depend on asset ratios!

**🌍 Choosing Your Currency: The Numeraire Analogy**

Imagine you're traveling from the United States to Europe. You can handle your finances in two ways:

**Method 1: Convert at the Start (Change of Currency)**
- Exchange all your USD for EUR at the airport
- Do all your spending and accounting in EUR
- Track prices in euros: €10 for coffee, €50 for hotel
- Convert remaining EUR back to USD at the end

**Method 2: Keep USD but Adjust (Exchange Rate Method)**
- Keep your money in USD
- For each purchase, multiply the euro price by the exchange rate
- Track everything in dollars: USD 11 for coffee (€10 × 1.10), USD 55 for hotel (€50 × 1.10)

Both methods give you the same answer for "how much did I spend?" - just expressed differently.

**Change of numeraire works the same way:**

| Travel Analogy | Finance Application |
|----------------|---------------------|
| **Currency (USD vs EUR)** | **Numeraire (money-market account vs stock)** |
| Exchange rate fluctuates | Stock price fluctuates |
| Prices in euros vs dollars | Derivative values in bonds vs shares |
| Converting currencies | Changing probability measures |
| Total spending is the same | Option value is the same |

**Why change numeraire?**
- Just like using euros in Europe makes arithmetic easier, using stock as numeraire makes certain derivatives easier to price
- Exchange options (swap stock A for stock B) become simpler when measured in shares instead of dollars
- The math often simplifies dramatically with the right choice

Let's see how this works mathematically...

**(a) Verify that $Z_t^S$ is a $\mathbb{Q}$-martingale**

**Step 1: Define the discounted stock price**
We need to show that $Z_t^S = \frac{S_t e^{-rt}}{S_0}$ is a $\mathbb{Q}$-martingale.

**Step 2: Start with the stock process under $\mathbb{Q}$**
Since $S_t$ follows GBM under $\mathbb{Q}$:

$$dS_t = rS_t dt + \sigma S_t d\tilde{W}_t$$

**Step 3: Apply Itô's lemma to $Z_t^S$**
The discounted stock price is:

$$Z_t^S = \frac{S_t e^{-rt}}{S_0}$$

Taking the differential:

$$dZ_t^S = \frac{e^{-rt}}{S_0} dS_t - \frac{rS_t e^{-rt}}{S_0} dt$$

**Step 4: Substitute the stock SDE**

$$= \frac{e^{-rt}}{S_0} (rS_t dt + \sigma S_t d\tilde{W}_t) - \frac{rS_t e^{-rt}}{S_0} dt$$

**Step 5: Simplify the terms**

$$= \frac{rS_t e^{-rt}}{S_0} dt + \frac{\sigma S_t e^{-rt}}{S_0} d\tilde{W}_t - \frac{rS_t e^{-rt}}{S_0} dt$$

**Step 6: Cancel the drift terms**

$$= \frac{\sigma S_t e^{-rt}}{S_0} d\tilde{W}_t = \sigma Z_t^S d\tilde{W}_t$$

**Step 7: Conclude the martingale property**
Since this is a pure martingale (no drift term), $Z_t^S$ is indeed a $\mathbb{Q}$-martingale.

**Step 8: Interpret the result**
The discounted stock price is a martingale under the risk-neutral measure, which is exactly what we expect! The discounting removes the drift, leaving only the volatility term.

🎯 **Financial insight**: This result is fundamental to risk-neutral pricing. The discounted stock price must be a martingale under the risk-neutral measure, otherwise we would have arbitrage opportunities.

**(b) Write $Z_t^S$ as a stochastic exponential**

**Step 1: Recognize the SDE form**
From the SDE $dZ_t^S = \sigma Z_t^S d\tilde{W}_t$, we can write:

$$Z_t^S = \mathcal{E}(\sigma \tilde{W})_t = \exp\left(\sigma \tilde{W}_t - \frac{1}{2}\sigma^2 t\right)$$

**Step 2: Verify the initial condition**
This follows from the definition of the stochastic exponential and the fact that $Z_0^S = 1$.

**Step 3: Interpret the stochastic exponential**
The stochastic exponential form shows that:
- The process is driven by the Brownian motion $\tilde{W}_t$
- The volatility parameter is $\sigma$
- The correction term $-\frac{1}{2}\sigma^2 t$ ensures the martingale property

**Step 4: Why this is useful**
Writing $Z_t^S$ as a stochastic exponential is useful because:
- It connects to the general theory of stochastic exponentials
- It shows the explicit dependence on the Brownian motion
- It makes the change of measure more transparent

🎯 **Financial insight**: The stochastic exponential form reveals the deep connection between the discounted stock price and the underlying Brownian motion. This form is essential for understanding how the change of numeraire works.

**(c) Apply Girsanov again**

**Step 1: Define the new Brownian motion**
Under $\mathbb{Q}^S$, define $W_t^S = \tilde{W}_t - \sigma t$.

**Step 2: State what we need to prove**
We need to show that $W^S$ is Brownian motion under $\mathbb{Q}^S$.

**Step 3: Identify the Radon-Nikodym derivative**
The Radon-Nikodym derivative for the change from $\mathbb{Q}$ to $\mathbb{Q}^S$ is:

$$\frac{d\mathbb{Q}^S}{d\mathbb{Q}} = Z_T^S = \exp\left(\sigma \tilde{W}_T - \frac{1}{2}\sigma^2 T\right)$$

**Step 4: Apply Girsanov's theorem**
Since $Z_T^S = \exp(\sigma\tilde W_T - \tfrac12\sigma^2 T)$ matches the standard Girsanov density $\exp(\theta\tilde W_T - \tfrac12\theta^2 T)$ with $\theta = +\sigma$, Girsanov's theorem says that under $\mathbb{Q}^S$, the process

$$W_t^S = \tilde{W}_t - \int_0^t \sigma ds = \tilde{W}_t - \sigma t$$

is Brownian motion. (The drift $\sigma t$ is subtracted because the density's exponent has a *positive* coefficient on $\tilde W$, which up-weights paths where $\tilde W$ is large — to restore the martingale property under $\mathbb{Q}^S$ we shift downward.)

**Step 5: Interpret the result**
The new Brownian motion $W_t^S$ is obtained by subtracting the drift term $\sigma t$ from the original Brownian motion $\tilde{W}_t$. This is exactly what we expect from Girsanov's theorem.

**Step 6: Why this works**
The drift adjustment $\sigma t$ compensates for the reweighting effect of the Radon-Nikodym derivative, ensuring that $W_t^S$ has the martingale property under the new measure.

🎯 **Financial insight**: This is the second application of Girsanov's theorem! We first changed from the physical measure to the risk-neutral measure, and now we're changing from the risk-neutral measure to the stock-numeraire measure. Each change requires a different drift adjustment.

**(d) Key property: Show $\frac{V_t}{S_t} = \mathbb{E}^{\mathbb{Q}^S}\left[\frac{V_T}{S_T}\bigg|\mathcal{F}_t\right]$**

> 💡 **The Key Insight**: This is the fundamental property of change of numeraire! It shows that when we use the stock as numeraire, the ratio $\frac{V_t}{S_t}$ becomes a martingale under the new measure.

**Step 1: State the abstract Bayes formula**
We need to prove this using the abstract Bayes formula.

**Abstract Bayes formula**: For any random variable $X$ and measures $\mathbb{P}$ and $\mathbb{Q}$ with $\frac{d\mathbb{Q}}{d\mathbb{P}} = Z$:

$$\mathbb{E}^{\mathbb{Q}}[X|\mathcal{F}_t] = \frac{\mathbb{E}^{\mathbb{P}}[XZ|\mathcal{F}_t]}{\mathbb{E}^{\mathbb{P}}[Z|\mathcal{F}_t]} = \frac{\mathbb{E}^{\mathbb{P}}[XZ|\mathcal{F}_t]}{Z_t}$$

**Step 2: Apply the formula with our measures**
Applying this with $\mathbb{P} = \mathbb{Q}$, $\mathbb{Q} = \mathbb{Q}^S$, $Z = Z^S$, and $X = \frac{V_T}{S_T}$:

$$\mathbb{E}^{\mathbb{Q}^S}\left[\frac{V_T}{S_T}\bigg|\mathcal{F}_t\right] = \frac{\mathbb{E}^{\mathbb{Q}}\left[\frac{V_T}{S_T} Z_T^S\bigg|\mathcal{F}_t\right]}{Z_t^S}$$

**Step 3: Substitute the Radon-Nikodym derivative**
Substitute $Z_T^S = \tfrac{S_T e^{-rT}}{S_0}$ in the numerator and $Z_t^S = \tfrac{S_t e^{-rt}}{S_0}$ in the denominator. The $S_T$ factors cancel against $S_T$ in $\tfrac{V_T}{S_T}$, leaving:

$$= \frac{\mathbb{E}^{\mathbb{Q}}\left[\frac{V_T e^{-rT}}{S_0}\bigg|\mathcal{F}_t\right]}{\frac{S_t e^{-rt}}{S_0}}$$

**Step 4: Pull constants out of the conditional expectation**
Both $e^{-rT}$ and $S_0$ are deterministic, so

$$= \frac{\frac{e^{-rT}}{S_0} \mathbb{E}^{\mathbb{Q}}[V_T|\mathcal{F}_t]}{\frac{S_t e^{-rt}}{S_0}}$$

**Step 5: Simplify the fraction**

$$= \frac{e^{-rT} \mathbb{E}^{\mathbb{Q}}[V_T|\mathcal{F}_t]}{S_t e^{-rt}}$$

$$= \frac{\mathbb{E}^{\mathbb{Q}}[V_T|\mathcal{F}_t]}{S_t e^{r(T-t)}}$$

**Step 6: Use the martingale property of $V_t$**
Since $V_t = e^{rt}\mathbb{E}^{\mathbb{Q}}[e^{-rT}V_T|\mathcal{F}_t]$, we have:

$$\mathbb{E}^{\mathbb{Q}}[V_T|\mathcal{F}_t] = e^{r(T-t)} V_t$$

**Step 7: Conclude the proof**
Therefore:

$$\mathbb{E}^{\mathbb{Q}^S}\left[\frac{V_T}{S_T}\bigg|\mathcal{F}_t\right] = \frac{e^{r(T-t)} V_t}{S_t e^{r(T-t)}} = \frac{V_t}{S_t}$$

**Step 8: Interpret the result**
This shows that $\frac{V_t}{S_t}$ is a martingale under the stock-numeraire measure $\mathbb{Q}^S$! This is the key property that makes change of numeraire so powerful.

🎯 **Financial insight**: This result is the foundation of change of numeraire pricing! It shows that when we use the stock as numeraire, the ratio of any derivative value to the stock price becomes a martingale. This allows us to price complex derivatives by working with ratios instead of absolute values.

**📋 Step-by-Step Numeraire Change Checklist**

When applying change of numeraire in practice, follow this systematic approach:

```
✓ STEP 1: Choose Your Numeraire N_t
  ├─ Money-market account: N_t = e^{rt} (standard risk-neutral measure)
  ├─ Zero-coupon bond: N_t = P(t,T) (forward measure)
  ├─ Stock: N_t = S_t (equity numeraire, useful for exchange options)
  └─ Foreign currency account: N_t = X_t e^{r_f t} (quanto/FX products)

✓ STEP 2: Form the Radon-Nikodym Derivative
  Canonical form (versus bank-account ℚ): 
    dℚ^N/dℚ = (N_T/B_T) / (N_0/B_0) = N_T·B_0 / (N_0·B_T)
  
  For stock numeraire (constant r, B_t = e^{rt}):
  dℚ^S/dℚ = (S_T e^{-rT})/(S_0) = Z_T^S

✓ STEP 3: Identify What Becomes a Martingale
  Under ℚ^N: The ratio V_t/N_t is a martingale
  
  Key property: 𝔼^{ℚ^N}[V_T/N_T | ℱ_t] = V_t/N_t

✓ STEP 4: Write the Pricing Formula
  Standard form: V_t/N_t = 𝔼^{ℚ^N}[V_T/N_T | ℱ_t]
  
  Rearrange: V_t = N_t · 𝔼^{ℚ^N}[V_T/N_T | ℱ_t]

✓ STEP 5: Identify the New Brownian Motion
  Use Girsanov: W̃_t^{ℚ^N} = W_t^ℚ - ∫₀ᵗ θ_s ds
  
  For stock numeraire: W_t^S = W̃_t - σt

✓ STEP 6: Verify and Compute
  Sanity checks:
  - Does V_0/N_0 match alternative methods?
  - Is the expectation under ℚ^N finite?
  - Do units make sense? (shares vs dollars)
```

**💰 Concrete Example with Numbers**

Let's price a proportional payoff where the stock numeraire method applies exactly.

**Setup:**
- Stock price today: S₀ = 100 (USD)
- Interest rate: r = 5% per year, maturity T = 1
- Payoff: V_T = 0.10 · S_T (worth 0.10 shares at maturity)

**Method 1 — Risk-neutral measure (bond numeraire):**

$$V_0 = e^{-rT}\mathbb E^{\mathbb Q}[V_T] = e^{-0.05} \cdot 0.10 \cdot \mathbb E^{\mathbb Q}[S_T] = e^{-0.05} \cdot 0.10 \cdot S_0 e^{rT} = 0.10 \cdot S_0 = 10.00.$$

**Method 2 — Stock numeraire:**

$$V_0 = S_0 \mathbb E^{\mathbb Q^S}\left[\frac{V_T}{S_T}\right] = S_0 \mathbb E^{\mathbb Q^S}[0.10] = 100 \times 0.10 = 10.00.$$

Both methods agree, as they must. The stock-numeraire viewpoint prices directly in "shares," while the risk-neutral method prices in dollars and discounts.

> ⚠️ **Health-warning on this example**: the payoff $V_T = 0.10 \cdot S_T$ is linear in $S_T$, so the change-of-numeraire computation collapses trivially to $0.10\cdot S_0$ — the expectation $\mathbb E^{\mathbb Q^S}[V_T/S_T] = 0.10$ is deterministic and uses no measure-change machinery at all. This is meant only as a sanity check that the two methods give the same number. For a **genuine** illustration of why numeraire change matters, see exchange options (chapter §14.5.4B, Margrabe formula) or Asian options, where $V_T/S_T$ is non-trivially random under $\mathbb Q^S$ and the change of measure does real work.

> ✅ **Recipe: Applying change of numeraire**
1. Pick numeraire $N_t$ (e.g., money market, stock, foreign bond)
2. Form Radon–Nikodym: $\tfrac{d\mathbb Q^N}{d\mathbb Q} = \tfrac{N_T/B_T}{N_0/B_0} = \tfrac{N_T e^{-rT}}{N_0}$ (for constant $r$)
3. Show $\tfrac{V_t}{N_t}$ is a $\mathbb Q^N$-martingale
4. Price by $\tfrac{V_t}{N_t} = \mathbb E^{\mathbb Q^N}\big[\tfrac{V_T}{N_T}\big|\mathcal F_t\big]$

> 🎯 **Practitioner lens**: For quanto and FX products, choosing the pay-currency money market as numeraire removes FX drift and simplifies cross-currency valuation.

**(e) Application preview: Exchange options**

> 💡 **The Big Picture**: Change of numeraire is particularly powerful for exchange options and other derivatives that depend on asset ratios. By choosing the right numeraire, we can transform complex multi-asset problems into simpler single-asset problems!

**Step 1: Why this numeraire is useful**
This numeraire is useful for exchange options (payoff depends on $S_1/S_2$) because:

1. **Natural numeraire**: When the payoff depends on the ratio of two assets, using one asset as numeraire simplifies the pricing

2. **Reduced dimensionality**: Instead of pricing in terms of both assets, we can price in terms of the ratio

3. **Simplified dynamics**: Under the equity numeraire, the ratio $S_1/S_2$ often has simpler dynamics

4. **Margrabe's formula**: The classic exchange option formula uses this technique to price options on the ratio of two assets

5. **Basket options**: For options on weighted sums of assets, using one asset as numeraire can simplify the analysis

**Step 2: The key insight**
The key insight is that changing the numeraire changes the "currency" in which we measure value, and choosing the right numeraire can make complex problems much simpler.

**Step 3: Practical applications**
This technique is used in practice for:
- **Exchange options**: Options to exchange one asset for another
- **Basket options**: Options on weighted sums of assets
- **Quanto options**: Options with payoffs in different currencies
- **Spread options**: Options on the difference between two assets

**Step 4: Why it works**
Change of numeraire works because:
- It preserves the no-arbitrage principle
- It maintains the martingale property
- It simplifies the mathematical structure
- It reduces the dimensionality of the problem

🎯 **Financial insight**: Change of numeraire is one of the most powerful techniques in mathematical finance! It allows us to solve complex multi-asset problems by choosing the right "currency" for pricing. This is why exchange options and other ratio-dependent derivatives can be priced using the same techniques as single-asset options.

> 🧠 **Expert note (Margrabe)**: With stock $S_2$ as numeraire, the ratio $R_t=\tfrac{S_1}{S_2}$ follows GBM with volatility $\sqrt{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$. The exchange option has Black–Scholes form with $S_2$ as numeraire and strike 1.

> 🧪 **Try it**: Let $(\sigma_1,\sigma_2,\rho)=(30\\%,20\\%,0.5)$. Compute the effective ratio volatility and compare the exchange option price with and without numeraire change—confirm numerical agreement.

---

📌 **Key Takeaways - Exercise 14.16**

1. **Main Result**: Changing numeraire from bond to stock simplifies pricing of ratio-dependent derivatives
2. **Why It Matters**: Essential technique for exchange options, quanto derivatives, and multi-asset products
3. **Common Mistake**: Forgetting to apply Itô's lemma when computing dynamics under new numeraire
4. **Remember**: Under stock numeraire $\mathbb{Q}^S$, the ratio $\frac{V_t}{S_t}$ is a martingale
5. **Next Step**: Extend to multi-dimensional case with correlation preservation (Exercise 14.17)

---

<a id="exercise-14-17"></a>
### Exercise 14.17: Multi-Dimensional Girsanov with Correlation Preservation ⭐⭐⭐

📚 **Prerequisites**: [Exercise 14.9: Single-asset Girsanov](ch14_solutions_c.md#exercise-14-9) | [Exercise 14.16: Change of numeraire](#exercise-14-16)

**This exercise builds toward**: [Exercise 14.20: Basket option implementation](ch14_solutions_g.md#exercise-14-20)

**Solution:**

> 💡 **The Big Picture**: This exercise extends Girsanov's theorem to multiple dimensions and shows that correlations between assets are preserved under measure changes. This is crucial for pricing multi-asset derivatives like basket options and spread options!

> 📝 **Sign-convention note**: Girsanov works with either sign convention — the shift's sign must match the negative of the density's coefficient on the BM. Exercise 14.16(c) uses the "+" form ($Z = \exp(+\sigma\tilde W - \tfrac12\sigma^2 T)$ with $W^S = \tilde W - \sigma t$); this exercise uses the chapter's "$(-,+)$" form ($Z = \exp(-\theta W^{\mathbb{P}} - \tfrac12\theta^2 T)$ with $\tilde W = W^{\mathbb{P}} + \theta t$). Both are internally consistent.

**👑 Correlation is King: What Changes and What Doesn't**

When you change probability measures from $\mathbb{P}$ to $\mathbb{Q}$ using Girsanov's theorem, three fundamental things happen:

```
═══════════════════════════════════════════════════════════════
🎯 KEY INSIGHT: The Girsanov Triple
═══════════════════════════════════════════════════════════════

1. ✅ DRIFTS CHANGE (that's the whole point!)
   ├─ Under ℙ: dS_t = μS_t dt + σS_t dW_t^ℙ
   └─ Under ℚ: dS_t = rS_t dt + σS_t dW̃_t
   
   The drift μ → r removes the risk premium

2. ✅ VOLATILITIES STAY THE SAME (diffusion coefficients preserved)
   ├─ Under ℙ: diffusion coefficient = σS_t
   └─ Under ℚ: diffusion coefficient = σS_t (unchanged!)
   
   Girsanov preserves the "noise structure"

3. ✅ CORRELATIONS STAY THE SAME (covariation preserved)
   ├─ Under ℙ: ⟨W₁, W₂⟩_t = ρt
   └─ Under ℚ: ⟨W̃₁, W̃₂⟩_t = ρt (unchanged!)
   
   The relationship between assets is market-observable
   
═══════════════════════════════════════════════════════════════
```

**🎨 Visual Argument: Why Correlation is Preserved**

Think of two correlated Brownian motions as dancers:

```
Dancers (Brownian Motions) on a Dance Floor
═══════════════════════════════════════════

Dancer 1: W₁^ℙ          Dancer 2: W₂^ℙ
   ↗↘                      ↗↘
   ↘↗ They move          ↗↘  together
   ↗↘ in sync            ↘↗  (correlation ρ)
   
When Girsanov changes measure:
- Define the ℚ-BM as W̃_i = W_i^ℙ + θ_i t
  (so under ℚ, the original W_i^ℙ acquires drift −θ_i)
- The dance floor tilts: both dancers slide along the (−θ₁, −θ₂)
  direction at a constant deterministic rate
- But their RELATIVE movements stay the same!
- They still "wiggle together" with correlation ρ

Mathematical reason:
  ⟨W̃₁, W̃₂⟩_t = ⟨W₁^ℙ + θ₁t, W₂^ℙ + θ₂t⟩_t
              = ⟨W₁^ℙ, W₂^ℙ⟩_t  + ⟨W₁^ℙ, θ₂t⟩_t 
                                 + ⟨θ₁t, W₂^ℙ⟩_t + ⟨θ₁t, θ₂t⟩_t
              = ρt + 0 + 0 + 0
              = ρt ✓

The drift terms (θ₁t, θ₂t) have zero covariation with everything!
```

**🎯 Multi-Asset Pricing Decision Tree**

```
Is your derivative sensitive to correlation?
│
├─ YES → Correlation preservation is CRITICAL!
│  │
│  ├─ Basket Options: Price depends heavily on ρ
│  │   Example: max(w₁S₁ + w₂S₂ - K, 0)
│  │   Effect: ↑ρ → ↓diversification → ↑price
│  │   
│  ├─ Spread Options: Price depends inversely on ρ  
│  │   Example: max(S₁ - S₂ - K, 0)
│  │   Effect: ↑ρ → ↓spread volatility → ↓price
│  │   
│  ├─ Best-of CALL: Price decreases with ρ
│  │   Payoff: (max(S₁, ..., Sₙ) − K)⁺
│  │   Effect: ↑ρ → ↓optionality (assets co-move) → ↓price
│  │   
│  └─ Worst-of CALL: Price increases with ρ
│      Payoff: (min(S₁, ..., Sₙ) − K)⁺
│      Effect: ↑ρ → min is less likely to be dragged down by a laggard → ↑price
│      (Opposite signs apply for worst-of/best-of PUTS — always specify call vs put.)
│
└─ NO → Focus on individual marginal distributions
   │
   └─ Sum of Independent Options
       Example: CallA + CallB where A,B independent
       Effect: ρ doesn't matter; price each separately
```

**⚠️ Common Misconception**

❌ **Wrong**: "Changing to risk-neutral measure changes the correlation structure"
✓ **Right**: "Girsanov changes drifts but preserves correlations"

**Why this matters in practice:**
- You can estimate ρ from historical data under ℙ
- Use the same ρ for pricing under ℚ
- No need to "adjust" correlations for risk-neutral pricing
- The correlation matrix C is invariant across equivalent measures

Let's now verify this mathematically...

**(a) Show $\tilde{W}_1$ and $\tilde{W}_2$ are Brownian motions under $\mathbb{Q}$**

**Step 1: State what we need to verify**
We need to verify the martingale property and quadratic variation.

**Step 2: Check the martingale property**
**Martingale property**: For $i = 1, 2$:

$$\mathbb{E}^{\mathbb{Q}}[\tilde{W}_i(t)|\mathcal{F}_s] = \mathbb{E}^{\mathbb{Q}}[W_i^{\mathbb{P}}(t) + \theta_i t|\mathcal{F}_s]$$

$$= \mathbb{E}^{\mathbb{Q}}[W_i^{\mathbb{P}}(t)|\mathcal{F}_s] + \theta_i t$$

**Step 3: Apply the change-of-measure formula**
Using the change-of-measure formula:

$$= \frac{\mathbb{E}^{\mathbb{P}}[W_i^{\mathbb{P}}(t) Z_t|\mathcal{F}_s]}{Z_s} + \theta_i t$$

**Step 4: Split into measurable + independent increment**
Write $W_i^{\mathbb{P}}(t) = W_i^{\mathbb{P}}(s) + (W_i^{\mathbb{P}}(t)-W_i^{\mathbb{P}}(s))$ in the numerator. The first piece is $\mathcal F_s$-measurable; the second is an increment $\Delta W_i$ on $[s,t]$. By linearity of conditional expectation:

$$= \frac{\mathbb{E}^{\mathbb{P}}[W_i^{\mathbb{P}}(s) Z_t|\mathcal{F}_s]}{Z_s} + \frac{\mathbb{E}^{\mathbb{P}}[(W_i^{\mathbb{P}}(t) - W_i^{\mathbb{P}}(s)) Z_t|\mathcal{F}_s]}{Z_s} + \theta_i t.$$

For the first numerator, take $W_i^{\mathbb{P}}(s)$ outside (it is $\mathcal F_s$-measurable) and use the $\mathbb{P}$-martingale property $\mathbb{E}^{\mathbb{P}}[Z_t|\mathcal F_s] = Z_s$:

$$\frac{\mathbb{E}^{\mathbb{P}}[W_i^{\mathbb{P}}(s) Z_t|\mathcal{F}_s]}{Z_s} = \frac{W_i^{\mathbb{P}}(s) \mathbb{E}^{\mathbb{P}}[Z_t|\mathcal F_s]}{Z_s} = \frac{W_i^{\mathbb{P}}(s) Z_s}{Z_s} = W_i^{\mathbb{P}}(s).$$

So the expression collapses to

$$= W_i^{\mathbb{P}}(s) + \frac{\mathbb{E}^{\mathbb{P}}[(W_i^{\mathbb{P}}(t) - W_i^{\mathbb{P}}(s)) Z_t|\mathcal{F}_s]}{Z_s} + \theta_i t.$$

**Step 5: Evaluate the second term**
The second term equals $-\theta_i(t-s)$ (similar to the 1D case — the density $Z_t$ down-weights paths where $W_i^{\mathbb{P}}$ drifts upward, producing a negative conditional mean; by the multi-dim Cameron–Martin computation in chapter §14.6, this is where the implicit $\mathbb{Q}$-density acts on $W_i^{\mathbb{P}}$ to remove drift $-\theta_i$). So:

$$= W_i^{\mathbb{P}}(s) - \theta_i(t-s) + \theta_i t = W_i^{\mathbb{P}}(s) + \theta_i s = \tilde{W}_i(s)$$

**Step 6: Check the quadratic variation**
**Quadratic variation**: Since the drift terms don't affect quadratic variation:

$$\langle \tilde{W}_i \rangle_t = \langle W_i^{\mathbb{P}} + \theta_i t \rangle_t = \langle W_i^{\mathbb{P}} \rangle_t = t$$

**Step 7: Conclude**
Therefore, $\tilde{W}_1$ and $\tilde{W}_2$ are Brownian motions under $\mathbb{Q}$.

**Step 8: Interpret the result**
The transformed processes are indeed Brownian motions under the new measure, just like in the one-dimensional case. The drift adjustments compensate for the measure change.

🎯 **Financial insight**: This shows that Girsanov's theorem works in multiple dimensions! Each Brownian motion gets its own drift adjustment, but the fundamental properties (martingale and quadratic variation) are preserved.

**(b) Compute the quadratic covariation under $\mathbb{Q}$**

**Step 1: Set up the quadratic covariation**

$$\langle \tilde{W}_1, \tilde{W}_2 \rangle_t = \langle W_1^{\mathbb{P}} + \theta_1 t, W_2^{\mathbb{P}} + \theta_2 t \rangle_t$$

**Step 2: Expand using bilinearity**

$$= \langle W_1^{\mathbb{P}}, W_2^{\mathbb{P}} \rangle_t + \langle W_1^{\mathbb{P}}, \theta_2 t \rangle_t + \langle \theta_1 t, W_2^{\mathbb{P}} \rangle_t + \langle \theta_1 t, \theta_2 t \rangle_t$$

**Step 3: Evaluate each term**

$$= \rho t + 0 + 0 + 0 = \rho t$$

**Step 4: Explain why the drift terms vanish**
The drift terms vanish in the covariation because:
- $\langle W_i^{\mathbb{P}}, \theta_j t \rangle_t = 0$ (Brownian motion has zero covariation with deterministic functions)
- $\langle \theta_1 t, \theta_2 t \rangle_t = 0$ (deterministic functions have zero covariation)

**Step 5: Interpret the result**
The quadratic covariation is preserved! This means the correlation structure is unchanged under the measure change.

**Step 6: Why this is important**
This preservation of correlation is crucial because:
- It means the relationship between assets is maintained
- We can price multi-asset derivatives using the same correlation structure
- The risk-neutral measure doesn't distort the dependence structure

🎯 **Financial insight**: This is a fundamental result for multi-asset derivatives! The correlation between assets is preserved under measure changes, which means we can use the same correlation parameters in both the real-world and risk-neutral measures.

**(c) Implication: Correlation preservation**

> 💡 **The Key Insight**: The preservation of correlation under measure changes is one of the most important results in multi-asset derivatives pricing! It means we can use the same correlation parameters in both real-world and risk-neutral pricing.

**Step 1: State the correlation preservation result**
The instantaneous correlation between $S_1$ and $S_2$ is $\rho$ under both $\mathbb{P}$ and $\mathbb{Q}$ because:

1. **Correlation is preserved**: The quadratic covariation $\langle \tilde{W}_1, \tilde{W}_2 \rangle_t = \rho t$ is the same as under $\mathbb{P}$

2. **Volatility structure unchanged**: The individual volatilities $\sigma_1$ and $\sigma_2$ are preserved

3. **Correlation matrix invariant**: The correlation matrix $C$ is the same under both measures

**Step 2: Why this is crucial for pricing**
This is crucial for pricing correlation-sensitive products because:

- **Basket options**: Depend on the correlation between assets in the basket
- **Spread options**: Depend on the correlation between the two underlying assets
- **Quanto options**: Depend on the correlation between the underlying asset and the exchange rate
- **Rainbow options**: Depend on the correlation between multiple underlying assets

**Step 3: The practical implication**
If correlations changed under the measure change, these products would be mispriced.

**Step 4: Why this makes sense**
This preservation makes intuitive sense because:
- Correlation reflects the fundamental relationship between assets
- The measure change only affects expected returns, not the dependence structure
- The volatility and correlation structure should be market-observable and stable

🎯 **Financial insight**: This result is fundamental to multi-asset derivatives pricing! It means we can estimate correlations from historical data and use them directly in risk-neutral pricing models. Without this preservation, multi-asset derivatives would be much more difficult to price.

**(d) SDEs under $\mathbb{Q}$**

Under $\mathbb{Q}$, both stocks have drift $r$:

$$dS_1 = r S_1 dt + \sigma_1 S_1 d\tilde{W}_1$$

$$dS_2 = r S_2 dt + \sigma_2 S_2 d\tilde{W}_2$$

where $\langle \tilde{W}_1, \tilde{W}_2 \rangle_t = \rho t$.

This follows from the fact that the market price of risk $\theta_i = \frac{\mu_i - r}{\sigma_i}$ removes the risk premium from each asset. (This works component-wise because each $dS_i$ couples to its own $d\tilde W_i$; the matrix-level connection — the fully general multi-dimensional Radon–Nikodym density and Novikov condition carrying the correlation matrix through as $C^{-1}$ — is in §14.6 and Ex 14.17(e).)

**(e) Extension to $d$ assets**

For $d$ assets, the vector Girsanov transformation depends on whether the driving Brownian motions are independent or correlated.

**Case 1 — Independent drivers** (`C = I`, i.e., $\langle W_i^{\mathbb{P}}, W_j^{\mathbb{P}}\rangle_t = 0$ for $i \ne j$) with **constant** market prices of risk $\theta_i$:

$$Z_T = \exp\left(-\sum_{i=1}^d \theta_i W_i^{\mathbb{P}}(T) - \frac{1}{2}\sum_{i=1}^d \theta_i^2 T\right)$$

(For time-varying $\theta_i(s)$, replace $\theta_i W_i^{\mathbb{P}}(T)$ with $\int_0^T \theta_i(s) dW_i^{\mathbb{P}}(s)$ and $\theta_i^2 T$ with $\int_0^T \theta_i(s)^2 ds$.)

**Case 2 — Correlated drivers** with correlation matrix $C = (\rho_{ij})$ (the situation in parts (a)-(d) above, where $\langle W_1^{\mathbb{P}}, W_2^{\mathbb{P}}\rangle_t = \rho t$): the simple sum does **not** work. The chapter §14.6 derives the correct form by factoring $C = LL^\top$ and applying the independent-driver theorem to the underlying orthogonal increments. The resulting density is

$$Z_T = \exp\left(-\int_0^T \big(C^{-1}\boldsymbol{\theta}(s)\big)\cdot d\mathbf{W}(s) - \frac{1}{2}\int_0^T \boldsymbol{\theta}(s)^\top C^{-1}\boldsymbol{\theta}(s) ds\right).$$

When $C = I$ this collapses back to Case 1.

**Transformed Brownian motions** (both cases):

$$\tilde{W}_i(t) = W_i^{\mathbb{P}}(t) + \theta_i t, \quad i = 1, \ldots, d$$

Under $\mathbb{Q}$ they remain a $d$-dimensional Brownian motion with the same correlation matrix $C$.

**Condition for validity**: The multi-dimensional Novikov condition:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \boldsymbol{\theta}(t)^\top C^{-1}\boldsymbol{\theta}(t) dt\right)\right] \lt \infty$$

(which reduces to $\mathbb{E}^{\mathbb{P}}[\exp(\tfrac12\int_0^T \lVert\boldsymbol{\theta}\rVert^2 dt)]\lt\infty$ in the independent-driver case). This ensures that $Z_T$ has expectation 1 and defines a valid probability measure.

**Key properties**:
1. **Correlation preservation**: $\langle \tilde W_i, \tilde W_j \rangle_t = \rho_{ij} t$ where $\rho_{ij}$ is the $(i,j)$ element of the correlation matrix $C$
2. **Risk-neutral drift**: All assets have drift $r$ under $\mathbb{Q}$
3. **Volatility preservation**: Individual volatilities $\sigma_i$ are unchanged

This multi-dimensional extension is essential for pricing complex derivatives that depend on multiple correlated assets, such as basket options, spread options, and rainbow options.

> 🎯 **Practitioner lens**: Correlations estimated under $\mathbb P$ are typically used under $\mathbb Q$ for pricing—Girsanov preserves instantaneous correlation. Calibration then focuses on volatilities and dividend/borrow costs.

> 🧪 **Try it**: Simulate a two-asset GBM with given $\rho$ under $\mathbb P$, reweight by the multi-dimensional density to $\mathbb Q$, and empirically verify the sample correlation remains (within MC error) unchanged.

---

📌 **Key Takeaways - Exercise 14.17**

1. **Main Result**: Multi-dimensional Girsanov preserves correlations: $\langle \tilde W_i, \tilde W_j \rangle = \rho_{ij}t$ unchanged under measure change
2. **Why It Matters**: Essential for pricing basket/spread/rainbow options - correlation structure stays intact
3. **Common Mistake**: Thinking correlations change under measure change (they don't! Only drifts change)
4. **Remember**: For **independent** drivers the multi-asset density is $Z_T = \exp(-\boldsymbol{\theta}^\top\mathbf{W}_T - \tfrac{1}{2}\boldsymbol{\theta}^\top\boldsymbol{\theta} T)$. For **correlated** drivers with correlation matrix $C$, replace $\boldsymbol{\theta}$ inside the stochastic integral by $C^{-1}\boldsymbol{\theta}$ and the quadratic form by $\boldsymbol{\theta}^\top C^{-1}\boldsymbol{\theta}$ (see chapter §14.6).
5. **Next Step**: Implement these techniques in production code (Part G)

---

## 📋 Part F Quick Reference Card

| Concept | Formula/Property | When to Use |
|---------|------------------|-------------|
| **Change of Numeraire** | Price in units of asset $N_t$: $\frac{V_t}{N_t}$ is martingale under $\mathbb{Q}^N$ | Exchange options, quanto derivatives |
| **Stock Numeraire** | $\mathbb{Q}^S$: Stock is numeraire, ratios are martingales | Pricing in shares instead of cash |
| **Multi-D Girsanov (indep)** | $Z_T = \exp(-\boldsymbol{\theta}^\top\mathbf{W}_T - \tfrac{1}{2}\lVert\boldsymbol{\theta}\rVert^2 T)$; for correlation $C$, use $C^{-1}\boldsymbol{\theta}$ and $\boldsymbol{\theta}^\top C^{-1}\boldsymbol{\theta}$ | Multi-asset derivatives |
| **Correlation Preservation** | $\langle \tilde W_i, \tilde W_j \rangle_t = \rho_{ij}t$ unchanged | Basket/spread/rainbow options |
| **Vector Market Price** | $\sigma \boldsymbol{\theta} = \boldsymbol{\mu} - r \mathbf{1}, \quad \boldsymbol{\theta}=\sigma^{-1}(\boldsymbol{\mu}-r \mathbf{1})$ (if invertible) | Multi-asset risk-neutral transformation |
| **Novikov Multi-D** | $\mathbb{E}[\exp(\tfrac{1}{2}\int_0^T \lVert\boldsymbol{\theta}_t\rVert^2 dt)] \lt \infty$ (indep); replace by $\boldsymbol{\theta}^\top C^{-1}\boldsymbol{\theta}$ for correlated drivers | Validity check for multi-asset |

---

## ✅ Self-Check: Do You Understand Part F?

Before moving to Part G, make sure you can answer these questions:

**Conceptual Understanding:**
- [ ] What's the benefit of changing numeraire?
- [ ] How does using stock as numeraire simplify exchange options?
- [ ] Why are correlations preserved under measure change?
- [ ] How does multi-dimensional Girsanov extend the single-asset case?

**Computational Skills:**
- [ ] Can you compute the Radon-Nikodym derivative for a numeraire change?
- [ ] Can you set up multi-dimensional stock SDEs under $\mathbb{Q}$?
- [ ] Can you verify correlation preservation mathematically?
- [ ] Can you construct the vector market price of risk $\boldsymbol{\theta}$?

**Practical Application:**
- [ ] When would you use stock numeraire vs bond numeraire?
- [ ] How do you estimate correlations for multi-asset pricing?
- [ ] Why is correlation preservation crucial for basket options?
- [ ] What are the computational advantages of appropriate numeraire choice?

**If you answered "no" to any question, review the relevant exercises before proceeding to Part G.**

---

## 🎯 What's Next in Part G?

You've mastered advanced Girsanov theory! Now implement it all in production-quality code:
- European calls via two methods with diagnostics (Exercise 14.18)
- Asian options with path simulation (Exercise 14.19)
- Basket options with correlation handling (Exercise 14.20)
- Complete implementation with testing and validation

**[Continue to Part G: Computational Implementation →](ch14_solutions_g.md)**

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Part: Part G →](ch14_solutions_g.md)**
