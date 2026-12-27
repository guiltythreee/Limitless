# Chapter 3: Measure Theory & Probability Spaces

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 2](ch02_statistical_foundations.md) | [Ch 4 →](ch04_random_variables_conditional_expectation.md) | [💡 Solutions](../solutions/ch03_solutions_a.md)

**⏱️ Reading Time**: 2-3 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐☆ (measure theory is abstract and requires careful thought)
- Mathematical: ⭐⭐⭐⭐☆ (rigorous analysis required with formal proofs)
- Implementation: ⭐☆☆☆☆ (mostly theoretical)
- Production: ⭐⭐☆☆☆ (foundational for advanced topics, indirect production impact)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Rigorous foundation for stochastic calculus and research work
- **Quant Trader**: Awareness - Conceptual understanding helpful for model limitations
- **Quant Developer**: Useful - Understanding convergence and integration issues in implementation
- **Model Risk**: Important - Validating measure-theoretic arguments and regularity conditions

**Prerequisites**: 
- Ch 1: Calculus Review (continuous functions, bounded variation)
- Set theory basics (unions, intersections, complements)
- Basic real analysis (limits, convergence)

**After this chapter, you can claim on your CV**:
- "Applied measure theory and σ-algebras to formalize probability spaces for derivative pricing"
- "Implemented Lebesgue integration for computing expectations of discontinuous payoffs"

---

