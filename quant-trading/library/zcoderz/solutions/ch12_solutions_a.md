# Chapter 12 Solutions: Option Greeks & Hedging Strategies

**📖 [← Back to Chapter 12](../chapters/ch12_option_greeks_hedging_strategies.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

This solutions manual provides complete solutions to all exercises in Chapter 12. Solutions are organized to match the chapter structure and split across multiple files for better navigation.

## Solution File Organization

- **[Part A: Exercises 12.1-12.18 →](ch12_solutions_a.md)** (This file - Core Greeks + hedging foundations)
- **[Part B: Exercises 12.19-12.25 →](ch12_solutions_b.md)** (Portfolio Greeks + computational tooling)
- **[Part C: Exercises 12.26-12.35 →](ch12_solutions_c.md)** (Advanced computational + integration problems)

---
## Quick Navigation

Jump to exercise:
- [Exercise 12.1: Complete Greeks Calculation ⭐](#exercise-12-1)
- [Exercise 12.2: Greeks Across Moneyness ⭐](#exercise-12-2)
- [Exercise 12.3: Time Decay Acceleration ⭐](#exercise-12-3)
- [Exercise 12.4: Put-Call Greeks Parity ⭐⭐](#exercise-12-4)
- [Exercise 12.5: The Gamma-Theta Seesaw ⭐⭐](#exercise-12-5)
- [Exercise 12.6: Vega Time Scaling ⭐⭐](#exercise-12-6)
- [Exercise 12.7: Greeks at Expiration ⭐⭐ 🚨 **CRITICAL SAFETY WARNING**](#exercise-12-7)
- [Exercise 12.8: Multi-Strike Greeks Profile ⭐⭐](#exercise-12-8)
- [Exercise 12.9: Delta Hedging Setup ⭐⭐](#exercise-12-9)
- [Exercise 12.10: P&L Attribution Framework ⭐⭐](#exercise-12-10)
- [Exercise 12.11: Optimal Rebalancing Frequency ⭐⭐⭐](#exercise-12-11)
- [Exercise 12.12: Transaction Cost Impact ⭐⭐⭐](#exercise-12-12)
- [Exercise 12.13: Gamma Scalping Break-Even ⭐⭐⭐](#exercise-12-13)
- [Exercise 12.14: Calendar Spread Analysis ⭐⭐](#exercise-12-14)
- [Exercise 12.15: Iron Condor Theta Collection ⭐⭐⭐](#exercise-12-15)
- [Exercise 12.16: Vega Trading - Earnings Straddle ⭐⭐⭐](#exercise-12-16)
- [Exercise 12.17: Cross-Greek Analysis - Weekend Effect ⭐⭐⭐](#exercise-12-17)
- [Exercise 12.18: Vanna Effect - Volatility Spike Simulation ⭐⭐⭐](#exercise-12-18)

---



## Navigation

**Back to Chapter**: [Chapter 12: Option Greeks & Hedging Strategies →](../chapters/ch12_option_greeks_hedging_strategies.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
**Next Part**: [Chapter 12 Solutions Part B (Exercises 12.19-12.25) →](ch12_solutions_b.md)

---

## Part A: Core Greeks + Hedging Foundations (Exercises 12.1-12.18)

<a id="exercise-12-1"></a>
### Exercise 12.1: Complete Greeks Calculation ⭐

**Given**: S = USD 150, K = USD 155, T = 0.25 years (3 months), r = 4%, σ = 25%

> **💡 What We're Learning**: This exercise teaches us to calculate all five Greeks systematically and understand how they work together. Think of Greeks as the "vital signs" of an option - they tell us exactly how sensitive our option is to different market changes.
>
> **Real-World Context**: Imagine you're considering buying a call option on a stock currently trading at USD 150 with a strike price of USD 155. Before you buy, you want to understand: "How much will this option move if the stock goes up? How much am I losing per day? What happens if volatility changes?" The Greeks answer all these questions!

**Solution (Step-by-step)**:

> **🎯 Step-by-Step Approach**: We'll calculate each Greek methodically, showing you exactly where each number comes from. Don't worry if the math looks complex - we'll break it down into digestible pieces!

#### **Step 1: Calculate the Fundamental Parameters d₁ and d₂**

> **Before We Calculate**: What are d₁ and d₂? Think of them as "adjusted probabilities" or "z-scores" that capture:
> - **d₁**: Related to how much your option delta is (closer to 1 = deeper ITM)
> - **d₂**: Related to the probability of finishing in-the-money (closer to 0 = 50/50 chance)
>
> These two values are the foundation for ALL Greeks, so understanding them is crucial!

**The d₁ formula breakdown:**

$$
d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}
$$


Let's compute each piece separately so you see where every number comes from:

**Numerator - "How far are we from the strike?"**
- **ln(S/K)**: The log-moneyness
  - S/K = 150/155 = 0.9677 (we're at 96.77% of strike)
  - ln(0.9677) = **-0.0328**
  - *Intuition*: Negative because we're below the strike (OTM)

- **(r + ½σ²)T**: The drift adjustment
  - r = 0.04 (risk-free rate)
  - ½σ² = ½(0.25)² = 0.03125 (half the variance)
  - (r + ½σ²)T = (0.04 + 0.03125) × 0.25 = **0.0178**
  - *Intuition*: This accounts for the stock's expected growth over 3 months

- **Total numerator**: -0.0328 + 0.0178 = **-0.0150**

**Denominator - "Volatility scaling"**
- σ√T = 0.25 × √0.25 = 0.25 × 0.5 = **0.125**
- *Intuition*: This is the standard deviation of returns over 3 months

**Final calculation:**

$$
d_1 = \frac{-0.0150}{0.125} = -0.12
$$


$$
d_2 = d_1 - \sigma\sqrt{T} = -0.12 - 0.125 = -0.245
$$


> **🔍 Intuition Check**: 
> - **d₁ = -0.12**: We're 0.12 standard deviations below the strike. This means we're *slightly* out-of-the-money, but not by much!
> - **d₂ = -0.245**: Even further below when we account for the forward distribution
> - **Why d₂ < d₁?**: Because d₂ adjusts for the volatility drag, making the effective distance larger

#### **Step 2: Calculate Each Greek with Intuitive Explanations**

**(a) All Greeks using Black-Scholes formulas:**

> **🗺️ The Greeks Roadmap**: We'll calculate five Greeks in order:
> 1. **Delta (Δ)**: Direction sensitivity
> 2. **Gamma (Γ)**: Curvature/acceleration
> 3. **Theta (Θ)**: Time decay
> 4. **Vega (ν)**: Volatility sensitivity
> 5. **Rho (ρ)**: Interest rate sensitivity

---

##### **Greek #1: Delta (Δ) - "How much does my option move with the stock?"**

**The intuition first:** Delta tells you how many shares of stock your option behaves like. A delta of 0.50 means your option moves like 50 shares of stock.

**The formula:**

$$
\Delta = N(d_1) = N(-0.12)
$$


Where N(·) is the cumulative standard normal distribution. Looking up N(-0.12):

$$
\Delta = 0.4522
$$


> **💡 Delta Insight**: 
> - **What it means**: If the stock moves USD 1, our option value changes by about **USD 0.45**
> - **Why 45.22%?**: We're slightly out-of-the-money, so delta is less than 0.5
> - **Trading translation**: "This option behaves like owning 45 shares of stock"
> - **Probability hint (be careful)**: In Black–Scholes, the risk-neutral ITM probability is $N(d_2)$ (not N(d_1)). Delta $N(d_1)$ is related and can be numerically close for short maturities.

---

##### **Greek #2: Gamma (Γ) - "How fast is my delta changing?"**

**The intuition first:** Gamma measures the "acceleration" of your position. High gamma means your delta changes rapidly as the stock moves - like a sensitive steering wheel!

**The formula:**

$$
\Gamma = \frac{\phi(d_1)}{S\sigma\sqrt{T}}
$$


Where φ(·) is the standard normal probability density function (the bell curve height).

**Step-by-step calculation:**
1. **Calculate φ(d₁)**: The bell curve height at d₁ = -0.12
   - $\phi(-0.12) = \frac{1}{\sqrt{2\pi}}e^{-(-0.12)^2/2} = \frac{1}{2.507}e^{-0.0072} = 0.3961$

2. **Calculate the denominator**: 
   - $S\sigma\sqrt{T} = 150 \times 0.25 \times 0.5 = 18.75$

3. **Final calculation**:

$$
\Gamma = \frac{0.3961}{18.75} = 0.0211
$$


> **💡 Gamma Insight**: 
> - **What it means**: For every USD 1 the stock moves, delta changes by **0.021**
> - **Example**: If stock moves to USD 151, new delta ≈ 0.4522 + 0.0211 = 0.4733
> - **Is this high?**: Moderate gamma - not too sensitive, not too sluggish
> - **Trading implication**: "You'll need modest hedge adjustments as the stock moves"

---

##### **Greek #3: Theta (Θ) - "How much value am I losing as time passes?"**

**The intuition first:** Theta is the "rent" you pay for holding the option. Every day that passes, you lose some value - even if the stock doesn't move!

**The formula:**

$$
\Theta = -\frac{S\phi(d_1)\sigma}{2\sqrt{T}} - rKe^{-rT}N(d_2)
$$


This formula has two parts - let's calculate each:

**Part 1: Time decay from volatility**

$$
-\frac{S\phi(d_1)\sigma}{2\sqrt{T}} = -\frac{150 \times 0.3961 \times 0.25}{2 \times 0.5}
$$

$$
= -\frac{14.854}{1.0} = -14.85
$$


*Intuition*: This is the main decay from the option's time value

**Part 2: Interest rate effect**

$$
-rKe^{-rT}N(d_2) = -0.04 \times 155 \times 0.9900 \times 0.4032 = -2.47
$$


*Intuition*: This accounts for the interest cost of the strike price

**Total annualized theta:**

$$
\Theta = -14.85 - 2.47 = -17.32 \text{ per year}
$$


**Convert to daily (the number traders actually use):**

$$
\Theta_{daily} = \frac{-17.32}{365} \approx -0.047 \text{ USD per day}
$$


> **💡 Theta Insight**: 
> - **What it means**: You lose about **USD 0.047 every day** just from time passing
> - **Annual vs Daily**: Most software reports annual theta (-17.32), but traders think daily
> - **The cost**: Over 3 months (90 days), time decay ≈ USD 0.047 × 90 = **USD 4.23**
> - **Trading reality**: "This is the price of having optionality - you pay for the privilege"

---

##### **Greek #4: Vega (ν) - "How sensitive am I to volatility changes?"**

**The intuition first:** Vega tells you how much you gain (or lose) when implied volatility changes. Higher volatility = more valuable options!

**The formula:**

$$
\nu = S\phi(d_1)\sqrt{T} = 150 \times 0.3961 \times 0.5 = 29.71
$$


> **💡 Vega Insight**: 
> - **What it means**: If volatility increases by 1 percentage point (25%→26%), option gains **USD 0.30**
> - **Important units**: Vega is per "1.00" volatility change, so multiply by 0.01 for 1%
> - **Example**: If vol rises from 25% to 30% (5 point increase), gain ≈ USD 0.30 × 5 = **USD 1.50**
> - **Trading strategy**: "Long vega = betting on volatility increase"

---

##### **Greek #5: Rho (ρ) - "How sensitive am I to interest rate changes?"**

**The intuition first:** Rho measures sensitivity to interest rate changes. For calls, higher rates are slightly positive (reduces present value of strike you have to pay).

**The formula:**

$$
\rho = KTe^{-rT}N(d_2) = 155 \times 0.25 \times 0.9900 \times 0.4032 = 15.48
$$


> **💡 Rho Insight**: 
> - **What it means**: If interest rates rise by 1 percentage point (4%→5%), option gains **USD 0.15**
> - **Why so small?**: Only 3 months to expiration - interest effects are minimal
> - **Practical reality**: "Rho is usually ignored for short-dated options"
> - **When it matters**: Long-dated options (LEAPS) or large rate changes

> **📏 Units & Conventions**
> - Θ is typically reported per year; divide by 365 for a daily figure.
> - ν (vega) is per 1.00 change in volatility; multiply by 0.01 for a 1% vol move.
> - ρ (rho) is per 1.00 change in rates; multiply by 0.01 for a 1% rate move.

---

#### **(b) Verify the Greeks Identity: Θ + ½σ²S²Γ + rSΔ = rV**

> **🔬 The Greeks Identity**: This is one of the most beautiful relationships in option theory! It says:
> 
> **"Time decay + Volatility convexity + Risk-free carry = Risk-free return on option value"**
>
> This identity comes directly from the Black-Scholes PDE and connects ALL your Greeks together. If this doesn't hold, something's wrong with your calculations!

**Before we verify:** Let's understand what each term represents:
- **Θ (Theta)**: Value lost from time passing (negative for long options)
- **½σ²S²Γ (Gamma term)**: Value gained from stock's volatility/randomness (positive for long options)
- **rSΔ (Delta carry)**: Interest earned on the delta hedge
- **rV (Right side)**: Risk-free return you should earn on your option investment

The identity says these must balance perfectly - this is the "no-arbitrage" condition!

**Step 1: Calculate the option value first**

$$
V = SN(d_1) - Ke^{-rT}N(d_2)
$$


Breaking it down:
- **Stock component**: $150 \times 0.4522 = 67.83$ (USD)
- **Strike component**: $155 \times 0.9900 \times 0.4032 = 61.85$ (USD)
- **Option value**: $V = 67.83 - 61.85 = 5.98$ USD

> **💡 Option Value Insight**: Our USD 155-strike call costs USD 5.98 when the stock is at USD 150. This seems reasonable for a slightly OTM 3-month option!

**Step 2: Calculate the LEFT side - each term separately**

##### **Term 1: Time Decay (Θ)**

$$
\Theta = -17.32 \text{ (annual)}
$$


*What this means*: We're losing value from time passing

##### **Term 2: Volatility Convexity (½σ²S²Γ)**

$$
\frac{1}{2}\sigma^2S^2\Gamma = \frac{1}{2} \times (0.25)^2 \times (150)^2 \times 0.0211
$$


Let's compute step-by-step:
- σ² = (0.25)² = 0.0625
- S² = (150)² = 22,500
- Product: ½ × 0.0625 × 22,500 × 0.0211 = **14.84**

*What this means*: We're gaining value from the stock's random movements (volatility helps us!)

##### **Term 3: Risk-Free Carry (rSΔ)**

$$
rS\Delta = 0.04 \times 150 \times 0.4522 = 2.71
$$


*What this means*: If we hedged by shorting stock, we'd earn interest on the proceeds

**Step 3: Sum the left side**

$$
\text{Left side} = \Theta + \frac{1}{2}\sigma^2S^2\Gamma + rS\Delta
$$

$$
= -17.32 + 14.84 + 2.71 = 0.23
$$


**Step 4: Calculate the RIGHT side**

$$
rV = 0.04 \times 5.98 = 0.24
$$


**Step 5: Compare both sides**

$$
\text{Left} = 0.23   \text{vs}   \text{Right} = 0.24
$$


> **✅ Verification**: 
> - **Difference**: Only USD 0.01 in the rounded display (both sides round from 0.238). The exact identity holds to the precision of the input Greeks.
> - **The identity holds**: Our Greeks calculations are internally consistent
> - **What this proves**: All five Greeks we calculated are mathematically correct and compatible
> - **No-arbitrage check**: The option is priced correctly with no arbitrage opportunity

> **⚠️ Common Mistake**: Make sure ALL your theta values are in the same units (annual or daily). Mixing units will break the identity! Here we used annual Θ and annual r, so it works.

**📚 Deeper Dive (Expert Level)**  
The identity Θ + ½σ²S²Γ + rSΔ = rV is the Black-Scholes PDE rearranged:

$$
\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2S^2\frac{\partial^2 V}{\partial S^2} + rS\frac{\partial V}{\partial S} = rV
$$

Reading left→right:
- **Θ**: Change in value from time
- **½σ²S²Γ**: Change from randomness/convexity (Itô's correction term!)
- **rSΔ**: Change from drift
- **= rV**: Total equals risk-free return

This is the heart of replication - you can create the option payoff by dynamically trading stock!

---

#### **(c) Approximate Probability This Option Finishes ITM**

> **🎲 The Probability Question**: What are the chances our USD 155-strike call finishes in-the-money?

**The simple answer:**

$$
P(\text{ITM}) \approx N(d_2) = N(-0.245) = 0.4032
$$

That is approximately **40.32%**.


**Why d₂ and not d₁?**  
- **d₂** represents the probability under the risk-neutral measure
- **d₁** is related to delta (the hedge ratio)
- They're different because of the drift adjustment (σ√T term)

> **🎯 Practical Meaning**: 
> - **There's about a 40% chance** this option will be worth something at expiration
> - **60% chance** it expires worthless
> - **Makes sense**: We're starting at USD 150 with a USD 155 strike, so we need the stock to rise USD 5 (3.33%) in 3 months
> - **Risk-reward**: You're paying USD 5.98 for a 40% chance of profit - is that a good bet?

> **💡 Trading Perspective**: As an option seller, you'd say "I collect USD 5.98 premium and have a 60% chance of keeping it all!" As a buyer, you say "I pay USD 5.98 and have a 40% chance of making money." Both are looking at the same numbers from different angles.

> **📊 Reality Check**: This probability assumes:
> - Stock returns are lognormally distributed
> - Volatility stays at 25%
> - No jumps or discontinuities
> - Markets are continuous and frictionless
> 
> Real-world probabilities might differ due to fat tails, jumps, and changing volatility!

---

<a id="exercise-12-2"></a>
### Exercise 12.2: Greeks Across Moneyness ⭐

**Given**: Same parameters as Exercise 12.1, but varying S = USD 135, USD 145, USD 150, USD 155, USD 165

> **💡 What We're Learning**: This exercise shows us how Greeks behave as we move from deep out-of-the-money to deep in-the-money. It's like taking a "Greeks tour" across different market scenarios!

**Solution**:

> **🎯 The Big Picture**: We're going to see how each Greek changes as the stock price moves. This is crucial for understanding hedging strategies and risk management.

**(a) Table of results:**

| Stock Price (S) | Moneyness | Delta (Δ) | Gamma (Γ) | **What This Means** |
|------------------|-----------|-----------|-----------|---------------------|
| USD 135 | Deep OTM | 0.1678 | 0.0149 | **Low probability, low sensitivity** |
| USD 145 | OTM | 0.3479 | 0.0204 | **Getting more sensitive** |
| USD 150 | Slightly OTM | 0.4523 | 0.0211 | **Near peak sensitivity** |
| USD 155 | ATM | 0.5567 | 0.0204 | **At-the-money, peak Γ region** |
| USD 165 | ITM | 0.7398 | 0.0157 | **High probability, low sensitivity** |

> **🔍 Pattern Recognition**: Notice how delta increases smoothly from 0.17 to 0.74, while gamma peaks right around the strike price. This isn't coincidence - it's the mathematical signature of option behavior!

> **How we computed the entries**
> - Compute d₁, d₂ at each S: d₁ = [ln(S/K) + (r + ½σ²)T]/(σ√T), d₂ = d₁ − σ√T.
> - Then Δ = N(d₁), Γ = φ(d₁)/(Sσ√T). Small rounding differences are normal.

#### **(b) Plot Δ vs S—Explain the Famous S-Curve Shape**

> **📈 The Famous "S-Curve"**: Delta follows a beautiful S-shaped curve (sigmoid/cumulative normal) that tells a profound story about probability and sensitivity. This curve appears EVERYWHERE in finance - from option deltas to logistic regression!

**The Three Regions of the S-Curve:**

##### **Region 1: Deep Out-of-the-Money (S = USD 135, far below K = USD 155)**

**Delta ≈ 0.17 (flat, near zero)**

*The probability story*:
- "This option is a long shot - delta of ~17% (a rough proxy)"
- Need stock to rise 15% (USD 20) in 3 months - unlikely!

*The sensitivity story*:
- "Stock moves barely affect me"
- If stock rises USD 1 (to USD 136), delta only increases by ~0.015 (just 1.5¢ per option)
- Like pushing a heavy object - lots of effort, little movement

*Trading implication*:
- Cheap premium (low probability)
- Acts like a lottery ticket
- Low delta → small hedge required

##### **Region 2: At-the-Money (S = USD 150-155, near K = USD 155)**

**Delta ≈ 0.45-0.56 (steepest slope!)**

*The probability story*:
- "This is where uncertainty is maximum!"
- 50/50 coin flip - will we finish ITM or OTM?
- Small price changes swing the probability dramatically

*The sensitivity story*:
- "Every dollar move matters enormously"
- If stock rises USD 1, delta might increase by 0.02 (twice as much as OTM!)
- This is where γ (rate of change of Δ) peaks
- Like a tipping point - slight push creates big effect

*Trading implication*:
- Maximum time value (high uncertainty premium)
- Hardest to hedge (delta changes rapidly)
- "Pin risk" at expiration

##### **Region 3: Deep In-the-Money (S = USD 165, far above K = USD 155)**

**Delta ≈ 0.74 (high, approaching 1.00)**

*The probability story*:
- "This option is likely to finish ITM" (delta ~0.74 is a rough probability proxy)
- Already USD 10 in-the-money with 3 months to go - very likely to stay ITM

*The sensitivity story*:
- "I move close to 1:1 with the stock"
- Acts more and more like owning the underlying stock as delta rises
- Delta approaching its upper limit (1.0)
- Like pushing an object already in motion - easy to move

*Trading implication*:
- High premium (high intrinsic value)
- Acts like stock ownership
- High delta → large hedge required
- Low time value (outcome is nearly certain)

---

**The Mathematical Beauty of the S-Curve:**

> **🔬 Why This Shape?**
>
> The S-curve comes from the cumulative normal distribution N(d₁):
> - **At extremes**: Approaches 0 or 1 asymptotically (never quite reaches)
> - **At center**: Steepest slope (maximum uncertainty → maximum sensitivity)
> - **Symmetric**: (roughly) around ATM, though shifted by drift term
>
> This is nature's way of representing "smooth transition from impossible to certain"!

> **💡 Key Insight - Where the Action Is**: 
> 
> The steepest part of the S-curve (around the strike) is where:
> - **Gamma is highest** (Δ changes fastest)
> - **Trading is most active** (hedging is most expensive)
> - **Risk is greatest** (small moves = big delta changes)
> - **Time decay is fastest** (maximum theta)
>
> This is why ATM options are so important in options trading!

#### **(c) Plot Γ vs S—Explain Why Gamma Peaks at ATM**

> **🎯 The Gamma Peak**: Gamma follows a beautiful bell curve (normal distribution φ(d₁)) that peaks right at the strike. This is where delta's "acceleration" is highest!

**The Bell Curve of Gamma:**

##### **Region 1: Far from Strike (S = USD 135 or USD 165)**

**Gamma ≈ 0.0156 (low)**

*Why is gamma low here?*

**For Deep OTM (S = USD 135)**:
- Delta is small (Δ ≈ 0.17)
- **Physics analogy**: Like a ball at the bottom of a valley - it's stable, hard to move much further down
- If stock rises USD 1: Δ increases only slightly (0.17 → 0.18)
- The probability density φ(d₁) is low because d₁ is far from zero

**For Deep ITM (S = USD 165)**:
- Delta is already high (Δ ≈ 0.74)
- **Physics analogy**: Like a ball at the top of a hill - it's stable, hard to move much higher
- If stock rises USD 1: Δ increases only slightly (0.74 → 0.76)
- Again, φ(d₁) is low because d₁ is far from zero

*Trading implication*:
- "I don't need to rehedge often - delta is stable"
- Low hedging costs
- Predictable behavior

##### **Region 2: At the Strike (S ≈ USD 155)**

**Gamma ≈ 0.0204-0.0211 (PEAK!)**

*Why is gamma highest here?*

- Delta is right around 0.50 - maximum uncertainty!
- **Physics analogy**: Like a ball perched on a knife edge - tiny pushes cause large movements
- If stock rises USD 1: Δ increases significantly (0.45 → 0.47)
- The normal density φ(d₁) is maximized at d₁ ≈ 0 (bell curve peak!)

*The mathematics*:
- Γ = φ(d₁)/(Sσ√T)
- φ(x) = (1/√2π)e^(-x²/2) → maximized when x = 0
- When S ≈ K, we have d₁ ≈ 0, so φ(d₁) is at its peak
- Result: Γ is maximized!

*Trading implication*:
- "I need to rehedge constantly - delta changes rapidly"
- High hedging costs
- Unpredictable behavior
- This is where "gamma scalping" lives!

---

**Visual Description of the Gamma Curve:**

```
 Gamma
   ↑
0.022|                    •
     |                  •   •
0.020|                •       •
     |              •           •
0.018|            •               •
     |          •                   •
0.016|        •                       •
     |    •                               •
     |•___________________________________•____→ Stock Price
      $135    $145    $155    $165
                      ↑ ATM
                  (Peak Gamma!)
```

> **🔬 The Physics of Gamma - Why the Bell Curve?**
>
> Think of delta as position, and gamma as acceleration:
>
> **Far OTM/ITM**: Delta near endpoints (0 or 1)
> - Like a ball at rest - takes lots of energy to accelerate it
> - Gamma (acceleration) is low
>
> **At ATM**: Delta at 0.50
> - Like a ball on a tipping point - slightest touch causes acceleration
> - Gamma (acceleration) is maximum
>
> This is why gamma has a bell curve shape - it measures "sensitivity to change," which is highest at the point of maximum uncertainty!

> **📚 Deeper Dive (Expert Level)**: 
>
> The formula Γ = φ(d₁)/(Sσ√T) reveals everything:
>
> **Numerator: φ(d₁)**
> - This is the standard normal PDF (bell curve height)
> - Maximized when d₁ = 0
> - d₁ ≈ 0 occurs when S ≈ K (roughly ATM)
> - This creates the peak!
>
> **Denominator: Sσ√T**
> - Varies slowly with S (linear in S)
> - Doesn't create peaks or valleys
> - Just scales the overall level
>
> **Result**: The φ(d₁) term dominates, creating the bell curve shape with peak at ATM!

---

#### **(d) At What Stock Price Is Gamma Highest?**

**Answer: Gamma is highest at the strike price K = USD 155 (at-the-money)**

More precisely: Gamma peaks when d₁ ≈ 0, which occurs when:

$$
\ln(S/K) + (r + \frac{1}{2}\sigma^2)T \approx 0
$$


For our parameters, this is very close to S = K = USD 155.

> **🎯 Practical Trading Insights - Why This Matters**:
>
> **1. Gamma Scalping Strategy**
> - Traders buy ATM options to get maximum gamma
> - Delta-hedge continuously
> - Profit from realized volatility
> - "The gamma is highest here, so I get the most bang for my buck!"
>
> **2. Hedging Costs**
> - ATM options require the MOST frequent rehedging
> - Every small stock move changes your delta significantly
> - Transaction costs are highest for ATM positions
> - "I'm paying for all this sensitivity!"
>
> **3. Risk Management**
> - ATM options have the highest "unpredictability"
> - Position value can swing wildly with small stock moves
> - Hardest to manage near expiration
> - "This is where I can get in the most trouble!"
>
> **4. Option Pricing**
> - ATM options have the highest time value (all else equal)
> - The uncertainty is maximized
> - Implied volatility matters most for ATM options
> - "The market charges a premium for this uncertainty!"

> **⚠️ Risk Management Note**: 
>
> High gamma options are like sports cars:
> - **Pros**: Fast, responsive, exciting to trade
> - **Cons**: Expensive to maintain (frequent rehedging), risky (small moves = big exposure changes)
> - **Strategy**: Always size positions appropriately - your USD 1 stock move with 100 contracts at Γ=0.02 means your delta changes by 2 (like 200 shares!)
>
> **Professional tip**: Many traders avoid holding large ATM gamma positions over weekends or through earnings - the gap risk is too high!

---

<a id="exercise-12-3"></a>
### Exercise 12.3: Time Decay Acceleration ⭐

**Given**: S = USD 150, K = USD 150 (ATM), σ = 25%, r = 4%, varying T

> **💡 What We're Learning**: This exercise reveals the "time bomb" nature of options - how time decay accelerates as expiration approaches. It's like watching a countdown timer that speeds up!

**Solution**:

> **🎯 The Time Decay Story**: We're going to see how theta (time decay) behaves as we get closer to expiration. This is crucial for understanding why options lose value faster and faster as time runs out.

**(a) Calculate Θ for each T (annualized) and daily loss:**

| Days to Expiry | T (years) | Theta (Θ) | **Daily Loss** | **What This Means** |
|----------------|-----------|-----------|----------------|---------------------|
| 90 | 0.2466 | -17.93 | USD 17.93/365 ≈ USD 0.049/day | **"Slow and steady"** |
| 60 | 0.1644 | -21.34 | USD 21.34/365 ≈ USD 0.058/day | **"Picking up speed"** |
| 30 | 0.0822 | -29.02 | USD 29.02/365 ≈ USD 0.079/day | **"Getting serious"** |
| 14 | 0.0384 | -41.15 | USD 41.15/365 ≈ USD 0.113/day | **"Accelerating fast"** |
| 7 | 0.0192 | -56.98 | USD 56.98/365 ≈ USD 0.156/day | **"Time is running out!"** |
| 3 | 0.0082 | -85.49 | USD 85.49/365 ≈ USD 0.234/day | **"Exponential decay"** |
| 1 | 0.0027 | -145.90 | USD 145.90/365 ≈ USD 0.400/day | **"Last chance!"** |

> **🔍 The Acceleration Pattern**: Θ becomes more negative roughly like 1/√T as T shrinks. Remember Θ values above are annualized; divide by 365 to get per-day figures.

#### **(b) Plot |Θ| vs T - The Famous "Hockey Stick" Curve**

> **📈 The "Hockey Stick" Curve**: The absolute value of annualized theta rises sharply as T → 0, creating one of the most famous curves in options trading!

**Visual Description of the Hockey Stick:**

```
|Θ| (Annualized)
    ↑
145 |                                        •  (1 day)
    |
100 |
    |
 85 |                               •  (3 days)
    |
 57 |                      •  (7 days)
 41 |             •  (14 days)
    |
 29 |    •  (30 days)
 21 |    •  (60 days)
 18 |    •  (90 days)
    |
  0 |_____________________________________________→ Time to Expiry
   90d  60d  30d  14d    7d   3d  1d
   
   The "blade"      The "handle"
   (flat)           (sharp rise!)
```

> **🔬 Why This Shape?**
>
> The hockey stick shape comes from the formula: Θ ∝ 1/√T
> - **Long time**: √T is large → Θ is small → flat "blade" of the hockey stick
> - **Short time**: √T is small → Θ is large → steep "handle" of the hockey stick
> - **The inflection**: Happens around 14-30 days when decay accelerates dramatically

---

**The Three Phases of Time Decay** (with concrete dollar examples):

##### **Phase 1: The Blade - Long Time to Expiry (90-60 days)**

**Characteristics:**
- Θ ≈ -18 to -21 (annualized)
- Daily loss ≈ USD 0.05-0.06 per day
- **Total decay over 30 days**: ~USD 1.60

**The story:** "Time decay is gentle and predictable"

**Trading implications:**
- **Option buyers**: Can hold positions without hemorrhaging value
- **Option sellers**: Slow premium collection, but safe
- **Strategy timing**: Good time to buy if expecting event in 2-3 months
- **Risk level**: LOW

**Example:**
- Buy ATM call at 90 days for USD 8.15
- After 30 days (now 60 days left): Option worth ~USD 6.55
- Lost ~USD 1.60 to time decay (~20%)
- **Still have 60 days for your thesis to play out!**

##### **Phase 2: The Transition - Medium Time to Expiry (30-14 days)**

**Characteristics:**
- Θ ≈ -29 to -41 (annualized)
- Daily loss ≈ USD 0.08-0.11 per day
- **Total decay over 16 days**: ~USD 1.50

**The story:** "Time decay is picking up steam"

**Trading implications:**
- **Option buyers**: Need to start paying attention, decay accelerating
- **Option sellers**: Premium collection picking up speed
- **Strategy timing**: Last good entry point for buyers with conviction
- **Risk level**: MEDIUM

**Example:**
- Option at 30 days worth USD 4.53
- After 16 days (now 14 days left): Option worth ~USD 3.04
- Lost ~USD 1.49 to time decay (~33%)
- **Decay rate is accelerating - need the move SOON!**

##### **Phase 3: The Handle - Short Time to Expiry (7-1 days)**

**Characteristics:**
- Θ ≈ -57 to -146 (annualized)
- Daily loss ≈ USD 0.16-0.40 per day
- **Total decay over 6 days**: ~USD 1.50

**The story:** "Time decay is EXPLODING!"

**Trading implications:**
- **Option buyers**: DANGER ZONE - value hemorrhaging rapidly
- **Option sellers**: Maximum theta collection, but pin risk high
- **Strategy timing**: Buyers should generally exit, sellers harvest
- **Risk level**: HIGH

**Example:**
- Option at 7 days worth USD 2.13
- After 6 days (now 1 day left): Option worth ~USD 0.79
- Lost ~USD 1.34 to time decay (~63%!)
- **Most of the option's value gone in just 6 days!**

---

**Cumulative Decay Analysis** (from 90 days to expiration):

> **📊 Where Does Your Premium Go?**
>
> Starting with USD 8.15 ATM option at 90 days (S=K=USD 150, σ=25%, r=4%):
>
> | Period | Days Elapsed | Time Left | Value | Decay This Period | % of Original |
> |--------|--------------|-----------|-------|-------------------|---------------|
> | Start | 0 | 90d | USD 8.15 | — | 100% |
> | Phase 1 | 30 | 60d | USD 6.55 | -USD 1.60 | 80.4% (19.6% loss) |
> | Phase 2 | 60 | 30d | USD 4.53 | -USD 2.02 | 55.6% (24.8% loss) |
> | Phase 2 | 76 | 14d | USD 3.04 | -USD 1.49 | 37.3% (18.3% loss) |
> | Phase 3 | 83 | 7d | USD 2.13 | -USD 0.91 | 26.1% (11.2% loss) |
> | Phase 3 | 87 | 3d | USD 1.38 | -USD 0.75 | 16.9% (9.2% loss) |
> | Phase 3 | 89 | 1d | USD 0.79 | -USD 0.59 | 9.7% (7.2% loss) |
> | Expiry | 90 | 0d | USD 0.00* | -USD 0.79 | 0% (9.7% loss) |
>
> *Assuming expires OTM

> **💡 The Shocking Reality**:
> - **First 30 days**: Lost 19.6% (USD 1.60)
> - **Last 30 days**: Lost ~55% (USD 4.53)
> - **Last 7 days**: Lost ~26% (USD 2.13) - catastrophic!
> - **The lesson**: Most time decay happens in the FINAL weeks!

---

**Key Insight**: The curve shows exponential acceleration - time decay doesn't just increase, it accelerates at an increasing rate!

> **🎯 Trading Strategy Implications**:
>
> **For Option BUYERS**:
> - ✅ **DO**: Buy options with 60-90 days (gentle decay)
> - ✅ **DO**: Have thesis play out within 45 days
> - ⚠️ **CAUTION**: Holding past 30 days (decay accelerating)
> - ❌ **DON'T**: Buy options with <14 days (explosive decay)
> - ❌ **NEVER**: Hold through last week unless ITM
>
> **For Option SELLERS**:
> - ✅ **BEST**: Sell options with 14-45 days (optimal theta/risk)
> - ✅ **GOOD**: Sell 30-day options, buy 60-day (calendar spread)
> - ⚠️ **CAUTION**: Selling <7 days (pin risk!)
> - 💰 **MAXIMIZE**: Theta collection in 14-30 day range
>
> **For Both**:
> - **The Sweet Spot**: 30-45 days is where buyers exit and sellers enter
> - **Weekend Effect**: Multiply by 3 for Friday→Monday decay
> - **Holidays**: Account for market closures (no price movement, but time passes!)

---

**Professional Timing Rules**:

> **When to Roll Options** (buyer's perspective):
> 1. **At 30 days**: Consider rolling to next month if still have conviction
> 2. **At 14 days**: Last chance to roll without major theta pain
> 3. **At 7 days**: Exit or roll immediately - don't wait!
> 4. **At 3 days**: Only hold if deep ITM, otherwise exit NOW
>
> **When to Collect Maximum Theta** (seller's perspective):
> 1. **Sell at 30-45 days**: Optimal theta collection zone
> 2. **Close at 14-21 days**: Take profits, avoid pin risk
> 3. **Never hold to expiration**: Unless using spreads for protection
> 4. **Avoid selling 7-day options**: Pin risk outweighs theta collection

**Remember**: The hockey stick isn't just a curve - it's a warning! The last 2 weeks are where fortunes are made (sellers) and lost (buyers)!

**(c) Verify that Θ scales approximately as 1/√T (annualized):**

> **🔬 The Mathematical Relationship**: For ATM options, theta follows a beautiful mathematical pattern: Θ ∝ 1/√T

Let's verify this relationship:

| T | 1/√T | Θ | **Ratio (|Θ|/(1/√T))** | **What This Tells Us** |
|---|------|---|----------------------|------------------------|
| 0.2466 | 2.01 | -17.93 | 8.90 | **Approximate scaling** |
| 0.1644 | 2.47 | -21.34 | 8.65 | **Close ratio** |
| 0.0822 | 3.49 | -29.02 | 8.32 | **Drifts mildly** |
| 0.0384 | 5.10 | -41.15 | 8.06 | **Reflects carry term** |

> **✅ Verification**: The ratio is approximately constant (around 8-9 for these inputs), confirming Θ ∝ 1/√T (annualized) as the leading behaviour. The mild drift comes from the interest-rate carry term, $-rKe^{-rT}N(d_2)$, in the Black–Scholes Θ formula. For daily Θ, divide both sides by 365.

> **🎯 Practical Meaning**: This means if you halve the time to expiration, theta roughly doubles. If you quarter the time, theta roughly quadruples. This is why options become so sensitive as expiration approaches.

**(d) What happens to theta in the last week before expiration? (Step-by-step)**

> **🚨 The Final Week Explosion**: This is where time decay goes into overdrive!

**The dramatic acceleration:**

1) Compute annual Θ via the Black–Scholes formula at each T.
2) Compare magnitudes: |Θ(7d)| < |Θ(3d)| < |Θ(1d)| and ratios align with 1/√T.
3) Convert to daily by dividing by 365 if needed for trading P&L.

> **⚠️ Trading Reality Check**: This exponential acceleration is why:
> - **Weekend risk** is so significant for short-term options
> - **Earnings announcements** can destroy option values in days
> - **Holiday periods** create massive time decay
> - **Last-minute trades** are extremely risky

> **💡 Pro Tip**: When quoting “per day” losses, ensure you’re using daily Θ, not annual Θ. A common mistake is to treat annual Θ as daily.

---

<a id="exercise-12-4"></a>
### Exercise 12.4: Put-Call Greeks Parity ⭐⭐

**Given**: Same parameters as Exercise 12.1 (S = USD 150, K = USD 155, T = 0.25, r = 4%, σ = 25%)

> **💡 What We're Learning**: This exercise reveals the beautiful symmetry between call and put Greeks. It's like discovering that calls and puts are two sides of the same coin - they're connected by mathematical relationships that make trading more predictable!

**Solution**:

> **🎯 The Greeks Family Tree**: We're going to see how call and put Greeks are related through put-call parity. This is crucial for understanding why certain Greeks are the same for both, while others differ in predictable ways.

**(a) Verify Γ_call = Γ_put and ν_call = ν_put (Step-by-step):**

> **🔬 The Universal Greeks**: Some Greeks are "universal" - they're the same for calls and puts with identical parameters.

For both calls and puts with the same parameters:
1) Write Γ_call = φ(d₁)/(Sσ√T). For a put, Γ_put is the same expression because the second derivative of price w.r.t. S is identical.
2) Write ν_call = Sφ(d₁)√T. Put vega has the same closed form; sign is identical because volatility increases widen the distribution regardless of payoff sign.

> **💡 The Deep Insight**: Gamma and vega depend only on the **probability distribution** of the underlying asset, not on the **payoff structure**. Whether you have a call or put, the underlying stock's volatility and price distribution are identical!

> **🎯 Practical Meaning**: 
> - **Gamma**: "Both calls and puts have the same sensitivity to stock price acceleration"
> - **Vega**: "Both calls and puts have the same sensitivity to volatility changes"
> - **Trading Implication**: "You can hedge gamma and vega with either calls or puts - they're interchangeable!"

**(b) Show that Δ_call - Δ_put = 1 (Derivation):**

> **🔗 The Delta Connection**: This is one of the most beautiful relationships in options theory!

From put-call parity: C - P = S - Ke^(-rT)

Taking derivatives with respect to S:

$$
\frac{\partial C}{\partial S} - \frac{\partial P}{\partial S} = \frac{\partial}{\partial S}[S - Ke^{-rT}] = 1
$$


Therefore: **Δ_call - Δ_put = 1**

> **💡 The Intuitive Explanation**: 
> - **Call delta**: "How much does my call move with the stock?"
> - **Put delta**: "How much does my put move with the stock?"
> - **The difference**: "The difference is always 1 - this is the fundamental relationship!"

> **🎯 Trading Insight**: If you're long a call and short a put with the same strike, your net delta is always 1. This means you're effectively long the stock!

**(c) Derive and verify: Θ_call - Θ_put = rK·e^(-rT) (Derivation):**

> **⏰ The Time Decay Connection**: Time decay for calls and puts is related in a predictable way.

From put-call parity: C - P = S - Ke^(-rT)

Taking derivatives with respect to time:

$$
\frac{\partial C}{\partial t} - \frac{\partial P}{\partial t} = 0 - \frac{\partial}{\partial t}[Ke^{-rT}] = -rKe^{-rT}
$$


Therefore: **Θ_call - Θ_put = -rK·e^(-rT)**

(Here $T = T_{\text{expiry}} - t$, so $\partial/\partial t [Ke^{-rT}] = +rKe^{-rT}$; the minus sign in front comes from $\Theta = \partial V/\partial t$ carrying the time-to-expiry sign already.)

**Let's verify with our numbers:**

- **Θ_call** = -17.32 (from Exercise 12.1)
- **Θ_put** = Θ_call + rK·e^(-rT) = -17.32 + 0.04 × 155 × 0.9900 = -17.32 + 6.14 = **-11.19**
- **Difference**: Θ_call - Θ_put = -17.32 - (-11.19) = **-6.14**
- **Expected**: -rK·e^(-rT) = -0.04 × 155 × 0.9900 = **-6.14** ✓

> **✅ Verification**: Perfect match! Note Θ here is annualized. The **call** has more negative annual Θ because it includes the interest-rate-on-strike carry (the call's holder forgoes earning interest on the present value of the strike). The put has smaller |Θ| because that carry term flips sign in the put formula.

> **🎯 Practical Meaning**: 
> - **Call theta**: "Loses value from pure time decay PLUS interest-rate-on-strike drag"
> - **Put theta**: "Loses value from pure time decay, but the interest term partially offsets it"
> - **The difference**: "The interest-rate-on-strike effect, sign is negative because the call (not the put) carries the strike-financing drag"

**(d) Explain economically why gamma and vega are identical (Intuition):**

> **🔬 The Economic Logic**: This is where the math meets the real world!

**Why gamma and vega are identical:**

- **Gamma**: "How much does my delta change when the stock moves?"
- **Vega**: "How much does my option value change when volatility changes?"

> **💡 The Deep Economic Insight**: Both depend on the **probability that the option will finish near the money**, which is determined by the same probability distribution. The payoff structure (call vs put) doesn't affect this probability distribution.

> **🎯 Real-World Analogy**: Think of it like this:
> - **Gamma**: "How sensitive am I to small stock moves?"
> - **Vega**: "How sensitive am I to volatility changes?"
> - **The connection**: "Both measure sensitivity to the underlying's probability distribution - and that's the same whether you have a call or put!"

> **⚠️ Common Mistake**: Mixing units—comparing daily Θ for calls with annual Θ for puts will break the identity numerically. Keep units consistent.

> **💡 Pro Tip**: These relationships are incredibly useful for:
> - **Arbitrage detection**: If the relationships don't hold, there might be a trading opportunity
> - **Hedging strategies**: You can use calls to hedge puts and vice versa
> - **Risk management**: Understanding these relationships helps you manage complex positions

---

**Complete Put-Call Greeks Parity Summary**:

> **📊 The Complete Greeks Comparison Table**:
>
> | Greek | Call Formula | Put Formula | Relationship | **Are They Equal?** |
> |-------|--------------|-------------|--------------|---------------------|
> | **Delta (Δ)** | N(d₁) | N(d₁) - 1 | Δ_call - Δ_put = 1 | ❌ NO (differ by 1) |
> | **Gamma (Γ)** | φ(d₁)/(Sσ√T) | φ(d₁)/(Sσ√T) | Γ_call = Γ_put | ✅ YES (identical!) |
> | **Theta (Θ)** | [Complex formula] | [Complex formula] | Θ_call - Θ_put = -rKe^(-rT) | ❌ NO (differ by carry) |
> | **Vega (ν)** | Sφ(d₁)√T | Sφ(d₁)√T | ν_call = ν_put | ✅ YES (identical!) |
> | **Rho (ρ)** | KTe^(-rT)N(d₂) | -KTe^(-rT)N(-d₂) | Different formulas | ❌ NO (opposite signs) |

> **🔑 The Key Pattern**:
> - **Distribution-dependent Greeks** (Γ, ν): IDENTICAL for calls and puts
>   - Why? They depend only on probability distribution, not payoff structure
> - **Payoff-dependent Greeks** (Δ, Θ, ρ): DIFFERENT but predictably related
>   - Why? They depend on the specific payoff (max(S-K,0) vs max(K-S,0))

---

**Numerical Verification with Our Parameters** (S=USD 150, K=USD 155, T=0.25, r=4%, σ=25%):

> **📐 Complete Calculations**:

**Call Greeks** (from Exercise 12.1):
- Δ_call = 0.4522
- Γ_call = 0.0211
- Θ_call = -17.32 (annual)
- ν_call = 29.71
- ρ_call = 15.48

**Put Greeks** (calculated using formulas):
- Δ_put = N(d₁) - 1 = 0.4522 - 1 = **-0.5478**
- Γ_put = φ(d₁)/(Sσ√T) = **0.0211** (same formula!)
- Θ_put = Θ_call + rKe^(-rT) = -17.32 + 6.14 = **-11.19**
- ν_put = Sφ(d₁)√T = **29.71** (same formula!)
- ρ_put = -KTe^(-rT)N(-d₂) = **-22.89**

**Verify the Relationships:**

| Relationship | Calculation | Result | **Verified?** |
|--------------|-------------|--------|---------------|
| Δ_call - Δ_put | 0.4522 - (-0.5478) | **1.0000** | ✅ YES |
| Γ_call = Γ_put | 0.0211 = 0.0211 | **TRUE** | ✅ YES |
| Θ_call - Θ_put | -17.32 - (-11.19) | **-6.14** | ✅ YES |
| -rKe^(-rT) | -0.04 × 155 × 0.9900 | **-6.14** | ✅ YES |
| ν_call = ν_put | 29.71 = 29.71 | **TRUE** | ✅ YES |

> **✅ All Relationships Verified!** The math works perfectly!

---

**Synthetic Positions Using Put-Call Parity**:

> **🔄 Building Blocks - How to Create Synthetic Positions**:

From put-call parity: **C - P = S - Ke^(-rT)**

We can rearrange this to create ANY position from the others:

**1. Synthetic Long Stock**

$$
S = C - P + Ke^{-rT}
$$


**Recipe**: Long call + Short put + Cash (PV of strike)
- **Greeks**: Δ = 1, Γ = 0, Θ = interest on cash
- **Use case**: When stock is hard to borrow or expensive to buy
- **Example**: Buy USD 155 call + Sell USD 155 put + Hold USD 153.45 cash = Long stock at USD 155

**2. Synthetic Short Stock**

$$
-S = P - C - Ke^{-rT}
$$


**Recipe**: Long put + Short call + Borrow cash
- **Greeks**: Δ = -1, Γ = 0, Θ = interest on borrowed cash
- **Use case**: When stock is hard to short
- **Example**: Sell USD 155 call + Buy USD 155 put = Short stock at USD 155

**3. Synthetic Long Call**

$$
C = S + P - Ke^{-rT}
$$


**Recipe**: Long stock + Long put - Cash
- **Greeks**: Same as actual call (Δ_call, Γ_call, etc.)
- **Use case**: When calls are overpriced relative to puts
- **Example**: Buy stock at USD 150 + Buy USD 155 put + Borrow USD 153.45 = Long USD 155 call

**4. Synthetic Long Put**

$$
P = C - S + Ke^{-rT}
$$


**Recipe**: Long call + Short stock + Cash
- **Greeks**: Same as actual put (Δ_put, Γ_put, etc.)
- **Use case**: When puts are overpriced relative to calls
- **Example**: Buy USD 155 call + Short stock at USD 150 + Hold USD 153.45 = Long USD 155 put

**5. Box Spread** (Combining synthetics)

$$
(C_1 - P_1) - (C_2 - P_2) = (K_2 - K_1)e^{-rT}
$$


**Recipe**: Bull call spread + Bear put spread = Riskless position
- **Greeks**: ALL zeros (Δ=0, Γ=0, Θ=0, ν=0)
- **Use case**: Arbitrage when mispriced, or financing
- **Value**: Always worth PV of strike difference

---

**Practical Trading Applications**:

> **💼 How Professionals Use These Relationships**:

**Application #1: Arbitrage Detection**
- If Δ_call - Δ_put ≠ 1 → **Mispricing!**
- If Γ_call ≠ Γ_put → **Mispricing!**
- **Action**: Buy underpriced, sell overpriced, lock in profit

**Application #2: Efficient Hedging**
- Need to hedge vega? Use **whichever is cheaper** (call or put)
- Need to hedge gamma? Use **whichever is cheaper** (call or put)
- **Why**: They have identical Γ and ν, so they're interchangeable!

**Application #3: Strategy Construction**
- Want long stock exposure? Compare:
  - Buy stock directly
  - Buy call + Sell put (synthetic long)
  - Choose **whichever is cheaper**!

**Application #4: Debugging Your Models**
- Calculate Greeks for calls and puts
- Check: Δ_call - Δ_put = 1?
- Check: Γ_call = Γ_put?
- **If NO**: Your model has a bug!

**Application #5: Risk Management**
- Portfolio has mixed calls and puts?
- **Net gamma**: Sum all gammas (calls + puts add!)
- **Net vega**: Sum all vegas (calls + puts add!)
- **Net delta**: Watch for the "Δ_call - Δ_put = 1" relationship

---

**Common Mistakes and How to Avoid Them**:

> **⚠️ Pitfall #1: Forgetting the Sign Convention**
> - **Put delta is NEGATIVE** (typically -0.5 to 0 for OTM to ITM)
> - **Call delta is POSITIVE** (typically 0 to +1 for OTM to ITM)
> - When using Δ_call - Δ_put = 1, account for the negative sign!
> - Example: 0.45 - (-0.55) = 1.00 ✓

> **⚠️ Pitfall #2: Mixing Time Units**
> - **Theta**: Always check if annual or daily!
> - Θ_call - Θ_put = rKe^(-rT) works for ANNUAL theta
> - For daily theta: Divide both sides by 365
> - **Never mix!**

> **⚠️ Pitfall #3: Forgetting Gamma/Vega are Always Positive**
> - **Both calls and puts** have Γ > 0 (convexity benefit)
> - **Both calls and puts** have ν > 0 (benefit from vol increase)
> - If you calculate negative Γ or ν, **you made an error!**

> **⚠️ Pitfall #4: Assuming Rho is the Same**
> - **Rho differs significantly** between calls and puts
> - **Call rho > 0**: Benefits from rate increases
> - **Put rho < 0**: Hurt by rate increases
> - Don't use calls to hedge put rho exposure!

---

**Summary - The Elegant Symmetry of Options**:

**The Universal Laws:**
1. **Δ_call - Δ_put = 1** (Always, no exceptions)
2. **Γ_call = Γ_put** (Exactly equal, every time)
3. **ν_call = ν_put** (Exactly equal, every time)
4. **Θ_call - Θ_put = -rKe^(-rT)** (Predictable difference; the call has the more negative annual Θ)

**Why This Matters:**
- **Trading**: Build synthetics when mispricing exists
- **Hedging**: Use cheapest instrument (calls or puts) for Γ/ν hedges
- **Risk Management**: Understand how Greeks add up in portfolios
- **Validation**: Check your models for internal consistency

**The Beautiful Insight:**
Put-call parity isn't just a pricing relationship - it's a deep mathematical truth that connects all option Greeks in elegant, predictable ways!

---

<a id="exercise-12-5"></a>
### Exercise 12.5: The Gamma-Theta Seesaw ⭐⭐

**Given**: S = USD 100, K = USD 100 (ATM), T = 30 days, r = 3%, varying σ

> **💡 What We're Learning**: This exercise reveals the fundamental trade-off in options trading - the "seesaw" between gamma and theta. It's like discovering that you can't have your cake and eat it too - high gamma comes with high theta cost!

**Solution (Step-by-step)**:

> **🎯 The Gamma-Theta Trade-off**: We're going to see how gamma and theta are connected through volatility. This is crucial for understanding why high-gamma strategies (like short-term options) have high theta costs.

**(a) Calculate Γ and Θ at σ = 15%, 25%, 35%, 50% (annualized Θ):**

| Volatility (σ) | Gamma (Γ) | Theta (Θ) | **Daily Cost (Θ/365)** | **What This Means** |
|----------------|-----------|-----------|----------------|---------------------|
| 15% | 0.0925 | -11.94 | ≈ USD 0.033/day | **"Low volatility, low cost"** |
| 25% | 0.0555 | -18.85 | ≈ USD 0.052/day | **"Moderate volatility, moderate cost"** |
| 35% | 0.0396 | -25.75 | ≈ USD 0.071/day | **"High volatility, high cost"** |
| 50% | 0.0277 | -36.08 | ≈ USD 0.099/day | **"Extreme volatility, extreme cost"** |

> **🔍 The Pattern**: The absolute magnitude of annualized Θ grows with σ, illustrating the seesaw: more convexity cost as uncertainty rises. Note that Γ *decreases* as σ increases (the φ(d₁)/(Sσ√T) form), so the seesaw is between vol-weighted Γ and Θ, not raw Γ.

> **💡 Key Insight**: At fixed S, K, T, and r, Γ depends on σ via Γ = φ(d₁)/(Sσ√T). For ATM options, Γ is approximately proportional to 1/σ at moderate σ, so doubling σ roughly halves Γ. The product σ²Γ — which is what appears in the Black–Scholes PDE — grows roughly with σ, driving the Θ growth.

> **📏 Units & Conventions**
> - Θ shown is annualized; divide by 365 for a daily figure.
> - Γ is per USD 1 change in S (units: 1/USD). 

**(b) For each volatility, verify (approximately, annualized): |Θ| ≈ ½σ²S²Γ:**

> **🔬 The Mathematical Relationship**: This is the fundamental equation that connects gamma and theta through volatility.

Let's verify the relationship step by step:

| σ | **½σ²S²Γ** | **|Θ|** | **Ratio** | **What This Tells Us** |
|---|------------|-------|-----------|------------------------|
| 15% | ½(0.15)²(100)²(0.0925) = 10.41 | 11.94 | 1.15 | **|Θ| slightly exceeds vol-Γ term** |
| 25% | ½(0.25)²(100)²(0.0555) = 17.34 | 18.85 | 1.09 | **Ratio trends towards 1** |
| 35% | ½(0.35)²(100)²(0.0396) = 24.26 | 25.75 | 1.06 | **Ratio still close to 1** |
| 50% | ½(0.50)²(100)²(0.0277) = 34.63 | 36.08 | 1.04 | **Ratio approaches 1 at high σ** |

> **✅ Verification**: The ratio is not a single constant — it trends from ~1.15 at σ=15% to ~1.04 at σ=50%. The gap reflects the carry terms ($rS\Delta - rV$) in the exact Black–Scholes identity. The correct identity is Θ + ½σ²S²Γ + rSΔ = rV. When carry is small (low r or low T), |Θ| ≈ ½σ²S²Γ — but this is an approximation, not an equality.

> **🎯 Practical Meaning**: This means theta scales quadratically with volatility. If volatility doubles, theta roughly quadruples. This is why high-volatility environments are so expensive for option buyers.

**(c) Plot |Θ| vs Γ—explain the linear relationship:**

> **📈 The Linear Connection**: The plot shows a beautiful linear relationship between theta and gamma.

**Why the relationship?**

- **Gamma decreases with σ** (Γ ∝ 1/σ at ATM since φ(d₁)/(Sσ√T))
- **Theta grows roughly with σ** (the ½σ²S²Γ term scales like σ)
- **The PDE link**: |Θ| ≈ ½σ²S²Γ + (carry terms), so plotting |Θ| against σ²Γ (or σΓ) gives a near-linear relationship — but plotting |Θ| against raw Γ does *not*, because Γ moves the opposite direction from |Θ|.

> **💡 The Deep Insight**: This comes from the PDE term ½σ²S²Γ in the Θ balance (ignoring carry). The product σ²Γ — not raw Γ — is what tracks |Θ|.

> **🎯 Trading Implication**: This is why gamma scalping strategies are expensive - you're paying theta for the privilege of high gamma sensitivity.

**(d) If you want Γ = 0.03, how much daily theta will you pay?**

> **💰 The Cost of High Gamma**: Let's calculate the exact cost of wanting more gamma sensitivity.

Using the relationship: |Θ| ≈ ½σ²S²Γ (PDE-leading-term approximation; ignores carry terms rSΔ − rV)

For Γ = 0.03 and σ = 25%:
|Θ| ≈ ½(0.25)²(100)²(0.03) = ½ × 0.0625 × 10000 × 0.03 = **9.38**

> **💡 The Answer**: You would pay approximately **USD 9.38 per year (annualized)** in theta decay from the convexity term alone. Daily ≈ **USD 0.026** (9.38/365). Actual annualized Θ includes a carry adjustment of order rKe^{-rT}N(d₂); for short tenors and low r this is small.

> **🎯 Practical Trading Insight**: This is why:
> - **High gamma strategies** are expensive to maintain
> - **Gamma scalping** requires significant price movement to be profitable
> - **Risk management** is crucial when dealing with high gamma positions
> - **Position sizing** becomes critical when theta costs are high

> **⚠️ Risk Management Note**: High gamma positions are like high-performance sports cars - they're fast and responsive, but they're expensive to maintain and can be dangerous if you're not careful. Always calculate your theta costs before entering high-gamma positions!

---

**Summary - The Gamma-Theta Seesaw Laws**:

> **The Five Laws of the Seesaw**:
>
> **Law #1**: You cannot have high gamma without paying high theta
> - This is baked into the Black-Scholes PDE, not a market quirk
> - |Θ| ≈ ½σ²S²Γ is the fundamental relationship
>
> **Law #2**: Theta cost scales with σ² (volatility squared)
> - Double the vol → Quadruple the cost
> - High-vol environments make options expensive!
>
> **Law #3**: The seesaw is an economic balance, not a coincidence
> - Theta = "rent" you pay for convexity
> - Gamma = "profit potential" from large moves
> - The balance ensures no free lunch
>
> **Law #4**: Buying options = Paying theta to own gamma
> - You're betting realized vol > implied vol
> - If σ_realized = σ_implied, you break even (minus costs)
> - If σ_realized < σ_implied, you lose
>
> **Law #5**: Your strategy choice depends on which side you want
> - **Buy options**: Get gamma (good), pay theta (bad) → Bet on high realized vol
> - **Sell options**: Collect theta (good), give up gamma (bad) → Bet on low realized vol
> - **No middle ground** - the seesaw forces you to choose!

> **🎯 The Trading Decision Tree**:
>
> **When to be on the "Buy Options" (Long Gamma) side**:
> - You expect big moves (high realized volatility)
> - Implied vol is low relative to historical levels
> - Events coming (earnings, FDA approvals, etc.)
> - You need protection/insurance
>
> **When to be on the "Sell Options" (Short Gamma) side**:
> - You expect quiet markets (low realized volatility)
> - Implied vol is high relative to historical levels  
> - Post-event (vol crush expected)
> - You want income generation
>
> **The seesaw means you MUST choose - there's no "have it both ways"!**

---

<a id="exercise-12-6"></a>
### Exercise 12.6: Vega Time Scaling ⭐⭐

**Given**: S = USD 100, K = USD 100, σ = 20%, r = 3%, varying T

> **💡 What We're Learning**: This exercise reveals how vega (volatility sensitivity) changes with time to expiration. It's like discovering that longer-term options are more sensitive to volatility changes - they have more "volatility exposure"!

**Solution (Step-by-step)**:

> **🎯 The Vega-Time Connection**: We're going to see how vega scales with the square root of time. This is crucial for understanding why longer-term options are more sensitive to volatility changes.

#### **(a) Calculate Vega for Each Maturity - The Complete Analysis**

> **🔬 The Setup**: We're analyzing an ATM option (S = K = USD 100) with σ = 20%, r = 3%, across different maturities.

**Step 1: Calculate Vega for Each Maturity**

For ATM options, we can use: ν = S × φ(d₁) × √T

The exact d₁ for an ATM call is `d₁ = (r + ½σ²)√T/σ = 0.25·√T` here. It grows with T, so φ(d₁) drifts down slightly for longer maturities. The table below uses the **exact** d₁ and φ(d₁); the ν/√T ratio drifts from ~39.8 (1M) down to ~37.5 (2Y), not exactly constant.

**Complete Vega Table with Analysis:**

| T | T (years) | √T | d₁ | φ(d₁) | **Vega (ν)** | **ν per 1% vol** | **ν/√T** | **What This Means** |
|---|-----------|----|----|-------|-------------|-----------------|---------|---------------------|
| 1M | 0.0833 | 0.289 | 0.0722 | 0.3979 | **11.49** | **0.115** | 39.79 | Low vol sensitivity |
| 3M | 0.25 | 0.500 | 0.1250 | 0.3958 | **19.79** | **0.198** | 39.58 | Moderate sensitivity |
| 6M | 0.50 | 0.707 | 0.1768 | 0.3928 | **27.77** | **0.278** | 39.28 | Good sensitivity |
| 1Y | 1.00 | 1.000 | 0.2500 | 0.3867 | **38.67** | **0.387** | 38.67 | High sensitivity |
| 2Y | 2.00 | 1.414 | 0.3536 | 0.3748 | **53.00** | **0.530** | 37.48 | Maximum sensitivity |

> **🔍 The Pattern Discovery**:
> - **Vega increases with √T**: Clear from the √T column
> - **ν/√T ≈ constant**: The ratio is around 38–40 across maturities (drifts down from 39.79 to 37.48 because d₁ grows with √T and φ(d₁) shrinks).
> - **This confirms**: ν ∝ √T (mathematical signature of square-root scaling) to leading order, with a small d₁-induced correction.

---

**Visual Representation of Vega Growth:**

```
Vega (ν)
    ↑
 60 |                                    
    |                                    •  (2Y: ν=53.0)
 50 |                           
    |                           
 40 |                       •  (1Y: ν=38.7)
    |                    /
 30 |              •  (6M: ν=27.8)
    |           /
 20 |      •  (3M: ν=19.8)
    |    /
 10 | •  (1M: ν=11.5)
    |/
  0 |_____________________________________________→ Time to Expiry
   1M     3M      6M            1Y               2Y
   
   Near-square-root curve (slight downward bend at long T from d₁-drift)
```

> **📐 The Mathematical Beauty**:
>
> Vega follows a **near-square-root law**: ν = S × φ(d₁) × √T
> - **Double the time**: Vega increases by ≈√2 ≈ 1.41× (slightly less because φ(d₁) shrinks)
> - **Quadruple the time**: Vega increases by ≈√4 = 2× (slightly less)
> - **Example**: 3M → 1Y (4× time): Vega goes 19.79 → 38.67 (≈1.95× — close to 2× but with the small d₁-drift correction)

---

**Dollar Impact Analysis - "What Does This Mean for My P&L?"**

> **💰 Real Money Examples**:

**Scenario: Volatility increases from 20% → 22% (2% move)**

| Position | Maturity | Vega | **P&L per Contract** | **P&L for 100 Contracts** |
|----------|----------|------|-------------------|------------------------|
| Long 1 call | 1 month | 11.49 | +USD 0.23 | +USD 23 |
| Long 1 call | 3 months | 19.79 | +USD 0.40 | +USD 40 |
| Long 1 call | 6 months | 27.77 | +USD 0.56 | +USD 56 |
| Long 1 call | 1 year | 38.67 | +USD 0.77 | +USD 77 |
| Long 1 call | 2 years | 53.00 | +USD 1.06 | +USD 106 |

> **🎯 Key Insight**: The 2-year option makes about **4.6× more money** than the 1-month option from the same 2% vol move!

**Scenario: Volatility decreases from 20% → 18% (2% move down)**

| Position | Maturity | Vega | **P&L per Contract** | **P&L for 100 Contracts** |
|----------|----------|------|-------------------|------------------------|
| Short 1 call | 1 month | 11.49 | +USD 0.23 | +USD 23 |
| Short 1 call | 3 months | 19.79 | +USD 0.40 | +USD 40 |
| Short 1 call | 6 months | 27.77 | +USD 0.56 | +USD 56 |
| Short 1 call | 1 year | 38.67 | +USD 0.77 | +USD 77 |
| Short 1 call | 2 years | 53.00 | +USD 1.06 | +USD 106 |

> **⚠️ Risk Warning**: Selling longer-term options means **5× more volatility risk**!

---

**Vega Efficiency Ratio - "Bang for Your Buck"**

> **💡 Vega per Dollar of Premium**:

For a USD 100 stock with 20% vol:

| Maturity | Option Premium | Vega | **Vega / Premium** | **Efficiency Rating** |
|----------|---------------|------|-------------------|---------------------|
| 1 month | USD 2.43 | 11.49 | 4.73 | ⭐⭐ (Low efficiency, decays fast) |
| 3 months | USD 4.36 | 19.79 | 4.54 | ⭐⭐⭐ (Medium efficiency) |
| 6 months | USD 6.37 | 27.77 | 4.36 | ⭐⭐⭐ (Medium efficiency) |
| 1 year | USD 9.41 | 38.67 | 4.11 | ⭐⭐⭐⭐ (High efficiency overall) |
| 2 years | USD 14.07 | 53.00 | 3.77 | ⭐⭐⭐⭐⭐ (Maximum absolute vega) |

> **🎯 Pro Insight**: 
> - **Vega-per-premium** is *not* exactly constant: short-dated ATM options have the highest ν/Premium (≈4.7) but lose value fastest from theta; long-dated options have lower ν/Premium (≈3.8) but vastly more absolute vega.
> - **Absolute vega** is much higher for longer-dated options.
> - **Trade-off**: Long-dated options give the most absolute vega per contract; short-dated options give the most vega per premium dollar but burn quickly.

**The Pattern - Square Root Scaling is APPROXIMATE:**

Notice how vega increases with √T, but the ratio ν/√T drifts from 39.79 (1M) down to 37.48 (2Y) — close to constant but with a small d₁-induced correction. To leading order, ν ∝ √T.

**Key Insight**: Longer-term options are more sensitive to volatility changes because they have more time to benefit from volatility. It's like having more "volatility exposure" over time.

**(b) Plot ν vs T and ν vs √T:**

> **📈 The Linear Relationship**: The plot of ν vs √T shows near linearity when Sφ(d₁) is relatively stable (e.g., near ATM). Deviations reflect changes in d₁ (moneyness) as T varies.

**Why the linear relationship?**

- **Vega formula**: ν = Sφ(d₁)√T
- **The √T factor**: This is what creates the linear relationship
- **Mathematical beauty**: ν ∝ √T means vega scales with the square root of time

> **🎯 Practical Meaning**: Doubling T increases ν by √2 ≈ 1.41 (if Sφ(d₁) is roughly constant). Quadrupling T roughly doubles ν.

> **📏 Units & Conventions**
> - ν is per 1.00 volatility; multiply by 0.01 for a 1% vol move.
> - ν depends on Sφ(d₁); near ATM φ(d₁) is largest, so ν is largest near ATM.

**(c) Show that ν approximately scales with √T:**

> **🔬 The Mathematical Proof**: Let's verify the relationship step by step.

From the table, the ratio ν/√T is approximately constant (around 38–40 across maturities, drifting from 39.79 at 1M down to 37.48 at 2Y), confirming ν ∝ √T to leading order with a small d₁-induced correction.

> **✅ Verification**: The constant ratio confirms that vega scales perfectly with √T. This is the mathematical signature of volatility sensitivity over time.

> **🎯 Practical Trading Insight**: This means:
> - **Short-term options**: Low vega, less sensitive to volatility changes
> - **Long-term options**: High vega, very sensitive to volatility changes
> - **Volatility trading**: Use longer-term options for volatility plays
> - **Hedging**: Use shorter-term options to reduce volatility sensitivity

#### **(d) Why Does Vega Increase with Maturity? The Complete Economic Story**

> **🧠 The Economic Logic**: This is where the math meets real-world intuition!

---

**Four Fundamental Reasons (from simple to profound):**

**Reason #1: More Time = More Uncertainty**
- **Math**: The stock price at expiration has std dev = σS√T
- **Intuition**: √T grows with time, so uncertainty grows
- **Example**: 
  - 1 month: Stock might move ±8% (1 std dev)
  - 1 year: Stock might move ±28% (1 std dev)
- **Conclusion**: More uncertainty → volatility matters more → higher vega

**Reason #2: More Time for Volatility to Compound**
- **Math**: Cumulative volatility scales as σ√T (not σT)
- **Intuition**: Volatility compounds over time, not linearly
- **Example**:
  - 1% daily vol over 1 day: ±1% move expected
  - 1% daily vol over 100 days: ±10% move expected (not ±100%!)
- **Conclusion**: Longer horizon → more compounding → more vol sensitivity

**Reason #3: Higher Probability of Profitable Exercise**
- **Math**: For an ATM call under Black–Scholes, the risk-neutral ITM probability is $N(d_2)$ where $d_2 = (r - \tfrac{1}{2}\sigma^2)\sqrt{T}/\sigma$. Sign of $d_2$ depends on $r$ vs $\tfrac{1}{2}\sigma^2$.
- **Intuition**: More time = more chances to "catch a move", but the drift adjustment in $d_2$ pulls the probability towards 50% with effect that depends on $r$ vs $\sigma^2/2$.
- **Example** (ATM call, σ=20%, r=3%):
  - 1 month: $N(d_2) \approx 0.506$ (barely above 50%)
  - 1 year: $N(d_2) \approx 0.520$ (about 52%)
  - The gap grows because $d_2 = (r-\tfrac{1}{2}\sigma^2)\sqrt T / \sigma$ increases with T
- **Conclusion**: More time = more vega exposure, even though the ITM probability moves only modestly.

**Reason #4: Optionality Has More Value with More Time**
- **Math**: Time value of option proportional to √T
- **Intuition**: The "option" in option has more value with more runway
- **Example**:
  - Short-term: "I need the stock to move NOW"
  - Long-term: "I have time to wait for favorable moves"
- **Conclusion**: More optionality value → more affected by vol changes

---

**Visual Intuition - The Expanding Cone:**

```
Stock Price
    ↑
150 |           ╱╲  +2σ (1Y)
    |          ╱  ╲
140 |         ╱    ╲
    |        ╱╲     ╲  +1σ (1Y)
130 |       ╱  ╲     ╲
    |      ╱ ╲  ╲     ╲
120 |     ╱   ╲  ╲     ╲
    |    ╱  +1σ╲  ╲     ╲
110 |   ╱  (1M) ╲  ╲     ╲
    |  ╱         ╲  ╲     ╲
100 |━━━━━━━━━━━━━━━━━━━━━━━━━━→ Time
    |  ╲         ╱  ╱     ╱
 90 |   ╲  -1σ  ╱  ╱     ╱
    |    ╲ (1M)╱  ╱     ╱
 80 |     ╲   ╱  ╱     ╱
    |      ╲ ╱  ╱     ╱
 70 |       ╲╱  ╱     ╱  -1σ (1Y)
    |        ╲ ╱     ╱
 60 |         ╲╱     ╱
    |          ╲    ╱
 50 |           ╲  ╱  -2σ (1Y)
    |            ╲╱
   1M                1Y

The cone expands with √T
Wider cone = more vol matters!
```

> **💡 The Key Insight**:
> The "cone of uncertainty" expands as √T. Volatility determines the width of this cone. 
> The wider the cone, the more volatility matters → higher vega!

---

**Real-World Trading Analogies:**

> **🎯 Analogy #1: The Road Trip**
> - **1-hour drive**: Weather doesn't matter much (short vega)
> - **Cross-country trip**: Weather matters A LOT (high vega)
> - **Insight**: Longer journey = more exposure to uncertainty = more weather (volatility) sensitivity

> **🎯 Analogy #2: The Farmer's Harvest**
> - **Tomatoes** (90 days to harvest): One bad storm can ruin everything
> - **Oak tree** (20 years to maturity): Can weather many storms, needs consistent conditions
> - **Insight**: Longer-term assets are MORE sensitive to environment (volatility)

> **🎯 Analogy #3: The Lottery Ticket**
> - **Daily lottery**: Buy ticket, results tonight (low vol exposure)
> - **Annual lottery**: Hold ticket for months (high vol exposure)
> - **Insight**: Longer holding period = more time for fortunes to change = more volatility matters

---

**Practical Trading Implications:**

> **💼 Strategy Selection Based on Vega:**

**Use SHORT-Term Options (Low Vega) When:**
1. **You want directional exposure without vol risk**
   - Example: Earnings play where direction is clear
2. **You want to sell vol without too much vega exposure**
   - Example: Small covered call programs
3. **You expect vol to decline and want minimal impact**
   - Example: Post-earnings IV crush but holding past it
4. **You have limited capital and want leverage**
   - Example: Short-dated OTM calls for speculative trades

**Use LONG-Term Options (High Vega) When:**
1. **You want pure volatility exposure**
   - Example: VIX is low, expect vol spike in next 12 months
2. **You want to benefit from vol expansion**
   - Example: Buy 1-year calls before potential crisis
3. **You need sustained protection**
   - Example: Portfolio hedges with longer runway
4. **You want to sell vol with maximum collection**
   - Example: Selling 1-year puts for high premium income

**Calendar Spreads (Exploit Vega Differences):**
- **Buy longer-term** (high vega) + **Sell shorter-term** (low vega)
- **When vol spikes**: Long leg gains more than short leg loses
- **When vol drops**: Long leg loses more than short leg gains
- **Net effect**: Long vega position, benefits from vol increases

---

**Real-World Vega Trading Examples:**

**Example #1: The VIX Trade (Classic High-Vega Play)**
- **Setup**: VIX at 12 (historical low), expect mean reversion
- **Action**: Buy 1-year ATM SPX calls (high vega ~40)
- **Rationale**: When VIX spikes to 25, long-dated calls gain massively from vega
- **Result**: 13% vol increase × 40 vega = +USD 5.20 per contract from vega alone!

**Example #2: The Earnings Straddle (Low-Vega Timing)**
- **Setup**: Earnings in 2 days, expect big move
- **Action**: Buy 1-week straddle (low vega ~12), not 3-month (vega ~20)
- **Rationale**: Want directional exposure, not vol exposure
- **After earnings**: Vol crashes but move realized, low vega minimizes IV crush damage

**Example #3: The Portfolio Hedge (High-Vega Insurance)**
- **Setup**: Bull market, portfolio up 40%, worried about correction
- **Action**: Buy 1-year OTM puts (high vega), not 1-month puts
- **Rationale**: 
  - Don't know WHEN correction comes (need long runway)
  - When correction happens, vol spikes → high vega amplifies gains
- **Result**: Protection lasts long enough AND benefits from vol spike

**Example #4: The Premium Collection (High-Vega Income)**
- **Setup**: Want income from selling options
- **Action**: Sell 6-month ATM puts (vega ~28), not 1-month (vega ~12)
- **Rationale**:
  - Collect more premium upfront
  - Vega efficiency roughly same (~4.6 vega per dollar premium)
  - Fewer transactions (sell twice per year vs 12 times)
- **Trade-off**: Higher vega risk, but higher absolute premium

---

**Summary - The Vega-Time Relationship:**

**The Math:**
- ν = S × φ(d₁) × √T
- **Doubling time** → **√2 ≈ 1.41× more vega**
- **Quadrupling time** → **2× more vega**

**The Economics:**
1. **More uncertainty**: Expanding cone of possible outcomes
2. **More compounding**: Volatility accumulates over time
3. **More exercise probability**: More time to end ITM
4. **More optionality value**: Time value increases

**The Strategy:**
- **Long-term options**: For volatility plays and sustained exposure
- **Short-term options**: For directional plays and minimizing vol risk
- **Calendar spreads**: To exploit vega differences between maturities
- **Dynamic hedging**: Adjust maturity based on vol expectations

**The Professional's Rule:**
> "Match your option maturity to your time horizon AND vol expectations:
> - Short horizon + no vol view → Short-dated options
> - Long horizon + vol increase expected → Long-dated options
> - Vol trading → Use longest maturity affordable
> - Directional trading → Use shortest maturity that captures move"

---

<a id="exercise-12-7"></a>
### Exercise 12.7: Greeks at Expiration ⭐⭐ 🚨 **CRITICAL SAFETY WARNING**

**Given**: S = USD 100, K = USD 100 (ATM), σ = 25%, r = 3%, varying T from 10 days to 1 hour

> **🚨 CRITICAL SAFETY WARNING**: This exercise reveals one of the MOST DANGEROUS situations in options trading - holding ATM options near expiration. Professional traders call this "playing with fire" - the Greeks behave so erratically that even experienced traders can lose fortunes in minutes.
>
> **Real-world horror stories**:
> - Traders losing 6-figure sums on expiration Friday
> - Hedge funds blowing up from pin risk  
> - Retail accounts wiped out by gamma explosions
> - Market makers suffering massive losses from assignment risk
>
> **This is not theoretical - these disasters happen EVERY month!**

**Solution (Step-by-step)**:

> **🎯 The Expiration Countdown**: We're going to see how Greeks behave as time runs out. This is crucial for understanding "pin risk" and why professionals avoid certain positions near expiration.

**(a) What happens to Δ, Γ, Θ as T → 0 (annualized Θ)?**

| T (days) | Delta (Δ) | Gamma (Γ) | Theta (Θ) | **What This Means** |
|----------|-----------|-----------|-----------|---------------------|
| 10 | ≈ 0.516 | 0.0963 | -31.60 | **"Still manageable"** |
| 5 | ≈ 0.511 | 0.1363 | -44.09 | **"Getting dangerous"** |
| 1 | ≈ 0.505 | 0.3048 | -96.76 | **"Very dangerous"** |
| 6 hours | ≈ 0.503 | 0.6097 | -192.04 | **"Extremely dangerous"** |
| 1 hour | ≈ 0.501 | 1.4936 | -468.24 | **"Explosive!"** |

> **🔍 The Explosion Pattern**: Γ and annualized Θ blow up as T → 0 while Δ hovers near 0.5 for ATM. For daily Θ, divide by 365; it still becomes very large in magnitude near expiry.

**As T → 0:**
- **Delta**: Approaches 0.5 (50/50 chance)
  - *Story*: "At expiration, it's a coin flip - will it finish ITM or OTM?"
- **Gamma**: Explodes to infinity
  - *Story*: "Tiny stock moves cause massive delta changes!"
- **Theta**: Annualized Θ → −∞; daily Θ also becomes very large in magnitude.
  - *Story*: "Time decay accelerates sharply near expiry!"

> **💡 Key Insight**: Near expiry, small price changes can require huge hedge adjustments (high Γ), and time-decay is extreme (large |Θ|), making risk management very demanding.

#### **(b) Calculate the Gamma Explosion Factor**

**Calculate**: Γ(1 day) / Γ(10 days)

$$
\text{Explosion Factor} = \frac{0.3048}{0.0963} = 3.16
$$


> **🚨 What This 3.16× Explosion Means in Practice**:
>
> Going from 10 days to 1 day before expiration:
> - **Gamma triples** (3.16×)
> - **Hedge sensitivity triples** - need to rebalance 3× as often
> - **Transaction costs triple** - you're trading 3× as much
> - **P&L volatility triples** - swings become 3× larger
>
> **Real trading impact**:
> - Position that was "manageable" at 10 days → "dangerous" at 1 day
> - Hedging costs of "USD 100/day" → "USD 316/day"
> - P&L swings of "USD 1,000" → "USD 3,160"
>
> **Extreme explosion factors** (for reference):
> - **10 days → 1 hour**: Γ increases by **15.5×** (√240, since Γ ∝ 1/√T for ATM)
> - **1 day → 1 hour**: Γ increases by **4.9×** (√24)
>
> **This is why risk management systems often cannot handle** these explosion factors!

> **⚠️ Risk Management Reality**:
>
> Most risk systems break down near expiration:
> - VaR models fail (assume continuous distributions)
> - Delta hedges become impossible to maintain
> - Bid-ask spreads widen dramatically
> - Liquidity disappears when you need it most
>
> **This is why professionals EXIT before expiration, not hedge through it!**

#### **(c) Explain "Pin Risk" Using Your Calculations**

> **📌 Pin Risk Definition**: When the underlying stock price is very close to your option's strike price at expiration, creating massive uncertainty and uncontrollable risk.

**Scenario Setup**: You're long 100 ATM call contracts, strike USD 100, stock at USD 100.00, 1 hour to expiration.

**The numbers from our table**:
- **Per-option gamma at 1 hour**: Γ ≈ 1.49 (from the row above)
- **Your gamma**: 100 contracts × 1.49 ≈ **149**
- **What this means**: A USD 1 stock move changes your delta by ~149
- **Equivalent to**: ~14,900 shares of stock exposure change!

**The Three Nightmares of Pin Risk:**

##### **Nightmare #1: The Penny Game**
- **Stock at USD 99.99**: All 100 calls expire worthless → **Lost all premium**
- **Stock at USD 100.01**: All 100 calls expire ITM → **Automatic exercise, long 10,000 shares**
- **USD 0.02 difference = USD 10,000+ in P&L difference!**
- **You have ZERO control** over which way it goes in the final seconds

##### **Nightmare #2: Assignment Uncertainty**
- You don't know if you'll be assigned until **after market close** (sometimes 5:30 PM!)
- If assigned: You're suddenly **long 10,000 shares** at 4:01 PM
  - Can't trade after hours to hedge
  - Gap risk overnight or over the weekend
  - Margin requirements may be violated
- **Forced to hold unwanted position** until Monday opening!
- **Margin call risk**: Your account may not have USD 1M to cover 10,000 shares

##### **Nightmare #3: Last-Minute Moves**
- **3:59 PM**: Stock at USD 100.02 → Calls are ITM, you feel safe
- **4:00 PM**: Last trade at USD 99.98 → Calls expire worthless!
- **Final MINUTE determines everything**
- You have **ZERO ability to react**

> **🚨 Real-World Pin Risk Disaster** (anonymized example):
>
> **Friday, 3:55 PM**: 
> - Retail trader holds 200 ATM calls (USD 100 strike)
> - Stock: USD 100.05 (safely ITM, feeling confident)
> - Position value: ~USD 40,000
>
> **Friday, 3:58 PM**:
> - Small sell order moves stock to USD 99.97
> - Options now OTM!
> - Trader panics but can't exit (no bids)
>
> **Friday, 4:00 PM**:
> - Stock closes at USD 99.96
> - **Result**: All 200 calls expire worthless
> - **Total loss**: USD 40,000 in premium
>
> **Monday morning**:
> - Stock opens at USD 102.50 (positive news over weekend)
> - **If trader had stayed in**: Would have made USD 50,000+
> - **Instead**: Lost everything
>
> **Lesson**: Got pinned on the wrong side by USD 0.04

#### **(d) Why Do Professionals Avoid ATM Options on Expiration Day?**

> **🚫 THE PROFESSIONAL'S COMMANDMENTS FOR EXPIRATION**:

**Commandment #1: NEVER Hold ATM on Expiration Day**
- Close position by **Thursday** if possible
- **Latest**: Friday morning (before noon)
- **NEVER hold through 4:00 PM close**
- **Exception**: None for retail traders

**Commandment #2: Wide Berth Around ATM**
- If stock within **2% of strike** on expiration day → **CLOSE IMMEDIATELY**
- Don't try to squeeze last USD 0.05 of value
- **The risk far exceeds the reward** - always!

**Commandment #3: Deep ITM/OTM Only (If You Must Hold)**
- **Only acceptable**: >5% ITM (certain exercise) OR >5% OTM (certain expiry)
- Even then, be ready to exit on any pin move
- Watch for late-day volatility

**Commandment #4: Set Automatic Exits**
- Use **stop-loss orders**
- GTC (Good-Til-Canceled) orders to close at target
- **Don't trust yourself** to click fast enough at 3:59 PM
- Automate everything possible

**Commandment #5: Size Appropriately** 
- If you **MUST** hold near expiration: Use **10% of normal size**
- The gamma risk is 10× normal
- Position accordingly or don't trade at all

---

**Why Professionals NEVER Hold ATM at Expiration** (The Five Reasons):

**Reason #1: Gamma is Unmanageable**
- Changes too fast to hedge (1.49 at 1 hour!)
- Transaction costs become astronomical
- Slippage destroys any theoretical edge
- **You're guaranteed to lose on the hedge**

**Reason #2: Outcome is Binary**
- Either 100% loss OR large gain
- Based on **final tick** (literally)
- No middle ground, no gradual adjustment
- **Pure gambling**, not trading

**Reason #3: Assignment Risk**
- Don't know until **after close** (5:30 PM or later)
- Can't hedge the stock position
- Weekend gap risk if Friday expiration
- **Margin calls** possible Monday morning
- Account freeze risk

**Reason #4: Regulatory/Account Risk**
- Pattern day trader rules triggered
- Margin requirements spike unexpectedly
- Forced liquidation by broker possible
- **Account restrictions** can occur

**Reason #5: Opportunity Cost**
- Capital tied up in lottery ticket
- **Better opportunities elsewhere** always exist
- Risk-reward is terrible (negative expected value)
- **Your time** is worth more than this

---

**Professional Firm Policies** (actual examples from trading firms):

> **Mandatory Risk Controls**:
> - Many prop trading firms **PROHIBIT** holding ATM options on expiration day
> - **Violation = Immediate termination** (no second chances)
> - Risk management systems **auto-liquidate** at gamma thresholds
> - Some firms **close ALL options** 2 days before expiration
> - Market makers have **special exemptions** only (and huge capital buffers)

> **Alternative Strategies for Expiration Week**:
>
> **Instead of holding ATM options, professionals:**
> 1. **Roll forward**: Close expiring, open next month (keeps position)
> 2. **Convert to spread**: Sell closer-to-money option, caps risk
> 3. **Take profit/loss early**: Accept 80% of max profit to avoid 100% of risk
> 4. **Switch to futures/stock**: If you want exposure, use less risky instrument
> 5. **Exit completely**: Move to cash, wait for better setup
>
> **Golden Rule**: The last 1% of potential profit carries 99% of the risk!

---

**Expiration Day Safety Checklist**:

✅ **SAFE** (Low Risk):
- Options >5% OTM or >5% ITM
- Closed **2+ days** before expiration
- Position size <10% of normal
- Have stop-loss orders set

⚠️ **RISKY** (Proceed with Caution):
- Options 2-5% from strike
- 1 day to expiration
- Normal position size
- Monitoring constantly

🚨 **DANGER** (High Risk - Exit Recommended):
- Options within 2% of strike
- Expiration day (especially PM)
- Any significant size
- High gamma (>0.25)

☠️ **CATASTROPHIC** (Exit Immediately):
- ATM options (within 1% of strike)
- Last hour before expiration
- Any size >10 contracts
- Gamma >1.0

**When in doubt, GET OUT! No option position is worth risking your entire account!**

---

**Summary - Expiration Survival Guide**:

**The Mathematics Says**:
- Gamma → ∞ as T → 0
- Theta → -∞ as T → 0
- Delta becomes unstable
- **Risk becomes unmeasurable**

**The Trading Reality Is**:
- Pin risk can wipe out accounts
- Assignment risk creates unwanted positions
- Liquidity disappears when needed
- **You cannot win this game consistently**

**The Professional Response**:
- **EXIT EARLY** (Thursday or Friday morning)
- Never hold ATM at expiration
- **Use position limits** (10% max size)
- Have automated exits
- **Accept 80% of profit** rather than risk 100% loss

**Remember**: Greeks explode, but your account doesn't have to. Trade smart, exit early, live to trade another day!

---

<a id="exercise-12-8"></a>
### Exercise 12.8: Multi-Strike Greeks Profile ⭐⭐

**Given**: S = USD 100, T = 30 days, σ = 30%, r = 3%, strikes: USD 90, USD 95, USD 100, USD 105, USD 110

> **💡 What We're Learning**: This exercise shows us how Greeks behave across different strike prices. It's like taking a "Greeks tour" across the strike spectrum - from deep ITM to deep OTM!

**Solution (Step-by-step)**:

> **🎯 The Strike Spectrum**: We're going to see how each Greek changes as we move from deep ITM to deep OTM. This is crucial for understanding how to choose the right strikes for different strategies.

#### **(a) Comprehensive Greeks Analysis Across Strikes - The Complete Picture**

> **🔬 The Setup**: S = USD 100, T = 30 days (0.0822 years), σ = 30%, r = 3%

**Step 1: Calculate All Greeks for All Strikes**

**Complete Greeks Table with Detailed Analysis:**

| Strike | Moneyness | **N(d₂)** | Delta | Gamma | Theta | Vega | Rho | **Option Premium** | **What This Means** |
|--------|-----------|-------------|-------|-------|-------|------|-----|-------------------|---------------------|
| USD 90 | 10% ITM | 88.70% | 0.9026 | 0.0200 | -11.39 | 4.93 | 6.55 | USD 10.63 | Deep ITM - behaves like stock |
| USD 95 | 5% ITM | 71.97% | 0.7480 | 0.0371 | -18.74 | 9.15 | 5.61 | USD 6.59 | Slight ITM - balanced |
| USD 100 | ATM | 49.43% | 0.5286 | 0.0463 | -22.30 | 11.41 | 4.05 | USD 3.55 | **PEAK ACTION** |
| USD 105 | 5% OTM | 28.04% | 0.3101 | 0.0410 | -19.34 | 10.12 | 2.41 | USD 1.64 | Slight OTM - speculative |
| USD 110 | 10% OTM | 13.08% | 0.1500 | 0.0271 | -12.63 | 6.68 | 1.18 | USD 0.64 | Deep OTM - lottery ticket |

> **🔍 Pattern Discovery Across Strikes**:
> 1. **Delta**: Smooth S-curve from 0.90 → 0.15 (ITM to OTM)
> 2. **Gamma**: Beautiful bell curve, **peaks at ATM** (0.0463)
> 3. **Theta**: Bell curve (negative), **peaks at ATM** (-22.30)
> 4. **Vega**: Near-bell curve, **peaks at ATM** (11.41)
> 5. **Rho**: Decreases ITM→OTM, driven by N(d₂)

---

**Visual Representation - The Greeks Landscape:**

```
Greeks Across Strikes
    
DELTA (Probability-like)                 GAMMA (Bell Curve)
1.0 |•                                  0.05 |      •(ATM:0.0463)
    | ╲                                      |     ╱ ╲
0.8 |  •                                0.04 |    •   •
    |   ╲                                    |   ╱     ╲
0.6 |    •                              0.02 |  •       •
    |     ╲                                  | ╱         ╲
0.4 |      ╲                             0.0 |•___________•
    |       •                              $90 $95 $100 $105 $110
0.2 |        ╲
    |         •                         VEGA (Near-Bell Curve)
0.0 |__________•                          12 |      •(ATM:11.4)
  $90 $95 $100 $105 $110                    |     ╱ ╲
                                         10 |    •   •
THETA (Inverted Bell - Negative)            |   ╱     ╲
  0 |                                     6 |  •       •
    |                                        | ╱         ╲
-10 |                                     4 |•___________•
    |  •       •                           $90 $95 $100 $105 $110
-15 |   ╲     ╱
    |    •   •                          RHO (Decreasing)
-20 |     ╲ ╱                              7 |•
    |      •(ATM:-22.3)                      | ╲
  $90 $95 $100 $105 $110                  5 |  •╲
                                             |    • ╲
                                          3 |      ╲ •
                                             |        •
                                          1 |__________╲
                                           $90 $95 $100 $105 $110
```

---

**Step 2: Normalized Greeks Analysis - "Per Dollar of Premium"**

> **💰 Efficiency Analysis**: Which strike gives you the most bang for your buck?

| Strike | Premium | Δ/Premium | Γ/Premium | |Θ|/Premium | ν/Premium | **Best For** |
|--------|---------|-----------|-----------|-------------|-----------|--------------|
| USD 90 | USD 10.63 | 0.085 | 0.0019 | 1.07 | 0.46 | Stock replacement |
| USD 95 | USD 6.59 | 0.113 | 0.0056 | 2.84 | 1.39 | **Balanced exposure** |
| USD 100 | USD 3.55 | 0.149 | 0.0130 | 6.28 | 3.21 | **Maximum leverage** |
| USD 105 | USD 1.64 | 0.189 | 0.0250 | 11.79 | 6.17 | **Speculation** |
| USD 110 | USD 0.64 | 0.234 | 0.0423 | 19.73 | 10.44 | **Lottery play** |

> **🎯 Key Insights**:
> - **Gamma/Premium increases** as you go OTM (more leverage!)
> - **Vega/Premium increases** as you go OTM (more vol sensitivity per dollar)
> - **Theta/Premium increases** as you go OTM (higher time decay drag!)
> - **Trade-off**: OTM options give more leverage but higher decay rate

---

**Step 3: Greeks Ratios - The Fundamental Trade-Offs**

> **⚖️ Understanding the Built-In Trade-Offs**:

**Gamma-to-Theta Ratio (Higher is Better for Buyers):**

| Strike | Gamma | |Theta| | **Γ/|Θ| Ratio** | **Interpretation** |
|--------|-------|---------|-----------------|-------------------|
| USD 90 | 0.0200 | 11.39 | 0.00176 | Lowest ratio — ITM, mostly intrinsic value |
| USD 95 | 0.0371 | 18.74 | 0.00198 | Mid ratio — balanced position |
| USD 100 | 0.0463 | 22.30 | 0.00208 | Near best |
| USD 105 | 0.0410 | 19.34 | 0.00212 | **Slightly highest** ratio — OTM gets cheapest gamma per theta |
| USD 110 | 0.0271 | 12.63 | 0.00215 | **Highest** Γ/|Θ| ratio (OTM) |

> **💡 Insight**: Γ/|Θ| is roughly flat across strikes near ATM (≈0.0018–0.0022 per year-of-theta) and actually drifts slightly *higher* OTM. ATM has near-best ratio with the largest absolute gamma; OTM has slightly better ratio but tiny absolute gamma — different trade-offs!

**Vega-to-Premium Ratio (Volatility Exposure per Dollar):**

| Strike | Vega | Premium | **ν/Premium** | **Vol Sensitivity** |
|--------|------|---------|--------------|---------------------|
| USD 90 | 4.93 | USD 10.63 | 0.46 | Low vol leverage |
| USD 95 | 9.15 | USD 6.59 | 1.39 | Moderate vol leverage |
| USD 100 | 11.41 | USD 3.55 | **3.21** | High vol leverage |
| USD 105 | 10.12 | USD 1.64 | 6.17 | **Very high vol leverage** |
| USD 110 | 6.68 | USD 0.64 | 10.44 | **EXTREME vol leverage** |

> **⚠️ Warning**: OTM options give you HUGE vol exposure per dollar, but also expire worthless more often!

---

**Step 4: Dollar Impact Analysis - "What Does a 1% Move Do?"**

> **💵 Real Money Impact from 1% Stock Move (S: USD 100 → USD 101)**:

| Strike | Delta | **P&L from USD 1 move** | **% Return on Premium** | **Leverage Factor** |
|--------|-------|---------------------|------------------------|---------------------|
| USD 90 | 0.9026 | +USD 0.90 | +8.5% | 8.5× |
| USD 95 | 0.7480 | +USD 0.75 | +11.3% | 11.3× |
| USD 100 | 0.5286 | +USD 0.53 | **+14.9%** | **14.9×** |
| USD 105 | 0.3101 | +USD 0.31 | +18.9% | 18.9× |
| USD 110 | 0.1500 | +USD 0.15 | +23.4% | **23.4×** |

> **🎯 Leverage Sweet Spot**: Leverage grows monotonically OTM (because premium shrinks faster than delta) — at USD 110 you get **23×** percentage leverage on a USD 1 stock move (but lottery-ticket-style payoff distribution).

**What Does a 2% Vol Increase Do? (σ: 30% → 32%)**

| Strike | Vega | **P&L from 2% vol** | **% Return on Premium** | **Vol Leverage** |
|--------|------|---------------------|------------------------|------------------|
| USD 90 | 4.93 | +USD 0.10 | +0.9% | 0.9× |
| USD 95 | 9.15 | +USD 0.18 | +2.8% | 2.8× |
| USD 100 | 11.41 | +USD 0.23 | **+6.4%** | **6.4×** |
| USD 105 | 10.12 | +USD 0.20 | +12.3% | 12.3× |
| USD 110 | 6.68 | +USD 0.13 | +20.9% | **20.9×** |

> **⚠️ Risk-Reward**: OTM options give MASSIVE vol leverage, but have low absolute deltas!

---

**Step 5: Time Decay Analysis - "What Does 1 Day Cost?"**

> **⏰ Daily Time Decay (Theta / 365)**:

| Strike | Annual Theta | **Daily Theta** | **Days to Breakeven** | **Decay Rate** |
|--------|--------------|----------------|----------------------|----------------|
| USD 90 | -11.39 | -USD 0.031 | 341 days | 0.3% per day |
| USD 95 | -18.74 | -USD 0.051 | 128 days | 0.8% per day |
| USD 100 | -22.30 | -USD 0.061 | 58 days | **1.7% per day** |
| USD 105 | -19.34 | -USD 0.053 | 31 days | 3.2% per day |
| USD 110 | -12.63 | -USD 0.035 | 18 days | **5.4% per day** |

> **💡 The Shocking Reality**:
> - **ATM option**: Loses ~1.7% of value per day just from time decay
> - **OTM option (USD 110)**: Loses ~5.4% of value per day (because the denominator — the premium — is tiny)!
> - **Pattern**: Absolute |Θ| peaks ATM, but **percentage** decay accelerates OTM.

**Pattern Discovery**: 
- **Delta**: Smooth S-curve (ITM → OTM)
- **Gamma**: Beautiful bell curve, peaks at ATM
- **Theta**: Inverted bell curve, peaks (most negative) at ATM  
- **Vega**: Near-bell curve, peaks at ATM
- **Rho**: Decreases ITM→OTM

**Key Insight**: ATM options are the "action center" - highest Γ, |Θ|, and ν. This is where all the Greek risk is concentrated!

**(b) Plot all five Greeks vs strike price (how to read the curves):**

> **📈 The Greeks Landscape**: Each Greek tells a different story about sensitivity across strikes.

**The five Greeks and their stories:**

- **Delta**: "S-curve, highest for ITM, lowest for OTM"
  - *Story*: "ITM options move almost 1:1 with the stock, OTM options barely move"

- **Gamma**: "Peak at ATM (USD 100), decreases away from strike"
  - *Story*: "ATM options are most sensitive to small stock moves"

- **Theta**: "Peak at ATM, decreases away from strike"
  - *Story*: "ATM options lose value fastest from time decay"

- **Vega**: "Peaks near ATM, declines ITM/OTM"
  - *Story*: "Max φ(d₁) near ATM → max volatility sensitivity"

- **Rho**: "Varies with moneyness through N(d₂)"
  - *Story*: "Discounted strike sensitivity depends on probability weight N(d₂)"

> **🎯 Practical Meaning**: This means you can't escape high theta by choosing different strikes - if you want high gamma, you pay high theta!

**(c) Which strike has highest gamma? Highest vega? Highest |theta|?**

> **🏆 The Champions**: Let's identify the winners in each category!

- **Highest Gamma**: USD 100 (ATM) - 0.0463
  - *Translation*: "ATM options are most sensitive to stock price changes"

- **Highest Vega**: Near ATM (≈ USD 100) - 11.41
  - *Translation*: "Vega is maximized where φ(d₁) is largest (d₁≈0)"

- **Highest |Theta|**: USD 100 (ATM) - 22.30
  - *Translation*: "ATM options lose value fastest from time decay (in absolute dollar terms)"

> **💡 The Deep Insight**: This confirms that ATM options are the "action center" - they have the highest sensitivity to everything, including time decay!

**(d) Design a strategy that maximizes gamma while minimizing theta (trade-offs explicit):**

> **🎯 The Gamma-Theta Optimization**: This is the holy grail of options trading - high gamma with low theta cost!

**Strategy A (High Γ, accept Θ):** Long ATM straddle (buy both ATM call and put)

Let's calculate the combined Greeks:

 - **Gamma**: 2 × 0.0463 = **0.0926** (doubled!)
  - *Translation*: "Double the sensitivity to stock price changes"

 - **Theta**: 2 × (-22.30) = **-44.60** (doubled, annualized)
  - *Translation*: "Double the time decay cost - this is the price of high gamma"

 - **Net Delta**: 0.5286 + (0.5286 - 1) = **0.057** (≈ delta-neutral; small carry-asymmetry tilts the ATM straddle slightly long)
  - *Translation*: "Near zero directional bias - pure volatility play"

 - **Net Vega**: 11.41 + 11.41 = **22.82** (doubled)
  - *Translation*: "Double the volatility sensitivity"

> **💡 The Strategy Logic**: 
> - **Why ATM?**: Highest gamma per dollar spent
> - **Why straddle?**: Doubles gamma while maintaining delta neutrality
> - **The trade-off**: You pay double theta for double gamma

**Strategy B (Γ/Θ compromise):** Narrow near-ATM ratio spread (buy ATM, sell slightly OTM)
- Lowers net |Θ| by selling some time decay, keeps Γ concentrated near ATM

**Strategy C (Reduce |Θ| more, accept lower Γ):** Calendar (buy longer-dated ATM, sell shorter-dated ATM)
- Positive net ν, smaller net |Θ|; Γ lower than pure ATM straddle

> **⚠️ Risk Management Note**: This strategy is expensive to maintain due to high theta. You need significant stock movement to be profitable. Always calculate your break-even points and have an exit strategy!

> **💡 Pro Tip**: This is why professional traders often use this strategy for:
> - **Earnings plays**: High volatility expected
> - **Event-driven trading**: High uncertainty expected
> - **Volatility expansion**: When you expect volatility to increase

> **🔬 The Mathematical Beauty**: The relationship between gamma and theta is fundamental - you can't have high gamma without high theta. The ATM straddle is the most efficient way to maximize gamma while maintaining delta neutrality.

---

**End of Part A**

---

## Part B: Application - Hedging & Trading (Exercises 12.9-12.20)

<a id="exercise-12-9"></a>
### Exercise 12.9: Delta Hedging Setup ⭐⭐

**Given**: Sell 1000 call options: S = USD 100, K = USD 105, T = 30 days, σ = 25%, r = 3%

> **💡 What We're Learning**: This exercise teaches us the fundamentals of delta hedging - the bread and butter of options trading. It's like learning to drive a car - once you master delta hedging, you can navigate any options position!

**Solution**:

> **🎯 The Delta Hedging Journey**: We're going to set up a delta-neutral position and see how it behaves as the stock price moves. This is crucial for understanding how professional traders manage risk.

**(a) Calculate the option price and delta:**

> **🔬 The Foundation**: First, we need to know our starting point - the option price and delta.

**Step 1: Calculate d₁ and d₂**

$$
d_1 = \frac{\ln(100/105) + (0.03 + \frac{1}{2}(0.25)^2)(30/365)}{0.25\sqrt{30/365}} = \frac{-0.0488 + 0.0103}{0.25 \times 0.286} = -0.134
$$


$$
d_2 = d_1 - \sigma\sqrt{T} = -0.134 - 0.25 \times 0.286 = -0.205
$$


> **💡 Intuition Check**: d₁ = -0.134 means we're 0.134 standard deviations below the strike. Since d₂ = -0.205, we're even further below when we account for volatility over time.

**Step 2: Calculate the option price**

$$
C = SN(d_1) - Ke^{-rT}N(d_2) = 100 \times N(-0.134) - 105 \times e^{-0.03 \times 30/365} \times N(-0.205)
$$

$$
C = 100 \times 0.4467 - 105 \times 0.9975 \times 0.4188 = 44.67 - 43.88 = 0.79
$$


> **💰 The Option Value**: USD 0.79 per option, so USD 790 total for 1000 options.

**Step 3: Calculate delta**

$$
\Delta = N(d_1) = N(-0.134) = 0.4467
$$


> **🎯 Delta Insight**: At 44.67%, this means if the stock moves USD 1, our option value changes by about USD 0.45. We're slightly out-of-the-money, so delta is less than 0.5.

**(b) How many shares must you buy to be delta-neutral?**

> **⚖️ The Delta Balancing Act**: To be delta-neutral, we need to offset our option delta with stock.

**The Delta-Neutral Formula:**
Shares to buy = Δ × Number of options
Shares to buy = 0.4467 × 1000 = 446.7 shares

> **💡 The Logic**: Since we're short the options (negative delta), we need to buy shares (positive delta) to offset. We need to buy 447 shares to be delta-neutral.

> **🎯 Practical Meaning**: This means our position will be insensitive to small stock moves. If the stock moves USD 1, our option loses USD 0.45 per option, but our 447 shares gain USD 447, offsetting the loss.

**(c) Stock moves to USD 102. Calculate new delta and rebalancing need:**

> **📈 The Stock Move**: Now let's see what happens when the stock moves up USD 2.

**Step 1: Calculate new d₁ with S = USD 102**

$$
d_1 = \frac{\ln(102/105) + (0.03 + \frac{1}{2}(0.25)^2)(30/365)}{0.25\sqrt{30/365}} = \frac{-0.0288 + 0.0103}{0.0715} = -0.259
$$


**Step 2: Calculate new delta**

New delta: Δ = N(-0.259) = 0.3977

> **🔍 The Change**: Delta decreased from 0.4467 to 0.3977 - a change of -0.049.

**Step 3: Calculate rebalancing need**

- **Old delta**: 0.4467
- **New delta**: 0.3977
- **Change**: 0.3977 - 0.4467 = -0.049
- **Shares to trade**: -0.049 × 1000 = -49 shares (sell 49 shares)

> **💡 The Rebalancing Logic**: Since delta decreased, we need to reduce our stock position. We sell 49 shares, bringing our total to 398 shares.

> **🎯 Practical Meaning**: This is why delta hedging is dynamic - as the stock moves, our delta changes, and we need to rebalance to stay neutral.

**(d) Stock moves to USD 98. Calculate new delta and rebalancing need:**

> **📉 The Downward Move**: Now let's see what happens when the stock moves down USD 2.

**Step 1: Calculate new d₁ with S = USD 98**

$$
d_1 = \frac{\ln(98/105) + (0.03 + \frac{1}{2}(0.25)^2)(30/365)}{0.25\sqrt{30/365}} = \frac{-0.0693 + 0.0103}{0.0715} = -0.825
$$


**Step 2: Calculate new delta**

New delta: Δ = N(-0.825) = 0.2046

> **🔍 The Change**: Delta decreased dramatically from 0.4467 to 0.2046 - a change of -0.242.

**Step 3: Calculate rebalancing need**

- **Old delta**: 0.4467
- **New delta**: 0.2046
- **Change**: 0.2046 - 0.4467 = -0.242
- **Shares to trade**: -0.242 × 1000 = -242 shares (sell 242 shares)

> **💡 The Rebalancing Logic**: Since delta decreased significantly, we need to reduce our stock position substantially. We sell 242 shares, bringing our total to 205 shares.

> **🎯 Practical Meaning**: This shows how delta hedging becomes more aggressive as the stock moves away from the strike. The further OTM the option becomes, the less stock we need to hedge it.

> **⚠️ Risk Management Note**: This is why delta hedging can be expensive - you're constantly buying high and selling low as the stock moves. The key is to balance hedging costs with risk management needs.

> **📏 Units & Practicalities**
> - Round shares to the nearest whole share in execution.
> - Deltas are per option; multiply by quantity to size the hedge.
> - Record each trade to track cumulative costs accurately.

**(e) Total shares traded across both rebalances?**

> **📊 The Trading Summary**: Let's see how much trading we did to maintain our delta-neutral position.

- **Initial hedge**: +447 shares
- **After move to USD 102**: -49 shares (net: 398 shares)
- **After move to USD 98**: -242 shares (net: 156 shares)
- **Total traded**: 447 + 49 + 242 = 738 shares

> **💡 The Cost of Hedging**: We traded 738 shares to maintain delta neutrality across just two stock moves. This is why delta hedging can be expensive - you're constantly rebalancing as the stock moves.

> **🎯 Practical Trading Insight**: This is why:
> - **Transaction costs** matter in delta hedging
> - **Rebalancing frequency** affects profitability
> - **Position sizing** is critical for cost management
> - **Risk management** must balance hedging costs with exposure

---

**Complete Delta Hedging P&L Analysis**:

> **📊 Full Position P&L Breakdown**:
>
> **Premium collected (start)**: +USD 790 (sold 1000 calls at USD 0.79)
>
> **Stock trading activity**:
> - Initial: Buy 447 shares at USD 100 = -USD 44,700
> - Rebalance 1: Sell 49 shares at USD 102 = +USD 4,998
> - Rebalance 2: Sell 242 shares at USD 98 = +USD 23,716
> - **Net stock cost**: -USD 15,986
> - **Current holding**: 156 shares at USD 98 = USD 15,288
> - **Unrealized stock loss**: -USD 698
>
> **Transaction costs** (est. at USD 0.01/share):
> - 738 shares traded × USD 0.01 = -USD 7.38
>
> **Net P&L (simplified)**:
> - Premium: +USD 790
> - Stock loss: -USD 698
> - Transaction costs: -USD 7
> - **Total**: +USD 85
>
> **What this shows**:
> - We collected premium but paid most of it to hedge
> - Dynamic hedging has costs (buying high, selling low)
> - Still made profit because we started with positive theta
> - This is the reality of delta-neutral trading!

---

**Key Lessons from This Delta Hedging Exercise**:

> **Lesson #1: Delta Hedging Requires Constant Rebalancing**
> - Delta changes as stock moves (gamma effect)
> - Must adjust hedge frequently  
> - More volatility = more rebalancing = higher costs
> - **No "set and forget"** - it's truly dynamic!

> **Lesson #2: Dynamic Hedging Has Real Costs**
> - Transaction costs add up quickly
> - Buy high / sell low pattern emerges naturally
> - Frequency vs. cost trade-off is crucial
> - **Why**: Gamma makes you trade against the move

> **Lesson #3: You're Trading One Risk for Another**
> - **Eliminate**: Directional risk (delta)
> - **Keep**: Convexity risk (gamma) + Time decay (theta)
> - Net result depends on realized vol vs. implied vol
> - **Not risk-free** - just different risk!

> **Lesson #4: Real-World Complications Make It Harder**
> - **Bid-ask spreads**: Assume USD 0.02 spread = USD 14.76 more cost
> - **Market impact**: Large orders move prices unfavorably
> - **Timing**: Can't always trade at ideal prices
> - **Margin**: Capital costs and requirements
> - **Gaps**: Can't hedge overnight or weekend moves
> - **Slippage**: Especially bad in fast markets

---

**Professional Delta Hedging Best Practices**:

**1. Rebalancing Frequency Strategy**:
- **Market makers**: Every few minutes (automated)
- **Hedge funds**: 1-2 times per day
- **Retail traders**: Once per day maximum
- **Rule**: Balance hedging accuracy vs. transaction costs

**2. Tolerance Bands Approach**:
- Only rebalance when net delta exceeds threshold
- **Example**: Rebalance only when |net delta| > 50
- Reduces overtrading significantly
- **Prevents "churning"** your account

**3. Transaction Cost Management**:
- Factor in USD 0.01-0.05/share in costs minimum
- Use limit orders when possible (avoid market orders)
- Trade during liquid hours (10 AM - 3 PM EST)
- **Avoid first/last 30 minutes** (wider spreads)

**4. Greek Monitoring Protocol**:
- Track delta, gamma, theta **daily minimum**
- Know your break-even realized volatility
- Set alerts for gamma thresholds
- **Adjust strategy** if Greeks exceed comfort zone

**5. Position Limit Rules**:
- Many firms limit gamma exposure
- **Typical**: Don't exceed 10% of average daily volume
- Scale out if position grows too large
- **Always** have pre-defined exit plan

**6. When to Delta Hedge vs. When to Exit**:
- **Hedge if**: Position is core to strategy, costs are manageable
- **Exit if**: Gamma too high, costs exceed edge, near expiration
- **Golden rule**: If hedging costs > edge, just exit!

---

**Summary - The Complete Delta Hedging Workflow**:

**Setup Phase**:
1. Calculate option delta
2. Determine shares needed for neutrality
3. Execute initial hedge trade
4. Record all positions and costs

**Monitoring Phase**:
5. Track stock price movements
6. Recalculate delta as stock moves
7. Determine if rebalancing needed (tolerance bands)
8. Monitor gamma and theta exposure

**Rebalancing Phase**:
9. Calculate new delta requirement
10. Execute stock trade (buy or sell)
11. Record transaction costs
12. Update position Greeks

**Analysis Phase**:
13. Track cumulative P&L (option + stock + costs)
14. Compare to theoretical expectations
15. Adjust frequency if costs too high
16. Exit if no longer profitable

**This completes the delta hedging workflow - from theory to execution to continuous management!**

---

<a id="exercise-12-10"></a>
### Exercise 12.10: P&L Attribution Framework ⭐⭐

**Given**: Long 1000 calls (Δ=0.60, Γ=0.025, Θ=-0.12 daily, ν=0.28, ρ=0.05)
**Market moves**: Stock USD 100→USD 104, 1 day passes, vol +2%, rates +0.1%

> **💡 What We're Learning**: This exercise teaches us how to break down option P&L into its component parts. It's like being a detective - we can trace every dollar of profit or loss back to its source!
>
> **Why This Matters**: Professional traders do P&L attribution EVERY DAY. It answers critical questions:
> - "Did I make money from the direction I expected?"
> - "Was I hurt by time decay or helped by volatility?"
> - "Which Greek drove my results?"
> - "Was my trading strategy working as intended?"

**Solution (Step-by-step, keeping units consistent)**:

> **🎯 The P&L Detective Work**: We're going to see how each Greek contributed to our total P&L. Think of it as a "P&L autopsy" - we'll dissect every component to understand exactly what happened.

#### **(a) Calculate P&L from Each Greek**

> **🔬 The Attribution Framework**: We'll calculate P&L contributions in this order:
> 1. **Delta P&L**: From directional stock move
> 2. **Gamma P&L**: From convexity (second-order effect)
> 3. **Theta P&L**: From time decay
> 4. **Vega P&L**: From volatility change
> 5. **Rho P&L**: From interest rate change

---

##### **Contribution #1: Delta P&L - "The Directional Move"**

**The intuition:** Delta measures first-order sensitivity to stock price. If you're long delta and the stock rises, you make money!

**The formula:**

$$
\text{Delta PnL} = \Delta \times \Delta S \times \text{Quantity}
$$


**The calculation:**
- Δ = 0.60 (we have 60% of a share's exposure per option)
- ΔS = USD 104 - USD 100 = USD 4 (stock moved up USD 4)
- Quantity = 1,000 options

$$
\text{Delta PnL} = 0.60 \times 4 \times 1000 = \text{USD } 2{,}400
$$


> **💡 Delta Insight**: 
> - **What happened**: The stock moved up USD 4, and we had positive delta (0.60)
> - **Result**: We made **USD 2,400** from the directional move
> - **Per option**: USD 2.40 per option (0.60 × USD 4)
> - **Trading translation**: "Our long position benefited from the upward move"

---

##### **Contribution #2: Gamma P&L - "The Acceleration Bonus"**

**The intuition:** Gamma measures second-order sensitivity (convexity). Even if you're delta-neutral, you can make money from large moves in EITHER direction due to gamma!

**The formula:**

$$
\text{Gamma PnL} = \frac{1}{2}\Gamma \times (\Delta S)^2 \times \text{Quantity}
$$


**Why the ½?** This comes from the Taylor expansion - it's the second-order term!

**The calculation:**
- Γ = 0.025 (delta changes by 0.025 for each USD 1 stock move)
- (ΔS)² = 4² = 16 (we square the move!)
- Quantity = 1,000

$$
\text{Gamma PnL} = \frac{1}{2} \times 0.025 \times 16 \times 1000 = 0.0125 \times 16 \times 1000 = \text{USD } 200
$$


> **💡 Gamma Insight**: 
> - **What happened**: The large USD 4 move created convexity profit
> - **Result**: We made **USD 200** from gamma (on top of delta P&L!)
> - **Per option**: USD 0.20 per option
> - **Key insight**: Gamma P&L is always positive for long options (whether stock goes up OR down!)
> - **The math**: Notice how squaring the move (16) amplifies the effect

---

##### **Contribution #3: Theta P&L - "The Time Decay Cost"**

**The intuition:** Theta is the "rent" you pay for holding an option. Every day that passes, you lose value - this is the price of optionality!

**The formula:**

$$
\text{Theta PnL} = \Theta_{daily} \times \text{Quantity} \times \text{Days}
$$


**Important units check:** The problem states Θ = -0.12 daily (already in daily units)

**The calculation:**
- Θ_daily = -0.12 per option per day
- Days = 1
- Quantity = 1,000

$$
\text{Theta PnL} = -0.12 \times 1 \times 1000 = -\text{USD } 120
$$


> **💡 Theta Insight**: 
> - **What happened**: One day passed, and we lost time value
> - **Result**: We lost **USD 120** from time decay
> - **Per option**: Lost USD 0.12 per option
> - **Why negative?**: Long options always have negative theta (you're paying for optionality)
> - **Daily cost**: This is the "insurance premium" you pay each day

> **⚠️ Units Warning**: Always check if theta is daily or annual!
> - If annual: Divide by 365 to get daily
> - If daily: Use as-is
> - **Mixing units = wrong answer!**

---

##### **Contribution #4: Vega P&L - "The Volatility Bonus"**

**The intuition:** Vega measures sensitivity to implied volatility. When volatility rises, option values rise (all else equal)!

**The formula:**

$$
\text{Vega PnL} = \nu \times \Delta\sigma \times \text{Quantity}
$$


**Important units:** Vega (ν) is typically quoted "per 1.00 volatility change," so a 2% vol change = 0.02

**The calculation:**
- ν = 0.28 (per 1.00 volatility)
- Δσ = 0.02 (volatility increased by 2 percentage points)
- Quantity = 1,000

$$
\text{Vega PnL} = 0.28 \times 0.02 \times 1000 = \text{USD } 5.60
$$


> **💡 Vega Insight**: 
> - **What happened**: Implied volatility rose from (say) 25% to 27%
> - **Result**: We made **USD 5.60** from the vol increase
> - **Per option**: USD 0.0056 per option per 1% vol
> - **Why positive?**: Long options are always long vega (benefit from vol increases)
> - **Small impact**: Vol changes usually contribute less than directional moves

> **⚠️ Vega Units**: 
> - Some systems quote vega per 1% (multiply Δσ by 100)
> - Others quote per 1.00 (multiply Δσ by 1)
> - **Always check your system's convention!**

---

##### **Contribution #5: Rho P&L - "The Interest Rate Effect"**

**The intuition:** Rho measures sensitivity to interest rate changes. For calls, higher rates are slightly positive (reduces PV of strike you'll pay).

**The formula:**

$$
\text{Rho PnL} = \rho \times \Delta r \times \text{Quantity}
$$


**The calculation:**
- ρ = 0.05 (per 1.00 rate change)
- Δr = 0.001 (rates rose 0.1% = 10 basis points = 0.001 in decimal)
- Quantity = 1,000

$$
\text{Rho PnL} = 0.05 \times 0.001 \times 1000 = \text{USD } 0.05
$$


> **💡 Rho Insight**: 
> - **What happened**: Interest rates rose by 10 basis points (0.1%)
> - **Result**: We made **USD 0.05** from the rate increase
> - **Per option**: USD 0.00005 per option (basically nothing!)
> - **Why so small?**: Rho effects are minimal for short-dated options
> - **Practical reality**: Traders often ignore rho for options < 1 year

---

#### **(b) Calculate Total P&L from Greeks**

> **📊 The Grand Total**: Now let's add up all the Greek contributions and see the complete picture!

**P&L Attribution Summary:**

| Greek | Contribution | Percentage of Total |
|-------|--------------|---------------------|
| **Delta** | +USD 2,400.00 | 96.6% |
| **Gamma** | +USD 200.00 | 8.0% |
| **Theta** | -USD 120.00 | -4.8% |
| **Vega** | +USD 5.60 | 0.2% |
| **Rho** | +USD 0.05 | 0.0% |
| **Total** | **+USD 2,485.65** | **100%** |

> *Percentage column*: each Greek's signed contribution divided by the **net** total of USD 2,485.65. The numbers sum to 100% as a signed identity (positive Greeks add, theta subtracts).

$$
\text{Total PnL} = 2{,}400 + 200 - 120 + 5.60 + 0.05 = \text{USD } 2{,}485.65
$$


> **🎯 The P&L Story - What Really Drove Our Results**: 
>
> **1. Delta dominated (96.6%)**: The directional move accounted for almost all our profit
> - **Lesson**: When you have delta exposure and the stock moves, that's what matters most!
>
> **2. Gamma helped (8.0%)**: Convexity added a nice bonus
> - **Lesson**: Large moves create extra profit from gamma - this is why traders love volatility
>
> **3. Theta hurt us (-4.8%)**: But the cost was manageable
> - **Lesson**: Time decay is the "rent" we pay for having the position
>
> **4. Vega barely mattered (0.2%)**: Despite a 2% vol increase!
> - **Lesson**: Vol changes need to be much larger to compete with directional moves
>
> **5. Rho was irrelevant (0.0%)**: As expected for short-dated options
> - **Lesson**: Ignore rho for short-term trading

> **💡 Key Trading Insight**: This P&L profile tells us we were running a **directional strategy**. We had positive delta and benefited from the stock move. If we wanted a pure volatility play, we would have hedged delta to zero.

> **📚 Professional Practice**: Traders review this breakdown daily to ensure their actual P&L matches their intended strategy:
> - **Directional trader**: Should see most P&L from delta
> - **Gamma scalper**: Should see P&L from gamma (with delta hedge)
> - **Vol trader**: Should see P&L from vega (with delta/gamma hedged)

---

#### **(c) If Actual P&L = USD 4,200 and Greeks Predict USD 4,050, What's the Residual?**

> **🔍 The Mystery**: Sometimes your actual P&L doesn't match what your Greeks predicted! This "unexplained P&L" is called the **residual** or **P&L explain gap**.

**Note**: The problem gives two different numbers - let's use our calculated Greeks P&L (USD 2,485.65) as one scenario, and then address the hypothetical USD 4,050 scenario.

**Scenario 1: Using our calculated Greeks P&L**

$$
\text{Residual} = \text{Actual PnL} - \text{Greeks PnL} = 4{,}200 - 2{,}485.65 = \text{USD } 1{,}714.35
$$


> **🚨 The Large Residual**: We made **USD 1,714.35 MORE** than the Greeks predicted! This is a **41% unexplained gap** - that's huge and demands investigation!

$$
\text{Explained share} = \frac{2{,}485.65}{4{,}200} = 0.592 \text{ (i.e. about 59.2 percent)}
$$


> **💡 What This Means**: 
> - Only 59% of our P&L is explained by standard Greeks
> - 41% came from somewhere else
> - **This is a red flag** - good risk management requires understanding ALL sources of P&L

**Scenario 2: Using the hypothetical USD 4,050 Greeks P&L**

$$
\text{Residual} = 4{,}200 - 4{,}050 = \text{USD } 150
$$


> **✅ Small Residual**: Only USD 150 unexplained (3.6% of total). This is much more typical and acceptable in practice!

---

#### **(d) List Possible Causes for P&L Residuals**

> **🔬 The Investigation**: What causes the gap between Greeks-predicted P&L and actual P&L? Let's explore the most common culprits!

**Top 5 Causes of P&L Residuals:**

##### **1. Higher-Order Greeks (Vanna, Volga, Charm)**

**What they are:**
- **Vanna**: $\frac{\partial^2 V}{\partial S \partial \sigma}$ - Delta's sensitivity to volatility
- **Volga**: $\frac{\partial^2 V}{\partial \sigma^2}$ - Vega's sensitivity to volatility
- **Charm**: $\frac{\partial^2 V}{\partial S \partial t}$ - Delta's sensitivity to time

**Why they matter:**
When BOTH stock price and volatility change (like in our example: USD 100→USD 104 AND vol +2%), first-order Greeks miss the interaction effects.

**Example impact:**
- Stock up USD 4 AND vol up 2% creates vanna effect
- For large moves, can add USD 100-500 to P&L

> **💡 Expert Insight**: If you see large residuals during volatile markets, vanna and volga are likely culprits!

##### **2. Volatility Surface Changes (Not Just Parallel Shifts)**

**What happens:**
- Our Greeks assume volatility moves uniformly
- Reality: Vol smile/skew changes shape
- Different strikes see different vol changes

**Example:**
- ATM vol rises 2%
- OTM vol rises 3%
- ITM vol rises 1%
- Our single "vega" Greek misses this complexity

> **💡 Trading Reality**: Volatility surface modeling is a specialized field - simple Greeks don't capture it!

##### **3. Bid-Ask Spreads and Liquidity Effects**

**What happens:**
- Greeks assume you can trade at mid-market prices
- Reality: You sell at bid, buy at ask
- Large positions have market impact

**Example impact:**
- 1000 contracts × USD 0.10 spread = USD 100 slippage
- Market impact on large trades
- Cannot execute at theoretical "fair value"

> **💡 Practical Note**: This is why high-frequency traders care so much about minimizing spreads!

##### **4. Timing and Path Effects**

**What happens:**
- Greeks are calculated at ONE point in time
- Stock price moves continuously during the day
- Your Greeks change as the stock moves

**Example:**
- Greeks calculated at open: Δ=0.60
- Stock rallies during day
- By close: Δ=0.75
- But we used 0.60 for the whole move!

> **💡 Solution**: More frequent Greeks updates, or use "average Greeks" over the period

##### **5. Model Risk and Assumption Violations**

**Black-Scholes assumptions that might be violated:**
- **Continuous trading**: Markets actually close, have gaps
- **No jumps**: Stocks can jump on news (earnings, acquisitions)
- **Constant volatility**: Vol actually changes
- **Lognormal returns**: Real returns have fat tails

**Example:**
- Stock gaps up USD 4 overnight on earnings
- Black-Scholes assumes continuous path
- Realized profit > Greeks prediction

> **💡 When to worry**: During earnings, news events, market crashes - that's when model assumptions break down most!

---

**Summary Table: Typical Residual Sizes**

| Residual Size | Likely Cause | Action Needed |
|--------------|--------------|---------------|
| < 2% of P&L | Normal | None - acceptable |
| 2-5% | Bid-ask, timing | Monitor, but OK |
| 5-10% | Higher-order Greeks | Consider vanna/volga |
| 10-20% | Smile changes, jumps | Investigate model |
| > 20% | Major issue | **Urgent investigation!** |

> **🎯 Professional Standard**: 
> - **Daily P&L explains < 5%** residual → Good
> - **Weekly P&L explains < 10%** residual → Acceptable
> - **Monthly P&L explains < 15%** residual → Monitor closely
>
> If residuals consistently exceed these thresholds, your risk management model needs improvement!

> **💡 Pro Tip**: The best traders maintain a "P&L explain journal" where they document every large residual and its cause. Over time, this builds intuition for when Greeks will be inaccurate.

---

<a id="exercise-12-11"></a>
### Exercise 12.11: Optimal Rebalancing Frequency ⭐⭐⭐

**Given**: Γ = 0.03, σ = 30%, S = USD 150, transaction cost c = USD 0.015/share

> **💡 What We're Learning**: This exercise reveals the fundamental trade-off in delta hedging - the balance between hedging accuracy and transaction costs. It's like finding the perfect speed for a car - too fast wastes fuel, too slow wastes time!

**Solution**:

> **🎯 The Hedging Optimization**: We're going to find the optimal frequency for rebalancing our delta hedge. This is crucial for understanding how professional traders manage the cost-benefit of hedging.

#### **(a) Derive the Optimal Rebalancing Frequency Formula - The Complete Story**

> **🔬 The Mathematical Framework**: We need to balance two competing costs - hedging error and transaction costs. This is a classic optimization problem!

---

**Step 1: Understanding the Cost Components**

**Cost #1: Hedging Error (Delta Mismatch)**

Between rebalances, the underlying stock price changes, but our hedge stays fixed. This creates a delta mismatch.

**The Physics**: Delta changes with stock price according to gamma:

$$
\text{Delta change} \approx \Gamma \times \text{Stock move}
$$

For a time interval Δt between rebalances:
- **Stock variance**: σ²S²Δt
- **Delta variance**: Γ²σ²S⁴Δt
- **Hedging error (P&L variance)**: ~Γσ²S²Δt

**Cost #2: Transaction Costs**

Each rebalance costs $c$ per share traded.
- **Rebalances per day**: f
- **Daily transaction cost**: f × c

---

**Step 2: The Total Daily Cost Function**

**Hedging Error Cost:**
- Time between rebalances: Δt = 1/f days
- Hedging error variance: Γσ²S²/f
- **Cost**: We value this as ½Γσ²S²/f (using variance as a cost measure)

**Transaction Cost:**
- **Cost**: f × c (frequency × cost per trade)

**Total Daily Cost:**

$$
C(f) = f \cdot c + \frac{\Gamma \sigma^2 S^2}{2f}
$$


> **📊 Visual Representation**:
>
> ```
> Cost (USD)
>    ↑
>    |     Transaction Cost (fc)
>    |    /
>    |   / ___________  Total Cost
>    |  / /
>    | / /
>    |/_/____________ Hedging Error Cost
>    |        \      (Γσ²S²/2f)
>    |         \
>    |          \
>    |___________\________________→ Frequency (f)
>                f*
>             (optimal)
> ```

> **💡 The Key Insight**:
> - **Transaction cost** increases linearly with frequency (line going up)
> - **Hedging error** decreases with frequency (hyperbola going down)
> - **Total cost** has a U-shape with a minimum at f*

---

**Step 3: Finding the Optimal Frequency**

To minimize total cost, take derivative and set to zero:

$$
\frac{dC}{df} = c - \frac{\Gamma \sigma^2 S^2}{2f^2} = 0
$$


Solving for f:

$$
c = \frac{\Gamma \sigma^2 S^2}{2f^2}
$$


$$
f^2 = \frac{\Gamma \sigma^2 S^2}{2c}
$$


$$
f^{\ast} = \sqrt{\frac{\Gamma \sigma^2 S^2}{2c}}
$$


> **🎯 The Optimal Formula**: This is the **square root rule** for optimal rebalancing!

---

**Step 4: Intuitive Understanding of the Formula**

Let's break down what each parameter means:

$$
f^{\ast} = \sqrt{\frac{\Gamma \sigma^2 S^2}{2c}} = \frac{1}{\sqrt{2c}} \times \underbrace{\Gamma^{1/2} \sigma S}_{\text{Hedging risk}}
$$


**Parameter Effects:**

| Parameter | Effect on f* | **Intuition** |
|-----------|-------------|---------------|
| **Γ ↑** | f* ↑ | More gamma → bigger delta changes → need more frequent hedging |
| **σ ↑** | f* ↑ | More volatility → bigger price moves → need more frequent hedging |
| **S ↑** | f* ↑ | Higher stock price → bigger dollar moves → need more frequent hedging |
| **c ↑** | f* ↓ | Higher costs → rebalance less frequently |

> **💡 The Beautiful Symmetry**:
> - Hedging risk (Γσ²S²) is proportional to f*²
> - Transaction cost (c) is inversely proportional to f*²
> - **They balance perfectly at the optimal point!**

---

**Step 5: The Economics at the Optimum**

At the optimal frequency f*, something magical happens:

**Transaction cost** = **Hedging error cost**

Let's verify:
- Transaction cost: $f^{\ast} \cdot c$
- Hedging error cost: $\frac{\Gamma \sigma^2 S^2}{2f^{\ast}}$

At optimum:

$$
f^{\ast} \cdot c = \sqrt{\frac{\Gamma \sigma^2 S^2}{2c}} \cdot c = \sqrt{\frac{\Gamma \sigma^2 S^2 \cdot c^2}{2c}} = \sqrt{\frac{\Gamma \sigma^2 S^2 \cdot c}{2}}
$$


$$
\frac{\Gamma \sigma^2 S^2}{2f^{\ast}} = \frac{\Gamma \sigma^2 S^2}{2\sqrt{\frac{\Gamma \sigma^2 S^2}{2c}}} = \sqrt{\frac{\Gamma \sigma^2 S^2 \cdot c}{2}}
$$


**They're equal!** ✅

> **🎯 The Optimality Condition**: At the optimal frequency, the marginal benefit of more frequent hedging exactly equals the marginal cost!

---

**The Complete Formula with Units:**

$$
f^{\ast} = \sqrt{\frac{\Gamma \times \sigma^2 \times S^2}{2c}}   \text{rebalances per day}
$$


where:
- Γ = gamma (per USD 1 move in stock)
- σ = annual volatility (as a decimal, e.g., 0.30 for 30%)
- S = stock price (USD)
- c = transaction cost (USD per share)

> **⚠️ Units Warning**: Make sure σ is annual volatility (not daily!), since we're calculating daily rebalancing frequency!

**(b) Calculate $f^{\ast} = \sqrt{\frac{\Gamma \sigma^2 S^2}{2c}}$ in rebalances per day:**

> **🧮 The Calculation**: Let's plug in our numbers to find the optimal frequency.

$$
f^{\ast} = \sqrt{\frac{0.03 \times (0.30)^2 \times (150)^2}{2\times 0.015}} = \sqrt{\frac{60.75}{0.03}} = \sqrt{2025} = 45.0
$$


**f* = 45.0 rebalances per day**

> **🚨 The Reality Check**: 45 rebalances per day means rebalancing roughly every 8.5 minutes—still impractical for most traders.

> **💡 Practical Insight**: This shows why high-frequency trading firms invest heavily in automated systems - manual rebalancing at this frequency is impossible.

**(c) If volatility doubles, by what factor does f* increase?**

> **📈 The Volatility Effect**: Let's see how volatility affects our optimal frequency.

If σ doubles, then σ² quadruples, so $f^{\ast}$ increases by $\sqrt{4}=2$.

> **💡 The Intuition**: Higher volatility means more hedging error, so we need to rebalance more frequently. The relationship is quadratic - double the volatility, quadruple the hedging error.

> **🎯 Practical Meaning**: This is why high-volatility environments are so expensive to hedge - you need to rebalance constantly!

**(d) If transaction costs double, by what factor does f* decrease?**

> **💰 The Cost Effect**: Let's see how transaction costs affect our optimal frequency.

If c doubles, then f* decreases by √(1/2) = 0.707.

> **💡 The Intuition**: Higher transaction costs mean rebalancing is more expensive, so we do it less frequently. The relationship is inverse - double the costs, halve the frequency.

> **🎯 Practical Meaning**: This is why institutional traders negotiate better commission rates - lower costs allow more frequent hedging.

#### **(e) Comprehensive Sensitivity Analysis - The Complete Picture**

> **📊 The Sensitivity Analysis**: Let's see how the optimal frequency changes with different parameters and what this means for different market participants.

---

**Complete Sensitivity Table with Cost Analysis:**

| σ | c (USD) | f* (rebalances/day) | **Time Between** | **Daily Trans Cost** | **Daily Hedge Error** | **Total Daily Cost** | **Market Participant** |
|---|-------|-------------------|------------------|---------------------|----------------------|---------------------|----------------------|
| 20% | USD 0.01 | 36.7 | 11 min | USD 0.37 | USD 0.37 | USD 0.73 | Retail trader |
| 20% | USD 0.02 | 26.0 | 15 min | USD 0.52 | USD 0.52 | USD 1.04 | Small fund |
| 20% | USD 0.05 | 16.4 | 24 min | USD 0.82 | USD 0.82 | USD 1.64 | High-cost env |
| 30% | USD 0.01 | 55.1 | 7 min | USD 0.55 | USD 0.55 | USD 1.10 | Active trader |
| 30% | USD 0.015 | 45.0 | 9 min | USD 0.67 | USD 0.67 | USD 1.35 | **BASE CASE** |
| 30% | USD 0.02 | 39.0 | 10 min | USD 0.78 | USD 0.78 | USD 1.56 | Standard fund |
| 40% | USD 0.01 | 73.5 | 5 min | USD 0.73 | USD 0.73 | USD 1.47 | HFT with low costs |
| 40% | USD 0.02 | 52.0 | 8 min | USD 1.04 | USD 1.04 | USD 2.08 | Institutional |
| 40% | USD 0.05 | 32.9 | 12 min | USD 1.64 | USD 1.64 | USD 3.29 | Crisis period |
| 60% | USD 0.01 | 110.2 | 4 min | USD 1.10 | USD 1.10 | USD 2.20 | HFT in vol spike |
| 60% | USD 0.02 | 77.9 | 5 min | USD 1.56 | USD 1.56 | USD 3.12 | Inst in vol spike |
| 60% | USD 0.05 | 49.3 | 8 min | USD 2.46 | USD 2.46 | USD 4.93 | 2008 crisis level |

> **💡 Key Observations**:
> 1. **At optimum, transaction cost = hedging error cost** (equal in each row!)
> 2. **Total cost scales as √(Γσ²S²c)** (see the pattern?)
> 3. **Higher volatility = higher total cost** (even with optimal hedging)
> 4. **Higher transaction costs = higher total cost** (even with optimal adjustment)

---

**Pattern Analysis - How f* Scales:**

> **📐 Scaling Laws**:

**Volatility Scaling:**
| Volatility Change | f* Change | Example |
|------------------|-----------|---------|
| σ → 2σ | f* → 2f* | 30% → 60% at c=USD 0.015: f* goes 45 → 110 (slightly more than 2× because we cross c too here) |
| σ → 3σ | f* → 3f* | 20% → 60% at fixed c=USD 0.01: f* goes 36.7 → 110.2 (≈3×) |
| σ → σ/2 | f* → f*/2 | 40% → 20% at fixed c=USD 0.01: f* goes 73.5 → 36.7 (≈½) |

**Cost Scaling:**
| Cost Change | f* Change | Example |
|-------------|-----------|---------|
| c → 4c | f* → f*/2 | USD 0.01 → USD 0.04 at σ=30%: f* goes 55.1 → 27.6 |
| c → 9c | f* → f*/3 | USD 0.01 → USD 0.09 at σ=30%: f* goes 55.1 → 18.4 |
| c → c/4 | f* → 2f* | USD 0.04 → USD 0.01 at σ=30%: f* goes 27.6 → 55.1 |

> **🎯 The Square Root Laws**:
> - **f* ∝ σ**: Linear in volatility
> - **f* ∝ 1/√c**: Inverse square root in costs
> - **Doubling vol requires doubling frequency**
> - **Halving costs only increases frequency by √2 ≈ 1.4×**

---

**Real-World Case Studies - Who Hedges at What Frequency?**

**Case Study #1: High-Frequency Market Maker** (S = USD 150 fixed throughout)
- **Parameters**: σ = 30%, c = USD 0.001 (near-zero costs), Γ = 0.03
- **Optimal f***: √(0.03 × 0.09 × 22500 / 0.002) = √30,375 = **174.3 rebalances/day**
- **Time between**: ~2.2 minutes
- **Strategy**: Fully automated, algo-driven hedging
- **Reality**: Actually hedge even MORE frequently for risk management
- **Key**: Low costs make frequent hedging profitable

**Case Study #2: Institutional Options Desk** (S = USD 150)
- **Parameters**: σ = 30%, c = USD 0.02 (bulk rates), Γ = 0.03
- **Optimal f***: 39.0 rebalances/day
- **Time between**: ~10 minutes
- **Strategy**: Semi-automated with manual oversight
- **Reality**: Use tolerance bands (±0.1 delta) to reduce frequency
- **Key**: Balance automation costs with hedging precision

**Case Study #3: Retail Option Seller** (S = USD 150)
- **Parameters**: σ = 30%, c = USD 0.10 (retail commissions), Γ = 0.03
- **Optimal f***: √(0.03 × 0.09 × 22500 / 0.20) = **17.4 rebalances/day**
- **Time between**: ~22 minutes
- **Strategy**: Manual monitoring, trade on breaches
- **Reality**: Typically hedge 3-5 times per day (sub-optimal!)
- **Key**: High costs make frequent hedging prohibitive

**Case Study #4: Crisis Period (2008, March 2020)** (S = USD 150)
- **Parameters**: σ = 80%, c = USD 0.05 (wide spreads), Γ = 0.03
- **Optimal f***: √(0.03 × 0.64 × 22500 / 0.10) = **65.7 rebalances/day**
- **Time between**: ~6 minutes
- **Strategy**: Aggressive hedging despite high costs
- **Reality**: Many firms hedged even MORE frequently (risk limits)
- **Key**: When volatility spikes, you MUST hedge more, even if expensive

**Case Study #5: Low-Volatility Environment (2017)** (S = USD 150)
- **Parameters**: σ = 10%, c = USD 0.01, Γ = 0.03
- **Optimal f***: √(0.03 × 0.01 × 22500 / 0.02) = **18.4 rebalances/day**
- **Time between**: ~21 minutes
- **Strategy**: Relaxed hedging schedule
- **Reality**: Many firms hedged less frequently (complacency!)
- **Key**: Low vol lulls traders into under-hedging

---

**Advanced Considerations for Professional Traders:**

> **🎓 Beyond the Basic Formula**:

**1. Tolerance Bands (Practical Implementation)**

Instead of continuous rebalancing, use tolerance bands:
- **Delta tolerance**: ±0.05 to ±0.15
- **Rebalance only when outside band**
- **Effective frequency**: ~50% of theoretical f*
- **Cost savings**: 30-50% reduction in transactions

**Example:**
- Theoretical f* = 45/day
- With ±0.10 delta band: Actual ~25/day
- Transaction cost savings: 44%
- Hedging error increase: 22%
- **Net benefit: Often positive!**

**2. Market Impact (Large Positions)**

For large positions, transaction cost includes market impact:
- **Effective c** = explicit cost + market impact
- Market impact ∝ (trade size)/(avg daily volume)
- **Result**: Lower optimal frequency for large positions

**Example:**
- Position: 10,000 options (large)
- Stock ADV: 5M shares
- Hedge size: ~5,000 shares per rebalance
- Market impact: ~0.02% = USD 0.03/share
- **Effective c**: USD 0.01 + USD 0.03 = USD 0.04 (4× higher!)
- **Optimal f***: Cut by √4 = 2× (rebalance half as often)

**3. Inventory Risk vs Transaction Costs**

Firms with risk limits may need to hedge MORE frequently than optimal:
- **Risk-adjusted f***: max(f_optimal, f_risk_limit)
- **Cost**: Higher transaction costs, but meets risk requirements
- **Trade-off**: Pay more for better risk management

**4. Time-Varying Volatility**

In reality, σ changes constantly:
- **Intraday patterns**: Higher vol at open/close
- **Event risk**: Earnings, FOMC, geopolitical events
- **Adaptive strategy**: Increase f during high-vol periods

**Dynamic Formula:**

$$
f^{\ast}(t) = \sqrt{\frac{\Gamma \sigma^2(t) S^2(t)}{2c}}
$$


**5. Multi-Asset Portfolios**

For portfolios with many options:
- **Net gamma**: Sum of all gammas
- **Effective vol**: Portfolio volatility (with correlations)
- **Optimal frequency**: Based on net exposure

**Example:**
- Long 1000 calls (Γ = 0.02 each): Net Γ = +20
- Short 500 calls (Γ = 0.02 each): Net Γ = -10
- **Portfolio net gamma**: +10 (need less frequent hedging!)

---

**Summary - The Practical Rebalancing Guide**:

**The Formula:**

$$
f^{\ast} = \sqrt{\frac{\Gamma \sigma^2 S^2}{2c}}
$$


**The Scaling Laws:**
- **f* ∝ σ**: Linear in volatility
- **f* ∝ √Γ**: Square root in gamma
- **f* ∝ S**: Linear in stock price
- **f* ∝ 1/√c**: Inverse square root in costs

**The Professional's Approach:**
1. **Calculate theoretical f*** using the formula
2. **Apply tolerance bands** (reduce by 30-50%)
3. **Adjust for market impact** (large positions)
4. **Check risk limits** (may need to hedge more)
5. **Monitor and adapt** (adjust as σ changes)

**The Reality Check:**
- **Retail traders**: 3-5 times per day (high costs)
- **Institutional**: 20-40 times per day (moderate costs)
- **HFT/Market makers**: 100+ times per day (near-zero costs)
- **Crisis periods**: Everyone hedges MORE frequently (risk management overrides cost optimization)

**The Key Insight:**
The optimal frequency balances two costs perfectly - but in practice, risk management, operational constraints, and time-varying parameters all matter! The formula gives you the starting point, but judgment and experience determine the final strategy.

---

<a id="exercise-12-12"></a>
### Exercise 12.12: Transaction Cost Impact ⭐⭐⭐

**Given**: Delta hedge 1000 calls (Γ=0.02) over 5 days with σ=25%, S=USD 100

> **💡 What We're Learning**: This exercise shows us how transaction costs affect our hedging strategy. It's like choosing between a fast car (high frequency) and a fuel-efficient car (low frequency) - the best choice depends on the cost of fuel!

**Solution**:

> **🎯 The Cost-Benefit Analysis**: We're going to compare different hedging frequencies to see how transaction costs affect our optimal strategy. This is crucial for understanding why some traders hedge more frequently than others.

#### **(a) Compare Three Strategies - The Complete Cost-Benefit Analysis**

> **🔬 The Setup**: 
> - Position: Long 1000 calls
> - Gamma: 0.02 per contract
> - Stock: USD 100, volatility: 25% annual
> - Period: 5 trading days
> - Transaction cost: USD 0.01 per share per rebalance

**The Mathematical Framework:**

For hedging a long option position (we use a simple textbook proxy where σ is annual, T is in years, and the position is N contracts):

- **Hedging error std (one period)** = $\Gamma_{N} \times \sigma \times S \times \sqrt{T/n}$
  - Where $\Gamma_{N} = N \times \Gamma$ is the position dollar-gamma per unit move (N contracts times per-contract gamma), $T = 5/252$ years, $n$ = number of rebalances over the horizon $T$.
  - This shows hedging error decreases as $1/\sqrt{n}$.
- **Transaction cost** = n × c × position size (shares)
  - Scales linearly with n.

**Units check (critical!):** σ is *annual* volatility; T must be in *years*. Using T in days here mixes units and inflates the numbers by ≈√252. Below we use T = 5/252 ≈ 0.01984 years.

---

**Strategy #1: Static Hedge (n=1) - "Set and Forget"**

**How it works:**
- Delta hedge once at inception
- Never rebalance
- Accept whatever delta drift occurs

**Cost Components:**

*Step 1: Calculate Hedging Error*
- Time per rebalance: Δt = T/n = (5/252)/1 years
- Hedging error formula: $\Gamma_{N} \times \sigma \times S \times \sqrt{T/n}$

$$
\text{Error} = 1000 \times 0.02 \times 0.25 \times 100 \times \sqrt{(5/252)/1} \approx 500 \times 0.1409 \approx \text{USD } 70.43
$$


*Step 2: Transaction Costs*
- One initial hedge = 1 rebalance
- Cost: 1 × USD 0.01 × 1000 shares = USD 10

*Step 3: Total Cost*

$$
\text{Total} = \text{USD } 70.43 + \text{USD } 10 = \text{USD } 80.43
$$


> **💡 Static Strategy Insight**:
> - **Pros**: Minimal transaction costs (USD 10)
> - **Cons**: Largest hedging error (≈USD 70)
> - **Error-to-Cost ratio**: ≈7:1 (error dominates, but not catastrophically)
> - **Who uses this**: Very small positions or experiments only — most desks prefer at least daily rebalance.

---

**Strategy #2: Daily Rebalance (n=5) - "End-of-Day Hedge"**

**How it works:**
- Delta hedge once per day at market close
- 5 rebalances total over 5 days
- Standard institutional approach

**Cost Components:**

*Step 1: Calculate Hedging Error*
- Time per rebalance: Δt = 1 trading day = 1/252 year; n=5 over T=5/252

$$
\text{Error} = 1000 \times 0.02 \times 0.25 \times 100 \times \sqrt{(5/252)/5} \approx 500 \times 0.0630 \approx \text{USD } 31.50
$$


*Step 2: Transaction Costs*
- 5 rebalances = 5 trades
- Cost: 5 × USD 0.01 × 1000 shares = USD 50

*Step 3: Total Cost*

$$
\text{Total} = \text{USD } 31.50 + \text{USD } 50 = \text{USD } 81.50
$$


> **💡 Daily Strategy Insight**:
> - **Pros**: ≈55% reduction in hedging error vs. static
> - **Cons**: Higher transaction costs cancel most of the benefit at c=USD 0.01
> - **Error-to-Cost ratio**: ≈0.6:1 (transaction costs now dominate)
> - **Who uses this**: Most institutional desks default to at least daily for risk-management reasons even when not strictly cost-optimal.

---

**Strategy #3: Hourly Rebalance (n=40) - "Intraday Hedge"**

**How it works:**
- Delta hedge every hour during market hours
- 8 rebalances per day × 5 days = 40 total
- High-frequency approach

**Cost Components:**

*Step 1: Calculate Hedging Error*
- Time per rebalance: Δt = 1/8 trading-day (1 hour); n=40 over T=5/252

$$
\text{Error} = 1000 \times 0.02 \times 0.25 \times 100 \times \sqrt{(5/252)/40} \approx 500 \times 0.02229 \approx \text{USD } 11.14
$$


*Step 2: Transaction Costs*
- 40 rebalances = 40 trades
- Cost: 40 × USD 0.01 × 1000 shares = USD 400

*Step 3: Total Cost*

$$
\text{Total} = \text{USD } 11.14 + \text{USD } 400 = \text{USD } 411.14
$$


> **💡 Hourly Strategy Insight**:
> - **Pros**: ≈84% reduction in hedging error vs. static
> - **Cons**: Transaction costs explode (USD 400 vs USD 50 daily)
> - **Error-to-Cost ratio**: 0.028:1 (transaction costs *completely* dominate)
> - **Who uses this**: Market makers, HFT firms with much lower per-share costs (c ≪ USD 0.01)

---

**Comparative Analysis - Which Strategy is Best?**

| Strategy | Rebalances (n) | **Hedging Error** | **Transaction Cost** | **Total Cost** | **Error % of Total** | **Trans % of Total** |
|----------|---------------|-------------------|---------------------|----------------|---------------------|---------------------|
| Static | 1 | USD 70.43 | USD 10 | **USD 80.43** | 87.6% | 12.4% |
| Daily | 5 | USD 31.50 | USD 50 | USD 81.50 | 38.7% | 61.3% |
| Hourly | 40 | USD 11.14 | USD 400 | USD 411.14 | 2.7% | 97.3% |

> **🎯 Key Observations**:
> 1. **Static and daily are essentially tied** at USD 80–82 — at this cost level, the optimal frequency is in between (perhaps 2–3 rebalances/week).
> 2. **Hourly is far too expensive** — transaction costs explode while error reduction is modest.
> 3. **Sweet spot**: Somewhere between static and daily for c = USD 0.01/share.

**Cost Breakdown Visualization:**

```
Cost Composition by Strategy

STATIC (n=1): Total ≈ $80
[████████████████ $70 Hedging Error]
[██ $10 Trans]

DAILY (n=5): Total ≈ $82
[██████ $32 Hedging Error]
[██████████ $50 Trans]

HOURLY (n=40): Total ≈ $411
[█ $11 Error]
[████████████████████████████████████ $400 Transaction]

Static and daily are roughly tied; hourly is dominated by trans costs.
```

**(b) For each strategy, calculate:**

> **📊 The Complete Comparison**: Let's see all the numbers side by side.

| Strategy | Rebalances | Hedging Error | Transaction Cost | Total Cost | **What This Means** |
|----------|-------------|---------------|------------------|------------|---------------------|
| Static | 1 | USD 70.43 | USD 10 | **USD 80.43** | **"Lowest total — error dominates"** |
| Daily | 5 | USD 31.50 | USD 50 | USD 81.50 | **"Nearly tied with static; trans cost takes over"** |
| Hourly | 40 | USD 11.14 | USD 400 | USD 411.14 | **"Way too expensive"** |

> **🔍 The Pattern**: 
> - **More rebalances** → **Lower hedging error** but **Higher transaction costs**
> - **The optimal strategy** balances these two competing costs
> - **Static and daily are essentially tied** at c = USD 0.01; the true optimum is in between (≈2–3 rebalances over the 5 days)

**(c) Which strategy minimizes total cost?**

> **🏆 The Winner**: **Static** (n=1) barely wins at USD 80.43, with daily (USD 81.50) a near-tie. The true optimum sits between them — in practice, hedging 2–3 times over the 5-day horizon is best.

> **💡 The Logic**: Hourly hedging further reduces hedging error (USD 11 vs USD 70 static) but its USD 400 transaction costs more than offset the benefit. At c = USD 0.01/share with a 5-day horizon, infrequent hedging wins.

> **🎯 Practical Meaning**: Hedging frequency scales with $\sqrt{\Gamma_{N} \sigma^2 S^2 / c}$ — at this position size, only with much lower per-share costs does frequent hedging become economical. (Most desks still hedge at least daily for **risk-management** reasons unrelated to pure cost minimization.)

**(d) What if c = USD 0.05? Does the optimal strategy change?**

> **💰 The Cost Sensitivity**: Hedging error is unchanged (it does not depend on c); transaction costs scale **5×** vs. part (a).

| Strategy | Rebalances | Hedging Error | Transaction Cost | Total Cost | **What This Means** |
|----------|-------------|---------------|------------------|------------|---------------------|
| Static | 1 | USD 70.43 | USD 50 | **USD 120.43** | **"Still the winner — error dominates"** |
| Daily | 5 | USD 31.50 | USD 250 | USD 281.50 | **"Now far behind"** |
| Hourly | 40 | USD 11.14 | USD 2,000 | USD 2,011.14 | **"Catastrophic"** |

> **🔄 The Strategy Shift**: **The optimal strategy stays static at c = USD 0.05** — it actually becomes *more* dominant because every higher-frequency strategy is penalized 5× on the linearly-scaling transaction-cost term while the hedging-error reduction is the same.

> **💡 The Intuition**: When transaction costs increase, the benefit of frequent hedging stays the same but its cost grows linearly. The optimal frequency shifts to a lower level.

> **🎯 Practical Trading Insight**: This is why:
> - **Institutional traders** with low costs can hedge more frequently
> - **Retail traders** with higher costs should hedge less frequently
> - **Cost negotiation** is crucial for profitable hedging
> - **Market conditions** affect the optimal hedging frequency

> **⚠️ Risk Management Note**: These are theoretical optima. In practice, you also need to consider:
> - **Market liquidity** (may not be able to trade at optimal frequency)
> - **Operational constraints** (manual vs automated systems)
> - **Risk limits** (may need to hedge more frequently than optimal)
> - **Market hours** (can't hedge 24/7)

---

<a id="exercise-12-13"></a>
### Exercise 12.13: Gamma Scalping Break-Even ⭐⭐⭐

**Given**: Long 500 ATM calls: Γ=0.03, Θ=-0.25 (daily), S=USD 100, rebalance 3×/day, c=USD 0.01/share

> **💡 What We're Learning**: This exercise reveals the fundamental economics of **gamma scalping** - one of the most important options trading strategies! We'll learn exactly how much realized volatility you need to overcome your costs.
>
> **What is Gamma Scalping?** A strategy where you:
> 1. Buy options (get long gamma)
> 2. Delta hedge continuously
> 3. Profit from stock volatility (gamma P&L)
> 4. Pay for time decay (theta) and transaction costs
>
> **The key question**: "How volatile does the stock need to be for me to break even?"
>
> **Why This Matters**: This tells you when gamma scalping is profitable vs. when it's a losing strategy. Most retail traders lose money at this because they don't understand the break-even math!

**Solution - Complete Economic Analysis**:

> **🎯 The Gamma Scalping Economics**: We'll calculate:
> - **Costs**: Theta decay + Transaction costs (what we pay)
> - **Benefits**: Gamma P&L from volatility (what we earn)
> - **Break-even**: The realized vol where costs = benefits

---

#### **(a) Calculate Daily Theta Cost**

**The question:** How much are we paying per day just to hold these options?

**The calculation:**

$$
\text{Daily theta cost} = |\Theta| \times \text{Quantity} = 0.25 \times 500 = \text{USD } 125 \text{ per day}
$$


> **💡 Theta Cost Insight**: 
> - **What it means**: We're paying USD 125 EVERY DAY just to hold this position
> - **Per option**: USD 0.25/day per contract
> - **Weekly cost**: USD 125 × 5 = USD 625
> - **Monthly cost**: USD 125 × 21 ≈ USD 2,625
> - **Why we pay**: This is the "rent" for having gamma exposure
> - **The trade-off**: We're betting that volatility profits will exceed this cost

> **⚠️ Units Check**: The problem states Θ = -0.25 is already in DAILY units. Always verify!
> - If annual: Divide by 365
> - If daily: Use as-is
> - **Mistake here = wrong answer!**

---

#### **(b) Calculate Daily Transaction Costs**

**The question:** How much do we spend on rebalancing our hedge?

**The calculation:**

$$
\text{Daily transaction costs} = 3 \times c \times \text{Quantity} = 3 \times 0.01 \times 500 = \text{USD } 15 \text{ per day}
$$


> **💡 Transaction Cost Insight**: 
> - **What it means**: We spend USD 15/day on hedging costs
> - **Per rebalance**: USD 5 per rebalance
> - **Annualized**: USD 15 × 252 trading days = USD 3,780
> - **Why it matters**: This adds to our break-even hurdle
> - **Frequency trade-off**: More frequent rebalancing → better hedge but higher costs

> **📊 Complete Daily Cost Breakdown**:
> - **Theta**: USD 125/day (89.3%)
> - **Transactions**: USD 15/day (10.7%)
> - **Total daily cost**: USD 140/day
>
> **Key insight**: Theta dominates! Transaction costs are only 10.7% of total costs in this example.

---

#### **(c) Derive the Break-Even Realized Volatility Formula**

> **🔬 The Heart of Gamma Scalping**: This formula tells us the EXACT volatility needed to cover our costs. Below this level, we lose money. Above it, we profit!

**The Economic Balance at Break-Even:**

$$
\text{Gamma PnL} = \text{Theta Cost} + \text{Transaction Costs}
$$


**Gamma P&L formula** (per day):

$$
\text{Gamma PnL} = \frac{1}{2}\Gamma \times \sigma_{realized}^2 \times S^2 \times \text{Quantity}
$$


**Why this formula?**
- The ½ comes from Taylor expansion (second-order term)
- σ²_realized captures the actual variance of returns
- S² scales it to dollar terms
- Γ is your convexity exposure

**Set equal to total daily costs:**

$$
\frac{1}{2}\Gamma \times \sigma_{realized}^2 \times S^2 \times \text{Quantity} = 140
$$


**Solve for σ_realized step-by-step:**

$$
\frac{1}{2} \times 0.03 \times \sigma_{realized}^2 \times (100)^2 \times 500 = 140
$$


$$
\frac{1}{2} \times 0.03 \times \sigma_{realized}^2 \times 10,000 \times 500 = 140
$$


$$
75,000 \times \sigma_{realized}^2 = 140
$$


$$
\sigma_{realized}^2 = \frac{140}{75,000} = 0.001867
$$


$$
\sigma_{realized} = \sqrt{0.001867} = 0.0432 \text{ (daily, i.e. } \mathbf{4.32 \text{ percent}})
$$


**Convert to annualized volatility** (standard market convention):

$$
\sigma_{annual} = \sigma_{daily} \times \sqrt{252} = 0.0432 \times 15.87 = 0.686 \text{ (annual, i.e. } \mathbf{68.6 \text{ percent}})
$$


> **💡 Break-Even Insight**: 
> - **Daily realized vol needed**: 4.32%
> - **Annualized realized vol needed**: 68.6%
> - **What this means**: The stock needs to move about 4.32% per day on average for us to break even
> - **Is this high?**: YES! Most stocks have 20-40% annual vol (≈1.5% daily), so we need VERY HIGH realized vol
> - **Trading implication**: This strategy only works if you expect realized vol significantly > implied vol (when you bought)

> **📊 Example of 4.32% Daily Move**:
> - Stock at USD 100 could move to USD 104.32 or USD 95.68 in one day
> - Or multiple smaller moves that average to that variance
> - About 69% annualized - that's VERY volatile (like tech stocks or meme stocks)

---

#### **(d) Calculate Break-Even for 5-Day Holding Period**

**The question:** If we hold for 5 days instead of 1, what realized vol do we need?

**Total costs over 5 days:**

$$
\text{Total costs} = 140 \times 5 = \text{USD } 700
$$


**Break-even condition (5 days):**

$$
\frac{1}{2} \times 0.03 \times \sigma_{daily}^2 \times (100)^2 \times 500 \times 5 = 700
$$


$$
75,000 \times \sigma_{daily}^2 \times 5 = 700
$$


$$
\sigma_{daily}^2 = \frac{700}{375,000} = 0.001867
$$


$$
\sigma_{daily} = 0.0432 \text{ (daily, i.e. } \mathbf{4.32 \text{ percent}})
$$


$$
\sigma_{annual} = 0.0432 \times \sqrt{252} = 0.686 \text{ (annual, i.e. } \mathbf{68.6 \text{ percent}})
$$


> **💡 Surprising Result**: 
> - **Break-even vol is THE SAME for 5 days as for 1 day!**
> - **Why?**: Both costs and gamma P&L scale linearly with time
> - **Key lesson**: Your break-even hurdle doesn't change with holding period (assuming constant rebalancing frequency)
> - **What changes**: Total USD at risk (5× more costs to cover, but also 5× more time to earn gamma P&L)

---

#### **(e) If Realized Vol = 35%, What's Your Expected P&L?**

**The question:** If the stock realizes 35% annual volatility (typical for many stocks), do we make money?

> **🚨 Reality Check Coming**: Most stocks trade at 20-40% vol. Let's see if gamma scalping at 35% vol is profitable!

**Step 1: Convert 35% annual to daily volatility**

$$
\sigma_{daily} = \frac{0.35}{\sqrt{252}} = \frac{0.35}{15.87} = 0.0221 \text{ daily (i.e. 2.21 percent)}
$$


**Step 2: Calculate gamma P&L over 5 days**

$$
\text{Gamma PnL} = \frac{1}{2} \times 0.03 \times (0.0221)^2 \times (100)^2 \times 500 \times 5
$$


Let's compute step by step:
- (0.0221)² = 0.000488
- ½ × 0.03 = 0.015
- Product: 0.015 × 0.000488 × 10,000 × 500 × 5

$$
= 0.015 \times 0.000488 \times 25{,}000{,}000 = \text{USD } 183.00
$$


**Step 3: Calculate total costs**

$$
\text{Total costs} = \text{USD } 140 \times 5 = \text{USD } 700
$$


**Step 4: Calculate net P&L**

$$
\text{Net PnL} = 183 - 700 = \mathbf{-\text{USD } 517}
$$


> **💡 The Harsh Reality**: 
> - **Result**: We LOSE USD 517 over 5 days!
> - **Why?**: Realized vol (35%) < Break-even vol (68.6%)
> - **The brutal truth**: At typical market volatility (30-40%), gamma scalping LOSES money
> - **When it works**: Only when realized vol significantly exceeds implied vol
> - **Real strategy**: You'd buy options when implied vol is low (say 20%) and hope realized comes in at 35%+

---

**Comprehensive Sensitivity Analysis**:

> **📊 How P&L Changes with Different Realized Volatilities**:

| Realized Vol (Annual) | Daily Move | Gamma P&L (5d) | Costs (5d) | Net P&L | **Verdict** |
|----------------------|------------|----------------|------------|---------|-------------|
| 20% | 1.26% | USD 60 | USD 700 | **-USD 640** | ❌ Big loss |
| 35% | 2.21% | USD 183 | USD 700 | **-USD 517** | ❌ Loss |
| 50% | 3.15% | USD 372 | USD 700 | **-USD 328** | ❌ Still losing |
| 69% | 4.32% | USD 700 | USD 700 | **USD 0** | ⚖️ Break-even |
| 80% | 5.04% | USD 952 | USD 700 | **+USD 252** | ✅ Small profit |
| 100% | 6.30% | USD 1,488 | USD 700 | **+USD 788** | ✅ Good profit |
| 150% | 9.45% | USD 3,348 | USD 700 | **+USD 2,648** | ✅ Great profit |

> **🎯 Key Takeaways from Sensitivity Analysis**:
>
> **Below 69% annual vol**: You LOSE money
> - **20-40% vol** (typical stocks): Lose USD 328-USD 640 per 5 days
> - **Even at 50% vol**: Still losing USD 328!
>
> **At 69% annual vol**: Break-even
> - This is your hurdle rate
> - Need VERY high volatility
>
> **Above 80% annual vol**: Start making profit
> - **100% vol**: Make USD 788 per 5 days (nice!)
> - **150% vol**: Make USD 2,648 per 5 days (great!)
>
> **The problem**: Most stocks don't realize 80%+ vol consistently
> **When it works**: Crisis periods, meme stocks, volatile biotech/tech
> **Typical outcome for retail**: Losses because they buy options at 40% implied and stock realizes 30%

---

**When Does Gamma Scalping Actually Work?**

> **✅ Profitable Scenarios**:
> 1. **Implied vol = 20%, realized vol = 40%+**: Classic vol arbitrage opportunity
> 2. **Crisis periods**: VIX spikes, realized vol exceeds 100%
> 3. **Event-driven**: Pre-earnings implied low, actual earnings vol high
> 4. **Institutional edge**: Better vol forecasting, lower transaction costs
> 5. **Meme stocks**: High realized vol periods (GME, AMC type situations)

> **❌ Losing Scenarios** (where retail gets hurt):
> 1. **Implied vol = 40%, realized vol = 30%**: Paid too much for options
> 2. **Quiet markets**: Low realized vol, theta just bleeds
> 3. **Post-event**: Vol crush after earnings (implied crashes)
> 4. **High transaction costs**: Retail commissions kill profitability
> 5. **Overconfidence**: Thinking you can predict vol better than market

---

**Summary - The Economics of Gamma Scalping**:

**The Math Says**:
- Break-even: 69% annual volatility (4.32% daily)
- At typical 35% vol: Lose USD 517 per 5 days
- Need 80%+ vol to make meaningful profit

**The Trading Reality**:
- **Professionals win** because: Better vol forecasts, lower costs, scale advantages
- **Retail loses** because: Pay high implied vol, realize low vol, high costs
- **Success rate**: Professionals ~55-60%, retail ~30-40%

**The Strategy Decision**:
- **Only gamma scalp if**: Implied vol is LOW and you expect HIGH realized vol
- **Don't gamma scalp if**: Implied vol is already high or markets are quiet
- **Alternative**: Sell options instead (collect theta, give up gamma)

**The Professional Approach**:
- Calculate break-even volatility BEFORE entering
- Only trade when implied << expected realized
- Use lower transaction costs (institutional rates)
- Have strict stop-loss rules
- Accept losses quickly when thesis wrong

**Remember**: Gamma scalping isn't a "free money" strategy - it's a bet that realized volatility will exceed implied volatility. You must be RIGHT about vol to profit!

---

<a id="exercise-12-14"></a>
### Exercise 12.14: Calendar Spread Analysis ⭐⭐

**Given**: Stock USD 100, strikes USD 100. Buy 90-day call, sell 30-day call

> **💡 What We're Learning**: The calendar spread (also called "time spread" or "horizontal spread") is one of the most popular option strategies! It bets on:
> 1. **Time decay difference** between near and far-dated options
> 2. **Volatility** remaining elevated or increasing
> 3. **Stock staying near strike** for maximum profit
>
> This exercise reveals the elegant Greeks structure of calendar spreads and why they're so popular for income generation!

**Solution - Complete Calendar Spread Analysis**:

---

#### **(a) Calculate Greeks for Each Leg - The Building Blocks**

> **🔬 Setup**: S = USD 100, K = USD 100 (ATM), σ = 25%, r = 3%

**Leg #1: Long 90-Day Call (Back Month)**

*Step 1: Calculate d₁ and d₂*
- T = 90/365 = 0.2466 years
- d₁ = [ln(100/100) + (0.03 + 0.25²/2) × 0.2466] / (0.25√0.2466) = 0.1217
- d₂ = 0.1217 - 0.25√0.2466 = -0.0024

*Step 2: Calculate Greeks*
| Greek | Formula | Value | **Per-Dollar Efficiency** |
|-------|---------|-------|--------------------------|
| **Delta (Δ)** | N(d₁) | 0.5484 | Moderate directional exposure |
| **Gamma (Γ)** | φ(d₁)/(Sσ√T) | 0.0319 | Moderate gamma |
| **Theta (Θ)** | Black-Scholes | -11.45 (annual) / -0.0314 (daily) | Slow time decay |
| **Vega (ν)** | Sφ(d₁)√T | 19.66 | High vol sensitivity (long maturity) |
| **Premium** | Black-Scholes | USD 5.31 | — |

> **💡 90-Day Call Characteristics**:
> - **Delta ~0.55**: Acts like owning 55 shares
> - **Moderate Gamma**: Delta changes meaningfully but slower than front-month
> - **Slow Theta**: Loses USD 0.031/day (~0.6% per day)
> - **High Vega**: Very sensitive to vol changes

---

**Leg #2: Short 30-Day Call (Front Month)**

*Step 1: Calculate d₁ and d₂*
- T = 30/365 = 0.0822 years
- d₁ = [ln(100/100) + (0.03 + 0.25²/2) × 0.0822] / (0.25√0.0822) = 0.0702
- d₂ = 0.0702 - 0.25√0.0822 = -0.0014

*Step 2: Calculate Greeks*
| Greek | Formula | Value | **Per-Dollar Efficiency** |
|-------|---------|-------|--------------------------|
| **Delta (Δ)** | N(d₁) | 0.5280 | Moderate directional exposure |
| **Gamma (Γ)** | φ(d₁)/(Sσ√T) | 0.0555 | High gamma (closer to expiry) |
| **Theta (Θ)** | Black-Scholes | -18.85 (annual) / -0.0517 (daily) | Fast time decay! |
| **Vega (ν)** | Sφ(d₁)√T | 11.41 | Lower vol sensitivity |
| **Premium** | Black-Scholes | USD 2.98 | — |

> **💡 30-Day Call Characteristics**:
> - **Delta ~0.53**: Acts like owning 53 shares
> - **High Gamma**: Delta changes rapidly (≈1.7× the 90-day)
> - **High Theta**: Loses USD 0.052/day (~1.7% per day) - **FAST DECAY!**
> - **Lower Vega**: Less sensitive to vol changes

---

#### **(b) Calculate Net Position Greeks - The Calendar Spread Structure**

> **📊 Position**: Long 1 × 90-day call + Short 1 × 30-day call

**Complete Greeks Analysis:**

| Greek | Long 90-Day | Short 30-Day | **Net Position** | **What This Means** |
|-------|-------------|--------------|-----------------|---------------------|
| **Delta (Δ)** | +0.5484 | -0.5280 | **+0.0204** | Nearly delta-neutral (~2 deltas) |
| **Gamma (Γ)** | +0.0319 | -0.0555 | **-0.0236** | SHORT gamma (bad for big moves) |
| **Theta (Θ)** | -11.45 | +18.85 | **+7.39 annual** (+0.0203/day) | LONG theta (collect time decay!) |
| **Vega (ν)** | +19.66 | -11.41 | **+8.25** | LONG vega (want vol increase) |
| **Premium** | -USD 5.31 | +USD 2.98 | **-USD 2.33 net debit** | Cost to enter position |

> **🎯 The Calendar Spread Greeks Story**:
> 1. **Nearly Delta-Neutral** (+0.0204): Minimal directional risk
> 2. **Short Gamma** (-0.0236): Hurts from large moves (want stock to stay put)
> 3. **Long Theta** (+7.39 annual): Collect USD 0.020/day (USD 0.61 over 30 days)
> 4. **Long Vega** (+8.25): Benefits from vol increases

**Visual Greeks Profile:**

```
Calendar Spread Greeks (per contract)

DELTA: +0.0204 (nearly neutral)
[|                    ]  Slightly bullish

GAMMA: -0.0236 (short gamma)
[                   -] Want stock to stay still

THETA: +7.39 annual (+0.0203/day)
[++++++++++++        ] Collect time decay!

VEGA: +8.25 (long vol)
[++++++++            ] Benefit from vol increase

PREMIUM: -$2.33 (net debit)
Cost to enter = $233 per spread
```

---

#### **(c) Is Net Theta Positive or Negative? The Economic Logic**

> **✅ Net Theta is POSITIVE (+7.39 annual / +0.0203 daily)**

**Why Calendar Spreads Have Positive Theta:**

**Reason #1: Time Decay Differential**
- **30-day option**: Loses USD 0.052/day (fast decay)
- **90-day option**: Loses USD 0.031/day (slow decay)
- **Net effect**: Collect USD 0.052 - USD 0.031 = **+USD 0.020/day**

**Reason #2: The Square Root of Time Law**
- Theta ∝ 1/√T for ATM options
- 30-day has 3× shorter time → ~1.7× higher theta
- We're short the high-theta option, long the low-theta option
- **Net result**: Positive theta collection

**Reason #3: Vega-Theta Trade-Off**
- Short-dated options: High theta, low vega
- Long-dated options: Low theta, high vega
- Calendar spread: **Sell high theta, buy high vega**
- **Perfect combination for vol traders!**

> **💰 Theta Collection Over 30 Days**:
> - Daily theta: +USD 0.020
> - 30-day total: +USD 0.020 × 30 = **+USD 0.61 per spread**
> - This is **26% of the USD 2.33 cost**!
> - **If stock stays at USD 100, you collect this entire amount!**

---

#### **(d) Scenario Analysis - What Happens When...**

> **📈 Comprehensive P&L Analysis Under Different Scenarios**

---

**Scenario #1: 30 Days Pass (Short Option Expires)**

**What happens:**
- Short 30-day call expires (hopefully worthless if S ≈ USD 100)
- Long 90-day becomes 60-day call
- Position transforms from calendar spread → naked long call

**Greeks Transformation:**

| Greek | Calendar Spread (T=0) | After 30 Days | **Change** | **Interpretation** |
|-------|----------------------|--------------|-----------|-------------------|
| Delta | +0.0204 | +0.5484 | +0.5280 | Becomes directionally long! |
| Gamma | -0.0236 | +0.0319 | +0.0555 | Now LONG gamma (good!) |
| Theta | +7.39 | -11.45 | -18.84 | Now LOSING to theta |
| Vega | +8.25 | +19.66 | +11.41 | Even more long vol |

> **🎯 Key Insight**: After front month expires, you're left with a naked long call!
> - **Best case**: Front month expired worthless at USD 100, you collected theta
> - **Now what**: Need to decide - hold, sell, or roll into new calendar

**P&L Breakdown:**

| Component | Amount | Explanation |
|-----------|--------|-------------|
| **Theta collected** | +USD 0.61 | 30 days × USD 0.020/day |
| **Short call expires** | +USD 2.98 | Keep premium if expired OTM |
| **Long call decay** | -USD 0.61 | Loses value from theta |
| **Net if S=USD 100** | +USD 2.98 | **Max profit scenario!** |

> **💡 Maximum Profit at Expiration**: If stock stays exactly at USD 100, you keep entire short premium!

---

**Scenario #2: Volatility Increases by 5% (25% → 30%)**

**P&L Calculation:**

$$
\text{PnL from vega} = \text{Net vega} \times \Delta\sigma = 8.25 \times 0.05 = +\text{USD } 0.41 \text{ per spread}
$$


**Detailed Impact:**

| Component | Vega | Vol Change | **P&L** | **% of Cost** |
|-----------|------|-----------|---------|--------------|
| Long 90-day | +19.66 | +5% | +USD 0.98 | +42.1% |
| Short 30-day | -11.41 | +5% | -USD 0.57 | -24.5% |
| **Net** | +8.25 | +5% | **+USD 0.41** | **+17.7%** |

> **🎯 Why Vol Increase Helps**:
> - Long-dated option (90-day) has MORE vega (19.66 vs 11.41)
> - When vol spikes, long leg gains MORE than short leg loses
> - **Result**: Calendar spreads are LONG volatility!

**Real-World Vol Scenarios:**

| Vol Scenario | From | To | **P&L** | **% Return** |
|--------------|------|----|---------|----|
| Small uptick | 25% | 27% | +USD 0.17 | +7.1% |
| Moderate spike | 25% | 30% | +USD 0.41 | +17.7% |
| Large spike | 25% | 35% | +USD 0.83 | +35.4% |
| VIX explosion | 25% | 40% | +USD 1.24 | +53.1% |

> **💡 Volatility is Your Friend**: Calendar spreads profit from vol increases!

---

**Scenario #3: Stock Moves to USD 110 (+10% move)**

**P&L Components:**

**(1) Delta P&L:**

$$
\text{Delta PnL} = \Delta \times \Delta S = 0.0204 \times 10 = +\text{USD } 0.20
$$


**(2) Gamma P&L (negative convexity!):**

$$
\text{Gamma PnL} = \frac{1}{2} \times \Gamma \times (\Delta S)^2 = \frac{1}{2} \times (-0.0236) \times 100 = -\text{USD } 1.18
$$


**(3) Total from Stock Move:**

$$
\text{Total} = +0.20 - 1.18 = -\text{USD } 0.98
$$


**Why Calendar Spreads LOSE on Big Moves:**

| Option | Old Delta | New Delta (approx) | **Delta Change** | **Impact** |
|--------|-----------|-------------------|-----------------|------------|
| Long 90-day | 0.5484 | 0.7200 | +0.1716 | Gains less than... |
| Short 30-day | 0.5280 | 0.8500 | +0.3220 | ...short leg loses! |
| **Net Effect** | — | — | **Negative** | Short gamma hurts |

> **⚠️ The Calendar Spread Dilemma**:
> - **Want**: Stock to stay near strike (USD 100)
> - **Fear**: Large moves in either direction
> - **Reason**: Short gamma means convexity works AGAINST you
> - **Result**: Max profit if stock stays put, losses if it moves too much

**P&L Table for Different Stock Prices at 30-Day Expiry:**

| Stock Price | Delta P&L | Gamma P&L | Theta P&L | **Total P&L** | **% Return** |
|-------------|-----------|-----------|-----------|--------------|--------------|
| USD 95 | -USD 0.10 | -USD 0.29 | +USD 0.61 | **+USD 0.21** | +9.1% |
| USD 97 | -USD 0.06 | -USD 0.11 | +USD 0.61 | **+USD 0.44** | +19.0% |
| USD 100 | USD 0.00 | USD 0.00 | +USD 0.61 | **+USD 0.61** | **+26.2% MAX** |
| USD 103 | +USD 0.06 | -USD 0.11 | +USD 0.61 | **+USD 0.56** | +24.2% |
| USD 105 | +USD 0.10 | -USD 0.29 | +USD 0.61 | **+USD 0.42** | +17.9% |
| USD 110 | +USD 0.20 | -USD 1.18 | +USD 0.61 | **-USD 0.37** | -15.7% |
| USD 115 | +USD 0.31 | -USD 2.65 | +USD 0.61 | **-USD 1.74** | -74.6% |

> **📊 The "Tent" Shape Profit Profile**:
> - **Max profit**: At strike (USD 100) = +26%
> - **Breakeven**: Around USD 92 and USD 108
> - **Max loss**: At extreme moves = initial debit (USD 2.33)

**Summary - The Calendar Spread as a Trading Strategy:**

**The Strategy:**
- **Best for**: Stock expected to stay near strike, vol expected to increase
- **Worst for**: Large directional moves, vol crush scenarios
- **Time horizon**: Hold through front-month expiration (30 days)

**The Greeks Story:**
- ✅ **Theta positive**: Collect USD 0.020/day (USD 0.61 over 30 days)
- ✅ **Vega positive**: Benefit from vol increases
- ❌ **Gamma negative**: Hurt by large moves
- ✅ **Delta near-zero**: Minimal directional risk

**When to Use Calendar Spreads:**
1. **Low volatility environment**: Expect vol to mean-revert higher
2. **Consolidation phase**: Stock trading in range
3. **Post-earnings**: IV crush passed, stock settling down
4. **Income generation**: Collect theta while waiting for vol spike
5. **Portfolio hedge**: Cheap way to add long vega exposure

**Professional Tips:**
- **Adjust dynamically**: Roll to new strikes if stock moves
- **Take profits early**: 50-75% of max profit is often optimal
- **Watch gamma**: Exit if position becomes too negative gamma
- **Monitor vol**: If IV collapses, consider exiting
- **Use with spreads**: Can combine with other strategies

> **📏 Units & Notes**:
> - Δ, Γ, Θ, ν above are per option; multiply by contracts held
> - Theta shown in annual and daily terms
> - Vega is per 1% absolute vol move
> - P&L calculations assume no changes in other Greeks
> - Θ is annualized unless stated; divide by 365 for daily.
> - ν is per 1.00 vol; multiply by 0.01 for 1% vol moves.

---

<a id="exercise-12-15"></a>
### Exercise 12.15: Iron Condor Theta Collection ⭐⭐⭐

**Given**: SPY at USD 400, T=30 days, σ=18%, r=3%. Iron condor:
- Sell USD 410 call, buy USD 415 call (call spread)
- Sell USD 390 put, buy USD 385 put (put spread)

**Solution**:

**(a) Calculate premium collected for entire structure:**

**Call spread (sell USD 410, buy USD 415):**
- USD 410 call: USD 4.59 (Black-Scholes with SPY=400, T=30/365, σ=18%, r=3%)
- USD 415 call: USD 3.18
- Net received: USD 4.59 - USD 3.18 = USD 1.41

**Put spread (sell USD 390, buy USD 385):**
- USD 390 put: USD 3.79
- USD 385 put: USD 2.48
- Net received: USD 3.79 - USD 2.48 = USD 1.31

**Total premium collected: USD 1.41 + USD 1.31 = USD 2.72**

**(b) Calculate net theta per day (sign convention for short):**

(Daily theta = annual theta / 365.)

**Call spread theta per day (per option):**
- USD 410 call: -0.1373; short ⇒ +0.1373
- USD 415 call: -0.1202; long  ⇒ -0.1202
- Net for call spread: +0.1373 − 0.1202 = **+0.0171**

**Put spread theta per day (per option):**
- USD 390 put: -0.1073; short ⇒ +0.1073
- USD 385 put: -0.0915; long  ⇒ -0.0915
- Net for put spread: +0.1073 − 0.0915 = **+0.0158**

**Total net theta (short condor): +0.0171 + (+0.0158) = +0.0330 per day** (you collect theta)

**(c) Calculate maximum profit (stock stays in range):**

Maximum profit = Premium collected = USD 2.72

**(d) Calculate maximum loss (stock breaks out):**

Maximum loss = Strike width - Premium collected = USD 5 - USD 2.72 = USD 2.28

**(e) What's the theta decay rate per day as % of max profit?**

$$
\text{Theta collection rate} = \frac{0.0330}{2.72} \times 100 = 1.21 \text{ (units: percent per day)}
$$


**(f) At what stock prices do you start losing money?**

**Upper breakeven**: USD 410 + USD 2.72 = USD 412.72
**Lower breakeven**: USD 390 - USD 2.72 = USD 387.28

---

<a id="exercise-12-16"></a>
### Exercise 12.16: Vega Trading - Earnings Straddle ⭐⭐⭐

**Given**: AAPL at USD 175, earnings in 7 days. Current IV = 30%, expect spike to 50%

**Solution (Step-by-step)**:

**(a) Buy ATM straddle: Calculate cost and vega:**

**ATM Call (K=USD 175, T=7 days, σ=30%, r=3%):**
- Price: USD 2.95, Vega: 9.66 (per 1.00 vol; i.e. USD 0.0966 per 1% vol change)

**ATM Put (K=USD 175, T=7 days, σ=30%, r=3%):**
- Price: USD 2.85, Vega: 9.66 (per 1.00 vol)

**Straddle cost: USD 2.95 + USD 2.85 = USD 5.80**
**Total vega: 9.66 + 9.66 = 19.33** (per 1.00 vol; equivalently 0.1933 per 1% vol)

**(b) Calculate P&L if IV → 50% immediately:**

(Using the per-1.00-vol convention. Δσ = 0.50 − 0.30 = 0.20.)

$$
\text{Vega PnL} = 19.33 \times 0.20 = +\text{USD } 3.87 \text{ per straddle}
$$


**(c) Calculate P&L if IV → 50% AND stock moves ±USD 10:**

(At expiry / for intrinsic-value calculation.)

**If stock moves to USD 185:**
- Call value: USD 10 (intrinsic)
- Put value: USD 0 (out of the money)
- Total value: USD 10
- P&L: USD 10 - USD 5.80 = **USD 4.20**

**If stock moves to USD 165:**
- Call value: USD 0 (out of the money)
- Put value: USD 10 (intrinsic)
- Total value: USD 10
- P&L: USD 10 - USD 5.80 = **USD 4.20**

**(d) After earnings, IV drops from 50% to 20%. What's your net P&L?**

Net IV change from inception: 30% → 50% → 20% is Δσ = −0.10 overall.

**Vega P&L from net IV change:**

$$
\text{Vega PnL} = 19.33 \times (-0.10) = -\text{USD } 1.93 \text{ per straddle}
$$


This is a *vega* contribution only; the full earnings P&L also depends on the realized stock move (see (c)).

**(e) What realized move (%) do you need to break even on the straddle?**

Break-even requires total value = USD 5.80.
For an ATM straddle held to expiry, the stock must move by the premium amount: USD 5.80.
Required move: USD 5.80 / USD 175 = **3.31%**

> **📏 Units & Notes**
> - ν here is per 1.00 vol; multiply by 0.01 for 1% moves.
> - Event risk: IV changes are not guaranteed; post-earnings crush often offsets pre-event gains.

---

<a id="exercise-12-17"></a>
### Exercise 12.17: Cross-Greek Analysis - Weekend Effect ⭐⭐⭐

**Given**: Friday close: Long 1000 calls, S=USD 100, K=USD 100, T=7 days, Δ=0.50, Charm=-0.03/day

**Solution**:

**(a) Expected delta after 3-day weekend (no stock move)?**

$$
\text{New delta} = \Delta + \text{Charm} \times \text{Days} = 0.50 + (-0.03) \times 3 = 0.41
$$


**(b) How many shares to adjust hedge on Monday open?**

**Delta change**: 0.41 - 0.50 = -0.09
**Shares to trade**: -0.09 × 1000 = -90 shares (sell 90 shares)

**(c) If stock also moves to USD 103 over weekend, decompose delta change:**

**Total delta change**: New delta with S=USD 103 - Old delta = 0.65 - 0.50 = 0.15

**From charm (time decay)**: -0.09 (as calculated above)
**From gamma (stock move)**: 0.15 - (-0.09) = 0.24

**(d) What's the cost of not adjusting for charm?**

**Cost of not adjusting**: 0.09 × 1000 × USD 3 = **USD 270**

This figure is **conditional** on the USD 3 stock move described in part (c): the charm-induced delta drift of 0.09 per option (over 1000 contracts) leaves us mis-hedged by ≈ 90 shares; multiplied by the USD 3 favorable move, that is the P&L slippage relative to a hedge that had been adjusted for the weekend's charm decay. If the stock had not moved, the cost of not adjusting would be roughly zero (you'd just be holding a slightly wrong hedge with no realized P&L until the next move).

> **📏 Units & Notes**
> - Charm here is per day; multiply by days for multi-day effects.
> - Shares to trade = Δ change × contracts; round to whole shares for execution.

---

<a id="exercise-12-18"></a>
### Exercise 12.18: Vanna Effect - Volatility Spike Simulation ⭐⭐⭐

**Given**: SPX at 2800, long 500 calls: Δ=0.48, Vanna=0.06. Implied vol increases 15% → 40% (Δσ = +0.25)

**Solution (Step-by-step)**:

**(a) Calculate the vanna effect on delta:**

$$
\Delta\Delta = \text{Vanna} \times \Delta\sigma = 0.06 \times (0.40 - 0.15) = 0.06 \times 0.25 = 0.015
$$


**(b) New delta after vol spike (before stock moves)?**

$$
\text{New delta} = 0.48 + 0.015 = 0.495
$$


**(c) How many SPX futures to rebalance?**

**Delta change**: 0.495 - 0.48 = 0.015
**Futures needed**: 0.015 × 500 = 7.5 futures (round to 8)

**(d) If SPX simultaneously drops 5%, decompose delta change:**

**Total delta change**: New delta with S=2660 - Old delta = 0.42 - 0.48 = -0.06

**From vanna (vol effect)**: +0.015 (as calculated above)
**From gamma (price effect)**: -0.06 - 0.015 = -0.075

**(e) Which dominates: vanna or gamma?**

**Gamma effect (-0.075) dominates vanna effect (+0.015)** by a factor of 5:1.

The stock price move has much larger impact on delta than the volatility change.

> **📏 Units & Notes**
> - Vanna units are Δ per 1.00 vol per USD 1 in S; ensure Δσ is in absolute (e.g., 0.25 for 25%).
> - Futures hedging: multiply Δ change by contracts to size hedge; round to nearest contract.

---
