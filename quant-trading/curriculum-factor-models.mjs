// Finance-specific factor research. General statistics, regression, linear algebra and portfolio foundations remain in their canonical courses.
// Synthetic educational examples only; no live trading recommendations.
export const QUANT_CURRICULUM_FACTOR_MODELS = {
  "factor-models-alpha": {
    "title": "Factor Models and Systematic Research",
    "level": "Advanced undergraduate; requires probability, statistics, linear algebra, regression and time-series foundations",
    "hours": "About 30 hours across 6 lessons, a research-audit project and a checkpoint",
    "intro": "This course develops the empirical logic of systematic factor research: how factors are defined, signals are constructed from point-in-time data, predictive relationships are evaluated, factor exposures are separated from residual returns, and research claims are tested without confusing fit, statistical significance and economic validity. It builds on the existing Statistics, Econometrics and Portfolio Risk courses rather than repeating their general foundations. All examples are synthetic and educational.",
    "outcomes": [
      "Specify traded and latent factor models, their assumptions and identification limits.",
      "Construct cross-sectional characteristics using point-in-time information and explicit portfolio rules.",
      "Evaluate signals with information coefficients, portfolio sorts, decay and dependence-aware uncertainty.",
      "Estimate time-series and Fama–MacBeth regressions and interpret alpha cautiously.",
      "Understand neutralisation, signal combination, multiple testing and factor instability.",
      "Design reproducible chronological validation and falsification tests for systematic research."
    ],
    "lessons": [
      {
        "title": "Lesson 1. Factor models: common structure, identification and risk premia",
        "time": "5 hours",
        "teach": [
          "Write rᵢₜ=αᵢ+βᵢᵀfₜ+εᵢₜ. Distinguish a statistical factor (a dimension that explains covariance) from an economically interpreted factor (a portfolio return or state variable). Identification requires a normalization: without scale and rotation restrictions, latent factors and loadings are not unique. A factor model is a conditional description, not by itself a causal explanation.",
          "Factor returns, loadings and residuals must be timestamp-aligned. If factors are correlated, their covariance matrix—not separate variances—determines common risk. A residual is not automatically idiosyncratic in a stable sense: omitted common drivers, stale prices and asynchronous observations can create residual dependence.",
          "CAPM, APT and traded-factor models answer related but distinct questions. CAPM imposes a market factor and equilibrium restrictions; APT motivates linear pricing under no-arbitrage assumptions; empirical multi-factor models describe return co-movement and may be useful benchmarks without proving a unique economic mechanism.",
          "Scale and sign conventions must be fixed before comparing loadings. For latent factors, rotations can produce observationally equivalent representations. For traded factors, portfolio construction and rebalancing rules define the factor return; changing those rules changes the object being estimated.",
          "Failure case: a high R² is not proof that the factors are correctly identified, stable or priced. Inspect residual structure, factor correlations, loading stability and the economic meaning of the construction."
        ],
        "worked": [
          {
            "id": "factor-1-worked-1",
            "level": "foundation",
            "q": "Two assets follow rᵢ=βᵢf+εᵢ. Let Var(f)=4, βA=1.2, βB=−0.5, Var(εA)=0.36 and Var(εB)=0.25. Assume residuals are mutually uncorrelated and independent of f. Compute both variances and their covariance.",
            "a": "Var(A)=1.2²(4)+0.36=6.12. Var(B)=(−0.5)²(4)+0.25=1.25. Cov(A,B)=1.2(−0.5)(4)=−2.4. The common factor creates negative covariance because the loadings have opposite signs; residual variances add only to the individual variances.",
            "hints": [
              "Write the two returns as βf+ε and list the covariance assumptions.",
              "For each asset use β²Var(f)+Var(ε).",
              "For cross-asset covariance retain only terms that are not zero under the assumptions."
            ],
            "commonWrong": "Adding both residual variances to Cov(A,B) is incorrect when the residuals are uncorrelated."
          },
          {
            "id": "factor-1-worked-2",
            "level": "interview",
            "q": "Let Σf=[[4,1],[1,9]] and β=(1,0.5)′. Compute the factor-driven variance β′Σfβ, identify the covariance contribution, and compare it with the diagonal-only result.",
            "a": "Σfβ=(4.5,5.5)′, so β′Σfβ=4.5+2.75=7.25. The covariance contribution is 2β₁β₂Cov(f₁,f₂)=1. The diagonal-only result is 4+2.25=6.25, understating variance by 1.",
            "hints": [
              "Multiply the covariance matrix by β before taking the outer product.",
              "Alternatively expand β₁²σ₁²+β₂²σ₂²+2β₁β₂σ₁₂.",
              "Compare with the result obtained by setting the off-diagonal terms to zero."
            ],
            "commonWrong": "The off-diagonal covariance appears twice in the quadratic form; omitting it changes the risk estimate."
          },
          {
            "id": "factor-1-worked-3",
            "level": "hard",
            "q": "A one-factor latent model is written r=βf+ε. Show algebraically how replacing f by cf and β by β/c leaves fitted returns unchanged for any nonzero c. What does this imply for interpreting the numerical scale of a latent loading?",
            "a": "β* f*=(β/c)(cf)=βf. Thus the fitted common component is unchanged. Without a scale normalisation, the numerical scale of f and β separately is arbitrary; only their product and appropriately identified model implications are invariant.",
            "hints": [
              "Write the transformed factor and loading explicitly.",
              "Multiply the transformed quantities.",
              "Distinguish a parameterisation change from a change in fitted values."
            ],
            "commonWrong": "An unchanged fitted return does not mean the latent factor scale is empirically identified."
          }
        ],
        "exercises": [
          {
            "id": "factor-1-exercise-1",
            "level": "foundation",
            "q": "Two assets share a factor with variance 4. Asset A has loading 1.4 and residual variance 0.36; B has loading 0.8 and residual variance 0.25. Residuals are mutually uncorrelated and independent of the factor. Find both total variances and Cov(A,B).",
            "a": "Var(A)=1.4²·4+0.36=8.20; Var(B)=0.8²·4+0.25=2.81. Cov(A,B)=1.4·0.8·4=4.48. The common factor creates cross-asset covariance; residual variances contribute only to own variances under the stated assumptions.",
            "hints": [
              "Write each return as βf+ε and separate common from asset-specific terms.",
              "Use β²Var(f)+Var(ε) for each variance and βAβBVar(f) for covariance.",
              "State why residual covariance contributes zero here."
            ],
            "commonWrong": "Do not add residual variances to cross-asset covariance."
          },
          {
            "id": "factor-1-exercise-2",
            "level": "interview",
            "q": "If f is multiplied by 10 and β divided by 10, what happens to βf?",
            "a": "Nothing; the fitted contribution is unchanged, illustrating scale indeterminacy for latent factors.",
            "hints": [
              "Write the product.",
              "Apply the two transformations.",
              "The scale cancels."
            ],
            "commonWrong": "A latent factor's numerical scale is not intrinsically identified."
          },
          {
            "id": "factor-1-exercise-3",
            "level": "foundation",
            "q": "Two factors have variances 1 and 4 and covariance 0.6. An asset has loadings (1,−1) and residual variance 0.5, independent of the factors. Find total variance and the error from ignoring factor covariance.",
            "a": "β′Σβ=1+4−2(0.6)=3.8; total variance is 4.3. Ignoring covariance gives 1+4+0.5=5.5, an overstatement of 1.2. The cross term is 2β₁β₂Cov(f₁,f₂).",
            "hints": [
              "Use β′Σβ+σ²ε.",
              "Expand both off-diagonal terms.",
              "Compare with the diagonal-only calculation."
            ],
            "commonWrong": "The sign of the covariance contribution depends on both factor covariance and the product of loadings."
          },
          {
            "id": "factor-1-exercise-4",
            "level": "interview",
            "q": "A two-factor model has B=(1,0.5) and factor covariance [[4,1],[1,9]]. Compute factor variance for one asset.",
            "a": "β'Σfβ = 4 + 1 + 2.25 = 7.25.",
            "hints": [
              "Compute Σfβ first.",
              "Multiply by β'.",
              "Include both off-diagonal covariance terms."
            ],
            "commonWrong": "A covariance matrix is not generally diagonal."
          },
          {
            "id": "factor-1-exercise-5",
            "level": "hard",
            "q": "Two latent-factor decompositions produce the same fitted covariance matrix, but one reports loadings B and factor covariance Σ while the other reports B*=BA⁻¹ and Σ*=AΣA′ for invertible A. Verify that B*Σ*B*′=BΣB′ and explain why the individual latent factors are not uniquely identified.",
            "a": "B*Σ*B*′=BA⁻¹(AΣA′)(A⁻¹)′B′=BΣB′ because A⁻¹A=I and A′(A⁻¹)′=I. The fitted covariance is invariant, but the factor coordinates and loadings change. Economic interpretation requires normalisations or identifying restrictions beyond covariance fit.",
            "hints": [
              "Substitute B*, Σ* and B*′ into the transformed covariance.",
              "Cancel adjacent inverse matrices carefully.",
              "Separate invariant fitted covariance from factor-coordinate interpretation."
            ],
            "commonWrong": "Equal fitted covariance does not identify a unique latent factor basis."
          },
          {
            "id": "factor-1-exercise-6",
            "level": "hard",
            "q": "Suppose a two-factor model has residual covariance matrix with nonzero off-diagonal entries. Which part of the usual diagonal-specific-risk interpretation fails, and how does the full return covariance decompose?",
            "a": "The residuals are not cross-sectionally independent, so residual risk is not purely asset-specific. The full covariance is BΣfB′+Σε (assuming residuals are uncorrelated with factors); off-diagonal entries of Σε contribute to cross-asset covariance. Ignoring them understates or misattributes shared residual structure.",
            "hints": [
              "Write the matrix covariance decomposition.",
              "Identify which assumptions set cross-residual covariances to zero.",
              "Explain how nonzero off-diagonal Σε changes the interpretation."
            ],
            "commonWrong": "A factor model does not imply residual cross-sectional independence unless it is assumed or established."
          },
          {
            "id": "factor-1-exercise-7",
            "level": "hard",
            "q": "Distinguish CAPM from an empirical multi-factor model.",
            "a": "CAPM imposes a market-factor equilibrium relation; an empirical multi-factor model describes co-movement using a chosen set of factors without automatically proving an equilibrium mechanism.",
            "hints": [
              "Identify the CAPM restriction.",
              "Compare it with descriptive factor construction.",
              "State assumptions and interpretation separately."
            ],
            "commonWrong": "Empirical fit is not proof of an equilibrium pricing theory."
          },
          {
            "id": "factor-1-exercise-8",
            "level": "hard",
            "q": "A factor model has high R² but unstable loadings across subperiods. What is the right interpretation?",
            "a": "The model explains sample variation but its exposure estimates are unstable; investigate regimes, specification and residuals before claiming robust structure.",
            "hints": [
              "Separate fit from stability.",
              "Compare loadings by window.",
              "Report instability as model uncertainty."
            ],
            "commonWrong": "High R² does not certify stable factors."
          }
        ]
      },
      {
        "title": "Lesson 2. Cross-sectional factor construction and point-in-time data",
        "time": "5 hours",
        "teach": [
          "An asset characteristic becomes a research signal only after its definition, timestamp, universe and transformation are specified. A characteristic measured at date t may not be usable until its publication time. Store both observation date and availability date; apply the signal only after it enters the information set.",
          "Cross-sectional ranks, z-scores and robust transforms make units more comparable, but they change interpretation. Winsorisation limits extreme influence; sector or industry demeaning removes selected common variation. Every transform is a modelling choice that must be fixed before evaluation.",
          "Portfolio sorts group assets by signal quantiles and compare subsequent returns. A long-short spread is a descriptive portfolio return, not automatically alpha. Equal-weight and value-weight constructions answer different questions; membership, delisting returns, corporate actions and missing observations can materially alter results.",
          "Momentum, value, carry, quality and reversal are families of hypotheses, not universally valid predictors. Define each signal precisely, specify horizon and direction, and avoid selecting a variant after inspecting the test period.",
          "Failure case: survivorship bias, look-ahead, stale fundamentals, universe changes and revised data can create apparent predictability. A correct backtest uses point-in-time membership and point-in-time feature availability."
        ],
        "worked": [
          {
            "id": "factor-2-worked-1",
            "level": "foundation",
            "q": "Three assets have returns (1%,0%,−1%). Compare the equal-weight portfolio with weights (0.8,0.1,0.1). Verify that weights sum to one and explain why the two portfolio returns differ.",
            "a": "Equal weights give (1+0−1)/3=0%. The second weights sum to 1 and give 0.8(1%)+0.1(0%)+0.1(−1%)=0.7%. The difference comes from assigning most weight to the positive-return asset; this is a mechanical weighting illustration, not evidence that the weights could have been chosen ex ante.",
            "hints": [
              "Check the weight sum before computing a portfolio return.",
              "Take the weighted sum of asset returns.",
              "Separate arithmetic from the question of whether weights were knowable before returns occurred."
            ],
            "commonWrong": "Do not treat weights chosen after observing returns as a valid historical portfolio construction."
          },
          {
            "id": "factor-2-worked-2",
            "level": "interview",
            "q": "A characteristic describes quarter-end fundamentals on 31 March but is first released 45 days later. A portfolio is formed at the 31 March close. Can the characteristic be used? What if the portfolio is formed after the actual release time?",
            "a": "It cannot be used for the 31 March-close portfolio because it was not yet public. It may be used only after the actual release is available and processed, subject to realistic timestamp and execution conventions. The reference date is not the availability date.",
            "hints": [
              "Identify the portfolio decision timestamp.",
              "Add the publication delay to the reference date and compare timestamps.",
              "Account for any processing or market-close cutoff between publication and use."
            ],
            "commonWrong": "Backdating a value to its reference period creates look-ahead bias."
          },
          {
            "id": "factor-2-worked-3",
            "level": "hard",
            "q": "Signal values are (1,2,9). Compute the population mean, variance and standard deviation, then the z-score of 9. Explain the effect of replacing the largest observation with 90.",
            "a": "Mean=4. Squared deviations are 9,4,25, so population variance=38/3≈12.667 and SD≈3.559. The z-score of 9 is 5/3.559≈1.405. Replacing 9 by 90 changes the mean, variance and all z-scores, while the rank ordering remains unchanged. This illustrates magnitude sensitivity, not a reason by itself to remove an observation.",
            "hints": [
              "Compute the mean and squared deviations.",
              "Use n in the population variance denominator.",
              "Recompute conceptually: z-scores depend on the entire cross-section, ranks depend only on order."
            ],
            "commonWrong": "Do not assume standardisation neutralises outliers; it can propagate an extreme value's influence to every z-score."
          }
        ],
        "exercises": [
          {
            "id": "factor-2-exercise-1",
            "level": "foundation",
            "q": "A feature refers to 31 March, was first published on 10 May at 18:00 UTC, and revised on 20 May. A research decision is made on 15 May at 16:00 UTC. Which vintage is available, and what timestamps must a valid historical dataset retain?",
            "a": "Only the first-release value is available on 15 May; the 20 May revision is not. Retain the reference period, actual availability/publication timestamp, vintage or revision timestamp, and source. A revised-only field backdated to 31 March creates look-ahead/revision bias.",
            "hints": [
              "Separate the period described from the time it became knowable.",
              "Compare publication times with the decision timestamp.",
              "Explain why a backdated revision is not point-in-time data."
            ],
            "commonWrong": "The reference date does not determine availability."
          },
          {
            "id": "factor-2-exercise-2",
            "level": "interview",
            "q": "A historical equity universe contains 120 firms at the start of a year. Twelve later delist, and their final returns are missing from the vendor's current snapshot. Explain the direction of survivorship bias if the researcher drops them, and specify the minimum point-in-time universe information needed to avoid it.",
            "a": "Dropping delisted firms conditions the sample on survival and can overstate historical performance if delistings are associated with poor outcomes. Preserve dated membership, entry/exit events, delisting dates and delisting-return treatment, with source vintages and availability timestamps. The exact bias magnitude depends on the omitted outcomes and portfolio rule.",
            "hints": [
              "Compare the target historical universe with the surviving snapshot.",
              "Explain why survival is related to the outcome being measured.",
              "List membership and delisting records needed at each date."
            ],
            "commonWrong": "A present-day constituent list is not a valid historical universe."
          },
          {
            "id": "factor-2-exercise-3",
            "level": "foundation",
            "q": "Signal values are 2, 4, 4, 6 and 14. Compute the population mean, variance, standard deviation and z-score of 14. Explain why that z-score alone does not determine whether to winsorise the value.",
            "a": "Mean=6. Squared deviations sum to 88, so population variance=88/5=17.6 and SD≈4.195. The z-score of 14 is 8/√17.6≈1.907. Winsorisation requires a prespecified data-quality or estimand rationale, not a threshold selected after observing outcomes.",
            "hints": [
              "Compute the mean first.",
              "Divide squared deviations by five.",
              "Standardise 14 and distinguish a descriptive transform from a cleaning rule."
            ],
            "commonWrong": "Do not use n−1 for the explicitly requested population variance."
          },
          {
            "id": "factor-2-exercise-4",
            "level": "interview",
            "q": "Why can sector demeaning change the meaning of a signal?",
            "a": "It removes the within-date sector mean, retaining relative differences within sectors rather than the original level and between-sector variation.",
            "hints": [
              "Write xᵢ−mean_sector(x).",
              "Identify which variation disappears.",
              "Interpret the transformed signal conditionally."
            ],
            "commonWrong": "Demeaning is not a neutral cosmetic operation."
          },
          {
            "id": "factor-2-exercise-5",
            "level": "hard",
            "q": "An equal-weight portfolio has returns 1%, 0% and −1%; a value-weight portfolio has weights 0.8, 0.1, 0.1. Compute both returns.",
            "a": "Equal-weight return is 0%; value-weight return is 0.8%−0.1%=0.7%.",
            "hints": [
              "Apply each weighting scheme.",
              "Check weights sum to one.",
              "Compare constituent influence."
            ],
            "commonWrong": "Weighting conventions materially change the factor return."
          },
          {
            "id": "factor-2-exercise-6",
            "level": "hard",
            "q": "Why is a rank transform less sensitive to extreme magnitude than a raw z-score?",
            "a": "Ranks depend on ordering rather than distance, so an extreme value cannot dominate through its magnitude, though it can still affect ordering and ties.",
            "hints": [
              "Compare rank with standardisation.",
              "Change the largest value while preserving order.",
              "Ranks remain unchanged absent order changes."
            ],
            "commonWrong": "Rank transforms do not eliminate every data-quality issue."
          },
          {
            "id": "factor-2-exercise-7",
            "level": "hard",
            "q": "A macro characteristic for month t is revised twice after its first release. A backtest uses the latest revised series for every historical month and reports a stronger signal than a first-release-only version. Identify the bias, explain why the comparison is informative, and specify a valid data-vintage test.",
            "a": "The latest-vintage series introduces revision/look-ahead bias because later information is assigned to earlier decision dates. The stronger result is evidence that revisions may materially affect the apparent relationship, not proof of predictability. Rebuild each date's feature from the vintage actually available then, preserve release/revision timestamps, and compare results under a prespecified point-in-time protocol.",
            "hints": [
              "Distinguish first release from later revisions.",
              "Identify which information was unavailable at the historical decision date.",
              "Describe a vintage-aware reconstruction and a fair comparison."
            ],
            "commonWrong": "A stronger result from revised data may reflect hindsight rather than a better historical signal."
          },
          {
            "id": "factor-2-exercise-8",
            "level": "hard",
            "q": "A signal sort has 10 portfolios but the top decile contains only 4 assets after missing-data filtering. What should be reported?",
            "a": "The realised constituent count, missing-data policy, concentration and uncertainty; a nominal decile label does not ensure adequate breadth.",
            "hints": [
              "Inspect post-filter membership.",
              "Check concentration and weights.",
              "Report the actual portfolio construction."
            ],
            "commonWrong": "Quantile labels do not guarantee balanced or diversified portfolios."
          }
        ]
      },
      {
        "title": "Lesson 3. Signal evaluation: IC, sorts, decay and uncertainty",
        "time": "5 hours",
        "teach": [
          "The information coefficient (IC) is a cross-sectional association, often a rank correlation, between signal values at t and subsequent returns over a defined horizon. State the universe, weighting, horizon, missing-data policy and whether the statistic is Pearson or rank-based.",
          "Quantile portfolios reveal nonlinearity and concentration that a single correlation can hide. A monotonic sequence is stronger descriptive evidence than one extreme bucket, but repeated sorting over many definitions introduces selection bias. Report the full profile and uncertainty rather than only the best spread.",
          "Signal decay studies compare predictive association across future horizons. Overlapping holding periods induce serial dependence; ordinary independent-observation standard errors are then inappropriate. Use dependence-aware inference and explain the effective sample limitations.",
          "Turnover connects signal changes to trading frictions. Gross spread or IC is not net performance. Costs should be measured under an explicit synthetic or empirically justified model and stress-tested; avoid treating a single assumed cost as known.",
          "Failure case: annualising a noisy IC or multiplying by square-root breadth assumes stable, independent opportunities and a valid mapping from forecasts to positions. Correlated names, common shocks, capacity and costs reduce effective breadth."
        ],
        "worked": [
          {
            "id": "factor-3-worked-1",
            "level": "foundation",
            "q": "Four monthly IC estimates are 0.10, 0.04, −0.02 and 0.08. Compute the mean, sample standard deviation and naive iid t-statistic. State the assumption behind the last quantity.",
            "a": "Mean=0.05. Squared deviations sum to 0.0084, so sample variance=0.0084/3=0.0028 and s≈0.0529. The naive t-statistic is 0.05/(0.0529/2)≈1.89. This uses an iid standard error; serial dependence or overlapping horizons would invalidate that calculation.",
            "hints": [
              "Compute the arithmetic mean first.",
              "Use n−1 for the sample variance and take its square root.",
              "Only then compute mean divided by s/√n, stating the iid assumption."
            ],
            "commonWrong": "The mean alone is not a t-statistic; uncertainty and dependence assumptions matter."
          },
          {
            "id": "factor-3-worked-2",
            "level": "interview",
            "q": "A hypothetical signal portfolio has gross spread 80 basis points and estimated total implementation cost 95 basis points over the same horizon. Compute net spread and explain what further information is needed before interpreting it.",
            "a": "Net spread=80−95=−15 basis points under the stated cost estimate. Interpretation still depends on whether the cost estimate includes spread, fees, impact, borrow and delay; whether it is applied to the same turnover and horizon; and on uncertainty in both gross returns and costs.",
            "hints": [
              "Confirm gross return and cost use the same units and horizon.",
              "Subtract costs from gross spread.",
              "Audit what is included in the cost estimate and how uncertain it is."
            ],
            "commonWrong": "A cost-adjusted result is only as credible as the cost model and consistent units."
          },
          {
            "id": "factor-3-worked-3",
            "level": "hard",
            "q": "A signal's measured IC is 0.06 at a one-month horizon and 0.02 at a three-month horizon. Compute the absolute and proportional decline. Why is this not enough to establish a decay law?",
            "a": "The absolute decline is 0.04. Relative to the one-month value, the decline is (0.06−0.02)/0.06=2/3, or about 66.7%. Two horizon estimates do not establish a functional decay shape; their uncertainty, overlapping outcomes, sample construction and multiple horizon selection must also be assessed.",
            "hints": [
              "Compute the difference in IC points.",
              "Divide the decline by the initial IC for the proportional change.",
              "Distinguish two point estimates from an estimated time-decay function."
            ],
            "commonWrong": "Do not infer smooth exponential decay from only two noisy horizon estimates."
          }
        ],
        "exercises": [
          {
            "id": "factor-3-exercise-1",
            "level": "foundation",
            "q": "Four monthly ICs are 0.06, 0.02, −0.01 and 0.05. Compute the mean, sample standard deviation and naive iid t-statistic. Why may the t-statistic be invalid for overlapping return horizons?",
            "a": "Mean=0.03. Squared deviations sum to 0.003; sample variance=0.001, so s≈0.03162. Naive t=0.03/(0.03162/2)≈1.90. Overlapping horizons induce dependence, invalidating the iid standard error and overstating effective sample size.",
            "hints": [
              "Compute mean and sample SD using n−1.",
              "Use t=mean/(s/√n) for the naive statistic only.",
              "Identify shared future-return increments as the source of dependence."
            ],
            "commonWrong": "A correct iid calculation is not valid if independence fails."
          },
          {
            "id": "factor-3-exercise-2",
            "level": "interview",
            "q": "A signal's five quantile portfolios have mean forward returns (−0.2%, 0.0%, 0.1%, 0.1%, 0.4%), while the long-short spread is 0.6%. Explain what the full profile reveals that the spread hides, and identify two checks needed before interpreting the monotonicity.",
            "a": "The profile is broadly increasing but has a flat middle, so the spread alone hides where the relationship is concentrated and whether it is smoothly monotonic. Check uncertainty for each quantile and the spread, portfolio counts/weights, turnover and costs, and whether the pattern persists across prespecified periods. A single sample profile is descriptive, not proof of a stable relation.",
            "hints": [
              "Read all five portfolio returns in order, not only the endpoints.",
              "Identify the flat segment and concentration of the spread.",
              "Separate descriptive shape from uncertainty and implementation checks."
            ],
            "commonWrong": "A positive top-minus-bottom spread does not establish a smooth or stable dose-response profile."
          },
          {
            "id": "factor-3-exercise-3",
            "level": "foundation",
            "q": "A five-day forward return is calculated each day from the next five daily returns. Under independent daily returns of variance σ², write adjacent observations and calculate their covariance and correlation. What does this imply for inference?",
            "a": "Rₜ=rₜ₊₁+…+rₜ₊₅ and Rₜ₊₁=rₜ₊₂+…+rₜ₊₆ share four increments. Cov=4σ²; each variance=5σ²; correlation=4/5. The daily sequence is strongly dependent despite independent daily increments.",
            "hints": [
              "Expand both sums and mark shared terms.",
              "Only shared increments contribute to covariance.",
              "Divide covariance by the product of standard deviations."
            ],
            "commonWrong": "Independent one-day increments do not make overlapping multi-day returns independent."
          },
          {
            "id": "factor-3-exercise-4",
            "level": "interview",
            "q": "A signal IC is 0.04 at one month and 0.00 at three months. What is the descriptive conclusion?",
            "a": "The measured association appears to decay by three months under this definition; uncertainty and multiple-horizon selection still matter.",
            "hints": [
              "Compare the horizon estimates.",
              "State the pattern only.",
              "Assess dependence and uncertainty."
            ],
            "commonWrong": "Do not infer persistence from a single horizon."
          },
          {
            "id": "factor-3-exercise-5",
            "level": "hard",
            "q": "A researcher evaluates 30 holding periods and reports the horizon with the highest IC. Explain the selection problem and propose an evaluation that preserves an honest estimate of performance at the selected horizon.",
            "a": "The reported maximum is selected from 30 noisy estimates, so its apparent IC is upward biased relative to a prespecified horizon. Treat horizon choice as model selection inside training/validation data, record the full search, apply a suitable multiple-testing/selection adjustment, and evaluate the frozen horizon once on an untouched chronological holdout. Account for dependence across horizons when estimating uncertainty.",
            "hints": [
              "Recognise the maximum as a selected statistic.",
              "Move horizon choice into the training/validation stage.",
              "Preserve an untouched final evaluation and account for correlated tests."
            ],
            "commonWrong": "The best observed horizon is not an unbiased estimate of the best horizon's future performance."
          },
          {
            "id": "factor-3-exercise-6",
            "level": "hard",
            "q": "A rank IC is high but quantile portfolio returns are non-monotonic. Give one explanation.",
            "a": "The relationship may be nonlinear, concentrated in a subset, affected by ties/outliers or sensitive to portfolio construction; inspect the full cross-section.",
            "hints": [
              "Compare each quantile.",
              "Look for tail concentration.",
              "Report both rank and portfolio diagnostics."
            ],
            "commonWrong": "A single correlation does not describe the entire payoff shape."
          },
          {
            "id": "factor-3-exercise-7",
            "level": "hard",
            "q": "Why is IC×√breadth only an idealised guide to information ratio?",
            "a": "It assumes sufficiently independent opportunities and a stable mapping from forecasts to positions; correlated assets, costs, constraints and estimation error reduce effective breadth.",
            "hints": [
              "Identify the independence assumption.",
              "Replace raw count with effective breadth conceptually.",
              "Treat the relation as an upper-bound heuristic."
            ],
            "commonWrong": "Raw asset count is not independent breadth."
          },
          {
            "id": "factor-3-exercise-8",
            "level": "hard",
            "q": "Gross long-short spread is 80 bps and estimated costs are 95 bps. What follows under that cost assumption?",
            "a": "The arithmetic net spread is −15 bps; uncertainty and cost-model sensitivity still need reporting.",
            "hints": [
              "Subtract costs from gross spread.",
              "Keep units aligned.",
              "State dependence on the assumed cost estimate."
            ],
            "commonWrong": "Gross predictive association is not net performance."
          }
        ]
      },
      {
        "title": "Lesson 4. Factor regressions, alpha and Fama–MacBeth",
        "time": "5 hours",
        "teach": [
          "A time-series factor regression estimates an asset or portfolio's exposures: rₚₜ−r_fₜ=αₚ+βₚᵀfₜ+εₚₜ. The intercept is a conditional average residual under the chosen model; it is not proof of skill or causal value added.",
          "Use inference appropriate to heteroskedasticity and serial dependence. Newey–West/HAC covariance estimates can alter uncertainty without changing OLS coefficients. They do not repair omitted variables, look-ahead, structural breaks or a misspecified factor set.",
          "Fama–MacBeth estimation runs a cross-sectional regression each period and averages the resulting coefficient estimates. Its second-stage uncertainty concerns the time series of estimated slopes; serial dependence and generated factor/characteristic estimates may require additional treatment.",
          "Compare nested specifications carefully. An alpha that disappears after adding a relevant factor suggests the earlier intercept reflected omitted exposure, but adding many correlated factors can destabilise coefficients. Report model definitions, coefficient covariance, residual diagnostics and sensitivity.",
          "Failure case: a statistically significant intercept in one specification does not establish an investable or persistent premium. Distinguish estimation uncertainty, model uncertainty and selection across candidate signals."
        ],
        "worked": [
          {
            "id": "factor-4-worked-1",
            "level": "foundation",
            "q": "A monthly factor regression estimates alpha=0.15 percentage points with HAC standard error 0.10 percentage points. Compute the t-statistic and approximate 95% normal interval, then state the narrowest defensible conclusion.",
            "a": "t=0.15/0.10=1.5. The approximate interval is 0.15±1.96(0.10)=[−0.046,0.346] percentage points per month. The interval includes zero, so this sample and specification do not provide strong evidence that the conditional intercept differs from zero at the approximate 5% two-sided level. This does not prove alpha is exactly zero.",
            "hints": [
              "Keep estimate and standard error in the same units.",
              "Compute t and estimate±1.96SE separately.",
              "Phrase the conclusion as a statement about evidence under this model, not proof of absence."
            ],
            "commonWrong": "Failure to reject zero is not proof that the true intercept equals zero."
          },
          {
            "id": "factor-4-worked-2",
            "level": "interview",
            "q": "Three monthly Fama–MacBeth cross-sectional slopes are 0.2, 0.1 and −0.1. Compute their average and explain why the cross-sectional regressions are performed separately by period.",
            "a": "The average slope is (0.2+0.1−0.1)/3≈0.0667. Separate period regressions allow the cross-sectional relationship to vary over time; inference is then based on the time series of estimated slopes, with dependence and finite-sample issues considered.",
            "hints": [
              "Average the three period-specific estimates.",
              "Identify the time index of the slope sequence.",
              "Do not confuse averaging slopes with pooling all asset-month rows into one regression."
            ],
            "commonWrong": "A pooled regression and a Fama–MacBeth average generally estimate different objects."
          },
          {
            "id": "factor-4-worked-3",
            "level": "hard",
            "q": "An estimated coefficient is 0.4 under both conventional and HAC inference. Its standard error rises from 0.1 to 0.2. Compute both t-statistics and explain the change.",
            "a": "The conventional statistic is 0.4/0.1=4; the HAC statistic is 0.4/0.2=2. The point estimate remains fixed because the regression fit is unchanged; the estimated covariance matrix changes the uncertainty assigned to it. HAC validity depends on the dependence structure and estimator settings.",
            "hints": [
              "Divide the coefficient by each standard error.",
              "Keep the fitted coefficient distinct from its estimated sampling variance.",
              "Explain the dependence adjustment and its assumptions."
            ],
            "commonWrong": "A larger HAC standard error does not mean the coefficient itself was re-estimated."
          }
        ],
        "exercises": [
          {
            "id": "factor-4-exercise-1",
            "level": "foundation",
            "q": "A monthly factor regression estimates alpha=0.15 percentage points with HAC SE=0.10 percentage points. Compute its t-statistic and approximate 95% normal interval. Give two reasons the result alone does not establish persistent or economically meaningful alpha.",
            "a": "t=1.5. The approximate interval is 0.15±1.96(0.10)=[−0.046,0.346] percentage points, which includes zero. Inference is conditional on the factor specification and sample; it does not establish regime stability, causality, robustness to selection or net economic value.",
            "hints": [
              "Keep percentage-point units consistent.",
              "Use estimate±1.96×SE.",
              "Separate sampling uncertainty from model validity and economic interpretation."
            ],
            "commonWrong": "HAC does not repair omitted variables, leakage or data-dependent selection."
          },
          {
            "id": "factor-4-exercise-2",
            "level": "interview",
            "q": "In a three-period Fama–MacBeth procedure, estimated cross-sectional slopes are 0.20, 0.10 and −0.10. Compute the average slope and explain why pooling all asset-period observations into one regression generally estimates a different object.",
            "a": "The average is (0.20+0.10−0.10)/3=0.0667. Fama–MacBeth first estimates a separate cross-sectional slope each period, then averages the time series of slopes. A pooled regression combines observations under a common pooled fit and may weight periods differently or impose common coefficients; it does not reproduce the same sequence of period-specific relationships.",
            "hints": [
              "Average the period-specific estimates equally.",
              "Describe the two-stage Fama–MacBeth construction.",
              "Identify the restrictions/weighting implicit in a pooled regression."
            ],
            "commonWrong": "A pooled panel coefficient is not automatically the average of period-specific cross-sectional slopes."
          },
          {
            "id": "factor-4-exercise-3",
            "level": "foundation",
            "q": "OLS alpha is 0.20% per month. Its conventional SE is 0.06%; Newey–West SE is 0.12%. Compute both t-statistics and explain why the coefficient is unchanged while inference changes.",
            "a": "Conventional t≈3.33; Newey–West t≈1.67. The OLS point estimate is unchanged because the fitted least-squares problem is unchanged; the covariance estimator changes estimated sampling uncertainty to account for dependence/heteroskedasticity under its assumptions.",
            "hints": [
              "Divide the same estimate by each SE.",
              "Separate the coefficient estimator from its covariance estimator.",
              "State what HAC adjusts and what it cannot fix."
            ],
            "commonWrong": "Changing the covariance estimator does not refit OLS."
          },
          {
            "id": "factor-4-exercise-4",
            "level": "interview",
            "q": "A signal's alpha disappears after adding a size factor. What is a plausible interpretation?",
            "a": "The earlier intercept may have reflected size exposure omitted from the smaller model; it does not prove the added factor is the unique causal explanation.",
            "hints": [
              "Compare nested specifications.",
              "Inspect the size loading.",
              "Describe model-conditional attribution."
            ],
            "commonWrong": "Alpha is conditional on the chosen factor set."
          },
          {
            "id": "factor-4-exercise-5",
            "level": "hard",
            "q": "A factor regression uses an estimated factor constructed from the same sample of asset returns. Explain why treating that factor as observed without error can understate uncertainty or alter coefficient properties, and name two robustness checks.",
            "a": "The factor is a generated regressor, so its estimation error and dependence on the asset sample can affect the second-stage coefficient distribution. Conventional inference conditional on the estimated factor may omit this uncertainty. Possible checks include joint/bootstrapped re-estimation of the factor and regression in each resample, sample splitting where justified, alternative factor constructions and sensitivity to the estimation universe.",
            "hints": [
              "Identify that the factor is estimated rather than directly observed.",
              "Trace how first-stage estimation uncertainty enters the second stage.",
              "Choose checks that repeat or vary the factor-construction step."
            ],
            "commonWrong": "Treating a generated factor as fixed can ignore first-stage estimation uncertainty."
          },
          {
            "id": "factor-4-exercise-6",
            "level": "hard",
            "q": "Two factor returns are highly correlated. What happens to individual loading interpretation?",
            "a": "Loadings can become unstable and imprecise because the regressors are collinear, even if fitted values remain relatively stable.",
            "hints": [
              "Inspect the design matrix.",
              "Consider its condition number.",
              "Separate joint fit from individual attribution."
            ],
            "commonWrong": "A good fitted return does not guarantee precise individual betas."
          },
          {
            "id": "factor-4-exercise-7",
            "level": "hard",
            "q": "A regression residual has strong autocorrelation. Name one diagnostic implication.",
            "a": "The model may omit time-series structure or dynamics; conventional independent-error inference is suspect and residual diagnostics should be revisited.",
            "hints": [
              "Inspect residual autocorrelation.",
              "Check specification and dependence.",
              "Use appropriate inference only after diagnosing the model."
            ],
            "commonWrong": "HAC errors do not repair a misspecified conditional mean."
          },
          {
            "id": "factor-4-exercise-8",
            "level": "hard",
            "q": "Why does a significant factor premium regression not establish causality?",
            "a": "The association may reflect omitted variables, endogenous factor construction or other identification failures; causal claims require additional assumptions or design.",
            "hints": [
              "Identify possible confounding.",
              "Separate predictive association from intervention.",
              "State the identification assumptions."
            ],
            "commonWrong": "Statistical significance alone is not causal identification."
          }
        ]
      },
      {
        "title": "Lesson 5. Neutralisation, combination and multiple testing",
        "time": "5 hours",
        "teach": [
          "Neutralisation projects a signal onto the orthogonal complement of selected exposures under a stated inner product and weighting scheme. The residual signal is neutral only to those included exposures in that sample; it may retain nonlinear, sector, liquidity or omitted-factor exposure.",
          "Combining signals requires compatible scales, timestamps and missing-data rules. Equal weighting, covariance-aware combinations and regularised regression impose different assumptions. Estimate combination weights inside training data only and freeze them before holdout evaluation.",
          "The factor zoo problem arises when many candidate factors are proposed, tested and selectively reported. Multiple testing, correlated hypotheses, publication selection and repeated tuning inflate false discoveries. Keep a complete experiment ledger and separate exploratory discovery from confirmatory evaluation.",
          "Stability analysis examines whether signs, magnitudes, ranks and performance persist across time, regions, universes and reasonable definitions. Instability is evidence about model uncertainty, not merely an inconvenience to smooth away.",
          "Failure case: neutralising until a backtest looks attractive or selecting the best of hundreds of variants on one holdout consumes the holdout. Use nested chronological validation and report all material research degrees of freedom."
        ],
        "worked": [
          {
            "id": "factor-5-worked-1",
            "level": "foundation",
            "q": "A signal x=(1,2,3) is residualised against an intercept only using ordinary least squares. Compute the fitted value for each observation and the residual vector. Verify its sum is zero.",
            "a": "The fitted value is the sample mean, 2, for each observation. Residuals are (−1,0,1), whose sum is zero. This is the OLS normal equation for the included intercept; it says nothing about orthogonality to exposures that were not included.",
            "hints": [
              "For an intercept-only regression, the fitted value is the sample mean.",
              "Subtract the fitted value from each observation.",
              "Check the residual sum and identify which regressor creates this constraint."
            ],
            "commonWrong": "Residualising against an intercept alone does not remove market, sector or other exposures."
          },
          {
            "id": "factor-5-worked-2",
            "level": "interview",
            "q": "One hundred independent true null hypotheses are each tested at a 5% significance level. Find the expected false-positive count and the probability of at least one false positive.",
            "a": "The expected count is 100(0.05)=5. Under independence, the probability of no false positives is 0.95¹⁰⁰≈0.00592, so the probability of at least one is about 0.99408. The expected count does not mean exactly five occur in every experiment.",
            "hints": [
              "Use linearity of expectation for the count.",
              "Use the complement event that all tests fail to reject.",
              "Apply independence only for the family-wise probability calculation."
            ],
            "commonWrong": "The expected number and the probability of at least one event are different quantities."
          },
          {
            "id": "factor-5-worked-3",
            "level": "hard",
            "q": "Two standardised signals X and Y each have variance 1 and correlation 0.9. Compute the variance of their equal-weight average and compare it with the independent case.",
            "a": "Var((X+Y)/2)=(1+1+2·0.9)/4=0.95. If independent, the variance would be (1+1)/4=0.5. Standardisation fixes marginal scale but does not remove shared variation; the combined signal remains highly dependent.",
            "hints": [
              "Use the variance-of-a-sum identity.",
              "Replace covariance with correlation because both variances equal one.",
              "Compare the covariance term with the independent case."
            ],
            "commonWrong": "Do not assume equal weighting of standardised inputs creates independent information."
          }
        ],
        "exercises": [
          {
            "id": "factor-5-exercise-1",
            "level": "foundation",
            "q": "For x=(1,2,4,5) and exposure z=(0,1,2,3), regress x on an intercept and z. Find fitted values and residuals, then verify residual orthogonality to both regressors.",
            "a": "x̄=3 and z̄=1.5. Slope=Σ(z−z̄)(x−x̄)/Σ(z−z̄)²=7/5=1.4; intercept=0.9. Fitted values=(0.9,2.3,3.7,5.1); residuals=(0.1,−0.3,0.3,−0.1). Their sum is zero and z′e=0, as required by the OLS normal equations.",
            "hints": [
              "Compute the centred cross-product slope.",
              "Calculate the intercept and fitted values.",
              "Check Σe=0 and Σze=0."
            ],
            "commonWrong": "Orthogonality is only to included columns under the chosen sample and weighting."
          },
          {
            "id": "factor-5-exercise-2",
            "level": "interview",
            "q": "A neutralised signal has zero sample market beta. Is it guaranteed to have zero future market exposure?",
            "a": "No. Estimation error, changing loadings, sample drift and different future covariance can create nonzero exposure.",
            "hints": [
              "Distinguish sample from population.",
              "Consider parameter instability.",
              "Re-estimate and validate out of sample."
            ],
            "commonWrong": "In-sample orthogonality is not a future guarantee."
          },
          {
            "id": "factor-5-exercise-3",
            "level": "foundation",
            "q": "Two signals have zero means, unit variances and correlation 0.9. Find the variance and SD of their equal-weight average, compare with zero correlation, and explain why standardisation does not diversify them.",
            "a": "Variance=[1+1+2(0.9)]/4=0.95; SD≈0.975. At zero correlation variance would be 0.5. Unit-variance scaling changes magnitude, not dependence; highly correlated signals retain largely overlapping variation.",
            "hints": [
              "Apply Var(aX+bY).",
              "Use Cov(X,Y)=ρ for unit variances.",
              "Compare the correlated and uncorrelated cases."
            ],
            "commonWrong": "Standardisation does not make signals independent."
          },
          {
            "id": "factor-5-exercise-4",
            "level": "interview",
            "q": "Why must signal-combination weights be estimated only within training data?",
            "a": "Using validation or holdout outcomes to choose weights leaks evaluation information and biases reported performance.",
            "hints": [
              "Identify which data determine weights.",
              "Freeze the estimation period.",
              "Apply weights only forward."
            ],
            "commonWrong": "A holdout used for tuning is no longer a holdout."
          },
          {
            "id": "factor-5-exercise-5",
            "level": "hard",
            "q": "A researcher tests 100 independent null hypotheses at 5% with no correction. What is the expected number of false positives?",
            "a": "100×0.05=5 false positives in expectation.",
            "hints": [
              "Multiply trial count by per-test error rate.",
              "State independence is not needed for expectation.",
              "Interpret as an average, not an exact count."
            ],
            "commonWrong": "Five is an expectation, not a guarantee in each experiment."
          },
          {
            "id": "factor-5-exercise-6",
            "level": "hard",
            "q": "A research team tests 80 highly correlated signal variants and reports the best result. Explain why correlation among tests does not eliminate selection bias, and describe what a defensible report should preserve.",
            "a": "Correlation changes the joint distribution and effective number of independent tests, but selecting the maximum still conditions on an extreme outcome. Report the full candidate family and dependence structure, preserve the search/selection record, use an adjustment or resampling method appropriate to the dependence, and evaluate the selected frozen specification on untouched data.",
            "hints": [
              "Identify the maximum as selected after searching.",
              "Explain how dependence changes calibration without erasing selection.",
              "Record the complete candidate family and use a dependence-aware evaluation."
            ],
            "commonWrong": "Highly correlated tests are not equivalent to one prespecified test."
          },
          {
            "id": "factor-5-exercise-7",
            "level": "hard",
            "q": "A signal has positive estimated returns in one of eight prespecified subperiods and non-positive returns in the other seven. The favourable period was highlighted only after inspection. Explain the stability and selection concerns, and state what evidence would be needed before claiming a regime-specific effect.",
            "a": "The pooled result may be driven by one interval, and selecting that interval after inspection adds another multiple-testing layer. Report all eight estimates with uncertainty, document whether boundaries were prespecified, test regime definitions on independent data, and account for the search over periods/regimes. The observed pattern alone does not establish a genuine regime effect.",
            "hints": [
              "Inspect all eight periods, not only the positive one.",
              "Distinguish prespecified regimes from post-hoc segmentation.",
              "Require uncertainty and independent confirmation."
            ],
            "commonWrong": "A favourable post-hoc subperiod is not independent evidence of a regime effect."
          },
          {
            "id": "factor-5-exercise-8",
            "level": "hard",
            "q": "A signal is neutral to market and sector factors but highly correlated with liquidity. What conclusion is justified?",
            "a": "It retains liquidity exposure; the neutralisation claim must be limited to the market and sector factors included.",
            "hints": [
              "Identify omitted liquidity factor.",
              "Measure residual correlation.",
              "Report the remaining exposure."
            ],
            "commonWrong": "Neutralisation is always relative to a specified factor set."
          }
        ]
      },
      {
        "title": "Lesson 6. Systematic research validation and reproducibility",
        "time": "5 hours",
        "teach": [
          "Define the hypothesis, estimand, universe, information set, signal, portfolio construction, benchmark, cost model and evaluation metric before running the final test. Keep data processing deterministic and record source versions, timestamps, code and configuration.",
          "Split by time, not randomly, when the objective is future-period generalisation. Training, validation and final holdout have distinct roles. Repeatedly inspecting the final holdout turns it into training data; after such inspection, obtain a new untouched evaluation period or state that the result is exploratory.",
          "Use block or stationary bootstrap methods only when their dependence assumptions and block choices are justified. Report confidence intervals and sensitivity to block length; resampling does not cure structural breaks or data leakage.",
          "Evaluate gross and net outcomes, turnover, concentration, drawdowns and factor exposures together. A result may be statistically detectable but economically fragile, capacity constrained or dominated by a known exposure.",
          "Failure case: a reproducible pipeline can reproduce a biased result perfectly. Reproducibility is necessary, while valid timing, identification, robust inference and honest holdout discipline are separate requirements."
        ],
        "worked": [
          {
            "id": "factor-6-worked-1",
            "level": "foundation",
            "q": "A model is selected using years 1–5 and evaluated once on years 6–7. Under what conditions is years 6–7 a valid final holdout, and what invalidates that interpretation?",
            "a": "It is a valid chronological holdout only if model definitions, thresholds, features and evaluation choices were frozen without using years 6–7, and the period was not repeatedly inspected to guide changes. Any adaptive tuning based on its outcomes contaminates its final-evaluation role.",
            "hints": [
              "List all decisions that must be frozen before the holdout is opened.",
              "Check whether any result from years 6–7 influenced model or reporting choices.",
              "Distinguish a date split from genuine procedural independence."
            ],
            "commonWrong": "A later date range is not automatically a holdout if it influenced research decisions."
          },
          {
            "id": "factor-6-worked-2",
            "level": "interview",
            "q": "Two simulation methods A and B are evaluated on the same 100 random paths. Define paired differences and explain why their variance can be smaller than the variance from independent path sets.",
            "a": "For path i define Dᵢ=Aᵢ−Bᵢ and estimate the mean difference from the Dᵢ values. Var(A−B)=Var(A)+Var(B)−2Cov(A,B); when common paths induce positive covariance, the variance of the difference is reduced. Pairing does not remove Monte Carlo error, so independent seeds or replications remain useful.",
            "hints": [
              "Construct one difference per matched path.",
              "Expand Var(A−B) and inspect the covariance term.",
              "Explain why matching reduces comparison noise only when path outcomes are positively associated."
            ],
            "commonWrong": "Common random numbers reduce variance of a difference under positive covariance; they do not make a single run exact."
          },
          {
            "id": "factor-6-worked-3",
            "level": "hard",
            "q": "A synthetic portfolio has gross return 1.0%, estimated costs 0.6%, and reported turnover of 150% over the same period. Compute net return under the stated cost estimate and identify two interpretation caveats.",
            "a": "Net return is 1.0%−0.6%=0.4% under the assumed cost model. The estimate is conditional on cost calibration and on the turnover convention (one-way versus two-way, period and denominator). It also does not establish that costs remain stable as capacity or market conditions change.",
            "hints": [
              "Check that gross return and cost cover the same period and use the same unit.",
              "Subtract cost from gross return.",
              "Clarify turnover definition and sensitivity of the cost model."
            ],
            "commonWrong": "Net return is not meaningful if costs and turnover use inconsistent conventions or horizons."
          }
        ],
        "exercises": [
          {
            "id": "factor-6-exercise-1",
            "level": "foundation",
            "q": "A researcher uses 2012–2020 for model development, 2021 for candidate selection and 2022–2023 as a final holdout. After viewing the holdout, they change a threshold and report the revised result on the same dates. Identify each period's role before the change and the status of the holdout afterward.",
            "a": "2012–2020 is training/development; 2021 is validation; 2022–2023 is initially the final holdout. Once its result informs a threshold change, it is selection-contaminated and no longer an untouched holdout. The revised result is exploratory; a new untouched evaluation period is needed.",
            "hints": [
              "Map each period to the decisions it may inform.",
              "Identify the decision changed after seeing holdout results.",
              "Explain why the holdout loses its independent status."
            ],
            "commonWrong": "A date range does not remain a holdout after it influences model selection."
          },
          {
            "id": "factor-6-exercise-2",
            "level": "interview",
            "q": "A researcher checks the final holdout weekly and changes the signal after each result. What happens?",
            "a": "The holdout becomes part of the tuning process and no longer provides an unbiased final evaluation.",
            "hints": [
              "Track each inspection.",
              "Recognise adaptive selection.",
              "Use a new untouched period or label the analysis exploratory."
            ],
            "commonWrong": "Repeated holdout peeking is training."
          },
          {
            "id": "factor-6-exercise-3",
            "level": "foundation",
            "q": "A pipeline reports IC=0.08. Design a placebo test that can reveal timing or pipeline artefacts while preserving the evaluation protocol. What should remain fixed, what should be disrupted, and what does systematically positive placebo IC imply?",
            "a": "For example, permute signal-to-asset assignments within each date while preserving universe, missingness, transforms, horizon, portfolio construction and evaluation code. Repeat to form a placebo distribution. Systematically positive placebo ICs suggest leakage, shared time/universe artefacts or a flawed pipeline. The permutation must match the null hypothesis and be prespecified.",
            "hints": [
              "Specify the relationship the placebo should destroy.",
              "Preserve nuisance structure and the rest of the pipeline.",
              "Interpret the full placebo distribution, not one draw."
            ],
            "commonWrong": "A placebo is useful only if it breaks the target relationship while preserving relevant nuisance structure."
          },
          {
            "id": "factor-6-exercise-4",
            "level": "interview",
            "q": "Why report turnover and concentration alongside factor-adjusted return?",
            "a": "They describe implementation burden and dependence on a small set of names; an attractive average can hide fragile concentration and costs.",
            "hints": [
              "Inspect weight changes.",
              "Measure concentration.",
              "Report complementary diagnostics."
            ],
            "commonWrong": "A single return metric does not describe portfolio robustness."
          },
          {
            "id": "factor-6-exercise-5",
            "level": "hard",
            "q": "A researcher applies a moving-block bootstrap to a return series with serial dependence. Explain what block resampling preserves, how block length affects the bias-variance trade-off, and why the method does not solve structural breaks.",
            "a": "Blocks preserve some local serial dependence within sampled segments. Very short blocks break longer dependence; very long blocks yield fewer effectively distinct resampled segments and higher Monte Carlo variability. Block length should be justified and sensitivity reported. A stationary or stable dependence structure is still needed; resampling across structural breaks can mix different regimes and does not repair leakage or misspecification.",
            "hints": [
              "Explain what is retained within a sampled block.",
              "Compare too-short and too-long block choices.",
              "State assumptions that resampling cannot repair."
            ],
            "commonWrong": "A bootstrap is not assumption-free and does not automatically accommodate structural change."
          },
          {
            "id": "factor-6-exercise-6",
            "level": "hard",
            "q": "A factor loading is 0.8 before a prespecified regime break and −0.3 afterward. Explain why a pooled loading may mislead, identify the evidence needed to assess the break, and state how the conclusion should be reported.",
            "a": "A pooled coefficient averages across different relationships and may obscure a sign reversal; its value depends on sample composition and weighting. Report period-specific estimates with uncertainty, test a prespecified break or use an appropriate stability procedure, check sensitivity to break dating and alternative specifications, and limit claims to the regimes supported by the data.",
            "hints": [
              "Compare the two regime-specific estimates before considering a pooled value.",
              "Identify uncertainty and break-date sensitivity.",
              "Explain how a pooled average can conceal opposing effects."
            ],
            "commonWrong": "A single pooled loading can conceal economically and statistically meaningful instability."
          },
          {
            "id": "factor-6-exercise-7",
            "level": "hard",
            "q": "A synthetic test uses the same random seed for two competing methods. Why can this help?",
            "a": "Common random numbers reduce comparison noise by exposing both methods to matched exogenous paths, though multiple seeds are still needed.",
            "hints": [
              "Match the simulated paths.",
              "Compare paired outcomes.",
              "Repeat across seeds."
            ],
            "commonWrong": "One matched seed is not a robustness study."
          },
          {
            "id": "factor-6-exercise-8",
            "level": "hard",
            "q": "What is the minimum reproducibility record for a systematic research result?",
            "a": "Data source/version and timestamps, universe, transformations, code and configuration, random seeds, model choices, benchmark/cost assumptions and evaluation splits.",
            "hints": [
              "List data and timing.",
              "Record code and parameters.",
              "Preserve the complete experiment ledger."
            ],
            "commonWrong": "A code commit alone does not document the research design."
          }
        ]
      }
    ],
    "project": {
      "title": "Synthetic factor-research audit",
      "time": "6–8 hours",
      "brief": "Build a fully synthetic cross-sectional research pipeline with known data-generating structure. The goal is to test identification, timing, inference and robustness—not to produce live trading signals.",
      "tasks": [
        "Generate synthetic asset returns from two known common factors plus asset-specific noise; verify covariance and loading recovery as sample size changes.",
        "Create a point-in-time characteristic with explicit publication delays and demonstrate the bias caused by incorrectly using reference dates.",
        "Compute rank IC, quantile portfolios and horizon decay; report uncertainty with a dependence-aware method and discuss limitations.",
        "Estimate time-series factor regressions and a Fama–MacBeth sequence; compare conventional and HAC uncertainty where appropriate.",
        "Neutralise a synthetic signal against selected exposures, then test residual exposure and sensitivity to weighting and factor definitions.",
        "Record all candidate specifications, run a prespecified placebo and chronological holdout, and report gross/net synthetic outcomes without tuning on the final holdout."
      ],
      "check": "The audit must preserve point-in-time availability, document all specifications, reconcile factor and residual components, report uncertainty and sensitivity, and keep final holdout decisions frozen. Conclusions must be limited to the synthetic data-generating process."
    },
    "checkpoint": {
      "title": "Factor Models and Systematic Research checkpoint",
      "questions": [
        {
          "q": "Two assets have loadings 1.4 and 0.8 on a factor with variance 4. Their residual variances are 0.36 and 0.25, and residuals are mutually uncorrelated and independent of the factor. Compute each total variance and their covariance.",
          "a": "Var(A)=1.4²(4)+0.36=8.20; Var(B)=0.8²(4)+0.25=2.81; Cov(A,B)=1.4(0.8)(4)=4.48. Residual variances affect own variances, not cross-covariance under the assumptions."
        },
        {
          "q": "For Σ=[[4,1],[1,9]] and β=(1,0.5)′, compute β′Σβ and quantify the error from treating factors as uncorrelated.",
          "a": "β′Σβ=4+2.25+1=7.25. The diagonal-only calculation is 6.25, understating factor variance by 1 because it omits 2β₁β₂Σ₁₂."
        },
        {
          "q": "A characteristic refers to 31 March, is first published on 10 May, and revised on 20 May. Which vintage can a 15 May decision use, and what fields must the dataset preserve?",
          "a": "Only the first-release vintage is available. Preserve reference period, actual publication/availability timestamp, vintage/revision timestamp and source; the revised value cannot be backdated."
        },
        {
          "q": "A five-day forward return is recorded each day. Assuming independent daily returns with common variance σ², calculate the correlation between adjacent five-day outcomes and explain the inference consequence.",
          "a": "Adjacent windows share four of five daily increments. Their covariance is 4σ² and each variance is 5σ², so correlation is 4/5. Daily observations are dependent; iid standard errors are invalid."
        },
        {
          "q": "A factor regression estimates alpha=0.15 percentage points per month with HAC SE=0.10. Calculate its t-statistic and approximate 95% interval. What can you conclude?",
          "a": "t=1.5 and interval=[−0.046,0.346] percentage points per month. The interval includes zero; evidence against zero is weak under this specification, but this does not prove alpha is exactly zero or validate the model."
        },
        {
          "q": "A cross-sectional regression residualises signal x against an intercept and exposure z. State the normal-equation conditions and explain why they do not imply zero exposure to an omitted variable w.",
          "a": "Under unweighted OLS, X′e=0 for the included design columns (intercept and z). There is no corresponding constraint w′e=0 unless w is included or happens to be orthogonal; neutralisation is relative to the specified projection."
        },
        {
          "q": "Two unit-variance signals have correlation 0.9. Find the variance of their equal-weight average and compare it with the independent case.",
          "a": "The variance is (1+1+2(0.9))/4=0.95, versus 0.5 under independence. Standardising marginal variances does not remove dependence."
        },
        {
          "q": "A researcher tests 100 independent true nulls at 5%. Find the expected number of false positives and the probability of at least one. Explain why selecting the smallest p-value is especially problematic.",
          "a": "Expected count=5. Probability of at least one=1−0.95¹⁰⁰≈0.9941. Reporting the minimum p-value conditions on an extreme selected result and exaggerates apparent evidence."
        },
        {
          "q": "A model is tuned on a validation period, then evaluated on a final holdout. After seeing the holdout, the researcher changes a threshold. What is the status of the reported revised result?",
          "a": "The holdout has influenced selection and is no longer untouched. The revised result is exploratory; a new independent chronological evaluation is needed for a fresh final assessment."
        },
        {
          "q": "A placebo pipeline produces positive ICs across most randomised runs. State two plausible diagnoses and one required follow-up before trusting the original signal.",
          "a": "Possible causes include timing leakage, shared time/universe artefacts or a flawed evaluation pipeline. Audit timestamps and joins, verify the randomisation preserves nuisance structure while breaking the hypothesised alignment, and rerun a prespecified test."
        }
      ]
    }
  }
};
