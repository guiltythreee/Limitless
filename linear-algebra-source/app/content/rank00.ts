import type { Lesson } from "./types";

/**
 * Sequence 00 · Archon — applications: regression, covariance matrices and Markov chains.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank00: Lesson[] = [
  {
    id: "ols-regression", rank: 0, title: "Regression in Matrix Form: OLS, R² & Ridge", minutes: 20,
    description: "Express multiple regression with matrices, measure fit with R², and stabilise it with ridge regularisation.",
    objective: "Write regression as a projection, compute OLS coefficients and R², recognise multicollinearity through the condition number and variance inflation, and apply ridge regression.",
    body: [
      "Multiple linear regression models a response vector y (n observations) as a combination of the columns of a design matrix X (n × p): y ≈ Xβ. Ordinary least squares chooses β̂ to minimise ‖y − Xβ‖². If X has full column rank, XᵀX is invertible and the normal equations give β̂ = (XᵀX)⁻¹Xᵀy. The fitted values ŷ = Xβ̂ = Hy are the orthogonal projection of y onto the column space of X, where H = X(XᵀX)⁻¹Xᵀ and tr(H) = p. If columns are linearly dependent, coefficients are not unique and this inverse formula is invalid; use a rank-revealing QR or SVD, or specify a minimum-norm solution using the pseudoinverse. If X is rank deficient, the projection onto its column space remains unique even though β̂ need not be.",
      "Goodness of fit is summarised by R² = 1 − SSR/SST, where SSR = ‖y − ŷ‖² is the residual sum of squares and SST = ‖y − ȳ1‖² is the total variation around the mean. An R² near 1 means the columns of X explain most of the variation. If X contains an intercept column of ones, the residuals sum to zero because they are perpendicular to that column.",
      "Regression becomes numerically unstable when the columns of X are nearly dependent (multicollinearity). The 2-norm condition number is κ₂(X) = σmax/σmin, using the nonzero singular values when discussing the identifiable column space. For full-column-rank X, κ₂(XᵀX) = κ₂(X)², so forming the normal equations squares the condition number and can worsen numerical error; QR or SVD is generally safer. With two standardised predictors of correlation ρ, the variance inflation factor is 1/(1 − ρ²).",
      "Ridge regression repairs this by adding a penalty λ‖β‖²: β̂_ridge = (XᵀX + λI)⁻¹Xᵀy. For λ > 0 the matrix XᵀX + λI is always positive definite, so it is always invertible, and it shrinks the coefficients toward zero. In terms of the SVD of X, each component is shrunk by the factor σᵢ²/(σᵢ² + λ): large singular values are barely changed and small, noisy ones are suppressed.",
      "In practice software solves regression with QR or the SVD rather than forming (XᵀX)⁻¹. Keep two cautions in mind: R² never decreases when you add columns, so it cannot by itself justify a bigger model; and the choice of λ is a trade-off between bias and variance, usually made by cross-validation."
    ],
    formulas: [
      { label: "OLS (full column rank)", text: "β̂ = (XᵀX)⁻¹Xᵀy;   H = X(XᵀX)⁻¹Xᵀ;   tr H = p" },
      { label: "R²", text: "R² = 1 − SSR/SST, with SSR = ‖y − ŷ‖² and SST = ‖y − ȳ1‖²" },
      { label: "Variance inflation and conditioning", text: "VIF = 1/(1 − ρ²);   κ₂(XᵀX) = κ₂(X)² for full-column-rank X" },
      { label: "Ridge", text: "β̂_ridge = (XᵀX + λI)⁻¹Xᵀy, always defined for λ > 0" },
      { label: "Ridge in the SVD", text: "each component is multiplied by σᵢ²/(σᵢ² + λ)" }
    ],
    examples: [
      { title: "A regression with R²", problem: "Fit y = c + dx to (1, 2), (2, 3), (3, 5), (4, 6) and compute R².", steps: [
        "XᵀX = [[4, 10], [10, 30]] and Xᵀy = (16, 47), so 4c + 10d = 16 and 10c + 30d = 47, giving c = 0.5 and d = 1.4.",
        "The fitted values are 1.9, 3.3, 4.7, 6.1, so the residuals are 0.1, −0.3, 0.3, −0.1. They sum to 0, as expected with an intercept.",
        "SSR = 0.01 + 0.09 + 0.09 + 0.01 = 0.2. With ȳ = 4, SST = 4 + 1 + 1 + 4 = 10.",
        "R² = 1 − 0.2/10 = 0.98."
      ] },
      { title: "Ridge shrinkage", problem: "Fit y = βx through the origin to x = (1, 2, 3), y = (2, 3, 5). Compare OLS with ridge for λ = 14.", steps: [
        "The one-column normal equation gives β̂ = (x · y)/(x · x) = 23/14 ≈ 1.643.",
        "Ridge adds λ to the denominator: β̂_ridge = 23/(14 + 14) = 23/28 ≈ 0.821, exactly half the OLS value.",
        "The penalty shrinks the coefficient toward zero. A larger λ shrinks it further."
      ] },
      { title: "Detecting multicollinearity", problem: "Two standardised predictors have correlation 0.99, so XᵀX/n = [[1, 0.99], [0.99, 1]]. Assess the conditioning.", steps: [
        "The eigenvalues are 1 + 0.99 = 1.99 and 1 − 0.99 = 0.01.",
        "The condition number is 1.99/0.01 = 199, which is large.",
        "The variance inflation factor is 1/(1 − 0.99²) = 1/0.0199 ≈ 50.3, so each coefficient's variance is about fifty times larger than with uncorrelated predictors. The two predictors carry almost the same information."
      ] }
    ],
    quiz: [
      { question: "For a full-column-rank design matrix X, the OLS coefficient vector is…", options: ["(XXᵀ)⁻¹Xᵀy", "(XᵀX)Xᵀy, with no inverse", "X⁻¹y, by inverting X directly", "(XᵀX)⁻¹Xᵀy"], answer: 3, difficulty: "easy", explanation: "Full column rank makes XᵀX invertible, so the normal equations give β̂ = (XᵀX)⁻¹Xᵀy." },
      { question: "R² is computed as…", options: ["SSR/SST", "1 − SSR/SST", "SSR − SST", "1 + SSR/SST"], answer: 1, difficulty: "easy", explanation: "R² compares the residual variation SSR with the total variation SST, so it is 1 when the fit is perfect." },
      { question: "In an OLS fit with an intercept, the residuals sum to…", options: ["1", "n", "0", "SSR"], answer: 2, difficulty: "medium", explanation: "The residual vector is perpendicular to the all-ones intercept column, which means its entries sum to zero." },
      { question: "The hat matrix H = X(XᵀX)⁻¹Xᵀ has trace equal to…", options: ["the number of observations n", "the number of fitted parameters p", "the coefficient of determination R²", "always 1, because H is a projection"], answer: 1, difficulty: "medium", explanation: "H is a projection onto a p-dimensional space, and the trace of a projection is its rank p." },
      { question: "The ridge estimator is…", options: ["(XᵀX + λI)⁻¹Xᵀy", "(XᵀX − λI)⁻¹Xᵀy", "λ(XᵀX)⁻¹Xᵀy", "(XᵀX)⁻¹Xᵀy + λ"], answer: 0, difficulty: "hard", explanation: "Adding λI makes XᵀX + λI positive definite for λ > 0, so the system is always solvable and the coefficients shrink." },
      { question: "Two predictors have correlation 0.99. About how large is the variance inflation factor?", options: ["About 2", "0.99", "1", "About 50"], answer: 3, difficulty: "hard", explanation: "VIF = 1/(1 − ρ²) = 1/(1 − 0.9801) ≈ 50." }
    ]
  },
  {
    id: "covariance-portfolios", rank: 0, title: "Covariance, Minimum-Variance Portfolios & Shrinkage", minutes: 20,
    description: "Build minimum-variance portfolios from a covariance matrix and make noisy estimates usable with shrinkage.",
    objective: "Compute correlations and principal factors from a covariance matrix, derive minimum-variance weights, and explain why sample covariance matrices need shrinkage.",
    body: [
      "A covariance matrix Σ collects the variances and covariances of asset returns. The correlation of two assets is ρ₁₂ = σ₁₂/(σ₁σ₂). Dividing every entry by the corresponding volatilities turns Σ into the correlation matrix, which has ones on the diagonal. A genuine covariance matrix is symmetric and positive semidefinite, and positive definite when no portfolio has zero variance.",
      "The principal components of a correlation matrix are its eigenvectors. For a set of positively correlated assets, the top eigenvector has all entries of the same sign, and it is usually read as a market factor: a portfolio that moves with everything. The eigenvalue divided by the number of assets is the share of total variance explained. Later eigenvectors describe spreads between groups of assets and are orthogonal to the first.",
      "The minimum-variance portfolio minimises the variance wᵀΣw among weights summing to 1, written 1ᵀw = 1. The solution is w = Σ⁻¹1/(1ᵀΣ⁻¹1), with portfolio variance 1/(1ᵀΣ⁻¹1). In practice you do not form Σ⁻¹. You solve Σx = 1, using a Cholesky factorisation, and then divide x by its sum. Notice that the weights depend on Σ⁻¹, so the smallest eigenvalues of Σ matter most.",
      "That is the weakness of using an estimated covariance matrix. With p assets and n observations, the sample covariance matrix has rank at most n − 1, so it is singular if p ≥ n. Even when it is invertible, its smallest eigenvalues are badly underestimated, and the optimiser puts large weights on spurious low-variance directions. The resulting portfolios are unstable and perform poorly out of sample.",
      "Shrinkage fixes this by blending the sample matrix S with a simple target T, such as the identity or a diagonal matrix: Σ_shrunk = (1 − α)S + αT. With T = I, every eigenvalue becomes (1 − α)λᵢ + α, so zero eigenvalues are lifted to α > 0 and the matrix becomes positive definite with a much better condition number. The intensity α trades a little bias for a large reduction in estimation noise."
    ],
    formulas: [
      { label: "Correlation", text: "ρᵢⱼ = σᵢⱼ/(σᵢσⱼ)" },
      { label: "Minimum-variance weights", text: "w = Σ⁻¹1/(1ᵀΣ⁻¹1), found by solving Σx = 1 and dividing x by its sum" },
      { label: "Minimum variance", text: "wᵀΣw = 1/(1ᵀΣ⁻¹1)" },
      { label: "Sample covariance rank", text: "rank S ≤ n − 1, so S is singular when the number of assets p ≥ n" },
      { label: "Shrinkage", text: "Σ_shrunk = (1 − α)S + αI has eigenvalues (1 − α)λᵢ + α" }
    ],
    examples: [
      { title: "A minimum-variance portfolio", problem: "For Σ = [[0.04, 0.01], [0.01, 0.09]], find the minimum-variance weights and variance.", steps: [
        "det Σ = 0.0036 − 0.0001 = 0.0035 and Σ⁻¹ = (1/0.0035)[[0.09, −0.01], [−0.01, 0.04]].",
        "Σ⁻¹1 is proportional to (0.09 − 0.01, −0.01 + 0.04) = (0.08, 0.03), with sum 0.11, so w = (8/11, 3/11) ≈ (0.727, 0.273).",
        "1ᵀΣ⁻¹1 = 0.11/0.0035 ≈ 31.43, so the minimum variance is 1/31.43 ≈ 0.0318, a volatility of about 17.8%.",
        "Compare the weights (0.6, 0.4), which had variance 0.0336: the minimum-variance portfolio is lower, as it must be."
      ] },
      { title: "A market factor", problem: "Two assets have correlation 0.6. Find the principal components of the correlation matrix [[1, 0.6], [0.6, 1]].", steps: [
        "The eigenvalues are 1 + 0.6 = 1.6 and 1 − 0.6 = 0.4.",
        "The first eigenvector is (1, 1)/√2, with all entries the same sign: a market factor. The second is (1, −1)/√2, a spread between the two assets.",
        "The first component explains 1.6/2 = 80% of the total variance."
      ] },
      { title: "Shrinking a singular covariance matrix", problem: "Three paired observations of two centred asset returns are (−1, −1), (0, 0), and (1, 1). Using the sample covariance denominator n − 1, obtain S = [[1, 1], [1, 1]], then shrink it with α = 0.2 toward the identity.", steps: [
        "Each sample mean is 0. For either variance, (1² + 0² + 1²)/(3 − 1) = 1; for the covariance, ((−1)(−1) + 0·0 + 1·1)/(3 − 1) = 1. Thus S = [[1, 1], [1, 1]]. Its eigenvalues are 2 and 0, so it is singular and cannot be inverted.",
        "Σ_shrunk = 0.8S + 0.2I = [[1, 0.8], [0.8, 1]].",
        "Its eigenvalues are 0.8·2 + 0.2 = 1.8 and 0.8·0 + 0.2 = 0.2. Both are positive, so the matrix is positive definite, and its condition number is 1.8/0.2 = 9."
      ] }
    ],
    quiz: [
      { question: "The minimum-variance portfolio weights are proportional to…", options: ["Σ1, the row sums of Σ", "Σ⁻¹1", "1ᵀΣ1, a single number", "Σ², the matrix squared"], answer: 1, difficulty: "easy", explanation: "The solution is w = Σ⁻¹1/(1ᵀΣ⁻¹1): solve Σx = 1 and normalise so the weights sum to 1." },
      { question: "The correlation of two assets is…", options: ["σ₁₂ · σ₁σ₂", "σ₁² + σ₂²", "σ₁₂/(σ₁σ₂)", "σ₁₂/(σ₁ + σ₂)"], answer: 2, difficulty: "easy", explanation: "Correlation is the covariance divided by the product of the two volatilities." },
      { question: "The sample covariance matrix of p assets estimated from n < p observations is…", options: ["singular (not invertible)", "always positive definite and invertible", "always diagonal, with no covariances", "always equal to the identity matrix"], answer: 0, difficulty: "medium", explanation: "Its rank is at most n − 1 < p, so it has zero eigenvalues and no inverse." },
      { question: "If S has eigenvalue λ and we shrink toward the identity, Σ_shrunk = (1 − α)S + αI, that eigenvalue becomes…", options: ["αλ + (1 − α)", "(1 − α)λ + α", "λ + α²", "λ/α"], answer: 1, difficulty: "medium", explanation: "S and I share eigenvectors, so each eigenvalue λ of S maps to (1 − α)λ + α·1." },
      { question: "For the correlation matrix [[1, 0.6], [0.6, 1]], what share of variance does the first principal component explain?", options: ["60%", "80%", "50%", "40%"], answer: 1, difficulty: "hard", explanation: "The eigenvalues are 1.6 and 0.4, and the first share is 1.6/2 = 80%." },
      { question: "Why is the minimum-variance portfolio computed by solving Σx = 1 instead of forming Σ⁻¹?", options: ["Σ⁻¹ does not exist for any covariance matrix", "It gives different weights from the inverse formula", "Σ is always the identity matrix", "It is cheaper and numerically more stable"], answer: 3, difficulty: "hard", explanation: "Both give the same weights in exact arithmetic, but a factorisation and two triangular solves are faster and lose less accuracy than explicit inversion." }
    ]
  },
  {
    id: "absorbing-chains-pagerank", rank: 0, title: "Absorbing Markov Chains & PageRank", minutes: 20,
    description: "Compute expected absorption times with the fundamental matrix and rank pages with a damped Markov chain.",
    objective: "Use the fundamental matrix N = (I − Q)⁻¹ for absorbing chains, interpret PageRank as a stationary distribution, and compute mean return times.",
    body: [
      "Some Markov chains have absorbing states, states that once entered are never left, such as a gambler going broke or a loan being repaid. We keep the convention from before: columns of the transition matrix sum to 1. Order the states so that the transient states come first. The block Q holds the transitions among transient states, and R holds the transitions from transient states into absorbing ones.",
      "The key object is the fundamental matrix N = (I − Q)⁻¹ = I + Q + Q² + …. Its entry N_ij is the expected number of visits to transient state i when starting from transient state j. Adding down column j gives the expected number of steps before absorption starting from j. The absorption probabilities are B = RN: the entry in row a and column j is the probability of ending in absorbing state a starting from j. The matrix I − Q is invertible because the chain is eventually absorbed with probability 1.",
      "PageRank treats the web as a Markov chain. A random surfer on page j follows one of its outgoing links chosen uniformly, so column j of the link matrix P spreads the probability 1 equally over the pages j links to. The rank of a page is its long-run share of time, the stationary distribution π with Pπ = π. Pages that are linked to by important pages become important themselves, which is a self-consistent definition.",
      "Real web graphs have pages with no outgoing links and groups of pages that trap the surfer, so the plain chain may have no unique answer. PageRank therefore adds damping: with probability 1 − α (typically α = 0.85) the surfer jumps to a uniformly random page. The resulting matrix is G = αP + ((1 − α)/n)11ᵀ, which has all entries positive. Such a matrix has a unique positive stationary vector, and the second eigenvalue has size at most α, so power iteration pₖ₊₁ = Gpₖ converges quickly at a rate of about αᵏ.",
      "A neat fact for any irreducible chain: the mean time to return to state i, starting from i, equals 1/πᵢ. A state that holds 40% of the long-run probability is revisited every 2.5 steps on average. Beyond web search, the same machinery models credit-rating migration, customer churn and queue behaviour."
    ],
    formulas: [
      { label: "Fundamental matrix", text: "N = (I − Q)⁻¹ = I + Q + Q² + …;  N_ij = expected visits to state i starting from j" },
      { label: "Expected steps to absorption", text: "starting from transient state j: the j-th column sum of N" },
      { label: "Absorption probabilities", text: "B = RN: entry (a, j) is the probability of absorption in state a from state j" },
      { label: "Damped PageRank", text: "G = αP + ((1 − α)/n)11ᵀ;   stationary vector Gπ = π;   power iteration pₖ₊₁ = Gpₖ" },
      { label: "Mean return time", text: "E[return time to state i] = 1/πᵢ" }
    ],
    examples: [
      { title: "Gambler's ruin with four states", problem: "A walker on states 0, 1, 2, 3 moves left or right with probability 1/2 each. States 0 and 3 absorb. Starting from state 1 or 2, find the expected steps and absorption probabilities.", steps: [
        "The transient states are 1 and 2: Q = [[0, 1/2], [1/2, 0]] (from 1 you can reach 2, and from 2 you can reach 1). The absorbing block R has rows 0 and 3: R = [[1/2, 0], [0, 1/2]].",
        "I − Q = [[1, −1/2], [−1/2, 1]] has determinant 3/4, so N = (4/3)[[1, 1/2], [1/2, 1]] = [[4/3, 2/3], [2/3, 4/3]].",
        "Each column of N sums to 2, so the expected number of steps to absorption is 2 from either state.",
        "B = RN = [[2/3, 1/3], [1/3, 2/3]]. Starting from state 1 the walker ends at 0 with probability 2/3 and at 3 with probability 1/3."
      ] },
      { title: "PageRank of three pages", problem: "Page A links to B; page B links to A and C; page C links to A. Find the stationary distribution of P = [[0, 1/2, 1], [1, 0, 0], [0, 1/2, 0]] and the mean return time to A.", steps: [
        "Pπ = π gives π_A = ½π_B + π_C, π_B = π_A and π_C = ½π_B.",
        "So π_B = π_A and π_C = ½π_A, and the sum π_A + π_A + ½π_A = 2.5π_A = 1 gives π_A = 0.4.",
        "π = (0.4, 0.4, 0.2). Pages A and B rank equally and C ranks lower.",
        "The mean return time to A is 1/0.4 = 2.5 steps."
      ] },
      { title: "Damping and power iteration", problem: "Apply damping α = 0.85 to the same three-page graph and iterate from the uniform vector.", steps: [
        "G = 0.85P + 0.05·11ᵀ, which has every entry at least 0.05 and every column sum equal to 1.",
        "Starting from p₀ = (1/3, 1/3, 1/3): p₁ ≈ (0.475, 0.333, 0.192), p₂ ≈ (0.355, 0.454, 0.192), p₃ ≈ (0.406, 0.351, 0.243).",
        "The iteration settles at the stationary vector π ≈ (0.397, 0.388, 0.215), a small perturbation of the undamped answer (0.4, 0.4, 0.2)."
      ] }
    ],
    quiz: [
      { question: "An absorbing state of a Markov chain is a state that…", options: ["is visited exactly once", "once entered is never left", "has probability 0", "is always the starting state"], answer: 1, difficulty: "easy", explanation: "An absorbing state transitions to itself with probability 1." },
      { question: "PageRank scores are…", options: ["the stationary distribution of a random-surfer Markov chain", "the number of links leaving each page", "the eigenvalues of the link matrix of the web", "the determinant of the link matrix"], answer: 0, difficulty: "easy", explanation: "A page's rank is the long-run fraction of time the random surfer spends on it." },
      { question: "The fundamental matrix of an absorbing chain with transient block Q is…", options: ["(I + Q)⁻¹", "Q⁻¹", "(I − Q)⁻¹", "I − Q"], answer: 2, difficulty: "medium", explanation: "N = (I − Q)⁻¹ = I + Q + Q² + … counts expected visits to transient states." },
      { question: "The expected number of steps to absorption from transient state j equals…", options: ["the j-th diagonal entry of Q", "the sum of all entries of R", "the j-th column sum of N", "1/det N"], answer: 2, difficulty: "medium", explanation: "Column j of N lists the expected visits to each transient state from j, and the total is the expected number of steps before absorption." },
      { question: "A chain has stationary distribution π = (0.4, 0.4, 0.2). What is the mean return time to the first state?", options: ["0.4", "4", "1", "2.5"], answer: 3, difficulty: "hard", explanation: "The mean return time to a state is 1/π_i = 1/0.4 = 2.5." },
      { question: "Why does PageRank use a damping factor (random jumps)?", options: ["It makes the stationary distribution unique and positive, so power iteration converges quickly", "It makes every page exactly equally important", "It removes all links so only random jumps remain", "It forces the link matrix to be symmetric"], answer: 0, difficulty: "hard", explanation: "Damping makes every entry of G positive, so the stationary vector is unique and positive and the second eigenvalue is at most α, giving fast convergence." }
    ]
  }
];