## Table of Contents
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
- [Content Structure](#content-structure)
  - [Section 3.1: Sets, σ-Algebras, and Measurability](#section-3-1-sets-sigma-algebras-and-measurability-10-pages)
  - [Section 3.2: Probability Spaces](#section-3-2-probability-spaces-8-pages)
  - [Section 3.3: Measurable Functions and Random Variables](#section-3-3-measurable-functions-and-random-variables-8-pages)
  - [Section 3.4: Lebesgue Integration](#section-3-4-lebesgue-integration-6-pages)
  - [Section 3.5: Radon-Nikodym Theorem and Change of Measure](#section-3-5-radon-nikodym-theorem-and-change-of-measure-8-pages)
  - [Section 3.6: L² Spaces and Conditional Expectation](#section-3-6-l2-spaces-and-conditional-expectation)
- [Cross-References](#cross-references)
- [References](#references)
- [Examples and Applications](#examples-and-applications)
- [📋 Quick Reference Card](#quick-reference-card-chapter-3-measure-theory-prob)
- [Exercises and Problems](#exercises-and-problems)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

If you’re doing a first pass, don’t try to “master measure theory” in one sitting. Aim to be fluent with the objects and what they *mean* in finance:

- **Probability space**: $(\Omega,\mathcal{F},\mathbb{P})$ = scenarios, events, probabilities.
- **σ-algebra** $\mathcal{F}$: the set of events we can meaningfully talk about; in finance it’s best thought of as **information**.
- **Measurable function**: a random variable is a measurable map $X:\Omega\to\mathbb{R}$. “Measurable” means you can decide whether $X$ falls in a set using events in $\mathcal{F}$.
- **Expectation as an integral**: $\mathbb{E}[X]=\int X \ d\mathbb{P}$; Lebesgue integration is what makes discontinuous payoffs (digital/barrier-style) behave cleanly.
- **Change of measure**: Radon–Nikodym derivatives are the formal way to write “reweight scenarios.” Later, $\tfrac{d\mathbb{Q}}{d\mathbb{P}}$ becomes the engine behind risk-neutral pricing (Ch 14–15).

---

## Chapter Overview

This chapter sets up the rigorous language that continuous-time finance uses everywhere: **information**, **random variables**, and **expectations**.

In practice, most of derivatives pricing can be summarized as:

> “A price is (discounted) conditional expectation of a payoff under an appropriate measure.”

To make that sentence mathematically meaningful, we need:

- a probability space $(\Omega,\mathcal{F},\mathbb{P})$ (what can happen, and how likely),
- σ-algebras (what events/information are observable),
- measurable functions/random variables (quantities defined on scenarios),
- integration with respect to a measure (expectations),
- and Radon–Nikodym derivatives (how to change measures consistently).

**How to read this chapter**:
- First pass: focus on definitions and the financial “information” intuition; skim proofs.
- Second pass: revisit the technical properties when you hit filtrations (Ch 5), martingales (Ch 6), and change of measure (Ch 14).

## Content Structure

<a id="section-3-1-sets-sigma-algebras-and-measurability-10-pages"></a>
### Section 3.1: Sets, σ-Algebras, and Measurability (10 pages)
**Focus**: Understanding σ-algebras as mathematical representation of "information"

#### Review of Set Theory

Before diving into σ-algebras, let's recall the essential set operations that form the foundation. Think of sets as collections of outcomes - in finance, these might be "all scenarios where the stock price exceeds USD 100" or "all scenarios where the portfolio loses money."

**Basic Set Operations**:
- **Unions**: A ∪ B = {ω : ω ∈ A or ω ∈ B}
  - *Financial interpretation*: "Stock goes up OR interest rates fall"
- **Intersections**: A ∩ B = {ω : ω ∈ A and ω ∈ B}  
  - *Financial interpretation*: "Stock goes up AND interest rates fall"
- **Complements**: A^c = {ω : ω ∉ A}
  - *Financial interpretation*: "Stock does NOT go up"
- **De Morgan's Laws**: (A ∪ B)^c = A^c ∩ B^c and (A ∩ B)^c = A^c ∪ B^c
  - *Why these matter*: These laws show that σ-algebras need only be closed under complements and unions (intersections come for free!)

**Example - Portfolio Events**:
Consider a portfolio with two assets: Apple (AAPL) and Microsoft (MSFT).
- A = "AAPL price > USD 150"
- B = "MSFT price > USD 300"
- A ∪ B = "At least one stock is above its threshold"
- A ∩ B = "Both stocks are above their thresholds"
- A^c = "AAPL price ≤ USD 150"

These operations will be crucial for understanding σ-algebra properties.

**Countable vs Uncountable Sets**:
- **Countable**: Can be put in one-to-one correspondence with ℕ (natural numbers)
  - *Examples*: ℕ, ℤ, ℚ (rationals), any finite set
  - *Intuition*: You could "list them out" (even if it takes forever)
- **Uncountable**: Cannot be counted, even in principle
  - *Examples*: ℝ, [0,1], all possible stock price paths over time
  - *Intuition*: "Too many" to ever list, even theoretically
- **Why this matters for σ-algebras**: 
  - σ-algebras are closed under *countable* unions: A₁ ∪ A₂ ∪ A₃ ∪ ... (infinitely many, but listable)
  - σ-algebras are NOT necessarily closed under *uncountable* unions
  - **Financial implication**: We can handle "the union of countably many events" but not "the union of ALL possible stock price levels" directly

#### Definition of σ-Algebra

A **σ-algebra** ℱ on a set Ω is a collection of subsets of Ω satisfying:

1. **Ω ∈ ℱ** (contains the whole space)
2. **If A ∈ ℱ, then A^c ∈ ℱ** (closed under complements)
3. **If $A_1, A_2, A_3, \ldots \in \mathcal{F}$, then $\bigcup_{i=1}^{\infty} A_i \in \mathcal{F}$** (closed under countable unions)

**Financial Interpretation**: Think of ℱ as representing "what we can observe" or "what information is available." In financial markets, this corresponds to the information available at a given time.

**Why These Axioms?**:
- **Contains Ω**: We can always observe that "something happened"
- **Closed under complements**: If we can observe A, we can observe "not A"
- **Closed under countable unions**: If we can observe A₁, A₂, ..., we can observe "A₁ or A₂ or ..."

#### Examples of σ-Algebras

**Trivial σ-algebra**: ℱ = {∅, Ω}
- **Financial meaning**: No information available (before market opens)
- **Verification**: Check all three axioms

**Power set**: ℱ = P(Ω) (all subsets of Ω)
- **Financial meaning**: Complete information available (after all events have occurred)
- **Note**: Works for any Ω; for uncountable Ω it is extremely large

**Borel σ-algebra on ℝ**: ℬ(ℝ) = σ(open sets in ℝ)
- **Financial meaning**: All reasonable price movements can be observed
- **Generated by**: Open intervals (a,b), or closed intervals [a,b], or half-open intervals

**Construction of ℬ(ℝ)**:
- Start with open intervals: 𝒜 = {(a,b) : a < b}
- Take σ(𝒜) = smallest σ-algebra containing 𝒜
- Result: ℬ(ℝ) contains all "reasonable" subsets of ℝ

#### Generated σ-Algebras

Given any collection 𝒜 of subsets, we can form the **σ-algebra generated by 𝒜**:
σ(𝒜) = smallest σ-algebra containing 𝒜

**Construction Process**:
1. Start with 𝒜
2. Add ∅ and Ω
3. Add all complements
4. Add all countable unions
5. Repeat until no new sets are added

**Example**: For a random variable X: Ω → ℝ, we define:
σ(X) = σ({X ≤ x} : x ∈ ℝ)

This represents "all information contained in X."

**Key Properties**:
- σ(𝒜) is the intersection of all σ-algebras containing 𝒜
- If 𝒜 ⊆ ℱ and ℱ is a σ-algebra, then σ(𝒜) ⊆ ℱ
- σ(σ(𝒜)) = σ(𝒜)

#### Financial Example: Coin Flips

Consider a sequence of coin flips. Let Ω = {HH, HT, TH, TT}.

**After 1 flip**: ℱ₁ = {∅, {HH, HT}, {TH, TT}, Ω}
- We can observe: "first flip was H" or "first flip was T"
- Cannot observe: "second flip was H"

**After 2 flips**: ℱ₂ = P(Ω) (all 16 subsets)
- We can observe any combination of outcomes
- Complete information available

**The σ-algebra grows as we gain more information!**

#### Measurable Functions

A function f: Ω → ℝ is **ℱ-measurable** if for every Borel set B ⊆ ℝ:
f⁻¹(B) = {ω ∈ Ω : f(ω) ∈ B} ∈ ℱ

**Intuition - What does this really mean?**

Think of measurability as "observability." A function f is measurable with respect to ℱ if we can determine whether f takes values in any given set B using only the information encoded in ℱ.

**Financial Interpretation**:
- Suppose f(ω) represents the payoff of an option under scenario ω
- ℱ represents what information we can observe in the market
- Measurability means: "Using only market-observable information, can we determine the option's payoff?"
- If f is NOT measurable: The payoff depends on something we fundamentally cannot observe, making it impossible to price or hedge!

**Key Property**: If f is ℱ-measurable, then f preserves the information structure of ℱ - we can "track" f using our available information.

**Equivalent Definitions**:
1. f⁻¹(B) ∈ ℱ for all Borel sets B
2. f⁻¹((a,∞)) ∈ ℱ for all a ∈ ℝ
3. f⁻¹([a,∞)) ∈ ℱ for all a ∈ ℝ
4. f⁻¹((−∞,a]) ∈ ℱ for all a ∈ ℝ

**Why Measurability Matters**:
- **Random variables must be measurable**: We can only "observe" measurable functions
- **Option payoffs must be measurable**: Otherwise we can't compute their expectation
- **Trading strategies must be measurable**: We can only base decisions on available information

**Operations Preserve Measurability**:
- If f and g are measurable, then f + g, fg, max(f,g), min(f,g) are measurable
- If f_n → f pointwise and each f_n is measurable, then f is measurable
- Continuous functions are measurable (with respect to Borel σ-algebra)

**Financial Example**: Stock price S_t as a random variable
- **Domain**: Ω (all possible market scenarios)
- **Range**: [0, ∞) (non-negative prices)
- **Measurability**: {S_t ≤ s} ∈ ℱ_t (we can observe if price is below s)
- **Why crucial**: Option pricing requires computing 𝔼[max(S_T - K, 0)]

<a id="section-3-2-probability-spaces-8-pages"></a>
### Section 3.2: Probability Spaces (8 pages)
**Focus**: The fundamental triple (Ω, ℱ, ℙ) and probability axioms

#### The Triple (Ω, ℱ, ℙ)

A **probability space** consists of:

1. **Sample space Ω**: The set of all possible outcomes
2. **σ-algebra ℱ**: The collection of events we can measure  
3. **Probability measure ℙ**: A function ℙ: ℱ → [0,1] assigning probabilities

**Financial Interpretation**: 
- Ω = all possible market scenarios
- ℱ = events we can observe/measure
- ℙ = our assessment of likelihoods

**Why This Structure?**:
- **Ω**: Must contain all possible outcomes (completeness)
- **ℱ**: Must be rich enough to measure interesting events, but not too rich (measurability)
- **ℙ**: Must assign consistent probabilities (additivity)

#### Axioms of Probability

The probability measure ℙ must satisfy:

1. **ℙ(Ω) = 1** (something must happen)
2. **ℙ(A) ≥ 0** for all A ∈ ℱ (probabilities are non-negative)
3. **Countable additivity**: For disjoint events $A_1, A_2, A_3, \ldots$:
   $\mathbb{P}\left(\bigcup_{i=1}^{\infty} A_i\right) = \sum_{i=1}^{\infty} \mathbb{P}(A_i)$

**Why These Axioms?**:
- **Non-negativity**: Probabilities can't be negative
- **Normalization**: Total probability is 1
- **Countable additivity**: Probabilities add up for disjoint events

**Consequences of the Axioms**:
- ℙ(∅) = 0 (empty set has probability 0)
- If A ⊆ B, then ℙ(A) ≤ ℙ(B) (monotonicity)
- ℙ(A^c) = 1 - ℙ(A) (complement rule)
- ℙ(A ∪ B) = ℙ(A) + ℙ(B) - ℙ(A ∩ B) (inclusion-exclusion)

#### Complete Probability Spaces

A probability space is **complete** if every subset of a null set (probability 0) is measurable.

**Definition**: (Ω, ℱ, ℙ) is complete if:
- If A ∈ ℱ and ℙ(A) = 0
- Then every subset B ⊆ A is also in ℱ

**Why completeness matters**:
- **Technical convenience**: Avoids issues with null sets
- **Practical necessity**: Many theorems require completeness
- **Construction**: We can always complete a probability space

**Completion Process**:
Given $(\Omega, \mathcal{F}, \mathbb{P})$, define the completed σ-algebra

$$
\overline{\mathcal{F}} = \{A \subseteq \Omega : \exists B \in \mathcal{F} \text{ with } A \triangle B \subseteq N \text{ for some } N \in \mathcal{F} \text{ with } \mathbb{P}(N)=0\}
$$

Then $(\Omega, \overline{\mathcal{F}}, \overline{\mathbb{P}})$ is complete, where the extension $\overline{\mathbb{P}}$ is defined on $\overline{\mathcal{F}}$ by $\overline{\mathbb{P}}(A) = \mathbb{P}(B)$ for any such representative $B$ (this is well-defined and agrees with $\mathbb{P}$ on $\mathcal{F}$).

#### Financial Example: Stock Price Over One Day

Let's construct a probability space for a stock price S₁ over one day:

**Setup**:
- **Ω = [0, ∞)**: All possible stock prices (assuming no negative prices)
- **ℱ = ℬ([0, ∞))**: Borel σ-algebra on [0, ∞)
- **ℙ**: Log-normal distribution with parameters μ, σ

**Events we can measure**:
- {S₁ > 100}: Stock price above USD 100
- {50 ≤ S₁ ≤ 150}: Stock price between USD 50 and USD 150
- {S₁ = 100}: Stock price exactly USD 100 (probability 0 for continuous distributions)

**Probability calculations**:
- ℙ(S₁ > 100) = 1 - Φ((ln(100) - μ)/σ)
- ℙ(50 ≤ S₁ ≤ 150) = Φ((ln(150) - μ)/σ) - Φ((ln(50) - μ)/σ)
- ℙ(S₁ = 100) = 0 (single points have probability 0)

**Why this works**:
- **Ω is reasonable**: Covers all possible stock prices
- **ℱ is rich enough**: Can measure all intervals and unions
- **ℙ is realistic**: Log-normal distribution matches empirical data

#### Multiple Asset Example

For a portfolio with stocks S₁, S₂, S₃:

**Setup**:
- **Ω = [0, ∞)³**: All possible price triples
- **ℱ = ℬ([0, ∞)³)**: Borel σ-algebra on [0, ∞)³
- **ℙ**: Multivariate log-normal distribution

**Events we can measure**:
- {S₁ > S₂}: First stock outperforms second
- {S₁ + S₂ + S₃ > 300}: Portfolio value exceeds threshold
- {max(S₁, S₂, S₃) < 50}: All stocks below USD 50

**Correlation structure**:
- Individual stocks: log-normal marginals
- Dependencies: captured by correlation matrix
- Portfolio risk: depends on correlations

<a id="section-3-3-measurable-functions-and-random-variables-8-pages"></a>
### Section 3.3: Measurable Functions and Random Variables (8 pages)
**Focus**: Random variables as measurable functions and their properties

#### Random Variables as Measurable Functions

A **random variable** X is a measurable function X: Ω → ℝ where:
{X ≤ x} = {ω : X(ω) ≤ x} ∈ ℱ for all x ∈ ℝ

**Key insight**: Random variables are just measurable functions! The measurability condition ensures we can "observe" the random variable using our available information.

**Why Measurability is Essential**:
- **We can only observe measurable functions**: Non-measurable functions are "unobservable"
- **Option pricing requires measurability**: We need to compute expectations
- **Trading strategies must be measurable**: Decisions based on available information

**Equivalent Formulations**:
1. {X ≤ x} ∈ ℱ for all x ∈ ℝ
2. {X < x} ∈ ℱ for all x ∈ ℝ
3. {X ≥ x} ∈ ℱ for all x ∈ ℝ
4. {X > x} ∈ ℱ for all x ∈ ℝ
5. {a < X ≤ b} ∈ ℱ for all a < b

#### Cumulative Distribution Function

For a random variable X, the **CDF** is:
F(x) = ℙ(X ≤ x) = ℙ({ω : X(ω) ≤ x})

**Properties**:
- F is non-decreasing: x ≤ y ⟹ F(x) ≤ F(y)
- lim_{x→-∞} F(x) = 0, lim_{x→∞} F(x) = 1
- F is right-continuous: lim_{h↓0} F(x+h) = F(x)
- F has at most countably many discontinuities

**Financial Interpretation**:
- F(x) = probability that stock price ≤ x
- 1 - F(x) = probability that stock price > x
- F(b) - F(a) = probability that stock price ∈ (a,b]

#### Operations Preserve Measurability

If $X$ and $Y$ are measurable, then so are:
- **$X + Y$** (sums): for any $z \in \mathbb{R}$, $\\{X + Y \lt z\\} = \bigcup_{r \in \mathbb{Q}}(\\{X \lt r\\} \cap \\{Y \lt z - r\\})$ — a countable union of measurable sets, hence measurable. (Density of $\mathbb{Q}$ is what makes the strict inequality work; using $\le$ in place of $\lt$ on both sides would fail when $X(\omega) + Y(\omega) = z$ exactly with $X(\omega)$ irrational.)
- **$XY$** (products): use $XY = \tfrac{1}{2}((X+Y)^2 - X^2 - Y^2)$ together with the fact that squaring (continuous) preserves measurability.
- **$\max(X, Y)$** and **$\min(X, Y)$**: $\\{\max(X,Y) \le z\\} = \\{X \le z\\} \cap \\{Y \le z\\}$, $\\{\min(X,Y) \le z\\} = \\{X \le z\\} \cup \\{Y \le z\\}$.
- **$\lim_{n \to \infty} X_n$** (limits, when the limit exists): $\limsup_n X_n$ and $\liminf_n X_n$ are measurable for any sequence of measurable $X_n$, so when $\lim_n X_n$ exists pointwise it equals $\limsup_n X_n$ and is measurable. Concretely, $\\{\limsup_n X_n \le z\\} = \bigcap_{k=1}^{\infty} \bigcup_{m=1}^{\infty} \bigcap_{n \ge m} \\{X_n \le z + 1/k\\}$ — measurable as a countable Boolean combination.

**Financial application**: Option payoffs like max(S - K, 0) are measurable!

**Why This Matters**:
- **Portfolio values**: Sum of individual asset values
- **Option payoffs**: max(S_T - K, 0), min(S_T, K)
- **Risk measures**: VaR, Expected Shortfall
- **Trading strategies**: Functions of observable quantities

#### Simple Functions

A **simple function** has the form

$$
f(\omega) = \sum_{i=1}^{n} a_i \mathbf{1}_{A_i}(\omega)
$$

where $a_i \in \mathbb{R}$ and the sets $A_i \in \mathcal{F}$ are pairwise disjoint (so that $f$ is well-defined and takes a single value on each $A_i$).

**Key Properties**:
- **Measurable**: Each 𝟙_{Aᵢ} is measurable
- **Finite range**: Takes only finitely many values
- **Step function**: Constant on each Aᵢ

**Key theorem**: Every measurable function can be approximated by simple functions.

**Approximation Process** (standard dyadic construction). For $f \ge 0$, define $f_n(\omega) = (k-1)/2^n$ whenever $(k-1)/2^n \le f(\omega) \lt k/2^n$, for $k = 1, \ldots, n \cdot 2^n$, and add the truncation $f_n(\omega) = n$ on the set $\\{\omega : f(\omega) \ge n\\}$. The truncation at level $n$ keeps each $f_n$ simple — it takes only finitely many values. Then $f_n \uparrow f$ pointwise (monotone increasing). For general $f$, write $f = f^{+} - f^{-}$ where $f^{+} = \max(f, 0)$, $f^{-} = \max(-f, 0)$, and apply the construction to each piece.

**Financial interpretation**: Simple functions represent piecewise constant payoffs (like digital options).

**Example**: Digital option payoff
- Payoff = 1 if $S_T \gt K$, else 0
- This is a simple function: $f(S_T) = \mathbf{1}_{S_T \gt K}$ (the indicator of the event $\\{S_T \gt K\\}$)

#### Example: Stock Price as Random Variable

Consider S_t as a random variable representing stock price at time t:

**Setup**:
- **Domain**: Ω (all possible market scenarios)
- **Range**: [0, ∞) (non-negative prices)
- **Measurability**: {S_t ≤ s} ∈ ℱ_t (we can observe if price is below s)

**Why this is crucial for option pricing**:
- **Call option**: max(S_T - K, 0) must be measurable
- **Put option**: max(K - S_T, 0) must be measurable
- **Digital option**: 𝟙_{S_T > K} must be measurable

**Measurability with respect to filtration**:
- S_t is ℱ_t-measurable (adapted)
- We can observe S_t using information up to time t
- Future prices S_{t+h} are not ℱ_t-measurable (not adapted)

#### Multiple Random Variables

For random variables X₁, X₂, ..., X_n:

**Joint measurability**: (X₁, X₂, ..., X_n) is measurable if each Xᵢ is measurable.

**Independence**: X₁, X₂, ..., X_n are independent if:
ℙ(X₁ ≤ x₁, X₂ ≤ x₂, ..., X_n ≤ x_n) = ∏ᵢ₌₁ⁿ ℙ(Xᵢ ≤ xᵢ)

**Financial example**: Stock returns
- Daily returns r₁, r₂, ..., r_n
- Independence: past returns don't predict future returns
- Measurability: we can observe each return as it happens

#### Building towards Integration

**Why we need measurable functions**:
- **Integration requires measurability**: ∫ f dℙ only makes sense for measurable f
- **Expectation requires integration**: 𝔼[X] = ∫ X dℙ
- **Option pricing requires expectation**: Price = 𝔼[Payoff]

**Next step**: Lebesgue integration theory

<a id="section-3-4-lebesgue-integration-6-pages"></a>
### Section 3.4: Lebesgue Integration (6 pages)
**Focus**: Integration theory that handles discontinuous functions

#### Motivation: Riemann Integration Limitations

Classical Riemann integration has limitations:
- **Can't integrate over arbitrary sets**: Only works on intervals
- **Problems with discontinuous functions**: Many financial payoffs are discontinuous
- **Difficult to handle limits of functions**: Option pricing often requires limits
- **No monotone convergence**: Can't always interchange limits and integrals

**Financial need**: Option payoffs are often discontinuous (digital options, barrier options).

**Examples of payoffs that benefit from Lebesgue integration**:
- **Digital options**: Pay 1 if $S_T \gt K$, else 0 — discontinuous in $S_T$ at $K$.
- **Barrier options**: Payoff changes by a discrete amount when the underlying first touches the barrier; the path-functional $\mathbf{1}_{\inf_t S_t \le B}$ is discontinuous in the path.
- **Lookback options**: Depend on path maximum/minimum, which are continuous functionals of the path but not differentiable; Lebesgue integration handles them cleanly even when paths have unbounded variation.
- **Asian options**: Depend on path averages — a continuous functional of the path; well-behaved under Lebesgue integration.

#### Lebesgue Integration Approach

**Step 1**: For simple functions $f = \sum_{i=1}^{n} a_i \mathbf{1}_{A_i}$ (with the $A_i$ disjoint):

$$
\int f \ d\mathbb{P} = \sum_{i=1}^{n} a_i \mathbb{P}(A_i)
$$

**Why this works**:
- **Intuitive**: Sum of values times probabilities
- **Well-defined**: Each Aᵢ is measurable
- **Additive**: ∫(f + g) dℙ = ∫ f dℙ + ∫ g dℙ

**Step 2**: For general measurable functions:
- **Approximate by simple functions**: f_n → f pointwise
- **Define**: ∫ f dℙ = lim_{n→∞} ∫ f_n dℙ
- **Need conditions**: To ensure limit exists and is unique

**Key insight**: Instead of partitioning the domain (Riemann), we partition the range (Lebesgue).

#### Key Theorems

**Monotone Convergence Theorem (Beppo Levi)**: If (fₙ) are measurable with 0 ≤ f₁ ≤ f₂ ≤ ... and fₙ ↑ f pointwise, then:
∫ fₙ dℙ ↑ ∫ f dℙ

**Why this matters**:
- **Allows approximation**: We can approximate general functions by simple functions
- **Essential for construction**: This is how we define the integral

**Dominated Convergence Theorem**: If (fₙ) are measurable, fₙ → f pointwise a.e., and |fₙ| ≤ g for an integrable dominating function g (∫ g dℙ < ∞), then:
∫ fₙ dℙ → ∫ f dℙ

**Why this matters**:
- **Allows limit interchange**: ∫ lim f_n dℙ = lim ∫ f_n dℙ
- **Essential for option pricing**: We often need to interchange limits and expectations
- **Prevents "blow-up"**: The dominating function g prevents the integral from becoming infinite

**Fatou's Lemma**: For measurable fₙ ≥ 0:
∫ lim inf fₙ dℙ ≤ lim inf ∫ fₙ dℙ

**Why this matters**:
- **Lower bound**: Gives a lower bound for the integral of the limit
- **Essential for martingales**: Used in martingale convergence theorems
- **Prevents "loss of mass"**: Ensures we don't lose probability mass in the limit

#### Expectation as Lebesgue Integral

For a random variable X, we define:
𝔼[X] = ∫ X dℙ

**Properties**:
- **Linearity**: 𝔼[aX + bY] = a𝔼[X] + b𝔼[Y]
- **Monotonicity**: If X ≤ Y, then 𝔼[X] ≤ 𝔼[Y]
- **Fatou's lemma**: 𝔼[lim inf X_n] ≤ lim inf 𝔼[X_n]
- **Jensen's inequality**: If f is convex, then f(𝔼[X]) ≤ 𝔼[f(X)]

**Why this is the right definition**:
- **Handles all measurable functions**: Not just continuous ones
- **Preserves all essential properties**: Linearity, monotonicity, etc.
- **Works with limits**: Essential for stochastic processes

#### Why This Matters for Finance

**Handles discontinuous payoffs**: Digital options, barrier options
**Computes expectations**: Essential for option pricing
**Enables change of measure**: Foundation for risk-neutral pricing
**Works with stochastic processes**: Brownian motion, jump processes

**Financial applications**:
- **Option pricing**: 𝔼[max(S_T - K, 0)] for call options
- **Risk measures**: VaR, Expected Shortfall
- **Portfolio optimization**: Expected utility maximization
- **Insurance**: Actuarial calculations

#### Example: Computing 𝔼[max(S - K, 0)]

Let's work through a complete example to see Lebesgue integration in action.

**Call Option Pricing - The Fundamental Problem**:

For a European call option with strike K on a stock with price S, the payoff at maturity is:
Payoff = max(S - K, 0)

To price this option, we need to compute:
𝔼[max(S - K, 0)] = ∫ max(S(ω) - K, 0) dℙ(ω)

**Why this integral makes sense (and why we need Lebesgue)**:

1. **max(S - K, 0) is measurable**: It's a continuous function of S
   - Even if S had discontinuities (jumps), max(S - K, 0) would still be measurable!
   - This is where Lebesgue beats Riemann: it handles discontinuous payoffs

2. **Integral exists**: Because max(S - K, 0) ≥ 0
   - Non-negative functions always have well-defined Lebesgue integrals (possibly infinite)

3. **Can be computed**: Using the distribution of S
   - We partition the range of payoffs, not the domain
   - This makes the calculation cleaner

**Concrete Example with Numbers**:

Suppose AAPL currently trades at $S_0 = 180$ (USD), and we want to price a 3-month call option with strike $K = 185$ (USD).

Assumptions:
- Risk-free rate: r = 5% per year
- Volatility: σ = 30% per year
- Time to maturity: T = 0.25 years (3 months)

Under the risk-neutral measure ℚ (GBM model), $S_T$ has a log-normal distribution and we can compute:

$$
\mathbb{E}^{\mathbb{Q}}[(S_T - 185)^{+}] = S_0 e^{rT} \Phi(d_1) - 185 \Phi(d_2)
$$

where (with $S_0 = 180$, $K = 185$, $r = 0.05$, $\sigma = 0.30$, $T = 0.25$):

- $d_1 = \dfrac{\ln(180/185) + (r + \tfrac{1}{2}\sigma^2) T}{\sigma \sqrt{T}} = \dfrac{-0.02740 + 0.02375}{0.15} \approx -0.0243$
- $d_2 = d_1 - \sigma \sqrt{T} \approx -0.1743$

Therefore:

- $\Phi(d_1) \approx 0.4903$
- $\Phi(d_2) \approx 0.4308$
- $\mathbb{E}^{\mathbb{Q}}[(S_T - 185)^{+}] \approx 9.66$ (USD)

The Black-Scholes price is:

$$
C_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[(S_T - 185)^{+}] = e^{-0.0125} \times 9.66 \approx 9.54 \quad (\text{USD})
$$

**Why Lebesgue integration is essential**:
- Works even when S has jumps or discontinuities (Merton model, Lévy processes)
- Handles digital options with discontinuous payoffs: 𝟙_{S_T > K}
- Enables measure changes via Radon-Nikodym derivatives
- Foundation for all modern option pricing theory

#### Building towards Change of Measure

**Why integration theory is essential**:
- **Change of measure requires integration**: dℚ/dℙ is defined via integration
- **Risk-neutral pricing requires integration**: Price = 𝔼^ℚ[Payoff]
- **Martingale theory requires integration**: Conditional expectations are integrals

**Next step**: Radon-Nikodym theorem and change of measure

<a id="section-3-5-radon-nikodym-theorem-and-change-of-measure-8-pages"></a>
### Section 3.5: Radon-Nikodym Theorem and Change of Measure (8 pages)
**Focus**: Fundamental theorem for changing probability measures

#### Motivation: Why Change Measures?

**The big picture**: Imagine you have two different "ways of measuring probability" for the same random outcomes - like two people betting on the same coin flip but with different beliefs about whether it's fair. The Radon-Nikodym derivative is the mathematical tool that relates these two perspectives.

**In finance**, we constantly need to change from the "real-world" probability measure ℙ to a "risk-neutral" measure ℚ:
- **Option pricing**: Risk-neutral pricing eliminates risk preferences
- **Risk-neutral valuation**: Makes pricing objective and consistent
- **Arbitrage-free pricing**: Ensures no arbitrage opportunities
- **Hedging and replication**: Simplifies hedging strategies

**Why we need this - the fundamental insight**:
- **Real-world measure ℙ**: What actually happens. Stocks have high expected returns (μ > r) because investors demand compensation for risk.
- **Risk-neutral measure ℚ**: A "fictional" measure where investors act as if they don't care about risk. Stocks have expected return equal to the risk-free rate (r).
- **The Radon-Nikodym derivative dℚ/dℙ**: The "conversion factor" between these two worlds. It tells us how to reweight outcomes to transform ℙ-probabilities into ℚ-probabilities.

**Financial intuition - Why this is brilliant**:
- Under ℙ: Computing option prices requires knowing risk preferences, utility functions, etc. (very hard!)
- Under ℚ: Option prices are just discounted expected payoffs: C = e^{-rT} 𝔼^ℚ[Payoff] (much simpler!)
- The Radon-Nikodym derivative lets us: (1) switch to ℚ for easy pricing, (2) relate ℚ-prices back to ℙ-reality

**Concrete transformation**:
- **Real-world**: Stock has drift μ (expected return, say 12%)
- **Risk-neutral**: Stock has drift r (risk-free rate, say 5%)
- **Change of measure**: The Radon-Nikodym derivative transforms the drift from μ to r by reweighting sample paths

#### Absolutely Continuous Measures

**Definition**: ℚ is **absolutely continuous** with respect to ℙ (written ℚ ≪ ℙ) if:
ℙ(A) = 0 ⟹ ℚ(A) = 0 for all A ∈ ℱ

**Intuition**: ℚ can't assign positive probability to events that ℙ considers impossible.

**Why this matters**:
- **Keeps null sets null**: ℙ-impossible events remain impossible under ℚ
- **Ensures consistency**: Both measures agree on what's impossible
- **Enables change of measure**: Radon-Nikodym theorem requires this condition

**Example**: 
- **ℙ**: Real-world measure (stock has drift μ)
- **ℚ**: Risk-neutral measure (stock has drift r)
- **Condition**: ℚ ≪ ℙ (both agree on impossible events)

#### Radon-Nikodym Theorem

**Theorem**: Let ℙ and ℚ be probability measures on (Ω, ℱ). If ℚ ≪ ℙ, then there exists a random variable Z ≥ 0 such that:
ℚ(A) = ∫_A Z dℙ for all A ∈ ℱ

The random variable Z is called the **Radon-Nikodym derivative** and denoted dℚ/dℙ.

**Intuition - What is Z really?**

Think of Z as a "conversion factor" or "exchange rate" between two probability measures. Just as an exchange rate tells you how many euros you get per dollar, Z tells you how much ℚ-probability you get per unit of ℙ-probability.

- **Where Z is large** (Z(ω) ≫ 1): ℚ assigns much more probability to those outcomes than ℙ does. These are "ℚ-favored" scenarios.
- **Where Z is small** (Z(ω) ≪ 1): ℚ assigns much less probability to those outcomes than ℙ does. These are "ℙ-favored" scenarios.
- **Where Z = 1**: Both measures agree equally on those outcomes.

**Financial interpretation**: If ℙ is the real-world measure (what actually happens) and ℚ is the risk-neutral measure (for pricing), then Z adjusts for risk preferences:
- High Z values correspond to "bad" states (market crashes) where risk-averse investors demand higher compensation
- Low Z values correspond to "good" states (market booms) that investors are willing to pay premium for
- The normalization 𝔼^ℙ[Z] = 1 ensures that ℚ is a valid probability measure

**Key properties of Z**:
- **Z ≥ 0**: Non-negative (probabilities are non-negative)
- **𝔼^ℙ[Z] = 1**: Z has expectation 1 under ℙ (ensures ℚ is a probability measure: ℚ(Ω) = 𝔼^ℙ[Z] = 1)
- **Uniqueness**: Z is unique up to ℙ-null sets (can only differ on sets ℙ considers impossible)

**Why this works**:
- **Z acts as a "density"**: Transforms ℙ-probabilities to ℚ-probabilities by re-weighting outcomes
- **Preserves structure**: Maintains the σ-algebra structure (measurable sets stay measurable)
- **Enables computation**: We can compute ℚ-expectations using ℙ (avoiding the need to simulate under ℚ directly)

#### Properties of Radon-Nikodym Derivatives

1. **Z ≥ 0** and 𝔼^ℙ[Z] = 1
2. **Change of measure formula**: For any random variable X:
   𝔼^ℚ[X] = 𝔼^ℙ[XZ]
3. **Chain rule**: If $\mathbb{Q} \ll \mathbb{P} \ll \lambda$ (with $\lambda$ a third reference measure), then $\frac{d\mathbb{Q}}{d\lambda} = \frac{d\mathbb{Q}}{d\mathbb{P}} \cdot \frac{d\mathbb{P}}{d\lambda}$ ($\lambda$-a.s.)
4. **Inverse rule**: If ℚ ≪ ℙ and ℙ ≪ ℚ, then dℙ/dℚ = 1/(dℚ/dℙ)

**Why these properties matter** (with intuition):

- **Non-negativity**: Ensures probabilities remain non-negative. You can't have "negative probability" under ℚ just because ℙ assigns probability differently.

- **Normalization**: Ensures total probability is 1. The average "conversion factor" across all outcomes must be exactly 1, so ℚ and ℙ both sum to 1.

- **Change of measure formula**: This is the *key computational tool*. Instead of computing expectations under the new measure ℚ directly (which might be hard), we compute under the original measure ℙ but reweight each outcome by Z. Think of it as: "To get ℚ-expectations, take ℙ-expectations but give more weight to ℚ-favored outcomes."

- **Chain rule**: Like composition of functions, changing measures in steps ($\lambda \to \mathbb{P} \to \mathbb{Q}$) is the same as changing directly ($\lambda \to \mathbb{Q}$). The conversion factors multiply: if $\mathbb{P}$ gives $2\times$ the $\lambda$-probability and $\mathbb{Q}$ gives $3\times$ the $\mathbb{P}$-probability, then $\mathbb{Q}$ gives $6\times$ the $\lambda$-probability.

- **Inverse rule**: If both ℚ ≪ ℙ and ℙ ≪ ℚ (equivalent measures), then Z and its reciprocal 1/Z are both well-defined. Converting from ℙ to ℚ and back cancels out, like multiplying by an exchange rate and its reciprocal.

#### Discrete and Continuous Cases (How to compute Z)

**Understanding through examples**: The Radon-Nikodym derivative looks different depending on whether we're in a discrete or continuous setting, but the intuition is the same: it's a ratio telling us "how much more/less probability ℚ assigns compared to ℙ."

**Discrete case (finite/countable Ω)** - The simplest case:
- Suppose Ω = {ω_i} and ℙ(ω_i) = p_i, ℚ(ω_i) = q_i with p_i > 0 whenever q_i > 0 (ℚ ≪ ℙ).
- Then the Radon–Nikodym derivative is simply the likelihood ratio: **Z(ω_i) = q_i / p_i**.
- **Intuition**: If outcome ω_3 has ℙ(ω_3) = 0.2 and ℚ(ω_3) = 0.5, then Z(ω_3) = 0.5/0.2 = 2.5. This means ℚ assigns 2.5 times as much probability to this outcome as ℙ does.
- For any integrable X: 𝔼^ℚ[X] = ∑ X(ω_i) q_i = ∑ X(ω_i) (q_i/p_i) p_i = 𝔼^ℙ[X Z].

**Example - Coin with bias change**:
- Under ℙ: fair coin with ℙ(H) = 0.5, ℙ(T) = 0.5
- Under ℚ: biased coin with ℚ(H) = 0.7, ℚ(T) = 0.3
- Radon-Nikodym derivative: Z(H) = 0.7/0.5 = 1.4, Z(T) = 0.3/0.5 = 0.6
- Check: 𝔼^ℙ[Z] = 1.4 × 0.5 + 0.6 × 0.5 = 1 ✓

**Continuous case (densities)** - Same idea, but with functions:
- If ℙ and ℚ admit densities p(x) and q(x) with respect to a common dominating measure λ (e.g., Lebesgue), i.e., dℙ = p dλ and dℚ = q dλ, then
  **Z(x) = dℚ/dℙ(x) = q(x)/p(x)** on {p > 0} and 0 on {p = 0}.
- **Intuition**: At each point x, Z(x) tells us the ratio of probability densities. If q(x) = 2p(x), then ℚ assigns twice as much "local probability mass" to neighborhoods of x.
- Computation reduces to a pointwise ratio of densities, ensuring Z ≥ 0 and ∫ Z(x) p(x) dx = ∫ q(x) dx = 1.

#### Density Process and Bayes Formula (conditional expectations)

**The challenge**: We know how to change measures for full expectations (𝔼^ℚ[X] = 𝔼^ℙ[XZ]), but what about conditional expectations 𝔼^ℚ[X | 𝒢] when we only have partial information 𝒢?

**Bayes formula - the conditional change of measure**:
- Given ℚ ≪ ℙ with Z = dℚ/dℙ, define the **density process** with respect to a sub-σ-algebra 𝒢 ⊆ ℱ as Z_𝒢 = 𝔼^ℙ[Z | 𝒢].
- For any integrable X, the conditional version of the change-of-measure formula is:
  **𝔼^ℚ[X | 𝒢] = 𝔼^ℙ[X Z | 𝒢] / Z_𝒢**, on {Z_𝒢 > 0}.

**Intuition**: To compute ℚ-conditional expectations, we take ℙ-conditional expectations with Z weights, then "normalize" by dividing by the expected Z weight given the information 𝒢. This ensures the result is a valid conditional expectation under ℚ.

**Why Z_𝒢 = 𝔼^ℙ[Z | 𝒢]?** Think of Z_𝒢 as "the best estimate of the conversion factor Z given only the information in 𝒢." It adjusts Z to account for partial information.

**In continuous time** (stochastic processes):
- {Z_t} defined by Z_t = 𝔼^ℙ[Z_T | ℱ_t] is the **density process** or **likelihood ratio process**.
- **Key properties**: Z_t is a nonnegative ℙ-martingale with 𝔼^ℙ[Z_t] = 1 and Z_0 = 1, Z_T = dℚ/dℙ.
- **Intuition**: As time evolves and we get more information (ℱ_t grows), our estimate of the final conversion factor Z_T gets refined. The martingale property means Z_t is a "fair game" under ℙ - on average, today's estimate equals tomorrow's estimate.

#### Lebesgue Decomposition and Existence

**When does the Radon-Nikodym derivative exist?**

Not all pairs of measures have a Radon-Nikodym derivative! The key requirement is **absolute continuity** ℚ ≪ ℙ.

**Lebesgue decomposition theorem**:
- For σ-finite measures ν and μ, there is a unique decomposition ν = ν_ac + ν_s where:
  - ν_ac ≪ μ (absolutely continuous part)
  - ν_s ⟂ μ (singular part - lives on a set where μ assigns zero measure)
- The Radon–Nikodym derivative dν_ac/dμ exists and is the unique (μ-a.s.) function Z ≥ 0 satisfying ν_ac(A) = ∫_A Z dμ.
- For probability measures ℚ and ℙ, the existence of dℚ/dℙ requires ℚ ≪ ℙ (i.e., no singular part: ℚ_s = 0).

**Intuition - Why absolute continuity matters**:
- If ℚ assigns positive probability to some event A that ℙ considers impossible (ℙ(A) = 0), then there's no "conversion factor" that can transform ℙ(A) = 0 into ℚ(A) > 0.
- Think of it this way: if ℙ says "this outcome never happens," no amount of reweighting can make ℚ say "this outcome does happen."
- Absolute continuity ℚ ≪ ℙ means: "ℚ and ℙ agree on what's impossible" - ℚ can only assign positive probability where ℙ already does.

**Example of failure**: 
- ℙ: point mass at x = 0 (ℙ({0}) = 1)
- ℚ: point mass at x = 1 (ℚ({1}) = 1)
- These measures are mutually singular (ℚ ⟂ ℙ), and dℚ/dℙ does not exist. No conversion factor can transform "always 0" into "always 1."

#### Integrability and L^p relationships under change of measure

**Question**: If X is integrable under ℙ, is it integrable under ℚ?

**Answer**: Not always! It depends on how "heavy-tailed" Z is.

**Formal result**:
- If Z = dℚ/dℙ ∈ L^q(ℙ) and X ∈ L^p(ℙ) with 1/p + 1/q = 1 (conjugate exponents), then by Hölder's inequality:
  𝔼^ℚ[|X|] = 𝔼^ℙ[|X| Z] ≤ ||X||_{L^p(ℙ)} ||Z||_{L^q(ℙ)}.
- In particular, if Z ∈ L^∞(ℙ) (bounded likelihood ratio), then L^p(ℙ) ⊆ L^1(ℚ) for all p ≥ 1 with control of norms.

**Intuition**:
- If Z is bounded (say Z ≤ M for some constant M), then ℚ never "overweights" outcomes by more than a factor of M. In this case, anything integrable under ℙ remains integrable under ℚ.
- If Z is unbounded (Z can be arbitrarily large on some outcomes), then ℚ might assign huge weight to outcomes where X is also large, potentially making 𝔼^ℚ[|X|] = ∞ even though 𝔼^ℙ[|X|] < ∞.
- **Financial interpretation**: If the state price density Z has "fat tails" (can be very large), payoffs that are reasonable under the real-world measure might be extremely expensive to hedge under the risk-neutral measure.

#### Common conditions and pitfalls

**1. Absolute continuity is necessary** (ℚ ≪ ℙ):
- **Pitfall**: Trying to compute dℚ/dℙ when ℚ assigns positive probability to an event that has ℙ-probability 0.
- **What goes wrong**: No conversion factor can turn ℙ(A) = 0 into ℚ(A) > 0.
- **Check before computing**: Verify that every event with ℚ(A) > 0 also has ℙ(A) > 0.

**2. Nonnegativity and normalization** (Z ≥ 0 and 𝔼^ℙ[Z] = 1):
- **Pitfall**: Using a "likelihood ratio" that is negative or doesn't integrate to 1.
- **What goes wrong**: You don't get a valid probability measure. Negative Z would give negative probabilities; 𝔼^ℙ[Z] ≠ 1 means ℚ(Ω) ≠ 1.
- **Always verify**: Check Z ≥ 0 everywhere and ∫ Z dℙ = 1.

**3. Uniform integrability in continuous time**:
- **Pitfall**: In stochastic processes, defining Z_T = exp(−∫ θ_t dW_t − ½ ∫ θ_t^2 dt) doesn't automatically give a true martingale.
- **What goes wrong**: {Z_t} might be only a local martingale, not a true martingale. Then 𝔼^ℙ[Z_T] < 1, and ℚ defined via Z_T is a "defective" measure (total mass < 1).
- **Solution**: Verify Novikov's condition: 𝔼^ℙ[exp(½ ∫_0^T θ_t^2 dt)] < ∞. This ensures {Z_t} is a true martingale with 𝔼^ℙ[Z_T] = 1.
- **Intuition**: Novikov says "the drift change θ_t can't be too wild." If θ_t grows too fast, the exponential martingale "leaks mass" and 𝔼^ℙ[Z_T] < 1.

**4. Support mismatch in continuous models**:
- **Pitfall**: Computing Z(x) = q(x)/p(x) where p(x) = 0 but q(x) > 0.
- **What goes wrong**: Division by zero!
- **Solution**: If p(x) = 0 and q(x) > 0, then ℚ ≪ ℙ fails - don't compute Z. If p(x) = 0 and q(x) = 0, define Z(x) = 0 by convention (doesn't matter since p(x) = 0).

#### Example 1: Normal shift (likelihood ratio)

**Setup**: Let X ∼ N(0,1) under ℙ and X ∼ N(m,1) under ℚ (same variance, different mean).

**Computation**:
- Densities: p(x) = (1/√(2π)) exp(−x²/2), q(x) = (1/√(2π)) exp(−(x−m)²/2)
- Radon-Nikodym derivative: Z(x) = q(x)/p(x) = exp(mx − m²/2)

**Verification**:
- Z(x) ≥ 0 for all x ✓
- 𝔼^ℙ[Z] = ∫ exp(mx − m²/2) · (1/√(2π)) exp(−x²/2) dx = exp(−m²/2) · exp(m²/2) = 1 ✓
- Change of measure: 𝔼^ℚ[f(X)] = 𝔼^ℙ[f(X) Z(X)]

**Intuition**: Z(x) = exp(mx − m²/2) is large when mx is large, which happens when:
- m > 0 and x > 0 (both positive): ℚ favors positive values more than ℙ
- m < 0 and x < 0 (both negative): ℚ favors negative values more than ℙ
The term −m²/2 normalizes to ensure 𝔼^ℙ[Z] = 1.

#### Example 2: Girsanov for GBM (drift change in finance)

**Setup - The fundamental problem in quantitative finance**:
- Real-world: dS_t = μ S_t dt + σ S_t dW_t (under ℙ), where μ is the actual expected return
- Need: Risk-neutral dynamics dS_t = r S_t dt + σ S_t dW̃_t (under ℚ), where r is the risk-free rate

**How Girsanov's theorem solves this**:
- Define market price of risk: θ = (μ − r)/σ
- Define the density process: Z_t = exp(−θ W_t − ½ θ² t) for constant θ
- More generally: Z_t = ℰ(−∫_0^t θ_s dW_s), the stochastic exponential

**Key properties**:
- Z_0 = 1 (start with no bias)
- {Z_t} is a nonnegative ℙ-local martingale
- Under Novikov's condition 𝔼^ℙ[exp(½ ∫_0^T θ_s^2 ds)] < ∞, {Z_t} is a true martingale with 𝔼^ℙ[Z_t] = 1
- Define ℚ on ℱ_T by dℚ/dℙ|_{ℱ_T} = Z_T

**The magic of Girsanov**: Under ℚ, define W̃_t = W_t + ∫_0^t θ_s ds. Then:
- W̃_t is a ℚ-Brownian motion (was not Brownian under ℙ!)
- dS_t = r S_t dt + σ S_t dW̃_t (risk-neutral dynamics)

**Intuition - Why this works**:
- Under ℙ, the stock has drift μ (investors expect return μ)
- Under ℚ, the stock has drift r (for pricing, pretend investors are risk-neutral)
- Z compensates for the risk premium: it assigns higher probability to "bad" outcomes (where S_t is low) to account for risk aversion
- The market price of risk θ = (μ−r)/σ measures how much compensation investors demand per unit of risk σ

**Concrete example**: If μ = 0.12, r = 0.05, σ = 0.25:
- θ = (0.12 − 0.05)/0.25 = 0.28
- Z_T = exp(−0.28 W_T − ½(0.28)² T) = exp(−0.28 W_T − 0.0392 T)
- At time T = 1: if W_T = 1 (market went up), then Z_T = exp(−0.28 − 0.0392) ≈ 0.73 < 1 (downweight good outcomes)
- If W_T = −1 (market went down), then Z_T = exp(0.28 − 0.0392) ≈ 1.28 > 1 (upweight bad outcomes)

#### Financial Application: Risk-Neutral Pricing

In risk-neutral pricing:
- **ℙ = real-world measure**: Reflects actual probabilities and risk preferences
- **ℚ = risk-neutral measure**: Eliminates risk preferences, uses risk-free rate
- **Z = state price density**: Transforms real-world probabilities to risk-neutral probabilities

**The option price becomes**:

$$
\text{Price} = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\text{Payoff}] = \mathbb{E}^{\mathbb{P}}\left[e^{-rT} \text{Payoff} \cdot Z\right]
$$

**Why this works**:
- **Eliminates risk preferences**: Z adjusts for risk aversion
- **Uses risk-free rate**: Risk-neutral measure uses r instead of μ
- **Ensures consistency**: All assets priced consistently

**Example**: Call option pricing
- **Real-world**: 𝔼^ℙ[max(S_T - K, 0)] (uses drift μ)
- **Risk-neutral**: 𝔼^ℚ[max(S_T - K, 0)] (uses drift r)
- **Connection**: 𝔼^ℚ[max(S_T - K, 0)] = 𝔼^ℙ[max(S_T - K, 0) × Z]

#### Computing Radon-Nikodym Derivatives

**For geometric Brownian motion**:
- **Real-world**: dS_t = μS_t dt + σS_t dW_t
- **Risk-neutral**: dS_t = rS_t dt + σS_t dW̃_t
- **Radon-Nikodym derivative**: Z_T = exp(-θ W_T - ½ θ² T), where θ = (μ - r)/σ

**Why this formula**:
- **Girsanov theorem**: Provides the exact form of Z
- **Exponential form**: Ensures Z > 0
- **Martingale property**: Z_t is a ℙ-martingale

**Verification**:
- **Z ≥ 0**: Exponential is always positive
- **𝔼^ℙ[Z_T] = 1**: Can be verified using Itô's lemma
- **Change of measure**: 𝔼^ℚ[X] = 𝔼^ℙ[XZ_T]

#### Building towards L² Spaces

**Why Radon-Nikodym is essential**:
- **Change of measure requires integration**: Z is defined via integration
- **Risk-neutral pricing requires integration**: Price = 𝔼^ℙ[Payoff × Z]
- **Martingale theory requires integration**: Conditional expectations are integrals

**Next step**: L² spaces and conditional expectation theory

<a id="section-3-6-l2-spaces-and-conditional-expectation"></a>
### Section 3.6: L² Spaces and Conditional Expectation
**Focus**: Hilbert space structure for conditional expectation theory

#### L² Space Definition

The **L² space** consists of all random variables X with:
𝔼[X²] = ∫ X² dℙ < ∞

**Inner product**: ⟨X, Y⟩ = 𝔼[XY]
**Norm**: ||X||₂ = √𝔼[X²]

**Why L² spaces matter**:
- **Square integrability**: Ensures a finite second moment; in particular 𝔼[|X|] < ∞ by Cauchy-Schwarz
- **Hilbert space structure**: Enables geometric intuition
- **Orthogonal projections**: Essential for conditional expectation
- **Completeness**: All Cauchy sequences converge

**Financial interpretation**:
- **Portfolio values**: Often modeled with finite variance (L²), but not required
- **Option payoffs**: L¹ suffices for pricing; L² convenient for projections/Itô
- **Risk measures**: VaR/ES need integrability; ES needs finite tail expectation

#### Hilbert Space Properties

L² is a **Hilbert space**:
- **Complete**: All Cauchy sequences converge
- **Inner product**: ⟨X, Y⟩ = 𝔼[XY]
- **Orthogonal projections**: Essential for conditional expectation
- **Pythagorean theorem**: ||X + Y||² = ||X||² + ||Y||² if X ⟂ Y

**Why this matters**:
- **Geometric intuition**: Random variables as vectors
- **Orthogonal projections**: Best approximation in subspace
- **Conditional expectation**: Projection onto information subspace

**Key properties**:
- **Cauchy-Schwarz inequality**: |⟨X, Y⟩| ≤ ||X|| ||Y||
- **Triangle inequality**: ||X + Y|| ≤ ||X|| + ||Y||
- **Parallelogram law**: ||X + Y||² + ||X - Y||² = 2(||X||² + ||Y||²)

#### Conditional Expectation as Projection

For X ∈ L²(Ω, ℱ, ℙ) and a sub-σ-algebra 𝒢 ⊆ ℱ, the **conditional expectation** 𝔼[X|𝒢] is the orthogonal projection of X onto the subspace of 𝒢-measurable random variables.

**Why this works**:
- **L²(Ω, 𝒢, ℙ)**: Subspace of 𝒢-measurable random variables
- **Orthogonal projection**: Minimizes ||X - Y|| over Y ∈ L²(Ω, 𝒢, ℙ)
- **Best predictor**: 𝔼[X|𝒢] is the best L² approximation of X using 𝒢

**Key properties**:
- **Tower property**: If 𝒢 ⊆ 𝒣 ⊆ ℱ, then 𝔼[𝔼[X|𝒣]|𝒢] = 𝔼[X|𝒢]
- **Linearity**: 𝔼[aX + bY|𝒢] = a𝔼[X|𝒢] + b𝔼[Y|𝒢]
- **Monotonicity**: If X ≤ Y, then 𝔼[X|𝒢] ≤ 𝔼[Y|𝒢]
- **Taking out what's known**: If Y is 𝒢-measurable, then 𝔼[XY|𝒢] = Y𝔼[X|𝒢]

**Why conditional expectation is the "best predictor"**:
- **Minimization property**: 𝔼[(X - 𝔼[X|𝒢])²] ≤ 𝔼[(X - Y)²] for all 𝒢-measurable Y
- **Orthogonality**: X - 𝔼[X|𝒢] is orthogonal to L²(Ω, 𝒢, ℙ)
- **Geometric interpretation**: 𝔼[X|𝒢] is the closest point to X in the subspace

#### Financial Interpretation

**Information sets**: 𝒢 represents information available at time t
**Conditional expectation**: Best prediction of X given available information
**Martingale property**: 𝔼[X_{t+1}|ℱ_t] = X_t (fair game condition)

**Why this matters for finance**:
- **Option pricing**: Price = 𝔼[Payoff|Current information]
- **Risk management**: VaR = quantile of conditional distribution
- **Portfolio optimization**: Best strategy given current information
- **Martingale pricing**: Discounted prices are martingales under ℚ

**Concrete Example: Predicting Tomorrow's Stock Price**

Suppose AAPL currently trades at USD 180. What should we expect the price to be tomorrow?

- **X = S_{tomorrow}**: Tomorrow's stock price (unknown today)
- **𝒢 = ℱ_{today}**: All information available today (past prices, news, order book, etc.)
- **𝔼[S_{tomorrow}|ℱ_{today}]**: Our best L² prediction of tomorrow's price

**Key insight**: $\mathbb{E}[S_{\text{tomorrow}} \mid \mathcal{F}_{\text{today}}]$ is the "best" prediction in the sense that it minimizes the mean squared error:

$\|S_{\text{tomorrow}} - \text{Prediction}\|^2$ is minimized when $\text{Prediction} = \mathbb{E}[S_{\text{tomorrow}} \mid \mathcal{F}_{\text{today}}]$.

**In practice**:
- If we believe the stock follows GBM with drift $\mu$: $\mathbb{E}[S_{\text{tomorrow}} \mid \mathcal{F}_{\text{today}}] \approx 180 \cdot e^{\mu/252}$ (USD).
- If we believe the market is efficient (martingale under $\mathbb{Q}$): $\mathbb{E}^{\mathbb{Q}}[S_{\text{tomorrow}} \mid \mathcal{F}_{\text{today}}] = 180 \cdot e^{r/252}$ (USD).
- Any other prediction would have higher expected squared error!

**Example - Option Pricing**:

For a call option expiring in $T$ days with strike $K = 185$ (USD):

$$
C_{\text{today}} = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[\max(S_T - 185, 0) \mid \mathcal{F}_{\text{today}}\right]
$$

This conditional expectation:
- Uses all available information today ($\mathcal{F}_{\text{today}}$)
- Projects the payoff at maturity ($S_T$)
- Discounts at the risk-free rate
- Is the fair price under no-arbitrage

#### Building towards Martingales

**Why L² spaces are essential**:
- **Many martingale results assume L²**: 𝔼[X_t²] < ∞ for all t
- **Conditional expectation**: Exists in L¹; L² gives the projection view
- **Stochastic integration**: Itô integral is first defined for L² integrands

**Next step**: Martingale theory and stochastic processes

## Cross-References

### References to Other Chapters
- **Chapter 4**: Random Variables & Conditional Expectation - Builds on L² space structure
- **Chapter 5**: Filtrations & Information - Uses σ-algebra theory extensively
- **Chapter 6**: Martingales & Fair Games - Applies conditional expectation theory

### Concepts Used in Other Chapters
- **σ-algebra** → **Chapter 5**: Foundation for filtration theory
- **Measurable functions** → **Chapter 4**: Random variables as measurable functions
- **Lebesgue integration** → **Chapter 4**: Computing expectations and variances
- **Radon-Nikodym theorem** → **Chapter 14**: Change of measure for risk-neutral pricing
- **L² space** → **Chapter 4**: Conditional expectation as L² projection

<a id="sources"></a>
## References

- Billingsley, P. (1995). *Probability and Measure*, Chapter 2, Sections 1–4.
- Durrett, R. (2019). *Probability: Theory and Examples*, Chapter 1, Sections 1–3.
- Shreve, S. (2004). *Stochastic Calculus for Finance I*, Chapter 1, Sections 1.1–1.3.
- Rudin, W. (1987). *Real and Complex Analysis*, Chapter 1, Sections 1–3.

## Examples and Applications

### Mathematical Examples

**Example 1: Constructing a σ-algebra**
Let Ω = {1, 2, 3, 4}. Find the σ-algebra generated by {{1, 2}, {2, 3}}.

**Solution**:
Start with 𝒜 = {{1, 2}, {2, 3}}.
- Must include ∅ and Ω
- Must include complements: {3, 4}, {1, 4}
- Must include unions: {1, 2, 3}
- Must include intersections: {2}

The generated σ-algebra is:
σ(𝒜) = {∅, {1}, {2}, {3}, {4}, {1, 2}, {1, 3}, {1, 4}, {2, 3}, {2, 4}, {3, 4}, {1, 2, 3}, {1, 2, 4}, {1, 3, 4}, {2, 3, 4}, Ω}

**Example 2: Measurable function**
Let Ω = [0, 1] with Borel σ-algebra, and define f(x) = x². Show f is measurable.

**Solution**:
For any Borel set B ⊆ ℝ, we need f⁻¹(B) ∈ ℬ([0, 1]).
Since f(x) = x² is continuous, f⁻¹(B) is Borel for any Borel set B.
Therefore, f is measurable.

### Financial Applications

**Example 3: Stock price as random variable**
Consider a stock price S₁ that can take values in [50, 200]. Construct the probability space.

**Solution**:
- **Ω = [50, 200]**: All possible stock prices
- **ℱ = ℬ([50, 200])**: Borel σ-algebra on [50, 200]
- **ℙ**: Log-normal distribution with parameters μ, σ

**Events we can measure**:
- {S₁ > 100}: Stock above USD 100
- {80 ≤ S₁ ≤ 120}: Stock between USD 80 and USD 120
- {S₁ = 100}: Stock exactly USD 100 (probability 0)

**Example 4: Option payoff as measurable function**
Consider a call option with strike K = 100. The payoff is max(S₁ - 100, 0).

**Solution**:
The payoff function f(S₁) = max(S₁ - 100, 0) is measurable because:
- It's continuous (hence Borel measurable)
- For any Borel set B, f⁻¹(B) is Borel
- The expectation 𝔼[f(S₁)] can be computed using Lebesgue integration

### Computational Examples

**Example 5: Computing expectation via Lebesgue integration**
For a log-normal stock price S₁ ~ LN(μ, σ²), compute 𝔼[max(S₁ - K, 0)].

**Solution**:
Using the log-normal density:
𝔼[max(S₁ - K, 0)] = ∫_K^∞ (s - K) f_{LN}(s) ds

where f_{LN}(s) is the log-normal density function.

This integral can be computed analytically, giving the Black-Scholes formula!

---

## 📋 Quick Reference Card — Chapter 3: Measure Theory & Probability Spaces

### 🎯 Five Must-Knows

1. **σ-Algebra**: A collection $\mathcal{F}$ of subsets closed under complements and countable unions  
   Defines "measurable events"; foundation for defining probabilities and expectations → See [§3.1](#section-3-1-sets-sigma-algebras-and-measurability-10-pages)

2. **Probability Space**: Triple $(\Omega, \mathcal{F}, \mathbb{P})$ where $\Omega$ = sample space, $\mathcal{F}$ = σ-algebra, $\mathbb{P}$ = probability measure  
   Axiomatic foundation for all probability theory; enables rigorous stochastic calculus → See [§3.2](#section-3-2-probability-spaces-8-pages)

3. **Lebesgue Integration**: $\int f \ d\mu = \lim_{n \to \infty} \sum_{i} a_i^{(n)} \mu\left(A_i^{(n)}\right)$, where the simple-function approximations $f_n = \sum_i a_i^{(n)} \mathbf{1}_{A_i^{(n)}}$ increase to $f$  
   Extends Riemann integration; handles discontinuous payoffs and conditional expectations → See [§3.4](#section-3-4-lebesgue-integration-6-pages)

4. **Radon-Nikodym Theorem**: If $\nu \ll \mu$ (absolutely continuous), then $\frac{d\nu}{d\mu}$ exists  
   Enables change of measure (Girsanov); foundation for risk-neutral pricing → See [§3.5](#section-3-5-radon-nikodym-theorem-and-change-of-measure-8-pages)

5. **$L^2$ Space**: Square-integrable functions $\\{f : \int f^2 \ d\mu \lt \infty\\}$ form a Hilbert space  
   Natural setting for conditional expectations and martingale theory → See [§3.6](#section-3-6-l2-spaces-and-conditional-expectation)

---

### ⚠️ Three Common Pitfalls

1. **Confusing sets vs σ-algebras**: A σ-algebra is a *collection* of sets, not a single set  
   → **Fix**: Think of $\mathcal{F}$ as the "information structure"—which events are observable

2. **Assuming all sets are measurable**: Not all subsets of $\mathbb{R}$ are Borel measurable  
   → **Fix**: Work with Borel σ-algebra $\mathcal{B}(\mathbb{R})$ generated by open intervals

3. **Ignoring absolute continuity**: Radon-Nikodym derivative only exists if $\nu \ll \mu$  
   → **Fix**: Check $\mu(A) = 0 \Rightarrow \nu(A) = 0$ before applying theorem

---

### 💡 Three Interview Questions

1. **What is a σ-algebra and why do we need it?**  
   **Answer**: A σ-algebra is a collection of subsets closed under complements and countable unions. It defines which events are "measurable" (can assign probabilities). Without it, we can't rigorously define expectations or conditional probabilities.

2. **Explain the Radon-Nikodym theorem in one sentence.**  
   **Answer**: If measure $\nu$ is absolutely continuous w.r.t. $\mu$ (i.e., $\nu \ll \mu$), then $\nu$ has a density $d\nu/d\mu$ such that $\nu(A) = \int_A (d\nu/d\mu) d\mu$.

3. **Why is Lebesgue integration better than Riemann for finance?**  
   **Answer**: Lebesgue handles discontinuous payoffs (e.g., digital options), allows interchange of limit and integral (dominated convergence), and enables conditional expectations—all essential for derivative pricing.

---

### ✓ Two Production Checks

1. **Measure Consistency**: When changing from $\mathbb{P}$ to $\mathbb{Q}$, verify $\mathbb{E}^{\mathbb{Q}}[\mathbf{1}_A] = \mathbb{Q}(A)$ for test events  
   Ensures Radon-Nikodym derivative is correctly normalized

2. **Integrability Check**: Before computing $\mathbb{E}[X]$, verify $\mathbb{E}[|X|] \lt \infty$  
   Non-integrable r.v.'s have undefined expectations; leads to pricing errors

---

### 🔗 Related Chapters

- [Ch 4: Random Variables & Conditional Expectation](ch04_random_variables_conditional_expectation.md) — Applies measure theory to define r.v.'s rigorously
- [Ch 14: Change of Measure (Girsanov)](ch14_change_of_measure_girsanov.md) — Uses Radon-Nikodym to switch probability measures
- [Ch 30: Stochastic Calculus Foundations](ch30_stochastic_calculus_probability_foundations_a.md) — Deep dive into measure-theoretic foundations

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## Exercises and Problems

### Warm-Up Exercises (Basic Understanding)

**WU.1** For Ω = {1, 2, 3}, list all elements of the power set P(Ω). Verify that P(Ω) is a σ-algebra.

**WU.2** Let Ω = {H, T} (one coin flip). How many σ-algebras can you construct on Ω? List them all.

**WU.3** For a continuous function f: ℝ → ℝ, explain why f is Borel measurable.

**WU.4** If X and Y are random variables with 𝔼[X] = 2, 𝔼[Y] = 3, compute 𝔼[2X + 3Y].

**WU.5** Let ℙ be uniform on [0, 1]. Compute ℙ([0.2, 0.7]) and ℙ({0.5}).

### Conceptual Questions (Understanding)

**C.1** **σ-algebra intuition**: Explain why σ-algebras represent "information" in financial markets. Give three concrete examples of how information changes over time in option pricing, using specific events like {S_t > K}.

**C.2** **Measurability**: Why must random variables be measurable? What happens if a random variable is not measurable with respect to the available information? Give a financial example where non-measurability would be problematic.

**C.3** **Change of measure**: Explain the financial interpretation of the Radon-Nikodym derivative dℚ/dℙ. Why is changing measures essential for option pricing? What would happen if we couldn't change measures?

**C.4** **L² spaces**: Why do we need L² spaces for conditional expectation? What happens if we try to define conditional expectation without L² structure? Give an example where lack of square integrability causes problems.

**C.5** **Probability spaces**: Explain why the triple (Ω, ℱ, ℙ) is the fundamental structure for probability theory. What happens if we remove any one component? Be specific about what breaks down.

**C.6** **Information growth**: In a three-period stock price model (S₀, S₁, S₂), explain how the filtration ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ represents information accumulation. What events are in ℱ₁ but not ℱ₀?

### Mathematical Problems (Core Skills)

**M.1** **σ-algebra construction**: Let Ω = {1, 2, 3, 4, 5, 6} and 𝒜 = {{1, 2}, {3, 4}, {5, 6}}. 
  (a) Find σ(𝒜) by listing all elements
  (b) Verify it satisfies all three σ-algebra axioms
  (c) How many elements does σ(𝒜) have?

**M.2** **Small σ-algebras**: For Ω = {a, b, c, d}, find the σ-algebra generated by the single set {a, b}.

**M.3** **Measurable functions**: Let f(x) = |x| on ℝ with Borel σ-algebra. 
  (a) Show f is measurable by verifying {f ≤ a} ∈ ℬ(ℝ) for all a ∈ ℝ
  (b) Compute f⁻¹([0, 1])
  (c) Compute f⁻¹({0})

**M.4** **Composition of measurable functions**: If f and g are Borel measurable, prove that f ∘ g is Borel measurable.

**M.5** **Lebesgue integration**: For the probability space ([0, 1], ℬ([0, 1]), Lebesgue measure):
  (a) Compute ∫₀¹ x² dx using the definition via simple functions
  (b) Verify your answer using Riemann integration
  (c) Compute ∫₀¹ x³ dx

**M.6** **Simple function approximation**: For f(x) = x² on [0, 1], construct a sequence of simple functions {f_n} such that f_n → f pointwise. 
  (a) Describe the general construction method for f_n
  (b) Show your construction explicitly for n = 2 (give the exact formula)
  (c) Verify that f₂(0.3) approximates f(0.3) = 0.09
  (d) Show that f_n(x) → x² as n → ∞ for all x ∈ [0,1]

**M.7** **Radon-Nikodym derivatives**: Let ℙ be uniform on [0,1] and ℚ have density 2x on [0,1]. 
  (a) Find dℚ/dℙ
  (b) Verify 𝔼^ℙ[dℚ/dℙ] = 1
  (c) For f(x) = x, compute 𝔼^ℚ[f] using both measures
  (d) Verify the change of measure formula

**M.8** **L² projections**: In L²([0,1], ℬ([0,1]), Lebesgue):
  (a) Find the projection of f(x) = x² onto the subspace of constant functions
  (b) Verify the orthogonality condition
  (c) Compute the L² error ||f - proj(f)||

**M.9** **σ-algebra properties**: Prove that if {A_n} is a sequence in a σ-algebra ℱ, then:
  (a) ∩_{n=1}^∞ A_n ∈ ℱ
  (b) lim sup A_n ∈ ℱ
  (c) lim inf A_n ∈ ℱ

**M.10** **Measurable function sums**: Show that if f and g are ℱ-measurable, then f + g is ℱ-measurable. (Hint: Use the fact that $\\{f + g \lt z\\} = \bigcup_{r\in\mathbb{Q}}(\\{f \lt r\\} \cap \\{g \lt z - r\\})$, which works because the rationals are dense; then deduce $\\{f + g \le z\\}$ is measurable from $\\{f + g \le z\\} = \bigcap_{n=1}^{\infty}\\{f + g \lt z + 1/n\\}$.)

**M.11** **Dominated Convergence**: Prove that if f_n → f pointwise and |f_n| ≤ g with ∫ g dℙ < ∞, then ∫ f_n dℙ → ∫ f dℙ. (State which theorem you're using)

**M.12** **Indicator functions**: For sets A, B ∈ ℱ, express 𝟙_{A∪B} and 𝟙_{A∩B} in terms of 𝟙_A and 𝟙_B. Verify your formulas using set theory.

### Financial Applications (Real-World Context)

**F.1** **Option pricing setup**: Consider Apple stock (AAPL) currently trading at USD 180.
  (a) Construct a probability space for the stock price over one month
  (b) Define the events A = "stock price above USD 190" and B = "stock price below USD 170"
  (c) What σ-algebra contains these events?
  (d) Express a call option payoff with strike USD 185 as a measurable function

**F.2** **Digital option payoff**: A digital option pays USD 100 if $S_T \gt 100$, and USD 0 otherwise.
  (a) Express this payoff as a simple function
  (b) Verify it is measurable
  (c) If S_T ~ LogNormal(4.5, 0.2²), compute the expected payoff under ℙ

**F.3** **Change of measure for GBM**: Consider a stock following the real-world dynamics:
dS_t = 0.12 S_t dt + 0.25 S_t dW_t under ℙ

where μ = 12% is the expected return and σ = 25% is the volatility. The risk-free rate is r = 5%.

  (a) Write the SDE under the risk-neutral measure ℚ
      - Hint: Under ℚ, the drift should be r, not μ
  (b) Compute the market price of risk θ = (μ - r)/σ
  (c) Derive the Radon-Nikodym derivative Z_T = dℚ/dℙ at time T
      - Hint: Use Girsanov's theorem with Z_T = exp(-θW_T - ½θ²T)
  (d) Verify 𝔼^ℙ[Z_T] = 1 using properties of exponential martingales
  (e) Explain financially why Z_T > 1 when W_T < 0 (market goes down)

**F.4** **Two-period model**: Stock prices are S₀ = USD 100, and at t=1, S₁ can be USD 110 or USD 90 with equal probability. At t=2, S₂ can go up or down by 10% from S₁.
  (a) Construct the probability space (Ω, ℱ, ℙ)
  (b) Define the filtration {ℱ₀, ℱ₁, ℱ₂}
  (c) Compute 𝔼[S₂|S₁]
  (d) Show that S₁ is ℱ₁-measurable but S₂ is not

**F.5** **Portfolio construction**: Consider a portfolio with:
  - Apple (AAPL): USD 10,000, σ = 0.30
  - Microsoft (MSFT): USD 15,000, σ = 0.28  
  - Google (GOOGL): USD 20,000, σ = 0.32
  (a) Construct the probability space (Ω, ℱ, ℙ) for daily returns
  (b) Express the portfolio value as a random variable
  (c) What σ-algebra makes the portfolio value measurable?

**F.6** **Risk measures with L²**: Consider a portfolio loss L ∈ L²(Ω, ℱ, ℙ) (positive means loss).
  (a) Explain why VaR₀.₉₅(L) := inf{ℓ : ℙ(L ≤ ℓ) ≥ 0.95} is well-defined
  (b) Define ES₀.₉₅(L) and explain when you can write ES₀.₉₅(L) = 𝔼[L | L ≥ VaR₀.₉₅(L)]
  (c) Why is the L² assumption stronger than needed, and what does it buy you anyway?

**F.7** **Martingale pricing**: Under risk-neutral measure ℚ, the discounted stock price e^{-rt}S_t is a martingale.
  (a) Show that the discounted call option price e^{-rt}C_t is also a ℚ-martingale
  (b) Use this to explain why C₀ = e^{-rT}𝔼^ℚ[max(S_T - K, 0)]
  (c) What role does the Radon-Nikodym derivative play?

**F.8** **Barrier option measurability**: A down-and-out call pays max(S_T - K, 0) if S_t > B for all t ∈ [0, T], and 0 otherwise.
  (a) Express this payoff mathematically
  (b) Is this payoff measurable with respect to ℱ_T? Why?
  (c) What filtration is needed to define this payoff?

### Advanced Problems (Challenge)

**A.1** **Product σ-algebras**: For probability spaces (Ω₁, ℱ₁, ℙ₁) and (Ω₂, ℱ₂, ℙ₂):
  (a) Define the product σ-algebra ℱ₁ ⊗ ℱ₂
  (b) Show it satisfies the σ-algebra axioms
  (c) Construct the product measure ℙ₁ ⊗ ℙ₂
  (d) Verify (ℙ₁ ⊗ ℙ₂)(A₁ × A₂) = ℙ₁(A₁) · ℙ₂(A₂)

**A.2** **Regular conditional probabilities**: 
  (a) State the conditions under which ℙ(A|𝒢)(ω) can be defined as a probability measure for each ω
  (b) Give an example where regular conditional probabilities exist
  (c) Give an example where they don't exist

**A.3** **Fatou's lemma application**: Using Fatou's lemma, prove that if X_n → X a.s. and X_n ≥ 0, then 𝔼[X] ≤ lim inf 𝔼[X_n]. Provide a concrete example where strict inequality holds.

**A.4** **Change of measure chain rule**: If $\mathbb{Q} \ll \mathbb{P} \ll \lambda$ (three measures, with $\lambda$ a reference measure — *not* the real line), prove:
  (a) $d\mathbb{Q}/d\lambda = (d\mathbb{Q}/d\mathbb{P})(d\mathbb{P}/d\lambda)$ ($\lambda$-a.s.)
  (b) If additionally $\lambda \ll \mathbb{Q}$ (so all three measures are equivalent), show $d\mathbb{P}/d\mathbb{Q} = 1/(d\mathbb{Q}/d\mathbb{P})$
  (c) Apply this to a three-measure example

**A.5** **L² completeness**: Prove that L²(Ω, ℱ, ℙ) is complete (all Cauchy sequences converge). Your proof should include:
  (a) Extracting a subsequence
  (b) Using Monotone Convergence
  (c) Applying Dominated Convergence

**A.6** **Generated σ-algebras**: Let X, Y: Ω → ℝ be random variables.
  (a) Characterize σ(X, Y) (the σ-algebra generated by X and Y)
  (b) Show that σ(X, Y) = σ(σ(X) ∪ σ(Y))
  (c) If X = Y², what is the relationship between σ(X) and σ(Y)?

**A.7** **Measure extension**: Given a finitely additive measure μ on an algebra 𝒜, state and prove Carathéodory's extension theorem (uniqueness part only). When can we extend μ to σ(𝒜)?

### Computational Exercises (Implementation)

**CP.1** **Monte Carlo integration**: 
  (a) Implement Monte Carlo to estimate ∫₀¹ x² dx
  (b) Test with sample sizes n = 10², 10³, 10⁴, 10⁵
  (c) Plot error vs n and verify the O(1/√n) convergence rate
  (d) Compute 95% confidence intervals for your estimates

**CP.2** **σ-algebra generation**: 
  (a) Write a Python function to generate σ(𝒜) for finite Ω
  (b) Test with Ω = {1, 2, 3, 4} and 𝒜 = {{1, 2}, {3, 4}}
  (c) Verify the three σ-algebra axioms computationally
  (d) What's the maximum number of iterations needed?

**CP.3** **Radon-Nikodym computation**: 
  (a) Implement discrete R-N derivative computation
  (b) Implement continuous R-N derivative computation
  (c) Test with ℙ ~ N(0, 1) and ℚ ~ N(1, 1)
  (d) Verify 𝔼^ℙ[dℚ/dℙ] = 1 numerically

**CP.4** **L² projection**: 
  (a) Implement orthogonal projection onto span{1, x, x²}
  (b) Project f(x) = sin(πx) onto this subspace on [0, 1]
  (c) Plot f and its projection
  (d) Compute the L² approximation error

**CP.5** **Conditional expectation estimation**: 
  (a) Generate n = 10,000 samples of (X, Y) where Y = X² + ε, ε ~ N(0, 0.1)
  (b) Estimate 𝔼[Y|X = x] using kernel regression
  (c) Compare with the true conditional expectation E[Y|X = x] = x²
  (d) Plot both on the same graph

**CP.6** **Stock price simulation**: 
  (a) Simulate 10,000 paths of S_t following GBM with S₀ = 100, μ = 0.12, σ = 0.25, T = 1
  (b) Estimate 𝔼[S_T] and Var(S_T) from your samples
  (c) Compare with analytical values
  (d) Estimate ℙ(S_T > 120) and compare with 1 − Φ((ln(120/100) − (μ − σ²/2)T)/(σ√T))

## Solutions

Complete solutions to all exercises are available in the separate solution files:

### Solution File Organization
- **[Part A: Warm-up & Conceptual →](../solutions/ch03_solutions_a.md)** (Basic understanding and intuition)
- **[Part B: Mathematical Problems →](../solutions/ch03_solutions_b.md)** (Core mathematical skills)
- **[Part C: Financial Applications →](../solutions/ch03_solutions_c.md)** (Real-world applications)
- **[Part D: Advanced & Computational →](../solutions/ch03_solutions_d.md)** (Advanced theory and implementation)

### What the Solutions Provide
- Step-by-step derivations for all problems
- Verification of results and financial interpretations
- Code implementations for computational exercises
- Connections to broader concepts in stochastic calculus

Students should work through the exercises independently before consulting the solutions to maximize learning.
