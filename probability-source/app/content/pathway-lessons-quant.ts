import type { Lesson } from "./types";

/**
 * Quant-focused extension lessons: Gaussian vectors, dependence beyond correlation, heavy tails,
 * Brownian motion, change of measure and measure-theoretic foundations.
 * Every number in the examples and questions was checked by computation.
 */
export const quantExtensionLessons: Lesson[] = [
  {
    id: "multivariate-normal", rank: 3, title: "The Multivariate Normal & Gaussian Vectors", minutes: 28,
    description: "Describe jointly normal variables through a mean vector and covariance matrix, and use them for portfolios and conditioning.",
    objective: "Transform Gaussian vectors, compute portfolio variance, condition one normal variable on another and simulate correlated normals with a Cholesky factor.",
    body: [
      "Start from independent standard normals Z=(Z₁,…,Zₙ) and build X=μ+AZ for a fixed vector μ and matrix A. Then X has mean μ and covariance matrix Σ=AAᵀ, and we write X~N(μ,Σ). An equivalent definition is that every linear combination aᵀX is a one-dimensional normal. When Σ is invertible, X has the density (2π)^(−n/2)·det(Σ)^(−1/2)·exp(−½(x−μ)ᵀΣ⁻¹(x−μ)). The whole distribution is therefore fixed by the means, variances and pairwise covariances, which is why correlation is the natural summary for normal models.",
      "Two warnings keep the definition honest. First, for jointly normal variables, zero correlation does imply independence, but this is false for general variables: if X is standard normal and Y=X², then Cov(X,Y)=E[X³]=0 yet Y is a function of X. Second, each coordinate being normal does not make the vector multivariate normal. Let X be standard normal and S an independent fair sign; then Y=SX is also standard normal, X and Y are uncorrelated, but they are not independent (|Y|=|X|), so (X,Y) is not jointly normal. Always check that the pair, not only the margins, is Gaussian.",
      "Linear maps keep the family closed: if X~N(μ,Σ), then AX+b~N(Aμ+b, AΣAᵀ). For a portfolio with weights w, the return wᵀX is normal with mean wᵀμ and variance wᵀΣw. Take two assets with volatilities 20% and 30%, correlation 0.5 and equal weights. The variance is 0.25(0.04)+0.25(0.09)+2(0.25)(0.5)(0.2)(0.3)=0.01+0.0225+0.015=0.0475, so the volatility is 21.79%. If the correlation were −0.5 the cross term would be −0.015, giving 0.0175 and a volatility of 13.2%. Diversification is the effect of the covariance term.",
      "Conditioning is also explicit. For a bivariate normal with means μₓ,μ_y, standard deviations σₓ,σ_y and correlation ρ, the conditional law is Y | X=x ~ N(μ_y+ρ(σ_y/σₓ)(x−μₓ), σ_y²(1−ρ²)). The conditional mean is linear in x, so regression is exactly the conditional expectation here, and the conditional variance does not depend on x. With μ=0, σₓ=σ_y=1, ρ=0.6 and x=2, we get Y|X=2 ~ N(1.2, 0.64), a standard deviation of 0.8. Knowing X cuts the variance from 1 to 1−ρ²=0.64.",
      "Two practical tools finish the picture. To simulate X~N(μ,Σ), factor Σ=LLᵀ with a lower-triangular Cholesky factor L and set X=μ+LZ. For Σ=[[4,2],[2,3]] the factor is L=[[2,0],[1,√2]], so X₁=2Z₁ and X₂=Z₁+√2·Z₂. And the quadratic form (X−μ)ᵀΣ⁻¹(X−μ) follows a chi-square law with n degrees of freedom, because it equals ‖Z‖². In two dimensions, the 95% ellipse therefore uses the cutoff 5.991. Finally, note that the normal has no tail dependence: even with high correlation, extreme moves in two coordinates become asymptotically independent. The next lessons show why that matters for risk."
    ],
    formulas: [
      { label: "Construction", text: "X=μ+AZ ⇒ X~N(μ, AAᵀ)" },
      { label: "Linear maps", text: "AX+b ~ N(Aμ+b, AΣAᵀ)" },
      { label: "Portfolio", text: "wᵀX ~ N(wᵀμ, wᵀΣw)" },
      { label: "Bivariate conditioning", text: "Y|X=x ~ N(μ_y+ρ(σ_y/σₓ)(x−μₓ), σ_y²(1−ρ²))" }
    ],
    examples: [
      { title: "Two-asset portfolio volatility", problem: "Asset volatilities are 20% and 30%, correlation 0.5, and weights are 50/50. Find the portfolio volatility, then repeat with correlation −0.5.", steps: [
        "Variance = w₁²σ₁²+w₂²σ₂²+2w₁w₂ρσ₁σ₂ = 0.25(0.04)+0.25(0.09)+2(0.25)(0.5)(0.06)=0.01+0.0225+0.015=0.0475.",
        "Volatility = √0.0475 = 21.79%.",
        "With ρ=−0.5 the cross term is −0.015, so the variance is 0.0175 and the volatility is 13.23%. Lower correlation means more diversification."
      ] },
      { title: "Conditioning a bivariate normal", problem: "X and Y are standard normals with correlation 0.6. Find the law of Y given X=2 and P(Y>2 | X=2).", steps: [
        "Mean = ρx = 0.6×2 = 1.2 and variance = 1−ρ² = 0.64, so the standard deviation is 0.8.",
        "P(Y>2 | X=2) = P(Z>(2−1.2)/0.8) = P(Z>1) = 0.1587.",
        "The conditional variance of 0.64 is smaller than the unconditional 1, because observing X carries information about Y."
      ] },
      { title: "Simulating correlated normals", problem: "Give a way to simulate X~N(0,Σ) with Σ=[[4,2],[2,3]].", steps: [
        "Compute the Cholesky factor: L₁₁=2, L₂₁=2/2=1, L₂₂=√(3−1)=√2, so L=[[2,0],[1,√2]].",
        "Check LLᵀ=[[4,2],[2,1+2]]=[[4,2],[2,3]].",
        "Draw independent standard normals Z₁,Z₂ and set X₁=2Z₁ and X₂=Z₁+√2·Z₂."
      ] }
    ],
    quiz: [
      { question: "X is multivariate normal and a is a fixed vector. What is the distribution of aᵀX?", options: ["A one-dimensional normal", "A chi-square", "A uniform", "It depends on the correlations only"], answer: 0, difficulty: "easy", explanation: "Linear combinations of a Gaussian vector are normal, with mean aᵀμ and variance aᵀΣa." },
      { question: "Two assets each have volatility 10%, correlation 0.2, and weights 50/50. What is the portfolio volatility?", options: ["10.00%", "7.75%", "5.00%", "12.00%"], answer: 1, difficulty: "medium", explanation: "Variance = 0.25(0.01)+0.25(0.01)+2(0.25)(0.2)(0.01)=0.005+0.001=0.006, and √0.006=7.75%." },
      { question: "X and Y are standard normals with correlation 0.8. What is the law of Y given X=−1?", options: ["N(−0.8, 0.36)", "N(−1, 1)", "N(−0.8, 0.64)", "N(0, 0.36)"], answer: 0, difficulty: "hard", explanation: "Mean = ρx = −0.8 and variance = 1−ρ² = 1−0.64 = 0.36, a standard deviation of 0.6." },
      { question: "Let X and Y be standard jointly normal with correlation 0.6. Set U=X+Y and V=X−Y. Which statement is correct?", options: ["Cov(U,V)=0 and U,V are independent", "Cov(U,V)=0 but U,V are dependent", "Cov(U,V)=0.6 and U,V are independent", "Cov(U,V)=1.2 and U,V are dependent"], answer: 0, difficulty: "hard", explanation: "Cov(U,V)=Cov(X+Y,X−Y)=Var(X)−Var(Y)+Cov(Y,X)−Cov(X,Y)=1−1+0=0. Since (U,V) is jointly normal, zero covariance implies independence; that implication would not hold for arbitrary variables." }
    ]
  },
  {
    id: "copulas-dependence", rank: 3, title: "Dependence Beyond Correlation: Copulas & Tail Dependence", minutes: 26,
    description: "Separate marginal distributions from dependence, and measure dependence with rank correlations and tail dependence.",
    objective: "Use Sklar's decomposition, compute Kendall and Spearman correlations for a Gaussian copula, and explain why Gaussian models understate joint extremes.",
    body: [
      "Pearson correlation measures only linear association, and it depends on the marginal distributions. Two variables can be strongly dependent and have zero correlation (X and X² for a symmetric X). A copula isolates dependence: Sklar's theorem says any joint distribution F with marginals F₁,…,Fₙ can be written F(x₁,…,xₙ)=C(F₁(x₁),…,Fₙ(xₙ)), where C is a joint distribution on the unit cube with uniform margins. So we model the marginals and the dependence separately, and combine them. If a variable has a continuous distribution function F, then F(X) is uniform on [0,1], which is why copulas live on uniform variables.",
      "Three reference copulas fix ideas. The independence copula is C(u,v)=uv. The comonotone copula M(u,v)=min(u,v) describes V=U, perfect positive dependence. The countermonotone copula W(u,v)=max(u+v−1,0) describes V=1−U. Every copula lies between W and M (the Fréchet–Hoeffding bounds). The probability that both U and V fall below 0.5 is 0.25 under independence, 0.5 under comonotonicity and 0 under countermonotonicity. These numbers show how dependence alone changes joint probabilities when the margins are identical.",
      "Rank correlations depend only on the copula. Kendall's τ is the probability that two independent pairs are concordant minus the probability they are discordant, and Spearman's ρₛ is the Pearson correlation of the ranks. For a Gaussian copula with parameter ρ, τ=(2/π)·arcsin(ρ) and ρₛ=(6/π)·arcsin(ρ/2). At ρ=0.5 these are τ=1/3 and ρₛ=0.483. Unlike Pearson correlation, rank correlations do not change when each variable is passed through an increasing transformation, so they describe dependence even for skewed or heavy-tailed data.",
      "Tail dependence asks whether extremes occur together: λ_L=lim P(V≤u | U≤u) as u→0. The Gaussian copula has λ=0 for every ρ<1: very large moves become asymptotically independent however high the correlation. The Student-t copula, with ν degrees of freedom and correlation ρ, has λ=2·t_{ν+1}(−√((ν+1)(1−ρ)/(1+ρ))). For ν=4 and ρ=0.5 this is 0.253, so one in four of the lower-tail events of one variable comes with the other. Even at ρ=0 the t copula has λ=0.076. The Clayton copula has lower-tail dependence λ_L=2^(−1/θ), which is 0.707 for θ=2.",
      "The practical lesson is that the choice of copula changes risk numbers even when every marginal and every correlation is held fixed. Models that join assets with a Gaussian copula can understate the chance of several assets crashing together, which was a significant weakness in credit-portfolio models before 2008. To simulate a Gaussian copula, draw Z~N(0,Σ) with unit variances, set Uᵢ=Φ(Zᵢ), and apply the inverse of each desired marginal distribution function."
    ],
    formulas: [
      { label: "Sklar", text: "F(x₁,…,xₙ)=C(F₁(x₁),…,Fₙ(xₙ))" },
      { label: "Fréchet–Hoeffding", text: "max(u+v−1,0) ≤ C(u,v) ≤ min(u,v)" },
      { label: "Gaussian copula rank correlations", text: "τ=(2/π)arcsin ρ, ρₛ=(6/π)arcsin(ρ/2)" },
      { label: "Tail dependence", text: "λ_L=lim_{u→0} P(V≤u | U≤u); Clayton: λ_L=2^(−1/θ)" }
    ],
    examples: [
      { title: "Same margins, different dependence", problem: "U and V are uniform on [0,1]. Find P(U≤0.5, V≤0.5) under independence, under V=U and under V=1−U.", steps: [
        "Independence: C(0.5,0.5)=0.5×0.5=0.25.",
        "Comonotone: min(0.5,0.5)=0.5.",
        "Countermonotone: max(0.5+0.5−1,0)=0. The marginals are identical in all three cases; only the dependence differs."
      ] },
      { title: "Rank correlations of a Gaussian copula", problem: "A Gaussian copula has correlation parameter ρ=0.5. Find Kendall's τ and Spearman's ρₛ.", steps: [
        "τ=(2/π)arcsin(0.5)=(2/π)(π/6)=1/3.",
        "ρₛ=(6/π)arcsin(0.25)=0.4826.",
        "Both are smaller than 0.5, and both would be unchanged if either margin were transformed by an increasing function."
      ] },
      { title: "Tail dependence", problem: "Compare the Gaussian copula and the t copula (ν=4, ρ=0.5) for joint extremes.", steps: [
        "The Gaussian copula has λ=0: in the far tail the variables behave as if independent.",
        "The t copula has λ=2·t₅(−√(5×0.5/1.5))=0.253.",
        "A model that uses the Gaussian copula will understate the chance of simultaneous extreme losses relative to a t copula with the same correlation."
      ] }
    ],
    quiz: [
      { question: "What does a copula describe?", options: ["The marginal distributions only", "The dependence between variables apart from their margins", "The mean vector", "The sample size"], answer: 1, difficulty: "easy", explanation: "By Sklar's theorem, a copula carries the dependence structure, and the margins are specified separately." },
      { question: "U and V are uniform on [0,1] with V=1−U. What is P(U≤0.5, V≤0.5)?", options: ["0.25", "0.5", "0", "1"], answer: 2, difficulty: "medium", explanation: "If U≤0.5 then V=1−U≥0.5, so both can be at most 0.5 only on a set of probability zero. This equals max(0.5+0.5−1,0)=0." },
      { question: "A Gaussian copula has parameter ρ=0.5. What is Kendall's τ?", options: ["0.5", "1/3", "0.483", "0.25"], answer: 1, difficulty: "hard", explanation: "τ=(2/π)arcsin(0.5)=(2/π)(π/6)=1/3. The value 0.483 is Spearman's ρₛ, not τ." },
      { question: "U and V have Uniform(0,1) margins and copula C. At u=0.8 and v=0.7, what are the sharp Fréchet–Hoeffding bounds for C(u,v)?", options: ["0.56 ≤ C(0.8,0.7) ≤ 0.7", "0.5 ≤ C(0.8,0.7) ≤ 0.7", "0.5 ≤ C(0.8,0.7) ≤ 0.8", "0 ≤ C(0.8,0.7) ≤ 0.56"], answer: 1, difficulty: "hard", explanation: "The lower bound is max(u+v−1,0)=max(0.5,0)=0.5 and the upper bound is min(u,v)=0.7. The product 0.56 is the independence copula value, not a universal lower bound." }
    ]
  },
  {
    id: "heavy-tails-extremes", rank: 2, title: "Heavy Tails, Extremes & Rare Events", minutes: 27,
    description: "Compare light and heavy tails, see when moments and the CLT fail, and size the largest of many observations.",
    objective: "Use tail probabilities, the Pareto law and extreme-value reasoning to judge how often large moves occur and how maximum losses grow.",
    body: [
      "A distribution's tail is how fast P(X>x) falls as x grows. For the normal law it falls extremely fast: a 5-standard-deviation move has probability 2.9×10⁻⁷. A heavy-tailed law falls polynomially. A Student t with 3 degrees of freedom, rescaled to unit variance, has P(X>5)=0.0016, about 5,600 times as large. Financial returns often look like the second case: moves of 4 or 5 standard deviations occur far more often than a normal model allows, and a model that ignores this will treat common events as miracles.",
      "The Pareto law is the standard heavy-tail model: P(X>x)=(x_m/x)^α for x≥x_m. With x_m=1 and α=3, P(X>10)=0.001. The index α controls which moments exist: E[Xᵏ] is finite only for k<α. For α=3 the mean is α·x_m/(α−1)=1.5 and the variance is finite; for α≤2 the variance is infinite, and for α≤1 even the mean is infinite. When the variance is infinite, sample averages still converge for α>1 but the central limit theorem no longer gives normal fluctuations, and the sample variance does not settle down.",
      "Sums and maxima behave differently for heavy tails. For light tails, a large total is made of many moderately large terms. For heavy tails, a large total is usually caused by one huge term: the principle of one big jump. This is why a few days can dominate a year of returns. The maximum of n observations also grows very differently. For n standard normals, the maximum grows slowly, roughly √(2 ln n): about 4.87 for n=10⁶ (the approximation √(2 ln n)=5.26 overstates it). For a Pareto law it grows like n^(1/α), a power of n, so with α=3 a million observations produce a maximum of order 100 times the scale.",
      "Extreme-value theory states the limit result: if suitably normalised block maxima converge at all, they converge to one of three families (Gumbel for light tails like the normal, Fréchet for heavy polynomial tails, Weibull for bounded tails). The tail index can be estimated from the largest observations, for example with the Hill estimator, and the same idea underlies peaks-over-threshold modelling of exceedances. We do not derive these results here, but the exercises show the practical effect of the tail shape.",
      "To see the effect in a risk setting, take 252 daily returns with unit variance. If they were normal, the chance that at least one day falls beyond 4 standard deviations in a year is 1−(1−3.17×10⁻⁵)^252=0.79%. If they follow a rescaled t with 3 degrees of freedom, the daily chance is 0.0031 and the yearly chance is 1−(1−0.0031)^252=54%. The same variance, the same mean, and the probability of a 4-sigma day goes from under 1% to more than half. For risk limits, stress tests and option pricing at extreme strikes, the shape of the tail matters more than the standard deviation."
    ],
    formulas: [
      { label: "Pareto tail", text: "P(X>x)=(x_m/x)^α, x≥x_m" },
      { label: "Pareto mean", text: "E[X]=α·x_m/(α−1) for α>1" },
      { label: "Moments", text: "E[Xᵏ]<∞ iff k<α (Pareto)" },
      { label: "At least one exceedance", text: "1−(1−p)^n" }
    ],
    examples: [
      { title: "Normal against heavy tail", problem: "Compare P(X>5) for a standard normal and for a Student t with 3 degrees of freedom rescaled to unit variance.", steps: [
        "Normal: P(Z>5)=2.87×10⁻⁷.",
        "The t₃ variable has variance 3, so rescaling to unit variance means P(T/√3>5)=P(T>5√3)=0.0016.",
        "The ratio is about 5,600: the heavy-tailed model makes a five-sigma day thousands of times more likely."
      ] },
      { title: "Pareto moments and tail", problem: "X is Pareto with x_m=1 and α=3. Find P(X>10) and E[X]. Which moments exist?", steps: [
        "P(X>10)=(1/10)³=0.001.",
        "E[X]=3×1/(3−1)=1.5.",
        "E[Xᵏ] is finite only for k<3, so the mean and variance exist but the third moment (skewness) does not."
      ] },
      { title: "A four-sigma day in a year", problem: "Find the chance of at least one return beyond +4 standard deviations in 252 days for normal returns and for rescaled t₃ returns.", steps: [
        "Normal: p=3.17×10⁻⁵, so 1−(1−p)^252=0.79%.",
        "Rescaled t₃: p=P(T>4√3)=0.0031, so 1−(1−0.0031)^252=54%.",
        "The two models have the same mean and variance but give completely different answers for extreme events."
      ] }
    ],
    quiz: [
      { question: "For a Pareto law with tail index α=1.5, which statement is correct?", options: ["Mean and variance are both finite", "The mean is finite but the variance is infinite", "The mean is infinite", "All moments are finite"], answer: 1, difficulty: "easy", explanation: "E[Xᵏ] is finite only for k<α, so with α=1.5 the mean (k=1) is finite and the variance (k=2) is infinite." },
      { question: "X is Pareto with x_m=2 and α=4. Find P(X>6).", options: ["1/3", "1/81", "1/12", "1/64"], answer: 1, difficulty: "medium", explanation: "P(X>x)=(x_m/x)^α=(2/6)⁴=(1/3)⁴=1/81." },
      { question: "Why is a normal model risky for tail events in returns?", options: ["It has too many parameters", "Its tail falls much faster than observed return tails, so extreme moves are understated", "It cannot have a mean", "It is always skewed"], answer: 1, difficulty: "hard", explanation: "Observed returns often have heavier tails. A normal model assigns tiny probabilities to moves that happen regularly, understating risk." },
      { question: "IID Pareto observations have tail P(X>x)=(2/x)^3 for x≥2. For 100 observations, which expression gives the exact probability that their maximum exceeds 10?", options: ["100·(2/10)^3", "1−(1−(2/10)^3)^100", "(1−(2/10)^3)^100", "1−(2/10)^3"], answer: 1, difficulty: "hard", explanation: "A single observation exceeds 10 with probability 0.008. Independence gives P(max≤10)=(1−0.008)^100, so the exceedance probability is its complement. The first option is only a union-bound approximation." }
    ]
  },
  {
    id: "brownian-motion", rank: 1, title: "Brownian Motion, GBM & Ornstein–Uhlenbeck Processes", minutes: 36,
    description: "Model Brownian motion as a Gaussian process, apply reflection and GBM results, and derive mean-reverting OU transitions, stationarity and half-life.",
    objective: "Compute Brownian covariances and hitting probabilities, derive GBM moments, and analyze Gaussian mean-reverting OU transitions, stationarity and half-life.",
    body: [
      "Brownian motion is the process-level limit of a random walk run quickly and with small steps. Take steps of size ±√Δ every Δ time units. For each fixed t, the central limit theorem gives marginal convergence to N(0,t); convergence of the rescaled paths as a process is the functional central limit theorem (Donsker's invariance principle). The limit process W has four defining features: W₀=0; increments over disjoint intervals are independent; W_t−W_s~N(0,t−s) for s<t; and its paths are continuous. From these, Var(W_t)=t and Cov(W_s,W_t)=min(s,t). For example Cov(W₁,W₃)=1, so corr(W₁,W₃)=1/√3=0.577, and Var(W₃−W₁)=2.",
      "Two martingales come from the definition. W_t itself is a martingale, because future increments have mean zero given the past. W_t²−t is also a martingale, which reflects that the variance grows linearly in time. Brownian paths are almost surely continuous but nowhere differentiable, and they have infinite total variation. Their quadratic variation is finite: for deterministic partitions of [0,T] whose mesh tends to zero, Σ(ΔW)² converges to T in probability (and almost surely along the standard nested dyadic partitions). This single fact is the source of the extra correction term in Itô's formula, and the reason ordinary calculus rules change.",
      "The reflection principle gives the law of the running maximum. For a>0, P(max_{s≤t}W_s ≥ a)=2·P(W_t ≥ a)=2(1−Φ(a/√t)). The argument reflects the path after its first hit of level a; paths that end above a and paths that hit a and end below it are in one-to-one correspondence. With a=1 and t=1, the probability of ever touching 1 is 2(1−Φ(1))=0.3173. It is the continuous-time cousin of the random-walk reflection used for ballot problems.",
      "Geometric Brownian motion models a price: S_t=S₀·exp((μ−σ²/2)t+σW_t). The term −σ²/2 corrects for the convexity of the exponential, so that E[S_t]=S₀e^{μt}. The log-price is normal, so S_t is lognormal, with median S₀e^{(μ−σ²/2)t} below the mean. Take S₀=100, μ=8%, σ=20% and t=1. The mean is 100e^{0.08}=108.33, the median is 100e^{0.06}=106.18, and P(S₁<100)=Φ(−(μ−σ²/2)/σ)=Φ(−0.3)=0.382. The mean grows at μ but the typical path grows at μ−σ²/2.",
      "Why does GBM matter for quants? It is the price model in the Black–Scholes setting, the volatility σ enters only through W, and it makes returns log-normal so that percentage changes are independent of the price level. Its limits are as important: it has constant volatility, no jumps, and light tails, which are exactly what the previous lessons on heavy tails and dependence caution against. Knowing the clean model shows precisely which of its assumptions a given real market violates."
    ],
    formulas: [
      { label: "Increments", text: "W_t−W_s ~ N(0,t−s), independent over disjoint intervals" },
      { label: "Covariance", text: "Cov(W_s,W_t)=min(s,t)" },
      { label: "Reflection principle", text: "P(max_{s≤t}W_s≥a)=2(1−Φ(a/√t))" },
      { label: "GBM", text: "S_t=S₀exp((μ−σ²/2)t+σW_t), E[S_t]=S₀e^{μt}" }
    ],
    examples: [
      { title: "Covariance of Brownian values", problem: "Find Cov(W₁,W₃), corr(W₁,W₃) and Var(W₃−W₁).", steps: [
        "Cov(W₁,W₃)=min(1,3)=1.",
        "Corr=1/(√1·√3)=0.577.",
        "Var(W₃−W₁)=3−1=2, since the increment over a length-2 interval is N(0,2)."
      ] },
      { title: "Hitting a level", problem: "Find the probability that standard Brownian motion reaches level 1 at some time in [0,1].", steps: [
        "By the reflection principle, P(max≥1)=2P(W₁≥1).",
        "P(W₁≥1)=1−Φ(1)=0.1587.",
        "So the probability is 0.3173, twice the chance of finishing above 1."
      ] },
      { title: "Geometric Brownian motion", problem: "S₀=100, μ=8%, σ=20%, t=1. Find the mean, the median and P(S₁<100).", steps: [
        "Mean = 100e^{0.08}=108.33.",
        "Median = 100e^{0.08−0.02}=100e^{0.06}=106.18.",
        "P(S₁<100)=P(σW₁ < −0.06)=Φ(−0.06/0.2)=Φ(−0.3)=0.382."
      ] }
    ],
    quiz: [
      { question: "What is Cov(W_s,W_t) for s<t?", options: ["s", "t", "t−s", "0"], answer: 0, difficulty: "easy", explanation: "Cov(W_s,W_t)=Cov(W_s,W_s+(W_t−W_s))=Var(W_s)=s, since the increment is independent of W_s. This equals min(s,t)." },
      { question: "A standard Brownian motion runs for time 4. What is P(max ≥ 2)?", options: ["0.1587", "0.3173", "0.0455", "0.5"], answer: 1, difficulty: "medium", explanation: "P(max≥a)=2(1−Φ(a/√t))=2(1−Φ(1))=2×0.1587=0.3173." },
      { question: "Why is E[S_t]=S₀e^{μt} for GBM, even though the median is S₀e^{(μ−σ²/2)t}?", options: ["The lognormal mean exceeds its median by a factor e^{σ²t/2}", "The mean and median are always equal", "The drift is μ−σ²/2", "σ does not affect the distribution"], answer: 0, difficulty: "hard", explanation: "A lognormal's mean is its median times e^{σ²t/2}, which exactly cancels the −σ²/2 in the exponent, leaving mean growth at rate μ." }
    ]
  },
  {
    id: "change-of-measure", rank: 0, title: "Change of Measure, Likelihood Ratios & Risk-Neutral Pricing", minutes: 28,
    description: "Reweight a probability model with a likelihood ratio, use it for importance sampling, and see how risk-neutral pricing arises.",
    objective: "Compute expectations under a changed measure, price a one-period claim with risk-neutral probabilities, and estimate a rare probability by importance sampling.",
    body: [
      "Two probability measures P and Q on the same outcomes are linked by the likelihood ratio L=dQ/dP, and E_Q[X]=E_P[X·L]. In a finite setting L(ω)=Q(ω)/P(ω). A coin that lands heads with probability 0.6 under P and 0.5 under Q has L(H)=0.5/0.6=0.833 and L(T)=0.5/0.4=1.25. Reweighting the outcomes by L converts P-expectations into Q-expectations: this is a change of measure, and it requires that Q be absolutely continuous with respect to P (no event with P-probability zero has positive Q-probability). Note that E_P[L]=1.",
      "Importance sampling uses this to estimate rare probabilities. To estimate P(Z>4) for a standard normal, direct simulation with 100,000 draws sees the event about three times and often misses it (the expected count is 3.2). Instead draw Y~N(4,1), where the event is common, and weight by the likelihood ratio dP/dQ(y)=exp(−4y+8). The estimator mean of 1{Y>4}·exp(−4Y+8) is unbiased for P(Z>4)=3.167×10⁻⁵, and with 100,000 draws a typical run gives 3.17×10⁻⁵ with a standard error of about 2×10⁻⁷, a relative error under 1%, while the plain estimator has a relative error near 56%. Shifting the sampling distribution to the region that matters is the standard variance-reduction idea for tail risk.",
      "Risk-neutral pricing is a change of measure. In a one-period model a stock moves from 100 to 120 (up) or 90 (down) and the riskless gross return is 1.05. We look for a measure Q under which the discounted stock price is a martingale: q·120+(1−q)·90=105, so q=(1.05−0.9)/(1.2−0.9)=0.5. A call with strike 100 pays 20 or 0, so its price is (0.5×20)/1.05=9.52. This price does not depend on the real-world probability of an up move: replicating the call with shares and cash gives the same value, and any other price would allow arbitrage. The probability q is a pricing weight, not a forecast.",
      "The continuous-time version is Girsanov's theorem. On a finite horizon [0,T], assume σ>0 and constant coefficients in dS=μS dt+σS dW under P. Set θ=(μ−r)/σ and Zₜ=exp(−θWₜ−½θ²t). For constant θ, Z is a true P-martingale (Novikov's condition holds automatically); defining dQ=Z_T dP makes W̃ₜ=Wₜ+θt a Q-Brownian motion. Substituting dW=dW̃−θdt gives dS=rS dt+σS dW̃, so discounted prices are Q-martingales. With μ=8%, r=2% and σ=20%, θ=0.3. Derivative values are discounted Q-expectations of their payoffs. The volatility is unchanged, while the physical drift μ is replaced by r under Q.",
      "A normal shift has an explicit likelihood ratio: changing the mean of N(0,1) to N(θ,1) multiplies the density by exp(θx−θ²/2). This is the algebra behind both the importance-sampling weights and Girsanov's theorem. Treat the ratio L as a tool, not a mystery: it records exactly how much more or less likely each outcome is under the new model, and every statement about 'risk-neutral' probabilities is a statement about such reweighting."
    ],
    formulas: [
      { label: "Change of measure", text: "E_Q[X]=E_P[X·dQ/dP], E_P[dQ/dP]=1" },
      { label: "One-period risk-neutral probability", text: "q=(1+r−d)/(u−d), price=E_Q[payoff]/(1+r)" },
      { label: "Normal mean shift", text: "dN(θ,1)/dN(0,1)(x)=exp(θx−θ²/2)" },
      { label: "Market price of risk", text: "θ=(μ−r)/σ" }
    ],
    examples: [
      { title: "A likelihood ratio on a coin", problem: "A coin has P(H)=0.6 under P and 0.5 under Q. Find L(H), L(T), E_P[L] and E_Q[1{H}].", steps: [
        "L(H)=0.5/0.6=0.833 and L(T)=0.5/0.4=1.25.",
        "E_P[L]=0.6×0.833+0.4×1.25=0.5+0.5=1.",
        "E_Q[1{H}]=E_P[1{H}·L]=0.6×0.833=0.5, the Q-probability of heads."
      ] },
      { title: "One-period risk-neutral price", problem: "A stock is 100 and moves to 120 or 90. The gross riskless return is 1.05. Price a call with strike 100.", steps: [
        "Risk-neutral probability q=(1.05−0.9)/(1.2−0.9)=0.5.",
        "Payoffs are 20 (up) and 0 (down), so the expected payoff is 10.",
        "Price=10/1.05=9.52. It does not depend on the real-world probability of an up move."
      ] },
      { title: "Importance sampling for a rare event", problem: "Estimate P(Z>4) for a standard normal by sampling Y~N(4,1). Give the weight and the result.", steps: [
        "The likelihood ratio of N(0,1) to N(4,1) at y is exp(−4y+8).",
        "The estimator averages 1{Y>4}·exp(−4Y+8) over the draws.",
        "With 100,000 draws a run gives about 3.17×10⁻⁵ (true value 3.167×10⁻⁵) with a standard error near 2×10⁻⁷, while plain sampling expects only 3.2 hits."
      ] }
    ],
    quiz: [
      { question: "What is E_P[dQ/dP] for a likelihood ratio between two probability measures?", options: ["0", "1", "It depends on Q", "Undefined"], answer: 1, difficulty: "easy", explanation: "E_P[dQ/dP]=Q(Ω)=1, because Q is a probability measure." },
      { question: "A stock at 100 moves to 110 or 95. The gross riskless return is 1.02. What is the risk-neutral probability of the up move?", options: ["0.4667", "0.5", "0.4", "0.6"], answer: 0, difficulty: "medium", explanation: "q=(1.02×100−95)/(110−95)=(102−95)/15=7/15=0.4667." },
      { question: "A stock has drift 8%, the riskless rate is 2% and volatility is 20%. What is the market price of risk, and what drift does the stock have under the risk-neutral measure?", options: ["θ=0.3 and drift 2%", "θ=0.4 and drift 8%", "θ=0.3 and drift 8%", "θ=0.06 and drift 2%"], answer: 0, difficulty: "hard", explanation: "θ=(μ−r)/σ=0.06/0.2=0.3. Under Q the drift becomes r=2%; the volatility stays 20%." },
      { question: "Under P, two states have probabilities 1/4 and 3/4. The likelihood ratio Z=dQ/dP is 2 and 2/3 in those states, and payoff X is 10 and 4. What is E_Q[X]?", options: ["5", "6", "7", "8"], answer: 2, difficulty: "hard", explanation: "First verify E_P[Z]=(1/4)·2+(3/4)·(2/3)=1. Then E_Q[X]=E_P[ZX]=(1/4)·2·10+(3/4)·(2/3)·4=5+2=7." }
    ]
  },
  {
    id: "measure-theoretic-foundations", rank: 0, title: "Measure-Theoretic Foundations: σ-Algebras, Integrals & Convergence", minutes: 27,
    description: "Make the foundations precise: events as a σ-algebra, expectation as an integral, and the convergence theorems that justify exchanging limits.",
    objective: "Build σ-algebras from partitions, state when limits and expectations can be exchanged, and compute conditional expectation given a σ-algebra.",
    body: [
      "A probability space is a triple (Ω,F,P). Ω is the set of outcomes. F is a σ-algebra, a collection of subsets of Ω that contains Ω, is closed under complements and is closed under countable unions. P is a measure on F with P(Ω)=1 and countable additivity: P(∪Aᵢ)=ΣP(Aᵢ) for disjoint events. Restricting to a σ-algebra is not pedantry: for the uniform distribution on [0,1] there are subsets to which no length can be assigned consistently, so not every set can be an event. The σ-algebra is the list of questions we are allowed to ask.",
      "A σ-algebra also models information. Take Ω={1,2,3,4} and the partition {{1,2},{3,4}}. The σ-algebra it generates has 2²=4 sets: ∅, {1,2}, {3,4} and Ω. A finite partition into k nonempty blocks generates 2^k events, one for each union of blocks. Knowing which block the outcome is in is exactly the information this σ-algebra carries. A filtration, a growing sequence of σ-algebras Fₜ, is therefore a precise way of saying how information accumulates over time, which is what the martingale lessons assumed.",
      "A random variable is a measurable function X:Ω→ℝ, meaning that {X≤x} is an event for every x. Expectation is the integral of X with respect to P. The three convergence theorems say when we can move a limit inside it. Monotone convergence: if 0≤Xₙ↑X, then E[Xₙ]↑E[X]. Dominated convergence: if Xₙ→X almost surely and |Xₙ|≤Y with E[Y]<∞, then E[Xₙ]→E[X]. Fatou's lemma: E[liminf Xₙ] ≤ liminf E[Xₙ] for Xₙ≥0. The word almost surely means outside an event of probability zero; changing a variable on such a set changes nothing about expectations.",
      "The hypotheses matter. Let U be uniform on (0,1) and Xₙ=n·1{U<1/n}. Then Xₙ→0 almost surely, since for any U>0 the indicator is eventually zero, yet E[Xₙ]=n×(1/n)=1 for every n. The expectations do not converge to E[0]=0. Dominated convergence fails because no integrable Y bounds all Xₙ: the smallest such bound is about 1/U, and E[1/U]=∫₀¹(1/u)du diverges. This is the same phenomenon as the unbounded optional-stopping example in the martingale lesson: a limit of means need not be the mean of the limit.",
      "Uniform integrability controls tails uniformly: a family {Xᵢ} is UI when supᵢ E[|Xᵢ|·1{|Xᵢ|>K}]→0 as K→∞. If Xₙ→X in probability and {Xₙ} is UI, Vitali's theorem gives E[|Xₙ−X|]→0; almost-sure convergence is therefore enough when UI is available. Bounded expectations alone do not imply UI. In the preceding example, for every K choose n>K; then E[Xₙ·1{Xₙ>K}]=1, so the family is not UI.",
      "Conditional expectation is defined with respect to a σ-algebra G: E[X|G] is the G-measurable random variable whose average over every event in G matches that of X. When G is generated by a partition, E[X|G] is simply the block average on each block. Let Ω={1,2,3,4} be uniform and X=(1,5,2,6). Given the partition {{1,2},{3,4}}, E[X|G]=3 on {1,2} and 4 on {3,4}. The tower property holds: E[E[X|G]]=(3+4)/2=3.5=E[X]. This definition covers the continuous case too, where conditioning on an event of probability zero, such as {Y=y}, would otherwise be undefined."
    ],
    formulas: [
      { label: "σ-algebra", text: "Ω∈F; A∈F ⇒ Aᶜ∈F; A₁,A₂,…∈F ⇒ ∪Aᵢ∈F" },
      { label: "Countable additivity", text: "P(∪Aᵢ)=ΣP(Aᵢ) for disjoint Aᵢ" },
      { label: "Monotone convergence", text: "0≤Xₙ↑X ⇒ E[Xₙ]↑E[X] (possibly +∞)" },
      { label: "Dominated convergence", text: "Xₙ→X a.s., |Xₙ|≤Y, E[Y]<∞ ⇒ E[Xₙ]→E[X]" },
      { label: "Fatou", text: "Xₙ≥0 ⇒ E[lim inf Xₙ]≤lim inf E[Xₙ]" },
      { label: "Uniform integrability", text: "supᵢ E[|Xᵢ|·1{|Xᵢ|>K}]→0 as K→∞" },
      { label: "Vitali convergence", text: "Xₙ→X in probability and {Xₙ} UI ⇒ E[|Xₙ−X|]→0" },
      { label: "Tower property", text: "E[E[X|G]]=E[X]" }
    ],
    examples: [
      { title: "A σ-algebra from a partition", problem: "Ω={1,2,3,4} is partitioned into {1,2} and {3,4}. List the σ-algebra it generates and say what information it represents.", steps: [
        "The sets are ∅, {1,2}, {3,4} and Ω, which is 2²=4 sets.",
        "It is closed under complements ({1,2}ᶜ={3,4}) and unions.",
        "It represents knowing which block the outcome is in but not which element within the block."
      ] },
      { title: "When a limit cannot be exchanged", problem: "U is uniform on (0,1) and Xₙ=n·1{U<1/n}. Find lim Xₙ, E[Xₙ] and explain what fails.", steps: [
        "For any fixed U>0, Xₙ=0 once n>1/U, so Xₙ→0 almost surely.",
        "E[Xₙ]=n×P(U<1/n)=n×(1/n)=1 for all n, which does not tend to 0.",
        "There is no integrable dominating variable: the smallest bound is about 1/U, and ∫₀¹(1/u)du diverges, so dominated convergence does not apply. Fatou still gives the valid one-sided statement 0=E[lim inf Xₙ]≤lim inf E[Xₙ]=1; it does not permit equality."
      ] },
      { title: "Conditional expectation given a partition", problem: "Ω={1,2,3,4} is uniform, X=(1,5,2,6) and G is generated by {{1,2},{3,4}}. Find E[X|G] and check the tower property.", steps: [
        "On {1,2}: (1+5)/2=3. On {3,4}: (2+6)/2=4.",
        "E[E[X|G]]=½×3+½×4=3.5.",
        "E[X]=(1+5+2+6)/4=3.5, so the tower property holds."
      ] }
    ],
    quiz: [
      { question: "A partition of Ω into 3 blocks generates a σ-algebra with how many sets?", options: ["3", "6", "8", "9"], answer: 2, difficulty: "easy", explanation: "Each σ-algebra element is a union of blocks, and there are 2³=8 such unions (including the empty one)." },
      { question: "U is uniform on (0,1) and Xₙ=n·1{U<1/n}. What is lim E[Xₙ]?", options: ["0", "1", "∞", "1/2"], answer: 1, difficulty: "medium", explanation: "E[Xₙ]=n×(1/n)=1 for every n, even though Xₙ→0 almost surely." },
      { question: "Why does dominated convergence fail for Xₙ=n·1{U<1/n}?", options: ["The Xₙ are not random variables", "Xₙ does not converge almost surely", "No integrable variable bounds every Xₙ", "E[Xₙ] is infinite"], answer: 2, difficulty: "hard", explanation: "The pointwise supremum behaves like 1/U, which has infinite expectation, so there is no integrable dominating variable." },
      { question: "Let Xₙ≥0 increase pointwise to X. What does the monotone convergence theorem guarantee?", options: ["E[Xₙ] decreases to E[X]", "E[Xₙ] increases to E[X], possibly +∞", "E[Xₙ] converges only if X is bounded", "E[Xₙ] always equals E[X]"], answer: 1, difficulty: "medium", explanation: "Monotone convergence applies to a nondecreasing sequence of nonnegative measurable random variables and permits an infinite limiting expectation; no integrable dominating variable is required." },
      { question: "If Xₙ≥0, which inequality is guaranteed by Fatou's lemma?", options: ["lim inf E[Xₙ] ≤ E[lim inf Xₙ]", "E[lim inf Xₙ] ≤ lim inf E[Xₙ]", "E[Xₙ] must converge to E[X]", "E[sup Xₙ] = sup E[Xₙ]"], answer: 1, difficulty: "hard", explanation: "Fatou gives a one-sided lower-semicontinuity inequality for nonnegative random variables. Equality or exchange of limit and expectation needs stronger hypotheses." },
      { question: "Let U be Uniform(0,1) and Xₙ=n·1{U<1/n}. Although Xₙ→0 almost surely and E[Xₙ]=1 for every n, which condition explains why expectation convergence fails?", options: ["The family is not uniformly integrable: for every K, supₙ E[|Xₙ|1{|Xₙ|>K}]=1", "The sequence is monotone increasing", "Bounded expectations imply uniform integrability", "The sequence does not converge almost surely"], answer: 0, difficulty: "hard", explanation: "For any K choose n>K. Then Xₙ=n on an event of probability 1/n, so E[|Xₙ|1{|Xₙ|>K}]=1. The tail expectation does not vanish uniformly, hence the family is not UI; bounded first moments alone are insufficient." }
    ]
  }
];
