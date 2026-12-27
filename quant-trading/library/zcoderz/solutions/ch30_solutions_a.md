# Chapter 30 Solutions – Part A: Filtrations, Stopping Times & Variations

**📋 [← Back to Chapter 30](../chapters/ch30_stochastic_calculus_probability_foundations_b.md) | [Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 30.9.1: Adapted vs Predictable](#exercise-30-9-1)
- [Exercise 30.9.2: Stopping Times — First Passage](#exercise-30-9-2)
- [Exercise 30.9.3: L^1 vs L^2 for Payoff Stability](#exercise-30-9-3)
- [Exercise 30.9.4: Quadratic vs Finite Variation](#exercise-30-9-4)
- [Exercise 30.9.5: Where Weak Derivatives Matter](#exercise-30-9-5)

---



<a id="exercise-30-9-1"></a>
## Exercise 30.9.1: Adapted vs Predictable

### Problem Statement
Distinguish between adapted and predictable trading rules, repair any rule that "peeks" into the future, and explain why predictability—not mere adaptedness—is the ticket to Itô integration under the usual conditions.

---

### 🎯 Why This Matters (Senior Quant Perspective)

When I started on the desk, I thought "adapted" meant I could use all information *up to now*. My first hedging algorithm got flagged by compliance because it was reading the 10:00:00.000 price to decide the 10:00:00.000 trade. That microsecond matters. Here's the deep truth: **adapted processes let you peek at the present; predictable processes force you to decide on the past.**

In mathematical finance, this distinction isn't pedantic—it's the difference between:
- A legitimate trading strategy vs look-ahead bias that compliance would flag
- A well-defined stochastic integral vs mathematical nonsense
- A true martingale vs a process that just looks like one

### 🧠 Building Intuition: The Trading Floor Analogy

Picture yourself on the trading floor at 09:59:59.995:

**Adapted Strategy (Too Permissive):**
- You're allowed to see the clock tick to 10:00:00.000
- You see the price print at exactly 10:00:00.000
- *Then* you decide whether to trade
- Problem: Your "decision" is contaminated by information from that instant

**Predictable Strategy (The Right Way):**
- At 09:59:59.999, you lock in your order
- The market reveals the 10:00:00.000 price
- Your order executes based on your *predetermined* rule
- Your decision was measurable with respect to $\mathcal{F}_{10:00:00-}$, the "left limit" information

Think of predictability as a **commitment device**: you must commit to your trading rule an infinitesimal moment before execution. This tiny time gap prevents you from incorporating the very information your trade affects.

### 📊 Warm-Up Example: Coin Flips

Before we hit continuous time, let's build intuition with discrete flips.

**Setup:** Three coin flips at t=0,1,2. You observe heads (+1) or tails (-1). Your cumulative wealth is W_0=0, W_1=X_1, W_2=X_1+X_2, etc.

**Strategy 1:** H_1 = 1 (always bet USD 1 on flip 1)
- Is this $\mathcal{F}_0$-measurable? **Yes** (it's constant)
- Predictable? **Yes** (you commit before flip 1)

**Strategy 2:** $H_2 = 1_{\\{W_1 \gt 0\\}}$ (bet USD 1 on flip 2 if you're ahead)
- Is this $\mathcal{F}_1$-measurable? **Yes** (depends on flip 1 outcome)
- Predictable? **Yes** (you can decide at t=1- based on flip 1)

**Strategy 3:** $H_2 = 1_{\\{W_2 \gt 0\\}}$ (bet USD 1 on flip 2 if *flip 2* is heads)
- Is this $\mathcal{F}_1$-measurable? **No!** (depends on flip 2, not observed yet)
- Predictable? **No** (you're peeking into the future)
- This is **clairvoyance**, not trading

### 🔧 Continuous-Time Example: Where the Subtlety Hides

Now let's move to Brownian motion W_t with its natural filtration $(\mathcal F_t)_{t\ge0}$.

### 📋 Step-by-Step Diagnosis & Repair

Let $(\mathcal F_t)_{t\ge0}$ be the Brownian filtration (completed, right-continuous) and S_t a continuous price process.

#### **Strategy 1: Constant Position**

$$
H_t^{(1)} = 2
$$

**Analysis:**
- **Adapted?** Yes (trivially—constants are measurable with respect to any $\sigma$-algebra)
- **Predictable?** Yes (constant processes are automatically predictable)
- **Why safe:** You're not reacting to *anything*. This is a pure directional bet locked in at t=0.

**Trading desk analog:** "I'm long 2 lots of SPX until expiry, no matter what."

---

#### **Strategy 2: Threshold Rule**

$$
H_t^{(2)} = 1_{\\{S_t \gt K\\}}
$$

**Analysis:**
- **Adapted?** Yes (since S_t is $\mathcal F_t$-measurable)
- **Predictable?** **Subtle — the notation invites trouble:**
  - At time t, you're looking at the *current* price S_t
  - To be predictable, you need a representative that is $\mathcal{F}_{t-}$-measurable
  - For a càdlàg process with a jump, S_t might differ from S_t-, so the literal expression fails predictability at jump times
  - For continuous S, $1_{\\{S_t \gt K\\}} = 1_{\\{S_{t-} \gt K\\}}$ a.e., so the process IS predictable as an equivalence class — but the notation is sloppy

**The issue:** Even for continuous paths, when we write $H_t = 1_{\\{S_t \gt K\\}}$, we're implicitly saying "observe S_t, then decide." That's the wrong order.

**Repair:**

$$
\tilde{H}_t^{(2)} = 1_{\\{S_{t-} \gt K\\}}
$$

Now you're explicitly committing based on the left limit. For continuous S, S_t- = S_t, so the values coincide—but the *measurability* is clearer.

**Trading desk analog:** "At 9:59:59.999, if SPX is above 4500, I submit a buy order that executes at 10:00:00.000."

**Junior quant mistake I made:** I coded `if S[t] > K: buy()` instead of `if S[t-1] > K: buy()`. The first looks at the same timestamp as the trade; the second properly lags the decision.

---

#### **Strategy 3: Momentum Signal**

$$
H_t^{(3)} = \frac{S_t - S_{t-\Delta}}{\Delta}
$$

**Analysis:**
- **Adapted?** Yes (both S_t and S_t-Δ are in $\mathcal F_t$)
- **Predictable?** **Depends on how you interpret it:**
  - If H_t means "evaluate S_t at time t," then **no** (same issue as Strategy 2)
  - If H_t is determined *just before* t using S_t-, then **yes**

**The confusion:** In practice, we compute this indicator on a grid: $t_1, t_2, \ldots, t_n$. If we compute H_t_k using S_t_k, we're peeking. If we use S_t_k-1 or S_t_k-, we're predictable.

**Repair:**

$$
\tilde{H}_t^{(3)} = \frac{S_{t-} - S_{t-\Delta}}{\Delta}
$$

**Trading desk analog:** "Our momentum algo calculates the 1-minute return using the last two prints *before* placing the order, not including the current print."

**Why this matters:** High-frequency strategies can't afford even a microsecond of lookahead—regulators and exchanges watch for this.

---

#### **Strategy 4: Conditional Expectation**

$$
H_t^{(4)} = \mathbb{E}[S_T \mid \mathcal F_t]
$$

**Analysis:**
- **Adapted?** Yes (conditional expectation with respect to $\mathcal F_t$ is $\mathcal F_t$-measurable by definition)
- **Predictable?** Yes for continuous $S$ (the natural version of $\mathbb{E}[S_T \mid \mathcal F_t]$ is continuous, hence left-continuous, hence predictable). The subtlety bites only for càdlàg martingales with jumps: there the standard right-continuous version is adapted but not predictable at jump times, and one takes the left-limit $\mathbb{E}[S_T \mid \mathcal{F}_{t-}]$ to get a predictable version.

**The subtlety:** Conditional expectations are equivalence classes of random variables (equal almost surely). We typically pick the càdlàg version, which has right limits. For predictability, we need left limits.

**Explicit predictable representative (needed for jump processes):**

$$
\tilde{H}_t^{(4)} = \lim_{s \uparrow t} \mathbb{E}[S_T \mid \mathcal{F}_s]
$$

For continuous S, this equals $\mathbb{E}[S_T \mid \mathcal{F}_{t-}]$.

**Trading desk analog:** "Our fair-value estimate is based on the information set *just before* the trade, not the instantaneous mid at the trade time."

**Expert insight:** This is why, in Girsanov theory, we require the market price of risk $\theta_t$ to be predictable. If $\theta_t$ peeked at the current increment $\mathrm{d}W_t$, the Radon-Nikodym density wouldn't be a martingale, and the measure change would fail.

---

### 🔬 Why Predictability Enables Itô Integration

Let's build the Itô integral $\int_0^T H_t \mathrm{d}W_t$ step by step.

**Step 1: Approximate with simple processes**

Start with a partition $0 = t_0 \lt t_1 \lt \cdots \lt t_n = T$. Define

$$
H^{(n)}_t = \sum_{k=0}^{n-1} H_{t_k} 1_{(t_k, t_{k+1}]}(t)
$$

Key point: H_t_k is $\mathcal{F}_{t_k}$-measurable, so it's determined *before* the interval (t_k, t_k+1].

**Step 2: Integrate the simple process**

$$
I_n = \sum_{k=0}^{n-1} H_{t_k} \big( W_{t_{k+1}} - W_{t_k} \big)
$$

Notice:
- H_t_k is independent of W_t_k+1 - W_t_k (future increment)
- This ensures $\mathbb{E}[I_n] = 0$ (martingale property)

**Step 3: What goes wrong with adapted but not predictable H?**

Suppose we incorrectly used H_t_k+1 instead:

$$
\tilde{I}_n = \sum_{k=0}^{n-1} H_{t_{k+1}} \big( W_{t_{k+1}} - W_{t_k} \big)
$$

Now H_t_k+1 can depend on W_t_k+1, so it's *correlated* with the increment W_t_k+1 - W_t_k. The expectation might not be zero:

$$
\mathbb{E}\big[ H_{t_{k+1}} (W_{t_{k+1}} - W_{t_k}) \big] \neq 0
$$

This breaks the martingale property—we've created a money pump!

**Conclusion:** Predictability ensures independence between the integrand and the future increment, preserving the "fair game" structure (`NOTATION_012`, `LOCAL_MART_003`).

---

### 🏦 Finance Applications (Cross-Chapter Connections)

#### **Chapter 13: American Options**
When hedging an American put, the holder can exercise at any stopping time $\tau$. Your delta Δ_t must be predictable so that you rebalance *just before* the holder's exercise decision. If Δ_t depended on the holder's action at time t, you'd be hedging after the fact—too late.

**Example:** Suppose the free boundary is at S^*_t = 90 and the current spot is S_t = 90.05. You must decide your hedge at t-: "If S_t- < 90, I expect early exercise, so I adjust my delta accordingly." You can't wait to see if the holder actually exercises at t.

#### **Chapter 14: Girsanov & Change of Measure**
The Radon-Nikodym density process is

$$
Z_t = \exp\Big( -\int_0^t \theta_s \mathrm{d}W_s - \frac{1}{2}\int_0^t \theta_s^2 \mathrm{d}s \Big)
$$

For Z_t to be a true martingale (not just a local martingale), we need:
1. $\theta_t$ to be **predictable** (so the stochastic integral is well-defined)
2. Novikov's condition: $\mathbb{E}\Big[\exp\Big(\frac{1}{2}\int_0^T \theta_s^2 \mathrm{d}s\Big)\Big] \lt \infty$

If $\theta_t$ were merely adapted, the independence structure breaks, and Z_t might not even be a local martingale.

**Numerical check:** For constant $\theta_t = 0.2$ and $T = 1$, the integral $\int_0^T \theta_s^2 \mathrm{d}s = \theta^2 T = 0.04$ is deterministic, so Novikov's condition reduces to $e^{0.02} \approx 1.0202 \lt \infty$. (For random $\theta$, the expectation over $\exp(\tfrac{1}{2}\int \theta^2 \mathrm{d}s)$ becomes a real constraint.)

Predictability ensures the stochastic integral $\int_0^t \theta_s \mathrm{d}W_s$ is well-defined in the first place, so Novikov's bound on $\int \theta_s^2 \mathrm{d}s$ is a meaningful integrability check rather than a statement about an undefined object.

#### **Real-World Impact: Algo Trading & Compliance**
Modern exchanges timestamp every order to the microsecond. Suppose your algo:
- Receives a market data update at $t = 10\text{h } 00\text{m } 00.000\text{s}$
- Places an order at the same timestamp

Regulators ask: "Did your order decision use the price at that timestamp?" If yes, you might be flagged for anticipatory trading or spoofing. The predictability framework formalizes the rule: **decisions must be based on strictly-past information.**

---

### 🚨 Common Pitfalls (From Years of Code Reviews)

#### **Pitfall 1: "Continuous paths make everything predictable"**
**Wrong intuition:** "Since S_t = S_t- for continuous S, writing H_t = f(S_t) is fine."

**Why it's subtle:** While the *values* coincide, the *measurability* matters for integration theory. The notation H_t = f(S_t) suggests you're looking at the present, not the past. In proofs and code, this sloppiness causes bugs.

**Fix:** Always write H_t = f(S_t-) to make predictability explicit, even for continuous processes.

#### **Pitfall 2: Confusing intervals in simple processes**
When discretizing $\int_0^T H_t \mathrm{d}W_t$, we use

$$
H^{(n)}_t = \sum_{k} H_{t_k} 1_{(t_k, t_{k+1}]}(t)
$$

Note the half-open interval (t_k, t_k+1]: open on the left, closed on the right. This ensures:
- At t = t_k, we use H_t_k-1 (predictable)
- At t ∈ (t_k, t_k+1], we use H_t_k (determined before the interval)

**Common bug:** Using a left-closed interval like $[t_k, t_{k+1})$ makes the indicator left-discontinuous at $t_k$, so $H_{t_k} 1_{[t_k, t_{k+1})}$ fails predictability at the left endpoint. The convention $(t_k, t_{k+1}]$ generates the predictable $\sigma$-algebra (see Part A, Definition 30.0.3).

#### **Pitfall 3: Ignoring left limits in càdlàg processes**
For jump processes (e.g., Poisson-driven models), $S_t \neq S_{t-}$ at jump times. Writing $H_t = 1_{\\{S_t \gt K\\}}$ is genuinely non-predictable because you're reacting to the jump itself.

**Example:** Credit default. If the firm defaults at t = 1.5, then S_1.5- > 0 but S_1.5 = 0. A hedging rule based on S_1.5 is too late—you needed to decide at 1.5-.

---

### ✅ Self-Check Problems

**Problem 1:** Is $H_t = \sin(W_{t-})$ predictable?  
**Answer:** Yes. $\sin(\cdot)$ is continuous, and W_t- is $\mathcal{F}_{t-}$-measurable (by definition of the predictable $\sigma$-algebra).

**Problem 2:** Is $H_t = 1_{\\{W_t - W_{t-1} \gt 0.5\\}}$ predictable?  
**Answer:** As written, $H_t$ uses $W_t$, so it's adapted. Indicators of continuous processes have jumps when the process crosses the threshold, so $H$ is not automatically left-continuous; but writing the integrand as $1_{\\{W_{t-} - W_{(t-1)-} \gt 0.5\\}}$ (or just using its left-continuous modification) yields a predictable representative.

**Problem 3:** You're hedging with $\Delta_t = \mathcal{N}(d_1(S_t, t))$ (Black-Scholes delta). Is this predictable?  
**Answer:** As written, no—it depends on S_t. The correct formula is $\Delta_t = \mathcal{N}(d_1(S_{t-}, t))$. In practice, for continuous diffusions, S_t = S_t-, so the values match, but the notation matters for rigorous integration theory.

---

### 🎓 Key Takeaways (Senior to Junior)

1. **Adapted ≠ Predictable**: Adapted means "measurable w.r.t. current information"; predictable means "measurable w.r.t. past information (left limits)."

2. **Why it matters**: Itô integrals require predictability to maintain the martingale property. Without it, your "hedge" is a money pump (if it were real, you'd be arbitraging randomness itself).

3. **Practical rule**: In any trading strategy or simulation code, ensure your decision at time t uses only S_t-1 or S_t-, never S_t itself.

4. **Continuous vs jump processes**: For continuous paths, S_t = S_t-, so adapted continuous processes are automatically predictable. For càdlàg paths, the distinction is crucial.

5. **Compliance angle**: Predictability isn't just math—it's the formalization of "no front-running" and "no insider information" in continuous time.

---

### 📚 Concept IDs & Deep-Dive References

**Concept IDs:**
- `NOTATION_012`: Predictable $\sigma$-algebra $\mathcal{P}$, generated by left-continuous adapted processes
- `LOCAL_MART_003`: Construction of stochastic integrals via simple processes; martingale property depends on predictability

**For the curious junior quant:**
- **Protter (2005), §II.2**: Rigorous construction of the predictable $\sigma$-algebra, including proof that continuous adapted processes are predictable
- **Karatzas & Shreve (1991), §3.2**: Detailed treatment of stochastic integration; shows how adaptedness without predictability breaks optional sampling
- **Shreve (2004), Ch 5**: Accessible introduction for finance students; emphasizes trading strategies and self-financing conditions

**Advanced topic (for later):** The predictable $\sigma$-algebra $\mathcal{P}$ on $\Omega \times [0,T]$ is generated by sets of the form $A \times (s, t]$ where $A \in \mathcal{F}_s$. This makes the statement "predictable = left-continuous adapted" precise at the product-space level.

---

---

<a id="exercise-30-9-2"></a>
## Exercise 30.9.2: Stopping Times — First Passage

### Problem Statement
Show that the first time Brownian motion (or geometric Brownian motion) hits a positive level is a stopping time; provide a counterexample that depends on the future and fix it; link the result to drawdown triggers used on trading desks.

---

### 🎯 Why This Matters (Senior Quant Perspective)

Stopping times are **the mathematical foundation** for:
- Barrier options (knock-in/knock-out triggers)
- American options (optimal exercise boundaries)
- Risk limits (stop-losses, drawdown triggers)
- Credit derivatives (default times)

Here's a story: In my first week trading, I set a stop-loss at "If SPX hits 4000, close the position." My manager asked: "When do you check if it's hit 4000?" I said, "Every second." He replied, "So your decision depends only on what you've seen *so far*? Good—that's a stopping time. If you said 'I'll check tomorrow,' that's not."

The key insight: **A stopping time is any random time where you can decide "has it happened yet?" using only current and past information.**

### 🧠 Building Intuition: The Alarm Clock Analogy

Imagine three alarms:

**Alarm 1: "Ring when Brownian motion W_t first hits 2"**
- At any time t, you can check: "Has W been above 2 yet?"
- Answer: Look at $\max_{0 \le s \le t} W_s$. If it's $\ge 2$, yes; otherwise, no.
- **Decision uses only past information** → This is a stopping time ✅

**Alarm 2: "Ring 10 seconds after W_t hits 2"**
- At time t, you ask: "Will the alarm ring at time t?"
- To answer, you need to know: "Did W hit 2 at time t-10?"
- That's past information → This is a stopping time ✅

**Alarm 3: "Ring 10 seconds *before* W_t hits 2"**
- At time t, you ask: "Will the alarm ring at time t?"
- To answer, you need to know: "Will W hit 2 at time t+10?"
- That's *future* information → **Not a stopping time** ❌

The mathematical definition formalizes this: $\tau$ is a stopping time if $\\{\tau \le t\\} \in \mathcal F_t$ for all t. Translation: "The event that $\tau$ has already happened by time t is determined by information available at t."

### 📊 Warm-Up: Discrete Binomial Tree

Let's build intuition with a 3-step binomial tree before hitting continuous time.

**Setup:**
- Times: t = 0, 1, 2, 3
- Price starts at S_0 = 100
- Each step: $S_{t+1} = S_t \cdot u$ (up) or $S_t \cdot d$ (down), with u = 1.1, d = 0.9
- Barrier: B = 120

**Define:** $\tau_B = \min\\{t : S_t \ge 120\\}$ (first hitting time)

**Is $\tau_B$ a stopping time?**

At t=2, let's check if we can determine $\\{\tau_B \le 2\\}$:
- Scenario UU: S_0 = 100, S_1 = 110, S_2 = 121. Since 121 > 120, we know $\tau_B \le 2$. ✅
- Scenario UD: S_0 = 100, S_1 = 110, S_2 = 99. Barrier not hit yet, so $\tau_B \gt 2$. ✅
- Scenario DU: Similar analysis—we can decide using only S_0, S_1, S_2. ✅

**Key point:** At any time t, we can decide $\\{\tau_B \le t\\}$ by checking $\max\\{S_0, S_1, \ldots, S_t\\} \ge B$. No future information needed.

**Non-example:** Define $\sigma = \min\\{t : S_{t+1} \ge 120\\}$ (first time the *next* value crosses).

At t=2, to decide $\\{\sigma \le 2\\}$, we need to know if $S_3 \ge 120$. But S_3 isn't revealed until t=3! This is **not** a stopping time because we're peeking ahead.

---

### 🔬 Step-by-Step Proof (Brownian Motion)

#### **Step 1: Define the hitting time**
For standard Brownian motion $W = (W_t)_{t \ge 0}$ with natural filtration $(\mathcal F_t)$, define

$$
\tau_a = \inf\\{t \ge 0 : W_t \ge a\\}, a \gt 0
$$

with the convention $\inf \emptyset = \infty$.

**What we're claiming:** $\tau_a$ is a stopping time. Formally, we need to show

$$
\\{\tau_a \le t\\} \in \mathcal F_t \text{for all } t \ge 0
$$

---

#### **Step 2: The clever trick with rationals**

Here's the key insight: Brownian motion has **continuous paths**. So if W ever reaches a by time t, it must cross a at some point—and by continuity, it hits a exactly at that crossing.

But how do we make this measurable? We can't check *every* time s ∈ [0,t] (there are uncountably many). Instead, we use:

$$
\\{\tau_a \le t\\} = \\{W_s \ge a \text{ for some } s \in [0,t]\\}
$$

By path continuity, this equals

$$
\\{W_s \ge a \text{ for some } s \in \mathbb{Q} \cap [0,t]\\}
$$

**Why rationals?** The rationals $\mathbb{Q}$ are **countable** and **dense** in $\mathbb{R}$. If W crosses a at time s^*, there's a rational q arbitrarily close to s^* with $W_q \ge a$ (by continuity). Conversely, if $W_q \ge a$ for some rational q ∈ [0,t], then certainly the barrier was hit by time t. (For Brownian motion, paths almost surely cross rather than merely touch the level, so the strict inequality version suffices.)

---

#### **Step 3: Show measurability**

Now we write

$$
\\{\tau_a \le t\\} = \bigcup_{q \in \mathbb{Q} \cap [0,t]} \\{W_q \ge a\\}
$$

For each fixed rational $q \le t$:
- W_q is an $\mathcal F_t$-measurable random variable (since $q \le t$ and $(\mathcal F_t)$ is a filtration)
- Therefore, $\\{W_q \ge a\\} \in \mathcal F_t$

A **countable union** of $\mathcal F_t$-measurable sets is $\mathcal F_t$-measurable (property of $\sigma$-algebras).

**Conclusion:** $\\{\tau_a \le t\\} \in \mathcal F_t$, so $\tau_a$ is a stopping time. (`STOP_001`)

---

#### **Step 4: Extension to GBM**

Now suppose $S_t = S_0 \exp((\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t)$ is geometric Brownian motion. Define

$$
\tau_A^S = \inf\\{t \ge 0 : S_t \ge A\\}, A \gt S_0
$$

**Rewrite in terms of W:** The event $\\{S_t \ge A\\}$ is equivalent to

$$
S_0 \exp((\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t) \ge A
$$

$$
(\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t \ge \ln(A/S_0)
$$

$$
W_t \ge \frac{\ln(A/S_0) - (\mu - \tfrac{1}{2}\sigma^2)t}{\sigma} =: f(t)
$$

So

$$
\tau_A^S = \inf\\{t \ge 0 : W_t \ge f(t)\\}
$$

This is the first time a Brownian motion crosses a **deterministic, continuous curve** f(t). Since f is continuous and W is continuous, the same rational-numbers trick applies:

$$
\\{\tau_A^S \le t\\} = \bigcup_{q \in \mathbb{Q} \cap [0,t]} \\{W_q \ge f(q)\\} \in \mathcal F_t
$$

Continuity of $W$ and $f$ lets us approximate any crossing time $s^\star \in [0,t]$ by rationals $q_n \downarrow s^\star$ with $W_{q_n} \ge f(q_n)$ (using $W_{s^\star} \ge f(s^\star)$, joint continuity, and density of $\mathbb{Q}$).

**Conclusion:** First passage times for GBM are stopping times.

---

#### **Step 5: The anticipative counterexample**

Define the "look-ahead" time

$$
\sigma = \inf\\{t \ge 0 : W_{t+\delta} \ge a\\}, \delta \gt 0
$$

**Is this a stopping time?** Let's check the definition. At time t, we ask: Is $\\{\sigma \le t\\}$ measurable with respect to $\mathcal F_t$?

$$
\\{\sigma \le t\\} = \\{\text{there exists } s \le t \text{ such that } W_{s+\delta} \ge a\\}
$$

But $W_{s+\delta}$ for $s \le t$ means we're looking at times up to $t + \delta$, which is in the *future* relative to $\mathcal F_t$.

**Example:** Suppose t = 1, $\delta = 0.01$, and a = 2. To decide if $\sigma \le 1$, we need to know if $W_{s+0.01} \ge 2$ for any $s \le 1$. That requires observing W up to time 1.01, which is not in $\mathcal{F}_1$.

**Conclusion:** $\sigma$ is **not** a stopping time—it's anticipative. (`STOP_002`)

---

#### **Step 6: How to fix it**

The natural repair is to remove the shift:

$$
\tilde{\sigma} = \inf\\{t \ge 0 : W_t \ge a\\}
$$

This is just $\tau_a$, which we've already shown is a stopping time.

**Practical interpretation:** Don't look ahead! If you want a barrier trigger at level a, check when the process *itself* hits a, not when it *will hit* a in the future.

---

### 🏦 Application: Drawdown Triggers

A common risk management rule is: "Stop trading if the cumulative PnL drawdown exceeds d."

Formally, for a price process S_t, the drawdown at time t is

$$
\mathrm{DD}_t = \sup_{0 \le s \le t} S_s - S_t
$$

(the maximum price so far, minus the current price).

Define the stopping time

$$
\tau_{\mathrm{DD}} = \inf\\{t \ge 0 : \mathrm{DD}_t \ge d\\}
$$

**Is this a stopping time?**

Yes! Here's why:
- The running maximum $\max_{0 \le s \le t} S_s$ is **adapted** (you can compute it from the path $(S_s)_{s \le t}$)
- S_t is adapted
- Therefore, $DD_t = \max_{0 \le s \le t} S_s - S_t$ is adapted

Since $\\{\tau_{\mathrm{DD}} \le t\\} = \\{\sup_{0 \le s \le t} DD_s \ge d\\}$, and $\sup_{0 \le s \le t} DD_s$ is $\mathcal F_t$-measurable (running maximum of an adapted càdlàg process), we have $\\{\tau_{\mathrm{DD}} \le t\\} \in \mathcal F_t$.

**Trading floor example:**
- Your position starts at PnL = 0
- The high-water mark today is +USD 500
- Current PnL is -USD 100
- Applying the same formula to cumulative PnL gives DD = peak PnL − current PnL = 500 − (−100) = USD 600
- If your risk limit is USD 500, you've breached it → close the position

The key: You can check the drawdown in real time using only past and current information. No need to predict the future.

---

### 🏦 Finance Applications (Cross-Chapter Connections)

#### **Chapter 11: Barrier Options**
An up-and-out call with barrier H > S_0 pays max(S_T - K, 0) only if $\max_{0 \le t \le T} S_t \lt H$. The knock-out time is

$$
\tau_H = \inf\\{t \ge 0 : S_t \ge H\\}
$$

Pricing formula (risk-neutral):

$$
V_0 = \mathbb{E}^{\mathbb{Q}}[e^{-rT} (S_T - K)^+ 1_{\\{\tau_H \gt T\\}}]
$$

The indicator $1_{\\{\tau_H \gt T\\}}$ depends on whether the barrier was hit—a question we can answer at time T using only the observed path. This is only valid because $\tau_H$ is a stopping time.

**Numerical example:** S_0 = 100, H = 120, K = 100, $\sigma = 20\\%$, $r = 5\\%$, T = 1.
- If the path hits 120 at any point before expiry, option is worthless
- Hedger must monitor $\max_{0 \le s \le t} S_s$ in real time
- At t = 0.25, if max so far is 118, option is still live
- This is an adapted process—no lookahead needed

#### **Chapter 13: American Options & Optimal Exercise**
The American put value satisfies

$$
V_t = \sup_{\tau \ge t} \mathbb{E}^{\mathbb{Q}}[e^{-r(\tau - t)} (K - S_\tau)^+ \mid \mathcal F_t]
$$

where the supremum is over all **stopping times** $\tau$ with $\tau \ge t$.

The optimal exercise time is (typically)

$$
\tau^* = \inf\\{t \ge 0 : S_t \le S^*(t)\\}
$$

where S^*(t) is the free boundary. This is a first passage time for the price hitting the boundary from above—so it's a stopping time.

**Why it matters:** If the exercise time weren't a stopping time, we couldn't apply the optional sampling theorem, and dynamic programming (Snell envelope) would fail.

#### **Credit Derivatives**
Default time: $\tau_D = \inf\\{t \ge 0 : A_t \lt L_t\\}$ (assets drop below liabilities).

CDS pricing uses

$$
\text{PV of protection} = \mathbb{E}^{\mathbb{Q}}[e^{-r\tau_D} (1 - R) 1_{\\{\tau_D \le T\\}}]
$$

The recovery payment depends on $\tau_D$—which is a stopping time if assets and liabilities are adapted processes.

**Real-world subtlety:** Actual default is declared by a credit committee, which might not happen the instant assets < liabilities (information delays). The mathematical model assumes instantaneous detection, valid for continuous monitoring.

---

### 🚨 Common Pitfalls (Expert Insights)

#### **Pitfall 1: Shifted times**
**Mistake:** Defining $\tau = \inf\\{t : X_{t+1} \ge a\\}$ for a discrete process.

At time t, deciding $\\{\tau \le t\\}$ requires knowing X_t+1, which isn't available yet. This is **not** a stopping time.

**Fix:** Use $\tau = \inf\\{t : X_t \ge a\\}$ or $\tau = \inf\\{t : X_{t-1} \ge a\\}$.

**Finance analog:** "Execute if tomorrow's close is above 100" is not a stopping time (requires time travel). "Execute if today's close is above 100" is fine.

#### **Pitfall 2: Assuming finite stopping times**
For W_t standard Brownian motion and a > 0, the hitting time $\tau_a = \inf\\{t : W_t \ge a\\}$ is **almost surely finite**.

But for a downward barrier on GBM with positive drift, say $\tau = \inf\\{t : S_t \le 50\\}$ with S_0 = 100, $\mu = 10\\%$, $\sigma = 20\\%$, we have $\mathbb{P}(\tau \lt \infty) \lt 1$. The barrier might never be hit.

**Implication:** Barrier options with out-of-the-money barriers have positive probability of never knocking.

#### **Pitfall 3: Confusing "first time" with "last time"**
**Stopping time:** $\tau_{\text{first}} = \inf\\{t : W_t = 0\\}$  
**Not a stopping time:** $\tau_{\text{last}} = \sup\\{t \in [0,1] : W_t = 0\\}$

Why? At time t < 1, you can't decide if t is the "last" zero without seeing the future path up to time 1.

**Finance analog:** "First time we hit the barrier" ✅ vs "Last time we were above par before maturity" ❌

---

### ✅ Self-Check Problems

**Problem 1:** Is $\tau = \inf\\{t \ge 0 : |W_t| \ge 5\\}$ a stopping time?  
**Answer:** Yes. We can write

$$
\\{\tau \le t\\} = \\{\max_{0 \le s \le t} |W_s| \ge 5\\} = \bigcup_{q \in \mathbb{Q} \cap [0,t]} \\{|W_q| \ge 5\\}
$$

This is a countable union of $\mathcal F_t$-measurable events, hence $\mathcal F_t$-measurable.

**Problem 2:** Is $\tau = \inf\\{t \ge 1 : W_t \ge W_0 + 1\\}$ a stopping time?  
**Answer:** Yes. Although we're looking at times $t \ge 1$, the event $\\{\tau \le t\\}$ for $t \ge 1$ can be determined by the path up to t. At any time $t \ge 1$, we check if $\max_{1 \le s \le t} W_s \ge W_0 + 1$, which is $\mathcal F_t$-measurable.

**Problem 3:** For a Poisson process N_t with intensity $\lambda$, is the first jump time $T_1 = \inf\\{t : N_t \ge 1\\}$ a stopping time?  
**Answer:** Yes. Since N_t has càdlàg paths,

$$
\\{T_1 \le t\\} = \\{N_t \ge 1\\}
$$

which is $\mathcal F_t$-measurable (where $(\mathcal F_t)$ is the natural filtration of N).

---

### 🎓 Key Takeaways (Senior to Junior)

1. **Stopping times = "can I decide if it's happened yet?"** The formal definition $\\{\tau \le t\\} \in \mathcal F_t$ codifies this intuition.

2. **The rational-numbers trick** is the standard proof technique for continuous processes. It lets us convert an uncountable supremum into a countable union.

3. **First passage times are the workhorses of finance**: barrier options, stop-losses, default times, optimal exercise boundaries—all are first hitting times, hence stopping times.

4. **Shifted times break everything**: Any rule that looks ahead (even by a millisecond) is not a stopping time.

5. **Application to optional sampling**: The optional sampling theorem says that if $\tau$ is a stopping time and M_t is a martingale, then under suitable conditions, $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$. This only works if $\tau$ respects the filtration—i.e., is a stopping time.

---

### 📚 Concept IDs & Deep-Dive References

**Concept IDs:**
- `STOP_001`: First passage time of Brownian motion; proof via rationals
- `STOP_002`: Anticipative (shifted) stopping times; counterexample showing non- $\mathcal F_t$-measurability

**For the curious junior quant:**
- **Revuz & Yor (1999), Chapter II, §1**: Comprehensive treatment of stopping times, including debut and hitting times for continuous processes
- **Karatzas & Shreve (1991), §3.3**: Stopping times for general filtrations; optional sampling theorem and its conditions
- **Williams (1991), §9**: Intuitive introduction with many examples; excellent for building geometric understanding

**Advanced topics (for later):**
- **Stopping times for jump processes**: For càdlàg processes, we need to be more careful. The first jump time of a Poisson process is a stopping time, but the hitting time of a barrier in a jump-diffusion has subtleties (left vs right limits).
- **Accessible stopping times**: A stopping time $\tau$ is "accessible" if there exists a sequence of stopping times $(\tau_n)$ with $\tau_n \lt \tau$ on $\\{\tau \gt 0\\}$ and $\tau_n \uparrow \tau$. Barrier crossings by continuous processes are accessible; jumps are not.
- **Totally inaccessible stopping times**: Times where the process jumps to a new level without warning (e.g., Poisson jump times). These matter for decomposition theorems (Doob-Meyer).

---

---

<a id="exercise-30-9-3"></a>
## Exercise 30.9.3: L^1 vs L^2 for Payoff Stability

### Problem Recap
Construct a sequence of payoffs that behaves differently in L^1 and L^2 norms, decide which norm matches average-exposure versus variance-sensitive risk questions, and state the interpretation in plain words.

### Motivation
Risk desks often ask two different questions: “What is my average exposure?” and “How volatile is that exposure?” The L^1 norm answers the former, while L^2 guards against rare but violent swings. Seeing a sequence that behaves differently in the two norms reminds us to pick the metric that fits the business question.

### Intuition
Think of L^1 as tallying absolute dollars won or lost on average, whereas L^2 squares the payoff and therefore magnifies rare spikes. A strategy that pays USD 100 with probability 1/10,000 barely moves the L^1 needle but contributes USD 10,000^2 to L^2. The norms tell complementary stories.

### Toy Example (Numerics at n=100)
Let $X_n = n \cdot 1_{A_n}$ with $\mathbb{P}(A_n) = 1/n^2$ and pairwise disjoint $A_n$. At n=100, the payoff is USD 100 with probability 0.0001. The expected absolute payoff is $100\times0.0001 = 0.01$ dollars, but the squared payoff has expectation $100^2 \times 0.0001 = 1$ dollar squared. The mean exposure is tiny; the variance contribution is stubbornly order one.

### Step-by-Step Solution
1. **Establish the sequence.** Work on $(\Omega,\mathcal{F},\mathbb{P})$ and set $X_n = n \cdot 1_{A_n}, \mathbb{P}(A_n) = \frac{1}{n^2}, A_n\text{ disjoint}.$

2. **Check L^1 convergence (`SPACES_003`).** We have $\lVert X_n \rVert_{1} = \mathbb{E}[|X_n|] = n \cdot \frac{1}{n^2} = \frac{1}{n} \longrightarrow 0,$

   so X_n converges to 0 in L^1. Average absolute exposure disappears.

3. **Inspect L^2 behavior (`SPACES_004`).** Squaring produces $\lVert X_n \rVert_{2}^2 = \mathbb{E}[X_n^2] = n^2 \cdot \frac{1}{n^2} = 1.$

   The L^2 norm stays constant at 1; there is no L^2 convergence. Variance remains elevated because the rare spikes dominate the square.

4. **Interpretation.** The sequence is harmless for questions about expected exposure but dangerous when caring about volatility or tail risk—exactly the distinction between L^1 and L^2.

### Finance Application (Ch 16 & Ch 28)
In Chapter 16 (Monte Carlo methods) the standard error of an estimator is an L^2 object. Suppose a digital option estimator produces occasional outliers of size USD 100 with probability 0.0001. The root-mean-square error stays at 1 even though the average absolute error is 0.01, so we need far more paths than an L^1 analysis would suggest. In Chapter 28 (portfolio risk), funding valuation adjustments average discounted cash flows, so L^1 is the natural yardstick; we care about the mean charge, not its variance.

### Desk Reality
“I can live with a one-dollar expected shortfall, but if the variance is a dollar squared, risk will still flag it. L^1 calms the treasurer; L^2 keeps risk controllers awake.” — Head of XVA Trading

### Common Pitfalls
- Assuming L^2 convergence automatically gives L^1 convergence (reverse is true when moments are bounded, but not vice versa).
- Ignoring rare events when analyzing variance; a tiny probability attached to a large payoff can dominate L^2.
- Choosing L^2 for CVA-style averages, thereby overemphasizing variance when only the mean matters.

### Quick Self-Check
If $Y_n = \sqrt{n} 1_{A_n}$ with $\mathbb{P}(A_n)=1/n$, does Y_n converge to 0 in L^2? *No.* We have $\lVert Y_n \rVert_2^2 = n \cdot 1/n = 1$, so the L^2 norm remains 1 despite L^1 convergence to 0.

### Takeaway
- L^1 captures average exposure; L^2 highlights variance and tail sensitivity.
- A sequence can be tame in L^1 yet risky in L^2, so always match the norm to the business question.

### Concept IDs
- `SPACES_003` (L^1 convergence)
- `SPACES_004` (L^2 convergence)

### Sources
- Williams (1991) §12; Billingsley (1995) §17.

---

<a id="exercise-30-9-4"></a>
## Exercise 30.9.4: Quadratic vs Finite Variation

### Problem Recap
Classify simple sample paths by their variation class, explain why Brownian quadratic variation accumulates to time t, and connect the second-order Itô term to practical modeling.

### Motivation
We care about variation classes because they dictate how Itô calculus behaves. Finite-variation paths integrate like classical calculus, while Brownian paths pile up quadratic variation, forcing the famous half-Gamma correction that powers option pricing.

### Intuition
Quadratic variation measures the “roughness” of a path. Smooth curves have increments of order Δ t, so squaring them gives (Δ t)^2 and the sum vanishes. Brownian paths wobble with increments of order $\sqrt{\Delta t}$; squaring leaves order Δ t, and summing reproduces time.

### Toy Example (Set T=1)
Consider three paths on [0,1]:

| Path | Description | Total Variation | Quadratic Variation |
|------|-------------|-----------------|---------------------|
| X_t = 3t | Straight line | 3 | 0 |
| Y_t = t^2 | Smooth parabola | 1 | 0 |
| Z_t = W_t | Brownian motion | $\infty$ | 1 |

The table shows that quadratic variation distinguishes Brownian roughness from deterministic smoothness even on the same time horizon.

### Step-by-Step Solution
1. **Compare finite and quadratic variation.** Deterministic C^1 paths like 3t or t^2 have finite total variation obtained by integrating the absolute derivative. Their quadratic variation vanishes because (Δ X)^2 = O((Δ t)^2).

2. **Establish Brownian quadratic variation (`QV_001`).** For any partition sequence $\Pi_n$ with mesh $|\Pi_n| \to 0$, we have $\sum_{[u,v]\in\Pi_n} (W_v - W_u)^2 \xrightarrow{\mathbb{P}} t.$

   Brownian increments scale like $\sqrt{\Delta t}$, so squaring gives Δ t and the Riemann sums converge to t.

3. **Explain the Itô correction (`ITO_002`, `ITO_003`).** Applying Itô’s lemma to a twice differentiable function f yields $f(W_t) = f(W_0) + \int_0^t f'(W_s) \mathrm{d}W_s + \frac{1}{2}\int_0^t f''(W_s) \mathrm{d}[W,W]_s.$

   Because [W,W]_t = t, the last term becomes $\tfrac{1}{2}\int_0^t f''(W_s) \mathrm{d}s$. Without quadratic variation we would miss this drift, and Black–Scholes hedges would misprice options.

### Finance Application (Ch 11 & Ch 14)
In Chapter 11, delta-hedged option portfolios accrue residual PnL proportional to Gamma times realized variance $\int_0^T \Gamma_s \mathrm{d}[S,S]_s$. If S had zero quadratic variation, that term would vanish and the Black–Scholes correction would disappear. Chapter 14’s Girsanov theorem uses stochastic exponentials $\mathcal{E}(X)_t = \exp\big(X_t - \tfrac{1}{2}[X,X]_t\big)$; recognizing [X,X]_t ensures the density process remains a martingale. For GBM with $\sigma = 20\\%$ and T=1, the realized variance term is $\sigma^2 T = 0.04$, which feeds directly into the hedger’s variance swap payoff.

### Desk Reality
“When we delta-hedge, the leftover PnL is proportional to Gamma times realized variance—exactly the quadratic variation our realized-vol traders monitor.” — Equity Derivatives Structurer

### Common Pitfalls
- Believing that continuity implies zero quadratic variation; Brownian motion is continuous yet accumulates t.
- Forgetting that finite variation paths can have jumps; jumps contribute to quadratic variation even if the continuous part is smooth.
- Neglecting to square increments when approximating realized variance numerically; using absolute increments targets total variation instead.

### Quick Self-Check
Does a piecewise-linear path with finitely many kinks on [0,T] have zero quadratic variation? *Yes.* Each linear segment contributes increments of order Δ t, so squared increments are O((Δ t)^2); the sum tends to zero as the mesh shrinks.

### Takeaway
- Finite-variation paths behave like classical calculus objects, whereas Brownian paths accumulate quadratic variation equal to elapsed time.
- The Itô correction term—and therefore modern option pricing—exists precisely because [W,W]_t = t.

### Concept IDs
- `QV_001` (Brownian quadratic variation)
- `ITO_002` (Itô’s formula)
- `ITO_003` (second-order correction)

### Sources
- Revuz & Yor (1999) §I.4; Protter (2005) §II.5.

---

<a id="exercise-30-9-5"></a>
## Exercise 30.9.5: Where Weak Derivatives Matter

### Problem Recap
Select a nonsmooth payoff, identify its distributional derivative, argue why smoothing approximations behave well, and connect the idea to verification arguments in option pricing.

### Motivation
Digital and barrier payoffs are anything but smooth, yet we still need to differentiate prices to obtain Greeks or verify PDE solutions. Weak derivatives let us keep all the analytical machinery while respecting the payoff’s kink.

### Intuition
The weak derivative asks, “How does the integral of this payoff change when I nudge a smooth test function?” For a digital, that answer is a spike at the strike. We never differentiate the discontinuity directly; we sense it through its effect on smooth probes.

### Toy Example (Digital with K=100)
A cash-or-nothing payoff paying USD 1 if S_T>100 jumps at 100. Smoothing with $\varepsilon = 0.5$ means

$$
g_\varepsilon(s) = \Phi\Big(\frac{s-100}{0.5}\Big),
$$

so at s=102 we get $g_\varepsilon(102) \approx 1.0000$. The derivative

$$
g_\varepsilon'(s) = \frac{1}{0.5} \phi\Big(\frac{s-100}{0.5}\Big)
$$

peaks at s=100 with height about 0.8, concentrating the slope near the strike. As $\varepsilon \to 0$ the slope becomes narrower and taller, mimicking a Dirac delta.

### Step-by-Step Solution
1. **Identify the payoff.** Let $g(S_T) = 1_{\\{S_T \gt K\\}}$ be the digital call. The discontinuity at K means classical derivatives do not exist.

2. **Compute the distributional derivative (`WEAK_004`).** In the sense of distributions, $g'(s) = \delta_K(s)$, meaning that for every smooth test function $\varphi$, $\int_{\mathbb{R}} g(s) \varphi'(s) \mathrm{d}s = -\varphi(K).$

3. **Interpret the weak derivative (`WEAK_005`).** The payoff belongs to the local Sobolev space $W^{1,p}_{\text{loc}}$ for $p \lt \infty$ once we adopt the weak derivative. This unlocks PDE and variational tools despite the kink.

4. **Smooth via mollifiers.** Approximate g with $g_\varepsilon(s) = \Phi\left(\frac{s-K}{\varepsilon}\right),$ so $g_\varepsilon \to g$ in L^1 and $g_\varepsilon'(s) = \frac{1}{\varepsilon} \phi\Big(\frac{s-K}{\varepsilon}\Big) \longrightarrow \delta_K(s)$ in the distributional sense. Prices and Greeks computed on $g_\varepsilon$ converge to the correct weak limit.

5. **Leverage the result for verification (`VISC_002`).** Viscosity and Hamilton–Jacobi–Bellman verification theorems require testing against smooth sub- and supersolutions. Weak derivatives justify feeding nonsmooth payoffs (digitals, barriers) into those arguments after mollification.

### Finance Application (Ch 12 & Ch 31)
Chapter 12’s Malliavin-weight Greeks effectively differentiate discontinuous payoffs by shifting derivatives onto a likelihood ratio—mirroring the weak derivative idea. In Chapter 31, finite-difference solvers smooth the payoff, solve a classical PDE, and pass to the limit using viscosity theory. For example, pricing a digital call with K=100 under GBM with S_0=100 and $\sigma=20\\%$ often starts with $\varepsilon = 0.5$, yielding a smoothed payoff-slope (delta of the smoothed digital) of about 0.8 per USD at the strike, which spikes to a Dirac mass as $\varepsilon \to 0$.

### Desk Reality
“When we quote digitals, we actually price a smoothed version with $\varepsilon = 0.5\\%$ of spot; risk knows the true gamma is a delta spike, but the weak-derivative view lets our solver stay stable.” — FX Exotics Quant

### Common Pitfalls
- Treating the distributional derivative as an ordinary function; it is a measure (Dirac delta) and must be paired with test functions.
- Forgetting to renormalize mollifiers; otherwise the approximating derivative fails to converge to $\delta_K$.
- Assuming smoothing changes the price materially; in practice L^1 convergence keeps pricing errors below a few basis points for small $\varepsilon$.

### Quick Self-Check
Does the absolute value payoff f(x)=|x| admit a weak derivative? *Yes.* The weak derivative is $f'(x)=\text{sign}(x)$ with f'(0) defined in [-1,1], placing f in $W^{1,p}_{\text{loc}}$ for $p \lt \infty$.

### Takeaway
- Weak derivatives let us differentiate kinks like digitals by working in distribution space.
- Smoothing plus viscosity theory keeps verification arguments valid, ensuring real-world payoffs fit rigorous PDE frameworks.

### Sources
- Björk (2009) §17.3; Nualart (2006) §2.3; Crandall, Ishii & Lions (1992).

---
