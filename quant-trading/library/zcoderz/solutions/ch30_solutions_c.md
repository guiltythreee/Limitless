# Chapter 30 Solutions: Part C – Functional Analysis Foundations

## Navigation & Context
- **Back to Chapter**: [Chapter 30 – Stochastic Calculus & Probability Foundations](../chapters/ch30_stochastic_calculus_probability_foundations_b.md)
- **Global Outline**: [Master Outline](../chapters/CHAPTER_OUTLINE.md)
- **Companion Sections**: [Part A (Measure Theory)](ch30_solutions_a.md) and [Part B (Process Geometry)](ch30_solutions_b.md) complement this Part C, which covers **Exercises 30.9.12–30.9.17** focused on the functional-analytic core that powers the FTAP in Chapter 15.

> **Warm-up reminder** – Everything here lives in the payoff space $L^2(\Omega, \mathcal{F}, \mathbb{P})$ unless noted otherwise. Inner products are $\langle X, Y \rangle = \mathbb{E}[XY]$, norms are $\lVert X \rVert_2 = (\mathbb{E}[X^2])^{1/2}$, and pricing functionals are continuous linear maps with positivity on $L^2_+$.

## Quick Navigation

- [Exercise 30.9.12: L²  Geometry of Payoffs](#exercise-30-9-12)
- [Exercise 30.9.13: Hahn–Banach Extension (Toy Market)](#exercise-30-9-13)
- [Exercise 30.9.14: Separating Hyperplane and No-Arbitrage](#exercise-30-9-14)
- [Exercise 30.9.15: Weak Topology and Closedness](#exercise-30-9-15)
- [Exercise 30.9.16: Kreps–Yan/NFLVR Map](#exercise-30-9-16)
- [Exercise 30.9.17: FTAP Architecture Ordering](#exercise-30-9-17)

---

<a id="exercise-30-9-12"></a>
## Exercise 30.9.12 — L^2 Geometry of Payoffs ⭐⭐

### The Big Picture: Why This Matters
*Senior quant speaking:* "Let me show you something that changed how I think about hedging. You've probably hedged a call by computing Black–Scholes delta and buying that many shares. But have you ever asked: *why* is that the right amount? This exercise reveals the geometric reason—hedging is just projecting one vector onto another in payoff space."

**Real trading question**: You're long a call option struck at \$100. The stock can end at \$110, \$100, or \$90 with probabilities (0.3, 0.4, 0.3). How many shares do you buy to hedge? And what risk remains?

### The Setup: A Toy Three-Scenario Market
We keep it simple to see the math clearly. Terminal stock prices and probabilities:

| Scenario | S_T | P |
|---|---:|---:|
| Up | 110 | 0.3 |
| Flat | 100 | 0.4 |
| Down | 90 | 0.3 |

**Two payoffs:**
- **Call payoff**: H_1 = (S_T - 100)^+ = (10, 0, 0) in vector form (up, flat, down)
- **Stock PnL**: H_2 = S_T - 100 = (10, 0, -10)

**Question**: If we hedge the call by holding Δ shares, which Δ minimizes the variance of our hedged position?

---

### Step 1: Why Center? (Understanding Covariance)

*Junior asks:* "Why do we subtract the mean from each payoff?"

**Senior:** "Great question! Inner products of *centered* random variables give covariance, which is what hedging cares about. If we don't center, we're mixing mean returns with volatility, which muddles the picture."

**Computation:**

$$
\mathbb{E}[H_1] = 0.3 \cdot 10 + 0.4 \cdot 0 + 0.3 \cdot 0 = 3
$$

So the centered call payoff is:

$$
\tilde{H}_1 = H_1 - 3 = (10-3,  0-3,  0-3) = (7,  -3,  -3)
$$

For the stock PnL:

$$
\mathbb{E}[H_2] = 0.3 \cdot 10 + 0.4 \cdot 0 + 0.3 \cdot (-10) = 0
$$

Already centered! So $\tilde{H}_2 = H_2 = (10, 0, -10)$.

**Intuition:** Centering removes the "drift" and isolates the *co-movement* between payoffs—exactly what we need for hedging.

---

### Step 2: The Inner Product (Computing Covariance)

**Senior:** "In L^2, the inner product $\langle X, Y \rangle = \mathbb{E}[XY]$ measures how much X and Y move together. Let's compute it."

$$
\langle \tilde{H}_1, \tilde{H}_2 \rangle = 0.3 \cdot (7)(10) + 0.4 \cdot (-3)(0) + 0.3 \cdot (-3)(-10)
$$

$$
= 0.3 \cdot 70 + 0 + 0.3 \cdot 30 = 21 + 9 = 30
$$

**What this means:** The call and stock payoffs have *positive* covariance of 30. They tend to move together, which is why the stock can hedge the call.

---

### Step 3: Norms (Measuring Volatility)

**Senior:** "The L^2 norm $\lVert X \rVert_2 = \sqrt{\mathbb{E}[X^2]}$ is just the standard deviation when X is centered. Let's compute both."

**For the centered call:**

$$
\lVert \tilde{H}_1 \rVert_2^2 = 0.3 \cdot 7^2 + 0.4 \cdot (-3)^2 + 0.3 \cdot (-3)^2 = 0.3 \cdot 49 + 0.4 \cdot 9 + 0.3 \cdot 9
$$

$$
= 14.7 + 3.6 + 2.7 = 21
$$

So $\lVert \tilde{H}_1 \rVert_2 = \sqrt{21} \approx 4.58$.

**For the stock PnL:**

$$
\lVert \tilde{H}_2 \rVert_2^2 = 0.3 \cdot 10^2 + 0.4 \cdot 0^2 + 0.3 \cdot (-10)^2 = 30 + 0 + 30 = 60
$$

So $\lVert \tilde{H}_2 \rVert_2 = \sqrt{60} \approx 7.75$.

**Correlation:**

$$
\rho = \frac{\langle \tilde{H}_1, \tilde{H}_2 \rangle}{\lVert \tilde{H}_1 \rVert_2   \lVert \tilde{H}_2 \rVert_2} = \frac{30}{\sqrt{21 \cdot 60}} = \frac{30}{\sqrt{1260}} \approx \frac{30}{35.5} \approx 0.85
$$

**Junior:** "So 85% correlation—that's pretty high!"

**Senior:** "Exactly. Most of the call's risk *can* be hedged with the stock. But not all. Let's see how much."

---

### Step 4: The Optimal Hedge (Orthogonal Projection)

**Senior:** "Here's the key insight. We want to find $\beta$ such that our hedged position $\tilde{H}_1 - \beta \tilde{H}_2$ has *minimum variance*. Calculus tells us to set the derivative to zero, which gives:"

$$
\beta^* = \frac{\langle \tilde{H}_1, \tilde{H}_2 \rangle}{\lVert \tilde{H}_2 \rVert_2^2} = \frac{30}{60} = 0.5
$$

**Junior:** "So we hedge with half a share per call?"

**Senior:** "Yes! This is the *mean-variance optimal* hedge. Notice it's *not* the Black–Scholes delta (which would be around 0.6–0.7 for an ATM call). Why? Because we're minimizing *variance*, not eliminating it in every scenario. This is the **quadratic hedging** approach you'll see in incomplete markets."

**The residual (unhedged risk):**

$$
R = \tilde{H}_1 - 0.5 \tilde{H}_2 = (7, -3, -3) - 0.5 \cdot (10, 0, -10)
$$

$$
= (7, -3, -3) - (5, 0, -5) = (2, -3, 2)
$$

**Check orthogonality:**

$$
\langle R, \tilde{H}_2 \rangle = 0.3 \cdot (2)(10) + 0.4 \cdot (-3)(0) + 0.3 \cdot (2)(-10)
$$

$$
= 6 + 0 - 6 = 0   \checkmark
$$

**Senior:** "See? The residual is orthogonal to the hedge instrument. That's the geometric definition of 'best hedge'—you've squeezed out every bit of covariance."

---

### Step 5: Quantifying Unhedgeable Risk

**Senior:** "Now let's measure what's left over."

$$
\lVert R \rVert_2^2 = 0.3 \cdot 2^2 + 0.4 \cdot (-3)^2 + 0.3 \cdot 2^2 = 1.2 + 3.6 + 1.2 = 6
$$

**Tracking error**: $\sqrt{6} \approx 2.45$.

**Junior:** "So even with the optimal hedge, we have variance of 6 left over?"

**Senior:** "Correct. That's the *irreducible risk* in an incomplete market. In our three-state world, we only have one risky asset (the stock), but we need two independent instruments to hedge perfectly. The missing dimension is that leftover variance of 6."

**Percentage hedged:**

$$
\frac{\text{Variance removed}}{\text{Original variance}} = 1 - \frac{6}{21} \approx 71\\%
$$

**Senior:** "We've hedged 71% of the variance. Not perfect, but pretty good! This is what risk control sees when you report hedging effectiveness."

---

### 💡 The Geometric Intuition

Think of payoffs as vectors in $\mathbb{R}^3$ (our three scenarios):
- The call payoff $\tilde{H}_1 = (7, -3, -3)$ is a vector pointing mostly "up."
- The stock payoff $\tilde{H}_2 = (10, 0, -10)$ is another vector.
- The projection of $\tilde{H}_1$ onto $\tilde{H}_2$ is $0.5 \tilde{H}_2$—the hedgeable part.
- The residual R = (2, -3, 2) is perpendicular to $\tilde{H}_2$—the unhedgeable part.

```
         H̃₁ = (7, -3, -3)
        /|
       / |
      /  | R = (2, -3, 2) (residual, orthogonal)
     /   |
    /    |
   /_____|________
 0.5·H̃₂      H̃₂ = (10, 0, -10)
(projection)  (hedge instrument)
```

**In higher dimensions** (continuous distributions), the same picture holds. Hedging is *always* orthogonal projection in L^2.

---

### 🏦 Finance Application: Quadratic Hedging on the Desk

**When you see this in practice:**
1. **Incomplete markets:** When you can't replicate a derivative perfectly (e.g., barriers, cliquets, exotic multi-assets), you use quadratic hedging to minimize variance.
2. **Static hedges:** The $\beta^* = 0.5$ is your static hedge ratio. You'd hold 50 shares per 100 call contracts.
3. **Risk reporting:** The residual variance 6 goes into your PnL variance report. Risk management uses this to set hedging tolerances.
4. **Model validation:** When a model produces a delta of 0.48 instead of the Black–Scholes 0.62, the validator asks: "Is this a quadratic hedge or a replication hedge?" This exercise shows the former.

**Chapter 15 (§15.2) connection:** This *is* the foundational calculation for quadratic pricing. When markets are incomplete, we price by minimizing hedging error, not by replication.

---

### 🎯 Interview Gold

**Q:** "Why would your delta hedge be less than the Black–Scholes delta?"

**A:** "If we're in an incomplete market and using quadratic hedging, the optimal hedge minimizes mean-square error via L^2 projection, giving $\beta^* = \text{Cov}(H, S) / \text{Var}(S)$. This is typically smaller than the replication delta because we're balancing residual variance across all scenarios, not matching pointwise."

**Q:** "What's the residual risk?"

**A:** "The residual variance $\lVert R \rVert_2^2$ quantifies unhedgeable risk. In our example, 29% of the variance remains after optimal static hedging. That's what tracking-error VaR captures."

---

### ⚠️ Common Mistakes Junior Quants Make

1. **Forgetting to center**: Computing $\langle H_1, H_2 \rangle$ directly mixes means with covariances. Always center first.
2. **Confusing L^2 with L^1**: Minimizing variance (quadratic) is different from minimizing expected absolute error. They give different hedge ratios.
3. **Expecting perfect hedges**: In incomplete markets, residual variance is unavoidable. Don't be surprised by leftover risk.
4. **Not checking orthogonality**: After computing $\beta^*$, always verify $\langle R, H_2 \rangle = 0$. If it's not zero, you made an algebra error.

---

### 🔧 How to Use This in Your Work

**Practical algorithm for quadratic hedging:**
```
1. Collect payoff vectors H₁ (claim) and H₂ (hedge)
2. Center both: H̃₁ = H₁ - E[H₁], H̃₂ = H₂ - E[H₂]
3. Compute covariance: σ₁₂ = ⟨H̃₁, H̃₂⟩
4. Compute variance: σ₂² = ‖H̃₂‖²
5. Optimal hedge: β* = σ₁₂ / σ₂²
6. Residual variance: ‖H̃₁ - β*H̃₂‖²
7. Report: β* to trading, residual variance to risk
```

**Python snippet:**
```python
import numpy as np

# Payoffs and probabilities
H1 = np.array([10, 0, 0])
H2 = np.array([10, 0, -10])
P = np.array([0.3, 0.4, 0.3])

# Center
H1_tilde = H1 - np.sum(P * H1)
H2_tilde = H2 - np.sum(P * H2)

# Inner product and norms
cov = np.sum(P * H1_tilde * H2_tilde)
var2 = np.sum(P * H2_tilde**2)

# Optimal hedge
beta = cov / var2
print(f"Optimal hedge: {beta:.3f} shares per call")

# Residual
R = H1_tilde - beta * H2_tilde
residual_var = np.sum(P * R**2)
print(f"Residual variance: {residual_var:.3f}")
print(f"Percentage hedged: {1 - residual_var/np.sum(P*H1_tilde**2):.1%}")
```

---

### ✅ Key Takeaways

1. **Hedging = Projection**: Optimal hedging in L^2 is orthogonal projection. The regression coefficient is the hedge ratio.
2. **Residual = Unhedgeable**: The orthogonal residual captures risk no static hedge can remove.
3. **Incomplete Markets**: When you can't replicate, quadratic hedging gives the next-best solution by minimizing variance.
4. **Risk Reporting**: Residual variance is what goes into tracking-error metrics and hedging effectiveness reports.
5. **Interview Ready**: You can now explain why deltas differ between replication and quadratic hedging.

Concept tags: `FUNC_ANAL_021` (L^2 projection as static hedge), `FUNC_ANAL_022` (Residual variance as tracking error).

---

<a id="exercise-30-9-13"></a>
## Exercise 30.9.13 — Hahn–Banach Extension (Toy Market) ⭐⭐⭐

### The Big Picture: Extending Prices Consistently

**Senior:** "Imagine you're quoting prices on vanillas—bond and stock. A client walks in asking for a digital. How do you price it without creating arbitrage? Hahn–Banach is the mathematical license that says 'you can extend your pricing rule consistently, but there's a catch: in incomplete markets, the extension isn't unique.'"

### The Setup
We stay in our three-scenario world with discount factor 1:
- **Bond**: payoff B_T = (1, 1, 1), market price $\Pi(B_T) = 1$
- **Stock**: payoff S_T = (110, 100, 90), market price $\Pi(S_T) = 100$

**Traded subspace**: $\mathcal{S} = \\{a B_T + b S_T : a, b \in \mathbb{R}\\}$

**Pricing functional on $\mathcal{S}$**:

$$
\Pi(a B_T + b S_T) = a + 100b
$$

**Question**: Can we extend $\Pi$ to *all* payoffs H ∈ L^2 while staying arbitrage-free?

---

### Step 1: Understanding the Extension Problem

**Junior:** "We can price any portfolio of bonds and stocks. Why can't we just use those prices for everything?"

**Senior:** "Because most payoffs don't lie in the span of bond and stock. A digital option D_u = (1, 0, 0) is *not* a combination of B_T and S_T. We need a rule to assign it a price."

**Hahn–Banach says**: "Any linear functional on a subspace can be extended to the whole space while preserving norm bounds."

**In our setting**: We can extend $\Pi$ from $\mathcal{S}$ to all of L^2, but we need to ensure:
1. **Linearity**: $\Pi(\alpha H_1 + \beta H_2) = \alpha \Pi(H_1) + \beta \Pi(H_2)$
2. **No arbitrage**: $\Pi(H) \gt 0$ whenever $H \ge 0$ and $H \neq 0$

---

### Step 2: Using State Prices to Extend

**Senior:** "The cleanest way to extend is via *state prices*. We look for non-negative weights q = (q_u, q_f, q_d) such that:

$$
q_u + q_f + q_d = 1   (\text{bond price})
$$

$$
110 q_u + 100 q_f + 90 q_d = 100   (\text{stock price})
$$

**Solve the system:**

From the first equation: q_f = 1 - q_u - q_d.

Substitute into the second:

$$
110 q_u + 100(1 - q_u - q_d) + 90 q_d = 100
$$

$$
110 q_u + 100 - 100 q_u - 100 q_d + 90 q_d = 100
$$

$$
10 q_u - 10 q_d = 0
$$

$$
q_u = q_d
$$

Let q_u = q_d = p. Then q_f = 1 - 2p.

**Non-negativity constraints:**
- $p \ge 0$
- $1 - 2p \ge 0 \Rightarrow p \le 0.5$

**Solution**: q(p) = (p, 1-2p, p) for p ∈ [0, 0.5].

---

### Step 3: The Extended Pricing Functional

Each choice of p defines a linear functional:

$$
\tilde{\Pi}_p(H) = p \cdot H(\omega_u) + (1-2p) \cdot H(\omega_f) + p \cdot H(\omega_d)
$$

**Junior:** "So for the bond and stock, do we recover the right prices?"

**Senior:** "Let's check."

**Bond**: $\tilde{\Pi}_p(B_T) = p \cdot 1 + (1-2p) \cdot 1 + p \cdot 1 = p + 1 - 2p + p = 1$ ✓

**Stock**: $\tilde{\Pi}_p(S_T) = p \cdot 110 + (1-2p) \cdot 100 + p \cdot 90$

$$
= 110p + 100 - 200p + 90p = 100
$$

✓

**Junior:** "Perfect! So any p works?"

**Senior:** "Exactly. On the traded subspace $\mathcal{S}$, all choices agree. But on *untraded* claims, they differ."

---

### Step 4: Pricing the Digital

**Senior:** "Consider the digital D_u = (1, 0, 0) that pays \$1 if the stock goes up."

$$
\tilde{\Pi}_p(D_u) = p \cdot 1 + (1-2p) \cdot 0 + p \cdot 0 = p
$$

**Price interval**: p ∈ [0, 0.5].

**Junior:** "So the digital can be priced anywhere from 0 to 0.50?"

**Senior:** "Yes! And all those prices are arbitrage-free. This is what we call a **pricing interval** or **super/sub-hedging bounds** in Chapter 15 (§15.4)."

**Why the spread?**
- At p = 0: State-price density is (0, 1, 0)—all weight on the flat scenario. The up-state digital is worthless.
- At p = 0.5: State-price density is (0.5, 0, 0.5)—equal weight on up and down. The digital is worth 0.50.

**Senior:** "In practice, you'd pick a p based on:
- Implied volatility surface
- Risk appetite
- Additional market instruments (more options would pin down p further)"

---

### Step 5: The Geometric Picture

```
        Payoff Space (ℝ³)
             |
             |  D_u = (1,0,0)
             •
            /|
           / |
          /  |  ← pricing interval [0, 0.5]
         /   |
        /    |
   ____/_____|_____ Span{B_T, S_T} = 𝒮
      0   prices
```

**Senior:** "The traded subspace $\mathcal{S}$ is a 2D plane in $\mathbb{R}^3$. Any functional that agrees with observed prices on this plane can be extended to the whole space. The different extensions correspond to different choices of p."

---

### 💡 The Hahn–Banach Intuition

**Informal statement**: "If you have a linear functional on a subspace, you can extend it to the whole space without violating continuity."

**In finance**: "If you can price traded assets consistently, you can price *any* claim in a way that's arbitrage-free. But if markets are incomplete, the extension isn't unique."

**Hahn–Banach doesn't tell you** *which* extension to choose—only that consistent extensions exist.

---

### 🏦 Finance Application: Model Risk and Pricing Bands

**In practice:**
1. **Structuring desks** use the interval [0, 0.5] to quote bid-ask spreads on exotic digitals.
2. **Model validation** documents the admissible range of p as "alternative pricing measures consistent with vanilla market."
3. **Risk management** stress-tests by computing PnL at both ends of the interval.

**Chapter 15 (§15.4) connection**: This is where pricing intervals come from. In incomplete markets, exotic claims have a *range* of arbitrage-free prices, not a single price.

---

### 🎯 Interview Gold

**Q:** "How do you price a derivative in an incomplete market?"

**A:** "I use Hahn–Banach to extend the pricing functional from traded assets to all claims. The extension gives a family of risk-neutral measures (state-price vectors q). I then select one q based on market calibration, risk preferences, or additional constraints. The range of prices across all q defines the no-arbitrage pricing interval."

**Q:** "What's the bid-ask spread in theory?"

**A:** "The difference between super-hedging (sell-side) and sub-hedging (buy-side) prices, which correspond to the endpoints of the state-price family. In our example, [0, 0.5] for the digital."

---

### ⚠️ Common Mistakes

1. **Expecting a unique price**: In incomplete markets, many prices are consistent. Don't be surprised by intervals.
2. **Forgetting non-negativity**: State prices q must be non-negative. Negative values imply arbitrage.
3. **Ignoring normalization**: State prices must sum to the bond price (here, 1). Without this, you're not pricing correctly.
4. **Not checking traded assets**: Always verify your extension recovers observed prices on $\mathcal{S}$.

---

### 🔧 Practical Algorithm

**To extend pricing in a discrete model:**
```
1. Identify traded assets: {B_T, S_T, ...}
2. Set up state-price system:
   Σ q_i = price(bond)
   Σ q_i · S_T(ω_i) = price(stock)
   ...
3. Solve for q ≥ 0 (may be a family, parameterized by p)
4. For exotic claim H:
   Price(H) = Σ q_i · H(ω_i) for q in admissible set
5. Report: [min price, max price] as no-arb interval
```

**Python implementation:**
```python
import numpy as np
from scipy.optimize import linprog

# Payoffs
B_T = np.array([1, 1, 1])
S_T = np.array([110, 100, 90])
D_u = np.array([1, 0, 0])  # Digital

# Market prices
price_bond = 1
price_stock = 100

# Solve for state prices (max q_1)
A_eq = np.array([[1, 1, 1], [110, 100, 90]])
b_eq = np.array([price_bond, price_stock])

# Max digital price (max q_1)
c = -D_u  # Negative for maximization
n_states = A_eq.shape[1]
bounds = [(0, None)] * n_states
result_max = linprog(c, A_eq=A_eq, b_eq=b_eq, bounds=bounds)
max_price = -result_max.fun

# Min digital price (min q_1)
c = D_u
result_min = linprog(c, A_eq=A_eq, b_eq=b_eq, bounds=bounds)
min_price = result_min.fun

print(f"Digital price interval: [{min_price:.3f}, {max_price:.3f}]")
# Output: Digital price interval: [0.000, 0.500]
```

---

### ✅ Key Takeaways

1. **Hahn–Banach guarantees extension**: You can always extend prices from traded assets to all claims consistently.
2. **Incompleteness ⇒ non-uniqueness**: The extension forms a family (parameterized by p), not a single functional.
3. **State prices**: Each extension corresponds to a state-price vector $q \ge 0$ satisfying martingale constraints.
4. **Pricing intervals**: Exotic claims have a *range* of arbitrage-free prices in incomplete markets.
5. **Model risk**: The width of the interval quantifies valuation uncertainty.

Concept tags: `FUNC_ANAL_023` (Hahn–Banach pricing extension), `FUNC_ANAL_024` (Pricing intervals in incomplete markets).

---

<a id="exercise-30-9-14"></a>
## Exercise 30.9.14 — Separating Hyperplane and No-Arbitrage ⭐⭐⭐

### The Big Picture: Geometry of No-Arbitrage

**Senior:** "Here's the most beautiful result in mathematical finance: **no-arbitrage is equivalent to the existence of a separating hyperplane**. Let me show you what that means geometrically, then we'll construct the separator—which turns out to be the state-price vector."

### The Setup: Cones in Payoff Space

**Attainable cone**:

$$
K = \\{\Delta (S_T - 100) : \Delta \in \mathbb{R}\\}
$$

This is the set of all terminal gains you can achieve from zero initial capital by trading the stock.

**Positive cone**:

$$
L^2_+ = \\{H \in L^2 : H \ge 0\\}
$$

All non-negative payoffs—the "desirable" claims.

**No-arbitrage condition**: $K \cap L^2_+ = \\{0\\}$

**Junior:** "So we're checking whether we can get something for nothing?"

**Senior:** "Exactly. If K intersects $L^2_+$ at a non-zero point, we have a positive payoff with zero cost—arbitrage."

---

### Step 1: Is 0 in the Interior of K?

**Senior:** "Let's think about the geometry. Our cone K is the line spanned by S_T - 100 = (10, 0, -10)."

**Junior:** "So it's a 1D line in $\mathbb{R}^3$?"

**Senior:** "Yes. Can 0 be an interior point of a line?"

**Junior:** "No! Any ball around 0 will contain points not on the line."

**Senior:** "Correct. Since K lives in a proper subspace (dimension 1 < dimension 3), it has *empty interior*. Therefore 0 is a **boundary point** of K."

**Why this matters**: In incomplete markets, the attainable cone doesn't fill the whole space. There are "missing dimensions"—directions we can't reach by trading.

---

### Step 2: The Separation Theorem

**Senior:** "Because 0 is on the boundary of K and not in the interior of $K - L^2_+$, we can separate K from $L^2_+$ with a hyperplane."

**Hahn–Banach separation theorem**: There exists a continuous linear functional $\Lambda: L^2 \to \mathbb{R}$ such that:
1. $\Lambda(X) \le 0$ for all X ∈ K
2. $\Lambda(Y) \gt 0$ for all Y ∈ $L^2_+$, $Y \neq 0$

**Junior:** "So $\Lambda$ sits between the two cones?"

**Senior:** "Exactly. Think of $\Lambda$ as defining a hyperplane (the set where $\Lambda(H) = 0$). Everything in K is on one side, everything in $L^2_+$ is on the other."

---

### Step 3: Constructing the Separating Functional

**Senior:** "From Exercise 30.9.13, we know state-price vectors q(p) = (p, 1-2p, p) with p ∈ (0, 0.5). The open interval here is for *strictly positive* state prices needed for the separating-functional / ELMM direction of FTAP, while the closed interval [0, 0.5] at Step 4 of Exercise 30.9.13 is the full no-arb pricing-interval boundary (super/sub-hedging endpoints). Let's pick, say, p = 0.25:

$$
q = (0.25, 0.5, 0.25)
$$

Define:

$$
\Lambda_q(H) = \mathbb{E}_q[H] = 0.25 \cdot H(\omega_u) + 0.5 \cdot H(\omega_f) + 0.25 \cdot H(\omega_d)
$$

**Check condition 1** (zero-cost trades have non-positive price):

For X = Δ (S_T - 100) ∈ K:

$$
\Lambda_q(X) = \Delta \cdot \Lambda_q(S_T - 100)
$$

$$
= \Delta \cdot [0.25 \cdot 10 + 0.5 \cdot 0 + 0.25 \cdot (-10)]
$$

$$
= \Delta \cdot [2.5 + 0 - 2.5] = 0   \checkmark
$$

**Check condition 2** (positive payoffs have positive price):

For $Y \ge 0$, $Y \neq 0$:

$$
\Lambda_q(Y) = 0.25 \cdot Y(\omega_u) + 0.5 \cdot Y(\omega_f) + 0.25 \cdot Y(\omega_d) \gt 0
$$

since q > 0 and $Y \ge 0$ with $Y \neq 0$. ✓

**Senior:** "The functional $\Lambda_q$ separates K and $L^2_+$. Its representing vector q is the **state-price density**—also known as the risk-neutral probabilities."

---

### Step 4: The Geometric Picture

```
          Payoff ↑
                    │
      L⁺ (positive  │   • Normal vector = q = (0.25, 0.5, 0.25)
       payoffs)     │  /
          \         │ /
           \        │/  Separating hyperplane: Λ(H) = 0
            \       │
             \______│_________ K (attainable gains) →
                    │

In 3D: K is a line, L⁺ is a cone, and the hyperplane {Λ = 0}
sits between them with normal direction q.
```

**Junior:** "So the state-price vector is perpendicular to the separating hyperplane?"

**Senior:** "Yes! In fact, q *is* the gradient (normal vector) of the hyperplane. This is why we call q the 'pricing kernel' or 'state-price density'—it encodes the linear functional that prices all assets."

---

### 💡 The Fundamental Insight

**No-arbitrage** ⇔ **Existence of q > 0** such that:

$$
\mathbb{E}_q[\text{gain from zero cost}] = 0
$$

$$
\mathbb{E}_q[\text{positive payoff}] \gt 0
$$

This is the **First Fundamental Theorem of Asset Pricing** (FTAP Part I).

**Senior:** "In continuous time, q becomes the Radon–Nikodým derivative $dℚ/dℙ$, and the FTAP says: no-arbitrage ⇔ existence of an equivalent martingale measure $\mathbb{Q}$."

---

### 🏦 Finance Application: Calibration and Arbitrage Detection

**In practice:**
1. **Calibration routines** fit q to observed option prices. If no q > 0 fits, the market has arbitrage.
2. **Arbitrage scanners** check whether implied state prices are positive. Negative state prices → immediate alarm.
3. **Model validation** verifies that pricing models preserve positivity of q under all scenarios.

**Real-world failure mode**: If butterfly spreads trade at negative prices, the implied q has negative components. That's an arbitrage signal.

**Chapter 15 (§15.1) connection**: This separation argument is the core of the FTAP proof. State-price vectors certify no-arbitrage.

---

### 🎯 Interview Gold

**Q:** "How do you test for arbitrage in a discrete model?"

**A:** "I check whether there exists a strictly positive state-price vector q > 0 that prices all traded assets correctly. If yes, no arbitrage. If no, arbitrage exists. Geometrically, this is equivalent to separating the attainable cone from the positive cone with a linear functional."

**Q:** "What if state prices are non-negative but some components are zero?"

**A:** "That's a boundary case. If $q_i = 0$ for some state $\omega_i$ with $\mathbb{P}(\omega_i) \gt 0$, then the digital payoff $\mathbf{1}_{\omega_i}$ has price 0 under the candidate state-price vector but pays \$1 with positive ℙ-probability — that's an arbitrage. For strong no-arbitrage, we need q > 0 everywhere."

---

### ⚠️ Common Mistakes

1. **Forgetting closedness**: Separation requires $K - L^2_+$ to be closed. Without this, "approximate arbitrage" can slip through.
2. **Allowing q = 0 in some states**: Strict positivity q > 0 is needed for no-arbitrage. $q \ge 0$ isn't enough.
3. **Confusing interior with span**: Just because K spans a subspace doesn't mean 0 is interior. Only ambient dimension matters.
4. **Not checking equivalence**: The measure $\mathbb{Q}$ defined by q must be equivalent to $\mathbb{P}$ (same null sets). Otherwise we lose information.

---

### 🔧 Practical Check

**Algorithm to test no-arbitrage:**
```
1. Solve for state prices q ≥ 0 matching traded assets
2. Check if q > 0 (strictly positive)
3. If yes → no arbitrage (q is the separator)
4. If no → arbitrage exists (cone intersection is non-empty)
```

**Python snippet:**
```python
import numpy as np
from scipy.optimize import linprog

# Check if arbitrage exists by searching for a strictly-positive (interior)
# state-price vector via a Chebyshev-center LP: maximize the smallest q_i.
# A pure feasibility LP returns a vertex (with zero coordinates) even when
# strictly-positive q exist, so we explicitly maximize t = min_i q_i.
def check_arbitrage(payoffs, prices):
    """
    payoffs: array of shape (n_states, n_assets)
    prices:  array of shape (n_assets,)
    Returns: (has_arbitrage, state_prices)
    No-arbitrage iff the Chebyshev-center value t* > 0.
    """
    n_states = payoffs.shape[0]
    # Decision variable x = [q_1, ..., q_n, t]; objective: minimize -t.
    c = np.zeros(n_states + 1)
    c[-1] = -1.0
    # Equality: payoffs^T @ q = prices, sum(q) = 1 (bond price = 1, r = 0).
    A_eq_q = np.vstack([payoffs.T, np.ones(n_states)])
    A_eq = np.hstack([A_eq_q, np.zeros((A_eq_q.shape[0], 1))])
    b_eq = np.hstack([prices, 1])
    # Inequality: t <= q_i  <=>  -q_i + t <= 0.
    A_ub = np.hstack([-np.eye(n_states), np.ones((n_states, 1))])
    b_ub = np.zeros(n_states)
    bounds = [(0, None)] * n_states + [(None, None)]
    result = linprog(c, A_eq=A_eq, b_eq=b_eq, A_ub=A_ub, b_ub=b_ub,
                     bounds=bounds, method='highs')
    if not result.success:
        return True, None
    q = result.x[:n_states]
    t_star = result.x[-1]
    if t_star > 1e-9:
        return False, q   # interior state-price vector certifies no-arb
    return True, None     # boundary or empty -> arbitrage

# Example: our toy market
payoffs = np.array([[1, 110],
                     [1, 100],
                     [1, 90]])  # rows = states, cols = [bond, stock]
prices = np.array([1, 100])

has_arb, q = check_arbitrage(payoffs, prices)
print(f"Arbitrage: {has_arb}")
if not has_arb:
    print(f"State prices (Chebyshev center): {q}")
# Output:
# Arbitrage: False
# State prices (Chebyshev center): [0.33333333 0.33333333 0.33333333]
#
# Note: the toy market is incomplete (3 states, 2 traded assets), so state
# prices form the one-parameter family q(p) = (p, 1-2p, p), p in (0, 0.5).
# The Chebyshev center maximizes min_i q_i and lands at p = 1/3, giving the
# uniform vector above. Any other interior p (e.g. p = 0.25 used in Step 3)
# also certifies no-arbitrage.
```

---

### ✅ Key Takeaways

1. **No-arbitrage = Separation**: The attainable cone K and positive cone $L^2_+$ are separated by a hyperplane.
2. **State prices = Normal vector**: The state-price density q is the normal to the separating hyperplane.
3. **FTAP Part I**: No-arbitrage ⇔ existence of q > 0 pricing all assets consistently.
4. **Incomplete markets**: The attainable cone lives in a proper subspace, so 0 is on its boundary.
5. **Practical test**: Solve for $q \ge 0$ matching market prices. If q > 0, no arbitrage.

Concept tags: `FUNC_ANAL_025` (Separating hyperplanes and state prices), `FUNC_ANAL_026` (Boundary geometry of attainable cones).

---

<a id="exercise-30-9-15"></a>
## Exercise 30.9.15 — Weak Topology and Closedness ⭐⭐

### The Big Picture: Why Weak Convergence Matters for FTAP

**Senior:** "Here's a subtle but crucial point. When we apply separation theorems like Kreps–Yan, we need the attainable cone to be *closed*. But closed in *which* topology? Norm topology or weak topology? This exercise shows why weak closedness is the right condition, using one of the most beautiful counterexamples in analysis."

### The Setup: Oscillating Functions

We work on [0, 1] with Lebesgue measure. Define:

$$
X_n(t) = \sqrt{2} \sin(2\pi n t),   n = 1, 2, 3, \ldots
$$

These are unit-norm oscillating functions:

$$
\lVert X_n \rVert_2^2 = \int_0^1 2 \sin^2(2\pi n t)   dt = 1
$$

**Question**: Does X_n converge to 0? In what sense?

---

### Step 1: No Strong Convergence

**Junior:** "If I plot these functions, they oscillate faster and faster. Do they converge to 0?"

**Senior:** "Let's check the norm. If X_n → 0 strongly in L^2, we'd need $\lVert X_n - 0 \rVert_2 \to 0$."

$$
\lVert X_n \rVert_2 = 1 \text{ for all } n
$$

**Junior:** "So the norm stays at 1 forever?"

**Senior:** "Exactly. The sequence *doesn't* converge strongly to 0. Each X_n has unit energy, even though it oscillates faster."

**Intuition**: Think of a wave on a rope. You shake it faster and faster, but the *total energy* stays constant. That's what's happening here—the oscillations speed up, but the L^2 norm (energy) doesn't decay.

---

### Step 2: Weak Convergence to 0

**Senior:** "But here's the twist. Even though X_n doesn't converge strongly, it *does* converge weakly to 0."

**Definition (Weak convergence)**: $X_n \rightharpoonup 0$ weakly if:

$$
\langle X_n, f \rangle = \int_0^1 X_n(t) f(t)   dt \to 0   \text{for all } f \in L^2
$$

**Proof using Riemann–Lebesgue**:

Fix any f ∈ L^2[0, 1]. We have:

$$
\langle X_n, f \rangle = \sqrt{2} \int_0^1 \sin(2\pi n t) f(t)   dt
$$

The Riemann–Lebesgue lemma (e.g., Rudin, *Real and Complex Analysis*) says: if $f \in L^1$, then

$$
\int_0^1 \sin(2\pi n t) f(t)   dt \to 0   \text{as } n \to \infty
$$

Since $f \in L^2 \subseteq L^1$ on [0,1], the integral vanishes. Therefore:

$$
\langle X_n, f \rangle \to 0   \checkmark
$$

**Junior:** "So weak convergence doesn't care about the norm, only about inner products?"

**Senior:** "Exactly! Weak convergence tests the sequence against *all* directions in the space. Even though X_n has constant energy, that energy is spread over increasingly high frequencies, so it 'washes out' when paired with any fixed function."

---

### Step 3: Why This Matters for FTAP

**Senior:** "Now imagine you're a trader trying to build an arbitrage. You construct a sequence of strategies X_n that oscillate faster and faster. Each strategy has bounded risk (norm = 1), but in the limit, the payoff might converge weakly to something positive."

**The danger**: If the attainable cone K is only *strongly* closed:
- The sequence X_n ∈ K (admissible strategies)
- $X_n \rightharpoonup 0$ weakly
- But $0 \notin \text{strong closure of } \\{X_n\\}$ (norm doesn't go to 0)

If we only check strong closedness, the weak limit 0 might *not* be in K, even though it's approachable by admissible strategies. This opens the door to **approximate arbitrage**.

**Kreps–Yan fix**: Require K to be closed in the **weak-\* topology** of $L^\infty$ (which is the topology induced by its predual $L^1$). This ensures:

$$
X_n \in K,\quad X_n \rightharpoonup X   \Rightarrow   X \in K
$$

---

### Step 4: Intuition via Fourier Picture

**Senior:** "Let me give you another view. Think of L^2[0,1] as having a Fourier basis:

$$
\\{\sqrt{2} \sin(2\pi n t), \sqrt{2} \cos(2\pi n t)\\}_{n=1}^\infty
$$

Our X_n is just the n-th sine basis element."

**Junior:** "So each X_n is orthogonal to all the others?"

**Senior:** "Yes! And to *any* fixed f ∈ L^2, the projection $\langle f, X_n \rangle$ decays to 0 by Parseval—f's Fourier coefficients are square-summable, so the tail goes to 0."

**Key insight**: Weak convergence captures "convergence in average against test functions," not pointwise or in norm. High-frequency oscillations average out.

---

### 💡 The Geometric Intuition

Think of L^2 as an infinite-dimensional space with coordinates (Fourier modes). The sequence X_n is:

$$
X_1 = (1, 0, 0, \ldots),   X_2 = (0, 1, 0, \ldots),   X_3 = (0, 0, 1, \ldots), \ldots
$$

**Strongly**: These vectors don't converge because they all have norm 1 and stay far apart.

**Weakly**: Against any fixed vector $f = (f_1, f_2, f_3, \ldots)$, the inner product $\langle X_n, f \rangle = f_n \to 0$ because $\sum |f_n|^2 \lt \infty$.

**Senior:** "Weak convergence 'forgets' where the mass is, remembering only projections. That's powerful for FTAP because strategies can oscillate in crazy ways, but if they're weakly convergent, the limit is still admissible."

---

### 🏦 Finance Application: Rapid Trading Strategies

**Real-world analogy**: High-frequency trading strategies that flip positions rapidly (oscillate). Each snapshot looks like X_n—bounded risk, but high churn.

**Risk control challenge**: How do we ensure the limit of such strategies is admissible? Answer: impose bounds that make the strategy set **weakly-\* closed**.

**Practical conditions**:
1. **Position limits**: Cap $\lVert X_n \rVert_\infty$ so extreme positions are ruled out.
2. **No doubling**: Ban strategies where positions grow exponentially (classic example: martingale betting).
3. **Admissibility**: Require wealth processes bounded below—this is the key condition ensuring weak-* closedness in L^∞.

**Chapter 15 (§15.3) connection**: The FTAP proof requires K weakly-* closed. Without it, approximate arbitrage (free lunches with vanishing risk) can slip through.

---

### 🎯 Interview Gold

**Q:** "What's the difference between strong and weak convergence?"

**A:** "Strong convergence in L^2 means $\lVert X_n - X \rVert_2 \to 0$—norm distance goes to 0. Weak convergence means $\langle X_n, f \rangle \to \langle X, f \rangle$ for all f—projections converge, but norm distance might not. Example: orthonormal basis elements converge weakly to 0 but not strongly."

**Q:** "Why does FTAP need weak closedness?"

**A:** "Because trading strategies can oscillate rapidly without creating obvious arbitrage. Weak-* closedness ensures the limit of any admissible sequence remains admissible, preventing approximate arbitrage from high-frequency oscillations."

---

### ⚠️ Common Mistakes

1. **Assuming weak ⇒ strong**: Weak convergence is strictly weaker. Don't expect norms to converge.
2. **Ignoring topology in FTAP**: The theorem statement specifies weak-* closure. Using norm closure gives a false result.
3. **Not checking admissibility**: In L^∞, weak-* closedness typically comes from a uniform lower bound on wealth processes.
4. **Confusing L^2 weak with L^∞ weak-\***: These are different topologies! In FTAP, we usually work with L^∞ and its dual L^1.

---

### 🔧 Practical Check

**How to verify weak-* closedness in practice**:
```
1. Define admissible strategies: e.g., wealth X_t ≥ -C for all t
2. Show this bound is preserved under weak-* limits
3. Use Banach-Alaoglu: bounded sets in L^∞ are weak-* compact
4. Conclude: attainable cone K is weak-* closed
```

**Python simulation (illustrating weak convergence)**:
```python
import numpy as np
import matplotlib.pyplot as plt

# Define X_n(t) = sqrt(2) * sin(2πnt)
def X_n(n, t):
    return np.sqrt(2) * np.sin(2 * np.pi * n * t)

# Test weak convergence: ⟨X_n, f⟩ → 0
t = np.linspace(0, 1, 1000)
f = t * (1 - t)  # Smooth test function

inner_products = []
for n in range(1, 50):
    X = X_n(n, t)
    inner_prod = np.trapezoid(X * f, t)  # Approximate integral
    inner_products.append(inner_prod)

plt.plot(inner_products)
plt.xlabel('n')
plt.ylabel('⟨X_n, f⟩')
plt.title('Weak convergence: inner product → 0')
plt.axhline(0, color='red', linestyle='--')
plt.show()

# Verify norms stay at 1
norms = [np.sqrt(np.trapezoid(X_n(n, t)**2, t)) for n in range(1, 50)]
print(f"Norms: {norms[:5]}... (all ≈ 1)")
# Output: Norms: [1.0, 1.0, 1.0, 1.0, 1.0]... (all ≈ 1)
```

---

### ✅ Key Takeaways

1. **Weak ≠ Strong**: X_n can converge weakly without converging strongly (oscillating sequences).
2. **FTAP needs weak closedness**: To rule out approximate arbitrage from oscillatory strategies.
3. **Admissibility ⇒ Closedness**: Bounded-below wealth processes ensure weak-* closedness of the attainable cone.
4. **Riemann–Lebesgue**: High-frequency oscillations average out against any fixed test function.
5. **Practical rule**: Always check which topology the theorem requires (norm, weak, or weak-*).

Concept tags: `FUNC_ANAL_027` (Weak vs strong convergence), `FUNC_ANAL_028` (Weak closedness in FTAP).

---

<a id="exercise-30-9-16"></a>
## Exercise 30.9.16 — Kreps–Yan/NFLVR Map ⭐⭐⭐

### The Big Picture: From NFLVR to Risk-Neutral Measures

**Senior:** "Now we tie everything together. 'No Free Lunch with Vanishing Risk' sounds like financial jargon, but it's really a clean geometric statement: the attainable cone can't approach positive payoffs. The Kreps–Yan theorem then converts this geometric fact into the existence of a risk-neutral measure. Let me show you the machinery."

### The Setup: NFLVR as a Closure Condition

**Attainable cone**: K = terminal gains from zero initial capital

**Augmented cone**: $C = K - L^\infty_+$ = attainable gains minus a non-negative claim (super-hedgeable from zero)

**NFLVR condition**:

$$
\overline{C}^{ \lVert \cdot \rVert_\infty} \cap L^\infty_+ = \\{0\\}
$$

**Junior:** "What does that mean in English?"

**Senior:** "It says: even if you take the limit of admissible strategies, you can't approach a strictly positive payoff. No 'free lunches,' even asymptotically."

---

### Step 1: Translating NFLVR to Geometry

**Senior:** "Let's unpack this. The set $C = K - L^\infty_+$ contains all terminal wealths you can achieve from zero initial cost, minus any non-negative payoff."

**Junior:** "So if X ∈ C, it means there's some admissible gain Y ∈ K and some non-negative $Z \ge 0$ such that X = Y - Z?"

**Senior:** "Exactly. If C intersected $L^\infty_+$ at a non-zero point, we'd have:

$$
0 \le X = Y - Z   \Rightarrow   Y \ge Z \ge 0
$$

so Y is a positive gain with zero cost—arbitrage!"

**NFLVR strengthens this**: Not only does $C \cap L^\infty_+ = \\{0\\}$ now, but even in the *limit* (closure), we can't approach a positive payoff.

---

### Step 2: The Kreps–Yan Separation

**Senior:** "Once we have NFLVR, the Kreps–Yan theorem says: there exists a strictly positive linear functional $\Lambda: L^\infty \to \mathbb{R}$ such that:
1. $\Lambda(X) \le 0$ for all X ∈ C
2. $\Lambda(Y) \gt 0$ for all Y ∈ $L^\infty_+$, $Y \neq 0$

Think of $\Lambda$ as a 'pricing functional'—it assigns a 'price' to every payoff."

**Junior:** "And this $\Lambda$ is the separator between C and $L^\infty_+$?"

**Senior:** "Yes! Because C is closed and disjoint from $L^\infty_+ \setminus \\{0\\}$, they can be separated by a hyperplane. The normal to that hyperplane is $\Lambda$."

---

### Step 3: From $\Lambda$ to a Measure

**Senior:** "Now for the magic. $\Lambda$ is a strictly positive continuous linear functional on L^∞. The dual of L^∞ is the space of finitely additive measures (ba), not just L^1. By the Yosida–Hewitt decomposition, $\Lambda$ splits into a countably additive part (represented by some density in L^1) and a purely finitely additive part. Under the FTAP/NFLVR setup, we can take the countably additive part and normalise it to obtain an equivalent probability measure $\mathbb{Q}$ so that, on the relevant payoff class,

$$
\Lambda(H) = \mathbb{E}_{\mathbb{Q}}[H].
$$

In finite/discrete models (like this one), $\Lambda$ is represented directly by the state-price vector q, and $\mathbb{Q}$ is exactly the probability measure with those state prices (since the bond price is 1 and the risk-free rate is 0, the state-price vector q itself is a probability distribution; in general, q = (dQ/dP) · 1/B_T)."

**Junior:** "And equivalence to $\mathbb{P}$?"

**Senior:** "Strict positivity and normalisation ($\Lambda(1)=1$) imply $\mathbb{Q}(A)\gt 0$ whenever $\mathbb{P}(A)\gt 0$. In finite models this is immediate since all state prices are strictly positive; in general FTAP hypotheses ensure equivalence. This is the **equivalent martingale measure** promised by FTAP."

---

### Step 4: The FTAP Conclusion

**First Fundamental Theorem of Asset Pricing**:

$$
\text{NFLVR}   \Longleftrightarrow   \exists   \mathbb{Q} \sim \mathbb{P} \text{ such that } \frac{S_t}{B_t} \text{ is a } \mathbb{Q}\text{-martingale}
$$

**Senior:** "In our discrete setting, this means discounted asset prices have $\mathbb{Q}$-expectation equal to their current price:

$$
S_0 = \mathbb{E}_{\mathbb{Q}}[S_T]
$$

That's risk-neutral pricing!"

---

### Step 5: The Kreps–Yan Checklist (for Pricing Memos)

**Senior:** "Before you write 'By Kreps–Yan, $\mathbb{Q}$ exists' in any model document, you must verify these five conditions:"

1. **Banach space**: Payoffs live in $L^\infty(\Omega, \mathcal{F}, \mathbb{P})$.
   - *Why*: Kreps–Yan requires a dual pair (L^∞, L^1).
2. **Admissibility**: Trading strategies produce terminal wealths bounded from below.
   - *Why*: Ensures $C \subseteq L^\infty$ (no unbounded losses).
3. **Cone properties**: K is a convex cone containing $-L^\infty_+$.
   - *Why*: Ensures $C = K - L^\infty_+$ is the right set for super-hedging.
4. **Closedness**: C is closed in the $\lVert \cdot \rVert_\infty$ (or weak-*) topology.
   - *Why*: Without closedness, separation fails. This is where Exercise 30.9.15 matters!
5. **NFLVR verification**: $\overline{C} \cap L^\infty_+ = \\{0\\}$.
   - *Why*: This is the geometric no-arbitrage condition separation needs.

**Junior:** "So if any of these fail, we can't apply Kreps–Yan?"

**Senior:** "Correct. Most commonly, closedness fails when strategies allow 'doubling' (think: martingale betting). That's why real markets have position limits and margin requirements—to enforce admissibility."

---

### 💡 The Intuition: NFLVR as a Gap

Think of payoff space with two regions:
- **Bad region**: $C = K - L^\infty_+$ (attainable from zero, minus something positive)
- **Good region**: $L^\infty_+$ (strictly positive payoffs)

**NFLVR** = "Even in the limit, the bad region doesn't touch the good region."

**Kreps–Yan** = "If there's a gap, we can slide a hyperplane in between. That hyperplane is defined by $\mathbb{Q}$."

```
    L^∞_+ (positive payoffs)
       /|
      / |
     /  |  ← Hyperplane: E_Q[H] = 0
    /   |
   /    |
  /_____•_______ C = K - L^∞_+ (attainable minus positive)
      0

The measure Q is the 'tilt' of the hyperplane.
```

---

### 🏦 Finance Application: Model Validation Workflow

**In practice, model validation docs literally follow this checklist:**

```markdown
### Arbitrage-Free Verification

1. [✓] Payoff space: L^∞(Ω, F, P) confirmed for terminal horizon T.
2. [✓] Admissibility: Wealth processes X_t ≥ -C for collateral constant C = $1M.
3. [✓] Cone structure: Zero-cost gains form convex cone K.
4. [✓] Closedness: Verified via bounded-below condition (no doubling).
5. [✓] NFLVR: Stress-tested 10,000 strategies; no sequence approaches positive payoff.

Conclusion: By Kreps–Yan, equivalent martingale measure Q exists.
State prices calibrated to vanilla option surface (see Appendix B).
```

**If step 4 or 5 fails**, the model is rejected—no risk-neutral pricing allowed.

**Chapter 15 (§15.3) connection**: This is the validation behind every pricing model. Without checking NFLVR, you can't justify using $\mathbb{Q}$ to price.

---

### 🎯 Interview Gold

**Q:** "What is NFLVR?"

**A:** "No Free Lunch with Vanishing Risk. It's the condition that the closure of attainable gains (minus positive payoffs) doesn't intersect strictly positive claims. Equivalently, you can't build a sequence of strategies whose limit is a positive payoff with zero cost."

**Q:** "How does NFLVR lead to risk-neutral measures?"

**A:** "Via Kreps–Yan: NFLVR ensures the cone $C = K - L^\infty_+$ is closed and disjoint from $L^\infty_+ \setminus \\{0\\}$. Separation yields a strictly positive linear functional $\Lambda$. By the Yosida–Hewitt decomposition of $(L^\infty)^\ast$, $\Lambda$ has a countably additive part that defines a probability measure $\mathbb{Q}$ (equivalent to $\mathbb{P}$ under FTAP hypotheses), and pricing is given by $\mathbb{E}_{\mathbb{Q}}[\cdot]$. In finite models, this reduces to state prices."

**Q:** "What's the difference between no-arbitrage and NFLVR?"

**A:** "No-arbitrage says $K \cap L^\infty_+ = \\{0\\}$ **now**. NFLVR says $\overline{K - L^\infty_+} \cap L^\infty_+ = \\{0\\}$ **in the limit**. The latter rules out approximate arbitrage from sequences of strategies."

---

### ⚠️ Common Mistakes

1. **Skipping closedness**: Assuming C is closed without verifying admissibility conditions. This is the #1 failure mode.
2. **Confusing NFLVR with NBA**: No-arbitrage is weaker. You need NFLVR for continuous-time FTAP.
3. **Forgetting equivalence**: The measure $\mathbb{Q}$ must be equivalent to $\mathbb{P}$. If not, you lose information.
4. **Not checking duality**: Kreps–Yan needs (L^∞, L^1) duality. Make sure your payoff space is L^∞, not L^2.

---

### 🔧 Practical Algorithm

**To verify NFLVR numerically (discrete models)**:
```
1. Generate candidate arbitrage sequences {X_n}
2. For each sequence:
   a. Check if X_n ∈ C (zero cost, admissible)
   b. Check if X_n → X in L^∞
   c. Check if X ≥ 0, X ≠ 0
3. If any sequence satisfies (a)+(b)+(c) → NFLVR violated
4. If none do → NFLVR likely holds (heuristic check)
```

**Python snippet (toy check)**:
```python
import numpy as np

def check_nflvr(payoff_matrix, prices, n_simulations=1000):
    """
    payoff_matrix: (n_states, n_assets)
    prices: (n_assets,)
    Returns: True if NFLVR likely holds, False otherwise
    """
    n_states, n_assets = payoff_matrix.shape
    
    for _ in range(n_simulations):
        # Random strategy
        theta = np.random.randn(n_assets)
        
        # Zero-cost condition
        cost = np.dot(theta, prices)
        if abs(cost) > 1e-6:
            continue
        
        # Terminal payoff
        payoff = payoff_matrix @ theta
        
        # Check if positive and bounded below
        if np.all(payoff >= -1e-6) and np.any(payoff > 1e-6):
            print(f"Potential arbitrage: {theta}")
            return False
    
    return True

# Example
payoffs = np.array([[1, 110], [1, 100], [1, 90]])
prices = np.array([1, 100])

if check_nflvr(payoffs, prices):
    print("NFLVR appears to hold")
else:
    print("NFLVR violated - arbitrage found!")
```

---

### ✅ Key Takeaways

1. **NFLVR = Separation condition**: The attainable cone C stays away from strictly positive payoffs, even in the limit.
2. **Kreps–Yan bridge**: Converts geometric separation into existence of $\mathbb{Q}$.
3. **Five-point checklist**: Before invoking Kreps–Yan, verify Banach space, admissibility, cone, closedness, NFLVR.
4. **Practical validation**: Model docs must show each condition holds. Skipping closedness is the most common error.
5. **FTAP output**: NFLVR ⇔ $\exists \mathbb{Q} \sim \mathbb{P}$ making discounted prices martingales.

Concept tags: `FUNC_ANAL_029` (NFLVR as separation), `FUNC_ANAL_030` (Kreps–Yan checklist).

---

<a id="exercise-30-9-17"></a>
## Exercise 30.9.17 — FTAP Architecture Ordering ⭐⭐

### The Big Picture: Building the FTAP, Brick by Brick

**Senior:** "The Fundamental Theorem of Asset Pricing isn't a single theorem—it's a construction project. Think of it like building a bridge: get the order wrong, and it collapses. Let me show you the exact blueprint, then we'll identify where things typically go wrong."

### The FTAP Construction Blueprint

**Senior:** "Here are the eight steps, in order. Miss one, and the whole proof fails."

---

### Step 1: Specify the Payoff Space

**What**: Choose $L^\infty(\Omega, \mathcal{F}, \mathbb{P})$ as the space of discounted terminal claims.

**Why**: We need a Banach space where Kreps–Yan applies. L^∞ is dual to L^1, giving us the right duality pairing for separation.

**Alternative**: Some proofs use L^0 (convergence in probability) or L^2. Each requires different separation theorems.

**Junior:** "Why L^∞ specifically?"

**Senior:** "Because real payoffs are bounded (can't lose more than you invest). Also, L^∞ has the weak-* topology we need for closedness."

---

### Step 2: Define Admissible Strategies

**What**: Specify trading strategies $\theta$ such that wealth processes $X_t = (S_t, \theta)$ satisfy:

$$
X_t \ge -C   \text{for some constant } C \text{ (bounded from below)}
$$

**Why**: Without this, the attainable cone can "escape to infinity," breaking closedness.

**Junior:** "So we're ruling out strategies that could blow up?"

**Senior:** "Yes. Think of it as a margin requirement: you can't go infinitely short. This is the *admissibility* condition that makes the math work."

---

### Step 3: Define the Zero-Cost Gain Cone

**What**: 

$$
K = \\{X_T : X_0 = 0,   X_t \text{ admissible}\\}
$$

Terminal payoffs achievable from zero initial capital.

**Why**: This is the set of "free bets." If any element of K is strictly positive, that's arbitrage.

---

### Step 4: Augment to Super-Hedging Cone

**What**:

$$
C = K - L^\infty_+ = \\{X - Z : X \in K, Z \ge 0\\}
$$

**Why**: We're not just checking $K \cap L^\infty_+ = \\{0\\}$. We want to rule out "super-hedging arbitrage": getting a payoff X that dominates a positive payoff Z.

**Junior:** "So C is bigger than K?"

**Senior:** "Yes. It contains everything you can get for free, minus something positive. If C touches $L^\infty_+$, you can get something for nothing."

---

### Step 5: Establish Closedness of C

**What**: Prove C is closed in the $\lVert \cdot \rVert_\infty$ or weak-* topology.

**How**: Use the admissibility bound $X_t \ge -C$. This typically involves:
- Bounded-below wealth ⇒ no doubling strategies
- Compactness arguments (Banach-Alaoglu for weak-*)
- Delbaen–Schachermayer (1994) for rigorous proof

**Why critical**: Without closedness, separation theorems fail. You can have *approximate* arbitrage that slips through.

**Senior:** "This is where most real-world failures happen. If your strategy set allows doubling (martingale betting), C is *not* closed, and the FTAP proof collapses."

---

### Step 6: Impose NFLVR

**What**: Verify:

$$
\overline{C} \cap L^\infty_+ = \\{0\\}
$$

**How**: 
- Empirically: simulate strategies, check no sequence approaches positive payoff
- Theoretically: use economic arguments (trading costs, position limits)

**Why**: This is the "gap" that allows separation. Without it, C and $L^\infty_+$ touch, and there's no hyperplane between them.

---

### Step 7: Apply Separation (Kreps–Yan)

**What**: Invoke Kreps–Yan theorem to get a strictly positive $\Lambda: L^\infty \to \mathbb{R}$ such that:

$$
\Lambda(C) \le 0,   \Lambda(L^\infty_+ \setminus \\{0\\}) \gt 0
$$

**Why**: This is the bridge from geometry (separation) to probability (measures).

---

### Step 8: Normalize $\Lambda$ to a Measure

**What**: Set $\mathbb{Q}(A) = \Lambda(\mathbf{1}_A) / \Lambda(1)$ to get a probability measure.

**Check**:
- $\mathbb{Q}(\Omega) = 1$ ✓
- $\mathbb{Q} \sim \mathbb{P}$ (equivalence from strict positivity) ✓
- Discounted prices are $\mathbb{Q}$-martingales ✓

**Conclusion**: 

$$
\text{FTAP Part I: } \text{NFLVR} \Longleftrightarrow \exists \mathbb{Q} \sim \mathbb{P} \text{ (EMM)}
$$

$$
\text{FTAP Part II: } \text{Complete market} \Longleftrightarrow \mathbb{Q} \text{ is unique}
$$

---

### The Critical Failure Mode: Closedness

**Senior:** "Let me show you exactly where things break."

**Scenario**: Suppose we allow a doubling strategy:
- Start with \$1
- Bet on coin flip: heads ⇒ win \$1, tails ⇒ double your bet
- Keep doubling until you win

**Why it breaks FTAP**:
- Each finite strategy is admissible (bounded loss)
- But the *limit* as you keep doubling ⇒ infinite loss potential
- The set C is *not* closed: the limit falls outside

**Result**: $\overline{C} \cap L^\infty_+ \neq \\{0\\}$, so NFLVR fails. No separation, no $\mathbb{Q}$.

**Junior:** "So that's why casinos have table limits?"

**Senior:** "Exactly! And it's why exchanges have position limits. They're enforcing closedness of the admissible strategy set."

---

### 💡 The Assembly Line Metaphor

Think of FTAP as a factory assembly line:
1. Raw materials: payoff space L^∞
2. Parts fabrication: define K and C
3. Quality control: verify closedness (most crucial!)
4. Inspection: check NFLVR
5. Assembly: apply Kreps–Yan
6. Finishing: normalize to $\mathbb{Q}$
7. Shipping: price derivatives with $\mathbb{E}_{\mathbb{Q}}[\cdot]$

**Break any step**, especially #3 (closedness), and the product is defective—no $\mathbb{Q}$, no risk-neutral pricing.

---

### 🏦 Finance Application: Model Approval Workflow

**In practice, getting a pricing model approved follows this exact blueprint:**

```markdown
### Model Approval Document: New Exotic Derivative Pricer

#### Section 1: Payoff Space
- Claims live in L^∞(Ω, F_T, P)
- Bounded by notional × 3 (worst-case loss)

#### Section 2: Admissible Strategies
- Delta hedging with:
  - Position limits: ±10,000 shares
  - Collateral: 20% of notional
  - No doubling: each rebalance ≤ 2× previous

#### Section 3: Attainable Cone K
- Monte Carlo simulation: 100,000 paths
- Zero-cost gains: {X_T : X_0 = 0}

#### Section 4: Super-Hedging Cone C
- Augmented: $C = K - L^\infty_+$
- Verified convexity

#### Section 5: Closedness Verification ⚠️ CRITICAL
- Bounded-below wealth: X_t ≥ -$1M
- No doubling strategies (enforced by limits)
- Conclusion: C is weak-* closed

#### Section 6: NFLVR Check
- Stress test: 1,000 strategy sequences
- None approach positive payoff
- Conclusion: NFLVR holds

#### Section 7: Kreps–Yan Application
- Conditions verified (Steps 1-6) ✓
- Conclusion: EMM Q exists

#### Section 8: Risk-Neutral Measure
- Calibrated Q to vanilla option surface
- Verified: E_Q[S_T/S_0] = exp(rT)
- Price exotics: V_0 = E_Q[e^{-rT} Payoff]

**Approval Status**: ✅ APPROVED
**Reviewer**: Senior Quant, Model Validation
**Date**: 2025-10-31
```

**If Step 5 fails**, the model is REJECTED. No amount of fancy math fixes a failure in closedness.

---

### 🎯 Interview Gold

**Q:** "Walk me through the FTAP proof."

**A:** "It's an eight-step construction:
1. Set up L^∞ payoff space
2. Define admissible strategies (bounded below)
3. Build zero-cost gain cone K
4. Augment to $C = K - L^\infty_+$
5. Establish weak-* closedness of C (critical!)
6. Verify NFLVR: $\overline{C} \cap L^\infty_+ = \\{0\\}$
7. Apply Kreps–Yan separation
8. Normalize to get equivalent martingale measure $\mathbb{Q}$

The lynchpin is closedness—without it, separation fails and no $\mathbb{Q}$ exists."

**Q:** "Where do proofs usually break down?"

**A:** "Closedness (Step 5). If the strategy set allows doubling or unbounded losses, C isn't closed. Then even if there's no finite-step arbitrage, you can build a sequence that approaches one in the limit—Delbaen–Schachermayer call this a 'free lunch with vanishing risk.'"

---

### ⚠️ Common Mistakes

1. **Skipping Step 3**: Trying to separate K directly. You need $C = K - L^\infty_+$ for super-hedging.
2. **Assuming closedness**: Most proofs just say "assume C is closed." In practice, you must *verify* it via admissibility.
3. **Forgetting normalization**: $\Lambda$ from Kreps–Yan isn't automatically a probability. You must normalize.
4. **Weak vs norm topology**: Kreps–Yan needs weak-* closedness, not norm closedness.
5. **Not checking duality**: Only works in (L^∞, L^1) pair. Can't apply to L^2 directly.

---

### 🔧 Practical Checklist

**Before claiming "FTAP applies":**
```
☐ 1. Payoff space is L^∞
☐ 2. Strategies are admissible (bounded below)
☐ 3. Zero-cost cone K is defined
☐ 4. Super-hedging cone C = K - L^∞_+ is formed
☐ 5. Closedness of C is proven (via admissibility)
☐ 6. NFLVR is verified (gap between C and L^∞_+)
☐ 7. Separation theorem is applicable
☐ 8. Functional Λ is normalized to measure Q
```

**Missing any box? FTAP doesn't apply.**

---

### ✅ Key Takeaways

1. **FTAP is a construction**, not a single theorem. Follow the eight-step blueprint.
2. **Closedness is the lynchpin** (Step 5). Without it, everything collapses.
3. **Admissibility enforces closedness**: Bounded-below wealth rules out doubling strategies.
4. **Real markets enforce closedness**: Position limits, margin requirements, collateral—these aren't just risk controls, they're making FTAP work.
5. **Model validation follows this blueprint**: Each step must be documented before a pricing model is approved.

Concept tags: `FUNC_ANAL_031` (FTAP construction flow), `FUNC_ANAL_032` (Closedness as FTAP linchpin).

---

## Summary Box

- **Geometry** (Ex 30.9.12): Hedging is L^2 projection; orthogonal residuals are true unhedgeable risk.
- **Extension** (Ex 30.9.13): Hahn–Banach extends prices but incompleteness makes them interval-valued.
- **Separation** (Ex 30.9.14): State-price vectors are separating functionals certifying no-arbitrage.
- **Topology** (Ex 30.9.15): Weak closedness keeps oscillating strategies from sneaking into the attainable set.
- **NFLVR** (Ex 30.9.16): Kreps–Yan turns "no approximate arbitrage" into existence of $\mathbb{Q}$.
- **Architecture** (Ex 30.9.17): FTAP = closed cone + NFLVR + separation ⇒ equivalent martingale measure.

---

## Checklist for Future You

Before invoking FTAP in any memo, verify:
- [ ] Admissibility bounds ensure C is weakly-* closed  
- [ ] The family of consistent state-price vectors q is documented (quantifies model risk)  
- [ ] Cross-references to Chapter 15 (§§15.1–15.4) are cited  
- [ ] Each abstract step ties back to a desk control: hedging error tracking, valuation uncertainty tolerances, risk-neutral calibration

---

**Next stop**: Exercises 30.9.18–30.9.23 (Part D) dive into local martingales and quadratic variation. Stay curious and keep the functional-analysis map handy—the FTAP relies on it on every page.
