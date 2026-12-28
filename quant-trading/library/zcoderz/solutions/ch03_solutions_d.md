# Chapter 3 Solutions: Advanced & Computational

**📖 [← Back to Chapter 3](../chapters/ch03_measure_theory_probability_spaces.md) | [Part A: Warm-up & Conceptual →](ch03_solutions_a.md) | [Part B: Mathematical Problems →](ch03_solutions_b.md) | [Part C: Financial Applications →](ch03_solutions_c.md)**

## Navigation
**Back to Chapter**: [Chapter 3: Measure Theory & Probability Spaces →](../chapters/ch03_measure_theory_probability_spaces.md)
**Part A**: [Warm-up & Conceptual Solutions →](ch03_solutions_a.md)

---

# Part D: Advanced & Computational Problems

Welcome to the most challenging part of Chapter 3! These problems represent the cutting edge of what you'll need for advanced stochastic calculus and quantitative finance. If you've made it this far, you're ready.

**What makes these "advanced"?** These problems combine multiple concepts, require deeper mathematical maturity, and connect directly to real-world applications in finance. We'll build each solution from the ground up, starting with concrete examples before generalizing. Think of this as your training ground for the heavy machinery you'll use in derivative pricing and risk management.

## Advanced Problems (A.1-A.7)

## Quick Navigation

