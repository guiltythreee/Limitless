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
            "q": "A two-factor model has β=(1.2,−0.5), f=(2%,1%) and ε=−0.1%.",
            "a": "1.2(2%)−0.5(1%)−0.1%=1.8%.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-1-worked-2",
            "level": "interview",
            "q": "For Σf=[[4,1],[1,9]] and β=(1,0.5), compute β'Σfβ.",
            "a": "4+1+2.25=7.25.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-1-worked-3",
            "level": "hard",
            "q": "If a latent factor is doubled and its loading halved, what changes?",
            "a": "The fitted contribution βf is unchanged; only the arbitrary scale convention changes.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-1-exercise-1",
            "level": "foundation",
            "q": "A one-factor model has β=1.4, factor return 2% and residual −0.3%. Compute the model return.",
            "a": "1.4×2%−0.3%=2.5%.",
            "hints": [
              "Multiply loading by factor return.",
              "Keep percentage units consistent.",
              "Add the residual last."
            ],
            "commonWrong": "A loading is not itself a realised return."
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
            "q": "Two latent factors have correlated returns. Can their variance contributions simply be added?",
            "a": "No. The covariance term 2β₁β₂Cov(f₁,f₂) must also be included.",
            "hints": [
              "Expand Var(β₁f₁+β₂f₂).",
              "Use the variance of a sum.",
              "Include the cross term."
            ],
            "commonWrong": "Ignoring factor covariance misstates total variance."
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
            "q": "Why can two rotated latent factor solutions fit the same covariance matrix?",
            "a": "If F is transformed by an invertible rotation A and loadings by the corresponding inverse transformation, BB' style covariance representation can remain unchanged. Additional restrictions are needed to interpret individual factors.",
            "hints": [
              "Think of a change of basis.",
              "Transform factors and loadings consistently.",
              "Fitted covariance can be invariant under rotation."
            ],
            "commonWrong": "A label assigned to a latent factor is not identification."
          },
          {
            "id": "factor-1-exercise-6",
            "level": "hard",
            "q": "A residual series is correlated across assets. What does this challenge?",
            "a": "The claim that residuals are purely asset-specific or cross-sectionally independent; omitted common drivers or asynchronous data may remain.",
            "hints": [
              "Inspect cross-sectional residual covariance.",
              "Consider omitted common shocks.",
              "Revisit the factor specification and data alignment."
            ],
            "commonWrong": "Residual does not automatically mean idiosyncratic."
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
            "q": "Three asset returns are 1%, 0%, −1%. Compare equal weights with weights (0.8,0.1,0.1).",
            "a": "Equal-weight return is 0%; weighted return is 0.8(1%)+0+0.1(−1%)=0.7%.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-2-worked-2",
            "level": "interview",
            "q": "A value is observed at quarter-end but released 45 days later. State the valid timestamp rule.",
            "a": "Do not use it before release; the feature becomes available only at its actual publication time.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-2-worked-3",
            "level": "hard",
            "q": "Signal values are (1,2,9). Compute the population mean and variance.",
            "a": "Mean=4; variance=[9+4+25]/3=38/3≈12.667.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-2-exercise-1",
            "level": "foundation",
            "q": "A fundamental value is reported for quarter-end but published 45 days later. When may a point-in-time strategy first use it?",
            "a": "Only after the actual publication timestamp, not at quarter-end.",
            "hints": [
              "Separate reference date from availability date.",
              "Use the publication timestamp.",
              "Shift the feature to the first valid decision time."
            ],
            "commonWrong": "A reference period is not an information timestamp."
          },
          {
            "id": "factor-2-exercise-2",
            "level": "interview",
            "q": "Why should a research universe include delisted assets when appropriate?",
            "a": "Excluding them creates survivorship bias because the sample conditions on remaining listed and omits failed or acquired firms.",
            "hints": [
              "Ask what happens to failed firms.",
              "Compare historical membership with today's constituents.",
              "Use point-in-time membership and delisting treatment."
            ],
            "commonWrong": "Today's surviving universe is not the historical opportunity set."
          },
          {
            "id": "factor-2-exercise-3",
            "level": "foundation",
            "q": "Three assets have signal values 1, 2 and 9. Compute their population z-scores approximately.",
            "a": "Mean=4; population variance=38/3, so SD=√(38/3)≈3.559. Z-scores are −0.843, −0.562 and 1.405.",
            "hints": [
              "Compute the mean.",
              "Compute population variance.",
              "Standardise each observation."
            ],
            "commonWrong": "Do not mix population and sample standard deviation."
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
            "q": "A signal is computed from revised macro data unavailable at the time. What bias arises?",
            "a": "Look-ahead or revision bias; the historical signal uses information that was not available to decision-makers then.",
            "hints": [
              "Check vintage timestamps.",
              "Compare first-release and revised values.",
              "Use point-in-time vintages."
            ],
            "commonWrong": "Corrected historical data are not necessarily historically available."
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
            "q": "IC observations are 0.10, 0.04, −0.02 and 0.08. Find the mean.",
            "a": "Mean=(0.10+0.04−0.02+0.08)/4=0.05.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-3-worked-2",
            "level": "interview",
            "q": "Gross spread is 80 bps and assumed cost is 95 bps. Compute net spread.",
            "a": "80−95=−15 bps under the stated cost assumption.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-3-worked-3",
            "level": "hard",
            "q": "A signal has IC 0.06 at one month and 0.02 at three months. Describe decay.",
            "a": "The measured association falls by 0.04 correlation points across these horizons; uncertainty and selection still need assessment.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-3-exercise-1",
            "level": "foundation",
            "q": "Cross-sectional rank ICs are 0.06, 0.02 and −0.01. Compute their mean.",
            "a": "(0.06+0.02−0.01)/3≈0.0233.",
            "hints": [
              "Add the observations.",
              "Divide by three.",
              "Keep the result in correlation units."
            ],
            "commonWrong": "A small positive mean does not establish significance."
          },
          {
            "id": "factor-3-exercise-2",
            "level": "interview",
            "q": "Why can a quantile portfolio profile be more informative than a single long-short spread?",
            "a": "It reveals monotonicity, nonlinearity, concentration and whether the result is driven only by extreme buckets.",
            "hints": [
              "Inspect all bucket returns.",
              "Compare adjacent quantiles.",
              "Do not report only the best spread."
            ],
            "commonWrong": "A single spread hides the shape of the relationship."
          },
          {
            "id": "factor-3-exercise-3",
            "level": "foundation",
            "q": "Monthly one-month forward returns overlap when sampled daily. What inference issue follows?",
            "a": "Adjacent observations share most return increments and are serially dependent; independent-observation standard errors understate uncertainty.",
            "hints": [
              "Count shared daily increments.",
              "Identify serial dependence.",
              "Use a dependence-aware estimator or non-overlapping design."
            ],
            "commonWrong": "Overlapping observations are not independent."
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
            "q": "A researcher tests 30 holding periods and reports the highest IC. What must be considered?",
            "a": "The reported statistic is selected from multiple trials, inflating apparent strength; maintain the full trial record and use appropriate validation/multiplicity methods.",
            "hints": [
              "Count the tested horizons.",
              "Consider selection of the maximum.",
              "Use a prespecified or corrected evaluation."
            ],
            "commonWrong": "A nominal p-value ignores the search process."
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
            "q": "An estimated alpha is 0.15% monthly with HAC SE 0.10%.",
            "a": "t=1.5; the estimate is positive but evidence against zero is not strong under this inference.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-4-worked-2",
            "level": "interview",
            "q": "Three Fama–MacBeth monthly slopes are 0.2, 0.1 and −0.1. Find their mean.",
            "a": "(0.2+0.1−0.1)/3=0.0667.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-4-worked-3",
            "level": "hard",
            "q": "A coefficient remains 0.4 but its standard error rises from 0.1 to 0.2 after HAC correction. Compare t-statistics.",
            "a": "It falls from 4 to 2; the point estimate is unchanged but uncertainty is larger.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-4-exercise-1",
            "level": "foundation",
            "q": "A portfolio excess return regression gives α=0.15% monthly, HAC SE=0.10%. Compute the t-statistic.",
            "a": "t=0.15/0.10=1.5.",
            "hints": [
              "Divide estimate by standard error.",
              "Preserve percentage units consistently.",
              "Interpret as modest evidence, not proof."
            ],
            "commonWrong": "A positive intercept is not automatically statistically significant."
          },
          {
            "id": "factor-4-exercise-2",
            "level": "interview",
            "q": "In Fama–MacBeth, what is averaged across time?",
            "a": "The period-by-period cross-sectional slope estimates, not the asset-level residuals.",
            "hints": [
              "Identify the first-stage output.",
              "Track the coefficient sequence.",
              "Average the slopes over periods."
            ],
            "commonWrong": "Fama–MacBeth is not simply a pooled regression."
          },
          {
            "id": "factor-4-exercise-3",
            "level": "foundation",
            "q": "Why might Newey–West errors change a t-statistic without changing OLS coefficients?",
            "a": "They change the estimated covariance matrix to account for heteroskedasticity and serial dependence, while the OLS point estimate remains the same.",
            "hints": [
              "Separate estimator from covariance estimate.",
              "Identify what HAC adjusts.",
              "Recompute standard error, not β̂."
            ],
            "commonWrong": "Robust standard errors do not usually alter OLS coefficients."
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
            "q": "What extra issue arises when regressors are estimated factors or generated characteristics?",
            "a": "Their estimation uncertainty may not be fully reflected by treating them as observed without error; inference may need to account for generated-regressor uncertainty.",
            "hints": [
              "Ask whether regressors are measured exactly.",
              "Trace their estimation step.",
              "State the additional uncertainty source."
            ],
            "commonWrong": "Standard OLS formulas do not automatically cover every generated-regressor design."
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
            "q": "A signal x=(1,2,3) is regressed on an intercept only. What are residuals?",
            "a": "The mean is 2, so residuals are (−1,0,1).",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-5-worked-2",
            "level": "interview",
            "q": "There are 100 independent null tests at 5%. Expected false positives?",
            "a": "100×0.05=5.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-5-worked-3",
            "level": "hard",
            "q": "Two standardised signals have correlation 0.9. Compute the variance of their equal-weight average if each has variance 1.",
            "a": "Var((X+Y)/2)=(1+1+2(0.9))/4=0.95.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-5-exercise-1",
            "level": "foundation",
            "q": "A signal x is projected on an intercept and market exposure. What does the residualised signal represent?",
            "a": "The component orthogonal to the included intercept and market exposure under the chosen sample and weighting inner product.",
            "hints": [
              "Write the projection.",
              "Subtract fitted component.",
              "Name the included exposures only."
            ],
            "commonWrong": "Residualisation does not remove omitted exposures."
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
            "q": "Two standardised signals have correlation 0.9. What issue arises when combining them equally?",
            "a": "They contain substantial overlapping information, so equal weighting may double-count a common component and increase concentration.",
            "hints": [
              "Inspect the covariance.",
              "Consider their shared variation.",
              "Test combination stability and redundancy."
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
            "q": "Why can correlated tests still create a factor-zoo problem?",
            "a": "Correlation changes the distribution of discoveries but does not remove selection, repeated testing or publication bias; the full search process still matters.",
            "hints": [
              "Count the number of tried variants.",
              "Consider dependence among tests.",
              "Use methods and validation suited to the search."
            ],
            "commonWrong": "Correlation does not make multiple testing disappear."
          },
          {
            "id": "factor-5-exercise-7",
            "level": "hard",
            "q": "A signal works only in one of eight subperiods. What should a stability report show?",
            "a": "The full subperiod distribution, uncertainty, regime definitions and whether the favourable period was selected post hoc; the result appears unstable.",
            "hints": [
              "Show all eight estimates.",
              "Check regime selection.",
              "Avoid reporting only the favourable segment."
            ],
            "commonWrong": "Subperiod selection can create another multiple-testing layer."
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
            "q": "A model is selected on years 1–5 and evaluated once on years 6–7. What does the later period represent?",
            "a": "A chronological holdout for frozen model choices, assuming it was not inspected or used for tuning.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-6-worked-2",
            "level": "interview",
            "q": "A paired simulation compares methods A and B on the same 100 paths. Why pair?",
            "a": "Common paths reduce comparison noise; analyse paired differences and repeat with additional seeds.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          },
          {
            "id": "factor-6-worked-3",
            "level": "hard",
            "q": "A portfolio has gross return 1.0%, costs 0.6% and turnover 150%. Compute net return and note a caveat.",
            "a": "Net return is 0.4% under the assumed cost model; the result is sensitive to cost calibration and turnover definition.",
            "hints": [
              "Write the relevant definition or equation.",
              "Substitute the stated values carefully.",
              "Check units, assumptions and interpretation."
            ],
            "commonWrong": "Do not infer statistical significance, causality or out-of-sample stability from a single arithmetic result."
          }
        ],
        "exercises": [
          {
            "id": "factor-6-exercise-1",
            "level": "foundation",
            "q": "Why should the final holdout be chronological for a future-return research question?",
            "a": "It approximates the direction of deployment and tests frozen choices on later observations, reducing look-ahead and temporal leakage.",
            "hints": [
              "Order observations by time.",
              "Keep later data separate.",
              "Freeze model choices before evaluation."
            ],
            "commonWrong": "Random splits can mix future and past regimes."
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
            "q": "What is the purpose of a placebo signal?",
            "a": "It tests whether the pipeline produces apparent results under a construction that should not contain the hypothesised predictive information.",
            "hints": [
              "Define a null construction.",
              "Keep the same evaluation protocol.",
              "Compare placebo and target outcomes."
            ],
            "commonWrong": "A placebo designed after seeing results can be misleading."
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
            "q": "A block bootstrap is used on serially dependent returns. What must be justified?",
            "a": "The block scheme, block length, stationarity/dependence assumptions and sensitivity; resampling does not fix structural breaks or leakage.",
            "hints": [
              "Identify what dependence is preserved.",
              "State block length choice.",
              "Run sensitivity and disclose assumptions."
            ],
            "commonWrong": "Bootstrap output is not assumption-free."
          },
          {
            "id": "factor-6-exercise-6",
            "level": "hard",
            "q": "A model's factor loading changes sign after a regime break. What should be reported?",
            "a": "The instability and regime definition, with sensitivity and possible structural-break analysis; do not average away a meaningful change without justification.",
            "hints": [
              "Compare pre/post estimates.",
              "Check break timing and uncertainty.",
              "Limit claims to supported periods."
            ],
            "commonWrong": "A pooled coefficient can conceal structural instability."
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
          "q": "Write a linear factor return model.",
          "a": "rₜ=α+Bfₜ+εₜ, with definitions and timing stated."
        },
        {
          "q": "Why are latent factors not uniquely identified without normalisations?",
          "a": "Scale and rotation transformations can preserve fitted returns or covariance."
        },
        {
          "q": "What timestamps are required for point-in-time characteristics?",
          "a": "Both the economic observation/reference date and the date/time the value became available."
        },
        {
          "q": "What does a cross-sectional IC measure?",
          "a": "Association between signal values and subsequent returns across the defined universe and horizon."
        },
        {
          "q": "Why can overlapping return horizons invalidate independent-observation standard errors?",
          "a": "Adjacent observations share return increments and are serially dependent."
        },
        {
          "q": "What does a factor-regression intercept represent?",
          "a": "Average residual return conditional on the chosen factor specification, not proof of skill or causality."
        },
        {
          "q": "What does Fama–MacBeth estimate?",
          "a": "Period-by-period cross-sectional slopes whose time-series average is the estimated premium/relationship."
        },
        {
          "q": "What does neutralisation guarantee?",
          "a": "Only orthogonality to the included exposures under the chosen sample, weighting and projection."
        },
        {
          "q": "Why is selecting the best of many signals hazardous?",
          "a": "Multiple testing and selection inflate apparent performance and false-positive risk."
        },
        {
          "q": "What makes a final holdout valid?",
          "a": "It is chronological, untouched during model selection, and used once for frozen evaluation."
        }
      ]
    }
  }
};
