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
            "id": "factor-1-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-1-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-1-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-1-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-1-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-1-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-1-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-1-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-1-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-1-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-1-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
            "id": "factor-2-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-2-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-2-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-2-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-2-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-2-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-2-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-2-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-2-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-2-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-2-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
            "id": "factor-3-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-3-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-3-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-3-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-3-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-3-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-3-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-3-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-3-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-3-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-3-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
            "id": "factor-4-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-4-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-4-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-4-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-4-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-4-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-4-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-4-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-4-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-4-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-4-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
            "id": "factor-5-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-5-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-5-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-5-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-5-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-5-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-5-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-5-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-5-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-5-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-5-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
            "id": "factor-6-w1",
            "level": "foundation",
            "q": "A two-factor model has β=(1.2,−0.5), factor returns f=(2%,1%) and residual −0.1%. Compute the modelled excess return.",
            "a": "βᵀf=1.2(2%)−0.5(1%)=1.9%. Adding the residual gives 1.8%.",
            "hints": [
              "Compute each loading contribution.",
              "Add them with signs.",
              "Then include the residual."
            ],
            "commonWrong": "Do not add factor returns without multiplying by their loadings."
          },
          {
            "id": "factor-6-w2",
            "level": "interview",
            "q": "A signal's monthly rank ICs over four periods are 0.10, 0.04, −0.02 and 0.08. Compute the arithmetic mean and explain why it is not sufficient evidence.",
            "a": "The mean is (0.10+0.04−0.02+0.08)/4=0.05. Four observations are far too few to establish precision or stability; dependence, selection and horizon definition matter.",
            "hints": [
              "Sum the four values.",
              "Divide by four.",
              "Ask what uncertainty and selection information is missing."
            ],
            "commonWrong": "A positive sample mean alone does not establish a persistent predictive relationship."
          },
          {
            "id": "factor-6-w3",
            "level": "hard",
            "q": "A long-short portfolio earns 1.0% monthly gross, has 0.6% estimated monthly costs, and a factor regression intercept of 0.1% with HAC standard error 0.15%. State the arithmetic net return and inferential conclusion.",
            "a": "The arithmetic net return is 1.0%−0.6%=0.4% monthly under the stated cost assumption. The alpha t-statistic is 0.1/0.15≈0.67, so this specification provides weak evidence against zero alpha. Net portfolio return and regression alpha are distinct quantities.",
            "hints": [
              "Subtract the stated costs.",
              "Compute estimate divided by standard error.",
              "Do not equate portfolio net return with factor-adjusted intercept."
            ],
            "commonWrong": "A positive net return does not imply statistically established factor-adjusted alpha."
          }
        ],
        "exercises": [
          {
            "id": "factor-6-01",
            "level": "foundation",
            "q": "What is the distinction between a factor loading and a factor return?",
            "a": "The loading measures the asset's sensitivity/exposure to the factor; the factor return is the realised return of the factor portfolio or factor series.",
            "hints": [
              "Identify the coefficient and the time-varying input.",
              "Write r=βf+ε.",
              "β is exposure; f is the realised factor return."
            ],
            "commonWrong": "Confusing a loading with a factor return reverses the roles of coefficient and observation."
          },
          {
            "id": "factor-6-02",
            "level": "interview",
            "q": "Why must a latent factor model impose scale or rotation normalisations?",
            "a": "Because transformations of latent factors and loadings can produce the same fitted covariance/returns; normalisations select one representation.",
            "hints": [
              "Consider rescaling a factor.",
              "Multiply f by c and divide β by c.",
              "Scale and rotation indeterminacy mean the representation is not unique."
            ],
            "commonWrong": "A numerical factor solution is not uniquely identified merely because an optimiser converged."
          },
          {
            "id": "factor-6-03",
            "level": "foundation",
            "q": "A characteristic is observed for March but published in May. What is the earliest valid use date in a point-in-time test?",
            "a": "May, after the publication becomes available, not March. The observation date and information-availability date are distinct.",
            "hints": [
              "Ask when an investor could first know it.",
              "Use the publication timestamp.",
              "Using it in March creates look-ahead bias."
            ],
            "commonWrong": "Economic reference periods do not establish information availability."
          },
          {
            "id": "factor-6-04",
            "level": "interview",
            "q": "Why can equal-weight and value-weight factor portfolios have different returns?",
            "a": "They assign different weights to constituents, so constituent returns contribute differently; size concentration and rebalancing effects differ.",
            "hints": [
              "Write each portfolio return as a weighted sum.",
              "Compare the weights on small and large constituents.",
              "Neither weighting is universally correct; report the construction."
            ],
            "commonWrong": "A factor name does not uniquely determine its portfolio methodology."
          },
          {
            "id": "factor-6-05",
            "level": "hard",
            "q": "A signal has IC 0.04 at one month and 0.01 at six months. What does this suggest, and what caveat remains?",
            "a": "The measured cross-sectional association decays with horizon under this definition. Sampling uncertainty, overlapping returns and multiple horizon selection must still be addressed.",
            "hints": [
              "Compare the two horizons.",
              "State the pattern without causal language.",
              "It suggests decay, but does not prove stable predictive value."
            ],
            "commonWrong": "A larger short-horizon IC alone does not establish net performance."
          },
          {
            "id": "factor-6-06",
            "level": "hard",
            "q": "A factor regression intercept is 0.2% per month with HAC t-statistic 1.1. What can be concluded?",
            "a": "The estimated intercept is positive, but the evidence against zero is weak under the stated HAC inference. It is not proof of zero alpha or of skill.",
            "hints": [
              "Interpret the t-statistic relative to conventional thresholds.",
              "Separate point estimate from uncertainty.",
              "The data provide limited evidence against a zero intercept in this specification."
            ],
            "commonWrong": "A positive estimate is not automatically statistically persuasive."
          },
          {
            "id": "factor-6-07",
            "level": "interview",
            "q": "Give one reason a high in-sample R² may fail to generalise.",
            "a": "Factor structure, loadings or residual dependence may change; the sample may omit regimes; or the model may have been selected after repeated testing.",
            "hints": [
              "Separate fit from stability.",
              "Consider regime and specification changes.",
              "Use chronological holdout and diagnostics."
            ],
            "commonWrong": "Explained in-sample variance is not a guarantee of future explanatory power."
          },
          {
            "id": "factor-6-08",
            "level": "hard",
            "q": "Design a falsification check for a claimed systematic signal without using the final holdout for tuning.",
            "a": "Prespecify a plausible null or placebo transformation, run it only within training/validation design, compare against the same universe and cost assumptions, and document all tested variants. Keep the final holdout untouched.",
            "hints": [
              "State what should not predict.",
              "Match the evaluation protocol.",
              "Do not adapt the test after seeing the final holdout."
            ],
            "commonWrong": "A placebo selected after seeing the result is another tuning choice."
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