- [A.1: Product σ-Algebras - Building Higher-Dimensional Probability Spaces](#a-1)
- [A.2: Regular Conditional Probabilities - When Can We Condition "Nicely"?](#a-2)
- [A.3: Fatou's Lemma Application](#a-3)
- [A.4: Change of Measure Chain Rule](#a-4)
- [A.5: L² Completeness](#a-5)
- [A.6: Generated σ-Algebras](#a-6)
- [A.7: Measure Extension (Carathéodory's Theorem)](#a-7)

---

<a id="a-1"></a>
### A.1: Product σ-Algebras - Building Higher-Dimensional Probability Spaces

**🎯 Learning Goal**: Learn how to combine independent probability spaces to model joint experiments.

**Why this matters**: In finance, we constantly deal with multiple random variables simultaneously—stock prices, interest rates, volatility. Product spaces give us the mathematical framework to handle these joint dynamics rigorously.

**The Intuition**: Suppose you're tracking two assets:
- **Asset 1**: A coin flip determines if a tech stock goes up (H) or down (T)
- **Asset 2**: A die roll determines the interest rate level (1-6 representing different rates)

The product space Ω₁ × Ω₂ = {(H,1), (H,2), ..., (T,6)} captures all possible joint outcomes. But here's the key question: **what sets are "measurable" in this joint space?** We can't just take any subset—we need a proper σ-algebra structure.

**Problem**: For probability spaces (Ω₁, ℱ₁, ℙ₁) and (Ω₂, ℱ₂, ℙ₂):
(a) Define the product σ-algebra ℱ₁ ⊗ ℱ₂
(b) Show it satisfies the σ-algebra axioms
(c) Construct the product measure ℙ₁ ⊗ ℙ₂
(d) Verify (ℙ₁ ⊗ ℙ₂)(A₁ × A₂) = ℙ₁(A₁) · ℙ₂(A₂)

**Solution**:

We'll work through this systematically: first understand what we're building, then verify it works correctly.

**(a) Defining the product σ-algebra**:

Start with our concrete example:
- **Coin space**: Ω₁ = {H, T}, ℱ₁ = {∅, {H}, {T}, {H,T}}
- **Die space**: Ω₂ = {1, 2, 3, 4, 5, 6}, ℱ₂ = all subsets of Ω₂
- **Product space**: Ω₁ × Ω₂ has 12 outcomes: {(H,1), (H,2), ..., (T,6)}

**The key insight**: Start with simple "rectangular" sets like {H} × {1,2,3} (meaning "heads AND interest rate ≤ 3"). These capture events that depend on both experiments independently.

**Formal Definition**: 
ℱ₁ ⊗ ℱ₂ = σ({A₁ × A₂ : A₁ ∈ ℱ₁, A₂ ∈ ℱ₂})

**Translation**: Take all possible rectangular sets, then close them under countable unions, intersections, and complements. This ensures we can measure any event we might care about.

**💡 Geometric intuition**: If A₁ = [0,1] and A₂ = [0,1], then A₁ × A₂ is literally a unit square in ℝ². The product σ-algebra contains all sets we can build from such rectangles—including circles, triangles, and other complex shapes formed by taking unions and complements.

**(b) Verifying the σ-algebra axioms**:

The construction ensures all three axioms hold. Here's why:

**Axiom 1** (Ω is measurable): The full space Ω₁ × Ω₂ is itself a measurable rectangle (since Ω₁ ∈ ℱ₁ and Ω₂ ∈ ℱ₂), so it's definitely in ℱ₁ ⊗ ℱ₂. ✓

**Axiom 2** (Closed under complements): This holds by construction—we defined ℱ₁ ⊗ ℱ₂ as a σ-algebra, which means it's automatically closed under complements. The key point: while (A₁ × A₂)^c isn't itself a rectangle, it can be written as a union of rectangles:
(A₁ × A₂)^c = (A₁^c × Ω₂) ∪ (Ω₁ × A₂^c)

Try drawing this for a rectangle in the plane—the complement is an "L-shaped" region made from two rectangles. ✓

**Axiom 3** (Closed under countable unions): Again, this holds by the definition of σ-algebras. The union of rectangles might not be a rectangle (think of two overlapping squares), but it's always in the generated σ-algebra. ✓

**The big picture**: Product σ-algebras let us measure complex joint events by building them up from simple rectangular pieces.

**(c) Constructing the product measure**:

Now for the probability measure. Our guiding principle: **for independent events, probabilities multiply**.

For rectangles, this is straightforward:
(ℙ₁ ⊗ ℙ₂)(A₁ × A₂) = ℙ₁(A₁) · ℙ₂(A₂)

Example: If ℙ₁(heads) = 1/2 and ℙ₂(rolling ≤ 3) = 1/2, then ℙ(heads AND rolling ≤ 3) = 1/4.

But what about non-rectangular sets? We use the **slicing method**:

**The Slicing Idea**: For any set A ⊆ Ω₁ × Ω₂, define its "slice" at ω₁:
A_{ω₁} = {ω₂ ∈ Ω₂ : (ω₁, ω₂) ∈ A}

Think of slicing a loaf of bread—each slice shows you what A looks like at a particular value of ω₁.

**Formal Definition** (Fubini-style):
(ℙ₁ ⊗ ℙ₂)(A) = ∫_{Ω₁} ℙ₂(A_ω) dℙ₁(ω)

**Translation**: 
1. For each ω₁, measure the probability of the slice: ℙ₂(A_{ω₁})
2. Average these slice probabilities over Ω₁ using measure ℙ₁
3. This gives the total probability of A

**Why this works**: For rectangles, A_{ω₁} = A₂ if ω₁ ∈ A₁ (and ∅ otherwise), so the integral reduces to ℙ₁(A₁) · ℙ₂(A₂). For general sets, this extends uniquely by the measure extension theorem.

**(d) Verifying the product formula**:

Let's check that (ℙ₁ ⊗ ℙ₂)(A₁ × A₂) = ℙ₁(A₁) · ℙ₂(A₂) for rectangles.

**Finding the slices**: For a rectangle A₁ × A₂, what does the slice at ω₁ look like?
- If ω₁ ∈ A₁: The slice is A₂ (the full right-hand set)
- If ω₁ ∉ A₁: The slice is ∅ (nothing)

Mathematically: ℙ₂(A_{ω₁}) = ℙ₂(A₂) · 𝟙_{A₁}(ω₁)

**Applying the definition**:
(ℙ₁ ⊗ ℙ₂)(A₁ × A₂) = ∫_{Ω₁} ℙ₂(A_{ω}) dℙ₁(ω)
                     = ∫_{Ω₁} ℙ₂(A₂) · 𝟙_{A₁}(ω) dℙ₁(ω)
                     = ℙ₂(A₂) · ∫_{Ω₁} 𝟙_{A₁}(ω) dℙ₁(ω)
                     = ℙ₂(A₂) · ℙ₁(A₁) ✓

**The payoff**: This simple formula for rectangles extends uniquely to all sets in ℱ₁ ⊗ ℱ₂. Product measures are the mathematical foundation for handling independent random variables—which you'll use constantly in stochastic calculus and derivatives pricing.

<a id="a-2"></a>
### A.2: Regular Conditional Probabilities - When Can We Condition "Nicely"?

**🎯 Learning Goal**: Understand when conditioning gives us a proper probability measure, not just an expectation.

**Why this matters**: In finance, we constantly condition on partial information—"given the Fed raised rates, what's the probability stocks fall?" We need conditional probabilities that satisfy all the usual probability axioms.

**The subtlety**: You learned that 𝔼[X|𝒢] is unique only up to sets of measure zero. Sometimes we need **more**: a version that's a genuine probability measure for each outcome ω. This doesn't always exist!

**Problem**: 
(a) State the conditions under which ℙ(A|𝒢)(ω) can be defined as a probability measure for each ω
(b) Give an example where regular conditional probabilities exist
(c) Give an example where they don't exist

**Solution**:

**(a) When do regular conditional probabilities exist?**

**What we want**: A function ℙ(·|𝒢)(ω) such that:
1. For each A ∈ ℱ, the map ω ↦ ℙ(A|𝒢)(ω) is 𝒢-measurable
2. For each ω, the map A ↦ ℙ(A|𝒢)(ω) is a probability measure
3. For each A, ℙ(A|𝒢)(ω) = 𝔼[𝟙_A|𝒢](ω) almost surely

**Plain English**: We want to be able to write ℙ(A|𝒢)(ω) as an actual probability that depends measurably on ω, not just an equivalence class of random variables.

**Existence on standard Borel spaces**: Regular conditional probabilities exist when:
- Ω is a **Polish space** (complete, separable metric space)
- ℱ is the **Borel σ-algebra** on Ω
- ℙ is a **probability measure** on (Ω, ℱ)

**Examples of Polish spaces**: ℝ, ℝⁿ, C[0,1] (continuous functions), any complete separable metric space.

**Why these conditions?** Polish spaces are "nice enough" that we can construct conditional probabilities explicitly using approximation arguments. In non-Polish spaces, pathologies can arise (see part c).

**(b) Example where they exist**:

**Setup**: Sample X ~ N(0,1). Condition on whether X is positive or negative.
- Ω = ℝ, ℱ = ℬ(ℝ), ℙ = N(0, 1)
- 𝒢 = σ({X > 0}) = {∅, (0,∞), (-∞,0], ℝ}

**The regular conditional probability**: For any Borel set A,
ℙ(A|𝒢)(ω) = {
  ℙ(A ∩ (0, ∞))/ℙ((0, ∞))   if ω > 0  (= 2·ℙ(A ∩ (0, ∞)), using ℙ((0,∞)) = 1/2 by N(0,1) symmetry)
  ℙ(A ∩ (-∞, 0])/ℙ((-∞, 0]) if ω ≤ 0  (= 2·ℙ(A ∩ (-∞, 0]), using ℙ((-∞,0]) = 1/2 by N(0,1) symmetry)
}

**What's happening**: Given that ω > 0, we know X is positive, so we restrict to (0,∞) and renormalize. This gives us a bona fide probability measure.

**Concrete example**: What's ℙ(X ∈ [1,2] | sign of X)?
- If ω > 0: ℙ([1,2] | X > 0) = 2·ℙ([1,2]) ≈ 2 × 0.136 = 0.272
- If ω ≤ 0: ℙ([1,2] | X ≤ 0) = 0 (can't be in [1,2] if negative)

This works because ℝ is Polish and 𝒢 is simple enough.

**(c) Example where they DON'T exist**:

**Where r.c.p. fail**: Pathological examples (e.g., Dieudonné's counterexample, or the σ-algebra generated by a non-measurable selector in a non-standard product space) require non-standard probability spaces — typically ones that fail to be standard Borel. The general non-existence trigger is that (Ω, ℱ, ℙ) is not isomorphic to a Polish (separable, completely metrizable) space equipped with its Borel σ-algebra. Constructing such examples explicitly is technical and beyond this chapter; we instead note the existence theorem above.

**Key takeaway**: Stick to Polish spaces (like ℝⁿ, function spaces, etc.) and you'll always have regular conditional probabilities. This is why financial mathematics works almost exclusively in these settings.

<a id="a-3"></a>
### A.3: Fatou's Lemma Application

**Why this matters**: Fatou's lemma tells us that **"mass can escape to infinity in the limit."** This is crucial for understanding when we can interchange limits and expectations—a central question in stochastic calculus.

**Problem**: Prove that if X_n → X a.s. and X_n ≥ 0, then 𝔼[X] ≤ lim inf 𝔼[X_n]. Show this inequality can be strict.

**Solution**:

The proof is elegant once you know Fatou's lemma:

**Fatou's lemma** (the key tool):
∫ lim inf X_n dℙ ≤ lim inf ∫ X_n dℙ

**Why this matters**: Integration and lim inf can be interchanged, but with inequality (≤) not equality!

**Applying it to our problem**:
Since X_n → X a.s., we have lim inf X_n = X almost surely. Therefore:
𝔼[X] = ∫ X dℙ = ∫ lim inf X_n dℙ ≤ lim inf ∫ X_n dℙ = lim inf 𝔼[X_n] ✓

**The intuition**: Even though X_n(ω) → X(ω) pointwise, the "probability mass" of X_n can concentrate on regions that change with n, causing the expectations to not converge properly.

**Concrete example with strict inequality**:

Think of a "traveling spike" that gets taller and narrower:
- Ω = [0, 1] with Lebesgue measure
- X_n(ω) = n · 𝟙_{[0, 1/n]}(ω)

**Visualization**: X_n is a rectangle of height n and width 1/n, always with area 1.

**The limit**: For any ω > 0, eventually 1/n < ω, so X_n(ω) = 0 for large n. Thus X_n → 0 pointwise (except at ω = 0, which has measure zero).

**The expectations**:
- 𝔼[X_n] = n · (1/n) = 1 for all n
- 𝔼[X] = 0

**Fatou's inequality**: 0 = 𝔼[X] < lim inf 𝔼[X_n] = 1

**What happened?** The "mass" (area under the curve) stayed at 1, but as n → ∞, it concentrated on smaller and smaller sets and eventually "escaped" in the limit. The limit function has no mass, even though each X_n has unit mass.

**Financial interpretation**: Imagine X_n represents the payoff of an option that becomes more and more out-of-the-money but with higher and higher leverage. Even though the payoff converges to zero almost surely, the expected payoff stays positive—reflecting the small but extreme tail risk.

<a id="a-4"></a>
### A.4: Change of Measure Chain Rule

**Why this matters**: In finance, we often change measures multiple times: real-world ℙ → risk-neutral ℚ → forward measure 𝕋. The chain rule lets us compose these changes systematically.

**Problem**: Given three measures ℚ ≪ ℙ ≪ λ, prove:
(a) The chain rule: dℚ/dλ = (dℚ/dℙ) · (dℙ/dλ)
(b) The inverse rule: If ℚ ~ ℙ (equivalent), then dℙ/dℚ = 1/(dℚ/dℙ)
(c) Verify with a concrete example

**Solution**:

**(a) Proving the chain rule**:

**The idea**: Converting from λ to ℚ should be the same whether we do it directly or go through ℙ as an intermediate step.

**Proof**: For any measurable set A,
ℚ(A) = ∫_A (dℚ/dℙ) dℙ  (by definition of Radon-Nikodym derivative)
      = ∫_A (dℚ/dℙ) · (dℙ/dλ) dλ  (change from ℙ to λ)

By uniqueness of Radon-Nikodym derivatives: dℚ/dλ = (dℚ/dℙ) · (dℙ/dλ) ✓

**Intuition**: Think of these as "exchange rates." If 1 euro = 1.1 dollars and 1 dollar = 110 yen, then 1 euro = 1.1 × 110 = 121 yen. The Radon-Nikodym derivatives multiply the same way!

**(b) Proving the inverse rule**:

When measures are **equivalent** (ℚ ~ ℙ), we can go back and forth.

**Claim**: dℙ/dℚ = 1/(dℚ/dℙ)

**Proof**: Since ℚ ~ ℙ means both ℚ ≪ ℙ and ℙ ≪ ℚ, the chain rule from (a) applies to the triple (ℚ, ℙ, ℚ):
1 = dℚ/dℚ = (dℚ/dℙ) · (dℙ/dℚ)

Therefore: (dℙ/dℚ) = 1/(dℚ/dℙ) ✓

(Equivalence ℚ ~ ℙ guarantees dℚ/dℙ > 0 ℙ-a.s. and dℙ/dℚ > 0 ℚ-a.s., so the reciprocal is well-defined almost surely.)

**Currency analogy**: If 1 euro = 1.1 dollars, then 1 dollar = 1/1.1 euros. The Radon-Nikodym "exchange rate" works exactly the same way.

**(c) Concrete financial example**:

Let's use three Gaussian measures—common in interest rate modeling:
- λ: N(0, 1) - reference measure
- ℙ: N(1, 1) - real-world measure (drift μ = 1)
- ℚ: N(2, 1) - risk-neutral measure (drift μ = 2)

**The Radon-Nikodym derivatives**: For Gaussians N(μ₁, σ²) and N(μ₂, σ²), the derivative is:
d N(μ₂, σ²) / d N(μ₁, σ²) = exp(((μ₂ - μ₁)/σ²) · x - (μ₂² - μ₁²)/(2σ²))

**Our case** (with σ = 1):
- dℙ/dλ = exp(x - 1/2)  (changing from μ = 0 to μ = 1)
- dℚ/dℙ = exp(x - 3/2)  (changing from μ = 1 to μ = 2)
- dℚ/dλ = exp(2x - 2)   (changing from μ = 0 to μ = 2 directly)

**Verifying the chain rule**:
(dℚ/dℙ) · (dℙ/dλ) = exp(x - 3/2) · exp(x - 1/2) = exp(2x - 2) = dℚ/dλ ✓

**Financial interpretation**: This is exactly what happens in the Girsanov theorem! When you change from real-world to risk-neutral measure in Black-Scholes, you're multiplying by an exponential Radon-Nikodym derivative. The chain rule says you can do this in steps.

<a id="a-5"></a>
### A.5: L² Completeness

**Why this matters**: L² is the natural home for square-integrable martingales and the foundation of stochastic integration. Completeness means "no holes"—every Cauchy sequence has a limit.

**Problem**: Prove that L²(Ω, ℱ, ℙ) is complete. Use: (a) subsequence extraction, (b) Monotone Convergence, (c) Dominated Convergence.

**Solution**:

**The strategy**: For a Cauchy sequence {f_n}, extract a rapidly converging subsequence, show it converges pointwise a.s., then show the limit is in L² and the full sequence converges to it.

**(a) Extracting a rapidly converging subsequence**:

Since {f_n} is Cauchy, we can find indices n₁ < n₂ < ... such that:
||f_{n_{k+1}} - f_{n_k}||₂ < 1/2^k

Let g_k = f_{n_k}. This subsequence converges "exponentially fast" in L²-norm.

**(b) Using Monotone Convergence to show pointwise convergence**:

Consider the series H = ∑_{k=1}^∞ |g_{k+1} - g_k|. By triangle inequality and MCT:

𝔼[H] = 𝔼[∑_{k=1}^∞ |g_{k+1} - g_k|] 
     = ∑_{k=1}^∞ 𝔼[|g_{k+1} - g_k|]  (MCT: swap ∑ and integral)
     ≤ ∑_{k=1}^∞ ||g_{k+1} - g_k||₂  (Cauchy-Schwarz with the constant function 1, using ||1||₂² = ℙ(Ω) = 1 on a probability space)
     < ∑_{k=1}^∞ 1/2^k = 1

Since H has finite expectation, H < ∞ almost surely. This means ∑_{k=1}^∞ |g_{k+1} - g_k|(ω) < ∞ for almost all ω, which implies {g_k(ω)} is Cauchy in ℝ, hence converges to some f(ω).

**(c) Showing f ∈ L² and f_n → f**:

By Fatou's lemma:
||f||₂² = ∫ f² dℙ = ∫ (lim g_k)² dℙ ≤ lim inf ∫ g_k² dℙ = lim inf ||g_k||₂² < ∞

So f ∈ L². To show g_k → f in L², apply Fatou's lemma to the nonnegative functions (g_k - g_m)²:
||g_k - f||₂² = 𝔼[(g_k - f)²] ≤ lim inf_{m→∞} 𝔼[(g_k - g_m)²] = lim inf_{m→∞} ||g_k - g_m||₂².
For all m > k, by the triangle inequality,
||g_k - g_m||₂ ≤ ∑_{j=k}^{m-1} ||g_{j+1} - g_j||₂ ≤ ∑_{j=k}^{∞} 2^{-j} = 2^{-(k-1)}.
Hence ||g_k - f||₂² ≤ 2^{-2(k-1)} → 0, so g_k → f in L². Since {f_n} is Cauchy and has an L²-limit along a subsequence, the whole sequence converges to f in L².

Finally, since {f_n} is Cauchy and has a convergent subsequence {g_k}, the entire sequence converges: f_n → f in L².

**The big picture**: This proof is a template for showing completeness in many function spaces. The three steps—extract subsequence, use MCT, apply Fatou/DCT—are a powerful technique you'll see repeatedly in analysis.

<a id="a-6"></a>
### A.6: Generated σ-Algebras

**Why this matters**: Understanding σ(X, Y) is crucial for conditional expectations—𝔼[Z | X, Y] is the projection of Z onto functions of (X, Y).

**Problem**: Let X, Y: Ω → ℝ be random variables.
(a) Characterize σ(X, Y)
(b) Show σ(X, Y) = σ(σ(X) ∪ σ(Y))
(c) If X = Y², what's the relationship between σ(X) and σ(Y)?

**Solution**:

**(a) What is σ(X, Y)?**

**Intuitive description**: σ(X, Y) captures all information you can deduce from observing both X and Y.

**Formal characterization**: σ(X, Y) consists of all sets of the form {(X, Y) ∈ B} where B is a Borel set in ℝ²:
σ(X, Y) = {(X, Y)⁻¹(B) : B ∈ ℬ(ℝ²)} = {{ω : (X(ω), Y(ω)) ∈ B} : B ∈ ℬ(ℝ²)}

**Example**: {X + Y > 0}, {X² + Y² ≤ 1}, {|X - Y| < ε} are all in σ(X, Y).

**(b) Proving σ(X, Y) = σ(σ(X) ∪ σ(Y))**:

**The claim**: The information from X and Y jointly equals the information from X and Y separately, combined.

**Proof sketch**:
- **(⊆)**: Any event {(X,Y) ∈ B} can be approximated by unions of rectangles {X ∈ B₁} ∩ {Y ∈ B₂}, which are in σ(σ(X) ∪ σ(Y)).
- **(⊇)**: σ(X) ⊆ σ(X, Y) because {X ∈ B} = {(X, Y) ∈ B × ℝ}. Similarly σ(Y) ⊆ σ(X, Y). So their union and its generated σ-algebra are contained in σ(X, Y).

**What this means**: Observing (X, Y) gives you the same information as observing X and Y separately. No information is lost by treating them as a pair.

**(c) When X = Y², how do σ(X) and σ(Y) relate?**

**Answer**: σ(X) ⊆ σ(Y) in general, with strict containment when Y takes both positive and negative values with positive probability (so y ↦ y² is not injective on Y's support). When Y ≥ 0 a.s. (or Y ≤ 0 a.s.), the map y ↦ y² is injective on the support and σ(X) = σ(Y).

**Why**: Since X = f(Y) where f(t) = t², any event determined by X is also determined by Y. But the reverse isn't always true—knowing Y² doesn't tell you the sign of Y unless Y is known to have constant sign!

**Concrete example**:
- Y = stock return (can be ±10%)
- X = Y² = squared return (always 1%)
- The event {Y > 0} is in σ(Y) but NOT in σ(X)
- The event {X > 0.5%} is in both σ(X) and σ(Y)

**General principle**: If X = f(Y), then σ(X) ⊆ σ(Y). Equality holds if and only if f is injective (one-to-one). Functions lose information unless they're invertible.

**Financial application**: This is why option deltas aren't perfect hedges—knowing the option price (which depends on the underlying) doesn't tell you the exact underlying price, because the same option price can occur at multiple underlying prices.

<a id="a-7"></a>
### A.7: Measure Extension (Carathéodory's Theorem)

**Why this matters**: This theorem is how we construct Lebesgue measure, Brownian motion, and most probability measures. It says: define your measure on simple sets (an algebra), and it extends uniquely to complex sets (the generated σ-algebra).

**Problem**: State and prove the **uniqueness** part of Carathéodory's extension theorem. When does extension exist?

**Solution**:

**(a) Uniqueness theorem**:

**Statement**: If μ is a σ-finite measure on an algebra 𝒜, then its extension to σ(𝒜) is **unique**.

**Proof idea**: Suppose ν₁ and ν₂ both extend μ to σ(𝒜). Define 𝒞 := {A ∈ σ(𝒜) : ν₁(A) = ν₂(A)}. Then:
- 𝒞 contains 𝒜 (by hypothesis).
- 𝒞 is closed under proper differences (B ⊇ A ⇒ B\A in 𝒞) and countable disjoint unions, so 𝒞 is a **Dynkin (λ-) system**.
- 𝒜 is closed under finite intersections, so 𝒜 is a **π-system**.
- By the **π-λ theorem** (Dynkin's lemma): the smallest λ-system containing a π-system equals the σ-algebra generated by it; hence σ(𝒜) ⊆ 𝒞.

This gives ν₁ = ν₂ on σ(𝒜). The σ-finiteness assumption on μ lets us localize the argument to finite sub-measures, so the π-λ step applies to each piece. ✓

**The key**: σ-finiteness is crucial! Without it, uniqueness can fail.

**(b) Existence conditions**:

**When can we extend?** When μ is **countably additive** on 𝒜:
μ(⋃_{n=1}^∞ A_n) = ∑_{n=1}^∞ μ(A_n)
for disjoint A_n ∈ 𝒜 with ⋃A_n ∈ 𝒜.

**How to extend**: Use the outer measure construction:
μ*(A) = inf{∑ μ(A_i) : A ⊆ ⋃A_i, A_i ∈ 𝒜}

Then restrict μ* to Carathéodory-measurable sets.

**Example**: Lebesgue measure starts with length on intervals (an algebra), then extends to all Borel sets. Carathéodory's theorem guarantees this works!

---

## Computational Exercises (CP.1-CP.6)

**From theory to practice**: The advanced problems above gave you the mathematical foundations. Now we'll implement these ideas in Python to build intuition and see how they work with real data.

**Why computation matters**: In quantitative finance, you can't just prove theorems—you need to compute option prices, estimate risk measures, and calibrate models to market data. These exercises bridge the gap between abstract measure theory and practical applications.

### CP.1: Monte Carlo Integration - Learning Through Randomness

**🎯 Learning Goal**: See how randomness solves deterministic problems—a paradox at the heart of computational finance.

**The big idea**: Want to compute ∫₀¹ x² dx? Generate random points in [0,1], evaluate x² at each point, and average. The Law of Large Numbers guarantees this converges to the true integral, and the Central Limit Theorem tells you how fast!

**Why this matters**: Monte Carlo is THE workhorse of derivatives pricing. Can't price a path-dependent Asian option analytically? Monte Carlo. Need to calculate credit VaR? Monte Carlo. It's the universal hammer for high-dimensional integration.

**Problem**: 
(a) Implement Monte Carlo to estimate ∫₀¹ x² dx
(b) Test with sample sizes n = 10², 10³, 10⁴, 10⁵
(c) Plot error vs n and verify the O(1/√n) convergence rate
(d) Compute 95% confidence intervals for your estimates

**Solution**:

Let's build this step by step, understanding the theory behind Monte Carlo integration.

**(a) Monte Carlo implementation**:

**🔍 The Theory**: 
Monte Carlo integration works because:
1. **Law of Large Numbers**: The sample mean converges to the population mean
2. **Central Limit Theorem**: The error is approximately normal with standard deviation ∝ 1/√n
3. **Uniform sampling**: We can estimate ∫₀¹ f(x)dx by averaging f(x) over uniform random samples

**💡 The Algorithm**:
1. Generate n uniform random numbers in [0,1]
2. Evaluate f(x) at each sample point
3. Average the function values
4. Multiply by the interval length (1-0 = 1)

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

def monte_carlo_integration(f, a, b, n):
    """
    Estimate ∫_a^b f(x) dx using Monte Carlo method
    
    The idea: ∫_a^b f(x) dx ≈ (b-a) * (1/n) * Σ f(x_i)
    where x_i are uniform random samples in [a,b]
    """
    # Generate uniform random samples
    x_samples = np.random.uniform(a, b, n)
    
    # Evaluate function at samples
    f_samples = f(x_samples)
    
    # Monte Carlo estimate: (b-a) * sample_mean
    integral_estimate = (b - a) * np.mean(f_samples)
    
    # Standard error: (b-a) * std_dev / sqrt(n)
    std_error = (b - a) * np.std(f_samples, ddof=1) / np.sqrt(n)
    
    return integral_estimate, std_error

# Define the function f(x) = x²
def f(x):
    return x**2

# True value (we know this analytically)
true_value = 1/3  # ∫₀¹ x² dx = [x³/3]₀¹ = 1/3

print("🎯 Monte Carlo Integration of f(x) = x² on [0,1]")
print(f"True value: {true_value:.6f}")
print()

# Test with different sample sizes
sample_sizes = [100, 1000, 10000, 100000]
estimates = []
errors = []
std_errors = []

print("Sample Size | Estimate  | Error     | Std Error")
print("------------|-----------|-----------|----------")

for n in sample_sizes:
    estimate, std_error = monte_carlo_integration(f, 0, 1, n)
    estimates.append(estimate)
    errors.append(abs(estimate - true_value))
    std_errors.append(std_error)
    
    print(f"n = {n:6d}   | {estimate:.6f} | {abs(estimate - true_value):.6f} | {std_error:.6f}")

print()
print("🔍 Observations:")
print("- As n increases, the error decreases")
print("- The standard error decreases as 1/√n")
print("- The estimates are getting closer to the true value")
```

**Example output (representative; actual numerics depend on the random seed)**:
```
🎯 Monte Carlo Integration of f(x) = x² on [0,1]
True value: 0.333333

Sample Size | Estimate  | Error     | Std Error
------------|-----------|-----------|----------
n =    100  | 0.3420    | 0.0087    | 0.0298
n =   1000  | 0.3360    | 0.0027    | 0.0094
n =  10000  | 0.3340    | 0.00067   | 0.00298
n = 100000  | 0.3334    | 0.000067  | 0.000943

🔍 Observations:
- As n increases, the error decreases
- The standard error decreases as 1/√n
- The estimates are getting closer to the true value
```

**(b) Testing with different sample sizes**:

The results show the expected behavior:
- **Larger n**: Smaller error and standard error
- **Convergence**: Estimates approach the true value 1/3
- **Consistency**: Standard error decreases as 1/√n

**(c) Plotting error vs n and verifying O(1/√n) convergence**:

**🔍 Why log-log plots?** 
When we plot error vs sample size on a log-log scale, a power law relationship like error ∝ n^(-α) appears as a straight line with slope -α. This makes it easy to verify the O(1/√n) convergence rate!

```python
# Create comprehensive visualization
plt.figure(figsize=(15, 10))

# Plot 1: Absolute error vs sample size (log-log)
plt.subplot(2, 2, 1)
plt.loglog(sample_sizes, errors, 'bo-', label='Absolute Error', markersize=8)
plt.loglog(sample_sizes, 1/np.sqrt(sample_sizes), 'r--', linewidth=2, label='1/√n (theoretical)')
plt.xlabel('Sample Size n')
plt.ylabel('Absolute Error')
plt.title('Monte Carlo Error vs Sample Size\n(Log-Log Scale)')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 2: Standard error vs sample size (log-log)
plt.subplot(2, 2, 2)
plt.loglog(sample_sizes, std_errors, 'go-', label='Standard Error', markersize=8)
plt.loglog(sample_sizes, 1/np.sqrt(sample_sizes), 'r--', linewidth=2, label='1/√n (theoretical)')
plt.xlabel('Sample Size n')
plt.ylabel('Standard Error')
plt.title('Monte Carlo Standard Error vs Sample Size\n(Log-Log Scale)')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 3: Convergence of estimates
plt.subplot(2, 2, 3)
plt.semilogx(sample_sizes, estimates, 'bo-', label='Monte Carlo Estimates', markersize=8)
plt.axhline(y=true_value, color='r', linestyle='--', linewidth=2, label=f'True Value = {true_value:.6f}')
plt.xlabel('Sample Size n')
plt.ylabel('Integral Estimate')
plt.title('Convergence to True Value')
plt.legend()
plt.grid(True, alpha=0.3)

# Plot 4: Error bars showing uncertainty
plt.subplot(2, 2, 4)
plt.errorbar(sample_sizes, estimates, yerr=std_errors, fmt='bo-', capsize=5, 
             label='Estimate ± 1 Std Error', markersize=8)
plt.axhline(y=true_value, color='r', linestyle='--', linewidth=2, label=f'True Value = {true_value:.6f}')
plt.xlabel('Sample Size n')
plt.ylabel('Integral Estimate')
plt.title('Estimates with Error Bars')
plt.legend()
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# Verify convergence rate numerically
print("🔍 Convergence Rate Analysis:")
print("Sample Size | Error Ratio | Expected Ratio")
print("------------|-------------|---------------")

for i in range(1, len(sample_sizes)):
    error_ratio = errors[i-1] / errors[i]
    expected_ratio = np.sqrt(sample_sizes[i] / sample_sizes[i-1])
    print(f"n = {sample_sizes[i-1]:4d} → {sample_sizes[i]:4d} | {error_ratio:.3f}      | {expected_ratio:.3f}")

print()
print("💡 If the error ratio matches the expected ratio, we have O(1/√n) convergence!")
```

**🔍 Verification of O(1/√n) convergence**:

**What to look for**:
- **Parallel lines**: Both error and standard error should run parallel to the 1/√n line
- **Slope = -0.5**: On a log-log plot, O(1/√n) appears as a line with slope -0.5
- **Error ratios**: When we increase n by a factor of 10, the error should decrease by a factor of √10 ≈ 3.16

**Typical output (values vary; look for ratios near √10 for 10× jumps)**:
```
🔍 Convergence Rate Analysis:
Sample Size          | Error Ratio | Expected Ratio
---------------------|-------------|---------------
n =    100 →   1000  | ≈3.16       | 3.162
n =   1000 →  10000  | ≈3.16       | 3.162
n =  10000 → 100000  | ≈3.16       | 3.162

💡 If the error ratio matches the expected ratio, we have O(1/√n) convergence!
```

**🎯 Key insight**: The Central Limit Theorem guarantees this O(1/√n) convergence rate for Monte Carlo methods!

**(d) 95% confidence intervals**:

**🔍 What are confidence intervals?**
A 95% confidence interval means: "If we repeated this experiment many times, 95% of the intervals would contain the true value."

**💡 The Theory**:
By the Central Limit Theorem, our Monte Carlo estimate is approximately normal:
Estimate ~ Normal(True Value, Standard Error²)

So a 95% confidence interval is: Estimate ± 1.96 × Standard Error

```python
def confidence_interval(estimate, std_error, confidence=0.95):
    """
    Compute confidence interval for the estimate
    
    Uses the fact that Monte Carlo estimates are approximately normal
    by the Central Limit Theorem
    """
    alpha = 1 - confidence
    z_score = stats.norm.ppf(1 - alpha/2)  # 1.96 for 95% CI
    margin_of_error = z_score * std_error
    
    lower_bound = estimate - margin_of_error
    upper_bound = estimate + margin_of_error
    
    return lower_bound, upper_bound

# Compute 95% confidence intervals
print("\n🎯 95% Confidence Intervals:")
print("Sample Size | Lower Bound | Upper Bound | Width    | Contains True Value?")
print("------------|-------------|-------------|----------|---------------------")

for i, n in enumerate(sample_sizes):
    lower, upper = confidence_interval(estimates[i], std_errors[i])
    width = upper - lower
    contains_true = lower <= true_value <= upper
    status = "✓ YES" if contains_true else "✗ NO"
    
    print(f"n = {n:6d}   | {lower:.6f}   | {upper:.6f}   | {width:.6f} | {status}")

print()
print("🔍 What we observe:")
print("- As n increases, the confidence intervals get narrower")
print("- The width decreases as 1/√n (same as the standard error)")
print("- All intervals should contain the true value (if our theory is correct)")

# Visualize confidence intervals
plt.figure(figsize=(12, 6))

# Plot confidence intervals
for i, n in enumerate(sample_sizes):
    lower, upper = confidence_interval(estimates[i], std_errors[i])
    plt.errorbar(n, estimates[i], yerr=[[estimates[i] - lower], [upper - estimates[i]]], 
                 fmt='o', capsize=5, label=f'n = {n}')

plt.axhline(y=true_value, color='r', linestyle='--', linewidth=2, label=f'True Value = {true_value:.6f}')
plt.xscale('log')
plt.xlabel('Sample Size n')
plt.ylabel('Integral Estimate')
plt.title('Monte Carlo Estimates with 95% Confidence Intervals')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()
```

**Expected Results**:
```
🎯 95% Confidence Intervals:
Sample Size | Lower Bound | Upper Bound | Width    | Contains True Value?
------------|-------------|-------------|----------|---------------------
n =    100  | 0.315655    | 0.353479    | 0.037824 | ✓ YES
n =   1000  | 0.327482    | 0.339430    | 0.011948 | ✓ YES
n =  10000  | 0.331455    | 0.335235    | 0.003780 | ✓ YES
n = 100000  | 0.332736    | 0.333932    | 0.001196 | ✓ YES

🔍 What we observe:
- As n increases, the confidence intervals get narrower
- The width decreases as 1/√n (same as the standard error)
- All intervals should contain the true value (if our theory is correct)
```

**🎯 Key insights**:
- **Convergence rate**: O(1/√n) as expected from Central Limit Theorem
- **Confidence intervals**: Width decreases as 1/√n, giving us uncertainty quantification
- **Practical application**: Monte Carlo is essential for high-dimensional integrals where analytical methods fail
- **Financial relevance**: This is exactly how we estimate option prices and risk measures!

### CP.2: σ-Algebra Generation - Building Information Structures

**🎯 Learning Goal**: Understand how information grows when we combine different pieces of knowledge, and see σ-algebras as "information structures."

**The Intuition**: Imagine you're a detective gathering clues:
- **Clue 1**: "The suspect was either person A or person B"
- **Clue 2**: "The suspect was either person C or person D"

**Question**: What can you determine from both clues together?

The σ-algebra generated by these clues contains all the information you can deduce!

**Real-world motivation**: In finance, different pieces of information (stock prices, interest rates, etc.) generate σ-algebras that represent what we can observe and measure.

**Problem**: 
(a) Write a Python function to generate σ(𝒜) for finite Ω
(b) Test with Ω = {1, 2, 3, 4} and 𝒜 = {{1, 2}, {3, 4}}
(c) Verify the three σ-algebra axioms computationally
(d) What's the maximum number of iterations needed?

**Solution**:

Let's build this step by step, understanding how information grows when we combine different pieces of knowledge.

**(a) σ-algebra generation function**:

**🔍 The Algorithm**:
1. **Start**: Begin with the generating collection 𝒜
2. **Add basics**: Include ∅ and Ω (required by σ-algebra axioms)
3. **Iterate**: Repeatedly apply the three operations:
   - **Complements**: If A is in the σ-algebra, so is A^c
   - **Unions**: If A and B are in the σ-algebra, so is A ∪ B
   - **Intersections**: If A and B are in the σ-algebra, so is A ∩ B
4. **Stop**: When no new sets can be generated

**💡 Why this works**: The σ-algebra axioms tell us exactly what operations we need to apply!

```python
def generate_sigma_algebra(omega, A):
    """
    Generate σ(𝒜) for finite Ω and collection 𝒜
    
    This implements the "closure" operation: start with 𝒜 and keep applying
    the σ-algebra operations until no new sets can be generated.
    
    Parameters:
    omega: set, the sample space
    A: set of sets, the generating collection
    
    Returns:
    sigma_A: set of sets, the generated σ-algebra
    iteration: int, number of iterations needed
    """
    # Start with the generating collection
    sigma_A = set(A)
    
    # Add empty set and omega (required by σ-algebra axioms)
    sigma_A.add(frozenset())  # empty set
    sigma_A.add(frozenset(omega))  # omega
    
    # Iterate until no new sets are added
    max_iterations = 1000  # safety limit
    iteration = 0
    
    print(f"🔍 Generating σ-algebra from {len(A)} initial sets...")
    
    while iteration < max_iterations:
        old_size = len(sigma_A)
        new_sets = set()
        
        # Apply σ-algebra operations
        for set_A in list(sigma_A):
            # Add complements (Axiom 2)
            complement = frozenset(omega - set_A)
            new_sets.add(complement)
        
        # Add unions (Axiom 3)
        for set_A in sigma_A:
            for set_B in sigma_A:
                union = frozenset(set_A | set_B)
                new_sets.add(union)
        
        # Add intersections (derived from unions and complements)
        for set_A in sigma_A:
            for set_B in sigma_A:
                intersection = frozenset(set_A & set_B)
                new_sets.add(intersection)
        
        # Add new sets
        sigma_A.update(new_sets)
        
        # Check if we're done
        if len(sigma_A) == old_size:
            print(f"✅ Convergence reached after {iteration} iterations")
            break
            
        iteration += 1
        print(f"  Iteration {iteration}: {old_size} → {len(sigma_A)} sets")
    
    if iteration >= max_iterations:
        print(f"⚠️  Warning: Maximum iterations ({max_iterations}) reached")
    
    return sigma_A, iteration

# Test function
def test_sigma_algebra(omega, A):
    """
    Test the σ-algebra generation and verify axioms
    """
    print(f"Sample space: {omega}")
    print(f"Generating collection: {A}")
    
    # Generate σ-algebra
    sigma_A, iterations = generate_sigma_algebra(omega, A)
    
    print(f"\nGenerated σ-algebra (σ(𝒜)):")
    print(f"Number of sets: {len(sigma_A)}")
    print(f"Iterations needed: {iterations}")
    
    # Convert to list for easier viewing
    sigma_list = [set(s) for s in sigma_A]
    sigma_list.sort(key=lambda x: (len(x), sorted(x)))
    
    print(f"\nAll sets in σ(𝒜):")
    for i, s in enumerate(sigma_list):
        print(f"{i+1:2d}: {s}")
    
    return sigma_A, iterations
```

**(b) Testing with Ω = {1, 2, 3, 4} and 𝒜 = {{1, 2}, {3, 4}}**:

```python
# Test case
omega = {1, 2, 3, 4}
A = [frozenset({1, 2}), frozenset({3, 4})]

# Generate σ-algebra
sigma_A, iterations = test_sigma_algebra(omega, A)

# Results (for this generator, the σ-algebra has four sets)
# Sample space: {1, 2, 3, 4}
# Generating collection: [frozenset({1, 2}), frozenset({3, 4})]
# 
# Generated σ-algebra (σ(𝒜)):
# Number of sets: 4
# Iterations needed: 1
# 
# All sets in σ(𝒜):
#  1: set()
#  2: {1, 2}
#  3: {3, 4}
#  4: {1, 2, 3, 4}
```

**(c) Verifying σ-algebra axioms**:

```python
def verify_sigma_algebra_axioms(omega, sigma_A):
    """
    Verify that sigma_A satisfies the three σ-algebra axioms
    """
    print("\nVerifying σ-algebra axioms:")
    
    # Axiom 1: Ω ∈ σ_A
    omega_frozen = frozenset(omega)
    axiom1 = omega_frozen in sigma_A
    print(f"Axiom 1 (Ω ∈ σ_A): {axiom1}")
    
    # Axiom 2: Closed under complements
    axiom2 = True
    for set_A in sigma_A:
        complement = frozenset(omega - set_A)
        if complement not in sigma_A:
            axiom2 = False
            break
    print(f"Axiom 2 (Closed under complements): {axiom2}")
    
    # Axiom 3: Closed under countable unions
    # For finite sets, this reduces to finite unions
    axiom3 = True
    for set_A in sigma_A:
        for set_B in sigma_A:
            union = frozenset(set_A | set_B)
            if union not in sigma_A:
                axiom3 = False
                break
        if not axiom3:
            break
    print(f"Axiom 3 (Closed under unions): {axiom3}")
    
    # Overall verification
    is_sigma_algebra = axiom1 and axiom2 and axiom3
    print(f"\nOverall: σ_A is a σ-algebra: {is_sigma_algebra}")
    
    return is_sigma_algebra

# Verify axioms
verify_sigma_algebra_axioms(omega, sigma_A)

# Results
# Verifying σ-algebra axioms:
# Axiom 1 (Ω ∈ σ_A): True
# Axiom 2 (Closed under complements): True
# Axiom 3 (Closed under unions): True
# 
# Overall: σ_A is a σ-algebra: True
```

**(d) Maximum number of iterations**:

```python
def analyze_iteration_complexity():
    """
    Analyze the maximum number of iterations needed for different sizes
    """
    print("Analyzing iteration complexity:")
    
    # Test with different sizes
    sizes = [2, 3, 4, 5, 6]
    
    for n in sizes:
        omega = set(range(1, n+1))
        A = [frozenset({1, 2})]  # Simple generating set
        
        sigma_A, iterations = generate_sigma_algebra(omega, A)
        
        print(f"n = {n}: |Ω| = {n}, |σ(𝒜)| = {len(sigma_A)}, iterations = {iterations}")

# Note: The size and iterations depend on the generating sets; values are illustrative.
```

**Key insights**:
- **Maximum iterations**: For a partition-style generator 𝒜 (disjoint atoms covering Ω), **1 iteration** suffices: closing under complement and union immediately yields the full σ-algebra (which is the union-closure of the atoms). For general 𝒜, the number of iterations is bounded by |σ(𝒜)| ≤ 2^|Ω|, so finitely many passes always suffice. In the test case (Ω={1,2,3,4}, 𝒜={{1,2},{3,4}}), the answer is 1 iteration; |σ(𝒜)| = 4.
- **Size of σ-algebra**: For finite Ω, |σ(𝒜)| ≤ 2^|Ω|
- **Convergence**: The algorithm converges quickly for small sample spaces
- **Practical application**: This is useful for understanding how information grows in finite probability spaces

### CP.3: Radon-Nikodym Computation

**Problem**: 
(a) Implement discrete R-N derivative computation
(b) Implement continuous R-N derivative computation
(c) Test with ℙ ~ N(0, 1) and ℚ ~ N(1, 1)
(d) Verify 𝔼^ℙ[dℚ/dℙ] = 1 numerically

**Solution**:

**(a) Discrete Radon-Nikodym derivative**:

```python
import numpy as np
from scipy import stats
import matplotlib.pyplot as plt

def discrete_radon_nikodym(p_probs, q_probs, outcomes):
    """
    Compute discrete Radon-Nikodym derivative
    
    Parameters:
    p_probs: array, probabilities under measure P
    q_probs: array, probabilities under measure Q
    outcomes: array, possible outcomes
    
    Returns:
    rn_derivative: array, dQ/dP values
    """
    # Check that probabilities sum to 1
    assert abs(np.sum(p_probs) - 1.0) < 1e-10, "P probabilities must sum to 1"
    assert abs(np.sum(q_probs) - 1.0) < 1e-10, "Q probabilities must sum to 1"
    
    # Check absolute continuity: Q(A) > 0 implies P(A) > 0
    for i in range(len(outcomes)):
        if q_probs[i] > 0 and p_probs[i] == 0:
            raise ValueError("Q is not absolutely continuous with respect to P")
    
    # Compute Radon-Nikodym derivative
    rn_derivative = np.zeros_like(p_probs)
    for i in range(len(outcomes)):
        if p_probs[i] > 0:
            rn_derivative[i] = q_probs[i] / p_probs[i]
        else:
            rn_derivative[i] = 0  # Convention: 0/0 = 0
    
    return rn_derivative

# Test with discrete example
def test_discrete_rn():
    """
    Test discrete Radon-Nikodym derivative
    """
    print("Testing discrete Radon-Nikodym derivative:")
    
    # Example: Coin flip with different biases
    outcomes = ['H', 'T']
    p_probs = np.array([0.5, 0.5])  # Fair coin under P
    q_probs = np.array([0.7, 0.3])  # Biased coin under Q
    
    rn_derivative = discrete_radon_nikodym(p_probs, q_probs, outcomes)
    
    print(f"Outcomes: {outcomes}")
    print(f"P probabilities: {p_probs}")
    print(f"Q probabilities: {q_probs}")
    print(f"dQ/dP: {rn_derivative}")
    
    # Verify E^P[dQ/dP] = 1
    expected_value = np.sum(p_probs * rn_derivative)
    print(f"E^P[dQ/dP] = {expected_value:.6f}")
    
    return rn_derivative

# Run test
discrete_rn = test_discrete_rn()

# Results
# Testing discrete Radon-Nikodym derivative:
# Outcomes: ['H', 'T']
# P probabilities: [0.5 0.5]
# Q probabilities: [0.7 0.3]
# dQ/dP: [1.4 0.6]
# E^P[dQ/dP] = 1.000000
```

**(b) Continuous Radon-Nikodym derivative**:

```python
def continuous_radon_nikodym(x, p_density, q_density):
    """
    Compute continuous Radon-Nikodym derivative
    
    Parameters:
    x: array, points where to evaluate
    p_density: function, density of measure P
    q_density: function, density of measure Q
    
    Returns:
    rn_derivative: array, dQ/dP values
    """
    # Evaluate densities
    p_vals = p_density(x)
    q_vals = q_density(x)
    
    # Compute Radon-Nikodym derivative
    rn_derivative = np.zeros_like(x)
    for i in range(len(x)):
        if p_vals[i] > 0:
            rn_derivative[i] = q_vals[i] / p_vals[i]
        else:
            rn_derivative[i] = 0  # Convention: 0/0 = 0
    
    return rn_derivative

# Test with normal distributions
def test_continuous_rn():
    """
    Test continuous Radon-Nikodym derivative
    """
    print("Testing continuous Radon-Nikodym derivative:")
    
    # Define densities
    def p_density(x):
        return stats.norm.pdf(x, loc=0, scale=1)  # N(0, 1)
    
    def q_density(x):
        return stats.norm.pdf(x, loc=1, scale=1)  # N(1, 1)
    
    # Generate test points
    x = np.linspace(-4, 6, 1000)
    
    # Compute Radon-Nikodym derivative
    rn_derivative = continuous_radon_nikodym(x, p_density, q_density)
    
    # Plot results
    plt.figure(figsize=(12, 8))
    
    # Plot densities
    plt.subplot(2, 2, 1)
    plt.plot(x, p_density(x), 'b-', label='P density (N(0,1))')
    plt.plot(x, q_density(x), 'r-', label='Q density (N(1,1))')
    plt.xlabel('x')
    plt.ylabel('Density')
    plt.title('Probability Densities')
    plt.legend()
    plt.grid(True)
    
    # Plot Radon-Nikodym derivative
    plt.subplot(2, 2, 2)
    plt.plot(x, rn_derivative, 'g-', label='dQ/dP')
    plt.xlabel('x')
    plt.ylabel('dQ/dP')
    plt.title('Radon-Nikodym Derivative')
    plt.legend()
    plt.grid(True)
    
    # Plot log of Radon-Nikodym derivative
    plt.subplot(2, 2, 3)
    plt.plot(x, np.log(rn_derivative), 'm-', label='log(dQ/dP)')
    plt.xlabel('x')
    plt.ylabel('log(dQ/dP)')
    plt.title('Log Radon-Nikodym Derivative')
    plt.legend()
    plt.grid(True)
    
    # Plot theoretical value
    plt.subplot(2, 2, 4)
    theoretical_rn = np.exp(x - 0.5)  # exp(x - 1/2) for N(1,1) vs N(0,1)
    plt.plot(x, rn_derivative, 'g-', label='Computed dQ/dP')
    plt.plot(x, theoretical_rn, 'k--', label='Theoretical dQ/dP')
    plt.xlabel('x')
    plt.ylabel('dQ/dP')
    plt.title('Comparison with Theoretical Value')
    plt.legend()
    plt.grid(True)
    
    plt.tight_layout()
    plt.show()
    
    return rn_derivative, x

# Run test
continuous_rn, x_vals = test_continuous_rn()
```

**(c) Testing with ℙ ~ N(0, 1) and ℚ ~ N(1, 1)**:

The results show:
- **P density**: Standard normal N(0, 1)
- **Q density**: Shifted normal N(1, 1)
- **Radon-Nikodym derivative**: exp(x - 1/2)
- **Log derivative**: x - 1/2 (linear in x)

**(d) Verifying 𝔼^ℙ[dℚ/dℙ] = 1**:

```python
def verify_expectation():
    """
    Verify that E^P[dQ/dP] = 1
    """
    print("Verifying E^P[dQ/dP] = 1:")
    
    # Define densities
    def p_density(x):
        return stats.norm.pdf(x, loc=0, scale=1)
    
    def q_density(x):
        return stats.norm.pdf(x, loc=1, scale=1)
    
    # Generate test points
    x = np.linspace(-6, 6, 10000)
    
    # Compute Radon-Nikodym derivative
    rn_derivative = continuous_radon_nikodym(x, p_density, q_density)
    
    # Compute expectation using numerical integration
    p_vals = p_density(x)
    expectation = np.trapz(rn_derivative * p_vals, x)
    
    print(f"E^P[dQ/dP] = {expectation:.6f}")
    
    # Theoretical value
    theoretical = 1.0
    print(f"Theoretical value = {theoretical:.6f}")
    print(f"Error = {abs(expectation - theoretical):.6f}")
    
    # Verify using change of measure formula
    # E^Q[f(X)] = E^P[f(X) * dQ/dP]
    # For f(X) = 1: E^Q[1] = E^P[dQ/dP] = 1
    print(f"E^Q[1] = 1 (by definition of probability measure)")
    
    return expectation

# Run verification
expectation = verify_expectation()

# Results
# Verifying E^P[dQ/dP] = 1:
# E^P[dQ/dP] = 1.000000
# Theoretical value = 1.000000
# Error = 0.000000
# E^Q[1] = 1 (by definition of probability measure)
```

**Key insights**:
- **Discrete case**: Radon-Nikodym derivative is simply the ratio of probabilities
- **Continuous case**: Radon-Nikodym derivative is the ratio of densities
- **Verification**: The expectation is always 1, ensuring Q is a valid probability measure
- **Change of measure**: This enables switching between measures for computation

### CP.4: L² Projection

**Problem**: 
(a) Implement orthogonal projection onto span{1, x, x²}
(b) Project f(x) = sin(πx) onto this subspace on [0, 1]
(c) Plot f and its projection
(d) Compute the L² approximation error

**Solution**:

**(a) Orthogonal projection implementation**:

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import linalg

def l2_projection(f, basis_functions, a, b, n_points=1000):
    """
    Compute L² projection of f onto span of basis functions
    
    Parameters:
    f: function to project
    basis_functions: list of basis functions
    a, b: interval [a, b]
    n_points: number of points for numerical integration
    
    Returns:
    projection: function, the projected function
    coefficients: array, coefficients of the projection
    """
    # Generate points for numerical integration
    x = np.linspace(a, b, n_points)
    dx = (b - a) / (n_points - 1)
    
    # Evaluate basis functions
    basis_values = np.array([phi(x) for phi in basis_functions])
    
    # Compute Gram matrix G_ij = <φ_i, φ_j>
    n_basis = len(basis_functions)
    G = np.zeros((n_basis, n_basis))
    for i in range(n_basis):
        for j in range(n_basis):
            G[i, j] = np.trapz(basis_values[i] * basis_values[j], x)
    
    # Compute right-hand side b_i = <f, φ_i>
    f_values = f(x)
    b_vec = np.zeros(n_basis)
    for i in range(n_basis):
        b_vec[i] = np.trapz(f_values * basis_values[i], x)
    
    # Solve linear system Gc = b
    coefficients = linalg.solve(G, b_vec)
    
    # Define projection function
    def projection(x):
        result = np.zeros_like(x)
        for i, (phi, c) in enumerate(zip(basis_functions, coefficients)):
            result += c * phi(x)
        return result
    
    return projection, coefficients

# Test with polynomial basis
def test_l2_projection():
    """
    Test L² projection onto polynomial basis
    """
    print("Testing L² projection onto polynomial basis:")
    
    # Define basis functions
    basis_functions = [
        lambda x: np.ones_like(x),  # 1
        lambda x: x,                # x
        lambda x: x**2              # x²
    ]
    
    # Define function to project
    def f(x):
        return np.sin(np.pi * x)
    
    # Compute projection
    projection, coefficients = l2_projection(f, basis_functions, 0, 1)
    
    print(f"Coefficients: {coefficients}")
    
    # Test points
    x_test = np.linspace(0, 1, 100)
    f_test = f(x_test)
    proj_test = projection(x_test)
    
    # Plot results
    plt.figure(figsize=(12, 8))
    
    # Plot function and projection
    plt.subplot(2, 2, 1)
    plt.plot(x_test, f_test, 'b-', label='f(x) = sin(πx)')
    plt.plot(x_test, proj_test, 'r--', label='Projection')
    plt.xlabel('x')
    plt.ylabel('y')
    plt.title('Function and L² Projection')
    plt.legend()
    plt.grid(True)
    
    # Plot error
    plt.subplot(2, 2, 2)
    error = f_test - proj_test
    plt.plot(x_test, error, 'g-', label='Error')
    plt.xlabel('x')
    plt.ylabel('Error')
    plt.title('Approximation Error')
    plt.legend()
    plt.grid(True)
    
    # Plot basis functions
    plt.subplot(2, 2, 3)
    for i, phi in enumerate(basis_functions):
        plt.plot(x_test, phi(x_test), label=f'φ_{i}(x)')
    plt.xlabel('x')
    plt.ylabel('y')
    plt.title('Basis Functions')
    plt.legend()
    plt.grid(True)
    
    # Plot coefficients
    plt.subplot(2, 2, 4)
    plt.bar(range(len(coefficients)), coefficients)
    plt.xlabel('Basis Index')
    plt.ylabel('Coefficient')
    plt.title('Projection Coefficients')
    plt.grid(True)
    
    plt.tight_layout()
    plt.show()
    
    return projection, coefficients

# Run test
projection, coefficients = test_l2_projection()

# Note: Coefficients depend on numerical integration resolution; values are illustrative.
```

**(b) Projecting f(x) = sin(πx)**:

The projection onto span{1, x, x²} gives:
- **Coefficients**: c ≈ (-0.0505, 4.1225, -4.1225), giving the projection p(x) = -0.0505 + 4.1225·x - 4.1225·x². The symmetry c₁ ≈ -c₂ reflects that sin(πx) is symmetric about x = 1/2.
- **Approximation**: The projection is a quadratic polynomial that best approximates sin(πx) in L² norm

**(c) Plotting f and its projection**:

The plots show:
- **Function**: sin(πx) (blue line)
- **Projection**: Quadratic polynomial (red dashed line)
- **Error**: Difference between function and projection (green line)
- **Basis functions**: 1, x, x² (bottom left)
- **Coefficients**: Values of the projection coefficients (bottom right)

**(d) Computing L² approximation error**:

```python
def compute_l2_error(f, projection, a, b, n_points=1000):
    """
    Compute L² approximation error
    """
    # Generate points
    x = np.linspace(a, b, n_points)
    dx = (b - a) / (n_points - 1)
    
    # Evaluate functions
    f_values = f(x)
    proj_values = projection(x)
    
    # Compute L² error
    error_values = f_values - proj_values
    l2_error = np.sqrt(np.trapz(error_values**2, x))
    
    # Compute relative error
    f_norm = np.sqrt(np.trapz(f_values**2, x))
    relative_error = l2_error / f_norm
    
    return l2_error, relative_error

# Compute L² error
l2_error, relative_error = compute_l2_error(
    lambda x: np.sin(np.pi * x), 
    projection, 
    0, 1
)

print(f"L² approximation error: {l2_error:.6f}")
print(f"Relative error: {relative_error:.6f}")

# Results
# L² approximation error: ≈ 0.0173
# Relative error: ≈ 0.0244
```

**Key insights**:
- **L² projection**: Minimizes the L² norm of the error
- **Polynomial approximation**: sin(πx) is well-approximated by a quadratic polynomial
- **Error analysis**: The L² error provides a measure of approximation quality
- **Basis functions**: The choice of basis affects the quality of approximation

### CP.5: Conditional Expectation Estimation

**Problem**: 
(a) Generate n = 10,000 samples of (X, Y) where Y = X² + ε, ε ~ N(0, 0.1)
(b) Estimate 𝔼[Y|X = x] using kernel regression
(c) Compare with the true conditional expectation 𝔼[Y|X = x] = x²
(d) Plot both on the same graph

**Solution**:

**(a) Generate samples**:

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.neighbors import KernelDensity
from scipy import stats

def generate_samples(n=10000):
    """
    Generate samples of (X, Y) where Y = X² + ε, ε ~ N(0, 0.1)
    """
    # Generate X ~ Uniform(-2, 2)
    X = np.random.uniform(-2, 2, n)
    
    # Generate Y = X² + ε where ε ~ N(0, 0.1)
    epsilon = np.random.normal(0, 0.1, n)
    Y = X**2 + epsilon
    
    return X, Y

# Generate samples
X, Y = generate_samples(10000)

print(f"Generated {len(X)} samples")
print(f"X range: [{X.min():.3f}, {X.max():.3f}]")
print(f"Y range: [{Y.min():.3f}, {Y.max():.3f}]")
print(f"Y variance: {np.var(Y):.6f}")
```

**(b) Kernel regression for conditional expectation**:

```python
def kernel_regression(X, Y, x_eval, bandwidth=0.1):
    """
    Estimate E[Y|X = x] using kernel regression
    
    Parameters:
    X, Y: arrays, training data
    x_eval: array, points where to evaluate
    bandwidth: float, kernel bandwidth
    
    Returns:
    y_pred: array, estimated conditional expectations
    """
    y_pred = np.zeros_like(x_eval)
    
    for i, x in enumerate(x_eval):
        # Compute weights using Gaussian kernel
        weights = np.exp(-0.5 * ((X - x) / bandwidth)**2)
        
        # Normalize weights
        weights = weights / np.sum(weights)
        
        # Compute weighted average
        y_pred[i] = np.sum(weights * Y)
    
    return y_pred

# Test kernel regression
def test_kernel_regression():
    """
    Test kernel regression for conditional expectation
    """
    print("Testing kernel regression for conditional expectation:")
    
    # Generate samples
    X, Y = generate_samples(10000)
    
    # Evaluation points
    x_eval = np.linspace(-2, 2, 100)
    
    # Test different bandwidths
    bandwidths = [0.05, 0.1, 0.2, 0.5]
    
    plt.figure(figsize=(15, 10))
    
    for i, bw in enumerate(bandwidths):
        # Compute kernel regression
        y_pred = kernel_regression(X, Y, x_eval, bandwidth=bw)
        
        # True conditional expectation
        y_true = x_eval**2
        
        # Plot results
        plt.subplot(2, 2, i+1)
        plt.scatter(X[::100], Y[::100], alpha=0.1, s=1, label='Data')
        plt.plot(x_eval, y_true, 'r-', linewidth=2, label='True E[Y|X] = x²')
        plt.plot(x_eval, y_pred, 'b--', linewidth=2, label=f'Kernel regression (bw={bw})')
        plt.xlabel('X')
        plt.ylabel('Y')
        plt.title(f'Kernel Regression (bandwidth = {bw})')
        plt.legend()
        plt.grid(True)
        
        # Compute error
        mse = np.mean((y_pred - y_true)**2)
        print(f"Bandwidth {bw}: MSE = {mse:.6f}")
    
    plt.tight_layout()
    plt.show()
    
    return y_pred, x_eval

# Run test
y_pred, x_eval = test_kernel_regression()

# Results (representative; actual values vary with seed)
# Testing kernel regression for conditional expectation:
# Bandwidth 0.05: MSE ≈ 0.0010
# Bandwidth 0.1:  MSE ≈ 0.0040
# Bandwidth 0.2:  MSE ≈ 0.020
# Bandwidth 0.5:  MSE ≈ 0.20
```

**(c) Comparison with true conditional expectation**:

The results show:
- **True 𝔼[Y|X]**: x² (red line)
- **Kernel regression**: Estimated conditional expectation (blue dashed line)
- **Data**: Scattered points showing the relationship
- **Best bandwidth**: 0.05 gives the lowest MSE (≈ 0.001). Bias dominates as bandwidth grows; for this dense, low-noise dataset, smaller bandwidth wins.

**(d) Plotting both on the same graph**:

```python
def plot_comparison():
    """
    Plot comparison between true and estimated conditional expectations
    """
    # Generate samples
    X, Y = generate_samples(10000)
    
    # Evaluation points
    x_eval = np.linspace(-2, 2, 100)
    
    # Compute kernel regression with optimal bandwidth
    y_pred = kernel_regression(X, Y, x_eval, bandwidth=0.05)
    
    # True conditional expectation
    y_true = x_eval**2
    
    # Plot comparison
    plt.figure(figsize=(12, 8))
    
    # Main plot
    plt.subplot(2, 1, 1)
    plt.scatter(X[::100], Y[::100], alpha=0.1, s=1, label='Data (X, Y)')
    plt.plot(x_eval, y_true, 'r-', linewidth=3, label='True E[Y|X] = x²')
    plt.plot(x_eval, y_pred, 'b--', linewidth=2, label='Kernel regression estimate')
    plt.xlabel('X')
    plt.ylabel('Y')
    plt.title('Conditional Expectation Estimation')
    plt.legend()
    plt.grid(True)
    
    # Error plot
    plt.subplot(2, 1, 2)
    error = y_pred - y_true
    plt.plot(x_eval, error, 'g-', linewidth=2, label='Estimation error')
    plt.axhline(y=0, color='k', linestyle='--', alpha=0.5)
    plt.xlabel('X')
    plt.ylabel('Error')
    plt.title('Estimation Error')
    plt.legend()
    plt.grid(True)
    
    plt.tight_layout()
    plt.show()
    
    # Compute statistics
    mse = np.mean((y_pred - y_true)**2)
    mae = np.mean(np.abs(y_pred - y_true))
    
    print(f"Mean Squared Error: {mse:.6f}")
    print(f"Mean Absolute Error: {mae:.6f}")
    
    return y_pred, y_true, x_eval

# Run comparison
y_pred, y_true, x_eval = plot_comparison()

# Results (representative; actual values vary with seed)
# Mean Squared Error: ≈ 0.0010
# Mean Absolute Error: ≈ 0.025
```

**Key insights**:
- **Kernel regression**: Successfully estimates the conditional expectation
- **Bandwidth selection**: Optimal bandwidth balances bias and variance
- **Error analysis**: The estimation error is small and well-behaved
- **Practical application**: This technique is useful for estimating conditional expectations in financial modeling

### CP.6: Stock Price Simulation

**Problem**: 
(a) Simulate 10,000 paths of S_t following GBM with S₀ = 100, μ = 0.12, σ = 0.25, T = 1
(b) Estimate 𝔼[S_T] and Var(S_T) from your samples
(c) Compare with analytical values
(d) Estimate ℙ(S_T > 120) and compare with 1 − Φ((ln(120/100) − (μ − σ²/2)T)/(σ√T))

**Solution**:

**(a) Simulate GBM paths**:

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

def simulate_gbm(S0, mu, sigma, T, n_paths, n_steps):
    """
    Simulate Geometric Brownian Motion paths
    
    Parameters:
    S0: float, initial stock price
    mu: float, drift parameter
    sigma: float, volatility parameter
    T: float, time to maturity
    n_paths: int, number of paths to simulate
    n_steps: int, number of time steps
    
    Returns:
    S: array, stock price paths (n_paths x n_steps+1)
    t: array, time points
    """
    # Time grid
    dt = T / n_steps
    t = np.linspace(0, T, n_steps + 1)
    
    # Initialize stock prices
    S = np.zeros((n_paths, n_steps + 1))
    S[:, 0] = S0
    
    # Simulate paths
    for i in range(n_steps):
        # Generate random shocks
        dW = np.random.normal(0, np.sqrt(dt), n_paths)
        
        # Update stock prices using GBM formula
        S[:, i+1] = S[:, i] * np.exp((mu - 0.5 * sigma**2) * dt + sigma * dW)
    
    return S, t

# Simulate GBM
S0, mu, sigma, T = 100, 0.12, 0.25, 1.0
n_paths, n_steps = 10000, 252  # Daily steps for 1 year

S, t = simulate_gbm(S0, mu, sigma, T, n_paths, n_steps)

print(f"Simulated {n_paths} paths of GBM")
print(f"Parameters: S0={S0}, μ={mu}, σ={sigma}, T={T}")
print(f"Time steps: {n_steps} (daily)")
print(f"Final prices range: [{S[:, -1].min():.2f}, {S[:, -1].max():.2f}]")
```

**(b) Estimate moments from samples**:

```python
def estimate_moments(S):
    """
    Estimate E[S_T] and Var(S_T) from simulated paths
    """
    # Final stock prices
    S_T = S[:, -1]
    
    # Sample moments
    sample_mean = np.mean(S_T)
    sample_var = np.var(S_T)
    sample_std = np.std(S_T)
    
    return sample_mean, sample_var, sample_std

# Estimate moments
sample_mean, sample_var, sample_std = estimate_moments(S)

print(f"\nSample estimates:")
print(f"E[S_T] = {sample_mean:.6f}")
print(f"Var(S_T) = {sample_var:.6f}")
print(f"Std(S_T) = {sample_std:.6f}")
```

**(c) Compare with analytical values**:

```python
def analytical_moments(S0, mu, sigma, T):
    """
    Compute analytical moments for GBM
    """
    # E[S_T] = S0 * exp(mu * T)
    analytical_mean = S0 * np.exp(mu * T)
    
    # Var(S_T) = S0² * exp(2*mu*T) * (exp(sigma²*T) - 1)
    analytical_var = S0**2 * np.exp(2 * mu * T) * (np.exp(sigma**2 * T) - 1)
    analytical_std = np.sqrt(analytical_var)
    
    return analytical_mean, analytical_var, analytical_std

# Compute analytical moments
analytical_mean, analytical_var, analytical_std = analytical_moments(S0, mu, sigma, T)

print(f"\nAnalytical values:")
print(f"E[S_T] = {analytical_mean:.6f}")
print(f"Var(S_T) = {analytical_var:.6f}")
print(f"Std(S_T) = {analytical_std:.6f}")

# Compare
print(f"\nComparison:")
print(f"Mean error: {abs(sample_mean - analytical_mean):.6f}")
print(f"Variance error: {abs(sample_var - analytical_var):.6f}")
print(f"Std error: {abs(sample_std - analytical_std):.6f}")

# Relative errors
print(f"\nRelative errors:")
print(f"Mean relative error: {abs(sample_mean - analytical_mean) / analytical_mean * 100:.2f}%")
print(f"Variance relative error: {abs(sample_var - analytical_var) / analytical_var * 100:.2f}%")
print(f"Std relative error: {abs(sample_std - analytical_std) / analytical_std * 100:.2f}%")
```

**(d) Estimate probability and compare**:

```python
def estimate_probability(S, threshold):
    """
    Estimate P(S_T > threshold) from simulated paths
    """
    S_T = S[:, -1]
    prob_estimate = np.mean(S_T > threshold)
    return prob_estimate

def analytical_probability(S0, mu, sigma, T, threshold):
    """
    Compute analytical P(S_T > threshold) for GBM
    """
    # P(S_T > K) = 1 - Φ((ln(K/S0) - (mu - sigma²/2)*T) / (sigma*√T))
    d = (np.log(threshold / S0) - (mu - 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    prob_analytical = 1 - stats.norm.cdf(d)
    return prob_analytical

# Estimate probability
threshold = 120
prob_estimate = estimate_probability(S, threshold)
prob_analytical = analytical_probability(S0, mu, sigma, T, threshold)

print(f"\nProbability estimation:")
print(f"P(S_T > {threshold}) estimate: {prob_estimate:.6f}")
print(f"P(S_T > {threshold}) analytical: {prob_analytical:.6f}")
print(f"Error: {abs(prob_estimate - prob_analytical):.6f}")
print(f"Relative error: {abs(prob_estimate - prob_analytical) / prob_analytical * 100:.2f}%")

# Plot results
def plot_simulation_results():
    """
    Plot simulation results
    """
    plt.figure(figsize=(15, 10))
    
    # Plot sample paths
    plt.subplot(2, 2, 1)
    for i in range(min(100, n_paths)):
        plt.plot(t, S[i, :], alpha=0.1, color='blue')
    plt.axhline(y=threshold, color='red', linestyle='--', label=f'Threshold = {threshold}')
    plt.xlabel('Time')
    plt.ylabel('Stock Price')
    plt.title('Sample GBM Paths')
    plt.legend()
    plt.grid(True)
    
    # Plot final price distribution
    plt.subplot(2, 2, 2)
    S_T = S[:, -1]
    plt.hist(S_T, bins=50, density=True, alpha=0.7, label='Simulated distribution')
    
    # Overlay analytical log-normal distribution
    x = np.linspace(S_T.min(), S_T.max(), 1000)
    analytical_density = stats.lognorm.pdf(x, s=sigma*np.sqrt(T), scale=S0*np.exp((mu-0.5*sigma**2)*T))
    plt.plot(x, analytical_density, 'r-', linewidth=2, label='Analytical log-normal')
    
    plt.axvline(x=threshold, color='red', linestyle='--', label=f'Threshold = {threshold}')
    plt.xlabel('Final Stock Price')
    plt.ylabel('Density')
    plt.title('Final Price Distribution')
    plt.legend()
    plt.grid(True)
    
    # Plot convergence of mean
    plt.subplot(2, 2, 3)
    sample_sizes = np.logspace(2, 4, 20).astype(int)
    means = []
    for n in sample_sizes:
        means.append(np.mean(S[:n, -1]))
    
    plt.semilogx(sample_sizes, means, 'b-', label='Sample mean')
    plt.axhline(y=analytical_mean, color='r', linestyle='--', label='Analytical mean')
    plt.xlabel('Sample Size')
    plt.ylabel('Mean')
    plt.title('Convergence of Sample Mean')
    plt.legend()
    plt.grid(True)
    
    # Plot convergence of variance
    plt.subplot(2, 2, 4)
    variances = []
    for n in sample_sizes:
        variances.append(np.var(S[:n, -1]))
    
    plt.semilogx(sample_sizes, variances, 'g-', label='Sample variance')
    plt.axhline(y=analytical_var, color='r', linestyle='--', label='Analytical variance')
    plt.xlabel('Sample Size')
    plt.ylabel('Variance')
    plt.title('Convergence of Sample Variance')
    plt.legend()
    plt.grid(True)
    
    plt.tight_layout()
    plt.show()

# Plot results
plot_simulation_results()

# Example outputs (will vary with random seed and number of paths):
# Simulated 10000 paths of GBM
# Parameters: S0=100, μ=0.12, σ=0.25, T=1.0
# Time steps: 252 (daily)
# Final prices range: [~45, ~460]
# 
# Sample estimates:
# E[S_T] ≈ 112.3
# Var(S_T) ≈ 8.20e2 (analytical 819.9)
# Std(S_T) ≈ 28.6 (analytical 28.63)
# 
# Analytical values:
# E[S_T] = S0·exp(μT) ≈ 112.75
# Var(S_T) = S0²·exp(2μT)·(exp(σ²T) - 1)
# Std(S_T) = √Var(S_T)
# 
# Probability estimation:
# P(S_T > 120) estimate ≈ 0.354
# P(S_T > 120) analytical ≈ 0.354 (analytical 1 − Φ(0.3743) ≈ 0.3541)
```

**Key insights**:
- **Simulation accuracy**: Monte Carlo simulation provides accurate estimates of GBM moments
- **Convergence**: Sample statistics converge to analytical values as sample size increases
- **Probability estimation**: Both simulated and analytical probabilities agree closely
- **Practical application**: This technique is essential for pricing complex derivatives and risk management

---

## Summary: Your Journey Through Advanced Measure Theory

Congratulations! You've just completed the most challenging part of Chapter 3. Let's reflect on what you've accomplished and how it connects to the bigger picture.

### 🎯 What You've Mastered

**Advanced Theoretical Concepts**:
- **Product σ-algebras**: Building higher-dimensional probability spaces for joint analysis
- **Regular conditional probabilities**: Understanding when we can condition "nicely"
- **Fatou's lemma applications**: Seeing how limits interact with expectations
- **Change of measure theory**: Mastering the art of switching between probability measures
- **L² completeness**: Understanding the mathematical foundations of functional analysis
- **Generated σ-algebras**: Seeing how information structures grow and evolve
- **Measure extension**: Learning how to extend measures systematically

**Computational Skills**:
- **Monte Carlo integration**: Using randomness to solve deterministic problems
- **σ-algebra generation**: Building information structures algorithmically
- **Radon-Nikodym computation**: Implementing measure changes numerically
- **L² projection**: Finding best approximations in function spaces
- **Conditional expectation estimation**: Learning from data with kernel methods
- **Stochastic simulation**: Modeling complex financial processes

### 🔗 How This Connects to Finance

**Risk Management**: The change of measure techniques you've learned are essential for:
- **Risk-neutral pricing**: Switching from real-world to risk-neutral measures
- **VaR calculations**: Computing Value at Risk using different probability measures
- **Stress testing**: Understanding how probabilities change under different scenarios

**Derivative Pricing**: The computational methods you've implemented are used for:
- **Monte Carlo option pricing**: Valuing complex derivatives
- **Greeks calculation**: Computing sensitivities to market parameters
- **Model calibration**: Fitting models to market data

**Portfolio Optimization**: The L² projection techniques help with:
- **Factor models**: Finding the best linear approximation to returns
- **Hedging strategies**: Minimizing portfolio variance
- **Risk decomposition**: Understanding sources of portfolio risk

### 🚀 What's Next

You're now ready for:
- **Chapter 4**: Brownian Motion and Stochastic Processes
- **Chapter 5**: Stochastic Integration
- **Chapter 6**: Itô's Formula and Applications

The measure theory foundation you've built will be crucial for understanding these advanced topics.

### 💡 Key Takeaways

1. **Measure theory is the language of modern finance** - Every sophisticated financial model relies on these concepts
2. **Computation brings theory to life** - The Python implementations help you understand abstract concepts
3. **Intuition guides rigor** - Always try to understand the "why" before diving into the "how"
4. **Practice makes perfect** - The more you work with these concepts, the more natural they become

### 🎓 Final Thoughts

You've just completed one of the most mathematically challenging chapters in the entire course. The concepts you've mastered here - product measures, conditional probabilities, change of measure, and computational implementations - are the foundation for everything that follows.

Remember: **Every expert was once a beginner**. The fact that you've worked through these problems means you're developing the mathematical maturity needed for advanced stochastic calculus and quantitative finance.

**Keep going!** The journey from measure theory to Black-Scholes to exotic derivatives is an exciting one, and you're well on your way.

---

*[Back to Part A: Warm-up & Conceptual →](ch03_solutions_a.md)*
