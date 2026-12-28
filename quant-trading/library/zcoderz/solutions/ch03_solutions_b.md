# Chapter 3 Solutions: Mathematical Problems

**📖 [← Back to Chapter 3](../chapters/ch03_measure_theory_probability_spaces.md) | [Part A: Warm-up & Conceptual →](ch03_solutions_a.md) | [Part C: Financial Applications →](ch03_solutions_c.md) | [Part D: Advanced & Computational →](ch03_solutions_d.md)**

## Navigation
**Back to Chapter**: [Chapter 3: Measure Theory & Probability Spaces →](../chapters/ch03_measure_theory_probability_spaces.md)
**Part A**: [Warm-up & Conceptual Solutions →](ch03_solutions_a.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 1: σ-Algebra Construction](#exercise-1)
- [Exercise 2: Small σ-Algebras](#exercise-2)
- [Exercise 3: Measurable Functions](#exercise-3)
- [Exercise 4: Composition of Measurable Functions](#exercise-4)
- [Exercise 5: Lebesgue Integration](#exercise-5)
- [Exercise 6: Simple Function Approximation](#exercise-6)
- [Exercise 7: Radon-Nikodym Derivatives](#exercise-7)
- [Exercise 8: L² Projections](#exercise-8)
- [Exercise 9: σ-Algebra Properties](#exercise-9)
- [Exercise 10: Measurable Function Sums](#exercise-10)
- [Exercise 11: Dominated Convergence](#exercise-11)
- [Exercise 12: Indicator Functions](#exercise-12)

---


# Part B: Mathematical Problems (Core Skills)

Welcome to the mathematical heart of measure theory! These problems are where abstract theory meets concrete computation. Don't worry if measure theory felt abstract in the chapter—these exercises will ground everything in specific examples you can touch and feel.

**🎯 Learning Goals:**
- Master σ-algebra construction and verification (the "information structures" of probability)
- Understand measurable functions through examples (what makes a function "integrable")
<a id="exercise-1"></a>
- Build intuition for Lebesgue integration (modern integration theory)
- Connect abstract theory to financial applications (why traders care about measure theory)

**💡 Study Strategy:**
- **First pass**: Read the intuition sections—understand *why* before *how*
- **Second pass**: Work through calculations step-by-step with pencil and paper
- **Third pass**: Focus on the "Key insight" boxes—these are the takeaways
- **Visual learners**: Draw Venn diagrams for σ-algebras, sketch functions
- **Connect everything**: Each concept links to probability and finance—make these connections explicit

**⚠️ Common Student Struggles:**
- Mixing up unions and intersections (draw pictures!)
- Forgetting that σ-algebras are *collections of sets*, not just sets
- Skipping verification steps (they're where the learning happens!)
- Not seeing why this matters for finance (read the application boxes!)

## Mathematical Problems (M.1-M.12)

### M.1: σ-Algebra Construction

**🎯 What we're learning**: How to build the smallest σ-algebra containing a given collection of sets. This is the foundation of "information structures" in probability—it tells us what events we can observe and what we can't.

**Problem**: Let Ω = {1, 2, 3, 4, 5, 6} and 𝒜 = {{1, 2}, {3, 4}, {5, 6}}. 
(a) Find σ(𝒜) by listing all elements
(b) Verify it satisfies all three σ-algebra axioms
(c) How many elements does σ(𝒜) have?

**💡 Intuition First**: Imagine a dice where the numbers are painted in three colors: 1 and 2 are red, 3 and 4 are blue, 5 and 6 are green. You can observe which color comes up, but not the exact number. The σ-algebra σ(𝒜) represents exactly what information you can distinguish: "Did we get red?", "Did we get blue or green?", etc. It contains all possible combinations of color observations, but nothing finer.

**🎯 Why this matters**: In finance, we often have partial information. Maybe you can observe whether a stock price is "low," "medium," or "high," but not the exact price. The σ-algebra captures this information structure—it's what you can *potentially know* given your observations.

**Solution**:

**(a) Finding σ(𝒜) - Step by Step**:

**Starting point**: 𝒜 = {{1, 2}, {3, 4}, {5, 6}}

**🔍 Step 1: Include the "trivial" sets**
Every σ-algebra must contain:
- The empty set: ∅
- The whole space: Ω = {1, 2, 3, 4, 5, 6}

**🔍 Step 2: Include all complements**
For each set in 𝒜, we need its complement:
- {1, 2}^c = {3, 4, 5, 6} (everything except 1 and 2)
- {3, 4}^c = {1, 2, 5, 6} (everything except 3 and 4)
- {5, 6}^c = {1, 2, 3, 4} (everything except 5 and 6)

**🔍 Step 3: Include all unions**
We need unions of any number of sets from our collection:
- {1, 2} ∪ {3, 4} = {1, 2, 3, 4} (first two groups)
- {1, 2} ∪ {5, 6} = {1, 2, 5, 6} (first and third groups)
- {3, 4} ∪ {5, 6} = {3, 4, 5, 6} (last two groups)
- {1, 2} ∪ {3, 4} ∪ {5, 6} = {1, 2, 3, 4, 5, 6} = Ω (all groups - already included)

**🔍 Step 4: Include all intersections**
- {1, 2} ∩ {3, 4} = ∅ (no overlap - already included)
- {1, 2} ∩ {5, 6} = ∅ (no overlap - already included)
- {3, 4} ∩ {5, 6} = ∅ (no overlap - already included)

**🔍 Step 5: Include unions of complements**
- {3, 4, 5, 6} ∪ {1, 2, 5, 6} = {1, 2, 3, 4, 5, 6} = Ω
- {3, 4, 5, 6} ∪ {1, 2, 3, 4} = {1, 2, 3, 4, 5, 6} = Ω
- {1, 2, 5, 6} ∪ {1, 2, 3, 4} = {1, 2, 3, 4, 5, 6} = Ω

**🔍 Step 6: Include intersections of complements**
- {3, 4, 5, 6} ∩ {1, 2, 5, 6} = {5, 6} (only 5 and 6 are in both)
- {3, 4, 5, 6} ∩ {1, 2, 3, 4} = {3, 4} (only 3 and 4 are in both)
- {1, 2, 5, 6} ∩ {1, 2, 3, 4} = {1, 2} (only 1 and 2 are in both)

**🔍 Step 7: Check for any remaining combinations**
- {1, 2} ∪ {1, 2, 5, 6} = {1, 2, 5, 6} (already included)
- {1, 2} ∪ {1, 2, 3, 4} = {1, 2, 3, 4} (already included)
- All other combinations give us sets we already have

**✅ Final result**:
σ(𝒜) = {∅, {1, 2}, {3, 4}, {5, 6}, {1, 2, 3, 4}, {1, 2, 5, 6}, {3, 4, 5, 6}, {1, 2, 3, 4, 5, 6}}

**(b) Verification of σ-algebra axioms**:

**🎯 Why verify?** We need to make sure our collection really is a σ-algebra by checking all three requirements.

**✅ Axiom 1: Contains the whole space**
- Ω ∈ σ(𝒜): ✓ {1, 2, 3, 4, 5, 6} ∈ σ(𝒜)

**✅ Axiom 2: Closed under complements**
For any A ∈ σ(𝒜), we need A^c ∈ σ(𝒜):
- ∅^c = {1, 2, 3, 4, 5, 6} ∈ σ(𝒜) ✓
- {1, 2}^c = {3, 4, 5, 6} ∈ σ(𝒜) ✓
- {3, 4}^c = {1, 2, 5, 6} ∈ σ(𝒜) ✓
- {5, 6}^c = {1, 2, 3, 4} ∈ σ(𝒜) ✓
- {1, 2, 3, 4}^c = {5, 6} ∈ σ(𝒜) ✓
- {1, 2, 5, 6}^c = {3, 4} ∈ σ(𝒜) ✓
- {3, 4, 5, 6}^c = {1, 2} ∈ σ(𝒜) ✓
- {1, 2, 3, 4, 5, 6}^c = ∅ ∈ σ(𝒜) ✓

**✅ Axiom 3: Closed under countable unions**
For any sequence A₁, A₂, ... ∈ σ(𝒜), we need ∪_{i=1}^∞ A_i ∈ σ(𝒜):
- Since σ(𝒜) is finite, any countable union reduces to a finite union
- Finite unions of sets in σ(𝒜) are in σ(𝒜) by construction ✓

**(c) Number of elements**:

σ(𝒜) has **8 elements** = 2³:
1. ∅ (the empty set—"nothing happened")
2. {1, 2} (first group—"red die face")
3. {3, 4} (second group—"blue die face")
<a id="exercise-2"></a>
4. {5, 6} (third group—"green die face")
5. {1, 2, 3, 4} (first two groups—"red or blue")
6. {1, 2, 5, 6} (first and third groups—"red or green")
7. {3, 4, 5, 6} (last two groups—"blue or green")
8. {1, 2, 3, 4, 5, 6} (all groups—"something happened")

**🎯 Key insight**: Notice the pattern: 2³ = 8 elements because we have 3 "generating sets" and can form all possible unions. This is analogous to having 3 binary digits—each can be "in" or "out"—giving 2³ combinations. This σ-algebra represents information about which "color" occurred, but not the exact number.

**💡 Expert insight**: The size of σ(𝒜) follows a pattern: if 𝒜 consists of n disjoint sets that partition Ω, then σ(𝒜) has exactly 2ⁿ elements. This connects to information theory—you have n "bits" of information.

**⚠️ Common mistake**: Students often forget to include complements or forget that ∅ and Ω must be in every σ-algebra. Always check these first!

**🎯 Financial application with numbers**: Suppose TSLA stock is currently at USD 250:
- 𝒜 = {{low: USD 0-USD 200}, {medium: USD 200-USD 300}, {high: USD 300+}}
- You can observe which range TSLA is in, but not the exact price
- σ(𝒜) contains all events you can determine: "low or medium," "not high," etc.
- Options markets often have this partial information—you know if price crossed a barrier, but not the exact path

### M.2: Small σ-Algebras

**🎯 What we're learning**: How to build σ-algebras from minimal information. This is the *simplest* non-trivial σ-algebra—when you can only answer one yes/no question.

**Problem**: For Ω = {a, b, c, d}, find the σ-algebra generated by the single set {a, b}.

**💡 Intuition First**: Imagine you have four stocks {a, b, c, d} but can only observe whether they're in a particular portfolio {a, b} or not. That's it—one binary observation. The σ-algebra σ({{a, b}}) represents all the events you can determine from this single piece of information: "Is the outcome in {a, b}?" Everything else follows from this one question.

**🔍 Think first**: Before looking at the solution, pause. If you can only observe whether an outcome is in {a, b} or not, what other events can you determine? The answer might surprise you—there are only 4 possibilities!

**Solution**:

**Starting point**: 𝒜 = {{a, b}} (we can only observe whether the outcome is in this set)

**🔍 Step 1: Include the "trivial" sets**
Every σ-algebra must contain:
- The empty set: ∅
- The whole space: Ω = {a, b, c, d}

**🔍 Step 2: Include all complements**
For the single set in 𝒜, we need its complement:
- {a, b}^c = {c, d} (everything except a and b)

**🔍 Step 3: Include all unions**
We need unions of any number of sets from our collection:
- {a, b} ∪ {c, d} = {a, b, c, d} = Ω (both groups - already included)

**🔍 Step 4: Include all intersections**
- {a, b} ∩ {c, d} = ∅ (no overlap - already included)

**🔍 Step 5: Check for any remaining combinations**
- All other combinations give us sets we already have

**✅ Final result**:
σ({{a, b}}) = {∅, {a, b}, {c, d}, {a, b, c, d}}

**🔍 Verification - Let's double-check our work**:

**✅ Axiom 1: Contains the whole space**
- Ω ∈ σ({{a, b}}): ✓ {a, b, c, d} ∈ σ({{a, b}})

**✅ Axiom 2: Closed under complements**
For any A ∈ σ({{a, b}}), we need A^c ∈ σ({{a, b}}):
- ∅^c = {a, b, c, d} ∈ σ({{a, b}}) ✓
- {a, b}^c = {c, d} ∈ σ({{a, b}}) ✓
- {c, d}^c = {a, b} ∈ σ({{a, b}}) ✓
- {a, b, c, d}^c = ∅ ∈ σ({{a, b}}) ✓

**✅ Axiom 3: Closed under unions**
All possible unions are already included:
- ∅ ∪ {a, b} = {a, b} ✓
- ∅ ∪ {c, d} = {c, d} ✓
- {a, b} ∪ {c, d} = {a, b, c, d} ✓
- And so on... ✓

<a id="exercise-3"></a>
**🎯 Key insight**: This σ-algebra has exactly **4 elements** = 2². A single yes/no question partitions Ω into 2 atoms ({a, b} and {c, d}); a partition with m atoms yields 2^m sets. Compared to M.1's 3-atom partition (2³ = 8), here m = 2, giving 2² = 4. This is the *minimum* size for a non-trivial σ-algebra—you need at least one proper subset besides ∅ and Ω.

**💡 The binary structure**: Notice that this is like a partition of Ω into two pieces: {a, b} and {c, d}. You can think of it as a binary random variable with two possible "states." Every element of Ω is assigned to one state or the other, and the σ-algebra captures all possible observations about which state occurred.

**⚠️ Common mistake**: Students sometimes think σ({{a, b}}) = {{a, b}} and forget to include ∅, Ω, and the complement. Remember: a σ-algebra is always *closed* under complements and unions—you can't have just one set!

**🎯 Financial application with numbers**: Consider a digital (binary) option on SPY:
- SPY at 450, strike K = 450
- Payoff: USD 100 if SPY ≥ 450 at expiry, 0 otherwise
- Information structure: σ({{SPY ≥ 450}}) has 4 elements
  - ∅ (impossible event)
  - {SPY ≥ 450} (in the money)
  - {SPY < 450} (out of the money)
  - Ω (certain event)
- The option payoff depends *only* on which of these two middle sets occurs—this is the minimal information needed to price the digital option!

**🔗 Connection to filtrations**: In continuous time, we'll see sequences of such σ-algebras growing over time—ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ ⊆ ... This represents information accumulation. Here, we're seeing the simplest possible "snapshot" at one point in time.

### M.3: Measurable Functions

**🎯 What we're learning**: How to verify that a function is measurable—the key property that allows us to integrate it and take expectations.

**Problem**: Let f(x) = |x| on ℝ with Borel σ-algebra. 
(a) Show f is measurable by verifying {f ≤ a} ∈ ℬ(ℝ) for all a ∈ ℝ
(b) Compute f⁻¹([0, 1])
(c) Compute f⁻¹({0})

**💡 Intuition First**: A function is measurable if you can "observe" its outputs in a meaningful way. Specifically, for any threshold a, the set of inputs giving outputs ≤ a must be a measurable set. Think of it as: "Can I tell whether f(x) ≤ a by looking at measurable properties of x?"

**🔍 Why this matters**: In finance, f(x) = |x| appears when computing absolute returns |S_T - K| or tracking errors. We need to know we can integrate such functions to compute expected payoffs.

**Solution**:

**(a) Showing f is measurable - Step by Step**:

**🎯 The key idea**: A function f is measurable if, for any threshold a, the set of inputs that give outputs ≤ a is measurable.

**What we need to show**: {f ≤ a} = {x ∈ ℝ : |x| ≤ a} ∈ ℬ(ℝ) for all a ∈ ℝ

**🔍 Case 1: a < 0 (negative threshold)**
- {|x| ≤ a} = ∅ (since |x| ≥ 0 always, it can never be ≤ a negative number)
- ∅ ∈ ℬ(ℝ) ✓ (the empty set is always Borel)

**🔍 Case 2: a ≥ 0 (non-negative threshold)**
- {|x| ≤ a} = {x ∈ ℝ : -a ≤ x ≤ a} = [-a, a]
- [-a, a] is a closed interval, hence Borel ✓

**✅ Conclusion**: f(x) = |x| is Borel measurable because all the required sets are Borel.

**(b) Computing f⁻¹([0, 1]) - The preimage of an interval**:

**🎯 What we're finding**: All inputs x such that f(x) falls in the interval [0, 1]

f⁻¹([0, 1]) = {x ∈ ℝ : f(x) ∈ [0, 1]} = {x ∈ ℝ : |x| ∈ [0, 1]}

**🔍 Step-by-step reasoning**:
- We want |x| ∈ [0, 1]
- This means 0 ≤ |x| ≤ 1
- Since |x| ≥ 0 always, we need |x| ≤ 1
- This means -1 ≤ x ≤ 1

**✅ Answer**: f⁻¹([0, 1]) = [-1, 1]

**(c) Computing f⁻¹({0}) - The preimage of a single point**:

**🎯 What we're finding**: All inputs x such that f(x) = 0

f⁻¹({0}) = {x ∈ ℝ : f(x) = 0} = {x ∈ ℝ : |x| = 0}
<a id="exercise-4"></a>

**🔍 Step-by-step reasoning**:
- We want |x| = 0
- The absolute value is 0 only when x = 0
- There's only one such input

**✅ Answer**: f⁻¹({0}) = {0}

**🎯 Key insight**: Continuous functions are always Borel measurable. The preimages of Borel sets under continuous functions are Borel sets—here we got intervals and points, which are clearly Borel.

**⚠️ Common mistake**: Students often try to verify measurability by checking f⁻¹ of every Borel set, which is impossible. The trick: it's sufficient to check sets of the form {x : f(x) ≤ a} for all a ∈ ℝ. These generate all Borel sets!

**🎯 Financial example**: For a straddle option with payoff |S_T - K|:
- If K = 100, we need to integrate |S_T - 100| to compute expected payoff
- f⁻¹([0, 20]) = {S_T : |S_T - 100| ≤ 20} = [80, 120]
- This is the range where the straddle pays between 0 and 20
- Measurability guarantees 𝔼[|S_T - 100|] is well-defined

### M.4: Composition of Measurable Functions

**🎯 What we're learning**: Why composing measurable functions preserves measurability—a crucial property for building complex financial models from simple building blocks.

**Problem**: If f and g are Borel measurable, prove that f ∘ g is Borel measurable.

**💡 Intuition First**: If g converts inputs to outputs measurably, and f converts those outputs measurably, then the composition (g first, then f) should also be measurable. The key insight: (f ∘ g)⁻¹(B) = g⁻¹(f⁻¹(B))—we trace backwards through both functions.

**Solution**:

**🔍 Setup and Goal**:
- f: ℝ → ℝ is Borel measurable (first measuring device)
- g: ℝ → ℝ is Borel measurable (second measuring device)
- We need to show f ∘ g: ℝ → ℝ is Borel measurable (chained device)

**🎯 The key definition**: f ∘ g is Borel measurable if (f ∘ g)⁻¹(B) ∈ ℬ(ℝ) for all B ∈ ℬ(ℝ).

**🔍 Step-by-Step Proof**:

**Step 1: Start with an arbitrary Borel set**
Let B ∈ ℬ(ℝ) be arbitrary. We need to show that (f ∘ g)⁻¹(B) ∈ ℬ(ℝ).

**Step 2: Use the measurability of f**
Since f is Borel measurable, we know that f⁻¹(B) ∈ ℬ(ℝ).
- This means: "The set of inputs to f that give outputs in B is Borel"

**Step 3: Use the measurability of g**
Since g is Borel measurable and f⁻¹(B) ∈ ℬ(ℝ), we have g⁻¹(f⁻¹(B)) ∈ ℬ(ℝ).
- This means: "The set of inputs to g that give outputs in f⁻¹(B) is Borel"

**Step 4: Connect the pieces using composition**
<a id="exercise-5"></a>
By definition of composition:
(f ∘ g)⁻¹(B) = g⁻¹(f⁻¹(B))

**Step 5: Conclude**
Therefore, (f ∘ g)⁻¹(B) ∈ ℬ(ℝ) for any B ∈ ℬ(ℝ).

**✅ Conclusion**: f ∘ g is Borel measurable.

**🎯 Key insight**: Measurability is preserved under composition because preimages compose nicely: (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹. Since measurable functions map measurable sets to measurable sets (backwards via preimages), the composition does too.

**🎯 Financial example**: For an option on realized volatility:
- Let S_t = stock price (measurable stochastic process)
- Let g(S) = log(S) (measurable function)
- Let f(x) = x² (measurable function)
- Then f(g(S_t)) = [log(S_t)]² is measurable
- This appears in computing log-returns and their squares for volatility estimation
- Composition theorem guarantees we can integrate [log(S_T)]² for pricing variance swaps

### M.5: Lebesgue Integration

**🎯 What we're learning**: How Lebesgue integration works from first principles. Unlike Riemann's "vertical slicing," Lebesgue uses "horizontal slicing"—we approximate by function values, not by domain intervals.

**Problem**: For the probability space ([0, 1], ℬ([0, 1]), Lebesgue measure):
(a) Compute ∫₀¹ x² dx using the definition via simple functions
(b) Verify your answer using Riemann integration
(c) Compute ∫₀¹ x³ dx

**💡 Intuition First**: Riemann integration divides the x-axis and asks "What's the height?" Lebesgue divides the y-axis and asks "Where does f take each value?" This makes Lebesgue integration far more powerful for discontinuous functions—exactly what we need for financial payoffs with jumps!

**Solution**:

**(a) Lebesgue integration via simple functions - Step by Step**:

**🎯 The strategy**: Approximate f(x) = x² with simple functions that are constant on small intervals, then take the limit.

**🔍 Step 1: Construct the simple functions**
For n ∈ ℕ, divide [0, 1] into n equal intervals and define:
f_n(x) = (k-1)²/n² if (k-1)/n ≤ x < k/n, k = 1, 2, ..., n (with the last cell taken as [(n-1)/n, 1] closed on the right, so f_n(1) := ((n-1)/n)²)

**💡 What this means**: On each interval [(k-1)/n, k/n), we approximate x² by its value at the left endpoint.

**🔍 Step 2: Compute the integral of f_n**
Since f_n is constant on each interval, the integral is easy:
∫₀¹ f_n(x) dx = ∑_{k=1}^n (k-1)²/n² · (1/n) = (1/n³) ∑_{k=1}^n (k-1)²

**🔍 Step 3: Evaluate the sum**
We need: ∑_{k=1}^n (k-1)² = ∑_{k=0}^{n-1} k²

Using the formula for sum of squares:
∑_{k=0}^{n-1} k² = (n-1)n(2n-1)/6

**🔍 Step 4: Compute the integral**
∫₀¹ f_n(x) dx = (1/n³) · (n-1)n(2n-1)/6 = (n-1)(2n-1)/(6n²)

**🔍 Step 5: Take the limit**
∫₀¹ x² dx = lim_{n→∞} (n-1)(2n-1)/(6n²)

Let's compute this limit:
= lim_{n→∞} (2n²-3n+1)/(6n²)
= lim_{n→∞} (2 - 3/n + 1/n²)/6
= (2 - 0 + 0)/6 = **1/3**

**✅ Answer**: ∫₀¹ x² dx = 1/3

**(b) Verification using Riemann integration**:

**🎯 Double-checking our work**: Let's verify using the familiar Riemann integration.

∫₀¹ x² dx = [x³/3]₀¹ = 1³/3 - 0³/3 = 1/3 ✓

<a id="exercise-6"></a>
**✅ Verification successful**: Both methods give the same answer!

**(c) Computing ∫₀¹ x³ dx**:

**🎯 Using the same approach**: We can use Riemann integration for this one.

∫₀¹ x³ dx = [x⁴/4]₀¹ = 1⁴/4 - 0⁴/4 = **1/4**

**🎯 Key insight**: For continuous functions, Lebesgue and Riemann give the same answer. But Lebesgue's power shows up with discontinuous functions—like financial payoffs with jumps or digital options.

**💡 The Lebesgue advantage**: Consider pricing a digital option with payoff:
- h(S_T) = 100 if S_T ≥ K, 0 otherwise
- This is discontinuous at S_T = K—Riemann integration is defined for functions on intervals of ℝ with Lebesgue measure; on a general probability space (Ω, ℱ, ℙ) only Lebesgue integration against ℙ is available, and it handles indicator/discontinuous integrands directly.
- Lebesgue handles it directly: ∫ h dℙ = 100 · ℙ(S_T ≥ K)
- The trick: Lebesgue measures the set {S_T ≥ K} directly, rather than approximating via rectangles on the x-axis

**⚠️ Common confusion**: Students think Lebesgue is just "better Riemann." It's fundamentally different—it reorganizes integration around *values* the function takes, not *where* it takes them. This lets us integrate indicator functions, which are the atoms of probability theory.

### M.6: Simple Function Approximation

**🎯 What we're learning**: How to approximate complex functions with simple functions. This is the key technique that makes Lebesgue integration work and is essential for understanding modern probability theory.

**Problem**: For f(x) = x² on [0, 1], construct a sequence of simple functions {f_n} such that f_n → f pointwise. 
(a) Describe the general construction method for f_n
(b) Show your construction explicitly for n = 2 (give the exact formula)
(c) Verify that f₂(0.3) approximates f(0.3) = 0.09
(d) Show that f_n(x) → x² as n → ∞ for all x ∈ [0,1]

**💡 Intuition First**: Think of this like approximating a smooth curve with a staircase. As we make the steps smaller and smaller, the staircase gets closer and closer to the curve.

**Solution**:

**(a) General construction method - The Big Picture**:

**🎯 The strategy**: Divide [0, 1] into n equal intervals and approximate f(x) = x² by its value at the left endpoint of each interval.

For f(x) = x² on [0, 1], define:
f_n(x) = (k-1)²/n² if (k-1)/n ≤ x < k/n, k = 1, 2, ..., n

(For the last cell take [(n-1)/n, 1] closed on the right, so f_n(1) := ((n-1)/n)².)

**🔍 Key properties**:
- f_n is constant on each interval [(k-1)/n, k/n) (like a staircase)
- f_n(x) ≤ f(x) for all x (since f is increasing, we're using left endpoints)
- f_n → f pointwise as n → ∞ (the staircase gets closer to the curve)

**(b) Explicit construction for n = 2 - Let's see it in action**:

**🎯 What we're doing**: Divide [0, 1] into 2 equal intervals and approximate x² on each.

```text
f₂(x) = {
  (0)²/2² = 0     if 0 ≤ x < 1/2
  (1)²/2² = 1/4   if 1/2 ≤ x ≤ 1
}
```

So:

```text
f₂(x) = {
  0     if x ∈ [0, 1/2)
  1/4   if x ∈ [1/2, 1]
}
```

**💡 What this looks like**: A step function that's 0 on [0, 1/2) and 1/4 on [1/2, 1).

**(c) Verification at x = 0.3 - Let's test our approximation**:

**🎯 What we're checking**: How good is our approximation at a specific point?

At n = 2, x = 0.3 lies in the first cell [0, 1/2), where f₂(x) = (0)²/2² = 0. So f₂(0.3) = 0, and the approximation error at x = 0.3 is |f₂(0.3) − f(0.3)| = 0.09. This is a coarse two-cell discretization; as n → ∞ the staircase becomes finer and converges to f pointwise (see part (d)).

**(d) Pointwise convergence - The mathematical proof**:

**🎯 What we need to show**: f_n(x) → x² as n → ∞ for all x ∈ [0,1]

**🔍 Step-by-step proof**:

For any x ∈ [0, 1], let k be such that (k-1)/n ≤ x < k/n.

Then:
f_n(x) = (k-1)²/n²

Since (k-1)/n ≤ x < k/n, we have:
(k-1)/n ≤ x < k/n
(k-1)²/n² ≤ x² < k²/n²

Therefore:
f_n(x) = (k-1)²/n² ≤ x² < k²/n²

As n → ∞:
- (k-1)/n → x
<a id="exercise-7"></a>
- k/n → x  
- (k-1)²/n² → x²
- k²/n² → x²

By the squeeze theorem: f_n(x) → x²

**✅ Conclusion**: f_n converges pointwise to f.

**🎯 Key insight**: Simple functions are the "building blocks" of Lebesgue integration. Any measurable function can be approximated by simple functions (piecewise constant), and integrals are defined as limits of these approximations. As n → ∞, our staircase converges to the smooth curve.

**💡 Why convergence matters**: The key is pointwise convergence: at every x, f_n(x) → f(x). But for integration, we need a stronger result (Dominated Convergence Theorem) to guarantee ∫ f_n → ∫ f. Here it works because f is bounded and continuous.

**🎯 Financial application**: In Monte Carlo simulation for option pricing:
- We approximate complex payoff f(S_T) with simple functions f_n
- Each f_n is easier to compute/simulate
- As n increases, our price estimate converges to the true price
- Example: Approximating a smooth call spread with digital options (step functions)

### M.7: Radon-Nikodym Derivatives

**🎯 What we're learning**: The Radon-Nikodym derivative—the mathematical foundation of risk-neutral pricing. This is how we switch from "real-world" probabilities to "risk-neutral" probabilities in options pricing.

**Problem**: Let ℙ be uniform on [0,1] and ℚ have density 2x on [0,1]. 
(a) Find dℚ/dℙ
(b) Verify 𝔼^ℙ[dℚ/dℙ] = 1
(c) For f(x) = x, compute 𝔼^ℚ[f] using both measures
(d) Verify the change of measure formula

**💡 Intuition First**: The Radon-Nikodym derivative dℚ/dℙ is a "reweighting function." It tells us how much more (or less) likely each outcome is under ℚ compared to ℙ. Here, ℚ = 2x·ℙ means higher values of x get more probability weight under ℚ—exactly like how the risk-neutral measure reweights to account for risk preferences!

**Solution**:

**(a) Finding dℚ/dℙ - The conversion factor**:

**🎯 What we're looking for**: The function that converts expectations from ℙ to ℚ.

**🔍 Step 1: Identify the densities**
- ℙ has density p(x) = 1 on [0, 1] (uniform distribution)
- ℚ has density q(x) = 2x on [0, 1] (triangular distribution)

**🔍 Step 2: Apply the formula**
The Radon-Nikodym derivative is:
dℚ/dℙ(x) = q(x)/p(x) = 2x/1 = **2x**

**💡 What this means**: To convert from ℙ to ℚ, we multiply by 2x. This makes sense because ℚ assigns more probability to higher values of x.

**(b) Verification that 𝔼^ℙ[dℚ/dℙ] = 1 - The normalization check**:

**🎯 Why this matters**: The Radon-Nikodym derivative must have expectation 1 under the original measure to be a valid probability density.

𝔼^ℙ[dℚ/dℙ] = ∫₀¹ (2x) · 1 dx = ∫₀¹ 2x dx = [x²]₀¹ = 1² - 0² = 1 ✓

**✅ Verification successful**: The derivative is properly normalized.

**(c) Computing 𝔼^ℚ[f] using both measures - Two different approaches**:

**🎯 What we're doing**: Computing the same expectation using two different methods to verify our understanding.

**Method 1 - Direct computation under ℚ**:
𝔼^ℚ[f] = ∫₀¹ x · (2x) dx = ∫₀¹ 2x² dx = [2x³/3]₀¹ = 2/3

**Method 2 - Using change of measure formula**:
𝔼^ℚ[f] = 𝔼^ℙ[f · dℚ/dℙ] = ∫₀¹ x · (2x) · 1 dx = ∫₀¹ 2x² dx = 2/3 ✓

**✅ Both methods give the same answer**: This confirms our understanding is correct.

**(d) Verification of change of measure formula - The big picture**:

**🎯 The change of measure formula**: 𝔼^ℚ[X] = 𝔼^ℙ[X · dℚ/dℙ]

**🔍 What this means**: To compute an expectation under ℚ, we can compute the expectation of X times the Radon-Nikodym derivative under ℙ.
<a id="exercise-8"></a>

**Left side**: 𝔼^ℚ[f] = 2/3 (from part c)

**Right side**: 𝔼^ℙ[f · dℚ/dℙ] = ∫₀¹ x · (2x) · 1 dx = 2/3

**Verification**: 2/3 = 2/3 ✓

**🎯 Key insight**: The magic of change of measure: 𝔼^ℚ[X] = 𝔼^ℙ[X · dℚ/dℙ]. We compute expectations under ℚ by reweighting under ℙ. This is exactly how Black-Scholes pricing works!

**🎯 Financial application**: Consider stock returns with real-world drift μ = 0.08 and risk-neutral drift r = 0.02:
- Under ℙ (real world): 𝔼^ℙ[S_T] grows at 8% per year
- Under ℚ (risk-neutral): 𝔼^ℚ[S_T] grows at 2% per year (risk-free rate)
- The Radon-Nikodym derivative dℚ/dℙ = exp(-∫₀ᵀ θ dW_t - ½∫₀ᵀ θ² dt) reweights paths to remove the risk premium (the −½∫θ² dt term is the Itô correction needed so 𝔼^ℙ[dℚ/dℙ] = 1)
- Option price: C = e^{-rT} 𝔼^ℚ[max(S_T - K, 0)] = e^{-rT} 𝔼^ℙ[(S_T - K)⁺ · dℚ/dℙ]
- This is why we can price options without knowing the real-world drift μ!

**⚠️ Key requirement**: 𝔼^ℙ[dℚ/dℙ] = 1 ensures ℚ is a valid probability measure. If this fails, ℚ isn't a probability measure and pricing breaks down.

### M.8: L² Projections

**🎯 What we're learning**: L² projections are the geometric foundation of conditional expectations. When you project onto constant functions, you get the mean—this generalizes to projecting onto σ-algebras!

**Problem**: In L²([0,1], ℬ([0,1]), Lebesgue):
(a) Find the projection of f(x) = x² onto the subspace of constant functions
(b) Verify the orthogonality condition
(c) Compute the L² error ||f - proj(f)||

**💡 Intuition First**: Think of L² projection as finding the "best constant approximation" to f(x) = x². What single number best represents x² on [0,1]? The answer: its average value 1/3. The projection minimizes the L² distance—this is why conditional expectation minimizes mean-squared error!

**Solution**:

**(a) Finding the projection**:

**Subspace**: V = {constant functions} = {c · 1 : c ∈ ℝ}

**Orthogonal projection formula**: For any f ∈ L², the projection onto V is:
proj_V(f) = (⟨f, 1⟩/||1||²) · 1

**Computing the inner product**:
⟨f, 1⟩ = ∫₀¹ f(x) · 1 dx = ∫₀¹ x² dx = [x³/3]₀¹ = 1/3

**Computing the norm**:
||1||² = ∫₀¹ 1² dx = ∫₀¹ 1 dx = 1

**Projection**:
proj_V(f) = (1/3)/1 · 1 = **1/3**

**(b) Verifying orthogonality**:

**Orthogonality condition**: f - proj_V(f) must be orthogonal to V

f - proj_V(f) = x² - 1/3

**Check**: ⟨x² - 1/3, 1⟩ = ∫₀¹ (x² - 1/3) · 1 dx = ∫₀¹ x² dx - ∫₀¹ (1/3) dx = 1/3 - 1/3 = 0 ✓

**(c) Computing L² error**:

||f - proj_V(f)||² = ∫₀¹ (x² - 1/3)² dx = ∫₀¹ (x⁴ - (2/3)x² + 1/9) dx

<a id="exercise-9"></a>
= [x⁵/5 - (2/3)(x³/3) + x/9]₀¹ = 1/5 - 2/9 + 1/9 = 1/5 - 1/9 = 4/45

Therefore: ||f - proj_V(f)|| = √(4/45) = **2/√45 = 2√5/15**

**🎯 Key insight**: The projection is just the expectation! proj(f) = 𝔼[f] = 1/3. The L²-error √(4/45) equals the standard deviation SD(f); its square (4/45) equals Var(f). This connects projection to statistics: the mean minimizes squared error.

**💡 The deeper connection**: L² projection is the geometric view of conditional expectation:
- Projecting onto constants: 𝔼[X] = proj(X onto ℝ)
- Projecting onto σ(Y): 𝔼[X | Y] = proj(X onto σ(Y))
- Orthogonality condition: 𝔼[(X - 𝔼[X|Y]) · Y] = 0
- This is why regression and conditional expectation are the same thing!

**🎯 Financial application**: In portfolio optimization:
- Project risky asset returns onto the market return
- The projection is the CAPM beta: R_i = α + β·R_m + ε
- Orthogonality: 𝔼[ε · R_m] = 0 (idiosyncratic risk uncorrelated with market)
- L² error = √Var(ε) is the idiosyncratic volatility

### M.9: σ-Algebra Properties

**🎯 What we're learning**: σ-algebras are closed under limits of sequences—crucial for defining events like "stock price converges" or "volatility stays bounded forever."

**Problem**: Prove that if {A_n} is a sequence in a σ-algebra ℱ, then:
(a) ∩_{n=1}^∞ A_n ∈ ℱ
(b) lim sup A_n ∈ ℱ  
(c) lim inf A_n ∈ ℱ

**💡 Intuition First**: 
- **lim sup A_n**: "Occurs infinitely often" — like "stock hits all-time high infinitely many times"
- **lim inf A_n**: "Eventually always occurs" — like "stock stays above USD 100 forever after time T"
- These are limits of sets, and remarkably, they're measurable if each A_n is!

**Solution**:

**(a) Countable intersections - The power of De Morgan's laws**:

**🎯 What we need to show**: The intersection of countably many sets in ℱ is also in ℱ.

**🔍 Key insight**: Use De Morgan's laws to convert intersections to unions, which we already know how to handle.

**🔍 Step-by-step proof**:
∩_{n=1}^∞ A_n = (∪_{n=1}^∞ A_n^c)^c

**Steps**:
1. Since A_n ∈ ℱ, we have A_n^c ∈ ℱ (closed under complements)
2. Since A_n^c ∈ ℱ, we have ∪_{n=1}^∞ A_n^c ∈ ℱ (closed under countable unions)
3. Since ∪_{n=1}^∞ A_n^c ∈ ℱ, we have (∪_{n=1}^∞ A_n^c)^c ∈ ℱ (closed under complements)
4. Therefore, ∩_{n=1}^∞ A_n ∈ ℱ ✓

**💡 What this means**: We can take the intersection of any countable collection of sets in ℱ and still get a set in ℱ.

**(b) lim sup A_n - The "infinitely often" set**:

**🎯 What lim sup means**: The set of outcomes that belong to infinitely many of the A_n.

**🔍 Definition**: lim sup A_n = ∩_{n=1}^∞ ∪_{k=n}^∞ A_k

**🔍 Step-by-step proof**:
1. For each n, ∪_{k=n}^∞ A_k ∈ ℱ (countable union of sets in ℱ)
2. Therefore, ∩_{n=1}^∞ (∪_{k=n}^∞ A_k) ∈ ℱ (countable intersection, by part a)
3. Therefore, lim sup A_n ∈ ℱ ✓

**💡 What this means**: The set of outcomes that occur "infinitely often" in the sequence {A_n} is measurable.

**(c) lim inf A_n - The "eventually always" set**:

**🎯 What lim inf means**: The set of outcomes that belong to all but finitely many of the A_n.

**🔍 Definition**: lim inf A_n = ∪_{n=1}^∞ ∩_{k=n}^∞ A_k

**🔍 Step-by-step proof**:
<a id="exercise-10"></a>
1. For each n, ∩_{k=n}^∞ A_k ∈ ℱ (countable intersection, by part a)
2. Therefore, ∪_{n=1}^∞ (∩_{k=n}^∞ A_k) ∈ ℱ (countable union of sets in ℱ)
3. Therefore, lim inf A_n ∈ ℱ ✓

**💡 What this means**: The set of outcomes that occur "eventually always" in the sequence {A_n} is measurable.

**🎯 Key insight**: The key trick is De Morgan's laws + closure under countable operations. We already know σ-algebras are closed under countable unions and complements. These properties alone give us intersections and all limit operations!

**🎯 Financial application**: Consider barrier options with rebates:
- Let A_n = {S_{t_n} > B} (stock above barrier at time t_n)
- lim sup A_n = "stock hits barrier infinitely often" → knock-out happens
- lim inf A_n = "stock eventually stays above barrier" → knock-in activates permanently
- Both events are measurable, so we can price these path-dependent options

**💡 Borel-Cantelli connection**: The lim sup and lim inf are key to the Borel-Cantelli lemmas:
- If ∑ℙ(A_n) < ∞, then ℙ(lim sup A_n) = 0 ("occurs infinitely often with probability 0")
- This is used to prove law of large numbers and convergence theorems for stochastic processes

### M.10: Measurable Function Sums

**🎯 What we're learning**: Why sums of measurable functions are measurable—so we can build complex payoffs by adding simpler ones.

**Problem**: Show that if f and g are ℱ-measurable, then f + g is ℱ-measurable. (Hint: Use the fact that {f + g < z} = ∪_{r∈ℚ}({f < r} ∩ {g < z - r}))

**💡 Intuition First**: The hint is clever! To show {f + g ≤ z} is measurable, we express it as a countable union over rationals r ∈ ℚ. Why rationals? They're countable (so we can take unions) and dense in ℝ (so we don't miss anything). This is a classic measure theory trick!

**Solution**:

**🔍 Setup and Goal**:
- f, g are ℱ-measurable (two measuring devices)
- We need to show f + g is ℱ-measurable (combined device)

**🎯 The key definition**: f + g is ℱ-measurable if {f + g ≤ z} ∈ ℱ for all z ∈ ℝ. We first establish the identity for *strict* inequality and then pass to non-strict via a countable intersection.

**🔍 Step-by-step proof**:

**Step 1: Express the (strict) sum condition**
For any z ∈ ℝ, we have:
{f + g < z} = {ω : f(ω) + g(ω) < z}

**Step 2: Use the density of rationals (strict version)**
If f(ω) + g(ω) < z, then z - g(ω) > f(ω), so the open interval (f(ω), z - g(ω)) is non-empty. By density of ℚ in ℝ, pick any r ∈ ℚ with f(ω) < r < z - g(ω). Then f(ω) < r and g(ω) < z - r.

**Step 3: Reverse direction**
Conversely, if f(ω) < r and g(ω) < z - r for some r ∈ ℚ, then adding the two strict inequalities gives f(ω) + g(ω) < z.

**Step 4: Combine the conditions**
Therefore:
{f + g < z} = ∪_{r∈ℚ} {f < r} ∩ {g < z - r}

**Step 5: Use measurability of f and g**
- Since f is ℱ-measurable, {f < r} ∈ ℱ for all r ∈ ℚ (the strict sublevel sets are also generators of the Borel σ-algebra).
- Since g is ℱ-measurable, {g < z - r} ∈ ℱ for all r ∈ ℚ.

**Step 6: Use closure properties of ℱ**
<a id="exercise-11"></a>
- Since ℱ is closed under finite intersections, {f < r} ∩ {g < z - r} ∈ ℱ for all r ∈ ℚ.
- Since ℚ is countable and ℱ is closed under countable unions, ∪_{r∈ℚ} {f < r} ∩ {g < z - r} ∈ ℱ. Hence {f + g < z} ∈ ℱ for every z ∈ ℝ.

**Step 7: Pass from strict to non-strict**
Observe that {f + g ≤ z} = ∩_{n=1}^∞ {f + g < z + 1/n}: any ω with f(ω) + g(ω) ≤ z satisfies f(ω) + g(ω) < z + 1/n for every n, and conversely if f(ω) + g(ω) < z + 1/n for all n then letting n → ∞ gives f(ω) + g(ω) ≤ z. Since each {f + g < z + 1/n} ∈ ℱ by Step 6 and ℱ is closed under countable intersections, {f + g ≤ z} ∈ ℱ for every z ∈ ℝ.

**✅ Conclusion**: f + g is ℱ-measurable ✓

**🎯 Key insight**: The "countable union over ℚ" trick is everywhere in measure theory. We use density of rationals to convert uncountable problems into countable ones. Same technique proves products, maxima, and composition are measurable.

**💡 Why ℚ works but ℝ doesn't**: If we tried {f + g ≤ z} = ∪_{r∈ℝ}({f ≤ r} ∩ {g ≤ z - r}), we'd have an *uncountable* union, which σ-algebras don't handle! But ℚ is dense, so every real is arbitrarily close to a rational—we don't lose anything by restricting to ℚ.

**🎯 Financial example**: Portfolio payoff = call + put (straddle):
- f(S_T) = max(S_T - K, 0) (call payoff, measurable)
- g(S_T) = max(K - S_T, 0) (put payoff, measurable)
- f(S_T) + g(S_T) = |S_T - K| (straddle payoff, measurable by this theorem)
- This guarantees we can price any portfolio of options by linearity of expectation

### M.11: Dominated Convergence

**🎯 What we're learning**: The Dominated Convergence Theorem—one of the most powerful tools in probability theory. It lets us safely interchange limits and expectations, which is essential for almost everything in stochastic calculus.

**Problem**: Prove that if f_n → f pointwise and |f_n| ≤ g with ∫ g dℙ < ∞, then ∫ f_n dℙ → ∫ f dℙ. (State which theorem you're using)

**💡 Intuition First**: The dominating function g acts as a "safety constraint"—it prevents the f_n from "escaping to infinity" in a way that would break the limit. Think of g as a speed limit: as long as all f_n stay under the speed limit g, we can safely pass the limit inside the integral.

**Solution**:

**🎯 Theorem used**: **Dominated Convergence Theorem**

**🔍 Statement**: Let {f_n} be a sequence of measurable functions such that:
1. f_n → f pointwise (almost everywhere)
2. |f_n| ≤ g for all n, where g is integrable (∫ g dℙ < ∞)

Then: ∫ f_n dℙ → ∫ f dℙ

**🔍 Step-by-step verification of DCT's hypotheses**:

**Step 1: Show f is integrable**
Since f_n → f pointwise and |f_n| ≤ g, we have |f| ≤ g almost everywhere

**Step 2: Apply integrability**
Since g is integrable and |f| ≤ g, we have f is integrable

**Step 3: Apply the Dominated Convergence Theorem**
- The sequence {f_n} converges to f pointwise
- |f_n| ≤ g for all n (dominating function)
<a id="exercise-12"></a>
- g is integrable
- Therefore: lim_{n→∞} ∫ f_n dℙ = ∫ f dℙ

**🎯 Key insight**: DCT says: pointwise convergence + uniform boundedness (via g) ⟹ convergence of integrals. Without the dominating function, counterexamples abound—sequences where f_n → 0 pointwise but ∫ f_n → ∞!

**⚠️ Why we need |f_n| ≤ g**: Consider f_n = n · 𝟙_{[0,1/n]} on [0,1]:
- f_n(x) → 0 pointwise (for any fixed x, eventually x > 1/n)
- But ∫ f_n = n · (1/n) = 1 for all n
- So lim ∫ f_n = 1 ≠ 0 = ∫ lim f_n
- The problem: f_n "escapes" by getting taller as it gets narrower—no dominating function!

**🎯 Financial application**: Pricing options via approximation:
- Let f_n(S_T) = approximation of option payoff (e.g., smooth approximation of max(S_T - K, 0))
- f_n → f pointwise as n → ∞
- Need to show: price_n = 𝔼[e^{-rT} f_n(S_T)] → 𝔼[e^{-rT} f(S_T)] = price
- If |f_n| ≤ g (all approximations bounded by some integrable function), DCT guarantees convergence
- This justifies numerical methods where we approximate payoffs with simpler functions

### M.12: Indicator Functions

**🎯 What we're learning**: Indicator functions are the "atoms" of probability theory—they let us convert set operations (union, intersection) into arithmetic (addition, multiplication). This bridge between sets and numbers is fundamental!

**Problem**: For sets A, B ∈ ℱ, express 𝟙_{A∪B} and 𝟙_{A∩B} in terms of 𝟙_A and 𝟙_B. Verify your formulas using set theory.

**💡 Intuition First**: Indicator functions translate Boolean logic into arithmetic:
- "AND" (∩) becomes multiplication (·)
- "OR" (∪) becomes addition minus double-counting (+  - ·)
- "NOT" (complement) becomes subtraction from 1 (1 - ·)

This lets us compute expectations of events: 𝔼[𝟙_A] = ℙ(A)!

**Solution**:

**(a) Expression for 𝟙_{A∪B} - The union formula**:

**🎯 The formula**: 𝟙_{A∪B} = 𝟙_A + 𝟙_B - 𝟙_{A∩B}

**🔍 Why this works**: We add the individual indicators, but we need to subtract the intersection to avoid double-counting.

**🔍 Verification using set theory**:
For any ω ∈ Ω:

**Case 1**: ω ∈ A ∩ B (in both sets)
- 𝟙_A(ω) = 1, 𝟙_B(ω) = 1, 𝟙_{A∩B}(ω) = 1
- 𝟙_{A∪B}(ω) = 1 + 1 - 1 = 1 ✓

**Case 2**: ω ∈ A but ω ∉ B (only in A)
- 𝟙_A(ω) = 1, 𝟙_B(ω) = 0, 𝟙_{A∩B}(ω) = 0
- 𝟙_{A∪B}(ω) = 1 + 0 - 0 = 1 ✓

**Case 3**: ω ∈ B but ω ∉ A (only in B)
- 𝟙_A(ω) = 0, 𝟙_B(ω) = 1, 𝟙_{A∩B}(ω) = 0
- 𝟙_{A∪B}(ω) = 0 + 1 - 0 = 1 ✓

**Case 4**: ω ∉ A and ω ∉ B (in neither set)
- 𝟙_A(ω) = 0, 𝟙_B(ω) = 0, 𝟙_{A∩B}(ω) = 0
- 𝟙_{A∪B}(ω) = 0 + 0 - 0 = 0 ✓

**(b) Expression for 𝟙_{A∩B} - The intersection formula**:

**🎯 The formula**: 𝟙_{A∩B} = 𝟙_A · 𝟙_B

**🔍 Why this works**: The intersection is "on" only when both individual sets are "on".

**🔍 Verification using set theory**:
For any ω ∈ Ω:

**Case 1**: ω ∈ A ∩ B (in both sets)
- 𝟙_A(ω) = 1, 𝟙_B(ω) = 1
- 𝟙_{A∩B}(ω) = 1 · 1 = 1 ✓

**Case 2**: ω ∈ A but ω ∉ B (only in A)
- 𝟙_A(ω) = 1, 𝟙_B(ω) = 0
- 𝟙_{A∩B}(ω) = 1 · 0 = 0 ✓

**Case 3**: ω ∈ B but ω ∉ A (only in B)
- 𝟙_A(ω) = 0, 𝟙_B(ω) = 1
- 𝟙_{A∩B}(ω) = 0 · 1 = 0 ✓

**Case 4**: ω ∉ A and ω ∉ B (in neither set)
- 𝟙_A(ω) = 0, 𝟙_B(ω) = 0
- 𝟙_{A∩B}(ω) = 0 · 0 = 0 ✓

**🎯 Key insight**: The indicator function algebra:
- 𝟙_{A∩B} = 𝟙_A · 𝟙_B (multiplication = AND)
- 𝟙_{A∪B} = 𝟙_A + 𝟙_B - 𝟙_A · 𝟙_B (inclusion-exclusion)
- 𝟙_{A^c} = 1 - 𝟙_A (complement)
- These let us compute probabilities: ℙ(A ∪ B) = 𝔼[𝟙_{A∪B}] = 𝔼[𝟙_A] + 𝔼[𝟙_B] - 𝔼[𝟙_A · 𝟙_B]

**💡 Why this is powerful**: Indicator functions let us integrate over events. For any event A and random variable X:
- 𝔼[X · 𝟙_A] = 𝔼[X | A] · ℙ(A) (expected value restricted to A)
- This is how we compute conditional expectations and options with barriers

**🎯 Financial example**: Double barrier knock-out call option on SPY:
- Barriers: L = 400 (lower), U = 500 (upper), Strike K = 450
- Payoff: (S_T - 450)⁺ if L < S_t < U for all t ≤ T, else 0
- "Stay in range": 𝟙_{L < S_t < U} = 𝟙_{S_t > L} · 𝟙_{S_t < U}
- Expected payoff: 𝔼[(S_T - K)⁺ · ∏_{t≤T} 𝟙_{L<S_t<U}]
- Indicator functions make this calculation tractable via Monte Carlo or lattice methods

**💡 Simple functions are linear combinations of indicators**: Any simple function f = ∑ aᵢ 𝟙_{Aᵢ}, which is why they're the building blocks of Lebesgue integration. Everything reduces to indicators!

---

**🎉 You've completed Part B!** You now have the core technical skills in measure theory needed for stochastic calculus. The key takeaways:
1. σ-algebras encode information structures (what you can observe)
2. Measurable functions are those you can integrate (take expectations of)
3. Lebesgue integration handles discontinuous functions (like option payoffs)
4. Change of measure (Radon-Nikodym) is the foundation of risk-neutral pricing
5. Indicator functions bridge set theory and probability theory

*[Continue to Part C: Financial Applications →](ch03_solutions_c.md)*
