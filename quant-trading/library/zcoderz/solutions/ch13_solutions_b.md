# Chapter 13 Solutions: Part B - Derivations and Analytical Work

**📖 [← Back to Chapter 13](../chapters/ch13_american_options_early_exercise.md) | [Part A →](ch13_solutions_a.md) | [Part C →](ch13_solutions_c.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Part B: Derivations and Analytical Work (Exercises 13.11-13.17)

## Quick Navigation

- [Exercise 13.11: Perpetual Put ODE](#exercise-13-11)
- [Exercise 13.12: Perpetual Boundary Formula](#exercise-13-12)
- [Exercise 13.13: Finite Maturity Boundary Limits](#exercise-13-13)
- [Exercise 13.14: Call Early Exercise with Dividends](#exercise-13-14)
- [Exercise 13.15: Gamma Jump at Boundary](#exercise-13-15)
- [Exercise 13.16: Positive Theta for Deep ITM Puts](#exercise-13-16)
- [Exercise 13.17: Richardson Extrapolation](#exercise-13-17)

---

<a id="exercise-13-11"></a>
### Exercise 13.11 (Perpetual Put ODE)

**Derive the exact solution for perpetual American puts using the power-law ansatz method.**

> 💡 **Key Intuition**: Perpetual options are like "infinite-life" options where time doesn't matter. We can solve them exactly using a clever mathematical trick! Think of it as finding the "steady-state" value where everything balances out perfectly.

> 🎯 **Real-World Context**: While no option is truly perpetual, this solution is remarkably useful for:
> - **Long-dated options**: LEAPS with 2+ years act "almost perpetual"
> - **Warrants**: Corporate warrants often have 5-10 year maturities
> - **Understanding limits**: Shows what happens as T → ∞

**(a) Why ∂V/∂t = 0 for perpetual options:**

**The Time Independence Argument (Three Ways to See It)**:

**Mathematical Perspective**:
**Step 1**: Perpetual options have T = ∞ (no expiration date)
**Step 2**: For finite-maturity options, V = V(S,t) depends on both stock price and time
**Step 3**: For perpetual options, V = V(S) depends only on stock price
**Step 4**: Since V doesn't depend on t, we have ∂V/∂t = 0

**Economic Intuition**:
A perpetual option is like a "permanent contract" - imagine a gym membership that never expires. If the gym membership costs $X today, it will cost the same $X tomorrow, next week, and next year (assuming the gym's value doesn't change). Similarly, a perpetual option's value doesn't change over time for a given stock price.

**Real-World Analogy**:
Think of two scenarios:
- **Finite option**: "You can exercise this anytime before December 31st" → Value decreases as Dec 31 approaches
- **Perpetual option**: "You can exercise this anytime, forever" → Always the same distance from "expiration" (infinity)

> 🎯 **Practical Insight**: This time independence is both a blessing and a curse:
> - **Blessing**: Makes the problem tractable (reduces PDE to ODE)
> - **Curse**: Real options always expire, so this is an approximation
> - **Sweet spot**: Works best when T > 2 years and r, σ are stable

> ⚠️ **Common Student Question**: "But doesn't the stock price change over time, so V(S) changes?" 
> 
> **Answer**: Yes! But V(S(t)) changes because S changes, not because t increases. The *function* V(S) itself is time-independent - it's the same relationship between S and V at all times. This is like saying "temperature as a function of altitude doesn't change over time" even though you experience different temperatures as you climb a mountain.

**(b) Derive the ODE: ½σ²S²V'' + rSV' - rV = 0**

**Step-by-Step Derivation (From PDE to ODE)**:

**Step 1: Start with the Full Black-Scholes PDE**

For any derivative security, the risk-neutral pricing PDE is:
```
∂V/∂t + ½σ²S²∂²V/∂S² + rS∂V/∂S - rV = 0
```

Breaking down each term:
- **∂V/∂t**: Time decay (theta)
- **½σ²S²∂²V/∂S²**: Convexity effect (gamma)
- **rS∂V/∂S**: Drift adjustment under risk-neutral measure
- **-rV**: Discounting term

> 💡 **Intuition**: The PDE says "the rate of change in option value due to time passing, plus the effect of stock price movements, equals the return we'd get from risk-free investing."

**Step 2: Apply Time Independence (∂V/∂t = 0)**

For perpetual options, V = V(S) only, so:
```
0 + ½σ²S²∂²V/∂S² + rS∂V/∂S - rV = 0
```

Simplifying notation (V' = ∂V/∂S, V'' = ∂²V/∂S²):
```
½σ²S²V'' + rSV' - rV = 0
```

**Step 3: Understand the Domain**

This ODE holds in the **continuation region** where S > S* (not yet optimal to exercise).

**Visual Representation**:
```
Option Value
  |
K |________________  Payoff (K-S) in exercise region
  |                \
  |                 \  ← Smooth curve in continuation region
  |                  \    (satisfies the ODE)
  |                   \
  |                    \______ V(S) for S > S*
  |_____________________|_______________________  S
                       S*                      
```

**Economic Interpretation (Why This ODE Makes Sense)**:

The ODE represents an **equilibrium condition** - a balance of forces:

1. **½σ²S²V''** (Convexity term):
   - Captures the benefit of optionality
   - Positive for options (convex payoff)
   - Larger when S is farther from strike

2. **rSV'** (Drift term):
   - Expected rate of change in option value as S drifts upward
   - Under risk-neutral measure, S grows at rate r

3. **-rV** (Discounting term):
   - Cost of holding the option (opportunity cost)
   - Could invest V at rate r instead

**The Balance**:
```
[Gamma benefit] + [Expected appreciation] = [Opportunity cost]
   ½σ²S²V''    +        rSV'            =       rV
```

> 📊 **Visual Understanding**: The ODE ensures the option value curve is "smooth" and economically consistent in the continuation region. It's like finding the shape of a hanging cable - the forces must balance at every point!

> 🎯 **Practical Insight**: This same ODE structure appears in many financial problems:
> - **Convertible bonds**: Similar exercise decision
> - **Real options**: Project valuation with abandonment
> - **Optimal stopping**: Any problem with perpetual optionality

**(c) Power-law ansatz V(S) = AS^β:**

**The Clever Mathematical Trick (Why This Works)**:

> 💡 **Big Idea**: Instead of solving the ODE directly (hard!), we **guess** the form of the solution and find the parameters that make it work. It's like solving a puzzle by trying pieces that fit!

**Why power-law form?**
1. **ODE has scale invariance**: If you double S, the ODE structure doesn't change fundamentally
2. **Power laws are common in finance**: Returns, volatility, value-at-risk all exhibit power-law behavior
3. **Mathematical convenience**: Derivatives of S^β are also power laws

**The Ansatz** (educated guess):
```
V(S) = AS^β
```
where A and β are constants to be determined.

**Step 1: Calculate Derivatives (Carefully!)**

First derivative:
```
V'(S) = d/dS(AS^β) = A · β · S^{β-1} = AβS^{β-1}
```

Second derivative:
```
V''(S) = d/dS(AβS^{β-1}) = Aβ · (β-1) · S^{β-2} = Aβ(β-1)S^{β-2}
```

> ⚠️ **Common Mistake**: Forgetting that β is a constant when differentiating. Use the power rule: d/dS(S^n) = nS^{n-1}

**Step 2: Substitute into the ODE**

Our ODE is:
```
½σ²S²V'' + rSV' - rV = 0
```

Substituting V = AS^β, V' = AβS^{β-1}, V'' = Aβ(β-1)S^{β-2}:
```
½σ²S² · [Aβ(β-1)S^{β-2}] + rS · [AβS^{β-1}] - r · [AS^β] = 0
```

**Step 3: Simplify the Powers of S (The Key Step!)**

Term by term:
- **First term**: ½σ²S² · Aβ(β-1)S^{β-2} = ½σ²Aβ(β-1)S^{2+β-2} = ½σ²Aβ(β-1)S^β
- **Second term**: rS · AβS^{β-1} = rAβS^{1+β-1} = rAβS^β
- **Third term**: r · AS^β = rAS^β

So the ODE becomes:
```
½σ²Aβ(β-1)S^β + rAβS^β - rAS^β = 0
```

**Step 4: Factor Out Common Terms**

Factor out AS^β (which is never zero for S > 0):
```
AS^β · [½σ²β(β-1) + rβ - r] = 0
```

Since AS^β ≠ 0, the bracket must equal zero:
```
½σ²β(β-1) + rβ - r = 0
```

**This is the characteristic equation!**

**Step 5: Rearrange into Standard Quadratic Form**

Expand:
```
½σ²β² - ½σ²β + rβ - r = 0
½σ²β² + β(r - ½σ²) - r = 0
```

Multiply both sides by 2/σ² to clean up:
```
β² + β(2r/σ² - 1) - 2r/σ² = 0
```

This is a **quadratic equation** in β: aβ² + bβ + c = 0 where:
- a = 1
- b = 2r/σ² - 1
- c = -2r/σ²

> 🎯 **Mathematical Insight**: The power-law ansatz reduces a differential equation (infinite-dimensional problem) to a simple quadratic equation (two solutions). This is the power of making a good educated guess!

> 📚 **Connection to Physics**: This technique is similar to separation of variables in heat equations or wave equations - assume a product form and reduce complexity.

**(d) Solve for the roots:**

**The Quadratic Formula Journey**:

**Step 1: Apply the Quadratic Formula**

For aβ² + bβ + c = 0, the solutions are:
```
β = [-b ± √(b² - 4ac)] / 2a
```

Our equation: β² + β(2r/σ² - 1) - 2r/σ² = 0

So: a = 1, b = (2r/σ² - 1), c = -2r/σ²

```
β = [-(2r/σ² - 1) ± √((2r/σ² - 1)² + 4(2r/σ²))] / 2
```

**Step 2: Introduce Cleaner Notation**

Let α = 2r/σ² (this makes the algebra much cleaner!)

Then our equation becomes:
```
β = [-(α - 1) ± √((α - 1)² + 4α)] / 2
```

**Step 3: Simplify the Discriminant (The Beautiful Part!)**

Let's expand (α - 1)² + 4α carefully:
```
(α - 1)² + 4α = α² - 2α + 1 + 4α
              = α² + 2α + 1
              = (α + 1)²      ← Perfect square!
```

> 💡 **Mathematical Beauty**: The discriminant simplifies to a perfect square! This means we get two real, distinct roots with no messy square roots in the final answer.

**Step 4: Calculate Both Roots**

Since √((α + 1)²) = |α + 1| = α + 1 (α > 0 for r > 0):

```
β = [-(α - 1) ± (α + 1)] / 2
```

**Root 1** (+ sign):
```
β₁ = [-(α - 1) + (α + 1)] / 2 
   = [-α + 1 + α + 1] / 2 
   = 2/2 
   = 1
```

**Root 2** (- sign):
```
β₂ = [-(α - 1) - (α + 1)] / 2 
   = [-α + 1 - α - 1] / 2 
   = -2α/2 
   = -α 
   = -2r/σ²
```

**Step 5: Choose the Economically Meaningful Root**

The general solution to the second-order linear ODE is a linear combination of both modes:
```
V(S) = A·S^{β₁} + B·S^{β₂} = A·S + B·S^{-2r/σ²}
```
For a perpetual American **put** the boundary condition "V(S) → 0 as S → ∞" determines A and B.

**Why β₁ = 1 contributes nothing (A must be zero)** ❌:

- The β₁ = 1 mode grows linearly in S: A·S → ±∞ as S → ∞.
- For a put we require V → 0 as S → ∞ (a put on an arbitrarily expensive stock is worthless).
- The only way A·S can satisfy V → 0 is A = 0.

So the β₁ = 1 mode isn't "wrong" — it's a perfectly valid solution of the ODE, just the wrong basis function for the put. (For a perpetual **call** the situation reverses: A·S is exactly what survives in the put-like-mirror argument; see Wilmott, Howison, Dewynne §7 for the symmetric treatment.)

**Numerical example showing why A·S can't help a put**:
- At S = USD 100: A·S = 100A
- At S = USD 1000: A·S = 1000A (10× larger)
- A put should be ~0 at S = USD 1000 ⇒ A = 0.

**Why the β₂ = -2r/σ² mode is what survives** ✅:

1. **Sign**: β₂ < 0 (negative exponent)
2. **Boundary condition**: V(S) = AS^β with β < 0 → V → 0 as S → ∞ ✓
3. **Economic sense**: Put value decreases as stock price increases ✓
4. **Mathematical beauty**: The exponent depends on r/σ² ratio!

**Numerical example with β₂ = -2r/σ²** (say r=5%, σ=30%, so β=-1.11):
- At S = USD 50: V = A(50)^{-1.11} ≈ A/76.9 (high value - deep ITM)
- At S = USD 100: V = A(100)^{-1.11} ≈ A/165.9 (lower value)
- At S = USD 200: V = A(200)^{-1.11} ≈ A/358.2 (much lower)
- At S = USD 1000: V ≈ 0 (nearly worthless - deep OTM)

> 🎯 **Economic Insight**: The negative exponent β = -2r/σ² encodes crucial information:
> - **Higher r** → More negative β → Value decays faster with S
>   - **Why?** Higher interest rates mean higher opportunity cost of not exercising
> - **Higher σ** → Less negative β → Value decays slower with S
>   - **Why?** Higher volatility means more option value (chance of comeback)

**Intuitive Understanding of β = -2r/σ²**:

Think of β as the "decay rate" of option value:
```
β = -2r/σ² = -2 × (interest rate) / (volatility²)
```

- **Numerator (-2r)**: Captures opportunity cost effect (higher r → exercise earlier)
- **Denominator (σ²)**: Captures optionality value (higher σ → wait longer)
- **Ratio**: Balances "exercise now" vs "keep the option alive"

> 📊 **Visual Summary**:
> ```
> Root β₁ = 1:  Linear mode A·S  → coefficient A = 0 forced by V→0 as S→∞
> Root β₂ < 0:  Decaying mode B·S^β → carries the put solution
> ```

**Final Answer**: V_put(S) = B·S^β with β = -2r/σ² < 0 for the perpetual American put solution; the β = 1 mode's coefficient is zeroed out by the boundary condition.

---

<a id="exercise-13-12"></a>
### Exercise 13.12 (Perpetual Boundary Formula)

**Derive the exact formula for the perpetual American put exercise boundary using boundary conditions.**

> 💡 **Key Intuition**: The exercise boundary S* is the stock price where you're **perfectly indifferent** between:
> - **Exercising now**: Get K - S* immediately
> - **Waiting**: Keep the option alive and hope for better opportunities
>
> The boundary conditions ensure this indifference is mathematically precise and arbitrage-free.

> 🎯 **Real-World Context**: Finding S* is like finding the "tipping point" in a decision:
> - **Above S***: "Stock not low enough yet, I'll wait"
> - **At S***: "Perfectly indifferent, could go either way"
> - **Below S***: "Stock is low enough, exercise now!"

**(a) Derive S* = (β/(β-1))K:**

**The Two Boundary Conditions (Our Key Tools)**:

1. **Value Matching**: V(S*) = K - S*
   - *Meaning*: At the boundary, option value equals payoff
   - *Why needed?* Ensures no arbitrage (can't jump discontinuously)

2. **Smooth Pasting**: V'(S*) = -1
   - *Meaning*: Slope of option value equals slope of payoff
   - *Why needed?* Prevents arbitrage via infinitesimal stock moves

**Visual Understanding**:
```
Option Value V(S)
  |
  |     Payoff line: K-S (slope = -1)
  |    /
  |   /  Smooth curve: AS^β (slope varies)
  |  /   
  | /    ← At S*, both curves meet AND have same slope
  |/     
  |_____________________ S
      S*
```

**Step-by-Step Derivation**:

**Step 1: Write Down What We Know**

From Exercise 13.11, in the continuation region (S > S*):
```
V(S) = AS^β    where β = -2r/σ² < 0
```

Derivatives:
```
V'(S) = AβS^{β-1}
```

**Step 2: Apply Smooth Pasting Condition**

At S = S*, we need V'(S*) = -1 (slope of payoff line):
```
AβS*^{β-1} = -1
```

Solve for A:
```
A = -1 / (βS*^{β-1})
```

> 💡 **Insight**: This tells us the constant A in terms of the unknown boundary S*. We're making progress!

**Step 3: Apply Value Matching Condition**

At S = S*, we need V(S*) = K - S* (payoff):
```
AS*^β = K - S*
```

**Step 4: Substitute the Expression for A**

From Step 2, we have A = -1/(βS*^{β-1}). Substitute:
```
[-1/(βS*^{β-1})] · S*^β = K - S*
```

Simplify the left side:
```
-S*^β / (βS*^{β-1}) = K - S*
```

Using the power law: S*^β / S*^{β-1} = S*^{β-(β-1)} = S*^1 = S*:
```
-S*/β = K - S*
```

**Step 5: Solve for S* (Careful Algebra!)**

Starting from: -S*/β = K - S*

Multiply both sides by β (remember β < 0!):
```
-S* = β(K - S*)
-S* = βK - βS*
```

Rearrange to collect S* terms:
```
βS* - S* = βK
S*(β - 1) = βK
```

Divide by (β - 1):
```
S* = βK/(β - 1)
```

> ⚠️ **Sign Check**: Since β < 0 and β - 1 < -1, we have:
> - Numerator: βK < 0 (negative × positive)
> - Denominator: β - 1 < 0 (negative)
> - Ratio: negative/negative = **positive** ✓
> - And: S* < K (boundary is below strike) ✓

**Step 6: Verify the Result Makes Economic Sense**

Let's check with numbers (r = 5%, σ = 30%, K = USD 100):
```
β = -2(0.05)/(0.30)² = -0.10/0.09 ≈ -1.111
S* = (-1.111)(100)/(-1.111 - 1) = -111.1/(-2.111) ≈ $52.64
```

Checks:
- ✓ S* > 0 (positive stock price)
- ✓ S* < K (boundary below strike for put)
- ✓ S*/K ≈ 0.526 (about 53% of strike - reasonable!)

> 🎯 **Mathematical Insight**: The boundary formula S* = βK/(β - 1) is **remarkably elegant**:
> - Only depends on K and β = -2r/σ²
> - No explicit time dependence (perpetual!)
> - Captures the balance between r (opportunity cost) and σ (option value)

**Alternative Form (Sometimes Useful)**:

We can rewrite S* = βK/(β-1) as:
```
S*/K = β/(β-1) = 1/(1 - 1/β)
```

Since β = -2r/σ²:
```
S*/K = (-2r/σ²)/((-2r/σ²) - 1) = (-2r/σ²)/((-2r - σ²)/σ²) = (-2r)/(−2r - σ²) = 2r/(2r + σ²)
```

This form shows S*/K as a function of r/σ² ratio directly!

**(b) Calculate Sensitivity: ∂S*/∂K, ∂S*/∂r, ∂S*/∂σ:**

> 💡 **Why Sensitivities Matter**: Understanding how S* changes with parameters helps traders:
> - **∂S*/∂K**: How does changing strike affect exercise decision?
> - **∂S*/∂r**: Impact of interest rate changes on early exercise
> - **∂S*/∂σ**: Effect of volatility on exercise boundary

**Derivative with Respect to Strike (∂S*/∂K)**:

From S* = βK/(β-1), where β doesn't depend on K:
```
∂S*/∂K = β/(β-1)
```

**Sign analysis**:
- β < 0 (negative)
- β - 1 < 0 (more negative)
- So: β/(β-1) > 0 ✓

**Interpretation**: Higher strike → higher boundary (makes sense: larger payoff K-S* makes early exercise more attractive at higher S*)

**Numerical example** (r=5%, σ=30%, β≈-1.111):
```
∂S*/∂K = -1.111/(-2.111) ≈ 0.526
```
Meaning: If K increases by USD 1, S* increases by about USD 0.53.

**Derivative with Respect to Interest Rate (∂S*/∂r)**:

This is trickier because β = -2r/σ² depends on r. Using the chain rule:
```
∂S*/∂r = ∂/∂r[βK/(β-1)]
```

Let's use S*/K = 2r/(2r + σ²) form (easier!):
```
∂(S*/K)/∂r = ∂/∂r[2r/(2r + σ²)]
           = [2(2r + σ²) - 2r(2)] / (2r + σ²)²
           = [4r + 2σ² - 4r] / (2r + σ²)²
           = 2σ² / (2r + σ²)²  > 0 ✓
```

Therefore:
```
∂S*/∂r = K · 2σ² / (2r + σ²)²  > 0
```

**Interpretation**: Higher interest rates → higher boundary (makes sense: higher r means higher opportunity cost of waiting, so exercise earlier at higher stock prices)

**Numerical example** (K=USD 100, r=5%, σ=30%):
```
∂S*/∂r = 100 · 2(0.09) / (0.10 + 0.09)² = 100 · 0.18 / 0.0361 ≈ 498 (per unit of r)
```
Practical reading: a **+1 percentage-point** move in r (i.e. Δr = 0.01) raises S* by about **USD 4.98**. The "≈ 498" number is the slope ∂S*/∂r expressed in per-unit-of-r form (i.e. r quoted as a decimal); dividing by 100 converts it to "per +1 percentage point", which is the form traders actually use.

**Derivative with Respect to Volatility (∂S*/∂σ)**:

Again using S*/K = 2r/(2r + σ²):
```
∂(S*/K)/∂σ = ∂/∂σ[2r/(2r + σ²)]
            = 2r · ∂/∂σ[(2r + σ²)^{-1}]
            = 2r · (-1)(2r + σ²)^{-2} · (2σ)
            = -4rσ / (2r + σ²)²  < 0 ✓
```

Therefore:
```
∂S*/∂σ = K · (-4rσ) / (2r + σ²)²  < 0
```

**Interpretation**: Higher volatility → lower boundary (makes sense: higher σ means more option value from waiting, so exercise only at lower stock prices)

**Numerical example** (K=USD 100, r=5%, σ=30%):
```
∂S*/∂σ = 100 · (-4×0.05×0.30) / (0.10 + 0.09)² = 100 · (-0.06) / 0.0361 ≈ -166 (per unit of σ)
```
Practical reading: a **+1 volatility-point** move in σ (i.e. Δσ = 0.01) lowers S* by about **USD 1.66**.

**Summary Table**:

| Parameter | Effect on S* | Economic Intuition |
|-----------|--------------|-------------------|
| K ↑ | S* ↑ (∂S*/∂K > 0) | Larger payoff → exercise at higher S |
| r ↑ | S* ↑ (∂S*/∂r > 0) | Higher opportunity cost → exercise sooner |
| σ ↑ | S* ↓ (∂S*/∂σ < 0) | More uncertainty value → wait longer |

**(c) Numerical calculations:**

For K = USD 100:

**(r=2%, σ=20%)**: β = -2(0.02)/(0.20)² = -0.04/0.04 = -1
S* = (-1)(USD 100)/((-1) - 1) = -USD 100/(-2) = USD 50

**(r=5%, σ=30%)**: β = -2(0.05)/(0.30)² = -0.10/0.09 ≈ -1.111
S* = (-1.111)(USD 100)/((-1.111) - 1) = -USD 111.1/(-2.111) ≈ USD 52.64

**(r=8%, σ=40%)**: β = -2(0.08)/(0.40)² = -0.16/0.16 = -1
S* = (-1)(USD 100)/((-1) - 1) = -USD 100/(-2) = USD 50

**(d) Economic interpretation:**

**S* increases with r (higher opportunity cost)**:
- Higher interest rates make it more attractive to receive the strike price K early
- The opportunity cost of waiting increases, so exercise becomes optimal at a higher stock price

**S* decreases with σ (more uncertainty value)**:
- Higher volatility increases the option value, making it more valuable to wait
- The "time value" of the option increases, so exercise becomes optimal at lower stock prices

> ⚠️ **Common Mistake**: It's tempting to say "higher r lowers S*" because exercise feels like a deep-ITM event. The formula S* = 2rK/(2r + σ²) shows the opposite: S* moves up with r and down with σ.

---

<a id="exercise-13-13"></a>
### Exercise 13.13 (Finite Maturity Boundary Limits)

**Understand the behavior of the exercise boundary at the extremes: near expiry and far from expiry.**

> 💡 **Key Intuition**: The exercise boundary S*(t) is not constant for finite-maturity options - it moves over time! Think of it as a "rising tide" that approaches the strike price as expiration nears.

> 🎯 **Real-World Context**: This boundary movement creates:
> - **Gamma explosions** near expiry (S* → K)
> - **Pin risk** when S ≈ K ≈ S* at expiration
> - **Hedging challenges** for market makers (boundary keeps moving!)

**(a) Prove that S*(T^-) = K:**

**The Boundary Condition at Expiry**

**Claim**: As we approach expiration, the exercise boundary approaches the strike: lim[t→T] S*(t) = K

**Intuitive Argument (Three Ways to See It)**:

**1. Time Value Disappears**:
- **Far from expiry**: Option has time value → wait and see
- **Near expiry**: Time value ≈ 0 → no point waiting
- **At expiry**: Exercise if and only if S < K (in-the-money)
- **Conclusion**: Boundary must equal strike at T

**2. Continuous Payoff Argument**:
- At T, payoff = max(K - S, 0)
- Boundary is where you're indifferent: payoff vs continuation
- But continuation value = 0 at T (no more time!)
- So indifferent when K - S = 0, i.e., S = K

**3. No Arbitrage Argument**:
- If S*(T^-) < K: Someone would exercise too early (leaving money on table)
- If S*(T^-) > K: Someone would never exercise at S = K (but should!)
- Only S*(T^-) = K prevents arbitrage

**Rigorous Mathematical Proof**:

**Step 1**: For American put, V(S,T) = max(K - S, 0) at expiration

**Step 2**: The exercise boundary S*(t) is defined by:
- V(S*(t), t) = K - S*(t) (value matching)
- V(S, t) > K - S for S > S*(t) (continuation region)

**Step 3**: As t → T:
- Continuation value → European put value → max(K - S, 0)
- At S = K: max(K - K, 0) = 0 = K - K ✓
- For S < K: max(K - S, 0) = K - S (equal to intrinsic)
- For S > K: max(K - S, 0) = 0 < K - S (but K - S < 0, so irrelevant)

**Step 4**: Therefore, at T:
```
Exercise optimal when: K - S > 0
Equivalently: S < K
Boundary condition: S*(T) = K
```

> ⚠️ **Common Student Error**: "Shouldn't S*(T) = 0?" No! At expiry, you exercise all ITM options, not just deep ITM. The boundary is K, not 0.

**Visual Understanding**:
```
S*(t) vs time
  |
K |_________________________.  ← S*(T) = K
  |                      ,'
  |                    ,'
  |                  ,'
  |                ,'
  |              ,'
  |____________,'___________  t
  0           t₀            T

S*(t₀) ≈ S*_perpetual (low)
S*(T) = K (high)
```

**(b) Show that as T-t → ∞, S*(t) → S*_perpetual:**

**The Boundary Condition for Long-Dated Options**

**Claim**: For very long time to maturity, S*(t) → S*_perpetual = βK/(β-1)

**Intuitive Argument**:

Think about two options:
- **Option A**: Expires in 1 week
- **Option B**: Expires in 100 years

Which one behaves more like a perpetual option? Obviously Option B!

As T-t → ∞:
- Time to expiry becomes "effectively infinite"
- Time value of option stabilizes
- Exercise decision becomes time-independent
- Boundary converges to perpetual solution

**Mathematical Argument**:

**Step 1**: The finite-maturity boundary S*(t) satisfies a free-boundary problem that depends on T-t

**Step 2**: The perpetual boundary S*_perp satisfies a simpler ODE (no time dependence)

**Step 3**: As T-t → ∞:
```
lim[T-t→∞] S*(t) = S*_perp = βK/(β-1) where β = -2r/σ²
```

**Why this limit exists**:
- For large T-t, additional time doesn't change the picture much
- The "effectively infinite" time case is the perpetual case
- Boundary stabilizes at the perpetual level

**Numerical Example** (r=5%, σ=30%, K=USD 100, illustrative values — exact values require numerical solution of the free-boundary problem):
```
S*_perpetual = βK/(β-1) ≈ $52.64

T-t = 1 month:  S*(t) ≈ $85       (close to K)
T-t = 6 months: S*(t) ≈ $72       (moving down)
T-t = 1 year:   S*(t) ≈ $65-70    (near the USD 70-75 range cited in the chapter)
T-t = 2 years:  S*(t) ≈ $58       (approaching perpetual)
T-t = 5 years:  S*(t) ≈ $53       (≈ perpetual)
```

> ⚠️ **Approximate**: These values are illustrative — accurate S*(t) requires a binomial tree, PSOR finite-difference solver, or one of the analytic approximations (Bjerksund–Stensland, Carr–Jarrow–Myneni integral). Trends (rising toward K, monotone in T-t) are robust; exact values are not.

> 🎯 **Practical Insight**: For options with > 2 years to expiry, the perpetual solution is an excellent approximation! This is why LEAPS (Long-term Equity AnticiPation Securities) can be priced using perpetual formulas.

**(c) Argue that ∂S*/∂t ≥ 0:**

**The Boundary Moves Up Over Time**

**Claim**: As calendar time t increases (moving toward expiration T), the boundary S*(t) rises:
```
∂S*/∂t ≥ 0  (or equivalently, ∂S*/∂(T-t) ≤ 0)
```

**Three Intuitive Arguments**:

**1. Time Value Decay Logic**:
```
More time remaining → More time value → Wait longer → Lower boundary
Less time remaining → Less time value → Exercise sooner → Higher boundary
```

**2. Threshold Logic**:
- **Today** (T-t = 1 year): "I'll exercise if S drops below USD 60"
- **Next month** (T-t = 11 months): "Now I'll exercise if S drops below USD 65"
- **Near expiry** (T-t = 1 week): "Now I'll exercise if S drops below USD 98"
- **At expiry** (T-t = 0): "I'll exercise if S drops below USD 100 (= K)"

**3. Option Value Perspective**:
- As time passes, American put loses value (time decay)
- To compensate, need stock price to be higher to maintain indifference
- Therefore, boundary must rise

**Monotonicity Argument (Correct and Robust)**:

Suppose, for contradiction, that S*(t) is **not** non-decreasing — i.e. there exist t₁ < t₂ with S*(t₁) > S*(t₂). Pick any S in the strip S*(t₂) < S < S*(t₁). Then:

- **At t₁** the stock sits below the boundary S*(t₁), so the optimal action is **exercise**: V(S, t₁) = K - S.
- **At t₂** the stock sits above the boundary S*(t₂), so the optimal action is strict **continuation** (waiting is strictly better than exercising): V(S, t₂) > K - S.

Combining: V(S, t₂) > V(S, t₁).

But V(S, t) is non-increasing in calendar time t at fixed S (less remaining time can never raise the value of an American option) — so V(S, t₂) ≤ V(S, t₁), contradiction.

Therefore S*(t) is non-decreasing: ∂S*/∂t ≥ 0.

> 📊 **Visual Understanding**: The boundary is like a "moving target" that market makers must track. As expiry approaches, the target moves up toward K, creating increasing gamma exposure.

**(d) Sketch S*(t) from t=0 to t=T:**

```
S*(t)
  |
K=$100 -----------------------------●
  |                            ___/
  |                         __/
  |                       _/
  |                    __/
  |                  _/
  |               __/
  |             _/
  |          __/
  |        _/
  |  S*(0) ≈ $65-70 (well below K, above S*_∞)
  |  ●
  | S*_perp ≈ $52.64  (dashed horizontal asymptote, below S*(0))
  |- - - - - - - - - - - - - - - - - - - - - - -
  |________________________________________________ t
  0                                              T
```

**Key features** (for r=5%, σ=30%, K=USD 100, T=1 year):
- S*(0) ≈ USD 65-70 (above S*_∞ ≈ USD 52.64 but well below K; near the USD 70-75 range cited in the chapter)
- S*(t) increases monotonically over time (∂S*/∂t ≥ 0)
- S*(T^-) = K = USD 100
- The curve is smooth and concave, rising from S*(0) up to K at expiry
- The perpetual level S*_∞ ≈ USD 52.64 is the **lower envelope** that S*(0) would approach as T → ∞ — it sits *below* the finite-T curve

---

<a id="exercise-13-14"></a>
### Exercise 13.14 (Call Early Exercise with Dividends)

**Understand when American calls should be exercised early (only happens with dividends!).**

> 💡 **Key Intuition**: Remember the famous theorem - American calls on **non-dividend-paying** stocks should NEVER be exercised early. But with dividends, early exercise can be optimal! Why? Because you capture the dividend if you own the stock.

> 🎯 **Real-World Context**: This is crucial for:
> - **Equity options around earnings**: Many companies pay dividends after earnings
> - **Index options**: S&P 500 companies pay quarterly dividends
> - **LEAPS**: Long-term calls often span multiple dividend dates
> - **Covered call writers**: Need to know when assignment is likely

**The Dividend Dilemma**:

When a stock pays dividend D:
- **Call holder**: Gets nothing (dividend goes to stock owners)
- **Stock owner**: Receives dividend D
- **Stock price**: Drops by approximately D on ex-dividend date

This creates an incentive to exercise early and become the stock owner!

**(a) Continuation Value After Dividend:**

**Setup**: Call option on stock with dividend D paid at time t_d < T

**Just Before Ex-Dividend** (at time t_d^-):
- Stock price: S
- You can either:
  1. **Exercise**: Pay K, get stock worth S, receive dividend D → Net value = S - K + D
  2. **Wait**: Hold option, stock drops to S - D → Option worth C(S - D, T - t_d)

**The Key Formula**:

Continuation value (if you don't exercise) = C(S - D, T - t_d)

> 💡 **Why S - D?** The stock price drops by the dividend on ex-dividend date. Your call option is now on a stock worth S - D, not S!

**Visual Timeline**:
```
t = t_d^-          t = t_d          t = T
(before div)     (ex-div date)    (expiry)
   |                  |               |
Stock = S         Stock = S-D      Stock = ?
   |                  |               |
   v                  v               v
Exercise?         Option on        Expiration
Get: S-K+D        S-D stock        value
OR                remains
Wait?
Get: C(S-D, T-t_d)
```

**(b) Exercise Condition:**

**The Early Exercise Decision Rule**:

Exercise just before ex-dividend if and only if:
```
Immediate exercise package > Continuation value
S - K + D > C(S - D, T - t_d)
```

**Breaking Down the Inequality**:

**Left side** (S - K): 
- Immediate payoff from exercising
- You own the stock, so you'll receive dividend D
- Total benefit = (S - K) + D (though D comes later)

**Right side** C(S - D, T - t_d):
- Value of call option after stock drops by D
- You still have time value
- But you miss the dividend!

**Restating for Intuition**:
```
S - K + D - C(S - D, T - t_d) > 0
Exercise value (incl. dividend) minus continuation value > 0
```

> 🎯 **Practical Rule of Thumb**: Exercise early if the dividend is "large" relative to the option's time value. Specifically, need D approximately > time value.

**(c) Simplified Condition (Approximate)**:

**The "Dividend vs Time Value" Tradeoff**:

The exercise condition approximately simplifies to:
```
D > (Time value of option)
```

**Why this approximation works**:

**Step 1**: Time value = C(S, T - t_d) - (S - K)

**Step 2**: After dividend, you have:
- Option on stock S - D
- Approximately worth C(S - D, T - t_d) ≈ C(S, T - t_d) - D × Delta

**Step 3**: Exercise if:
```
S - K > C(S, T - t_d) - D × Delta
```

Rearranging:
```
D × Delta > C(S, T - t_d) - (S - K)
D × Delta > Time Value
```

Since Delta ≈ 1 for **deep** ITM calls:
```
D > Time Value (approximately)
```

> ⚠️ **Caveat**: This is a rule of thumb and assumes Δ ≈ 1. For a call that is only moderately ITM (e.g. the worked example below has Δ ≈ 0.65), the bound "D > time value" is **conservative** — a smaller Δ means each dollar of dividend buys less reduction in continuation value, so D actually has to exceed (time value)/Δ, which is bigger than time value. Conversely, an only-moderately ITM call requires a *larger* dividend than the rule of thumb suggests before exercise becomes optimal. The exact condition still requires pricing C(S - D, T - t_d).

**Three Cases**:

1. **Large dividend, small time value** → Exercise early ✓
   - Example: D = USD 3, Time value = USD 1 → Exercise!

2. **Small dividend, large time value** → Don't exercise ✗
   - Example: D = USD 0.50, Time value = USD 5 → Wait!

3. **Borderline case** → Need exact calculation
   - Example: D = USD 2, Time value = USD 2.50 → Calculate carefully!

**(d) Numerical Example (Realistic Scenario):**

**Given Parameters**:
- S = USD 175 (current stock price)
- K = USD 170 (strike price, ITM call)
- D = USD 0.96 (quarterly dividend)
- T = 30 days (time to expiry after dividend)
- σ = 28% (volatility)
- r = 4.5% (risk-free rate)

**Step 1: Calculate Immediate Exercise Value**
```
Exercise package = S - K + D = $175 - $170 + $0.96 = $5.96
```

**Step 2: Calculate Stock Price After Dividend**
```
S_after = S - D = $175 - $0.96 = $174.04
```

**Step 3: Calculate Continuation Value Using Black-Scholes**

Time remaining: T - t_d = 30/365 ≈ 0.0822 years

```
d1 = [ln(S_after/K) + (r + σ²/2)(T - t_d)] / (σ√(T - t_d))
   = [ln(174.04/170) + (0.045 + 0.28²/2)(0.0822)] / (0.28√0.0822)
   = [0.0234 + 0.0070] / 0.0802
   = 0.0304 / 0.0802
   ≈ 0.379

d2 = d1 - σ√(T - t_d) = 0.379 - 0.0802 ≈ 0.299

N(d1) ≈ 0.648
N(d2) ≈ 0.618

C_after = S_after × N(d1) - K × e^{-r(T-t_d)} × N(d2)
        = 174.04 × 0.648 - 170 × e^{-0.045×0.0822} × 0.618
        = 112.78 - 170 × 0.9963 × 0.618
        = 112.78 - 104.68
        = $8.10
```

**Step 4: Make the Decision**

```
Exercise package (incl. D): $5.96
Continuation value: $8.10

Decision: $5.96 < $8.10 → DO NOT EXERCISE EARLY!
```

**Step 5: Economic Interpretation**

**Time value of option**: USD 8.10 - USD 5.00 = USD 3.10

**Analysis**:
- **Dividend received if exercise**: USD 0.96
- **Time value lost if exercise**: USD 3.10
- **Net cost of early exercise**: USD 3.10 - USD 0.96 = USD 2.14 (give up USD 2.14!)

**Conclusion**: The dividend (USD 0.96) is NOT large enough to justify giving up the time value (USD 3.10). Better to wait!

> 🎯 **Practical Insight**: This is typical for short-dated, slightly ITM calls with small dividends. The option still has significant time value, so early exercise destroys value.

**When Would Exercise Be Optimal?**

Let's find the critical dividend D* where you're indifferent. The condition from part (b) is "exercise iff (S - K) + D > C(S - D, T - t_d)", so indifference is **equality**:
```
S - K + D* = C(S - D*, T - t_d)
```

Notice both sides depend on D*: the exercise package on the left grows with D, while the continuation value on the right shrinks (because the post-dividend stock price S - D drops, reducing call value). Solve numerically (bisection in D):

```
D = $1.00 : exercise = $6.00 , continuation = $8.12  → wait
D = $2.00 : exercise = $7.00 , continuation = $7.48  → wait (close)
D = $2.30 : exercise = $7.30 , continuation = $7.30  → INDIFFERENT ✓
D = $3.00 : exercise = $8.00 , continuation = $6.88  → exercise
```

So D* ≈ USD 2.30 (not USD 0.96) is the breakeven dividend that makes early exercise optimal for these parameters.

> ⚠️ **Watch the equation.** A common error is to write the indifference condition as "S - K = C(S - D*, T - t_d)" (without the +D* on the left). That ignores the dividend you actually collect by exercising and gives the much larger (incorrect) value D* ≈ USD 6.5.

> 📊 **Visual Summary**:
> ```
> Dividend Size           Decision
> ────────────────────────────────
> D < USD 1                  Wait (clearly)
> USD 1 ≤ D < USD 2.30       Wait (borderline)
> D ≥ USD 2.30               Exercise (worthwhile)
> ```

**Real-World Application**:

This analysis is done **automatically** by:
- **Options exchanges**: To determine automatic exercise
- **Market makers**: To manage early exercise risk
- **Trading desks**: For covered call strategies
- **Retail traders**: Via broker's "dividend risk" alerts

---

<a id="exercise-13-15"></a>
### Exercise 13.15 (Gamma Jump at Boundary)

**Understand why gamma "explodes" at the exercise boundary - the hedger's nightmare!**

> 💡 **Key Intuition**: At the exercise boundary S*, the option value V(S) transitions from a smooth curve (continuation region) to a straight line (exercise region). This kink creates a jump in the second derivative (gamma), making hedging extremely difficult and expensive.

> 🎯 **Real-World Terror**: Market makers call this "gamma hell" because:
> - **Hedging frequency**: Need to rehedge every tiny move in S
> - **Transaction costs**: Bid-ask spreads multiply with high turnover
> - **Slippage**: Can't execute fast enough
> - **Position limits**: Regulators cap gamma exposure

**(a) Taylor Expansions Around S*:**

**Setup**: Consider the option value V(S) near the boundary S*

**From Above** (S > S*, continuation region):
```
V(S* + ε) = V(S*) + V'(S*)ε + ½V''(S*+)ε² + O(ε³)
```
where V''(S*+) is the second derivative from the right.

**From Below** (S < S*, exercise region):
```
V(S* - ε) = V(S*) + V'(S*-)·(-ε) + ½V''(S*-)ε² + O(ε³)
            = (K - S*) + (-1)·(-ε) + ½·0·ε² + O(ε³)
            = K - S* + ε
```
where V'(S*-) = -1 (slope of the K - S payoff) and V''(S*-) = 0 because V(S) = K - S is linear for S < S*.
Direct check: V(S* - ε) = K - (S* - ε) = K - S* + ε. ✓

> 💡 **Key Observation**: The first derivatives V'(S*) match on both sides (smooth pasting), but the second derivatives V''(S*+) and V''(S*-) do NOT match!

**(b) Continuity of V'(S*) but Jump in V''(S*):**

**Smooth Pasting**: V'(S*) is Continuous

From both sides:
```
V'(S*+) = lim[ε→0+] [V(S*+ε) - V(S*)]/ε = -1  (from continuation region)
V'(S*-) = lim[ε→0-] [V(S*+ε) - V(S*)]/ε = -1  (from exercise region)
```

So: V'(S*+) = V'(S*-) = -1 ✓ (continuous)

**Gamma Jump**: V''(S*) is Discontinuous

**From continuation region** (S > S*):
```
V''(S*+) = some positive value (from Black-Scholes PDE)
```

**From exercise region** (S < S*):
```
V''(S*-) = 0  (since V(S) = K - S is linear)
```

**The Jump**:
```
Jump = V''(S*+) - V''(S*-) = V''(S*+) - 0 = V''(S*+) > 0
```

**Why the Jump Occurs**:

In the continuation region (S > S*), V(S) satisfies the Black-Scholes PDE:
```
½σ²S²V'' + rSV' - rV + ∂V/∂t = 0
```

At the boundary S*, with ∂V/∂t finite and V' = -1:
```
V''(S*+) = -[rSV' - rV + ∂V/∂t]/(½σ²S²) > 0
```

But in the exercise region: V'' ≡ 0 (linear payoff)

These cannot both be true at the same point → discontinuity!

**Visual Understanding**:
```
V(S)
  |
  |     Continuation: smooth curve (V'' > 0)
  |    /
  |   /
  |  /  ← Kink at S* (V'' jumps from positive to zero)
  | /
  |/_____ Exercise: straight line (V'' = 0)
  |
  |_______________________  S
      S*
```

**(c) Estimate the Jump in V'':**

**Quantitative Estimate**: How large is the jump?

**From the PDE at S*** (using smooth pasting V' = -1, V = K - S*):

The BS PDE for the put is V_t + rSV_S + ½σ²S²V_SS - rV = 0. Substituting V_S = -1 and V = K - S* at S = S*:
```
∂V/∂t + rS*·(-1) + ½σ²(S*)²V''(S*+) - r(K - S*) = 0

½σ²(S*)²V''(S*+) = rS* + r(K - S*) - ∂V/∂t
                 = rK - ∂V/∂t          (the rS* terms cancel)

V''(S*+) = [rS* + r(K - S*) - ∂V/∂t] / [½σ²(S*)²]
         = [rK - ∂V/∂t] / [½σ²(S*)²]
```

For near-expiry options where |∂V/∂t| (in dollars per **year**) is large compared to rK:
```
V''(S*+) ≈ -2(∂V/∂t) / [σ²(S*)²]  (can be HUGE for steep time decay)
```

> ⚠️ **Units matter!** ∂V/∂t in this formula is in **dollars per year** (matching the BS PDE which is calibrated to annualized r, σ). If you have θ quoted in dollars/day, multiply by 365 first.

**Numerical Example** (S* = USD 95, σ = 30%, K = USD 100, r = 5%, θ = -USD 5/year as a representative annualized decay) — note this is a **near-expiry** boundary; with these r and σ a S* near USD 95 corresponds to T-t of order days to a couple of weeks, not the inception-time S*(0) ≈ USD 70-75 cited in the chapter:
```
rK = 0.05 × $100 = $5/year
rK - ∂V/∂t = 5 - (-5) = $10/year
½σ²(S*)² = 0.5 × 0.09 × 9025 ≈ $406

V''(S*+) ≈ 10 / 406 ≈ 0.025 per $²
```

This means for a USD 1 move in S near S*:
```
ΔGamma·$1 ≈ 0.025 ← delta changes by ~2.5%
```

**Same calculation with θ quoted in dollars per day** (θ = USD -2/day → USD -730/year, near-expiry magnitude):
```
rK - ∂V/∂t = 5 - (-730) = USD 735/year
V''(S*+) ≈ 735 / 406 ≈ 1.81 per USD²
```
That is enormous: a USD 0.10 move in S near S* shifts delta by ~0.18 — the gamma-hell regime.

**The Jump Size** (using the moderate annualized number 0.025):
```
Jump = V''(S*+) - V''(S*-) = 0.025 - 0 = 0.025
```

> ⚠️ **Reality Check**: Near expiry, this jump can be 10-100x larger, creating true "gamma explosions"!

**(d) Why This Causes Large Gamma (Market Maker's Nightmare):**

**The Hedging Problem**:

Gamma = ∂²V/∂S² measures how fast delta changes with stock price.

**Large gamma near S* means**:
- **Small price move**: S changes by USD 0.10
- **Big delta change**: Δ changes by 0.05 or more
- **Forced rehedging**: Must buy/sell immediately
- **Transaction costs**: Bid-ask spread × volume
- **Market impact**: Large trades move prices

**Concrete Example** (Short 1,000 puts near boundary):

| Stock Price | Delta (per contract) | Position Delta | Hedge Needed |
|-------------|---------------------|----------------|--------------|
| S = USD 95.50  | Δ = -0.45          | -450          | Long 450 shares |
| S = USD 95.00  | Δ = -0.65          | -650          | Long 650 shares |
| S = USD 94.50  | Δ = -0.85          | -850          | Long 850 shares |

**Within USD 1 range**: Need to adjust hedge by 400 shares!

If S oscillates in this range:
- **Daily**: Trade 400 shares × USD 95 = USD 38,000 notional
- **Weekly**: 5 days × USD 38,000 = USD 190,000
- **Transaction cost** (0.1% each side): USD 380/week minimum
- **Reality**: Often 5-10x worse due to slippage

**Why Market Makers Hate This**:

1. **Unpredictable**: Can't forecast when S will cross boundary
2. **Expensive**: Transaction costs destroy P&L
3. **Risky**: Can't hedge fast enough
4. **Regulated**: Position limits force closing positions

**Practical Solutions**:

1. **Avoid the boundary**: Close positions when S approaches S*
2. **Widen spreads**: Charge more for near-boundary options
3. **Reduce size**: Trade smaller quantities
4. **Use other options**: Hedge gamma with options (expensive!)

> 📊 **Market Reality**: During expiration week, bid-ask spreads can widen 5-10x for ATM options precisely because of this gamma explosion. Market makers are pricing in their hedging nightmare!

---

<a id="exercise-13-16"></a>
### Exercise 13.16 (Positive Theta for Deep ITM Puts)

**The counterintuitive result is about the *European* put — and the American put's relationship to it.**

> 💡 **Correction to the chapter's framing**: The chapter prompt states "American puts can have positive theta." That is **false** as written. The American value $V_A(S, t)$ is monotone non-increasing in calendar time $t$ at fixed $S$ (more time-to-expiry is weakly better for an American holder), so $\Theta_A = \partial V_A/\partial t \le 0$ always — strict in the continuation region where the time value is positive, and equal to zero in the exercise region where $V_A = K - S$ is independent of $t$. The genuine surprise lives in the **European** put: at deep-ITM, high-$r$ parameters the financing term $r K e^{-rT}\Phi(-d_2)$ dominates volatility decay $-S\phi(d_1)\sigma/(2\sqrt T)$, giving $\Theta_E \gt 0$. The American put's relation is then $\Theta_E \ge \Theta_A$ in this regime (since the early-exercise premium $V_A - V_E \ge 0$ must shrink to $0$ as $t \to T$).

> 🎯 **Real-World Surprise**: Professional options traders know that deep-ITM short-dated **European** puts can appreciate as time passes — the discounted strike $K e^{-r(T-t)}$ grows toward $K$ faster than volatility decay erodes optionality. American puts in the same regime do not appreciate; they sit at (or drift toward) intrinsic $K - S$, and the early-exercise premium relative to the European value compresses to zero.

**(a) Why the European Put — Not the American — Has the Surprising Positive Theta:**

**Monotonicity sets the sign for the American put.**

For any American option (call or put), the value function satisfies $V_A(S, t_1) \ge V_A(S, t_2)$ whenever $t_1 \le t_2$ (at fixed $S$). The reason: an American holder with more time-to-expiry $\tau = T - t$ has a strict superset of stopping rules available, so the optimal-stopping value is weakly decreasing in $t$. Hence

$$\Theta_A = \frac{\partial V_A}{\partial t} \le 0 \quad \text{always}.$$

Two regimes:
- **Continuation region**, where $S \gt S^\ast(t)$: here $V_A$ satisfies the Black-Scholes PDE; $V_A(S, t)$ is **strictly decreasing** in $t$ (the time-value contribution to optionality is shrinking), so $\Theta_A \lt 0$.
- **Exercise region**, where $S \le S^\ast(t)$: here $V_A = K - S$ is independent of $t$, so $\Theta_A = 0$.

So the American put **cannot** have $\Theta_A \gt 0$ anywhere. The "positive theta" phenomenon belongs to the **European** put.

**Where the European put's positive theta comes from.**

The European put theta has two terms (see part (c) below):

$$\Theta_E = \underbrace{-\frac{S \phi(d_1)\sigma}{2\sqrt T}}_{\text{volatility decay} \lt 0} + \underbrace{r K e^{-rT}\Phi(-d_2)}_{\text{financing benefit} \gt 0}.$$

For deep-ITM, high-$r$ parameters the financing benefit dominates and $\Theta_E \gt 0$. Intuitively: the European put's value tracks $K e^{-r(T-t)} - S$ in the deep-ITM limit, and as $t$ advances, $K e^{-r(T-t)} \uparrow K$, so the put **appreciates**.

**Where the American put's value goes during the same period.**

In the same regime $V_A(S, t)$ either sits at intrinsic $K - S$ (if $S \le S^\ast(t)$, $\Theta_A = 0$) or drifts down toward intrinsic as $t \to T$ (if $S$ is in the continuation region just above $S^\ast(t)$, $\Theta_A \lt 0$). Either way, the early-exercise premium $V_A - V_E \ge 0$ must shrink to $0$ at expiry (since $V_A(\cdot, T) = V_E(\cdot, T) = (K - S)^+$), which is consistent with $\Theta_E \ge \Theta_A$: the European put **catches up** to the American value as time passes.

> 📊 **Visual Analogy**: The European put is "trapped" — it can only collect $K - S$ at expiry, so as $t$ approaches $T$ the discount on $K$ rolls off and the put gains value. The American put already has the right to collect $K - S$ today, so its value is anchored at $K - S$ from above; there is no rolling-off-of-discount upside for it.

**(b) The Two-Term Theta Formula (European Put) and Why Boundary Motion Does Not Save the American:**

The European put theta is

$$\Theta_E = -\frac{S \phi(d_1)\sigma}{2\sqrt T} + r K e^{-rT}\Phi(-d_2).$$

This is the headline formula behind the "positive theta" surprise. The American put **also** satisfies the BS PDE in its continuation region $S \gt S^\ast(t)$, so the **pointwise** PDE relationship $\partial V_A/\partial t + \mathcal L V_A = 0$ holds there — but $V_A \ne V_E$ because they have different boundary conditions ($V_E$: only the terminal $V_E(\cdot, T) = (K - S)^+$; $V_A$: terminal **plus** the moving free-boundary $V_A(S^\ast(t), t) = K - S^\ast(t)$ for $t \lt T$). So the American's theta in the continuation region is **not** the same number as $\Theta_E$ — it is instead the unique value compatible with both the BS PDE and the free-boundary constraint pulling $V_A$ toward intrinsic. The worked numerics in part (c) make this explicit: at $S = 80$, $K = 100$, $r = 8\\%$, $\sigma = 30\\%$, $T = 1$, we get $\Theta_E \approx +0.89$/yr and $\Theta_A \approx -1.06$/yr.

**Term 1: Volatility decay** $-S\phi(d_1)\sigma/(2\sqrt T) \lt 0$. As $\tau = T - t$ shrinks, the optionality value of the put declines because there is less time for $S$ to move.

**Term 2: Financing benefit** $r K e^{-rT}\Phi(-d_2) \gt 0$. The put pays out $K$ (against giving up $S$) only at exercise. As $t$ advances, the discount factor $e^{-r(T-t)}$ rises toward $1$, so the present value of receiving $K$ at expiry grows. For a European holder this is pure appreciation; for the American holder this term is already monetized by being able to exercise now.

**When does the financing term dominate?** Deep-ITM, so that $\Phi(-d_2)$ is close to $1$ (exercise is highly likely), combined with high $r$, so that $rK$ is large relative to $S\phi(d_1)\sigma/(2\sqrt T)$.

> ⚠️ **About the "moving-boundary" picture**: A natural temptation is to write $\Theta_A \approx \partial V/\partial t|_{S^\ast\text{ fixed}} + (\partial V/\partial S^\ast)(\partial S^\ast/\partial t)$ and argue that the boundary-motion term is positive. By the **envelope theorem** applied to the American optimal-stopping value, $(\partial V/\partial S^\ast)(\partial S^\ast/\partial t) = 0$ along $S = S^\ast(t)$ (smooth pasting, $\partial V/\partial S^\ast = 0$ at the optimal boundary). In the interior of the continuation region the decomposition is not even well-defined, since $S^\ast$ does not appear as a separate variable in $V_A$. So the "boundary effect" is **not** a sign-positive correction to theta; the American value's behavior in $t$ is governed entirely by the BS PDE in the continuation region (subject to the moving free-boundary $V_A(S^\ast(t), t) = K - S^\ast(t)$, which makes $V_A \ne V_E$ and hence $\Theta_A \ne \Theta_E$) and by $V_A = K - S$ in the exercise region (which gives $\Theta_A = 0$).

**(c) Numerical Example (European-Put Theta — and Why American Theta is Different):**

> ⚠️ **Important regime**: The two-term theta formula above applies cleanly to the **European** put at any moneyness, and to the **American** put **only in the continuation region $S \gt S^\ast(t)$** and **only with the *European*-style fixed terminal boundary $V(\cdot, T) = (K - S)^+$**. The American put solves the *same* BS PDE in the continuation region but with the *moving* free-boundary condition $V_A(S^\ast(t), t) = K - S^\ast(t)$, so $V_A \ne V_E$ and $\Theta_A \ne \Theta_E$ in general — even in the continuation region. For K = USD 100, σ = 30%, r = 8%, T = 1 yr, a CRR tree (n = 1500) gives boundary $S^\ast(0) \approx \text{USD }74$, so the worked example below picks **S = USD 80**, comfortably in the continuation region, and lengthens the horizon to T = 1 yr to amplify the financing channel.

**Given** (continuation-region case):
- S = USD 80 (USD 6 above the t=0 boundary $S^\ast(0) \approx 74$)
- K = USD 100 (strike)
- T = 1 yr (time to expiry — longer horizon amplifies the financing term r·K·e^(-rT)·Φ(-d2))
- r = 8% (risk-free rate)
- σ = 30% (volatility)

The computation below evaluates the **European put theta** $\Theta_E = \partial V_E/\partial t$ at $t = 0$. This is the quantity that exhibits the surprising positive sign at these parameters. The American put theta $\Theta_A$ is computed separately at the end via a CRR finite-difference, and it is **negative** (as the monotonicity argument in part (a) requires).

The European put theta formula is:
```
Θ_BS = -S φ(d1) σ / (2√T) + r K e^(-rT) Φ(-d2)
       \_________________/   \________________/
        Volatility decay        Financing benefit (interest on K)
        (always negative)       (always positive)
```

**Step 1: Compute d1, d2:**
```
d1 = [ln(S/K) + (r + σ²/2)T] / (σ√T)
   = [ln(80/100) + (0.08 + 0.045)(1.00)] / (0.30·√1.00)
   = [-0.2231 + 0.1250] / 0.30
   = -0.327

d2 = d1 - σ√T = -0.327 - 0.30 = -0.627

φ(d1) ≈ 0.3782   (standard normal pdf at d1)
Φ(-d2) ≈ 0.7347  (standard normal cdf at -d2)
```

**Step 2: Volatility decay term:**
```
term1 = -S φ(d1) σ / (2√T)
      = -80 × 0.3782 × 0.30 / (2 × 1.00)
      = -4.54 (per year)
```

**Step 3: Financing term:**
```
term2 = r K e^(-rT) Φ(-d2)
      = 0.08 × 100 × e^(-0.08) × 0.7347
      = 0.08 × 100 × 0.9231 × 0.7347
      = 5.43 (per year)
```

**Step 4: Total European put theta:**
```
Θ_E = -4.54 + 5.43 = +0.89 / year ≈ +$0.07 / month > 0 ✓ POSITIVE!
```

So the **European** put at these parameters has $\Theta_E \approx +0.89$/yr: roughly USD 0.89 of value gained per year as $t$ advances, because the financing benefit on the K dollars (USD 5.43/yr) outweighs the volatility decay (USD 4.54/yr). Direct numerical differentiation of the Black-Scholes put price confirms this exactly: $V_E(S=80, T=1.00) = 17.5653$, $V_E(S=80, T=0.99) = 17.5742$, giving $\partial V_E/\partial t = (17.5742 - 17.5653)/0.01 = +0.89$/yr.

**Step 5: American put theta (the contrasting result):**

A CRR tree (n = 2000) at the same parameters gives $V_A(S=80, T=1.00) = 20.5856$. Rolling the calendar forward by $\Delta t = 10^{-4}$ (so the option now has $T = 0.9999$ yr remaining) gives $V_A(S=80, T=0.9999) = 20.5855$, so

$$\Theta_A = \frac{V_A(S, T - \Delta t) - V_A(S, T)}{\Delta t} \approx \frac{20.5855 - 20.5856}{10^{-4}} \approx -1.06 \text{ /yr}.$$

The American put **loses** about USD 1.06 of value per year of calendar time at $t = 0$ — strictly **negative** theta, as required by monotonicity of $V_A$ in $t$. The early-exercise premium $V_A - V_E \approx 20.59 - 17.57 = 3.02$ at $t = 0$ must shrink to $0$ at $t = T$, and the rate at which it shrinks is $\Theta_E - \Theta_A \approx 0.89 - (-1.06) = +1.95$/yr.

> 🎯 **The result**: For the **European** put, the financing benefit on K (USD 5.43/yr) outweighs the volatility decay (USD 4.54/yr), giving $\Theta_E \approx +0.89$/yr. For the **American** put at the same parameters, $\Theta_A \approx -1.06$/yr — strictly negative, consistent with $V_A$ being monotone non-increasing in $t$. The deeper the put is ITM and the higher $r$, the more decisively the financing term dominates in $\Theta_E$, and the more the American value is anchored at (or above) intrinsic — but $\Theta_A$ remains $\le 0$ in every regime.

**(d) Contrast with European Put (The Key Difference):**

> ⚠️ **The actual surprise lives in the European put, not the American put**: European put theta is **not** always negative. The exact European put theta is the same two-term sum we computed above:
> ```
> Θ_E = -S φ(d1) σ / (2√T) + r K e^(-rT) Φ(-d2).
> ```
> For deep-ITM puts at high $r$, the financing term $r K e^{-rT}\Phi(-d_2)$ dominates the volatility decay, so $\Theta_E \gt 0$. This makes economic sense: as $t$ advances the discount factor $e^{-r(T-t)}$ approaches $1$, so the **discounted strike** $K e^{-r(T-t)}$ you'd receive at expiry rises — and for a deep-ITM European put whose value tracks $K e^{-r(T-t)} - S$, that means the put **appreciates** as time passes. The American put **does not** share this property: by monotonicity, $\Theta_A \le 0$ everywhere.

**Side-by-side, in the deep-ITM, high-r regime:**

| Feature | European Put | American Put |
|---------|-------------|--------------|
| **Sign of theta** in deep-ITM, high-r regime | Can be positive ($\Theta_E \gt 0$ possible) | Always $\le 0$ (since $V_A$ non-increasing in $t$; strict $\lt 0$ in continuation region, $= 0$ in exercise region) |
| **Source / driver** | Financing term $r K e^{-rT}\Phi(-d_2)$ dominating volatility decay | Monotonicity in $t$ from the optimal-stopping representation; $\Theta_A \le \Theta_E$ in this regime — i.e. $\Theta_A$ is **less than** $\Theta_E$, not larger |
| **Value vs intrinsic** | $V_E \lt K - S$ deep-ITM (you can't exercise yet, so $V_E$ converges to $K - S$ from below as $t \to T$) | $V_A \ge K - S$ always; in the deep-ITM region, $V_A$ sits at intrinsic $K - S$ (or just above), independent of $t$ once in the exercise region |
| **Early-exercise premium** | n/a | $V_A - V_E \ge 0$, and this premium **shrinks** monotonically to $0$ as $t \to T$ — hence $\Theta_E \ge \Theta_A$ |

**Economic intuition (the right way to say it)**:

**European put**: "I can only exercise at T."
- For deep ITM and high r, the dominant pricing channel is K-discount: $V_E \approx K e^{-r(T-t)} - S$.
- As $t$ advances, $e^{-r(T-t)} \uparrow 1$, so $K e^{-r(T-t)} \uparrow$, so $V_E \uparrow$.
- $\Theta_E$ can be positive, **but** the value remains below intrinsic ($V_E \lt K - S$ deep-ITM) — you can't capture $K - S$ because you can't exercise yet.

**American put**: "I can exercise anytime."
- The American holder has the right to collect $K - S$ today, so $V_A \ge K - S$ at all times.
- $V_A(S, t)$ is monotone non-increasing in $t$ (more time-to-expiry $\tau = T - t$ is weakly better for an American holder), so $\Theta_A \le 0$ — strict in the continuation region, $= 0$ in the exercise region.
- Result: $\Theta_E \ge \Theta_A$ in the deep-ITM, high-$r$ region. In particular, $\Theta_E$ may be positive while $\Theta_A$ is negative (as in part (c): $+0.89$ vs $-1.06$). The early-exercise premium $V_A - V_E \ge 0$ shrinks to zero at expiry, which is exactly what $\Theta_E \ge \Theta_A$ encodes.

**Real trading example** (illustrative, S = USD 80 continuation-region case from part (c) — K=100, r=8%, σ=30%, T=1 yr at inception):

| Days to Expiry | European put value | American put value | Comment |
|----------------|--------------------|--------------------|---------|
| 365 days | ≈ USD 17.57 | ≈ USD 20.59 | Inception; early-exercise premium ≈ 3.0 |
| 270 days | ≈ USD 17.80 | ≈ USD 20.31 | P_E rising (financing > vol decay); P_A drifting toward intrinsic |
| 180 days | ≈ USD 18.08 | ≈ USD 20.08 | Same trend continues; American is near intrinsic |
| 90 days  | ≈ USD 18.57 | ≈ USD 20.00 | American pinned at intrinsic ($S^\ast(t)$ has risen above $S = 80$, so the option lives in the exercise region) |
| 7 days   | ≈ USD 19.85 | ≈ USD 20.00 | European converging to K - S = 20 from below |

The **European** put **appreciates** monotonically through the year because the discounted strike K·e^(-r(T-t)) → K and r·K·e^(-rT)·Φ(-d2) outpaces volatility decay — exactly what the positive Θ_BS in part (c) predicts. The **American** put is non-increasing in t (more time always weakly helps — it gives more exercise flexibility), so its value drifts down from USD 20.59 to the intrinsic K - S = USD 20 as the boundary S*(t) rises through S = 80 well before expiry. The "Θ > 0" intuition of this exercise therefore really lives in the European-put pricing channel; for the American put the same financing channel shows up as a *shrinking* early-exercise premium rather than as appreciation.

> 📊 **Market implications**: For **European-style** deep-ITM short-dated puts (think: index puts, FX puts), pricing engines that hardcode $\Theta \lt 0$ misprice the calendar — the financing benefit can flip $\Theta_E$ positive, and calendar spreads exploit this. For **American-style** equity puts, no such appreciation occurs; the relevant phenomenon is instead the *shrinking* of the early-exercise premium $V_A - V_E$ as expiry approaches, which a desk monitors via the spread $V_A - V_E$ rather than via $\Theta_A$ directly.

---

<a id="exercise-13-17"></a>
### Exercise 13.17 (Richardson Extrapolation)

**Learn a "free lunch" technique to dramatically improve convergence without extra work!**

> 💡 **Key Intuition**: Richardson extrapolation is like having two imperfect measurements and combining them cleverly to get a much better estimate. It's pure mathematical magic - doubling your accuracy by intelligently combining results you already computed!

> 🎯 **Real-World Impact**: Trading desks use this everywhere because:
> - **2x accuracy for "free"**: Already computed V_n and V_{2n} anyway
> - **Faster convergence**: O(1/n) → O(1/n²) improvement
> - **No new code**: Just one line: `V_rich = 2*V_{2n} - V_n`
> - **Consistent results**: More reliable P&L reporting

**(a) Why Binomial Tree Error is O(1/n):**

**Understanding the Error Structure**:

Binomial trees approximate continuous-time processes with discrete steps. The error has a specific form:
```
V_true = V_n + C₁/n + C₂/n² + C₃/n³ + ...
```

**Why O(1/n)?**

1. **Discretization error**: Each step introduces error ~ Δt = T/n
2. **Accumulation**: Over n steps, errors partially cancel but don't fully eliminate
3. **Leading term**: The dominant error is C₁/n (proportional to step size)

**Numerical Evidence** (American put, S=K=USD 100, r=5%, σ=30%, T=0.5; reference V_1000 ≈ USD 7.3929):
```
n=50:   V_50  = 7.3710  |  Error ≈ $0.022
n=100:  V_100 = 7.3827  |  Error ≈ $0.010
n=200:  V_200 = 7.3884  |  Error ≈ $0.0045
```

The error roughly halves when n doubles → confirms O(1/n) behavior **on average**.

> ⚠️ **Saw-tooth caveat**: CRR errors for American options are **oscillatory** (saw-toothed) — they don't decrease monotonically and depend on the parity of n and on whether the strike sits exactly on a tree node. The "error halves when n doubles" statement is true *on average* across many (n, 2n) pairs, but a single pair may show the error not halving (or even occasionally growing). Richardson extrapolation still works in expectation; for production code, averaging over several adjacent n values ("Broadie–Detemple smoothing") tames the saw-tooth.

> 📊 **Log-Log Plot**: If you plot log(error) vs log(n) and fit a line through the trend, the slope is ≈ -1, confirming the O(1/n) leading-order behavior despite the oscillations.

**(b) Derive Richardson Extrapolation Formula:**

**The Mathematical Magic**:

**Given**: Two binomial approximations with n and 2n steps:
```
V_n   = V_true + C/n + O(1/n²)     ... (equation 1)
V_{2n} = V_true + C/(2n) + O(1/n²)  ... (equation 2)
```

**Goal**: Eliminate the O(1/n) term to get O(1/n²) accuracy.

**Step-by-Step Derivation**:

**Step 1**: Multiply equation (2) by 2:
```
2V_{2n} = 2V_true + C/n + O(1/n²)  ... (equation 3)
```

**Step 2**: Subtract equation (1) from equation (3):
```
2V_{2n} - V_n = 2V_true + C/n - V_true - C/n + O(1/n²)
                = V_true + O(1/n²)
```

**Step 3**: The magic result!
```
V_extrapolated = 2V_{2n} - V_n = V_true + O(1/n²)
```

The O(1/n) term **vanished**! Now the error is O(1/n²), much smaller!

**Why This Works (Intuitive)**:

Think of it as canceling systematic bias:
- V_n is "too high" by C/n
- V_{2n} is "too high" by C/(2n)  
- 2V_{2n} is "too high" by C/n (same as V_n!)
- Taking 2V_{2n} - V_n cancels the C/n term perfectly!

**General Formula for O(1/n^p) Error**:

If leading error is O(1/n^p), the Richardson formula is:
```
V_extrapolated = (2^p × V_{2n} - V_n) / (2^p - 1)
```

For binomial trees (p=1):
```
V_extrapolated = (2¹ × V_{2n} - V_n) / (2¹ - 1) = 2V_{2n} - V_n
```

> ⚠️ **Common Confusion**: Some texts use (4V_{2n} - V_n)/3, which is for p=2 error (e.g., finite differences). For binomial trees with p=1 error, use 2V_{2n} - V_n!

**(c) Numerical example:**

For an American put with S=100, K=100, r=5%, σ=30%, T=0.5 (verified by direct CRR tree pricing):

```
V_100         = 7.3827  (CRR, 100 steps)
V_200         = 7.3884  (CRR, 200 steps)
V_extrapolated = 2 × V_200 - V_100 = 2(7.3884) - 7.3827 = 7.3941

V_1000        = 7.3929  (reference, 1000 steps)
```

**Errors vs reference**:
- |V_100 − V_1000|       ≈ USD 0.0102
- |V_200 − V_1000|       ≈ USD 0.0045
- |V_extrapolated − V_1000| ≈ USD 0.0012

The extrapolated value is closer to the reference by roughly a factor of ~4 than V_200, consistent with the O(1/n) → O(1/n²) leading-order improvement.

> 💡 **Note**: V_extrapolated = 7.3941 is *slightly above* V_1000 = 7.3929. Richardson eliminates the C/n term but leaves the O(1/n²) residual (and the saw-tooth wobble around the truth), so the extrapolant typically overshoots/undershoots the reference by a much smaller amount than V_n or V_{2n} individually.

**(d) Convergence plot:**

On a log-log scale:
- **Without extrapolation**: |V_n - V_true| vs n shows slope ≈ -1 (O(1/n))
- **With extrapolation**: |V_extrapolated - V_true| vs n shows slope ≈ -2 (O(1/n²))

This demonstrates the improved convergence rate from O(1/n) to O(1/n²).

---

## References

- Wilmott, Howison, Dewynne, *The Mathematics of Financial Derivatives* (Cambridge, 1995), Ch. 7 — perpetual American options, the power-law ansatz, and the characteristic equation β² + (2r/σ² - 1)β - 2r/σ² = 0.
- Hull, *Options, Futures, and Other Derivatives* (10th ed.), §15 — early-exercise around discrete dividends; the practitioner's "exercise iff D > time value lost" rule.
- Shreve, *Stochastic Calculus for Finance II* (Springer, 2004), §8.3 — smooth pasting (value-matching and high-contact conditions) and the free-boundary formulation of American puts.
- Glasserman, *Monte Carlo Methods in Financial Engineering* (Springer, 2003), §8.6 — Richardson extrapolation for binomial-tree pricers and the saw-tooth convergence pattern of CRR for American options.
- Broadie & Detemple, "American option valuation: new bounds, approximations, and a comparison of existing methods," *Review of Financial Studies* 9 (1996) — discussion of CRR convergence behavior and smoothing techniques (the "BBSR" extrapolation).
