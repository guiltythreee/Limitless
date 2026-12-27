// Finance-specific portfolio construction and risk. General optimisation, probability and statistics remain in their canonical Mathematics sections.
// Synthetic educational examples only; no live allocation or investment recommendations.
export const QUANT_CURRICULUM_PORTFOLIO_RISK = {
  "portfolio-optimization": {
    "title": "Portfolio Optimisation and Portfolio Risk",
    "level": "Advanced undergraduate; requires probability, statistics, linear algebra and basic optimisation",
    "hours": "About 30 hours across 6 lessons, a computational project and a checkpoint",
    "intro": "Portfolio construction combines uncertain estimates of return, covariance and risk with explicit constraints. The central difficulty is not solving an optimiser once; it is understanding how estimation error, dependence, constraints, tail behaviour and model assumptions affect the result. General convex optimisation, matrix algebra and statistical inference belong in Mathematics. This course develops their portfolio-specific consequences using synthetic examples only; it does not provide investment recommendations or live allocations.",
    "outcomes": [
      "Derive portfolio expected return and variance from asset weights and the covariance matrix.",
      "Formulate and interpret constrained mean-variance and minimum-variance problems.",
      "Explain why covariance and expected-return estimation error destabilise optimised weights.",
      "Compare shrinkage, factor covariance and robust formulations under explicit assumptions.",
      "Distinguish volatility, VaR, expected shortfall, drawdown and stress loss.",
      "Decompose portfolio risk, test scenarios and document model limitations."
    ],
    "lessons": [
      {
        "title": "Lesson 1. Portfolio returns, covariance and diversification",
        "time": "5 hours",
        "teach": [
          "Opening problem: two synthetic assets have volatilities 20% and 10%, correlation 0.3, and weights w and 1−w. Find the long-only minimum-variance weight and explain why the answer is not obtained by assigning all capital to the lower-volatility asset. The solution follows from the covariance term, not from ranking the individual volatilities.",
          "For a vector of simple returns r and fixed beginning-of-period weights w whose components sum to one, the one-period portfolio return is r_p=wᵀr. Its expectation is μ_p=wᵀμ and its variance is σ_p²=wᵀΣw, where μ=E[r] and Σ=Cov(r). The off-diagonal covariance terms matter: diversification is about joint movement, not the number of holdings.",
          "For two assets, σ_p²=w²σ₁²+(1−w)²σ₂²+2w(1−w)ρσ₁σ₂. Differentiating with respect to w and setting the derivative to zero gives w₁*=(σ₂²−ρσ₁σ₂)/(σ₁²+σ₂²−2ρσ₁σ₂), provided the denominator is positive. A long-only constraint clips the unconstrained minimiser to [0,1]; it does not justify ignoring feasibility.",
          "For n assets, Σ must be symmetric positive semidefinite for it to represent a covariance matrix. Then wᵀΣw≥0 for every w. Correlation is scale-free dependence, while covariance carries units. A correlation matrix must have ones on the diagonal and be positive semidefinite; pairwise plausible correlations can still form an impossible joint matrix.",
          "Failure case: treating assets as independent sets all off-diagonal covariances to zero. If the true assets are positively correlated, this understates portfolio variance; if correlations change in stress, a calm-period covariance matrix may understate joint losses. Diversification is conditional on the dependence model and horizon."
        ],
        "worked": [
          {
            "q": "A two-asset portfolio has weights 0.4 and 0.6, volatilities 10% and 20%, and correlation 0.5. Compute its variance and volatility.",
            "a": "The covariance is 0.5(0.10)(0.20)=0.01. Variance is 0.4²(0.01)+0.6²(0.04)+2(0.4)(0.6)(0.01)=0.0208. Volatility is √0.0208≈14.42%."
          },
          {
            "q": "For the opening problem, derive the minimum-variance weight on asset 1.",
            "a": "The covariance is ρσ₁σ₂=0.006. The denominator is 0.04+0.01−0.012=0.038; the numerator is 0.01−0.006=0.004. Thus w₁=0.10526 and w₂=0.89474. Substitution gives volatility about 9.79%, lower than either the naive equal-weight result or simply assigning everything to asset 2 only under the stated covariance assumptions."
          },
          {
            "q": "A covariance matrix is [[0.04,0.03],[0.03,0.01]]. Is it a valid covariance matrix?",
            "a": "Its determinant is 0.04(0.01)−0.03²=−0.0005, so it has a negative eigenvalue and is not positive semidefinite. The implied correlation would be 1.5, which is impossible. At least one input or estimation step is inconsistent."
          }
        ],
        "exercises": [
          {
            "id": "port-ret-01",
            "level": "foundation",
            "q": "Weights are 0.25 and 0.75; expected returns are 4% and 8%. Find expected portfolio return.",
            "a": "0.25(4%)+0.75(8%)=7%.",
            "hints": [
              "Use the weighted sum of expected returns.",
              "Check that the weights sum to one.",
              "Compute each contribution before adding."
            ],
            "commonWrong": "Taking the unweighted average ignores the portfolio weights."
          },
          {
            "id": "port-ret-02",
            "level": "foundation",
            "q": "Explain why two assets with equal volatility need not contribute equal portfolio risk.",
            "a": "Their covariance with the rest of the portfolio can differ. Marginal variance contribution depends on (Σw)_i, not only on σ_i.",
            "hints": [
              "Look at the cross-covariance terms.",
              "Different correlations imply different marginal effects.",
              "Use the gradient of wᵀΣw."
            ],
            "commonWrong": "Equating standalone volatility with marginal portfolio risk ignores dependence."
          },
          {
            "id": "port-ret-03",
            "level": "interview",
            "q": "For equal weights, σ₁=σ₂=σ and correlation ρ, derive portfolio variance and evaluate it at ρ=0 and ρ=1.",
            "a": "Variance is (σ²/4)+(σ²/4)+2(1/4)ρσ²=σ²(1+ρ)/2. At ρ=0 it is σ²/2; at ρ=1 it is σ².",
            "hints": [
              "Substitute w=1/2 into the two-asset formula.",
              "Collect the variance and covariance terms.",
              "Interpret the two limiting dependence cases."
            ],
            "commonWrong": "Dropping the covariance term incorrectly predicts the same variance for every correlation."
          },
          {
            "id": "port-ret-04",
            "level": "interview",
            "q": "A three-asset covariance matrix has all positive diagonal entries and is symmetric, but one eigenvalue is −0.02. What does this imply and how should an analyst respond?",
            "a": "It is not positive semidefinite and cannot be a valid covariance matrix. Check data alignment, missing-value treatment and estimation; if regularising or projecting to the PSD cone, document the method and quantify the change.",
            "hints": [
              "Recall the quadratic-form condition for covariance matrices.",
              "A negative eigenvalue violates that condition.",
              "Do not silently clip it without checking the data."
            ],
            "commonWrong": "Positive diagonal entries alone do not guarantee a valid covariance matrix."
          },
          {
            "id": "port-ret-05",
            "level": "hard",
            "q": "Show that adding a zero-mean asset with zero covariance to an existing portfolio can reduce variance when its weight is funded by scaling the old portfolio, provided the new asset has positive variance.",
            "a": "If the old portfolio return is X with variance v and the independent zero-mean asset is Y with variance s², the new return is (1−a)X+aY. Its variance is (1−a)²v+a²s². For sufficiently small a>0, the derivative at a=0 is −2v<0 when v>0, so variance initially falls. This is a local statement under the stated independence and financing assumptions.",
            "hints": [
              "Write the new return as a combination.",
              "Use the zero covariance to simplify its variance.",
              "Differentiate at a=0."
            ],
            "commonWrong": "Claiming any new asset always reduces risk ignores covariance and the funding/weight constraint."
          },
          {
            "id": "port-ret-06",
            "level": "hard",
            "q": "Give a counterexample to the claim that adding more assets always reduces portfolio volatility.",
            "a": "Take n perfectly positively correlated assets with identical return X and weights summing to one. The portfolio return remains X, so volatility is unchanged regardless of n. If leverage or negative dependence is introduced, outcomes can differ, but asset count alone guarantees nothing.",
            "hints": [
              "Consider perfect positive correlation.",
              "Compute the weighted return directly.",
              "Compare the result as n changes."
            ],
            "commonWrong": "Counting holdings without considering their joint distribution confuses breadth with diversification."
          }
        ]
      },
      {
        "title": "Lesson 2. Mean–variance objectives and feasible portfolios",
        "time": "5 hours",
        "teach": [
          "Opening problem: explain why maximising estimated return minus a variance penalty can produce extreme weights even when the optimisation routine converges perfectly. The key is that an exact optimiser can solve a badly estimated objective exactly.",
          "A mean–variance objective can be written max_w μᵀw−(γ/2)wᵀΣw, with γ>0. Under a full-investment constraint 1ᵀw=1, the solution balances expected return and variance. A minimum-variance problem instead minimises wᵀΣw subject to 1ᵀw=1 and any additional feasible constraints; it does not require an expected-return estimate.",
          "For positive-definite Σ and only the budget constraint, the minimum-variance solution is w=Σ⁻¹1/(1ᵀΣ⁻¹1). This follows from the Lagrangian L=wᵀΣw−λ(1ᵀw−1), whose first-order condition is 2Σw−λ1=0. If Σ is singular, the inverse formula is unavailable and the problem needs a suitable constrained solver or a carefully defined pseudoinverse treatment.",
          "The efficient frontier is the set of feasible portfolios for which no other feasible portfolio has at least as much expected return and no more risk, with one inequality strict. Long-only, position-cap, sector and leverage constraints change the feasible set and can move the frontier. A solution on an unconstrained frontier may be infeasible in a real mandate.",
          "Failure case: unconstrained optimisation can produce large long and short positions that nearly cancel in net exposure while creating large gross exposure and sensitivity to estimation error. A solver's success flag confirms numerical convergence to its formulated problem, not economic suitability or robustness."
        ],
        "worked": [
          {
            "q": "For μ=(0.08,0.04), Σ=diag(0.04,0.01), γ=2 and w=(0.5,0.5), compute the objective.",
            "a": "μᵀw=0.06. The variance is 0.5²(0.04)+0.5²(0.01)=0.0125. Objective is 0.06−(2/2)(0.0125)=0.0475."
          },
          {
            "q": "For Σ=diag(0.04,0.01), find the full-investment minimum-variance weights.",
            "a": "Σ⁻¹1=(25,100). Normalising by 125 gives weights (0.2,0.8). Portfolio variance is 0.2²(0.04)+0.8²(0.01)=0.008, volatility about 8.94%."
          },
          {
            "q": "Why can the minimum-variance portfolio differ from the maximum-Sharpe portfolio?",
            "a": "Minimum variance depends on Σ and constraints only. A maximum-Sharpe objective also depends on expected excess returns and a risk-free-rate convention, so different μ estimates can change its solution."
          }
        ],
        "exercises": [
          {
            "id": "port-opt-01",
            "level": "foundation",
            "q": "State the full-investment constraint for n portfolio weights.",
            "a": "1ᵀw=Σᵢwᵢ=1.",
            "hints": [
              "Add all portfolio weights.",
              "The total allocated fraction is one.",
              "Write the sum in vector notation."
            ],
            "commonWrong": "Using Σwᵢ≤1 silently permits unallocated cash and changes the problem."
          },
          {
            "id": "port-opt-02",
            "level": "foundation",
            "q": "What changes when a long-only constraint wᵢ≥0 is added?",
            "a": "The feasible set is restricted to the simplex (together with the budget constraint); the optimum may move to a boundary and the unconstrained closed-form solution may no longer apply.",
            "hints": [
              "Describe the new feasible region.",
              "Consider a solution with a negative component.",
              "The optimum may lie on a boundary."
            ],
            "commonWrong": "The objective itself has not changed; feasibility has."
          },
          {
            "id": "port-opt-03",
            "level": "interview",
            "q": "Derive the unconstrained full-investment minimum-variance weights for positive-definite Σ.",
            "a": "Set ∇(wᵀΣw−λ(1ᵀw−1))=2Σw−λ1=0, so w=(λ/2)Σ⁻¹1. Enforcing 1ᵀw=1 gives λ/2=1/(1ᵀΣ⁻¹1), hence w=Σ⁻¹1/(1ᵀΣ⁻¹1).",
            "hints": [
              "Write the Lagrangian.",
              "Solve its stationarity condition for w.",
              "Use the budget constraint to determine the multiplier."
            ],
            "commonWrong": "Normalising Σ⁻¹1 is not valid if Σ is singular or the resulting solution violates additional constraints."
          },
          {
            "id": "port-opt-04",
            "level": "interview",
            "q": "A solver returns weights (1.4,−0.4). Does that solve a long-only portfolio problem?",
            "a": "No. It may solve an unconstrained full-investment problem, but it violates wᵢ≥0. The formulation and solver constraints must match the mandate.",
            "hints": [
              "Check the sum.",
              "Check each inequality constraint.",
              "A solver can only enforce constraints actually supplied."
            ],
            "commonWrong": "A weight sum of one is necessary but not sufficient for long-only feasibility."
          },
          {
            "id": "port-opt-05",
            "level": "hard",
            "q": "For a positive-definite covariance matrix, prove the full-investment minimum-variance solution is unique.",
            "a": "The Hessian of wᵀΣw is 2Σ, which is positive definite. Therefore the objective is strictly convex. The affine constraint set is convex, so any stationary feasible point is the unique global minimiser.",
            "hints": [
              "Inspect the Hessian.",
              "Use positive definiteness to establish strict convexity.",
              "Combine strict convexity with convex feasibility."
            ],
            "commonWrong": "A first-order condition alone does not prove uniqueness without convexity."
          },
          {
            "id": "port-opt-06",
            "level": "hard",
            "q": "Explain why a lower variance objective value does not necessarily imply a better portfolio under a mandate.",
            "a": "The mandate may include return, liquidity, leverage, concentration, turnover, drawdown or legal constraints absent from the objective. A mathematical optimum is conditional on the model and feasible set; omitted requirements invalidate the comparison.",
            "hints": [
              "List constraints not present in variance.",
              "Distinguish model objective from mandate.",
              "Think of feasibility and model misspecification."
            ],
            "commonWrong": "Optimising one scalar criterion does not establish overall suitability."
          }
        ]
      },
      {
        "title": "Lesson 3. Covariance estimation and estimation error",
        "time": "5 hours",
        "teach": [
          "Opening problem: there are more assets than observations. Explain why the sample covariance matrix is singular and why this matters for the inverse-covariance minimum-variance formula.",
          "For T aligned observations of an n-dimensional return vector, the sample covariance has rank at most min(n,T−1) after demeaning. If T≤n, it is necessarily singular. Even when T is only slightly larger than n, small eigenvalues can make the inverse unstable and amplify sampling noise.",
          "The sample covariance is an estimator, not the population matrix. In a Gaussian iid setting it has useful finite-sample properties, but financial returns may be heavy-tailed, serially dependent, heteroskedastic and subject to structural change. Annualising or pooling observations requires assumptions about the sampling frequency and dependence.",
          "Shrinkage forms Σ̂_shrink=(1−α)S+αF, where S is the sample covariance, F is a structured target and α∈[0,1]. The target might be a scaled identity or a factor-based covariance. Shrinkage trades some sample detail for lower estimation variance; it does not guarantee the target is correct or that the portfolio risk is unbiased.",
          "Failure case: selecting α, factor count or lookback window by whichever produces the best historical portfolio result creates another layer of selection bias. Compare estimators on held-out periods or synthetic data with known covariance, report sensitivity and avoid treating one realised sample as proof."
        ],
        "worked": [
          {
            "q": "A demeaned sample has T=40 observations and n=50 assets. What is the maximum possible rank of its sample covariance?",
            "a": "At most min(50,39)=39. It is singular because its rank is below 50."
          },
          {
            "q": "For S=[[4,2],[2,1]], find its determinant and explain the issue.",
            "a": "The determinant is 4(1)−2²=0. The matrix is singular; its two columns are linearly dependent and it cannot be inverted."
          },
          {
            "q": "A shrinkage estimator uses α=0.25, sample covariance S and target F. Write the estimator and interpret α.",
            "a": "Σ̂=0.75S+0.25F. One quarter of the matrix comes from the structured target; this reduces reliance on noisy sample-specific structure but introduces target assumptions."
          }
        ],
        "exercises": [
          {
            "id": "port-cov-01",
            "level": "foundation",
            "q": "Why does demeaning T observations limit the sample covariance rank to at most T−1?",
            "a": "The demeaned observation vectors sum to zero, so they are linearly dependent; their span has dimension at most T−1.",
            "hints": [
              "Write the demeaned vectors' sum.",
              "A nontrivial linear relation implies dependence.",
              "Rank cannot exceed the number of independent vectors."
            ],
            "commonWrong": "Using T as the maximum rank ignores the mean-estimation constraint."
          },
          {
            "id": "port-cov-02",
            "level": "foundation",
            "q": "What is the effect of α=0 and α=1 in a linear shrinkage estimator?",
            "a": "α=0 gives the sample covariance S; α=1 gives the target F.",
            "hints": [
              "Substitute each endpoint.",
              "Interpret the convex combination.",
              "Intermediate α blends the two."
            ],
            "commonWrong": "The shrinkage parameter is not a percentage of observations discarded."
          },
          {
            "id": "port-cov-03",
            "level": "interview",
            "q": "There are 80 assets and 60 daily observations. Can the demeaned sample covariance be inverted?",
            "a": "Its rank is at most 59, so it is singular as an 80×80 matrix. A regularised estimator, factor structure or lower-dimensional model is needed before an inverse-based calculation.",
            "hints": [
              "Calculate the rank bound T−1.",
              "Compare it with the matrix dimension.",
              "Then consider a stable alternative."
            ],
            "commonWrong": "More assets than observations cannot produce a full-rank demeaned sample covariance."
          },
          {
            "id": "port-cov-04",
            "level": "interview",
            "q": "Why can shrinkage improve out-of-sample risk even when it introduces bias?",
            "a": "Optimisation is sensitive to estimation variance, especially small noisy eigenvalues. Shrinkage can reduce variance enough that total estimation error and realised portfolio risk improve despite bias toward the target.",
            "hints": [
              "Separate bias from variance.",
              "Consider inversion and small eigenvalues.",
              "Judge on held-out data or known synthetic truth."
            ],
            "commonWrong": "An unbiased covariance estimate is not automatically the best input to a nonlinear optimiser."
          },
          {
            "id": "port-cov-05",
            "level": "hard",
            "q": "Construct a simple reason why a sample covariance matrix may be positive semidefinite but still be a poor optimiser input.",
            "a": "It is PSD by construction, but when T is near n it may have very small eigenvalues caused by sampling noise. Inverting them creates large exposures along poorly estimated directions; PSD is necessary for validity, not sufficient for stable estimation.",
            "hints": [
              "Distinguish validity from conditioning.",
              "Look at the eigenvalues.",
              "Explain what matrix inversion does to small eigenvalues."
            ],
            "commonWrong": "Positive semidefinite does not mean well-conditioned or statistically accurate."
          },
          {
            "id": "port-cov-06",
            "level": "hard",
            "q": "A researcher selects a covariance estimator by minimising realised variance on the same sample used to estimate it. Identify the bias and propose a better design.",
            "a": "This is in-sample selection and is optimistically biased. Predefine candidate estimators, fit on a training window, evaluate on later non-overlapping periods or synthetic draws from a known covariance, and repeat across regimes while reporting uncertainty.",
            "hints": [
              "Identify reuse of the evaluation sample.",
              "Explain why the selected minimum is optimistic.",
              "Separate estimation, selection and evaluation periods."
            ],
            "commonWrong": "A single in-sample comparison cannot measure out-of-sample robustness."
          }
        ]
      },
      {
        "title": "Lesson 4. Robust allocation, constraints and turnover",
        "time": "5 hours",
        "teach": [
          "Opening problem: two estimated return vectors differ by only 0.2 percentage points, yet an optimiser changes a portfolio from mostly one asset to mostly another. Explain why small forecast perturbations can create large weight changes.",
          "Expected returns are difficult to estimate. A mean–variance optimiser can magnify small errors because the solution depends on Σ⁻¹μ. If the estimated mean vector changes by δμ, the unconstrained weight change is proportional to Σ⁻¹δμ; poorly conditioned covariance matrices amplify the perturbation.",
          "Regularisation can penalise concentration or unstable weights. A quadratic penalty λ_w||w||², a turnover penalty based on ||w−w_prev||, and explicit bounds all change the objective or feasible set. The penalty must have a clear interpretation and scale; choosing it on the same evaluation sample creates selection bias.",
          "Robust optimisation represents uncertainty in inputs explicitly. One approach maximises the worst-case objective over a specified uncertainty set for μ or Σ. The result depends on the set's geometry and radius; a larger uncertainty set usually produces a more conservative solution. Bayesian or Black–Litterman-style approaches combine a prior with views, but require assumptions about the prior, view covariance and calibration.",
          "Failure case: a turnover penalty can make a portfolio appear stable while locking it into stale exposures after a genuine regime change. Robustness is not inertia. Evaluate how constraints behave under both noisy inputs and material changes in the data-generating process."
        ],
        "worked": [
          {
            "q": "A quadratic concentration penalty is λ||w||² with λ=0.5 and w=(0.6,0.8). Compute the penalty.",
            "a": "||w||²=0.36+0.64=1, so the penalty is 0.5. The weights are not being treated as a probability vector here; the calculation is simply the stated regulariser."
          },
          {
            "q": "A turnover penalty is c||w−w_prev||₁ with c=0.01, w=(0.6,0.4) and w_prev=(0.5,0.5). Compute it.",
            "a": "The absolute changes are 0.1 and 0.1; the L1 turnover is 0.2 and the penalty is 0.002."
          },
          {
            "q": "If Σ is fixed and positive definite, how does the unconstrained mean–variance solution respond to μ?",
            "a": "With budget constraint, w is affine in Σ⁻¹μ after accounting for the budget multiplier. Perturbations in μ are transformed by Σ⁻¹, so low-eigenvalue directions can create large weight changes."
          }
        ],
        "exercises": [
          {
            "id": "port-rob-01",
            "level": "foundation",
            "q": "What does a turnover penalty compare?",
            "a": "It penalises changes between new weights and previous weights, commonly through an L1 or L2 distance.",
            "hints": [
              "Identify the two weight vectors.",
              "Subtract before taking the norm.",
              "Interpret the result as portfolio change."
            ],
            "commonWrong": "Penalising ||w|| alone is a concentration penalty, not a turnover penalty."
          },
          {
            "id": "port-rob-02",
            "level": "foundation",
            "q": "What happens to a worst-case objective when the uncertainty set is enlarged, assuming the same maximisation problem?",
            "a": "The worst-case value cannot increase because the minimisation is taken over a larger set of possible inputs.",
            "hints": [
              "Compare the old and new feasible uncertainty sets.",
              "The old set is contained in the new one.",
              "A minimum over more possibilities is no larger."
            ],
            "commonWrong": "A larger uncertainty set does not make the worst-case objective more optimistic."
          },
          {
            "id": "port-rob-03",
            "level": "interview",
            "q": "Explain why a turnover penalty can reduce estimated trading cost but increase model risk.",
            "a": "It discourages weight changes and may reduce turnover, but can preserve stale exposures when the underlying regime or constraints change. Cost reduction must be assessed alongside tracking error, stress loss and responsiveness.",
            "hints": [
              "State what turnover penalty rewards.",
              "Consider a sudden change in expected returns or covariance.",
              "Explain the trade-off between stability and adaptation."
            ],
            "commonWrong": "Lower turnover is not synonymous with lower total risk."
          },
          {
            "id": "port-rob-04",
            "level": "interview",
            "q": "A covariance matrix has condition number 10⁶. Explain how this can affect unconstrained portfolio weights.",
            "a": "Small input or estimation perturbations along low-eigenvalue directions can be magnified by Σ⁻¹, producing large unstable weights. Regularisation and constraint sensitivity analysis are appropriate diagnostics.",
            "hints": [
              "Recall the eigenvalues of Σ.",
              "Inversion reciprocates eigenvalues.",
              "Connect the small eigenvalue to weight sensitivity."
            ],
            "commonWrong": "A large condition number is a property of the input problem, not proof that the solver has a coding bug."
          },
          {
            "id": "port-rob-05",
            "level": "hard",
            "q": "Give a counterexample showing that a larger turnover penalty need not reduce realised risk.",
            "a": "Suppose a portfolio holds an asset whose risk suddenly rises sharply. A strong penalty against changing weights keeps the old exposure; a lower penalty permits reducing it. Thus the stronger penalty can increase realised risk after a regime shift.",
            "hints": [
              "Use a regime change.",
              "Compare the old and revised covariance.",
              "Explain how the penalty constrains adaptation."
            ],
            "commonWrong": "Optimisation penalties improve only the objective they encode; they do not guarantee every omitted outcome improves."
          },
          {
            "id": "port-rob-06",
            "level": "hard",
            "q": "Explain why selecting a robust-optimisation uncertainty radius by maximising historical performance defeats part of its purpose.",
            "a": "It turns the radius into another tuned hyperparameter and selects for historical noise. Use a prespecified rationale, nested chronological validation or synthetic calibration, and report sensitivity to the radius.",
            "hints": [
              "Recognise hyperparameter selection.",
              "Explain the same-sample optimism.",
              "Design a validation method that separates tuning from evaluation."
            ],
            "commonWrong": "A worst-case formulation does not eliminate selection bias in how the uncertainty set is chosen."
          }
        ]
      },
      {
        "title": "Lesson 5. Portfolio risk measures and tail behaviour",
        "time": "5 hours",
        "teach": [
          "Opening problem: two portfolios have the same daily volatility, but one has rare severe losses. Explain why volatility alone cannot rank their tail risk.",
          "Volatility is the square root of variance and treats upside and downside deviations symmetrically. Value at Risk at confidence level α is a loss quantile: under a continuous loss distribution, P(L≤VaR_α)=α. Expected shortfall is the average loss conditional on being in the worst 1−α tail, with care required for atoms and discrete losses.",
          "For a normal loss with mean zero and standard deviation σ, VaR_α=σΦ⁻¹(α) and ES_α=σφ(Φ⁻¹(α))/(1−α). These formulas rely on normality and the chosen horizon. For heavy-tailed or skewed distributions, estimate tail measures with methods that reflect the distribution and quantify estimation uncertainty.",
          "Drawdown is path-dependent: it measures a fall from a previous running peak. Two return sequences with the same sample mean and variance can have different maximum drawdowns because order matters. Stress loss is the portfolio response to a specified scenario, not a probability statement unless the scenario itself is embedded in a probabilistic model.",
          "Failure case: scaling one-day VaR by √h assumes restrictive conditions such as independent increments and stable variance. Serial dependence, volatility clustering, jumps and regime changes invalidate naive scaling. Tail dependence can also make joint losses much larger than a Gaussian correlation model suggests."
        ],
        "worked": [
          {
            "q": "For zero-mean normal daily loss with σ=2%, compute 99% VaR using z=2.326.",
            "a": "VaR=2.326×2%=4.652%."
          },
          {
            "q": "For the same normal loss, compute 99% ES using φ(2.326)≈0.02665.",
            "a": "ES=0.02×0.02665/0.01≈5.33%. It exceeds VaR because it averages losses beyond the quantile."
          },
          {
            "q": "Returns are +10%, −10%, +10%, −10% in one sequence and −10%, +10%, −10%, +10% in another. Why can maximum drawdown differ?",
            "a": "The running peak and subsequent trough depend on ordering. Drawdown is path-dependent even when the multiset of returns, mean and variance are identical."
          }
        ],
        "exercises": [
          {
            "id": "port-risk-01",
            "level": "foundation",
            "q": "What does a 99% one-period VaR describe?",
            "a": "A loss threshold that is not exceeded in approximately 99% of periods under the model and estimation procedure; it does not describe the severity of losses beyond the threshold.",
            "hints": [
              "Interpret it as a quantile.",
              "Distinguish probability from tail severity.",
              "State that it is conditional on the model."
            ],
            "commonWrong": "VaR is not the maximum possible loss."
          },
          {
            "id": "port-risk-02",
            "level": "foundation",
            "q": "Why is expected shortfall at least as large as VaR for a nonnegative loss tail under the usual continuous definition?",
            "a": "It averages losses in the worst tail, all of which are at or beyond the VaR threshold, so the tail average cannot be below that threshold.",
            "hints": [
              "Identify the conditional tail event.",
              "Every loss in the event is at least the quantile.",
              "An average cannot be below all its values."
            ],
            "commonWrong": "ES is not the average loss over the entire sample."
          },
          {
            "id": "port-risk-03",
            "level": "interview",
            "q": "A normal model has daily σ=1.5%. Compute 95% VaR with z=1.645 and explain one omitted risk.",
            "a": "VaR=1.645×1.5%=2.4675%. It omits model misspecification, parameter uncertainty, jumps, volatility clustering and losses beyond the quantile.",
            "hints": [
              "Multiply the quantile by standard deviation.",
              "State the horizon and distribution.",
              "Identify what a quantile does not capture."
            ],
            "commonWrong": "A normal VaR does not guarantee that the empirical loss tail is normal."
          },
          {
            "id": "port-risk-04",
            "level": "interview",
            "q": "Why can two portfolios with equal volatility have different expected shortfall?",
            "a": "Variance depends on squared deviations around the mean, while ES depends on the far loss tail. Skewness, kurtosis and tail dependence can differ even when variances match.",
            "hints": [
              "Compare what each measure uses.",
              "Think of a distribution with rare extreme losses.",
              "Equal second moments do not imply equal distributions."
            ],
            "commonWrong": "Equal standard deviation does not imply equal quantiles or tail means."
          },
          {
            "id": "port-risk-05",
            "level": "hard",
            "q": "Explain why VaR can fail subadditivity for some distributions and why this matters for portfolio aggregation.",
            "a": "For distributions with discrete or sufficiently non-elliptical losses, the quantile of a sum can exceed the sum of individual quantiles. This means VaR can assign a larger risk to a diversified combination than the sum of standalone VaRs; ES has better coherence properties under standard conditions.",
            "hints": [
              "Define subadditivity.",
              "Look for a loss distribution with separated rare events.",
              "Contrast quantiles with tail averages."
            ],
            "commonWrong": "VaR is not universally subadditive; do not assume it is a coherent risk measure in every distribution."
          },
          {
            "id": "port-risk-06",
            "level": "hard",
            "q": "Construct a simple argument that a one-day square-root-of-time VaR scaling is not valid under volatility clustering.",
            "a": "If conditional variance changes over time and returns are serially dependent in magnitude, the h-day variance is not simply h times a constant one-day variance. The distribution of the sum depends on the volatility path and dependence, so √h scaling needs assumptions that fail under clustering.",
            "hints": [
              "Write the variance of a sum including covariance terms.",
              "Allow conditional variances to vary.",
              "Explain why a constant-variance iid approximation breaks."
            ],
            "commonWrong": "The square-root rule is not a universal unit conversion; it is a model-dependent approximation."
          }
        ]
      },
      {
        "title": "Lesson 6. Factor risk, stress testing and risk attribution",
        "time": "5 hours",
        "teach": [
          "Opening problem: a portfolio's total volatility is 10%, but its estimated factor exposures imply that 80% of variance is driven by one common factor. Explain what this tells you and what it does not tell you.",
          "A linear factor model writes returns as r=Bf+ε, where B contains factor loadings, f is a vector of factor returns and ε is residual return. If factors and residuals are uncorrelated, portfolio variance decomposes as wᵀBΣ_fBᵀw+wᵀΣ_εw. If they are correlated, cross terms must be included; omitting them breaks the decomposition.",
          "Marginal contribution to variance for asset i is 2(Σw)_i under the unnormalised variance objective; component contribution to variance is w_i(Σw)_i and the components sum to wᵀΣw. For volatility, the marginal contribution is (Σw)_i/σ_p and component contribution is w_i(Σw)_i/σ_p. These are local decompositions under the chosen covariance estimate, not causal explanations.",
          "Stress testing applies coherent shocks to risk factors, curves, spreads, volatility surfaces or liquidity assumptions and revalues the portfolio. Historical scenarios and hypothetical scenarios answer different questions. A scenario loss is conditional on the shock definition; it is not a forecast probability. Reverse stress asks what conditions would produce a specified loss threshold.",
          "Failure case: factor labels can create false confidence. An omitted factor, unstable loading, correlated residual or nonlinear exposure can make the decomposition misleading. Re-estimate across windows, inspect residual dependence, use nonlinear repricing where needed and report unexplained risk."
        ],
        "worked": [
          {
            "q": "For w=(0.5,0.5) and Σ=[[0.04,0.01],[0.01,0.09]], compute each component contribution to variance.",
            "a": "Σw=(0.025,0.05). Contributions are 0.5(0.025)=0.0125 and 0.5(0.05)=0.025. They sum to 0.0375, which equals wᵀΣw."
          },
          {
            "q": "A one-factor model has factor variance 0.04, loadings (1,0.5), residual variances (0.01,0.02), zero residual covariance and no factor-residual correlation. For w=(0.5,0.5), compute total variance.",
            "a": "Portfolio factor loading is 0.5(1)+0.5(0.5)=0.75, so factor variance contribution is 0.75²(0.04)=0.0225. Residual contribution is 0.5²(0.01)+0.5²(0.02)=0.0075. Total is 0.03."
          },
          {
            "q": "A stress scenario shocks a factor by −3 standard deviations. Is the resulting loss a 0.13% probability forecast?",
            "a": "No. The scenario is a conditional sensitivity calculation. Interpreting it as a probability requires a valid distributional model and assumptions about the factor's tail behaviour and joint dependence."
          }
        ],
        "exercises": [
          {
            "id": "port-fact-01",
            "level": "foundation",
            "q": "What are B, f and ε in r=Bf+ε?",
            "a": "B is the factor-loading matrix, f the vector of factor returns and ε the asset-specific residual vector.",
            "hints": [
              "Identify exposures.",
              "Identify common factor outcomes.",
              "Identify the unexplained residual."
            ],
            "commonWrong": "Factor loadings are not factor returns."
          },
          {
            "id": "port-fact-02",
            "level": "foundation",
            "q": "What condition permits factor and residual variances to be added without cross terms?",
            "a": "Factor returns and residuals must be uncorrelated (in addition to the covariance matrices being defined).",
            "hints": [
              "Expand Cov(Bf+ε).",
              "Look for cross-covariance terms.",
              "State when they vanish."
            ],
            "commonWrong": "Independence is stronger than necessary; zero cross-covariance is sufficient for this variance decomposition."
          },
          {
            "id": "port-fact-03",
            "level": "interview",
            "q": "Show that component contributions wᵢ(Σw)ᵢ sum to portfolio variance.",
            "a": "Summing gives Σᵢwᵢ(Σw)ᵢ=wᵀΣw by the definition of matrix multiplication.",
            "hints": [
              "Write the sum in vector notation.",
              "Recognise the dot product.",
              "Compare it with the portfolio variance formula."
            ],
            "commonWrong": "Summing only diagonal terms ignores covariance contributions."
          },
          {
            "id": "port-fact-04",
            "level": "interview",
            "q": "A factor model explains 95% of sample variance. Give two reasons not to conclude that 95% of future risk is explained.",
            "a": "The factor structure/loadings may change; residuals may be serially dependent or correlated; the sample may omit stress regimes; nonlinear exposures may be missed. In-sample explained variance is not a future guarantee.",
            "hints": [
              "Distinguish in-sample fit from future behaviour.",
              "Consider regime and model instability.",
              "Inspect residual assumptions."
            ],
            "commonWrong": "A high historical R² does not certify the factor model under distribution shift."
          },
          {
            "id": "port-fact-05",
            "level": "hard",
            "q": "Prove the volatility component contributions sum to portfolio volatility when σ_p>0.",
            "a": "The component contribution for asset i is w_i(Σw)_i/σ_p. Summing over i gives wᵀΣw/σ_p=σ_p²/σ_p=σ_p.",
            "hints": [
              "Start from the definition of each component.",
              "Sum using vector notation.",
              "Use σ_p²=wᵀΣw."
            ],
            "commonWrong": "Variance contributions and volatility contributions have different units and denominators."
          },
          {
            "id": "port-fact-06",
            "level": "hard",
            "q": "A portfolio has low estimated factor risk but large nonlinear option exposure. Explain why linear factor attribution may fail and propose a validation.",
            "a": "A linear factor approximation captures local first-order exposures but can miss gamma, volatility-surface curvature, jumps and cross-greeks. Revalue under finite scenario shocks, compare with the linear approximation, and report residual/nonlinear P&L separately.",
            "hints": [
              "Identify the local linear assumption.",
              "Consider curvature and interaction terms.",
              "Compare full repricing with the linear approximation."
            ],
            "commonWrong": "A low linear factor exposure does not imply low nonlinear scenario risk."
          }
        ]
      }
    ],
    "project": {
      "title": "Portfolio estimation and risk audit",
      "time": "6–8 hours",
      "brief": "Use a synthetic multivariate return model with known parameters to compare portfolio formulations, estimation choices and risk summaries. The project is an audit of model sensitivity, not a real allocation exercise.",
      "tasks": [
        "Derive the portfolio mean and variance from a supplied weight vector and covariance matrix; verify symmetry and positive semidefiniteness.",
        "Compute unconstrained and long-only minimum-variance solutions, checking every constraint and reporting when a solver's assumptions fail.",
        "Estimate covariance from finite synthetic samples; compare sample covariance, a shrinkage estimator and a factor-based estimate on independent holdout samples.",
        "Perturb expected returns, covariance estimates, constraints and turnover penalties; document weight sensitivity rather than reporting one preferred allocation.",
        "Compare volatility, VaR, expected shortfall, drawdown and at least two hypothetical stress scenarios; state which assumptions each measure requires.",
        "Decompose variance into asset and factor contributions, reconcile the sums and discuss unexplained or nonlinear risk."
      ],
      "check": "The report must distinguish population truth from estimated inputs, in-sample fit from held-out evaluation, and conditional stress losses from probabilistic forecasts. It must include constraint checks, a reproducibility record and sensitivity analysis. A single set of weights without these checks is incomplete."
    },
    "checkpoint": {
      "title": "Portfolio optimisation and risk checkpoint",
      "questions": [
        {
          "q": "Write the expected return and variance of a portfolio with weights w.",
          "a": "E[r_p]=wᵀμ and Var(r_p)=wᵀΣw."
        },
        {
          "q": "What condition must a covariance matrix satisfy?",
          "a": "It must be symmetric positive semidefinite."
        },
        {
          "q": "State the unconstrained full-investment minimum-variance solution for positive-definite Σ.",
          "a": "w=Σ⁻¹1/(1ᵀΣ⁻¹1)."
        },
        {
          "q": "Why can a covariance matrix be singular when assets outnumber observations?",
          "a": "Its demeaned sample rank is at most T−1, below the number of assets when T≤n."
        },
        {
          "q": "What is the purpose of covariance shrinkage?",
          "a": "To trade some sample-specific detail for lower estimation variance using a structured target."
        },
        {
          "q": "Why can an optimiser amplify expected-return error?",
          "a": "Its weights depend on transformed estimates such as Σ⁻¹μ, so poorly conditioned directions magnify perturbations."
        },
        {
          "q": "What does expected shortfall measure?",
          "a": "The average loss in the worst tail beyond the selected VaR quantile, under the stated loss distribution."
        },
        {
          "q": "Why is maximum drawdown path-dependent?",
          "a": "It depends on the ordering of returns and the running wealth peak, not only on the return distribution's moments."
        },
        {
          "q": "What do component variance contributions sum to?",
          "a": "They sum to wᵀΣw, the total portfolio variance."
        },
        {
          "q": "What is the difference between a stress loss and a probabilistic forecast?",
          "a": "A stress loss is conditional on a specified scenario; a probabilistic forecast requires a model for the scenario's probability."
        }
      ]
    }
  }
};
