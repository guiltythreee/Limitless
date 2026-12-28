// Finance-specific econometric applications. General statistics and stochastic-process foundations remain in their canonical Mathematics/Quant courses.
// Synthetic educational datasets only; no live signal claims or trading recommendations.
export const QUANT_CURRICULUM_ECONOMETRICS = {
  "econometrics": {
    "title": "Econometrics for Financial Research",
    "level": "Advanced undergraduate; requires regression, probability, statistics and basic Python",
    "hours": "About 30 hours across 6 lessons, a research project and checkpoint",
    "intro": "Financial econometrics studies conditional relationships, dependence, non-stationarity, volatility and identification in financial data. The Statistics and Stochastic Processes courses provide general foundations; this course focuses on econometric methods and their assumptions in financial research. Examples are synthetic and do not claim predictive performance or provide trading recommendations.",
    "outcomes": [
      "Specify regression models and distinguish association, prediction and causal identification.",
      "Choose covariance estimators appropriate to heteroskedasticity and serial dependence.",
      "Diagnose unit roots, spurious regression and cointegration using correct residual-test assumptions.",
      "Derive and diagnose ARCH/GARCH conditional-variance models.",
      "Interpret panel and factor regressions with dependence-aware uncertainty.",
      "Evaluate event-study, IV, difference-in-differences and chronological forecast designs."
    ],
    "lessons": [
      {
        "title": "Lesson 1. Financial regression, specification and identification",
        "time": "5 hours",
        "teach": [
          "Opening problem: a regression of a synthetic asset return on a market return produces a slope of 1.4. Explain what that coefficient means and why it is not automatically a causal effect or a forecast.",
          "Write y_t=α+βᵀx_t+ε_t. Ordinary least squares chooses coefficients to minimise the sum of squared residuals. Under a correctly specified linear conditional-mean model and E[ε_t|X]=0, the OLS coefficient has a conditional interpretation; without exogeneity, it may be biased or inconsistent. State the sampling scheme, timing and conditioning information before interpreting β.",
          "The normal equations are XᵀX β̂=Xᵀy. If X has full column rank, β̂=(XᵀX)⁻¹Xᵀy. The fitted values are projections onto the column space of X. Collinearity makes the inverse unstable or undefined; it does not mean the model has discovered a stronger relationship.",
          "Omitted-variable bias arises when an omitted determinant of y is correlated with an included regressor. Measurement error, simultaneity, selection and look-ahead leakage create different problems and require different remedies. Robust standard errors do not repair a misspecified conditional mean or endogeneity.",
          "Failure case: a high R² between two trending price levels may be spurious. Regression fit alone does not establish a stable economic relation; examine stationarity, residual behaviour, timing, alternative specifications and out-of-sample performance."
        ],
        "worked": [
          {
            "q": "Given y=(2,4,6) and a fitted model ŷ=(1,3,5), compute residuals and sum of squared errors.",
            "a": "Residuals are (1,1,1); the sum of squared errors is 1+1+1=3."
          },
          {
            "q": "A model is y=0.2+1.4x+ε. Interpret the slope when x and y are returns measured in percentage points.",
            "a": "A one-percentage-point increase in x is associated with a 1.4-percentage-point increase in the conditional fitted value of y, holding other included regressors fixed. It is not causal without identification assumptions."
          },
          {
            "q": "Why can a regression with a very high R² still be spurious?",
            "a": "Two unrelated non-stationary series can share stochastic trends and produce high apparent fit and autocorrelated residuals. Stationarity/cointegration analysis and economic identification are needed before interpreting the coefficient."
          }
        ],
        "exercises": [
          {
            "id": "econ-reg-01",
            "level": "foundation",
            "q": "What quantity does OLS minimise?",
            "a": "The sum of squared residuals, Σ_t(y_t−x_tᵀβ)².",
            "hints": [
              "Write the residual for each observation.",
              "Square each residual.",
              "Add across observations."
            ],
            "commonWrong": "OLS does not minimise the sum of absolute residuals."
          },
          {
            "id": "econ-reg-02",
            "level": "foundation",
            "q": "What is the difference between a fitted value and a residual?",
            "a": "The fitted value is the model prediction; the residual is observed minus fitted.",
            "hints": [
              "Compare y_t and ŷ_t.",
              "Subtract prediction from observation.",
              "Keep the sign convention explicit."
            ],
            "commonWrong": "A residual is not the prediction error in absolute value unless explicitly defined that way."
          },
          {
            "id": "econ-reg-03",
            "level": "interview",
            "q": "Why is E[ε|X]=0 central to the usual OLS interpretation?",
            "a": "It makes regressors orthogonal in conditional expectation to the error, supporting unbiasedness/consistency under the other sampling and rank assumptions. If violated, coefficients can absorb omitted or simultaneous influences.",
            "hints": [
              "Consider the relation between X and unobserved determinants.",
              "Use the conditional mean of the error.",
              "Distinguish association from identification."
            ],
            "commonWrong": "A large sample does not make endogeneity disappear."
          },
          {
            "id": "econ-reg-04",
            "level": "interview",
            "q": "Two predictors have correlation 0.999. What is likely to happen to coefficient estimates and why?",
            "a": "The design matrix becomes ill-conditioned; individual coefficients can have large standard errors and be sensitive to small data changes even if fitted values remain stable.",
            "hints": [
              "Think about nearly dependent columns.",
              "Consider XᵀX and its eigenvalues.",
              "Separate prediction from coefficient identification."
            ],
            "commonWrong": "High collinearity does not necessarily destroy all predictive fit, but it weakens attribution to individual regressors."
          },
          {
            "id": "econ-reg-05",
            "level": "hard",
            "q": "Give a simple omitted-variable-bias argument for a regression of y on x when the true model also contains z.",
            "a": "If the true model is y=βx+γz+u and z is omitted, the fitted slope is approximately β+γ Cov(x,z)/Var(x). Bias requires both γ≠0 and Cov(x,z)≠0.",
            "hints": [
              "Write the true model.",
              "Project z onto x.",
              "Substitute the projection into the regression."
            ],
            "commonWrong": "An omitted variable alone is not enough; its association with x and effect on y matter."
          },
          {
            "id": "econ-reg-06",
            "level": "hard",
            "q": "A feature uses a value published after the prediction timestamp. Explain why HAC errors or a larger sample cannot repair the resulting inference.",
            "a": "The feature violates the information set available at the prediction time, creating look-ahead leakage. Robust covariance estimators change uncertainty calculations, not the timing or causal validity of the data.",
            "hints": [
              "Define the prediction-time information set.",
              "Identify the temporal violation.",
              "Distinguish data validity from standard-error estimation."
            ],
            "commonWrong": "A standard-error correction cannot make future information available in the past."
          }
        ]
      },
      {
        "title": "Lesson 2. Heteroskedasticity, serial dependence and HAC inference",
        "time": "5 hours",
        "teach": [
          "Opening problem: a regression residual has positive autocorrelation and its variance changes over time. Explain why the usual OLS standard error can be misleading even if the coefficient estimate itself remains useful.",
          "Homoskedasticity means conditional error variance is constant; heteroskedasticity means it varies with observations. Serial correlation means errors at different times are dependent. Under exogeneity, OLS coefficients can remain consistent in settings with heteroskedasticity or serial correlation, but the conventional covariance formula is generally wrong and OLS may be inefficient.",
          "The heteroskedasticity-robust sandwich covariance has the form (XᵀX)⁻¹XᵀΩ̂X(XᵀX)⁻¹, with Ω̂ built from squared residuals. HAC estimators extend the middle matrix to include weighted lagged cross-products. The kernel and bandwidth determine which lags contribute; inference depends on suitable weak-dependence and moment conditions.",
          "Overlapping return horizons mechanically induce serial dependence. If a 20-day return is computed each day, adjacent observations share 19 daily returns. Treating them as independent exaggerates the effective sample size. Non-overlapping sampling or a dependence-aware estimator may be appropriate, depending on the estimand.",
          "Failure case: HAC standard errors do not fix endogeneity, structural breaks, non-stationarity or a wrong regression equation. A robust covariance estimator protects only against specified forms of covariance misspecification under its assumptions."
        ],
        "worked": [
          {
            "q": "Residual variance is four times larger in one regime than another. What assumption fails?",
            "a": "Homoskedasticity fails. The conditional error variance changes across regimes."
          },
          {
            "q": "Daily observations of a 5-day rolling return overlap. Why are adjacent errors dependent?",
            "a": "They share four of the five daily return increments, so their innovations overlap mechanically."
          },
          {
            "q": "What does a HAC estimator add beyond heteroskedasticity-robust covariance?",
            "a": "It also estimates long-run covariance by incorporating weighted lagged cross-products, addressing serial dependence under appropriate assumptions."
          }
        ],
        "exercises": [
          {
            "id": "econ-hac-01",
            "level": "foundation",
            "q": "Define heteroskedasticity.",
            "a": "The conditional variance of the regression error is not constant across observations.",
            "hints": [
              "Focus on variance, not mean.",
              "Condition on the regressors or information set.",
              "Compare variance across observations."
            ],
            "commonWrong": "Heteroskedasticity is not the same as a nonzero conditional error mean."
          },
          {
            "id": "econ-hac-02",
            "level": "foundation",
            "q": "What does HAC stand for?",
            "a": "Heteroskedasticity- and autocorrelation-consistent.",
            "hints": [
              "It addresses two forms of covariance misspecification.",
              "The second concerns dependence over time.",
              "Name both."
            ],
            "commonWrong": "HAC is not a model for the conditional mean."
          },
          {
            "id": "econ-hac-03",
            "level": "interview",
            "q": "Why can conventional OLS standard errors be too small when residuals are positively autocorrelated?",
            "a": "The usual formula treats observations as uncorrelated; positive dependence reduces the effective information relative to the nominal sample size, so the naive variance estimate can understate uncertainty.",
            "hints": [
              "Recall the variance of a sum with covariance terms.",
              "Positive covariance adds variance.",
              "The iid formula omits those terms."
            ],
            "commonWrong": "Increasing the number of overlapping observations does not create independent information."
          },
          {
            "id": "econ-hac-04",
            "level": "interview",
            "q": "A researcher uses HAC errors with a bandwidth of zero. What dependence is captured?",
            "a": "Only the contemporaneous heteroskedasticity-robust component is retained; no lagged autocovariance terms are included.",
            "hints": [
              "Interpret the lag window.",
              "What terms remain when maximum lag is zero?",
              "Compare with a heteroskedasticity-robust estimator."
            ],
            "commonWrong": "HAC with zero lag does not correct serial dependence."
          },
          {
            "id": "econ-hac-05",
            "level": "hard",
            "q": "Explain why a Newey–West bandwidth that is too short can leave inference unreliable.",
            "a": "Material serial dependence beyond the selected lag is omitted from the long-run covariance estimate. The resulting standard errors can remain biased; bandwidth sensitivity and dependence diagnostics should be reported.",
            "hints": [
              "Think of omitted lagged covariance terms.",
              "Consider long-memory or slow-decaying dependence.",
              "A finite bandwidth is a modelling choice."
            ],
            "commonWrong": "Calling an estimator HAC does not make its bandwidth choice irrelevant."
          },
          {
            "id": "econ-hac-06",
            "level": "hard",
            "q": "A regression has structural breaks and the analyst uses HAC errors. Explain why the reported confidence interval may still be invalid.",
            "a": "HAC methods rely on stability/weak-dependence conditions and a correctly specified mean. A structural break changes the parameter or data-generating process; robust covariance alone cannot restore a single stable coefficient interpretation.",
            "hints": [
              "Identify the stationarity or stability assumption.",
              "Separate covariance correction from parameter stability.",
              "Consider fitting regimes or explicitly modelling breaks."
            ],
            "commonWrong": "HAC handles selected dependence patterns, not arbitrary regime shifts."
          }
        ]
      },
      {
        "title": "Lesson 3. Unit roots, cointegration and error correction",
        "time": "5 hours",
        "teach": [
          "Opening problem: two independent random walks often produce a high R² when regressed in levels. Explain why differencing can remove the spurious relationship, and why differencing is not always the correct final model.",
          "A process with a unit root is non-stationary in levels but may become stationary after differencing; such a process is often called I(1). Regressing unrelated I(1) series in levels can produce spurious significance because conventional regression asymptotics do not apply. Unit-root tests have low power in short samples and are sensitive to deterministic terms and structural breaks.",
          "Two I(1) series are cointegrated if some nonzero linear combination is stationary. In a two-step Engle–Granger approach, estimate a levels relation and test its residual for a unit root using the appropriate residual-based critical values. The usual standalone ADF critical values are not interchangeable with Engle–Granger residual-test critical values.",
          "If y_t−βx_t is stationary, deviations from the long-run relation can be modelled in an error-correction form such as Δy_t=α(y_{t−1}−βx_{t−1})+short-run terms+ε_t. A negative α under this sign convention means y responds to close the previous disequilibrium, subject to the model specification.",
          "Failure case: differencing every non-stationary series can discard a meaningful long-run equilibrium relation. Conversely, assuming cointegration because two price series look related can produce false conclusions. Test integration orders, deterministic terms, breaks, residual stationarity and stability."
        ],
        "worked": [
          {
            "q": "If X_t is a random walk X_t=X_{t−1}+ε_t with iid zero-mean innovations of variance σ², what is Var(X_t) when X₀ is fixed?",
            "a": "X_t=X₀+Σ_{i=1}^t ε_i, so Var(X_t)=tσ². The variance grows with time, showing non-stationarity."
          },
          {
            "q": "If y_t and x_t are I(1) but y_t−2x_t is I(0), what is the relationship called?",
            "a": "They are cointegrated with cointegrating vector (1,−2), under the stated integration assumptions."
          },
          {
            "q": "In Δy_t=α(y_{t−1}−βx_{t−1})+ε_t, interpret α=−0.2.",
            "a": "A positive deviation of y from its long-run relation contributes a negative adjustment to Δy; about 20% of that disequilibrium is corrected per period in this simplified specification."
          }
        ],
        "exercises": [
          {
            "id": "econ-coint-01",
            "level": "foundation",
            "q": "What does I(1) mean?",
            "a": "The series is non-stationary in levels but its first difference is stationary, under the stated model.",
            "hints": [
              "Consider the number of differences required.",
              "I(0) is stationary.",
              "I(1) needs one difference."
            ],
            "commonWrong": "I(1) does not mean the series has a linear trend."
          },
          {
            "id": "econ-coint-02",
            "level": "foundation",
            "q": "What is a spurious regression?",
            "a": "A regression that appears statistically strong because of shared non-stationary trends or other invalid dependence, despite no meaningful stable relation.",
            "hints": [
              "Think about unrelated random walks.",
              "In-sample fit can be high.",
              "Check residual stationarity and inference assumptions."
            ],
            "commonWrong": "A high R² by itself is not evidence of a genuine long-run relationship."
          },
          {
            "id": "econ-coint-03",
            "level": "interview",
            "q": "Why are Engle–Granger residual-test critical values different from ordinary ADF critical values?",
            "a": "The residuals are generated from an estimated first-stage regression, so their null distribution differs from that of a directly observed series. Residual-based cointegration critical values account for this estimation step.",
            "hints": [
              "The residuals are not raw observations.",
              "They depend on an estimated cointegrating vector.",
              "The test statistic's null distribution changes."
            ],
            "commonWrong": "Using ordinary ADF tables can give incorrect rejection decisions in the residual-based test."
          },
          {
            "id": "econ-coint-04",
            "level": "interview",
            "q": "If both variables are I(1), does that guarantee they are cointegrated?",
            "a": "No. Their levels may wander independently. Cointegration requires a linear combination that is stationary.",
            "hints": [
              "Consider two independent random walks.",
              "Check the residual combination.",
              "Integration order alone is not enough."
            ],
            "commonWrong": "Sharing an integration order is necessary in the standard setup, not sufficient for cointegration."
          },
          {
            "id": "econ-coint-05",
            "level": "hard",
            "q": "Show why the variance of a random walk with independent innovations grows linearly in time.",
            "a": "The random walk is the initial value plus a sum of t independent zero-mean innovations. Variances add, giving tσ²; therefore its unconditional variance is time-dependent.",
            "hints": [
              "Expand X_t recursively.",
              "Use independence to add variances.",
              "Compare Var(X_t) at different t."
            ],
            "commonWrong": "The variance of a random walk is not σ² at every date."
          },
          {
            "id": "econ-coint-06",
            "level": "hard",
            "q": "A cointegrating residual is stationary in one sample but not after a suspected structural break. What is the correct conclusion?",
            "a": "The evidence for a stable cointegrating relation is weak or regime-dependent. Test for breaks, consider regime-specific or time-varying relations, and do not present a single full-sample relation as invariant.",
            "hints": [
              "Stationarity is a sample and model claim.",
              "A break can change the equilibrium vector.",
              "Check stability explicitly."
            ],
            "commonWrong": "One full-sample residual test cannot certify a relationship across all regimes."
          }
        ]
      },
      {
        "title": "Lesson 4. Conditional volatility and ARCH/GARCH models",
        "time": "5 hours",
        "teach": [
          "Opening problem: returns have near-zero autocorrelation, but squared returns are strongly autocorrelated. Explain why a constant-variance model misses useful structure.",
          "An ARCH model makes conditional variance depend on past squared innovations. ARCH(1) is ε_t=σ_tz_t and σ_t²=ω+αε_{t−1}², with ω>0, α≥0 and standardised innovations z_t. It captures volatility clustering even when raw returns are weakly autocorrelated.",
          "GARCH(1,1) adds persistence in past conditional variance: σ_t²=ω+αε_{t−1}²+βσ_{t−1}². Under standard conditions with α+β<1, the unconditional variance is ω/(1−α−β). If α+β is close to one, shocks decay slowly; if it is at least one, the usual finite unconditional variance condition fails.",
          "Model diagnostics examine standardised residuals ẑ_t and their squares, distributional tails, persistence, parameter constraints and forecast calibration. Leverage effects arise when negative and positive shocks of equal magnitude have different volatility consequences; symmetric GARCH does not capture that asymmetry without an extension.",
          "Failure case: a high fitted persistence estimate does not prove that volatility is permanently high. Near-unit persistence may reflect breaks or regime mixtures. A model can fit volatility clustering in-sample but forecast poorly after a distribution shift."
        ],
        "worked": [
          {
            "q": "For ARCH(1) with ω=0.2, α=0.3 and previous shock ε²=4, compute current conditional variance.",
            "a": "σ²=0.2+0.3(4)=1.4."
          },
          {
            "q": "For GARCH(1,1) with ω=0.1, α=0.1 and β=0.8, compute unconditional variance.",
            "a": "α+β=0.9<1, so variance is 0.1/(1−0.9)=1."
          },
          {
            "q": "Why do squared-return autocorrelations matter when raw-return autocorrelations are small?",
            "a": "They indicate dependence in conditional magnitude or variance. A model can have unpredictable return signs but predictable volatility levels."
          }
        ],
        "exercises": [
          {
            "id": "econ-garch-01",
            "level": "foundation",
            "q": "What is the ARCH(1) conditional variance equation?",
            "a": "σ_t²=ω+αε_{t−1}², with ω>0 and α≥0.",
            "hints": [
              "Use the previous squared innovation.",
              "Add a positive baseline variance.",
              "State non-negativity constraints."
            ],
            "commonWrong": "ARCH(1) uses past squared shocks, not past conditional variance."
          },
          {
            "id": "econ-garch-02",
            "level": "foundation",
            "q": "What does α+β measure in a standard GARCH(1,1) model?",
            "a": "It measures persistence in conditional variance under the usual parameterisation.",
            "hints": [
              "Inspect how past shock and variance terms feed forward.",
              "The sum near one implies slow decay.",
              "It is not a direct correlation coefficient."
            ],
            "commonWrong": "α+β is not the unconditional variance."
          },
          {
            "id": "econ-garch-03",
            "level": "interview",
            "q": "For ω=0.05, α=0.15 and β=0.75, calculate the unconditional variance.",
            "a": "α+β=0.90, so Var(ε)=ω/(1−α−β)=0.05/0.10=0.5.",
            "hints": [
              "Check the persistence sum.",
              "Use the stationary variance formula.",
              "Verify the denominator is positive."
            ],
            "commonWrong": "Using ω/(α+β) reverses the role of the persistence terms."
          },
          {
            "id": "econ-garch-04",
            "level": "interview",
            "q": "A GARCH fit has α+β=1.02. What caution follows?",
            "a": "The standard finite unconditional variance formula does not apply; the process may be integrated or explosive in variance under the specification. Check constraints and consider whether breaks or a different model explain the persistence.",
            "hints": [
              "Check the condition α+β<1.",
              "Inspect the denominator of the unconditional variance.",
              "Do not report a finite stationary variance."
            ],
            "commonWrong": "A fitted conditional variance path can exist even when the usual finite unconditional variance condition fails."
          },
          {
            "id": "econ-garch-05",
            "level": "hard",
            "q": "Explain why standardised residuals should be checked for autocorrelation in both levels and squares.",
            "a": "Autocorrelation in levels suggests remaining conditional-mean structure; autocorrelation in squares suggests remaining conditional-variance structure. A model that handles only one can leave systematic dependence in the other.",
            "hints": [
              "Separate mean and variance equations.",
              "Think about z_t versus z_t².",
              "Diagnostics target different misspecifications."
            ],
            "commonWrong": "A zero autocorrelation in raw returns does not imply the variance model is adequate."
          },
          {
            "id": "econ-garch-06",
            "level": "hard",
            "q": "Give a counterexample to interpreting α+β near one as proof of a genuine long-memory volatility process.",
            "a": "A series with a one-time volatility regime shift can look highly persistent when fit with a stationary GARCH(1,1). The high α+β may approximate an omitted break rather than true long memory.",
            "hints": [
              "Imagine a low-volatility period followed by a high-volatility period.",
              "Fit one constant-parameter model across both.",
              "Explain how the break appears as persistence."
            ],
            "commonWrong": "Near-unit GARCH persistence and long memory are different statistical properties."
          }
        ]
      },
      {
        "title": "Lesson 5. Panel data, factor regressions and repeated observations",
        "time": "5 hours",
        "teach": [
          "Opening problem: a panel has many assets observed over many dates. Explain why pooling all rows and treating them as independent can understate uncertainty and confound asset-specific effects with explanatory variables.",
          "A panel dataset indexes units i and time t. A fixed-effects model y_it=α_i+βᵀx_it+ε_it allows each unit its own time-invariant intercept. The within transformation subtracts each unit's time mean, eliminating α_i. Coefficients are identified from within-unit variation; time-invariant regressors are absorbed by unit fixed effects.",
          "Repeated observations from the same unit are generally dependent. Cluster-robust covariance groups observations by the unit or dependence cluster, allowing within-cluster correlation under suitable large-cluster assumptions. Clustering by time may also matter when shocks are common across units; two-way clustering requires enough clusters in both dimensions.",
          "Factor regressions relate asset or portfolio returns to common factor returns. Time-series regressions estimate exposures; cross-sectional procedures such as Fama–MacBeth estimate period-by-period relationships and average the coefficients. Their standard errors must account for serial dependence in the coefficient sequence and for generated-regressor or factor-estimation uncertainty where material.",
          "Failure case: adding fixed effects does not automatically solve endogeneity, time-varying omitted variables, reverse causality or common shocks. Nor does clustering fix a wrong conditional mean. State the identifying variation and the assumed dependence structure."
        ],
        "worked": [
          {
            "q": "A panel has 10 assets and 100 dates. How many unit intercepts appear in a one-way asset fixed-effects model?",
            "a": "There are 10 unit-specific intercepts, one for each asset."
          },
          {
            "q": "What happens to a time-invariant asset characteristic under asset fixed effects?",
            "a": "It is collinear with the asset intercept and cannot be separately identified from within-asset variation."
          },
          {
            "q": "Why might two-way clustering be considered in an asset-date panel?",
            "a": "Errors may be correlated across time within an asset and across assets on a common date due to shared shocks."
          }
        ],
        "exercises": [
          {
            "id": "econ-panel-01",
            "level": "foundation",
            "q": "What does a unit fixed effect absorb?",
            "a": "All unit-specific time-invariant factors represented by the unit intercept.",
            "hints": [
              "Think of characteristics that do not change over time.",
              "The intercept differs by unit.",
              "Within transformation removes them."
            ],
            "commonWrong": "Fixed effects do not absorb every time-varying omitted variable."
          },
          {
            "id": "econ-panel-02",
            "level": "foundation",
            "q": "Why is a time-invariant regressor not separately identified with unit fixed effects?",
            "a": "It is perfectly collinear with the unit indicator/intercept and has no within-unit variation.",
            "hints": [
              "Subtract the unit time mean.",
              "A constant characteristic becomes zero.",
              "There is no remaining variation to estimate."
            ],
            "commonWrong": "More observations over time do not help if the variable never changes within a unit."
          },
          {
            "id": "econ-panel-03",
            "level": "interview",
            "q": "When would clustering by date be important in a panel of assets?",
            "a": "When residuals across different assets share date-specific shocks, such as common market-wide news, so same-date observations are not independent.",
            "hints": [
              "Consider cross-sectional dependence.",
              "Think of a common shock affecting many units.",
              "Choose the cluster to reflect the error dependence."
            ],
            "commonWrong": "Clustering only by asset does not necessarily capture cross-asset dependence on the same date."
          },
          {
            "id": "econ-panel-04",
            "level": "interview",
            "q": "What variation identifies β in a unit fixed-effects model?",
            "a": "Within-unit changes in the regressors over time, after removing unit-specific time-invariant means.",
            "hints": [
              "Write the within transformation.",
              "Subtract each unit's time average.",
              "The remaining variation is within-unit."
            ],
            "commonWrong": "Between-unit differences alone do not identify fixed-effects coefficients."
          },
          {
            "id": "econ-panel-05",
            "level": "hard",
            "q": "Explain why a two-way fixed-effects regression can still be biased when treatment timing is staggered and effects vary across units or time.",
            "a": "Conventional two-way fixed-effects estimators can combine comparisons with inappropriate weights, including already-treated units as controls, when treatment effects are heterogeneous. Identification requires an estimator and assumptions suited to the treatment design.",
            "hints": [
              "Think about the comparison groups over time.",
              "Allow treatment effects to vary.",
              "Inspect the implicit weights."
            ],
            "commonWrong": "Adding unit and time indicators does not guarantee valid causal identification under heterogeneous staggered effects."
          },
          {
            "id": "econ-panel-06",
            "level": "hard",
            "q": "A factor regression has a strong in-sample alpha but loses significance after Newey–West errors. What changed and what did not?",
            "a": "The coefficient estimate may be unchanged, but its estimated uncertainty increased after accounting for serial dependence. This weakens evidence against zero alpha; it does not prove the true alpha is exactly zero.",
            "hints": [
              "Separate coefficient from covariance estimate.",
              "Serial dependence changes standard errors.",
              "Interpret significance as uncertainty, not truth."
            ],
            "commonWrong": "A change in standard error is not the same as a change in the estimated coefficient."
          }
        ]
      },
      {
        "title": "Lesson 6. Identification, event studies and forecast evaluation",
        "time": "5 hours",
        "teach": [
          "Opening problem: an event study shows a return jump after an announcement. Explain what must be true before interpreting the jump as the announcement's causal effect.",
          "An event study defines an event time, an outcome, an estimation window and an event window. A simple abnormal return is realised return minus a benchmark-model prediction. The benchmark must be estimated without using event-window outcomes. Confounding news, anticipation, overlapping events and selective event inclusion can invalidate causal interpretation.",
          "Instrumental variables use a variable z that shifts an endogenous regressor x (relevance) while affecting outcome y only through x (exclusion), conditional on controls. Under additional assumptions, the ratio of reduced-form to first-stage effects identifies a local effect. Weak instruments create unstable estimates and unreliable conventional inference; exclusion is substantive and cannot be proved by a strong first stage.",
          "Difference-in-differences compares changes in treated and comparison groups. The key identifying assumption is parallel untreated trends, not equal outcome levels. Event-time plots can reveal pre-trends but cannot prove the assumption. Anticipation, spillovers, changing composition and staggered treatment effects require explicit treatment.",
          "Forecast evaluation must respect chronology. Compare predictions with a prespecified benchmark on a held-out sequence; do not randomly shuffle time series. Report loss functions, uncertainty and stability across regimes. The Diebold–Mariano framework compares predictive loss differentials under dependence assumptions; nested models and repeated model selection need special care.",
          "Failure case: testing many event windows, control groups, predictors and loss functions and reporting only the best result creates researcher degrees of freedom. Predefine the main specification, report sensitivity and account for the full search process."
        ],
        "worked": [
          {
            "q": "A treated group rises from 5 to 9 and a comparison group rises from 4 to 6. Compute the difference-in-differences estimate.",
            "a": "Treated change is 4; comparison change is 2. Difference-in-differences is 4−2=2."
          },
          {
            "q": "An instrument has a strong first stage but may affect y directly. Is it valid?",
            "a": "Not necessarily. Relevance is satisfied, but the exclusion restriction may fail; the IV estimate is not identified by the standard argument."
          },
          {
            "q": "A forecast model has lower mean squared error in-sample but higher error on a later test period. Which result is relevant for predictive evaluation?",
            "a": "The held-out chronological result is the relevant estimate of future predictive performance, subject to sample uncertainty and regime representativeness."
          }
        ],
        "exercises": [
          {
            "id": "econ-id-01",
            "level": "foundation",
            "q": "Name the two central instrumental-variable conditions.",
            "a": "Relevance of the instrument for the endogenous regressor and exclusion (no direct effect on the outcome outside that regressor), conditional on the model.",
            "hints": [
              "One condition concerns the first stage.",
              "The other concerns the causal pathway.",
              "Both are needed."
            ],
            "commonWrong": "A strong correlation with x alone does not establish a valid instrument."
          },
          {
            "id": "econ-id-02",
            "level": "foundation",
            "q": "What does the parallel-trends assumption mean in difference-in-differences?",
            "a": "In the absence of treatment, treated and comparison groups would have followed the same average outcome trend over the relevant period.",
            "hints": [
              "Focus on untreated potential outcomes.",
              "Compare changes, not levels.",
              "It is a counterfactual assumption."
            ],
            "commonWrong": "Parallel trends does not require equal group means before treatment."
          },
          {
            "id": "econ-id-03",
            "level": "interview",
            "q": "A difference-in-differences design has a treated change of −3 and a control change of −1. Compute the estimate and interpret the sign.",
            "a": "The estimate is −3−(−1)=−2. The treated group declined by two units more than the comparison group, under the identifying assumptions.",
            "hints": [
              "Compute each group's change first.",
              "Subtract the control change from the treated change.",
              "Interpret relative to the counterfactual."
            ],
            "commonWrong": "Subtracting post-treatment levels instead of changes gives the wrong estimand."
          },
          {
            "id": "econ-id-04",
            "level": "interview",
            "q": "Why does a strong first-stage F-statistic not prove the exclusion restriction?",
            "a": "It provides evidence that the instrument predicts the endogenous regressor, but says nothing by itself about whether the instrument has a direct path to the outcome or is correlated with omitted outcome determinants.",
            "hints": [
              "First stage is relevance.",
              "Exclusion is a different causal claim.",
              "Consider a direct instrument-to-outcome path."
            ],
            "commonWrong": "Instrument strength and instrument validity are distinct."
          },
          {
            "id": "econ-id-05",
            "level": "hard",
            "q": "Construct a failure case for an event study in which the event-window return is not a causal event effect.",
            "a": "Suppose a macroeconomic release and a company announcement occur in the same event window. The observed jump combines both shocks, so attribution to the company announcement is confounded even if the benchmark model was estimated correctly.",
            "hints": [
              "Introduce a simultaneous event.",
              "Explain the common cause of the observed return.",
              "Separate abnormal return from causal attribution."
            ],
            "commonWrong": "A statistically unusual abnormal return does not identify which event caused it."
          },
          {
            "id": "econ-id-06",
            "level": "hard",
            "q": "Why can choosing a forecast model by minimum error over many test windows invalidate the reported test error?",
            "a": "The test set has become part of model selection. The minimum across many noisy estimates is optimistically biased; use nested chronological validation or a final untouched evaluation period and disclose the search.",
            "hints": [
              "Identify repeated reuse of the test set.",
              "Consider the minimum of noisy estimates.",
              "Separate tuning and final evaluation."
            ],
            "commonWrong": "A time-ordered split is not enough if the test period is repeatedly used to choose the model."
          }
        ]
      }
    ],
    "project": {
      "title": "Financial econometrics model audit",
      "time": "6–8 hours",
      "brief": "Use synthetic return and price-level data with known data-generating mechanisms. The project tests whether econometric conclusions survive diagnostics and out-of-sample evaluation.",
      "tasks": [
        "Generate stationary returns, independent random walks and a cointegrated pair; record the true process before fitting models.",
        "Fit a levels regression to independent random walks, inspect R² and residual diagnostics, then compare with differenced and cointegration-aware specifications.",
        "Fit a conditional-mean regression with heteroskedastic and autocorrelated errors; compare conventional, heteroskedasticity-robust and HAC uncertainty estimates.",
        "Fit a GARCH(1,1) model to synthetic volatility-clustered returns; verify parameter constraints and inspect standardised residuals and squared residuals.",
        "Construct a small panel or event-study example and state the exact identifying assumptions, cluster structure and failure cases.",
        "Evaluate forecasts on a chronological holdout, report a benchmark, loss differential and sensitivity to the evaluation window."
      ],
      "check": "The report must state the data-generating process, information timing, integration order, covariance assumptions, identifying restrictions and validation design. A high R², small p-value or converged optimiser is not by itself evidence of a valid financial relationship."
    },
    "checkpoint": {
      "title": "Financial econometrics checkpoint",
      "questions": [
        {
          "q": "What OLS assumption supports the usual conditional-mean interpretation?",
          "a": "Exogeneity such as E[ε|X]=0, alongside the relevant sampling and rank conditions."
        },
        {
          "q": "What does HAC covariance estimation address?",
          "a": "Heteroskedasticity and autocorrelation in regression errors under suitable dependence assumptions."
        },
        {
          "q": "Why can independent random walks produce spurious regression?",
          "a": "Non-stationary stochastic trends invalidate conventional regression inference and can create high apparent fit."
        },
        {
          "q": "What does cointegration require for I(1) series?",
          "a": "A nonzero linear combination that is stationary."
        },
        {
          "q": "What critical values are needed for an Engle–Granger residual test?",
          "a": "Residual-based cointegration critical values, not ordinary standalone ADF critical values."
        },
        {
          "q": "What condition gives a finite unconditional variance in standard GARCH(1,1)?",
          "a": "α+β<1, with the usual positivity and moment assumptions."
        },
        {
          "q": "What variation identifies a unit fixed-effects coefficient?",
          "a": "Within-unit variation over time."
        },
        {
          "q": "What are the two central IV conditions?",
          "a": "Instrument relevance and exclusion, together with the other identifying assumptions."
        },
        {
          "q": "What is the central DiD identifying assumption?",
          "a": "Parallel untreated trends between treated and comparison groups."
        },
        {
          "q": "Why must forecast evaluation be chronological?",
          "a": "It preserves the information order and avoids training on observations from after the prediction target."
        }
      ]
    }
  }
};
