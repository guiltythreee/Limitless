// Stochastic Processes curriculum module. Kept in its own file so it merges cleanly with other curriculum work;
// curriculum.mjs spreads it into QUANT_CURRICULUM. Every number below was checked by computation.
export const QUANT_CURRICULUM_STOCHASTIC_PROCESSES = {
  "stochastic-processes": {
    title: "Stochastic Processes: a complete course",
    level: "Needs probability (expectation, conditional probability, the normal distribution) and Calculus Lesson 7 (series)",
    hours: "About 52 hours over 6 weeks (6 lessons, a project and a checkpoint)",
    intro: "A stochastic process is a quantity that changes randomly over time: a trader's capital, the market's volatility regime, the number of orders that have arrived, a stock price. This course builds the five models that carry most of quantitative finance. The random walk is the basic building block, the Markov chain adds a memory of the present state, the martingale describes a fair game, the Poisson process models arrivals and Brownian motion is the continuous limit of the walk. The last lesson asks when a series can be modelled at all, which is the question of stationarity. Work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Compute the distribution, maximum and return probabilities of a random walk, and solve gambler's ruin.",
      "Build a Markov chain, find its n-step probabilities and stationary distribution, and solve absorbing-chain problems.",
      "Recognise martingales and use optional stopping to find hitting probabilities and expected waiting times.",
      "Model arrivals with a Poisson process, including superposition, thinning and compound totals.",
      "Use Brownian motion, its scaling, the reflection principle and geometric Brownian motion for diffusion problems.",
      "Test a series for stationarity, estimate an AR(1) model and read its autocorrelation and half-life."
    ],
    lessons: [
      {
        title: "Lesson 1. Random walks and gambler's ruin",
        time: "7 hours",
        teach: [
          "A random walk adds up independent steps. Let X₁, X₂, ... each be +1 with probability p and −1 with probability q = 1 − p, and let Sₙ = X₁ + ... + Xₙ. The mean is n(p − q) and the variance is 4npq, which is n when the walk is fair (p = ½). The spread therefore grows like √n, not like n: after 100 fair steps the standard deviation is 10, so ending 20 or more away from the start is a two-standard-deviation event. The exact probability that S₁₀₀ ≥ 20 is 0.0284 (at least 60 of the 100 steps are up).",
          "Exact counting beats formulas for small walks. A fair walk is at zero after 2n steps with probability C(2n, n)/4ⁿ, which is 0.2461 for n = 5 and 0.1762 for n = 10. The reflection principle gives the distribution of the maximum: every path that reaches level m and ends below it can be reflected to a path that ends above it, so P(max over the first n steps ≥ m) = P(Sₙ ≥ m) + P(Sₙ > m). For n = 10 and m = 4 this is 0.1719 + 0.0547 = 0.2266, which a brute-force count of all 1,024 paths confirms.",
          "Gambler's ruin asks what happens when the walk is stopped at 0 or at a target N. Start with k and play until you reach either end. In a fair game the probability of reaching N is k/N and the expected number of steps is k(N − k). With k = 3 and N = 10 that is 0.3 and 21 steps. In a game with a winning probability p ≠ ½, write r = q/p. The probability of reaching N is (1 − rᵏ)/(1 − rᴺ), and the expected duration is k/(q − p) − (N/(q − p))·(1 − rᵏ)/(1 − rᴺ). With p = 0.6, k = 5 and N = 10, r = 2/3, the probability is 0.8836 and the duration 19.18.",
          "These are the arithmetic of trading survival. A trader with capital k who stops at a target N or at zero faces exactly this problem, and the answer depends on the edge: with no edge, the chance of reaching a target ten times the start is only one in ten, however long you play, and a small positive edge per bet changes the odds a great deal. A fair one-dimensional walk returns to its start with probability 1 but takes an infinite expected time to do it, so waiting for a return is not a plan."
        ],
        worked: [
          { q: "A fair walk takes 100 steps. What is the standard deviation of S₁₀₀, and what is the probability that S₁₀₀ ≥ 20?", a: "The variance is 100, so the standard deviation is 10. S₁₀₀ ≥ 20 needs at least 60 up-steps. The exact probability is 0.0284. A normal approximation with a continuity correction (z = 19/10 = 1.9) gives 0.0287." },
          { q: "A fair game: you start with 3 units and stop at 0 or 10. Find the probability of reaching 10 and the expected number of steps.", a: "P = k/N = 3/10 = 0.3. The expected duration is k(N − k) = 3 × 7 = 21." }
        ],
        exercises: [
          { q: "What is the probability that a fair walk is back at 0 after 10 steps, and after 20 steps?", a: "C(10, 5)/2¹⁰ = 252/1024 = 0.2461 after 10 steps, and C(20, 10)/2²⁰ = 0.1762 after 20." },
          { q: "What is the probability that the maximum of a fair 10-step walk reaches at least 4?", a: "P(S₁₀ ≥ 4) = 0.1719 and P(S₁₀ > 4) = 0.0547, so the answer is 0.2266." },
          { q: "p = 0.6, start 5, target 10 (ruin at 0). Find the probability of reaching 10 and the expected duration.", a: "r = 2/3. P = (1 − r⁵)/(1 − r¹⁰) = 0.8836. Duration = 5/(−0.2) − (10/(−0.2)) × 0.8836 = −25 + 44.18 = 19.18." },
          { q: "For p = 0.6 and 50 steps, find the mean and the variance of S₅₀.", a: "Mean = 50 × 0.2 = 10. Variance = 4 × 50 × 0.6 × 0.4 = 48." },
          { q: "A trader starts with 20 units, plays fair ±1 bets, and stops at 0 or 100. What is the probability of reaching 100, and how many bets does it take on average?", a: "P = 20/100 = 0.2. The expected number of bets is 20 × 80 = 1,600." },
          { q: "A fair game starts at 5 with the target 10. Why does the ruin probability equal the success probability, and what is the expected duration?", a: "By symmetry both ends are the same distance away, so each has probability 5/10 = 0.5. The expected duration is 5 × 5 = 25." }
        ]
      },
      {
        title: "Lesson 2. Markov chains",
        time: "7 hours",
        teach: [
          "A Markov chain is a process whose next state depends only on the present state, not on how it got there. List the states and write the one-step probabilities in a matrix P, where Pᵢⱼ is the probability of moving from i to j; each row sums to 1. The n-step probabilities are the entries of Pⁿ. A market that is either calm or volatile can be modelled with P = [[0.9, 0.1], [0.3, 0.7]]: a calm day is followed by a calm day with probability 0.9, and a volatile day by a calm day with probability 0.3.",
          "Taking powers of P shows where the chain goes. Starting calm, the distribution after two days is (0.84, 0.16), because P² = [[0.84, 0.16], [0.48, 0.52]]. After ten days it is (0.7515, 0.2485) and after fifty it is (0.75, 0.25) to many digits. The long-run distribution π is the one that does not change when you take another step: π = πP together with Σπᵢ = 1. Here π = (0.75, 0.25), which you can check: 0.75 × 0.9 + 0.25 × 0.3 = 0.75. The chain spends three-quarters of its days calm. The time in a state before leaving it is geometric, with mean 1/(1 − Pᵢᵢ), which is 10 days for calm and 3.33 days for volatile.",
          "Convergence to π needs two properties. The chain must be irreducible (every state can be reached from every other) and aperiodic (it does not cycle with a fixed period). The chain [[0, 1], [1, 0]] has the stationary distribution (0.5, 0.5) but never converges, because it alternates between the two states. For a finite-state chain, irreducibility gives a unique stationary distribution and aperiodicity ensures convergence to it from every starting state; the long-run fraction of time in state i equals πᵢ; a simulation of one million days of the regime chain gives 0.7501 for calm.",
          "Absorbing chains have states that, once entered, are never left. A simplified credit model with states A, B and Default has P = [[0.90, 0.08, 0.02], [0.10, 0.80, 0.10], [0, 0, 1]]. Take the part Q for the non-absorbing states. The matrix N = (I − Q)⁻¹ gives the expected number of periods spent in each state before absorption, and its row sums are the expected time to default: 23.33 years from A and 16.67 from B. The probability of default within 5 years from A is the (A, Default) entry of P⁵, which is 0.1422, and within 10 years 0.3103."
        ],
        worked: [
          { q: "For the calm/volatile chain, find the stationary distribution, and the state distribution two days after a calm day.", a: "Solve π = πP: 0.1π_calm = 0.3π_vol, so π_calm = 3π_vol, and with the sum equal to 1, π = (0.75, 0.25). After two days from calm the row of P² is (0.84, 0.16)." },
          { q: "In the A/B/Default chain, find the expected time to default from A.", a: "Q = [[0.9, 0.08], [0.1, 0.8]]. I − Q = [[0.1, −0.08], [−0.1, 0.2]] and N = (I − Q)⁻¹ = [[16.67, 6.67], [8.33, 8.33]]. The first row sums to 23.33 periods." }
        ],
        exercises: [
          { q: "How long does a volatile spell last on average, and a calm spell?", a: "1/(1 − 0.7) = 3.33 days and 1/(1 − 0.9) = 10 days." },
          { q: "Starting from a volatile day, what is the probability of a calm day two days later?", a: "It is the (volatile, calm) entry of P², which is 0.48 (0.3 × 0.9 + 0.7 × 0.3 = 0.27 + 0.21)." },
          { q: "Verify that (0.75, 0.25) satisfies πP = π.", a: "0.75 × 0.9 + 0.25 × 0.3 = 0.675 + 0.075 = 0.75, and 0.75 × 0.1 + 0.25 × 0.7 = 0.075 + 0.175 = 0.25." },
          { q: "What is the stationary distribution of [[0, 1], [1, 0]], and does the chain converge to it from state 1?", a: "It is (0.5, 0.5). The chain does not converge: it alternates between the two states forever, so it has period 2." },
          { q: "In the credit chain, what is the probability that an A-rated name defaults within 5 years, and within 10?", a: "0.1422 within 5 years (the Default column of the first row of P⁵) and 0.3103 within 10." },
          { q: "Why does the expected stay in a state with self-loop probability p equal 1/(1 − p)?", a: "The stay lasts k steps with probability pᵏ⁻¹(1 − p), a geometric distribution, whose mean is 1/(1 − p)." }
        ]
      },
      {
        title: "Lesson 3. Martingales and stopping times",
        time: "7 hours",
        teach: [
          "A martingale is an integrable process adapted to the information available over time whose next conditional expectation equals its current value: given everything known up to time n, E[Mₙ₊₁ | information through n] = Mₙ. It formalises a fair game with no predictable gain. A fair walk Sₙ is a martingale. So is Sₙ² − n, because E[(S + X)² − (n + 1)] = S² + 2S·E[X] + 1 − n − 1 = S² − n. For a biased walk with r = q/p, the process rˢⁿ is a martingale, because E[r^X] = p·r + q/r = q + p = 1. Martingales are the language of fair prices: an asset price discounted at the risk-free rate is a martingale in the risk-neutral world.",
          "A stopping time is a rule for stopping that uses only the information available so far, such as 'stop when the walk first hits 10'. Looking ahead, such as 'stop at the highest point of the next 50 steps', is not allowed. The optional stopping theorem says that for a martingale M and a well-behaved stopping time τ, E[M_τ] = E[M₀]: you cannot beat a fair game by choosing when to stop. 'Well-behaved' means, for example, that τ is bounded, or that the stopped process stays bounded.",
          "This theorem solves gambler's ruin without any recursion. For the fair walk starting at k and stopped at 0 or N, E[S_τ] = k means N·P(reach N) = k, so P = k/N. Using Sₙ² − n gives E[S_τ²] − E[τ] = k², so N²(k/N) − E[τ] = k², hence E[τ] = k(N − k). For the biased walk, r^k = P·r^N + (1 − P), so P = (1 − r^k)/(1 − r^N). The answers match those in Lesson 1, found in two lines each.",
          "A different use is waiting times for coin patterns. For a fair coin the expected number of tosses until the pattern HH first appears is 6, until HT it is 4, until HHH it is 14, until HTH 10 and until HHT 8. The rule is to add 2ᵏ for each k for which the first k letters of the pattern equal its last k letters (including k equal to the whole pattern): HH gives 2² + 2¹ = 6, HT gives 2² = 4, HTH gives 2³ + 2¹ = 10. The proof uses a casino in which a new gambler arrives before each toss and bets everything on the pattern's next letter at fair odds; the total capital held at the stopping time equals the number of gamblers who have paid in, which equals τ."
        ],
        worked: [
          { q: "Use the martingale Sₙ² − n to find the expected duration of a fair game started at 3 and stopped at 0 or 10.", a: "Optional stopping gives E[S_τ²] − E[τ] = 3². S_τ is 10 with probability 0.3 and 0 otherwise, so E[S_τ²] = 100 × 0.3 = 30. E[τ] = 30 − 9 = 21 = k(N − k)." },
          { q: "Show that the expected waiting time for HH is 6 with the casino argument.", a: "A gambler who enters before toss τ − 1 has bet 1 on H and won, then bet 2 on H and won, so holds 4. The gambler who enters before toss τ has won one bet, holding 2. All earlier gamblers lost. The total capital is 4 + 2 = 6, and it equals the number of gamblers who paid in, τ. So E[τ] = 6." }
        ],
        exercises: [
          { q: "Find the expected waiting times for HHH, HTH and HHT.", a: "HHH: 2³ + 2² + 2¹ = 14. HTH: 2³ + 2¹ = 10 (the first and last letter match, the first two and last two do not). HHT: no proper overlap, so 2³ = 8." },
          { q: "Show that Sₙ² − n is a martingale for the fair walk.", a: "E[(Sₙ + X)² − (n + 1) | past] = Sₙ² + 2Sₙ·E[X] + E[X²] − n − 1 = Sₙ² + 0 + 1 − n − 1 = Sₙ² − n." },
          { q: "For a walk with P(up) = 0.6, show that (2/3)^(Sₙ) is a martingale.", a: "E[r^X] with r = q/p = 2/3 is 0.6 × (2/3) + 0.4 × (3/2) = 0.4 + 0.6 = 1, so the expected next value equals the current value." },
          { q: "A fair game starts at 10 and stops at 0 or 20. Find the probability of reaching 20 and the expected duration.", a: "P = 10/20 = 0.5. The expected duration is 10 × 10 = 100." },
          { q: "A doubling strategy bets 1, then 2, 4, ... until the first win, in a fair game. Allowing at most 10 bets, find the expected profit and say why unlimited doubling seems to contradict optional stopping.", a: "With 10 bets, the stakes are 1, 2, ..., 512 and the total loss after all ten is 1,023. The strategy wins 1 with probability 1 − 1/1,024 and loses 1,023 with probability 1/1,024: the expected profit is 1,023/1,024 − 1,023/1,024 = 0. With unlimited bets the capital needed is unbounded, so the stopped process is not bounded and optional stopping does not apply." },
          { q: "Is |Sₙ| a martingale for the fair walk?", a: "No. At Sₙ = 0 the next value of |S| is 1 with certainty, so E[|Sₙ₊₁| | Sₙ = 0] = 1 > 0. It is a submartingale: its expected next value is at least its current value." }
        ]
      },
      {
        title: "Lesson 4. Poisson processes and arrivals",
        time: "7 hours",
        teach: [
          "A Poisson process counts events, such as orders arriving at an exchange, that occur at random times at a constant average rate λ. Its defining properties are that the counts in disjoint time intervals are independent and that the number of events in an interval of length t has a Poisson distribution with mean λt: P(N(t) = k) = e^(−λt)(λt)ᵏ/k!. With λ = 3 orders a minute, the chance of none in a minute is e⁻³ = 0.0498, of exactly three is 0.2240, and of five or more 0.1847. In a Poisson count the variance equals the mean.",
          "Equivalently, the gaps between events are independent exponential variables with mean 1/λ, and the exponential distribution has no memory: however long you have already waited, the remaining wait has the same distribution. With λ = 3 a minute, the chance that nothing arrives in 30 seconds is e^(−1.5) = 0.2231. The time of the tenth arrival is the sum of ten gaps, with mean 10/3 = 3.33 minutes and standard deviation √10/3 = 1.054 minutes.",
          "Poisson processes combine well. Two independent streams at rates 3 and 2 a minute merge into a Poisson process at rate 5 (superposition), and each arrival in the merged stream comes from the first stream with probability 3/5. If each arrival is kept independently with probability 0.4 (thinning), the kept events form a Poisson process at rate 1.2. A market maker's fills are a thinned stream of the orders that reach the book. Given that N(t) = n events occurred in [0, t], their times are independent and uniform on [0, t], so with four arrivals in ten minutes the chance that none came in the first five is (½)⁴ = 0.0625.",
          "A compound Poisson process attaches a random size J to each event and adds them up. The total over time t has mean λt·E[J] and variance λt·E[J²], with the second moment, not the variance, of J. If order sizes are 100 with probability 0.7 and 500 with probability 0.3, then E[J] = 220 and E[J²] = 82,000. At 3 orders a minute the volume per minute has mean 660 and variance 3 × 82,000 = 246,000, a standard deviation of 496. A simulation of 100,000 minutes gives 661.6 and 497.6. Real order flow clusters more than a Poisson process allows, so the counts have variance larger than the mean, a sign that a self-exciting (Hawkes) model fits better."
        ],
        worked: [
          { q: "Orders arrive at 3 a minute. Find the probability of no orders in one minute and the probability of at least five.", a: "P(0) = e⁻³ = 0.0498. P(N ≥ 5) = 1 − P(N ≤ 4) = 1 − 0.8153 = 0.1847." },
          { q: "Order sizes are 100 (probability 0.7) or 500 (probability 0.3), arriving at 3 a minute. Find the mean and standard deviation of volume per minute.", a: "E[J] = 70 + 150 = 220 and E[J²] = 0.7 × 10,000 + 0.3 × 250,000 = 82,000. Mean volume = 3 × 220 = 660. Variance = 3 × 82,000 = 246,000, so the standard deviation is 496." }
        ],
        exercises: [
          { q: "At λ = 3 a minute, what is the probability of exactly three arrivals in a minute?", a: "e⁻³ × 3³/3! = 0.0498 × 4.5 = 0.2240." },
          { q: "Find the mean and standard deviation of the time of the tenth arrival.", a: "Mean 10/3 = 3.33 minutes, standard deviation √10/3 = 1.054 minutes." },
          { q: "Two independent streams arrive at 3 and 2 a minute. What is the merged rate, and the probability that the next arrival is from the first stream?", a: "The merged rate is 5 a minute. The probability is 3/5 = 0.6." },
          { q: "Of the 3 orders a minute, 40% are marketable. What is the probability of no marketable order in five minutes?", a: "The thinned rate is 1.2 a minute, so the five-minute mean is 6 and P(0) = e⁻⁶ = 0.0025." },
          { q: "Four arrivals occurred in ten minutes. What is the probability that none came in the first five minutes?", a: "Given the count, each arrival is uniform on [0, 10], so each is in the second half with probability ½. The probability for all four is (½)⁴ = 0.0625." },
          { q: "Counts of orders per minute have a variance far larger than their mean. What does this say about a Poisson model?", a: "A Poisson count has variance equal to its mean. A much larger variance (overdispersion) means arrivals come in clusters, so the Poisson model underestimates the chance of bursts and quiet spells." }
        ]
      },
      {
        title: "Lesson 5. Brownian motion and diffusion",
        time: "8 hours",
        teach: [
          "Brownian motion is what a random walk becomes when the steps become tiny and frequent: take steps of size ±√Δt every Δt, and let Δt shrink. The limit W has W₀ = 0, independent increments, Wₜ − Wₛ ~ N(0, t − s) and continuous paths. Its covariance is Cov(Wₛ, Wₜ) = min(s, t). Paths are continuous but nowhere smooth: the sum of squared increments over a fine partition of [0, t] tends to t, called the quadratic variation. In a simulation of 20,000 paths with 1,000 steps the sum of squared increments over [0, 1] has mean 0.9995 and standard deviation 0.0447, matching √(2/1,000).",
          "Uncertainty grows with the square root of time. A stock with 20% annual volatility has a daily standard deviation of 20%/√252 = 1.26%, a 10-day standard deviation of 20% × √(10/252) = 3.98% and a 21-day standard deviation of 5.77%. The density of Wₜ is the normal N(0, t), and it spreads according to the heat equation, ∂p/∂t = ½ ∂²p/∂x², which is why Brownian motion is called a diffusion.",
          "The reflection principle gives the maximum: P(max over [0, T] of W ≥ m) = 2·P(W_T ≥ m) = 2(1 − N(m/√T)). For T = 1 and m = 1 this is 0.3173, and for m = 2 it is 0.0455. A simulation that checks the level only at 1,000 equally spaced times finds 0.3084, slightly lower, because a path can cross the level and come back between the checks. For a Brownian motion started at 0 and stopped when it leaves (−a, b), the probability of exiting at b is a/(a + b) and the expected time is a·b; for (−2, 3) these are 0.4 and 6.",
          "A stock price is modelled as geometric Brownian motion: Sₜ = S₀·exp((μ − σ²/2)t + σWₜ). With μ = 10% and σ = 20% the mean of S₁/S₀ is e^0.10 = 1.1052, but the median is e^(0.10 − 0.02) = 1.0833, and the probability that the stock is higher after a year is N((μ − σ²/2)/σ) = N(0.4) = 0.6554. The −σ²/2 term is a convexity effect (Jensen's inequality): the typical path grows more slowly than the mean. Under the risk-neutral measure of Options Lesson 4, μ is replaced by r."
        ],
        worked: [
          { q: "A stock has 20% annual volatility. Find the standard deviation of its return over one day and over 10 days (252 trading days a year).", a: "Daily: 0.20/√252 = 0.0126, or 1.26%. Over 10 days: 0.20 × √(10/252) = 0.0398, or 3.98%." },
          { q: "What is the probability that a standard Brownian motion reaches 1 at some time in [0, 1]?", a: "2 × P(W₁ ≥ 1) = 2 × (1 − 0.8413) = 0.3173." }
        ],
        exercises: [
          { q: "Find the 21-day standard deviation for 20% annual volatility.", a: "0.20 × √(21/252) = 0.20 × 0.2887 = 5.77%." },
          { q: "Find Cov(W₂, W₅), Var(W₅ − W₂) and Corr(W₂, W₅).", a: "Cov = min(2, 5) = 2. Var(W₅ − W₂) = 3. Corr = 2/√(2 × 5) = 2/√10 = 0.6325." },
          { q: "What is the probability that Brownian motion reaches 2 at some time in [0, 1]?", a: "2(1 − N(2)) = 2 × 0.02275 = 0.0455." },
          { q: "A Brownian motion starts at 0 and stops on leaving (−2, 3). Find the probability of exiting at 3 and the expected exit time.", a: "P = a/(a + b) = 2/5 = 0.4. E[time] = a·b = 6." },
          { q: "GBM has μ = 10% and σ = 20%. Find the mean and the median of S₁/S₀, and the probability that the stock rises over the year.", a: "Mean e^0.1 = 1.1052. Median e^0.08 = 1.0833. P(rise) = N(0.08/0.2) = N(0.4) = 0.6554." },
          { q: "A discrete check of the maximum with 1,000 steps gives 0.308 where the formula gives 0.317. Why is the discrete value lower?", a: "Between two checks the path can cross the level and return. The discrete maximum misses these crossings, so it is smaller than the continuous maximum." }
        ]
      },
      {
        title: "Lesson 6. Stationarity, autocorrelation and ergodicity",
        time: "8 hours",
        teach: [
          "A series is weakly stationary if its mean and variance are constant and the covariance between Xₜ and Xₜ₊ₖ depends only on the lag k. The autocorrelation at lag k, ρₖ, is that covariance divided by the variance. A random walk is not stationary: its variance grows with time. In a simulation, the variance of a unit-step walk is 99 at n = 100 and 412 at n = 400 (theory: 100 and 400). Price levels behave like random walks, which is why statistical models are fitted to returns, or to spreads that are believed to be stationary.",
          "The simplest stationary model with memory is the AR(1): Xₜ = φ·Xₜ₋₁ + εₜ, with noise variance σ² and |φ| < 1. Its variance is σ²/(1 − φ²) and its autocorrelation decays geometrically, ρₖ = φᵏ. With φ = 0.8 and σ = 1, the variance is 1/(1 − 0.64) = 2.778 (standard deviation 1.667), ρ₁ = 0.8 and ρ₅ = 0.328. At φ = 1 the model becomes a random walk and stationarity is lost, which is a unit root; a Dickey–Fuller test asks whether φ = 1 can be rejected.",
          "The strength of mean reversion is summarised by the half-life, the time for a deviation to halve in expectation: ln(½)/ln(φ). It is 3.11 steps for φ = 0.8, 6.58 for φ = 0.9 and 13.51 for φ = 0.95. The continuous-time version is the Ornstein–Uhlenbeck process, dX = θ(μ − X)dt + σdW, where φ = e^(−θΔt); for φ = 0.8 and Δt = 1, θ = −ln 0.8 = 0.2231, and the half-life ln 2/θ is again 3.11. A pairs trader looks for spreads with a short half-life relative to the holding period, since a spread with a half-life of two months is of little use to someone who closes positions within days.",
          "To estimate φ by least squares, regress Xₜ on Xₜ₋₁: φ̂ = Σ Xₜ·Xₜ₋₁ / Σ Xₜ₋₁². For the seven numbers 1.0, 0.8, 0.5, 0.6, 0.3, 0.2, 0.4 the numerator is 1.82 and the denominator 2.38, so φ̂ = 0.7647. Ergodicity is the property that an average over a long time on a single path matches the average across many paths, and it is what lets a single history stand in for the distribution. For the AR(1) with φ = 0.8 the average of Xₜ² over one path of 10,000 steps is 2.75, close to the theoretical 2.778. A series that is not ergodic, for example one whose regime never changes, cannot be learned from its own past."
        ],
        worked: [
          { q: "An AR(1) has φ = 0.8 and σ = 1. Find the variance, the autocorrelations at lags 1 and 5, and the half-life.", a: "Variance = 1/(1 − 0.64) = 2.778. ρ₁ = 0.8 and ρ₅ = 0.8⁵ = 0.328. Half-life = ln 0.5/ln 0.8 = 3.11 steps." },
          { q: "Estimate φ from the series 1.0, 0.8, 0.5, 0.6, 0.3, 0.2, 0.4.", a: "Numerator: 0.8 × 1.0 + 0.5 × 0.8 + 0.6 × 0.5 + 0.3 × 0.6 + 0.2 × 0.3 + 0.4 × 0.2 = 1.82. Denominator: 1.0² + 0.8² + 0.5² + 0.6² + 0.3² + 0.2² = 2.38. φ̂ = 0.7647." }
        ],
        exercises: [
          { q: "For φ = 0.9, find the half-life and the autocorrelation at lag 10.", a: "Half-life ln 0.5/ln 0.9 = 6.58 steps. ρ₁₀ = 0.9¹⁰ = 0.3487." },
          { q: "An AR(1) has φ = 0.5 and noise standard deviation 2. Find its variance.", a: "σ²/(1 − φ²) = 4/0.75 = 5.333." },
          { q: "A spread has φ = 0.95 per day. What is its half-life, and what does that suggest for a trader who holds positions for about a week?", a: "ln 0.5/ln 0.95 = 13.5 days. A week is only about half of one half-life, so most of the mean reversion would not yet have happened." },
          { q: "Why is a random walk not stationary, and what is the variance of a unit-step walk after 100 steps?", a: "Its variance grows with time: Var(Sₙ) = n, so 100 after 100 steps. A stationary series has a constant variance." },
          { q: "Convert φ = 0.8 per step into the Ornstein–Uhlenbeck speed θ and check the half-life.", a: "θ = −ln 0.8 = 0.2231 per step. Half-life = ln 2/θ = 3.11, the same as ln 0.5/ln 0.8." },
          { q: "A series has lag-1 autocorrelation of 0.95 and decays slowly. Must it be non-stationary?", a: "No. An AR(1) with φ = 0.95 is stationary. Near-unit-root series are hard to tell from random walks in finite samples, so a unit-root test is needed and its result should be read with care." }
        ]
      }
    ],
    project: {
      title: "Project: simulate the main stochastic processes in Python",
      time: "8 hours",
      goal: "Simulate each process in the course and check the result against the exact value derived by hand.",
      tasks: [
        "Simulate 100,000 fair walks of 100 steps and report the variance of S₁₀₀, the probability of being at zero after 10 steps and the probability that the maximum of the first 10 steps reaches 4. Then simulate gambler's ruin for (p = 0.5, k = 3, N = 10) and (p = 0.6, k = 5, N = 10) with 200,000 games each and compare the win probability and mean duration with Lesson 1.",
        "Find the stationary distribution of the calm/volatile chain by eigenvector, by power iteration and by simulating one million steps. For the A/B/Default chain compute N = (I − Q)⁻¹ and compare its row sums with the simulated mean time to default.",
        "Simulate waiting times for the patterns HH, HT and HHH with 30,000 trials each and compare with 6, 4 and 14.",
        "Simulate a Poisson stream at 3 a minute for 100,000 minutes using exponential gaps. Report the share of empty minutes, the share with five or more events and the mean and variance of the counts. Add compound sizes (100 with probability 0.7, 500 otherwise) and report the mean and standard deviation of volume per minute.",
        "Simulate Brownian motion with 1,000 steps. Report the sample variance of W₁, the mean and standard deviation of the sum of squared increments, and the share of paths whose maximum reaches 1. Repeat with 100 and 10,000 steps and describe how the discretisation bias changes.",
        "Simulate an AR(1) with φ = 0.8 and unit noise for 10,000 steps. Estimate φ by least squares, the variance, and the autocorrelations at lags 1 and 5, and compare the time average of X² with the theoretical variance."
      ],
      check: "The variance of S₁₀₀ is about 100 (99.6 in one run), the probability of zero after 10 steps is about 0.245 and the maximum reaches 4 with probability about 0.226. Gambler's ruin gives win probability about 0.300 with mean duration about 21.0 for the fair game, and about 0.884 with duration about 19.2 for p = 0.6. The regime chain spends about 75.0% of the time calm by all three methods, and the mean time to default from A is about 23.3 (exact 23.33). The waiting times are about 6.05, 4.00 and 13.95. The Poisson stream gives P(0) of about 0.050, P(five or more) about 0.184, mean count 3.00 and variance about 3.00, and volume per minute with mean about 661 and standard deviation about 497. In the Brownian simulation the variance of W₁ is about 1.000, the sum of squared increments has mean about 0.9995 and standard deviation about 0.0447, and the maximum reaches 1 in about 0.308 of paths at 1,000 steps, rising towards 0.317 as the step count grows. The AR(1) estimate of φ is about 0.796, the variance about 2.75, the autocorrelations about 0.796 and 0.315, and the time average of X² about 2.75."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "A fair game starts at 4 and stops at 0 or 12. Find the probability of reaching 12 and the expected duration.", a: "P = 4/12 = 1/3. The expected duration is 4 × 8 = 32." },
        { q: "A game has P(win) = 0.55 per bet, starts at 5 and stops at 0 or 10. What is the probability of reaching 10, and what is the expected duration?", a: "r = 0.45/0.55 = 0.8182. P = (1 − r⁵)/(1 − r¹⁰) = 0.7317, so ruin has probability 0.2683. The expected duration is 23.17." },
        { q: "A fair walk has 10 steps. What is the probability that its maximum reaches at least 4?", a: "0.2266, from P(S₁₀ ≥ 4) + P(S₁₀ > 4) = 0.1719 + 0.0547." },
        { q: "Find the stationary distribution of P = [[0.8, 0.2], [0.4, 0.6]] and the mean time spent in state 1 per visit.", a: "π = (2/3, 1/3). The mean stay in state 1 is 1/(1 − 0.8) = 5 steps." },
        { q: "What is the expected number of tosses of a fair coin until HTH first appears?", a: "10 (2³ + 2¹, from the overlaps of length 3 and 1)." },
        { q: "Orders arrive at 2 a minute. What is the probability of no order in 90 seconds, and the expected time of the sixth order?", a: "The mean in 1.5 minutes is 3, so P(0) = e⁻³ = 0.0498. The sixth order arrives at 6/2 = 3 minutes on average." },
        { q: "Orders arrive at 2 a minute with sizes 200 or 400 with equal probability. Find the mean and standard deviation of total size over five minutes.", a: "E[J] = 300 and E[J²] = 100,000. Mean = 10 × 300 = 3,000. Variance = 10 × 100,000 = 1,000,000, so the standard deviation is 1,000." },
        { q: "What is the probability that Brownian motion reaches 2 at some time in [0, 4]?", a: "2(1 − N(2/√4)) = 2(1 − N(1)) = 0.3173." },
        { q: "An AR(1) has φ = 0.6 and unit noise variance. Find its variance and the lag-2 autocorrelation.", a: "Variance 1/(1 − 0.36) = 1.5625. ρ₂ = 0.6² = 0.36." },
        { q: "A spread has φ = 0.9 per day. What is its half-life, and what does the optional stopping theorem say about a strategy that stops a fair game when ahead?", a: "The half-life is 6.58 days. For a fair game with a well-behaved stopping time the expected final wealth equals the starting wealth, so no stopping rule creates an edge." }
      ]
    }
  }
};
