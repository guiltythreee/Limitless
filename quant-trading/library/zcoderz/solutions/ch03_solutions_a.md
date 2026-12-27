# Chapter 3 Solutions: Measure Theory & Probability Spaces

**📖 [← Back to Chapter 3](../chapters/ch03_measure_theory_probability_spaces.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solution File Organization
- **[Part A: Warm-up & Conceptual →](ch03_solutions_a.md)** (This file - Basic understanding and intuition)
- **[Part B: Mathematical Problems →](ch03_solutions_b.md)** (Core mathematical skills)
- **[Part C: Financial Applications →](ch03_solutions_c.md)** (Real-world applications)
- **[Part D: Advanced & Computational →](ch03_solutions_d.md)** (Advanced theory and implementation)

## Navigation
**Back to Chapter**: [Chapter 3: Measure Theory & Probability Spaces →](../chapters/ch03_measure_theory_probability_spaces.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---

# Part A: Warm-up & Conceptual Solutions

## Quick Navigation

**Warm-Up Exercises (Basic Understanding)**
- [WU.1: Power Set as σ-Algebra](#wu-1)
- [WU.2: σ-Algebras on Two Elements](#wu-2)
- [WU.3: Continuous Functions are Borel Measurable](#wu-3)
- [WU.4: Linearity of Expectation](#wu-4)
- [WU.5: Uniform Probability on \[0,1\]](#wu-5)

**Conceptual Questions (Understanding)**
- [C.1: σ-Algebra as Information Representation](#c-1)
- [C.2: Why Random Variables Must Be Measurable](#c-2)
- [C.3: Change of Measure and Risk-Neutral Pricing](#c-3)
- [C.4: Why L² Spaces for Conditional Expectation](#c-4)
- [C.5: The Triple (Ω, ℱ, ℙ) as Foundation](#c-5)
- [C.6: Information Growth in Three-Period Model](#c-6)

---

## Warm-Up Exercises (Basic Understanding)

<a id="wu-1"></a>
### WU.1: Power Set as σ-Algebra

**Problem**: For Ω = {1, 2, 3}, list all elements of the power set P(Ω). Verify that P(Ω) is a σ-algebra.

**💡 The Core Idea**

Think of Ω = {1, 2, 3} as three possible stock price levels: USD 100, USD 200, USD 300. The power set P(Ω) is *every possible combination* of these outcomes we might want to observe.

**Building the Power Set Systematically**

Let's construct P(Ω) by size:

| Size | Subsets | Financial Meaning |
|------|---------|-------------------|
| 0 | ∅ | "Impossible event" |
| 1 | {1}, {2}, {3} | "Exactly one specific price" |
| 2 | {1,2}, {1,3}, {2,3} | "Price is one of two levels" |
| 3 | {1,2,3} | "Some price will occur" (certain event) |

**Count check**: 2³ = 8 subsets total ✓

**Verifying the σ-Algebra Properties**

A σ-algebra is "closed under operations we care about." Let's verify:

**✓ Axiom 1: Contains Ω**  
{1, 2, 3} is in our list above.  
*Financial meaning*: "We can observe that *something* happens."

**✓ Axiom 2: Closed under complements**  
Try a few: {1}ᶜ = {2,3} ✓, {1,2}ᶜ = {3} ✓  
*Key insight*: P(Ω) contains *all* subsets, so every complement is automatically included.  
*Financial meaning*: "If we can observe an event, we can observe it not happening."

**✓ Axiom 3: Closed under countable unions**  
Example: {1} ∪ {2,3} = {1,2,3} ✓  
*Key insight*: Any union of subsets stays a subset—and P(Ω) contains all subsets!  
*Financial meaning*: "If we can observe multiple events separately, we can observe 'at least one occurs.'"

**🎓 The Deeper Truth**

The power set is *always* a σ-algebra—it's the **maximal** σ-algebra representing "complete information." In finance, this rarely happens (we can't observe everything!), but it's the theoretical ideal.

**🔬 For Experts**: P(Ω) is the discrete σ-algebra. On infinite spaces, we typically work with proper subsets like the Borel σ-algebra ℬ(ℝ), since not all subsets of ℝ are measurable.

**⚠️ Common Pitfall**: Don't manually check all 8 subsets! The argument "P(Ω) contains everything" is sufficient.

**🎯 Quick Check**: For Ω = {H, T}, P(Ω) has 2² = 4 elements. List them and verify it's still a σ-algebra.

<a id="wu-2"></a>
### WU.2: σ-Algebras on Two Elements

**Problem**: Let Ω = {H, T} (one coin flip). How many σ-algebras can you construct on Ω? List them all.

**💡 The Core Idea**

Think of H = "stock up", T = "stock down". A σ-algebra represents "what information level we have." This exercise reveals something surprising: there are only **two** possible information states!

**The Complete Landscape**

There are exactly **2 distinct σ-algebras**:

**ℱ₀ = {∅, Ω}** — The *trivial* σ-algebra (no information)

| What you know | What you can't tell |
|---------------|---------------------|
| "Something will happen" | Whether H or T occurs |
| Certain event Ω, impossible event ∅ | Can't distinguish outcomes |

*Financial meaning*: You know the bet will resolve, but you're blindfolded—you can't see the result.

**ℱ₁ = {∅, {H}, {T}, Ω}** — The *complete* σ-algebra (full information)

| What you know | Trading implications |
|---------------|----------------------|
| Exactly which outcome occurred | Can exercise options optimally |
| Can compute {H}ᶜ = {T} | Can settle all positions |

*Financial meaning*: You can see the result clearly—full market transparency.

**Why Only These Two?**

**The key constraint**: Complements must be included!

**Attempt**: What if we try ℱ = {∅, {H}, Ω}?  
**Problem**: {H} ∈ ℱ forces {H}ᶜ = {T} ∈ ℱ by closure  
**Result**: We collapse back to ℱ₁ (the complete σ-algebra)

**The general principle**: Any proper subset forces its complement, which forces both singletons, which gives the power set.

**🎓 Information Theory Connection**

This reveals a binary nature of information:
- **0 bits**: Trivial σ-algebra (know nothing)
- **1 bit**: Complete σ-algebra (know everything)

There's no "partial information" structure possible with just 2 outcomes!

**🔬 For Experts**: This generalizes. For Ω with n elements, the number of σ-algebras equals the number of *partitions* of Ω. For n=2: 2 partitions ({{H,T}} and {{H},{T}}), hence 2 σ-algebras. For n=3: 5 partitions, 5 σ-algebras.

> Note: In general, the number of σ-algebras on a finite set Ω is the Bell number B_{|Ω|}, not 2^{|Ω|}. (B_2 = 2, B_3 = 5, B_4 = 15, B_5 = 52.)

**⚠️ Common Confusion**: Students think there should be 2²=4 σ-algebras (one for each subset). But σ-algebras must be *closed under operations*—this severely restricts possibilities!

**🎯 Challenge**: For Ω = {1,2,3}, there are exactly **5** σ-algebras. Can you find them? (Hint: Think about partitions!)

<a id="wu-3"></a>
### WU.3: Continuous Functions are Borel Measurable

**Problem**: For a continuous function f: ℝ → ℝ, explain why f is Borel measurable.

**💡 The Core Idea**

If a stock price S(t) moves continuously (no jumps), can we measure events like "price is above USD 100"? **Yes**—and this follows from a beautiful mathematical fact: continuous functions automatically preserve measurability.

**What Is Borel Measurability?**

**Definition**: f is Borel measurable if f⁻¹(B) ∈ ℬ(ℝ) for every Borel set B.

**Translation**: If we can observe something about the output, we can observe the corresponding input property.

**Financial example**: 
- We care about the output event B = [100, 200] ("price between USD 100-USD 200")
- We can track the input times: f⁻¹(B) = {t : S(t) ∈ [100, 200]}
- This set of times is measurable (we can compute its probability)

**Why Continuity Implies Measurability**

**Key fact**: If U ⊆ ℝ is open, then f⁻¹(U) is open (hence Borel).

**Conclusion path**:
1. ℬ(ℝ) is the smallest σ-algebra containing all open sets.
2. The preimage operator f⁻¹ preserves unions, intersections, and complements.
3. Therefore f⁻¹ of any Borel set is Borel, i.e., f is Borel measurable.

**Concrete Example**

Consider f(x) = x² and the event B = [4, 9] (output between 4 and 9).

**What is f⁻¹([4, 9])?**
- We need x² ∈ [4, 9]
- This means x ∈ [-3, -2] ∪ [2, 3]
- This is a Borel set (union of closed intervals) ✓

Since f is continuous, this *always* works—no matter which Borel set we choose.

**Financial Interpretation**

**Stock price as continuous function**:
- S(t) = 100 exp((0.1 − ½·0.2²) t + 0.2 W_t) (geometric Brownian motion with drift 0.1)
- S is continuous in t (for fixed path)
- Therefore: {t : S(t) > 150} is measurable
- We can compute ℙ(S(t) > 150 for some t ∈ [0, T])

**Why this matters**: Option pricing requires computing expectations like 𝔼[max(S_T - K, 0)]. If S weren't measurable, this expectation wouldn't even be defined!

**🔬 For Experts**: The converse is false—Borel measurable functions need not be continuous (e.g., indicator functions). But continuity is a *sufficient* condition that's easy to verify in practice.

**⚠️ When Measurability Fails**

Not all functions are Borel measurable! Using the Axiom of Choice, we can construct pathological functions where f⁻¹(B) is not measurable. These never arise in finance—but this explains why we need the measurability assumption in our theorems.

**🎯 Quick Check**: Is f(x) = 1_{x>0} (the indicator function) Borel measurable? It's not continuous—how would you verify measurability?

<a id="wu-4"></a>
### WU.4: Linearity of Expectation

**Problem**: If X and Y are random variables with 𝔼[X] = 2, 𝔼[Y] = 3, compute 𝔼[2X + 3Y].

**💡 The Core Idea**

Think portfolio: you hold 2 shares of asset X and 3 shares of asset Y. What's your expected portfolio value? This showcases one of probability theory's most powerful (and surprising) properties.

**The Calculation**

𝔼[2X + 3Y] = 2𝔼[X] + 3𝔼[Y] = 2(2) + 3(3) = **13**

**Why This Works: Linearity of Expectation**

Expectation is **linear**: 𝔼[aX + bY] = a𝔼[X] + b𝔼[Y] for any constants a, b.

**The shocking truth**: This holds *even if X and Y are correlated*!

**Why it's surprising**:
- Variance **does** depend on correlation: Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y)
- But expectation **doesn't**: 𝔼[X + Y] = 𝔼[X] + 𝔼[Y] regardless of correlation

**Financial Interpretation**

Suppose X and Y are tomorrow's values of AAPL and MSFT stock:
- AAPL expected value: USD 2 per share
- MSFT expected value: USD 3 per share
- Portfolio: 2 shares AAPL + 3 shares MSFT
- **Expected portfolio value**: USD 13

Even if AAPL and MSFT are highly correlated (tech stocks move together), the expected value calculation remains unchanged!

**What Changes With Correlation?**

**Risk** changes, but **expected return** doesn't:

| Scenario | Expected Value | Portfolio Risk |
|----------|----------------|----------------|
| Independent | USD 13 | Lower volatility |
| Positively correlated | USD 13 | Higher volatility |
| Negatively correlated | USD 13 | Lower volatility |

This is the foundation of **portfolio diversification**: you can reduce risk through correlation without changing expected return.

**🔬 For Experts**: Linearity of expectation follows from linearity of the Lebesgue integral: ∫(aX + bY)dℙ = a∫Xdℙ + b∫Ydℙ. No independence or measurability beyond integrability is required—this is why it's so powerful and general.

**⚠️ Common Pitfall**: Don't assume variance is linear! Var(X + Y) = Var(X) + Var(Y) only when Cov(X,Y) = 0.

**🎯 Quick Check**: If 𝔼[X] = 5, 𝔼[Y] = -2, 𝔼[Z] = 1, compute 𝔼[3X - 2Y + 4Z]. Does the answer change if X, Y, Z are perfectly correlated?

<a id="wu-5"></a>
### WU.5: Uniform Probability on [0,1]

**Problem**: Let ℙ be uniform on [0, 1]. Compute ℙ([0.2, 0.7]) and ℙ({0.5}).

**💡 The Core Idea**

The uniform distribution on [0,1] is like a "fair dart throw" at a line segment—every location is equally likely. This reveals a profound truth about continuous probability.

**Understanding Uniform Distribution**

**Key property**: Probability = Length

For the uniform distribution on [0,1]:
> ℙ([a, b]) = b - a

**Why?** Total length is 1 (the probability mass to distribute), so each interval gets probability proportional to its length.

**Part 1: Computing ℙ([0.2, 0.7])**

ℙ([0.2, 0.7]) = 0.7 - 0.2 = **0.5**

**Interpretation**: 50% chance the random outcome falls in this interval (which covers half the space).

**Financial example**: If a stock's return is uniformly distributed between 0% and 100%, there's a 50% chance it falls between 20% and 70%.

**Part 2: Computing ℙ({0.5})**

ℙ({0.5}) = **0**

**The paradox**: This feels wrong! The dart *could* land exactly at 0.5. Why probability 0?

**The resolution**: 
- There are **uncountably many** points in [0,1]
- If each had positive probability ε > 0, total probability would be ∞ · ε = ∞
- So each single point must have probability 0

**Mathematically**: ℙ({0.5}) = ℙ([0.5, 0.5]) = 0.5 − 0.5 = 0

**Continuous vs. Discrete Probability**

| Feature | Discrete (coin flip) | Continuous (uniform) |
|---------|---------------------|----------------------|
| Outcomes | Countable | Uncountable |
| Single point probability | Can be > 0 | Always = 0 |
| Where probability lives | At points | In intervals |
| Example | ℙ(H) = 0.5 | ℙ({0.5}) = 0 |

**Financial Implications**

In continuous models:
- "Stock price **exactly** USD 100.00" has probability 0
- "Stock price **between** USD 99 and USD 101" has positive probability
- We price options based on ranges, not exact values

**Example—Call option**: 
- Event {S_T = 150} has probability 0
- Event {S_T ≥ 150} has positive probability
- Payoff depends on the second event, not the first

**🔬 For Experts**: A density can be unbounded at a point yet the singleton still has probability 0. For example, on (−1,1) a density proportional to 1/√|x| is integrable but f(0)=+∞ while ℙ({0})=0. Contrast this with a point mass (Dirac measure): a δ-spike at x₀ assigns ℙ({x₀})>0 even though it is not a classical function.

**⚠️ Philosophical Note**: Probability 0 ≠ impossible! The event {0.5} can occur, but it has measure zero. Similarly, probability 1 ≠ certain (almost sure ≠ sure).

**🎯 Quick Check**: 
1. Compute ℙ([0, 0.3]) and ℙ((0.4, 0.6))
2. What is ℙ(ℚ ∩ [0,1]) (rationals in [0,1])? They're dense but countable!

---

## Conceptual Questions (Understanding)

<a id="c-1"></a>
### C.1: σ-Algebra as Information Representation

**Problem**: Explain why σ-algebras represent "information" in financial markets. Give three concrete examples of how information changes over time in option pricing, using specific events like {S_t > K}.

**💡 The Core Idea**

A σ-algebra ℱ is the mathematical formalization of "what you know." In finance, this determines what trading decisions you can make. The growing sequence ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ models how information accumulates over time.

**Why σ-Algebras = Information**

**The correspondence**:
- **Event A ∈ ℱ**: You can observe whether A occurred (answer "yes" or "no")
- **Event A ∉ ℱ**: You cannot determine whether A occurred (information unavailable)

**Financial principle**: You can only trade based on observable events. If {S_t > K} ∈ ℱ_t, you can act on this condition; otherwise, you cannot.

**Three Examples: AAPL Call Option (K = 150)**

Let's track information flow for a call option throughout one trading day (T = 1 day).

---

**Example 1: Before Market Opens (t = 0)**

**Information**: ℱ₀ = {∅, Ω} (trivial σ-algebra)

**Observable events**: 
- Ω = "market will open and close" (certain)
- ∅ = "nothing happens" (impossible)

**Non-observable events**:
- {S_{0.5} > 150} — midday price
- {S_T > 150} — closing price
- {max_{s≤T} S_s > 160} — will reach USD 160 today?

**Trading implications**: 
- Cannot exercise American options (don't know current value)
- Cannot adjust delta hedge (no price information)
- Can only place limit orders based on prior beliefs

**Concrete scenario**: "I want to buy the call, but I'm blind to today's price action."

---

**Example 2: Midday (t = 0.5)**

**Information**: ℱ_{0.5} = σ({S_s : 0 ≤ s ≤ 0.5})

**Observable events**:
- {S_{0.5} > 150} — current price above strike ✓
- {max_{s≤0.5} S_s > 160} — reached USD 160 this morning? ✓
- {S_{0.3} ∈ [148, 152]} — price range at 11 AM ✓

**Non-observable events**:
- {S_T > 150} — closing price (future)
- {S_{0.8} < 140} — will drop to USD 140 by 2 PM? (future)

**Trading implications**:
- **Can** exercise American option if S_{0.5} > 150 (know it's ITM)
- **Can** adjust delta hedge: Δ = ∂C/∂S depends only on current S, t, σ
- **Cannot** predict whether to wait (don't know future S_T)

**Concrete scenario**: "Stock is USD 155 now—option is ITM. Should I exercise or wait? I can't see the future!"

---

**Example 3: Market Close (t = T)**

**Information**: ℱ_T = σ({S_s : 0 ≤ s ≤ T})

**Observable events**:
- {S_T > 150} — final price above strike ✓
- Complete price path ✓
- Realized volatility ✓
- Maximum and minimum prices ✓

**Trading implications**:
- Compute exact payoff: max(S_T - 150, 0)
- Settle all positions
- No more decisions to make

**Concrete scenario**: "Stock closed at USD 152. Option pays USD 2. Done."

---

**The Filtration: Information Never Decreases**

ℱ₀ ⊆ ℱ_{0.5} ⊆ ℱ_T

**Key property**: If event A ∈ ℱ_s, then A ∈ ℱ_t for all t ≥ s.

**Interpretation**: Once you learn something, you don't forget it. This models real market information flow.

**Why This Matters for Option Pricing**

1. **Adapted processes**: Stock price S_t must be ℱ_t-measurable (observable at time t)
2. **Hedging strategies**: Portfolio φ_t must be ℱ_t-measurable (can't peek into future)
3. **Risk-neutral pricing**: 𝔼[payoff | ℱ_t] respects available information
4. **No-arbitrage**: Can't trade on future information you don't have

**🔬 For Experts**: Filtrations define the notion of "causality" in stochastic calculus. Semimartingales are defined relative to filtrations, and the distinction between adapted, predictable, and optional processes depends crucially on the information structure.

**⚠️ Common Mistake**: Confusing "probability 0" with "not in ℱ." Event {S_T = 100.00 exactly} has ℙ = 0 but is in ℱ_T. Event {S_T > 150} at time 0 has ℙ > 0 but is not in ℱ₀.

**🎯 Quick Check**: At t = 0.3, can you observe {S_{0.2} > 145}? Can you observe {S_{0.5} > 150}? Why or why not?

<a id="c-2"></a>
### C.2: Why Random Variables Must Be Measurable

**Problem**: Why must random variables be measurable? What happens if a random variable is not measurable with respect to the available information? Give a financial example where non-measurability would be problematic.

**💡 The Core Idea**

Measurability is the mathematical requirement that you can **actually observe** a quantity using available information. Without measurability, a random variable is effectively invisible—you can't compute expectations, make trading decisions, or price derivatives involving it.

**What Is Measurability?**

**Definition**: X is ℱ-measurable if {X ∈ B} ∈ ℱ for every Borel set B.

**Translation**: Using only information in ℱ, you can determine whether X falls in any interval, union of intervals, etc.

**Examples**:
- S_t (current stock price) is ℱ_t-measurable: You can observe it at time t ✓
- S_{t+1} (future price) is NOT ℱ_t-measurable: You can't observe it at time t ✗
- max_{s≤t} S_s (running maximum) is ℱ_t-measurable: It depends only on past/present ✓
- max_{s≤T} S_s (final maximum) is NOT ℱ_t-measurable for t < T: Depends on future ✗

**What Breaks Without Measurability?**

If X is not ℱ-measurable, then:

1. **Cannot compute 𝔼[X | ℱ]**: Conditional expectation is undefined
2. **Cannot construct trading strategies**: Can't trade on unobservable quantities
3. **Cannot price derivatives**: Option value C_t = 𝔼[e^{-r(T-t)}payoff(X) | ℱ_t] is undefined
4. **Cannot replicate payoffs**: Can't build hedging portfolios
5. **Breaks no-arbitrage**: Different market participants would compute different values

**Financial Example: Lookback Option Catastrophe**

**The instrument**: Lookback call with payoff = max(max_{0≤t≤T} S_t - K, 0)

**Setup**:
- AAPL stock, K = 150, T = 1 year
- Payoff depends on the *highest* price over the entire year

**The disaster at t = 6 months**:

Try to compute option value: C_{0.5} = e^{-0.5r} 𝔼[max(max_{0≤t≤1} S_t - 150, 0) | ℱ_{0.5}]

**Problem**: max_{0≤t≤1} S_t is NOT ℱ_{0.5}-measurable because:
- We know max_{0≤t≤0.5} S_t (the maximum so far) ✓
- We **don't** know max_{0.5<t≤1} S_t (future maximum) ✗
- Therefore, the full maximum max_{0≤t≤1} S_t involves unknowable future information

**Consequences**:

| What breaks | Why | Impact |
|-------------|-----|--------|
| Pricing | Can't compute 𝔼[·\|ℱ_{0.5}] | No fair value |
| Hedging | Can't determine Δ = ∂C/∂S | Unhedgeable |
| Risk management | Can't compute Value-at-Risk | Unknown exposure |
| Accounting | Can't mark-to-market | Regulatory failure |
| Trading | Different traders see different values | Arbitrage chaos |

**The Solution: Use Running Maximum**

Define M_t = max_{0≤s≤t} S_s (the maximum *so far*).

**Why M_t works**:
- M_t **is** ℱ_t-measurable (depends only on observable past/present)
- Price using C_t = f(S_t, M_t, t, σ, r, K, T) where f is determined by PDE
- We can observe both S_t and M_t, so we can price and hedge

**Real-world lookback pricing**: Traders track M_t in real-time and use it as a state variable alongside S_t.

**The Deeper Principle**

**Measurability = Computational feasibility**

In markets:
- **Observable** (measurable): Current price, historical volatility, past returns
- **Unobservable** (non-measurable at t): Future price, future volatility, will-it-crash-tomorrow

**Why markets need measurability**:
- All participants must *agree* on observable quantities
- Prices reflect consensus on measurable information
- Hedging requires observable state variables

Without measurability, you get:
- Inconsistent pricing across traders
- Impossibility of replication
- Breakdown of no-arbitrage

**🔬 For Experts**: Measurability with respect to a filtration {ℱ_t} defines *adapted* processes. Predictable processes (measurable w.r.t. ℱ_{t-}) are crucial for stochastic integration—integrand must be adapted, and for some processes (like finite variation), predictable.

**⚠️ Common Confusion**: "Can't I just wait until maturity to compute the lookback payoff?" Yes, but the *current value* C_t must be ℱ_t-measurable to be tradable today. Non-measurability prevents current pricing, not eventual payoff computation.

**🎯 Quick Check**: 
1. Is ∫₀ᵗ S_s ds (time-averaged price) ℱ_t-measurable?
2. Is ∫₀ᵀ S_s ds (full-period average) ℱ_t-measurable for t < T?
3. Why can we trade Asian options (depend on averages)?

<a id="c-3"></a>
### C.3: Change of Measure and Risk-Neutral Pricing

**Problem**: Explain the financial interpretation of the Radon-Nikodym derivative dℚ/dℙ. Why is changing measures essential for option pricing? What would happen if we couldn't change measures?

**💡 The Core Idea**

The Radon-Nikodym derivative Z = dℚ/dℙ is a "probability reweighting function" that transforms real-world probabilities ℙ into risk-neutral probabilities ℚ. This transformation eliminates risk preferences from pricing, giving objective option values that all market participants agree on.

**What Is the Radon-Nikodym Derivative?**

**Definition**: Z = dℚ/dℙ satisfies ℚ(A) = ∫_A Z dℙ for all events A.

**Translation**: Z is a "probability reweighting function." If Z(ω) = 2, then events near ω are twice as ℚ-likely as they are ℙ-likely (Z is the local likelihood ratio).

**Financial Interpretation of Z(ω)**

| Value of Z(ω) | Meaning | Financial context |
|---------------|---------|-------------------|
| Z(ω) > 1 | ω more likely under ℚ | "Bad" outcomes (crashes) weighted more |
| Z(ω) = 1 | Same probability | No risk adjustment needed |
| Z(ω) < 1 | ω less likely under ℚ | "Good" outcomes (booms) weighted less |

**Why?** Risk-averse investors demand compensation for downside risk. ℚ reweights probabilities to reflect this—more weight on bad outcomes, less on good ones.

**Why Change of Measure Is Essential**

**The fundamental problem**: Different investors have different risk preferences.
- Alice (risk-averse) would pay USD 5 for a risky call option
- Bob (risk-neutral) would pay USD 7 for the same option
- Charlie (risk-loving) would pay USD 9 for it

How do we determine the "fair" market price?

**The solution**: Change to risk-neutral measure ℚ where:
1. Expected stock price grows at the risk-free rate: 𝔼^ℚ[S_T] = S_0 e^{rT}
2. Discounting at rate r gives correct prices: C = e^{-rT} 𝔼^ℚ[payoff]
3. **All investors agree** on this price (objective valuation)

**Concrete Example: AAPL Call Option**

**Setup**: S₀ = 150, K = 160, T = 1, r = 5%, μ = 12% (real-world drift), σ = 20%

**Under real-world ℙ** (using actual drift μ):
- 𝔼^ℙ[S_T] = 150e^{0.12} = USD 169.17
- Should we discount at r or μ? (No consensus—depends on risk preference!)
- Alice discounts at her risk-adjusted rate: gets one price
- Bob discounts at a different rate: gets different price
- **Problem**: No objective pricing!

**Under risk-neutral ℚ** (switching to risk-free rate):
- 𝔼^ℚ[S_T] = 150e^{0.05} = USD 157.69
- Discount at r: C = e^{-rT} 𝔼^ℚ[max(S_T - 160, 0)]
- **Everyone agrees** on this price (objective!)

**The transformation**: 𝔼^ℚ[f(S_T)] = 𝔼^ℙ[Z · f(S_T)] where Z = exp(-λW_T - ½λ²T) and λ = (μ - r)/σ (market price of risk).

**What Would Happen Without Change of Measure?**

1. **No objective prices**: Every investor computes different option value based on personal utility
2. **No hedging**: Can't construct risk-free replicating portfolios (hedging depends on objective pricing)
3. **No arbitrage arguments**: Can't use "no free lunch" principle without agreed prices
4. **Market breakdown**: Bid-ask spreads explode; liquidity vanishes; options become untradeable

**Black-Scholes Connection**

The Black-Scholes formula C = S₀N(d₁) - Ke^{-rT}N(d₂) works because:
- It uses r (not μ) in both the drift and discounting
- It's derived under ℚ (not ℙ)
- Result: Preference-free, objective price

**The Radon-Nikodym derivative**: Z_T = exp(-(μ-r)/σ · W_T - ½((μ-r)/σ)²T) transforms ℙ to ℚ.

**🔬 For Experts**: The change of measure via Girsanov's theorem transforms W_t (Brownian motion under ℙ) into W̃_t = W_t + ((μ-r)/σ)t (Brownian motion under ℚ). Under ℚ, dS_t = rS_t dt + σS_t dW̃_t—the drift becomes r.

**⚠️ Common Confusion**: "Does ℚ represent real-world probabilities?" No! ℚ is an artificial construct for pricing. Stocks don't actually grow at rate r—they grow at μ > r. But pricing *as if* they grow at r eliminates risk preferences.

**🎯 Quick Check**: 
1. If Z(ω) = 0.5, what does this mean for outcome ω?
2. Why can't we just use μ for both drift and discounting under ℙ?
3. In Black-Scholes, where does the Radon-Nikodym derivative appear explicitly?

<a id="c-4"></a>
### C.4: Why L² Spaces for Conditional Expectation

**Problem**: Why do we need L² spaces for conditional expectation? What happens if we try to define conditional expectation without L² structure? Give an example where lack of square integrability causes problems.

**💡 The Core Idea**

Conditional expectation 𝔼[X|𝒢] is the **best predictor** of X using only information in 𝒢, where "best" means minimizing mean squared error. This geometric interpretation requires L² structure (finite variance). Without it, the projection doesn't exist, and many key results fail.

**What Is L² Space?**

**Definition**: L²(Ω, ℱ, ℙ) = {X : 𝔼[X²] < ∞}

**Translation**: Random variables with finite variance.

**Why L² is special**: It's a **Hilbert space** with inner product ⟨X, Y⟩ = 𝔼[XY]. This gives it geometric structure—we can talk about "distance," "angles," and "projections."

**The Geometric Interpretation**

**Key fact**: 𝔼[X|𝒢] is the **orthogonal projection** of X onto L²(𝒢) = {Y : Y is 𝒢-measurable and 𝔼[Y²] < ∞}.

**What this means**:
- 𝔼[X|𝒢] is the unique 𝒢-measurable Y that minimizes 𝔼[(X - Y)²]
- This is the "best predictor" of X using information in 𝒢
- Minimizes mean squared prediction error

**Visual intuition**: Think of projecting a point onto a plane. 𝔼[X|𝒢] is the "closest point" in L²(𝒢) to X.

**Why This Requires L²**

**Geometric viewpoint (needs L²)**:
- Inner product space ⇒ can define orthogonality
- Projection theorem ⇒ existence/uniqueness of best MSE predictor
- Error X − 𝔼[X|𝒢] is orthogonal to L²(𝒢)

Note: 𝔼[X|𝒢] exists for X ∈ L¹ by measure theory, but the orthogonal-projection interpretation and Pythagorean variance decomposition require L².

**What breaks**:
1. **Portfolio optimization**: Mean-variance analysis requires 𝔼[(X - 𝔼[X|𝒢])²] < ∞
2. **Martingale theory**: Doob's maximal inequality requires L² (or L^p)
3. **Prediction**: Can't minimize MSE if variance is infinite
4. **Convergence**: L² martingale convergence theorem fails

**Financial Example: Cauchy-Distributed Returns**

Suppose daily stock returns R_t follow a Cauchy distribution (heavy tails):
- 𝔼[R_t] doesn't exist (integral diverges)
- 𝔼[R_t²] = ∞ (infinite variance)
- R_t ∉ L² and R_t ∉ L¹

**What fails**:
- **Can't compute expected return**: 𝔼[R_t] is undefined
- **Mean-variance optimization**: Requires Var(R_t) < ∞, but it's ∞
- **Martingale properties**: Can't use L² martingale theory
- **Central Limit Theorem**: Doesn't apply (needs finite variance)

**Practical consequence**: Real returns have fat tails (but finite variance). If variance were truly infinite, modern portfolio theory would collapse.

**Concrete Example: Portfolio Prediction**

**Setup**: Portfolio V_t = a·S_t + b·B_t (stock + bond).

**Predict tomorrow's value** using today's information ℱ_t:

**If V_{t+1} ∈ L²**:
- 𝔼[V_{t+1}|ℱ_t] minimizes 𝔼[(V_{t+1} - predictor)²] over all ℱ_t-measurable predictors
- This is the "optimal forecast" for mean-variance investors
- Can compute portfolio variance: Var(V_{t+1}|ℱ_t) = 𝔼[(V_{t+1} - 𝔼[V_{t+1}|ℱ_t])²|ℱ_t]

**If V_{t+1} ∉ L²** (infinite variance):
- No optimal L² predictor exists
- Mean-variance analysis breaks down
- Must use alternative risk measures (e.g., CVaR, median)

**Why L² Is Not Just Technical**

L² structure provides:

1. **Best predictor property**: 𝔼[X|𝒢] minimizes MSE
2. **Orthogonality**: X - 𝔼[X|𝒢] ⊥ L²(𝒢) (prediction error uncorrelated with information)
3. **Pythagorean theorem**: Var(X) = Var(𝔼[X|𝒢]) + 𝔼[Var(X|𝒢)] (ANOVA decomposition)
4. **Completeness**: Cauchy sequences converge (enables limit theorems)

These properties are foundational for portfolio theory, option pricing, and risk management.

**Real-World Assets and L²**

| Asset type | Typically in L²? | Why |
|------------|------------------|-----|
| Stock returns (daily) | Yes | Fat tails, but variance < ∞ |
| Bond returns | Yes | Low volatility |
| Option payoffs | Usually | Bounded by underlying |
| VIX spikes | Borderline | Heavy tails; may require truncation |
| Credit defaults | Yes (indicator) | Binary; 𝔼[X²] = 𝔼[X] < ∞ |

**🔬 For Experts**: L² martingales enjoy optional stopping, Doob's maximal inequality, and L² convergence. L¹ martingales have uniform integrability issues. Locally square-integrable martingales (L²_loc) generalize to unbounded cases via localization.

**⚠️ Common Mistake**: "Infinite variance means the variable is useless." Not quite—𝔼[X|𝒢] can exist in L¹ even if X ∉ L². But you lose the projection interpretation and many convenient properties.

**🎯 Quick Check**: 
1. If Var(X) = ∞, does 𝔼[X|𝒢] exist?
2. Why does mean-variance optimization require L²?
3. What property of L² makes it a Hilbert space?

<a id="c-5"></a>
### C.5: The Triple (Ω, ℱ, ℙ) as Foundation

**Problem**: Explain why the triple (Ω, ℱ, ℙ) is the fundamental structure for probability theory. What happens if we remove any one component? Be specific about what breaks down.

**💡 The Core Idea**

The triple (Ω, ℱ, ℙ) forms the **minimal structure** needed for probability theory. Each component plays an essential role: Ω (what *can* happen), ℱ (what we can *observe*), ℙ (how *likely* things are). Remove any one, and the framework collapses.

**The Three Components**

| Component | Role | Financial meaning |
|-----------|------|-------------------|
| **Ω** | Sample space | All possible outcomes (e.g., stock price paths) |
| **ℱ** | σ-algebra | What we can observe/measure |
| **ℙ** | Probability measure | How likely events are |

**What Breaks Without Each Component?**

**Without Ω** (no sample space):
- **Cannot define** random variables X: Ω → ℝ (no domain!)
- **Cannot define** events (no sets to work with)
- **Example**: "What is S_T (stock price at T)?" — undefined, no outcomes to map from

**Concrete impact**: Option pricing formula C = e^{-rT}𝔼[max(S_T - K, 0)] has no meaning—S_T doesn't exist.

---

**Without ℱ** (no σ-algebra):
- **Cannot define** measurable functions (random variables require measurability)
- **Cannot compute** expectations ∫ X dℙ (need measurable X)
- **Cannot define** conditional expectations (need measurable subspaces)
- **Example**: Even if S_T "exists," we can't determine if {S_T > K} is an event we can measure

**Concrete impact**: Every theorem in stochastic calculus breaks—Itô's lemma, martingale representation, everything requires measurability.

---

**Without ℙ** (no probability measure):
- **Cannot assign** probabilities to events
- **Cannot compute** expectations (∫ X dℙ needs ℙ)
- **Cannot quantify** risk
- **Example**: We know {S_T > 150} is an event, but how likely is it? Undefined.

**Concrete impact**: No way to price options. Different investors would assign different "probabilities" based on beliefs—no objective pricing.

---

**The Interdependence**

The three components are tightly coupled:
- ℱ must be a collection of *subsets of Ω* (can't measure events without outcomes)
- ℙ must be defined *on ℱ* (can't assign probabilities to non-measurable sets)
- ℙ(Ω) = 1 (total probability constraint)

**Remove any one → entire framework collapses.**

**Financial Example: Call Option on AAPL**

**With (Ω, ℱ, ℙ)**:
- Ω = {all possible price paths for AAPL over [0,T]}
- ℱ = {measurable events about these paths}
- ℙ = {probability distribution (e.g., GBM with μ, σ)}
- **Result**: C = e^{-rT}𝔼^ℚ[max(S_T - 150, 0)] is well-defined

**Without any component**:
- No Ω → S_T undefined
- No ℱ → Can't compute 𝔼[·]
- No ℙ → Can't quantify 𝔼[·]

**🔬 For Experts**: (Ω, ℱ, ℙ) is the *Kolmogorov axiomatization* of probability (1933). Before this, probability was informal. This framework unified probability theory, enabling measure-theoretic integration, stochastic processes, and modern financial mathematics.

**⚠️ Common Mistake**: "Can't we just use Ω alone?" No—without ℱ, you can't distinguish measurable from non-measurable sets (Vitali sets, etc.). Without ℙ, you have no way to compute probabilities.

**🎯 Quick Check**: 
1. Can you define 𝔼[S_T] without ℙ?
2. Can you define S_T without Ω?
3. Can you define {S_T > 150} ∈ ℱ without ℱ?

<a id="c-6"></a>
### C.6: Information Growth in Three-Period Model

**Problem**: In a three-period stock price model (S₀, S₁, S₂), explain how the filtration ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ represents information accumulation. What events are in ℱ₁ but not ℱ₀?

**💡 The Core Idea**

A filtration {ℱ_t} models how information **accumulates** over time. ℱ_t represents "what you know at time t." The inclusion ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ means information never decreases (no forgetting), but grows as new observations arrive.

**Concrete Three-Period Binomial Model**

**Setup**: Stock price starts at S₀ = 100, moves up/down 10% each period.

**Sample space**: Ω = {ω₁, ω₂, ω₃, ω₄}

| Outcome | Path | S₀ | S₁ | S₂ |
|---------|------|----|----|-----|
| ω₁ | ↓↓ | 100 | 90 | 81 |
| ω₂ | ↓↑ | 100 | 90 | 99 |
| ω₃ | ↑↓ | 100 | 110 | 99 |
| ω₄ | ↑↑ | 100 | 110 | 121 |

**The Filtration**

**ℱ₀ = {∅, Ω}** (trivial σ-algebra)

- **Contains**: Only ∅ and Ω (2 sets)
- **Meaning**: "Something will happen, but I don't know what"
- **Can observe**: Nothing about future (S₁, S₂ unknown)
- **Trading**: Can only place initial orders; can't condition on future prices

---

**ℱ₁ = σ(S₁)** (generated by first-period price)

- **Contains**: {∅, {ω₁, ω₂}, {ω₃, ω₄}, Ω} (4 sets)
- **Meaning**: "I know whether S₁ = 90 or S₁ = 110"
- **Can observe**: First-period return, S₁
- **Cannot observe**: Future price S₂
- **Trading**: Can exercise American options, adjust hedges based on S₁

**Partition structure**: {{ω₁, ω₂}, {ω₃, ω₄}} partitions Ω into "down" and "up" at t=1.

---

**ℱ₂ = σ(S₁, S₂) = P(Ω)** (complete information)

- **Contains**: All 2⁴ = 16 subsets of Ω
- **Meaning**: "I know the entire path S₀ → S₁ → S₂"
- **Can observe**: Everything—complete price history
- **Trading**: Compute final payoffs, settle positions

**Partition structure**: {{ω₁}, {ω₂}, {ω₃}, {ω₄}} — each outcome distinguishable.

---

**Events in ℱ₁ but NOT in ℱ₀**

**Example 1**: A = {S₁ = 90} = {ω₁, ω₂} ("stock dropped in period 1")
- A ∈ ℱ₁ (can observe S₁ at time 1) ✓
- A ∉ ℱ₀ (can't predict future at time 0) ✗

**Example 2**: B = {S₁ = 110} = {ω₃, ω₄} ("stock rose in period 1")
- B ∈ ℱ₁ (can observe S₁ at time 1) ✓
- B ∉ ℱ₀ (can't predict future at time 0) ✗

**Example 3**: C = {S₁ > 100} = {ω₃, ω₄} (equivalent to B)
- C ∈ ℱ₁ ✓
- C ∉ ℱ₀ ✗

**Why ℱ₀ only contains {∅, Ω}**: At t=0, we can't distinguish any outcomes—all 4 paths are still possible. The only events we can measure are "impossible" (∅) and "certain" (Ω).

**Information Flow: What You Know When**

| Time | σ-algebra | Can observe | Can't observe | Trading decisions |
|------|-----------|-------------|---------------|-------------------|
| t=0 | ℱ₀ | Nothing future | S₁, S₂ | Place initial orders |
| t=1 | ℱ₁ | S₁ (and S₀) | S₂ | Exercise early, hedge Δ(S₁) |
| t=2 | ℱ₂ | S₀, S₁, S₂ | Nothing | Settle final payoffs |

**Adapted Processes**

The stock price S_t is **adapted** to {ℱ_t} because:
- S₀ is ℱ₀-measurable (constant, known at t=0)
- S₁ is ℱ₁-measurable (observable at t=1)
- S₂ is ℱ₂-measurable (observable at t=2)

**Non-adapted example**: The *future* price S₂ is NOT ℱ₁-measurable (can't observe it at t=1). A trading strategy based on S₂ at time 1 would be **clairvoyant** (illegal insider trading!).

**Why This Matters for Finance**

1. **No clairvoyance**: Hedging strategies φ_t must be ℱ_t-measurable (can't trade on future info)
2. **Conditional expectations**: C_t = 𝔼[e^{-r(T-t)}payoff | ℱ_t] respects information flow
3. **Martingales**: e^{-rt}S_t is a martingale under ℚ means 𝔼^ℚ[S_{t+1} | ℱ_t] = e^r S_t
4. **Adapted integrands**: Stochastic integrals ∫φ_s dS_s require φ adapted to avoid "peeking ahead"

**🔬 For Experts**: In continuous time, we distinguish adapted (ℱ_t-measurable), predictable (ℱ_{t-}-measurable), and optional (right-continuous adapted) processes. For finite-variation integrators, predictability is required; for semimartingales, adaptedness suffices.

**⚠️ Common Mistake**: "Isn't S₁ also ℱ₂-measurable?" Yes! ℱ₁ ⊆ ℱ₂ means everything measurable at t=1 remains measurable at t=2. Information persists.

**🎯 Quick Check**: 
1. Is {S₂ = 81} in ℱ₁? Why or why not?
2. Is {S₁ = 90, S₂ = 99} in ℱ₁? In ℱ₂?
3. What is ℙ(S₁ = 110 | ℱ₀)? What about ℙ(S₁ = 110 | ℱ₁)?

---

*[Continue to Part B: Mathematical Problems →](ch03_solutions_b.md)*
