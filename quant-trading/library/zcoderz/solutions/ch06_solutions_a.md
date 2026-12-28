# Chapter 6 Solutions: Martingales & Fair Game Interpretation

This solutions manual provides complete solutions to all exercises in Chapter 6. Solutions are organized to match the chapter structure: Warm-up Problems, Conceptual Problems, Mathematical Problems, Financial Applications, Advanced Problems, Computational Problems, Real-World Applications, and Challenge Problems.


**Navigation**: [Part B (Exercises 6.22–6.43) →](ch06_solutions_b.md) | [Chapter 6 →](../chapters/ch06_martingales_fair_games.md)


---
## Quick Navigation

Jump to exercise:
- [Exercise 6.1: Linearity](#exercise-6.1)
- [Exercise 6.2: Random Walk Variance](#exercise-6.2)
- [Exercise 6.3: Higher Moments](#exercise-6.3)
- [Exercise 6.4: Fair Game Intuition](#exercise-6.4)
- [Exercise 6.5: Sub/Super-martingales](#exercise-6.5)
- [Exercise 6.6: Doubling Strategy](#exercise-6.6)
- [Exercise 6.7: Doob's Decomposition](#exercise-6.7)
- [Exercise 6.8: Risk-Neutral Measure Necessity](#exercise-6.8)
- [Exercise 6.9: Dividends and Martingales](#exercise-6.9)
- [Exercise 6.10: Martingale Transform](#exercise-6.10)
- [Exercise 6.11: Compensated Poisson Process](#exercise-6.11)
- [Exercise 6.12: Quadratic Martingale](#exercise-6.12)
- [Exercise 6.13: Exponential Martingale](#exercise-6.13)
- [Exercise 6.14: Stopped Martingale](#exercise-6.14)
- [Exercise 6.15: Doob's Maximal Inequality Application](#exercise-6.15)
- [Exercise 6.16: Discounted Stock Price Martingale](#exercise-6.16)
- [Exercise 6.17: Binary Option Pricing - AAPL](#exercise-6.17)
- [Exercise 6.18: Forward Contract Pricing](#exercise-6.18)
- [Exercise 6.19: Martingale Pricing Formula](#exercise-6.19)
- [Exercise 6.20: Put-Call Parity via Martingales](#exercise-6.20)
- [Exercise 6.21: Gambler's Ruin with Unequal Probabilities](#exercise-6.21)
- [Exercise 6.22: Optional Stopping Conditions](ch06_solutions_b.md#exercise-6.22)
- [Exercise 6.23: Brownian Motion Hitting Time](ch06_solutions_b.md#exercise-6.23)
- [Exercise 6.24: Drift Removal](ch06_solutions_b.md#exercise-6.24)
- [Exercise 6.25: Continuous-Time Martingale Transform](ch06_solutions_b.md#exercise-6.25)
- [Exercise 6.26: Jensen's Inequality for Martingales](ch06_solutions_b.md#exercise-6.26)
- [Exercise 6.27: Simulate Random Walk](ch06_solutions_b.md#exercise-6.27)
- [Exercise 6.28: Gambler's Ruin Simulation](ch06_solutions_b.md#exercise-6.28)
- [Exercise 6.29: Exponential Martingale Paths](ch06_solutions_b.md#exercise-6.29)
- [Exercise 6.30: Discounted Stock Price Martingale](ch06_solutions_b.md#exercise-6.30)
- [Exercise 6.31: Binary Option Monte Carlo](ch06_solutions_b.md#exercise-6.31)
- [Exercise 6.32: Doob's Maximal Inequality Empirical Test](ch06_solutions_b.md#exercise-6.32)
- [Exercise 6.33: Hedging Strategy](ch06_solutions_b.md#exercise-6.33)
- [Exercise 6.34: Market Efficiency Test](ch06_solutions_b.md#exercise-6.34)
- [Exercise 6.35: Algorithmic Trading](ch06_solutions_b.md#exercise-6.35)
- [Exercise 6.36: Market Making](ch06_solutions_b.md#exercise-6.36)
- [Exercise 6.37: Stop-Loss Strategy](ch06_solutions_b.md#exercise-6.37)
- [Exercise 6.38: Transaction Costs Break Martingales](ch06_solutions_b.md#exercise-6.38)
- [Exercise 6.39: Incomplete Markets](ch06_solutions_b.md#exercise-6.39)
- [Exercise 6.40: General Optional Stopping](ch06_solutions_b.md#exercise-6.40)
- [Exercise 6.41: Martingale Convergence](ch06_solutions_b.md#exercise-6.41)
- [Exercise 6.42: Likelihood Ratio as Martingale](ch06_solutions_b.md#exercise-6.42)
- [Exercise 6.43: Optimal Stopping with Cost](ch06_solutions_b.md#exercise-6.43)

---


## Warm-up Problems

<a id="exercise-6.1"></a>
### Exercise 6.1: Linearity

**Problem**: Show that if $M$ and $N$ are martingales, then $aM + bN$ is also a martingale for any constants $a, b$.

**Solution**:

We need to verify the three conditions for a martingale:

**1. Adapted**: Since $M_t$ and $N_t$ are both $\mathcal{F}_t$-measurable, so is $aM_t + bN_t$ for any constants $a, b$.

**2. Integrable**: By the triangle inequality:

$$
\mathbb{E}[|aM_t + bN_t|] \leq |a|\mathbb{E}[|M_t|] + |b|\mathbb{E}[|N_t|] \lt \infty
$$


**3. Martingale property**: For $s \leq t$, using linearity of conditional expectation:

$$
\mathbb{E}[aM_t + bN_t | \mathcal{F}_s] = a\mathbb{E}[M_t | \mathcal{F}_s] + b\mathbb{E}[N_t | \mathcal{F}_s] = aM_s + bN_s
$$


Therefore, $aM + bN$ is a martingale. □

**Financial interpretation**: Linear combinations of fair games are still fair games. This is crucial for portfolio theory - if you hold a portfolio of assets that are all martingales (under the risk-neutral measure), then the portfolio itself is a martingale.

---

<a id="exercise-6.2"></a>
### Exercise 6.2: Random Walk Variance

**Problem**: Let $X_1, X_2, \ldots$ be independent random variables with $\mathbb{E}[X_i] = 0$ and $\text{Var}(X_i) = \sigma_i^2$ for all $i$. Show that $M_n = \sum_{i=1}^n X_i$ is a martingale and compute $\text{Var}(M_n)$.

**Solution**:

**Martingale property**:

$$
\mathbb{E}[M_{n+1} | \mathcal{F}_n] = \mathbb{E}[M_n + X_{n+1} | \mathcal{F}_n]
$$


Since $X_{n+1}$ is independent of $\mathcal{F}_n$ and has mean zero:

$$
\mathbb{E}[M_{n+1} | \mathcal{F}_n] = M_n + \mathbb{E}[X_{n+1}] = M_n + 0 = M_n
$$


Therefore, $M_n$ is a martingale. □

**Variance calculation**:
Since the $X_i$ are independent:

$$
\text{Var}(M_n) = \text{Var}\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n \text{Var}(X_i) = \sum_{i=1}^n \sigma_i^2
$$


**Special case**: If $\sigma_i^2 = \sigma^2$ for all $i$, then $\text{Var}(M_n) = n\sigma^2$, which grows linearly with time.

**Financial interpretation**: This models cumulative returns where each period's return has zero expected value (fair game) but positive variance. The total variance accumulates linearly with the number of periods, reflecting increasing uncertainty over time.

---

<a id="exercise-6.3"></a>
### Exercise 6.3: Higher Moments

**Problem**: For a symmetric random walk $M_n$ starting at 0, compute $\mathbb{E}[M_n^2]$ and $\mathbb{E}[M_n^4]$. What do these tell us about the behavior of the random walk?

**Solution**:

Let $M_n = \sum_{i=1}^n X_i$ where $X_i = \pm 1$ with equal probability.

**For $\mathbb{E}[M_n^2]$**:

$$
\mathbb{E}[M_n^2] = \mathbb{E}\left[\left(\sum_{i=1}^n X_i\right)^2\right] = \mathbb{E}\left[\sum_{i=1}^n X_i^2 + 2\sum_{i\lt j} X_i X_j\right]
$$


Since $\mathbb{E}[X_i^2] = 1$ and $\mathbb{E}[X_i X_j] = 0$ for $i \neq j$ (independence):

$$
\boxed{\mathbb{E}[M_n^2] = n}
$$


**For $\mathbb{E}[M_n^4]$**:

Expanding $(\sum_{i=1}^n X_i)^4$ gives terms of the form:
- $X_i^4$: There are $n$ such terms, each with $\mathbb{E}[X_i^4] = 1$
- $X_i^2 X_j^2$ with $i \neq j$: There are $\binom{n}{2} = \frac{n(n-1)}{2}$ pairs, each contributing $\mathbb{E}[X_i^2 X_j^2] = 1 \cdot 1 = 1$
- All other cross terms have at least one $X_i$ to an odd power, so they have zero expectation

Therefore:

$$
\mathbb{E}[M_n^4] = n + 6 \cdot \frac{n(n-1)}{2} = n + 3n(n-1) = 3n^2 - 2n
$$


So $\boxed{\mathbb{E}[M_n^4] = 3n^2 - 2n}$

**Verification**: 
- For $n=1$: $\mathbb{E}[M_1^2] = 1$, $\mathbb{E}[M_1^4] = 1$ ✓
- For $n=2$: $\mathbb{E}[M_2^2] = 2$, $\mathbb{E}[M_2^4] = 8$ ✓

**What this tells us**:
1. **Variance grows linearly**: $\text{Var}(M_n) = \mathbb{E}[M_n^2] - (\mathbb{E}[M_n])^2 = n - 0 = n$
2. **Kurtosis is approximately 3**: $\mathbb{E}[M_n^4] / (\mathbb{E}[M_n^2])^2 \approx 3$ for large $n$, indicating near-normal distribution
3. **Typical excursions**: The typical distance from 0 is $\sqrt{n}$, which grows much slower than $n$

---

<a id="exercise-6.4"></a>
### Exercise 6.4: Fair Game Intuition

**Problem**: A coin flip pays USD 1 if heads and minus USD 1 if tails, with equal probability. You start with USD 100 and play 50 times. What is your expected wealth after 50 flips? What about after 100 flips? Explain how this demonstrates the martingale property.

**Solution**:

**Setup**: 
- Initial wealth: $M_0 = 100$ (USD)
- Each flip: $X_i = \pm 1$ (USD) with equal probability
- After $n$ flips: $M_n = M_0 + \sum_{i=1}^n X_i$

**Expected wealth after 50 flips**:

$$
\mathbb{E}[M_{50}] = \mathbb{E}\left[100 + \sum_{i=1}^{50} X_i\right] = 100 + \sum_{i=1}^{50} \mathbb{E}[X_i] = 100 + 0 = \boxed{100}
$$

(USD 100.)

**Expected wealth after 100 flips**:

$$
\mathbb{E}[M_{100}] = \mathbb{E}\left[100 + \sum_{i=1}^{100} X_i\right] = 100 + 0 = \boxed{100}
$$

(USD 100.)

**The martingale property**: This demonstrates that $\mathbb{E}[M_n] = M_0$ for all $n$. More generally, for any times $s \lt t$:

$$
\mathbb{E}[M_t | \mathcal{F}_s] = M_s
$$


**Key insights**:
1. **Expected wealth never changes**: Despite playing many times, your expected wealth always equals your starting capital
2. **Individual paths vary**: While the average stays at USD 100, individual paths will wander (with standard deviation $\sqrt{n}$)
3. **No winning strategy**: No betting strategy can change the expected outcome in a fair game

**Concrete example**: After 50 flips with 28 heads and 22 tails:
- Actual wealth: $100 + 28 - 22 = 106$ (USD)
- Expected wealth: USD 100
- Standard deviation: $\sqrt{50} \approx 7.07$ (USD)

The actual outcome is close to expected, within one standard deviation.

---

## Conceptual Problems

<a id="exercise-6.5"></a>
### Exercise 6.5: Sub/Super-martingales

**Problem**: Explain the difference between a martingale, sub-martingale, and super-martingale. For each type, give a financial example and explain when you would want to hold that position.

**Solution**:

**Definitions**:
1. **Martingale**: $\mathbb{E}[X_t | \mathcal{F}_s] = X_s$ (fair game)
2. **Sub-martingale**: $\mathbb{E}[X_t | \mathcal{F}_s] \geq X_s$ (favorable game)
3. **Super-martingale**: $\mathbb{E}[X_t | \mathcal{F}_s] \leq X_s$ (unfavorable game)

**Financial Examples**:

**Martingale Example**: Discounted stock price under risk-neutral measure
- Process: $e^{-rt} S_t$ where $dS_t = rS_t dt + \sigma S_t dW_t$ under $\mathbb{Q}$
- Interpretation: No systematic advantage - the game is fair
- When to hold: Always appropriate for hedging; reflects no-arbitrage pricing
- Example: $S_0 = 100$ USD, after discounting we expect $\mathbb{E}_{\mathbb{Q}}[e^{-rT} S_T] = 100$ USD

**Sub-martingale Example**: Stock price under physical measure
- Process: $S_t$ with positive expected return $\mu \gt r$
- Interpretation: Expected future value exceeds current value
- When to hold: Long-term investing; you expect to gain over time
- Example: $S_0 = 100$ USD, $\mu = 8$%, $\mathbb{E}[S_1] = 108$ USD $\gt S_0$

**Super-martingale Example**: Portfolio with management fees
- Process: $V_t$ = portfolio value minus accumulated fees
- Interpretation: Expected future value is less than current value
- When to hold: **Avoid if possible!** This is a losing proposition
- Example: $V_0 = 100$ USD, 2% annual fee, $\mathbb{E}[V_1] = 98$ USD $\lt V_0$ (ignoring returns)

**When to hold each**:

1. **Sub-martingale**: 
   - Always desirable - you're in a favorable position
   - Examples: Long stocks with positive expected returns, well-diversified growth portfolio
   
2. **Martingale**: 
   - Neutral position - appropriate for hedging and risk-neutral pricing
   - Examples: Hedged portfolios, fairly priced derivatives
   
3. **Super-martingale**:
   - Avoid or hedge immediately - you're in an unfavorable position
   - Examples: Gambling with house edge, high-fee investments, short positions in appreciating assets

**Practical insight**: Under the physical measure, stock prices are sub-martingales (positive expected returns). Under the risk-neutral measure, discounted stock prices are martingales (no-arbitrage condition). This duality is the heart of derivative pricing.

---

<a id="exercise-6.6"></a>
### Exercise 6.6: Doubling Strategy

**Problem**: Explain why the doubling strategy in gambling violates the conditions of the optional stopping theorem. What would happen if a casino allowed unlimited betting? Use the numerical example from Section 6.3 (starting with USD 1,000) to illustrate.

**Solution**:

**The Doubling Strategy**:
1. Bet USD 1 on first flip
2. If you lose, bet USD 2 on next flip
3. If you lose again, bet USD 4, then USD 8, etc.
4. Stop when you win

**Why it "guarantees" profit**: When you finally win, you recover all previous losses plus USD 1 profit.

**Why it violates optional stopping**:

The optional stopping theorem requires one of these conditions:
1. **Bounded stopping time**: $\tau \leq T$ a.s.
2. **Bounded martingale**: $|M_t| \leq K$ for all $t$
3. **Integrable stopping with bounded increments**: $\mathbb{E}[\tau] \lt \infty$ and $|M_t - M_{t-1}| \leq K$

**The doubling strategy violates ALL three**:

**Condition 1 - Unbounded stopping time**:
- $\mathbb{P}(\tau \gt n) = (1/2)^n \gt 0$ for all $n$, so there is no finite $T$ with $\tau \le T$ almost surely
- Hence $\tau$ is not bounded

**Condition 2 - Unbounded martingale**:
- After $n$ losses: Total loss = $1 + 2 + 4 + \ldots + 2^{n-1} = 2^n - 1$
- This grows without bound

**Condition 3 - Unbounded increments**:
- Expected stopping time: $\mathbb{E}[\tau] = \sum_{n=1}^{\infty} n \cdot (1/2)^n = 2 \lt \infty$ ✓
- **BUT** increment sizes: $|M_{n+1} - M_n| = 2^n$ (unbounded!) ✗
- Condition 3 requires **both** $\mathbb{E}[\tau] \lt \infty$ **and** bounded increments $|M_t - M_{t-1}| \leq K$
- The doubling strategy satisfies the first but violates the second

**Numerical example with USD 1,000 capital** (all amounts in USD):

| Round | Bet              | Cumulative Loss | Capital Remaining             |
|-------|------------------|-----------------|-------------------------------|
| 1     | 1                | 1               | 999                           |
| 2     | 2                | 3               | 997                           |
| 3     | 4                | 7               | 993                           |
| 4     | 8                | 15              | 985                           |
| 5     | 16               | 31              | 969                           |
| 6     | 32               | 63              | 937                           |
| 7     | 64               | 127             | 873                           |
| 8     | 128              | 255             | 745                           |
| 9     | 256              | 511             | 489                           |
| **10**| **512 (needed)** | **n/a**         | **BANKRUPT (489 \< 512)**     |

**After just 9 losses** (probability $= (1/2)^9 \approx 0.2$%), you would need to place a USD 512 bet on round 10, but only USD 489 remains. The 10th bet never executes — you are ruined before round 10 begins.

**Probability of ruin**:
- Probability of losing $n$ times: $(1/2)^n$
- Probability of losing 10 times: $\approx 0.001$ (1 in 1000)
- This seems rare, but over many attempts, it's inevitable

**Why casinos have table limits**: This is exactly to prevent the doubling strategy! By imposing:
- **Minimum bet**: Prevents starting too small
- **Maximum bet**: Forces $\tau$ to be bounded or forces you to accept losses
- **Capital requirements**: You can't bet unlimited amounts

With a USD 500 table limit, the strategy fails after 9 consecutive losses (need USD 512 bet), making the system fair again.

**The mathematical reality**: Even though you win "eventually" with probability 1 ($\mathbb{P}(\tau \lt \infty) = 1$), the optional stopping theorem doesn't apply because the conditions aren't met. The expected value remains zero:

$$
\mathbb{E}[M_{\tau}] = \mathbb{E}[M_0] = 0
$$


The rare catastrophic losses exactly balance the frequent small wins!

---

<a id="exercise-6.7"></a>
### Exercise 6.7: Doob's Decomposition

**Problem**: Explain Doob's Decomposition Theorem in your own words. Why is it useful to separate a process into a martingale part and a predictable part? Give a financial example where this decomposition helps understand market behavior.

**Solution**:

**Doob's Decomposition Theorem**: Any adapted process $X_n$ can be uniquely written as:

$$
X_n = M_n + A_n
$$

where:
- $M_n$ is a martingale (unpredictable, fair game component)
- $A_n$ is predictable (known at time $n-1$)

**Intuitive explanation**:

Think of any stochastic process as having two parts:
1. **The trend** ($A_n$): Systematic, predictable changes we can forecast
2. **The noise** ($M_n$): Random fluctuations with no systematic direction

**Why it's useful**:

1. **Separates signal from noise**: Identifies what's systematic vs. random
2. **Reveals market inefficiencies**: The predictable part $A_n$ represents potential profit opportunities
3. **Risk management**: The martingale part $M_n$ determines the risk
4. **Strategy design**: We can hedge the predictable part and manage the random part separately

**Financial Example**: Poisson jump process

Consider a stock that experiences random jumps (news events):
- $N_t$ = number of jumps by time $t$ (Poisson process with rate $\lambda$)
- Expected jumps by time $t$: $\mathbb{E}[N_t] = \lambda t$

**Doob decomposition**:

$$
N_t = \underbrace{(N_t - \lambda t)}_{\text{Martingale } M_t} + \underbrace{\lambda t}_{\text{Predictable } A_t}
$$


**Components**:
- $M_t = N_t - \lambda t$: Unpredictable shocks (compensated Poisson process)
- $A_t = \lambda t$: Predictable drift (expected jump frequency)

**Practical application**:

Suppose $\lambda = 5$ news events per year on average.

**After 6 months** ($t = 0.5$):
- Predicted jumps: $A_{0.5} = 5 \times 0.5 = 2.5$
- Actual jumps: $N_{0.5} = 3$ (observed)
- Surprise component: $M_{0.5} = 3 - 2.5 = 0.5$ (slight excess)

**How traders use this**:

1. **Expected component** ($A_t$): Price in the average effect of news
2. **Surprise component** ($M_t$): Hedging strategies must handle this unpredictable part

**Another example**: Stock price under physical measure

Under the physical measure, write $X_t = \ln S_t$ (so $X_t$ is an arithmetic process with drift $\mu - \sigma^2/2$). Then

$$
X_t = X_0 + (\mu - \sigma^2/2) t + \sigma W_t
$$

so the Doob decomposition is

$$
X_t = \underbrace{X_0 + \sigma W_t}_{\text{martingale } M_t} + \underbrace{(\mu - \sigma^2/2) t}_{\text{predictable drift } A_t}.
$$

The predictable drift captures the deterministic growth in log-price; the martingale captures the unpredictable shocks.

**Key insight**: In efficient markets, the martingale component $M$ should dominate (most variation is unpredictable). If the predictable component $A$ is large relative to $M$, there may be exploitable patterns or inefficiencies.

---

<a id="exercise-6.8"></a>
### Exercise 6.8: Risk-Neutral Measure Necessity

**Problem**: Why do we need the risk-neutral measure for option pricing? Why can't we just use the physical measure? What would happen if we tried to price options using the physical measure?

**Solution**:

**The fundamental problem with the physical measure**:

Under the physical measure $\mathbb{P}$, the stock price follows:

$$
dS_t = \mu S_t dt + \sigma S_t dW_t
$$

where $\mu$ is the **actual** expected return (say 8-12% for stocks).

**If we tried to price a call option under $\mathbb{P}$**:

$$
C_0^{?} = \mathbb{E}_{\mathbb{P}}[e^{-rT} \max(S_T - K, 0)]
$$


**Why this fails**:

**Problem 1: Risk preferences matter**
- Different investors have different risk aversions
- Aggressive investor might use $\mu = 12$%
- Conservative investor might use $\mu = 7$%
- They'd get **different option prices**!
- This violates the **law of one price**

**Problem 2: No unique price**
- The option price depends on $\mu$, which is subjective
- There's no way to objectively determine $\mu$
- Market prices would be arbitrary and inconsistent

**Problem 3: Arbitrage opportunities**
- If two investors use different $\mu$, they get different prices
- One thinks the option is cheap, the other thinks it's expensive
- They trade with each other, but one must be wrong!
- In equilibrium, there should be no such disagreements

**Example showing the problem**:

Parameters: $S_0 = 100$ USD, $K = 105$ USD, $T = 1$ year, $r = 5$%, $\sigma = 20$%

**Aggressive investor** ($\mu = 12$%):

$$
S_T = 100 e^{(0.12 - 0.02) + 0.2Z}
$$

$$
\mathbb{E}_{\mathbb{P}}[S_T] = 100 e^{0.12} \approx 112.75
$$

(USD 112.75.)

His call option value (approximate): about USD 12 (higher because he expects higher stock prices).

**Conservative investor** ($\mu = 7$%):

$$
\mathbb{E}_{\mathbb{P}}[S_T] = 100 e^{0.07} \approx 107.25
$$

(USD 107.25.)

Her call option value (approximate): about USD 8 (lower because she expects lower stock prices).

**They can't both be right!** The market needs a single, objective price.

**Why the risk-neutral measure solves this**:

Under $\mathbb{Q}$, the stock price follows:

$$
dS_t = rS_t dt + \sigma S_t d\tilde{W}_t
$$


**Key differences**:
1. **Drift is $r$, not $\mu$**: Everyone agrees on the risk-free rate
2. **Objective pricing**: $C_0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT} \max(S_T - K, 0)]$
3. **No risk preferences**: The measure $\mathbb{Q}$ is independent of individual risk aversions
4. **Replication argument**: The option price equals the cost of the replicating portfolio, which is objective

**The magic of risk-neutral pricing**:

Under $\mathbb{Q}$:

$$
\mathbb{E}_{\mathbb{Q}}[S_T] = S_0 e^{rT}
$$


**Both investors now agree**:
- $S_0 = 100$ USD
- $\mathbb{E}_{\mathbb{Q}}[S_T] = 100 e^{0.05} = 105.13$ USD
- Call option price: about **USD 9.05** (Black-Scholes formula)
- **Single, objective price!**

**Why this works**:

1. **No-arbitrage**: Risk-neutral measure exists if and only if no arbitrage
2. **Replication**: Option price = cost of replicating portfolio
3. **Market agrees**: All investors agree on replication cost regardless of risk preferences
4. **Drift doesn't matter**: The hedging argument eliminates dependence on $\mu$

**The profound insight**:

Option prices do NOT depend on:
- Expected return $\mu$ of the stock
- Investors' risk preferences
- Probability that stock goes up under $\mathbb{P}$

Option prices DO depend on:
- Current stock price $S_0$
- Strike $K$
- Time to maturity $T$
- Risk-free rate $r$
- Volatility $\sigma$

All of these are objectively observable!

**Summary**: The risk-neutral measure transforms a subjective pricing problem (depending on individual risk preferences) into an objective one (depending only on observable market quantities and arbitrage-free pricing).

---

<a id="exercise-6.9"></a>
### Exercise 6.9: Dividends and Martingales

**Problem**: Consider a stock that pays dividends at rate $q$. Under what conditions is the discounted stock price $e^{-(r-q)t} S_t$ a martingale under the risk-neutral measure? Why does the dividend yield affect the discounting rate?

**Solution**:

**Setup**: Stock pays continuous dividends at rate $q$ (proportional to stock price).

**Under risk-neutral measure**, the stock price follows:

$$
dS_t = (r - q) S_t dt + \sigma S_t dW_t
$$


**Key observation**: The drift is $r - q$, not $r$!

**Why?** Dividends are cash flows paid to the stockholder, reducing the stock price growth rate.

**Checking the martingale property**:

Define $D_t = e^{-(r-q)t} S_t$ (discounted price).

Using Itô's lemma on $f(t, S_t) = e^{-(r-q)t} S_t$:

$$
\frac{\partial f}{\partial t} = -(r-q) e^{-(r-q)t} S_t
$$

$$
\frac{\partial f}{\partial S} = e^{-(r-q)t}
$$

$$
\frac{\partial^2 f}{\partial S^2} = 0
$$


Therefore:

$$
dD_t = -(r-q) e^{-(r-q)t} S_t   dt + e^{-(r-q)t} dS_t
$$


Substituting $dS_t = (r-q) S_t dt + \sigma S_t dW_t$:

$$
dD_t = -(r-q) e^{-(r-q)t} S_t   dt + e^{-(r-q)t} [(r-q) S_t dt + \sigma S_t dW_t]
$$

$$
= -(r-q) e^{-(r-q)t} S_t   dt + (r-q) e^{-(r-q)t} S_t   dt + \sigma e^{-(r-q)t} S_t   dW_t
$$

$$
= \sigma e^{-(r-q)t} S_t   dW_t
$$


**No drift term!** Therefore, $D_t = e^{-(r-q)t} S_t$ is a martingale. □

**Why dividends affect the discount rate**:

**Intuition**: Think of total return to a stockholder:

$$
\text{Total return} = \text{Capital gains} + \text{Dividend yield}
$$


Under the risk-neutral measure, total return must equal $r$ (risk-free rate):

$$
r = \underbrace{(r - q)}_{\text{capital gains}} + \underbrace{q}_{\text{dividends}}
$$


**The economics**:
1. **No dividends** ($q = 0$): All return comes from price appreciation at rate $r$
2. **With dividends** ($q \gt 0$): Total return is still $r$, but split between:
   - Capital gains: $r - q$ (lower)
   - Dividend yield: $q$

**Example**: $r = 5$%, $q = 2$%

**Stock A** (no dividends):
- Drift: 5% per year
- Dividend yield: 0%
- Total return: 5%

**Stock B** (2% dividend yield):
- Drift: 3% per year
- Dividend yield: 2%
- Total return: 3% + 2% = 5%

**Martingale discount factors**:
- Stock A: $e^{-0.05t} S_t$ is a martingale
- Stock B: $e^{-0.05t} S_t$ is **NOT** a martingale (dividends missing!)
- Stock B: $e^{-(0.05-0.02)t} S_t = e^{-0.03t} S_t$ **IS** a martingale when we use $r - q$

**Correct martingale for dividend-paying stock**:

$$
e^{-(r-q)t} S_t \text{ is a martingale}
$$


This accounts for the fact that dividends slow the stock price growth.

**Forward pricing implication**:

For a forward contract on a dividend-paying stock:

$$
F = S_0 e^{(r-q)T}
$$


The dividend yield $q$ reduces the forward price because:
- Forward holder doesn't receive dividends
- Forward price must be lower to compensate

**Summary**: The dividend yield $q$ reduces the stock's capital appreciation rate from $r$ to $r-q$, so we must discount at rate $r - q$ (not $r$) for the discounted price to be a martingale. This ensures the total return (capital gains + dividends) equals the risk-free rate under the risk-neutral measure.

---

## Mathematical Problems

<a id="exercise-6.10"></a>
### Exercise 6.10: Martingale Transform

**Problem**: Let $M$ be a martingale and $H$ be a predictable process. Show that the martingale transform $(H \cdot M)$ is also a martingale. What does this tell us about trading strategies?

**Solution**:

**Definition**: The martingale transform is:

$$
(H \cdot M)_n = \sum_{i=1}^n H_i(M_i - M_{i-1})
$$


This represents cumulative gains from a trading strategy where:
- $H_i$ = position size at time $i$ (decided at time $i-1$, hence predictable)
- $M_i - M_{i-1}$ = change in the martingale

(We assume $H$ is bounded, or more generally $\mathbb{E}[|H_i (M_i - M_{i-1})|] \lt \infty$ for each $i$.)

**Proof that $(H \cdot M)$ is a martingale**:

We need to show: $\mathbb{E}[(H \cdot M)_{n+1} | \mathcal{F}_n] = (H \cdot M)_n$

$$
\mathbb{E}[(H \cdot M)_{n+1} | \mathcal{F}_n] = \mathbb{E}\left[\sum_{i=1}^{n+1} H_i(M_i - M_{i-1}) \bigg| \mathcal{F}_n\right]
$$


Split the sum:

$$
= \sum_{i=1}^n H_i(M_i - M_{i-1}) + \mathbb{E}[H_{n+1}(M_{n+1} - M_n) | \mathcal{F}_n]
$$


The first term is $\mathcal{F}_n$-measurable, so:

$$
= (H \cdot M)_n + \mathbb{E}[H_{n+1}(M_{n+1} - M_n) | \mathcal{F}_n]
$$


Since $H_{n+1}$ is $\mathcal{F}_n$-measurable (predictable), we can pull it out:

$$
= (H \cdot M)_n + H_{n+1} \mathbb{E}[M_{n+1} - M_n | \mathcal{F}_n]
$$


Since $M$ is a martingale: $\mathbb{E}[M_{n+1} | \mathcal{F}_n] = M_n$, so:

$$
= (H \cdot M)_n + H_{n+1}(M_n - M_n) = (H \cdot M)_n
$$


Therefore, $(H \cdot M)$ is a martingale. □

**Financial interpretation**:

**1. Trading fair games stays fair**:
If you trade a martingale using a predictable strategy, your cumulative gains form a martingale. You can't create systematic profits by trading a fair game!

**2. Self-financing strategies**:
The martingale transform represents a self-financing trading strategy:
- Start with capital $V_0$
- At each time, hold $H_i$ units of the asset
- Portfolio value: $V_n = V_0 + (H \cdot M)_n$

**3. No-arbitrage principle**:
Since $(H \cdot M)$ is a martingale, $\mathbb{E}[V_n] = V_0$ for all $n$. This means:
- No trading strategy can guarantee positive expected profits
- This is the mathematical foundation of no-arbitrage

**4. Hedging portfolios**:
In option pricing, we construct a hedging portfolio that replicates the option payoff. The martingale transform ensures that this replicating portfolio has the correct expected value.

**Example**: Coin flip betting

- $M_n$ = your cumulative winnings from fair coin flips
- $H_n$ = amount you bet on flip $n$ (decided before flip $n$)
- $(H \cdot M)_n$ = cumulative gains from your betting strategy

No matter what betting strategy you use (constant, doubling, etc.), as long as $H_n$ is predictable, you can't change the expected outcome: $\mathbb{E}[(H \cdot M)_n] = 0$.

**Continuous-time version** (preview of Chapter 8):

$$
M_t = \int_0^t H_s   dW_s
$$


This stochastic integral is a martingale when $H_s$ is predictable and square-integrable.

**Key takeaway**: The martingale transform shows that you cannot "beat" a fair game through clever trading strategies that only use past information. This is the mathematical foundation of market efficiency.

---

<a id="exercise-6.11"></a>
### Exercise 6.11: Compensated Poisson Process

**Problem**: Let $N_t$ be a Poisson process with rate $\lambda = 2$ per hour. Show that $M_t = N_t - 2t$ is a martingale. Compute $\mathbb{E}[M_3]$ and $\mathbb{E}[M_3^2]$.

**Solution**:

**Martingale property**:

For a Poisson process with rate $\lambda$:
- $\mathbb{E}[N_t] = \lambda t$
- For $s \lt t$: $N_t - N_s$ is independent of $\mathcal{F}_s$ and has mean $\lambda(t-s)$

Therefore:

$$
\mathbb{E}[M_t | \mathcal{F}_s] = \mathbb{E}[N_t - \lambda t | \mathcal{F}_s]
$$

$$
= \mathbb{E}[N_s + (N_t - N_s) - \lambda t | \mathcal{F}_s]
$$

$$
= N_s + \mathbb{E}[N_t - N_s] - \lambda t
$$

$$
= N_s + \lambda(t - s) - \lambda t
$$

$$
= N_s - \lambda s = M_s
$$


So $M_t = N_t - \lambda t$ is a martingale. □

**Computing $\mathbb{E}[M_3]$** (with $\lambda = 2$):

Since $M_t$ is a martingale:

$$
\mathbb{E}[M_3] = \mathbb{E}[M_0] = N_0 - 0 = 0
$$


Alternatively: $\mathbb{E}[M_3] = \mathbb{E}[N_3 - 6] = 6 - 6 = \boxed{0}$

**Computing $\mathbb{E}[M_3^2]$**:

$$
M_3^2 = (N_3 - 6)^2 = N_3^2 - 12N_3 + 36
$$


For a Poisson process: $\text{Var}(N_t) = \lambda t$, so:

$$
\mathbb{E}[N_3^2] = \text{Var}(N_3) + (\mathbb{E}[N_3])^2 = 6 + 36 = 42
$$


Therefore:

$$
\mathbb{E}[M_3^2] = \mathbb{E}[N_3^2] - 12\mathbb{E}[N_3] + 36 = 42 - 72 + 36 = \boxed{6}
$$


**Check**: $\text{Var}(M_3) = \text{Var}(N_3 - 6) = \text{Var}(N_3) = 6$ ✓

**Financial interpretation**: This models jump arrivals in stock prices. By subtracting the expected drift $\lambda t$, we get a martingale that represents only the unpredictable component of jump timing. This is crucial for pricing jump-diffusion models (Merton model, Chapter 18).

---

<a id="exercise-6.12"></a>
### Exercise 6.12: Quadratic Martingale

**Problem**: Let $M_t = W_t^2 - t$ where $W_t$ is Brownian motion.  
(a) Verify that $M_t$ is a martingale by computing $\mathbb{E}[M_t | \mathcal{F}_s]$ for $s \lt t$.  
(b) Find $\text{Var}(M_t)$.  
(c) Why does the adjustment term $-t$ make this a martingale?

**Solution**:

**(a) Verifying the martingale property**:

For $s \lt t$, we need to show $\mathbb{E}[W_t^2 - t | \mathcal{F}_s] = W_s^2 - s$.

Write $W_t = W_s + (W_t - W_s)$ where $W_t - W_s$ is independent of $\mathcal{F}_s$:

$$
\mathbb{E}[W_t^2 | \mathcal{F}_s] = \mathbb{E}[(W_s + (W_t - W_s))^2 | \mathcal{F}_s]
$$

$$
= \mathbb{E}[W_s^2 + 2W_s(W_t - W_s) + (W_t - W_s)^2 | \mathcal{F}_s]
$$


Using independence and properties of BM:
- $\mathbb{E}[W_s^2 | \mathcal{F}_s] = W_s^2$ (known at time $s$)
- $\mathbb{E}[2W_s(W_t - W_s) | \mathcal{F}_s] = 2W_s \cdot 0 = 0$
- $\mathbb{E}[(W_t - W_s)^2] = t - s$

Therefore:

$$
\mathbb{E}[W_t^2 | \mathcal{F}_s] = W_s^2 + 0 + (t-s) = W_s^2 + (t-s)
$$


So:

$$
\mathbb{E}[M_t | \mathcal{F}_s] = \mathbb{E}[W_t^2 - t | \mathcal{F}_s] = W_s^2 + (t-s) - t = W_s^2 - s = M_s   \checkmark
$$


**(b) Finding $\text{Var}(M_t)$**:

$$
M_t = W_t^2 - t
$$


We need $\mathbb{E}[M_t^2]$ since $\mathbb{E}[M_t] = 0$:

$$
M_t^2 = (W_t^2 - t)^2 = W_t^4 - 2tW_t^2 + t^2
$$


For Brownian motion, $W_t \sim N(0, t)$, so:
- $\mathbb{E}[W_t^2] = t$
- $\mathbb{E}[W_t^4] = 3t^2$ (fourth moment of normal)

Therefore:

$$
\mathbb{E}[M_t^2] = 3t^2 - 2t \cdot t + t^2 = 3t^2 - 2t^2 + t^2 = 2t^2
$$


So:

$$
\boxed{\text{Var}(M_t) = 2t^2}
$$


**(c) Why the $-t$ adjustment is necessary**:

Without the adjustment, $W_t^2$ has mean:

$$
\mathbb{E}[W_t^2] = t
$$


This grows linearly with time, so $W_t^2$ is NOT a martingale - it's a sub-martingale!

The adjustment $-t$ removes this deterministic growth:

$$
\mathbb{E}[W_t^2 - t] = t - t = 0
$$


**Intuition**: $W_t^2$ represents the "squared displacement" which grows on average (since paths wander). The $-t$ term subtracts out this expected growth, leaving only the unpredictable fluctuations around the mean.

**Connection to Itô's lemma** (preview): Using Itô's lemma on $f(W_t) = W_t^2$:

$$
d(W_t^2) = 2W_t   dW_t + dt
$$


The $dt$ term is the drift from Itô's correction. To make this a martingale, we subtract it:

$$
d(W_t^2 - t) = 2W_t   dW_t
$$


No drift term → martingale! This is a preview of Itô's lemma (Chapter 9).

**Financial application**: In option pricing, similar quadratic variations appear when we compute the variance of stock returns. The $-t$ adjustment is analogous to the "variance swap" payoff that compensates for realized volatility.

---

<a id="exercise-6.13"></a>
### Exercise 6.13: Exponential Martingale

**Problem**: Let $M_t = \exp(\sigma W_t - \sigma^2 t/2)$ where $W_t$ is Brownian motion.  
(a) Show that $M_t$ is a martingale.  
(b) Find $\mathbb{E}[M_t]$ and explain why this equals 1.  
(c) What is the financial significance of this martingale?

**Solution**:

**(a) Verifying the martingale property**:

For $s \lt t$:

$$
\mathbb{E}[M_t | \mathcal{F}_s] = \mathbb{E}[\exp(\sigma W_t - \sigma^2 t/2) | \mathcal{F}_s]
$$


Write $W_t = W_s + (W_t - W_s)$:

$$
= \exp(\sigma W_s - \sigma^2 s/2) \cdot \exp(\sigma(W_t - W_s) - \sigma^2(t-s)/2)
$$


Since $W_t - W_s$ is independent of $\mathcal{F}_s$ and $W_t - W_s \sim N(0, t-s)$:

$$
= M_s \cdot \mathbb{E}[\exp(\sigma(W_t - W_s) - \sigma^2(t-s)/2)]
$$


Let $Z = W_t - W_s \sim N(0, t-s)$. Then $Z/\sqrt{t-s} \sim N(0,1)$.

$$
\mathbb{E}[e^{\sigma Z - \sigma^2(t-s)/2}] = e^{-\sigma^2(t-s)/2} \mathbb{E}[e^{\sigma Z}]
$$


Using the MGF of normal: $\mathbb{E}[e^{\sigma Z}] = e^{\sigma^2(t-s)/2}$:

$$
= e^{-\sigma^2(t-s)/2} \cdot e^{\sigma^2(t-s)/2} = 1
$$


Therefore:

$$
\mathbb{E}[M_t | \mathcal{F}_s] = M_s \cdot 1 = M_s   \checkmark
$$


**(b) Finding $\mathbb{E}[M_t]$**:

Since $M_t$ is a martingale and $M_0 = \exp(0) = 1$:

$$
\boxed{\mathbb{E}[M_t] = \mathbb{E}[M_0] = 1}
$$


**Why this equals 1**: The $-\sigma^2 t/2$ term exactly compensates for the growth in the exponential due to the variance of $W_t$. Without this adjustment, $\mathbb{E}[e^{\sigma W_t}] = e^{\sigma^2 t/2}$ which grows exponentially!

**(c) Financial significance**:

**This is the Radon-Nikodym derivative for the Girsanov theorem!**

**1. Change of measure**: $M_t$ transforms probabilities from one measure to another:

$$
\frac{d\mathbb{Q}}{d\mathbb{P}}\bigg|_{\mathcal{F}_t} = M_t
$$


**2. Risk-neutral pricing**: Under the new measure $\mathbb{Q}$:
- Original Brownian motion: $dW_t$ under $\mathbb{P}$
- New Brownian motion: $d\tilde{W}_t = dW_t - \sigma dt$ under $\mathbb{Q}$

**3. Stock price transformation**:
Under $\mathbb{P}$: $dS_t = \mu S_t dt + \sigma S_t dW_t$
Under $\mathbb{Q}$: $dS_t = r S_t dt + \sigma S_t d\tilde{W}_t$

The exponential martingale enables this change from drift $\mu$ to drift $r$!

**4. Black-Scholes derivation**: This is the key mathematical tool that allows us to:
- Change from the physical measure (with subjective drift $\mu$)
- To the risk-neutral measure (with objective drift $r$)
- Making option pricing independent of risk preferences

**Example**: Consider $\sigma = 0.2$ (20% volatility):

$$
M_t = \exp(0.2 W_t - 0.02 t)
$$


This martingale has the property that:
- $\mathbb{E}[M_t] = 1$ for all $t$
- Individual paths vary dramatically (exponentially)
- The mean stays constant due to the $-0.02t$ adjustment

This exponential martingale is one of the most important objects in quantitative finance! We'll see its full power in the Girsanov theorem (Chapter 14).

---

<a id="exercise-6.14"></a>
### Exercise 6.14: Stopped Martingale

**Problem**: Let $M_n$ be a martingale and $\tau = \inf\\{n : |M_n| \geq 10\\}$ be a stopping time. Show that $M_n^{\tau} = M_{n \wedge \tau}$ is also a martingale.

**Solution**:

**Definition of stopped martingale**:

$$
M_n^{\tau} = M_{n \wedge \tau} = M_{\min(n, \tau)} = \begin{cases}
M_n & \text{if } n \lt \tau \\
M_{\tau} & \text{if } n \geq \tau
\end{cases}
$$


**Intuition**: Once the stopping time $\tau$ occurs, the process "freezes" at value $M_{\tau}$.

**Proof**:

We need to show $\mathbb{E}[M_{n+1}^{\tau} | \mathcal{F}_n] = M_n^{\tau}$.

**Case 1**: $\tau \leq n$ (already stopped)

Then $M_{n+1}^{\tau} = M_{\tau}$ and $M_n^{\tau} = M_{\tau}$, so:

$$
\mathbb{E}[M_{n+1}^{\tau} | \mathcal{F}_n] = M_{\tau} = M_n^{\tau}   \checkmark
$$


**Case 2**: $\tau \gt n$ (not yet stopped)

Then $M_n^{\tau} = M_n$ and:

$$
M_{n+1}^{\tau} = M_{(n+1) \wedge \tau} = \begin{cases}
M_{n+1} & \text{if } \tau \gt n+1 \\
M_{\tau} & \text{if } \tau = n+1
\end{cases}
$$


On the event $\\{\tau \gt n\\}$, we use an indicator-based decomposition.

Define the indicator $I_n = \mathbf{1}_{\\{\tau \gt n\\}}$ (which is $\mathcal{F}_n$-measurable, since $\{\tau \le n\}$ depends only on $M_0, \ldots, M_n$).

Then:

$$
M_{n+1}^{\tau} - M_n^{\tau} = (M_{n+1} - M_n) \mathbf{1}_{\{\tau \gt n\}}
$$


Taking conditional expectation:

$$
\mathbb{E}[M_{n+1}^{\tau} - M_n^{\tau} | \mathcal{F}_n] = \mathbf{1}_{\{\tau \gt n\}} \mathbb{E}[M_{n+1} - M_n | \mathcal{F}_n]
$$


Since $M$ is a martingale: $\mathbb{E}[M_{n+1} - M_n | \mathcal{F}_n] = 0$, so:

$$
\mathbb{E}[M_{n+1}^{\tau} | \mathcal{F}_n] = M_n^{\tau}   \checkmark
$$


Therefore, $M^{\tau}$ is a martingale. □

**Financial interpretation**:

**1. Stop-loss strategies**: If you exit a position when losses exceed a threshold, your stopped portfolio value is still a martingale (in a fair game).

**2. American options**: The value process of an American option, when stopped at exercise, remains a martingale.

**3. Risk management**: Stopping rules don't create or destroy expected value (in fair games).

**Example**: Suppose you're playing a fair game with wealth $M_n$, and you decide to stop when you reach $\pm 10$ USD. Your stopped wealth process is:
- Still a martingale
- $\mathbb{E}[M_n^{\tau}] = M_0$ for all $n$
- But the stopped process eventually becomes constant once $\tau$ occurs

**Important caveat**: While the stopped process is a martingale, optional stopping $\mathbb{E}[M_{\tau}] = M_0$ requires additional conditions (boundedness, integrability, etc.) as we saw in Section 6.3.

---

<a id="exercise-6.15"></a>
### Exercise 6.15: Doob's Maximal Inequality Application

**Problem**: Let $M_t$ be a martingale with $\mathbb{E}[|M_T|] = 100$. Use Doob's maximal inequality to bound $\mathbb{P}(\max_{0 \leq t \leq T} M_t \geq 500)$.

**Solution**:

**Doob's Maximal Inequality**: For a martingale $M$:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} M_t \geq \lambda\right) \leq \frac{\mathbb{E}[|M_T|]}{\lambda}
$$


**Applying with $\lambda = 500$**:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} M_t \geq 500\right) \leq \frac{100}{500} = \boxed{0.2}
$$


So the probability of reaching $500$ by time $T$ is **at most 20%**.

**Additional bounds**:

For $\lambda = 250$:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} M_t \geq 250\right) \leq \frac{100}{250} = 0.4 \text{ (at most 40 percent)}
$$


For $\lambda = 1000$:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} M_t \geq 1000\right) \leq \frac{100}{1000} = 0.1 \text{ (at most 10 percent)}
$$


**Interpretation**:

Even though $M$ is a martingale (zero drift), it can still have large excursions. Doob's inequality bounds the tail risk - the probability of hitting extreme levels.

**Financial application**: Risk management

Suppose a trading strategy has portfolio value $M_t$ that is a martingale under the risk-neutral measure, with $\mathbb{E}[|M_T|] = 100{,}000$ (USD).

**Question**: What's the probability that losses exceed USD 50,000 at some point before time $T$?

Let $L_t = -M_t$ (losses). Then:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} L_t \geq 50000\right) = \mathbb{P}\left(\min_{0 \leq t \leq T} M_t \leq -50000\right)
$$


Using the two-sided maximal inequality $\mathbb{P}(\max_t |M_t| \ge \lambda) \le \mathbb{E}[|M_T|]/\lambda$:

$$
\mathbb{P}\left(\min_{0 \le t \le T} M_t \le -50000\right) \le \mathbb{P}\left(\max_{0 \le t \le T} |M_t| \ge 50000\right) \le \frac{100000}{50000} = 2.
$$

This bound is vacuous ($\ge 1$): the inequality only delivers useful information when $\lambda \gt \mathbb{E}[|M_T|]$. For thresholds smaller than $\mathbb{E}[|M_T|]$, Doob's maximal inequality gives no information beyond the trivial bound $\mathbb{P}(\cdot) \le 1$.

**Better example**: What's the probability of a USD 200,000 profit?

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} M_t \geq 200000\right) \leq \frac{100000}{200000} = 0.5
$$


At most 50% chance of doubling.

**Key insights**:

1. **Larger thresholds**: The bound is tighter for larger $\lambda$
2. **Independent of volatility**: The bound holds regardless of the martingale's volatility
3. **Conservative**: In practice, the actual probability is often much smaller than the bound
4. **Risk budgeting**: Use this to set position limits based on acceptable tail risk

**Note**: This is a one-sided bound. For two-sided bounds on $|M_t|$, use:

$$
\mathbb{P}\left(\max_{0 \leq t \leq T} |M_t| \geq \lambda\right) \leq \frac{\mathbb{E}[|M_T|]}{\lambda}
$$


---

## Financial Applications

<a id="exercise-6.16"></a>
### Exercise 6.16: Discounted Stock Price Martingale

**Problem**: Consider a stock price $S_t$ following geometric Brownian motion under the risk-neutral measure:

$$
dS_t = r S_t dt + \sigma S_t dW_t
$$

(a) Show that $e^{-rt} S_t$ is a martingale.  
(b) What does this tell us about $\mathbb{E}_{\mathbb{Q}}[S_T]$?  
(c) What does this mean for option pricing?

**Solution**:

**(a) Showing $e^{-rt} S_t$ is a martingale**:

Define $D_t = e^{-rt} S_t$ (discounted price).

**Method 1**: Using Itô's lemma on $f(t, S_t) = e^{-rt} S_t$:

$$
\frac{\partial f}{\partial t} = -re^{-rt} S_t,   \frac{\partial f}{\partial S} = e^{-rt},   \frac{\partial^2 f}{\partial S^2} = 0
$$


Therefore:

$$
dD_t = -re^{-rt} S_t   dt + e^{-rt} dS_t + 0
$$


Substituting $dS_t = r S_t dt + \sigma S_t dW_t$:

$$
dD_t = -re^{-rt} S_t   dt + e^{-rt}(r S_t dt + \sigma S_t dW_t)
$$

$$
= -re^{-rt} S_t   dt + re^{-rt} S_t   dt + \sigma e^{-rt} S_t   dW_t
$$

$$
= \sigma e^{-rt} S_t   dW_t
$$


**No drift term!** Therefore, $D_t$ is a martingale. □

**Method 2**: Direct verification using conditional expectation:

For $s \lt t$:

$$
\mathbb{E}[e^{-rt} S_t | \mathcal{F}_s] = e^{-rt} \mathbb{E}[S_t | \mathcal{F}_s]
$$


From the GBM: $S_t = S_s \exp((r - \sigma^2/2)(t-s) + \sigma(W_t - W_s))$

Taking conditional expectation:

$$
\mathbb{E}[S_t | \mathcal{F}_s] = S_s e^{(r - \sigma^2/2)(t-s)} \mathbb{E}[e^{\sigma(W_t - W_s)}] = S_s e^{(r - \sigma^2/2)(t-s)} e^{\sigma^2(t-s)/2} = S_s e^{r(t-s)}
$$


Therefore:

$$
\mathbb{E}[e^{-rt} S_t | \mathcal{F}_s] = e^{-rt} S_s e^{r(t-s)} = e^{-rs} S_s   \checkmark
$$


**(b) Expected stock price**:

Since $e^{-rt} S_t$ is a martingale:

$$
e^{-rT} \mathbb{E}_{\mathbb{Q}}[S_T] = S_0
$$


Therefore:

$$
\boxed{\mathbb{E}_{\mathbb{Q}}[S_T] = S_0 e^{rT}}
$$


**Interpretation**: Under the risk-neutral measure, the stock grows at the risk-free rate $r$, not the actual expected return $\mu$!

**(c) Implications for option pricing**:

**1. Risk-neutral pricing formula**:

$$
V_0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT}   \text{payoff}(S_T)]
$$


The martingale property ensures this is the unique no-arbitrage price.

**2. Replication cost**:
The option price equals the initial cost of the replicating portfolio, which can be computed using the discounted stock price martingale.

**3. Independence from $\mu$**:
Option prices do NOT depend on the actual drift $\mu$ of the stock, only on:
- Current price $S_0$
- Volatility $\sigma$
- Risk-free rate $r$
- Strike $K$ and maturity $T$

**4. Call option example**:

$$
C_0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT} \max(S_T - K, 0)]
$$


Under $\mathbb{Q}$: $S_T = S_0 e^{(r - \sigma^2/2)T + \sigma\sqrt{T} Z}$ where $Z \sim N(0,1)$.

This leads to the Black-Scholes formula (which we'll derive in Chapter 11).

**5. Forward price**:

$$
F = \mathbb{E}_{\mathbb{Q}}[S_T] = S_0 e^{rT}
$$


This is the forward price for a contract to buy the stock at time $T$.

**Key takeaway**: The martingale property of the discounted stock price is the mathematical foundation of risk-neutral pricing. It transforms the problem from "what's the expected payoff under the real world" to "what's the cost of replicating the payoff."

---

<a id="exercise-6.17"></a>
### Exercise 6.17: Binary Option Pricing - AAPL

**Problem**: Reproduce the binary option calculation from Section 6.4, but now for:
- Current price: $S_0 = 180$ USD  
- Strike: $K = 175$ USD  
- Time to expiration: $T = 0.5$ years  
- Risk-free rate: $r = 4$%  
- Volatility: $\sigma = 25$%  

What is the probability (under $\mathbb{Q}$) that the option finishes in-the-money? What is the option price?

**Solution**:

**Step 1: Set up the risk-neutral stock price**

Under the risk-neutral measure $\mathbb{Q}$:

$$
S_T = S_0 e^{(r - \sigma^2/2)T + \sigma\sqrt{T} Z}
$$

where $Z \sim N(0,1)$.

**Step 2: Compute the probability**

We need $\mathbb{Q}(S_T \gt K)$:

$$
\mathbb{Q}(S_T \gt 175) = \mathbb{Q}\left(180 e^{(0.04 - 0.0625/2) \cdot 0.5 + 0.25\sqrt{0.5} Z} \gt 175\right)
$$


Taking logarithms:

$$
\mathbb{Q}\left(0.004375 + 0.17678 Z \gt \ln(175/180)\right)
$$

$$
= \mathbb{Q}\left(0.004375 + 0.17678 Z \gt \ln(0.9722)\right)
$$

$$
= \mathbb{Q}\left(0.17678 Z \gt -0.02817 - 0.004375\right)
$$

$$
= \mathbb{Q}\left(Z \gt \frac{-0.032545}{0.17678}\right)
$$

$$
= \mathbb{Q}(Z \gt -0.1841)
$$


**Step 3: Use standard normal CDF**

$$
\mathbb{Q}(S_T \gt 175) = \mathbb{Q}(Z \gt -0.1841) = \Phi(0.1841)
$$


Using standard normal tables or calculator:

$$
\Phi(0.1841) \approx 0.5730
$$


So the risk-neutral probability that the option finishes in-the-money is approximately **57.30%**.

**Step 4: Compute the option price**

The binary option pays USD 1 if $S_T \gt K$, so:

$$
V_0 = e^{-rT} \mathbb{Q}(S_T \gt K) = e^{-0.04 \cdot 0.5} \cdot 0.5730
$$

$$
= 0.9802 \cdot 0.5730
$$

The fair price is therefore **USD $\boxed{0.5616}$**.


**Interpretation**:

1. **Market is slightly bullish**: With $S_0 = 180$ USD $\gt K = 175$ USD (in-the-money), the risk-neutral probability of staying in-the-money is about 57%.

2. **Time value decay**: The option price (about USD 0.56) is less than the risk-neutral probability (57%) due to discounting.

3. **Comparison to at-the-money**: If the strike were exactly at-the-money ($K = 180$ USD), the probability would be about 50% (slightly above due to positive drift).

**Alternative formula using $d_2$**:

In Black-Scholes notation:

$$
d_2 = \frac{\ln(S_0/K) + (r - \sigma^2/2)T}{\sigma\sqrt{T}} = \frac{\ln(180/175) + 0.004375}{0.17678} = 0.1841
$$


So $\mathbb{Q}(S_T \gt K) = \Phi(d_2) = \Phi(0.1841) \approx 0.5730$ ✓

---

<a id="exercise-6.18"></a>
### Exercise 6.18: Forward Contract Pricing

**Problem**: A forward contract on a stock with dividend yield $q = 3$% has payoff $S_T - F$ at time $T = 1$ year. The current stock price is $S_0 = 100$ USD and $r = 5$%.  
(a) Find the fair forward price $F$ using martingale methods.  
(b) How does the dividend yield affect the forward price?  
(c) What would $F$ be if $q = 0$?

**Solution**:

**(a) Fair forward price with dividends**

**Key principle**: The forward price $F$ is chosen so the forward contract has zero value at inception.

**Forward contract payoff**: $S_T - F$ paid at time $T$

**Fair price condition**:

$$
0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT}(S_T - F)]
$$


**Martingale property**: Under the risk-neutral measure, $e^{-(r-q)t} S_t$ is a martingale (see Exercise 6.9).

Therefore:

$$
S_0 = e^{-(r-q)T} \mathbb{E}_{\mathbb{Q}}[S_T]
$$


Rearranging:

$$
\mathbb{E}_{\mathbb{Q}}[S_T] = S_0 e^{(r-q)T}
$$


**Substituting into the fair price condition**:

$$
0 = e^{-rT}(\mathbb{E}_{\mathbb{Q}}[S_T] - F)
$$

$$
0 = e^{-rT}(S_0 e^{(r-q)T} - F)
$$

$$
F = S_0 e^{(r-q)T}
$$


**Computing with given values**:

$$
F = 100 e^{(0.05 - 0.03) \cdot 1} = 100 e^{0.02} = \boxed{102.02}
$$

(USD 102.02.)


**(b) How dividend yield affects forward price**

The dividend yield $q$ **reduces** the forward price because:

**1. Dividends to spot holder**: The owner of the stock receives dividends during $[0, T]$, but the forward contract holder does not.

**2. Cost of carry**: The net cost of holding the stock is:

$$
\text{Financing cost} - \text{Dividend income} = r - q
$$


**3. Lower forward price**: To compensate for missing dividends, the forward price must be lower than the no-dividend case.

**Economic intuition**: 
- If $q = 0$ (no dividends): Forward holder gets full price appreciation
- If $q \gt 0$ (with dividends): Forward holder misses out on dividends, so forward price is discounted

**Formula breakdown**:

$$
F = S_0 e^{(r-q)T} = S_0 e^{rT} \cdot e^{-qT}
$$


- $S_0 e^{rT}$: Stock price grows at risk-free rate
- $e^{-qT}$: Discount for missing dividends

**(c) Forward price without dividends**

If $q = 0$:

$$
F = S_0 e^{rT} = 100 e^{0.05 \cdot 1} = 100 e^{0.05} = \boxed{105.13}
$$

(USD 105.13.)

**Comparison**:
- With dividends ($q = 3$%): $F =$ USD 102.02
- Without dividends ($q = 0$%): $F =$ USD 105.13
- **Difference**: USD 105.13 minus USD 102.02 equals USD 3.11

This USD 3.11 difference represents the present value of the dividends received during the year.

**Check**: $S_0(e^{rT} - e^{(r-q)T}) = 100(1.0513 - 1.0202) = 3.11$ (USD 3.11) ✓

**Financial application**:

For a stock like AAPL with dividend yield $q \approx 0.5$%:

$$
F = 180 e^{(0.05 - 0.005) \cdot 1} = 180 e^{0.045} \approx 188.29
$$

(USD 188.29.)

Versus no dividends:

$$
F = 180 e^{0.05} \approx 189.23
$$

(USD 189.23.)


The USD 0.94 difference reflects the present value of one year of dividends.

---

<a id="exercise-6.19"></a>
### Exercise 6.19: Martingale Pricing Formula

**Problem**: Consider a derivative that pays $g(S_T) = S_T^2$ at time $T$.  
(a) Write down the martingale pricing formula for this derivative.  
(b) Under the risk-neutral measure, $S_T = S_0 e^{(r-\sigma^2/2)T + \sigma \sqrt{T} Z}$ where $Z \sim N(0,1)$. Compute the expected payoff $\mathbb{E}_{\mathbb{Q}}[S_T^2]$.  
(c) What is the fair price of this derivative?

**Solution**:

**(a) Martingale pricing formula**

For any derivative with payoff $g(S_T)$ at time $T$:

$$
\boxed{V_0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT} g(S_T)]}
$$


For our specific case with $g(S_T) = S_T^2$:

$$
\boxed{V_0 = \mathbb{E}_{\mathbb{Q}}[e^{-rT} S_T^2]}
$$


**(b) Computing $\mathbb{E}_{\mathbb{Q}}[S_T^2]$**

Under the risk-neutral measure:

$$
S_T = S_0 e^{(r - \sigma^2/2)T + \sigma\sqrt{T} Z}
$$


Therefore:

$$
S_T^2 = S_0^2 e^{2(r - \sigma^2/2)T + 2\sigma\sqrt{T} Z}
$$

$$
= S_0^2 e^{(2r - \sigma^2)T + 2\sigma\sqrt{T} Z}
$$


Taking expectation:

$$
\mathbb{E}_{\mathbb{Q}}[S_T^2] = S_0^2 e^{(2r - \sigma^2)T} \mathbb{E}[e^{2\sigma\sqrt{T} Z}]
$$


**Computing the moment-generating function**:

For $Z \sim N(0,1)$, the MGF is:

$$
\mathbb{E}[e^{\theta Z}] = e^{\theta^2/2}
$$


With $\theta = 2\sigma\sqrt{T}$:

$$
\mathbb{E}[e^{2\sigma\sqrt{T} Z}] = e^{(2\sigma\sqrt{T})^2/2} = e^{2\sigma^2 T}
$$


**Final result**:

$$
\mathbb{E}_{\mathbb{Q}}[S_T^2] = S_0^2 e^{(2r - \sigma^2)T} \cdot e^{2\sigma^2 T}
$$

$$
= S_0^2 e^{(2r - \sigma^2 + 2\sigma^2)T}
$$

$$
= \boxed{S_0^2 e^{(2r + \sigma^2)T}}
$$


**(c) Fair price of the derivative**

$$
V_0 = e^{-rT} \mathbb{E}_{\mathbb{Q}}[S_T^2] = e^{-rT} \cdot S_0^2 e^{(2r + \sigma^2)T}
$$

$$
= \boxed{S_0^2 e^{(r + \sigma^2)T}}
$$


**Numerical example**:

Suppose $S_0 = 100$ USD, $r = 5$%, $\sigma = 20$%, $T = 1$ year:

$$
V_0 = 100^2 \cdot e^{(0.05 + 0.04) \cdot 1} = 10000 \cdot e^{0.09}
$$

$$
= 10000 \cdot 1.0942 = \boxed{10{,}942}
$$

(USD 10,942.)

**Interpretation**:

1. **Quadratic payoff**: The derivative pays the square of the stock price, not the stock price itself.

2. **Volatility increases value**: Unlike a forward contract, volatility appears positively in the price ($+\sigma^2$ term). Higher volatility → higher expected $S_T^2$.

3. **Convexity effect**: This is a consequence of Jensen's inequality - for convex functions, $\mathbb{E}[g(X)] \gt g(\mathbb{E}[X])$.

**Check using forward price**:

If this were just $(S_T)^2$ with $S_T$ having forward price $F = S_0 e^{rT}$:

$$
\text{Naive price} = e^{-rT} F^2 = e^{-rT} (S_0 e^{rT})^2 = S_0^2 e^{rT}
$$


But our actual price is $S_0^2 e^{(r + \sigma^2)T}$, which is larger by factor $e^{\sigma^2 T}$. This extra term comes from the convexity of the payoff function.

**Connection to variance swaps**: Similar calculations appear in pricing variance swaps, where the payoff depends on realized variance (related to $\int_0^T (dS_t/S_t)^2$).

---

<a id="exercise-6.20"></a>
### Exercise 6.20: Put-Call Parity via Martingales

**Problem**: Use martingale pricing to derive put-call parity: $C - P = S_0 - Ke^{-rT}$ where $C$ is a call price and $P$ is a put price with the same strike $K$ and expiration $T$.

**Solution**:

**Strategy**: Consider the payoff $(S_T - K)$ and express it in terms of call and put payoffs.

**Step 1: Payoff decomposition**

The payoff $(S_T - K)$ can be written as:

$$
S_T - K = \max(S_T - K, 0) - \max(K - S_T, 0)
$$

$$
= \text{Call payoff} - \text{Put payoff}
$$


**Proof of decomposition**:
- If $S_T \gt K$: $S_T - K = (S_T - K) - 0$ ✓
- If $S_T \leq K$: $S_T - K = 0 - (K - S_T)$ ✓

**Step 2: Take expectations under $\mathbb{Q}$**

$$
\mathbb{E}_{\mathbb{Q}}[e^{-rT}(S_T - K)] = \mathbb{E}_{\mathbb{Q}}[e^{-rT} \max(S_T - K, 0)] - \mathbb{E}_{\mathbb{Q}}[e^{-rT} \max(K - S_T, 0)]
$$


**By martingale pricing**:

$$
\mathbb{E}_{\mathbb{Q}}[e^{-rT}(S_T - K)] = C_0 - P_0
$$


**Step 3: Evaluate the left side**

$$
\mathbb{E}_{\mathbb{Q}}[e^{-rT}(S_T - K)] = e^{-rT}\mathbb{E}_{\mathbb{Q}}[S_T] - e^{-rT}K
$$


Since $e^{-rt} S_t$ is a martingale under $\mathbb{Q}$:

$$
\mathbb{E}_{\mathbb{Q}}[S_T] = S_0 e^{rT}
$$


Therefore:

$$
e^{-rT}\mathbb{E}_{\mathbb{Q}}[S_T] - e^{-rT}K = e^{-rT} \cdot S_0 e^{rT} - Ke^{-rT}
$$

$$
= S_0 - Ke^{-rT}
$$


**Step 4: Combine results**

$$
C_0 - P_0 = S_0 - Ke^{-rT}
$$


Rearranging:

$$
\boxed{C - P = S_0 - Ke^{-rT}}
$$


This is **put-call parity**! □

**Alternative form**:

$$
C = P + S_0 - Ke^{-rT}
$$


**Interpretation**:

**Portfolio equivalence**:
- **Long call + Short put** $\equiv$ **Long stock + Borrow $Ke^{-rT}$**

At expiration:
- If $S_T \gt K$: 
  - Call: $S_T - K$, Put: $0$ → Total: $S_T - K$
  - Stock + Loan: $S_T - K$ ✓
  
- If $S_T \leq K$:
  - Call: $0$, Put: $-(K - S_T)$ → Total: $S_T - K$
  - Stock + Loan: $S_T - K$ ✓

**Applications**:

**1. Synthetic positions**:
- Synthetic call: $C = P + S_0 - Ke^{-rT}$
- Synthetic put: $P = C - S_0 + Ke^{-rT}$
- Synthetic stock: $S_0 = C - P + Ke^{-rT}$

**2. Arbitrage detection**: If put-call parity is violated, there's an arbitrage opportunity.

**Example**: $S_0 = 100$ USD, $K = 100$ USD, $T = 1$ year, $r = 5$%

Put-call parity predicts:

$$
C - P = 100 - 100e^{-0.05} = 100 - 95.12 = 4.88
$$

(USD 4.88.)

If market prices are $C =$ USD 10 and $P =$ USD 4:

$$
C - P = 10 - 4 = 6 \neq 4.88
$$

(USD 6 vs USD 4.88.)

**Arbitrage**: Put-call parity is violated! 
- The left side ($C - P =$ USD 6) is too large
- **Action**: Sell call, buy put, buy stock, borrow USD 95.12
- **Profit**: $10 - 4 - 100 + 95.12 = 1.12$ (USD 1.12) risk-free today

**Key insight**: Put-call parity is a model-independent result. It holds regardless of:
- The distribution of stock returns
- Volatility assumptions
- Specific model used

It's purely an arbitrage relationship!

---

## Advanced Problems

<a id="exercise-6.21"></a>
### Exercise 6.21: Gambler's Ruin with Unequal Probabilities

**Problem**: Modify the gambler's ruin problem so that the probability of winning each bet is $p \neq 1/2$. Start with capital $k$ and target $N$.  
(a) Show that $Y_n = \left(\frac{1-p}{p}\right)^{M_n}$ is a martingale where $M_n$ is your wealth after $n$ bets.  
(b) Use optional stopping to find the probability of reaching $N$ before going broke.  
(c) What happens as $p \to 1/2$? Does this match the result from Section 6.3?

**Solution**:

**(a) Showing $Y_n$ is a martingale**

**Setup**: 
- Wealth after $n$ bets: $M_n$
- Each bet: win USD 1 with probability $p$, lose USD 1 with probability $1-p$
- Define $Y_n = r^{M_n}$ where $r = \frac{1-p}{p}$

**Martingale property**:

For $M_n = k$, after one more bet:

$$
M_{n+1} = \begin{cases}
k+1 & \text{with probability } p \\
k-1 & \text{with probability } 1-p
\end{cases}
$$


Computing conditional expectation:

$$
\mathbb{E}[Y_{n+1} | \mathcal{F}_n] = \mathbb{E}[r^{M_{n+1}} | \mathcal{F}_n]
$$

$$
= p \cdot r^{M_n + 1} + (1-p) \cdot r^{M_n - 1}
$$

$$
= r^{M_n}(p \cdot r + (1-p) \cdot r^{-1})
$$


With $r = \frac{1-p}{p}$:

$$
= r^{M_n}\left(p \cdot \frac{1-p}{p} + (1-p) \cdot \frac{p}{1-p}\right)
$$

$$
= r^{M_n}((1-p) + p)
$$

$$
= r^{M_n} \cdot 1 = Y_n
$$


Therefore, $Y_n$ is a martingale! □

**(b) Probability of reaching $N$**

**Define stopping time**:

$$
\tau = \inf\{n : M_n \in \{0, N\}\}
$$

**Applying optional stopping**: $\mathbb{E}[Y_{\tau}] = \mathbb{E}[Y_0] = r^k$

At stopping:
- $M_{\tau} = 0$ with probability $\mathbb{P}(\text{ruin}) = 1 - \mathbb{P}(\text{success})$
- $M_{\tau} = N$ with probability $\mathbb{P}(\text{success})$

Therefore:

$$
r^k = \mathbb{E}[r^{M_{\tau}}] = r^0 \cdot \mathbb{P}(\text{ruin}) + r^N \cdot \mathbb{P}(\text{success})
$$

$$
r^k = \mathbb{P}(\text{ruin}) + r^N \cdot \mathbb{P}(\text{success})
$$


Since $\mathbb{P}(\text{ruin}) = 1 - \mathbb{P}(\text{success})$:

$$
r^k = 1 - \mathbb{P}(\text{success}) + r^N \cdot \mathbb{P}(\text{success})
$$

$$
r^k = 1 + \mathbb{P}(\text{success})(r^N - 1)
$$


Solving for $\mathbb{P}(\text{success})$:

$$
\mathbb{P}(\text{success})(r^N - 1) = r^k - 1
$$

$$
\boxed{\mathbb{P}(\text{success}) = \frac{r^k - 1}{r^N - 1} = \frac{[(1-p)/p]^k - 1}{[(1-p)/p]^N - 1}}
$$


**Alternative form**: For $p \lt 1/2$ (unfavorable game), $r \gt 1$:

$$
\mathbb{P}(\text{success}) = \frac{r^k - 1}{r^N - 1}
$$


For $p \gt 1/2$ (favorable game), $r \lt 1$:

$$
\mathbb{P}(\text{success}) = \frac{1 - r^k}{1 - r^N}
$$


**(c) Limiting case as $p \to 1/2$**

As $p \to 1/2$: $r = \frac{1-p}{p} \to 1$

The formula $\frac{r^k - 1}{r^N - 1}$ becomes $\frac{0}{0}$ (indeterminate form).

**Using L'Hôpital's rule**: Treat $r$ as a variable approaching 1:

$$
\lim_{r \to 1} \frac{r^k - 1}{r^N - 1} = \lim_{r \to 1} \frac{kr^{k-1}}{Nr^{N-1}} = \frac{k \cdot 1}{N \cdot 1} = \boxed{\frac{k}{N}}
$$


This **exactly matches** the result from Section 6.3 for the fair game! ✓

**Numerical example**:

Suppose $k = 10$, $N = 20$, $p = 0.48$ (slightly unfavorable):

$$
r = \frac{1-0.48}{0.48} = \frac{0.52}{0.48} = 1.0833
$$


$$
\mathbb{P}(\text{success}) = \frac{1.0833^{10} - 1}{1.0833^{20} - 1} = \frac{2.227 - 1}{4.957 - 1} = \frac{1.227}{3.957} \approx 0.310
$$


So with a slightly unfavorable game (48% win rate), starting with USD 10 and targeting USD 20, you have only a **31% chance** of success (compared to 50% in a fair game).

**Comparison**:

| Win probability $p$ | Success probability | Comment |
|---------------------|---------------------|---------|
| 0.50 (fair) | 0.500 | Equal chance |
| 0.48 (house edge 4%) | 0.310 | Significantly worse |
| 0.52 (player edge 4%) | 0.689 | Significantly better |

Even small deviations from fairness dramatically affect outcomes!

---

**End of Part A**

**Navigation**:
- **Back to Chapter**: [Chapter 6: Martingales & Fair Game Interpretation →](../chapters/ch06_martingales_fair_games.md)
- **Next**: [Part B (Exercises 6.22–6.43) →](ch06_solutions_b.md#exercise-6.22)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
