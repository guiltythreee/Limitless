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
            "Failure case: a high R² is not proof that the factors are correctly identified, stable or priced. Inspect residual structure, factor correlations, loading stability and the economic meaning of the construction.",
            "For a vector of asset returns rₜ=Bfₜ+εₜ, the covariance decomposition is Σᵣ=BΣ_fBᵀ+Σε only when Cov(fₜ,εₜ)=0. In the general case, Σᵣ=BΣ_fBᵀ+B Cov(f,ε)+Cov(ε,f)Bᵀ+Σε. The familiar diagonal-specific-risk model adds the stronger assumption that Σε is diagonal. These are distinct assumptions: factor orthogonality to residuals does not imply cross-sectional independence of residuals. A covariance audit should therefore inspect both the factor covariance and the residual covariance rather than treating every off-diagonal residual as zero by definition.",
            "Given a time-series matrix F of observed factor returns and asset-return matrix R, ordinary least squares estimates B=(FᵀF)⁻¹FᵀR when the relevant design matrix has full column rank. If factors are nearly collinear, FᵀF is ill-conditioned: fitted returns may remain stable while individual loadings become imprecise. The rank condition is not a formality; it determines whether separate exposures can be estimated. Report factor correlations, singular values or condition diagnostics, coefficient covariance and sensitivity to the estimation window. A pseudoinverse produces one numerical solution but does not create economic identification.",
            "A covariance model and a pricing model are not interchangeable. A factor can explain co-movement without carrying a nonzero expected premium. A linear pricing restriction takes a form such as E[rᵢ]=βᵢᵀλ under stated assumptions and a defined return convention; testing it requires uncertainty for both estimated exposures and estimated premia. Latent-factor rotations preserve fitted covariance but generally transform the premium coordinates as well. Consequently, claims about a particular factor's premium require an identified factor definition, not merely a good covariance fit.",
            "For a portfolio with weights w, the factor exposure is β_p=Bᵀw and the factor-driven variance is wᵀBΣ_fBᵀw=β_pᵀΣ_fβ_p. Total variance also includes residual covariance, wᵀΣεw, and any factor-residual cross terms if orthogonality fails. This decomposition is useful only when the weight vector, factor covariance window and residual covariance assumptions refer to the same universe and period. A risk contribution attributed to one factor can depend on the chosen allocation convention when factors are correlated; marginal contributions and standalone variances should not be conflated.",
            "A traded factor is a return series generated by an explicit portfolio rule. Its definition includes the eligible universe, characteristic, ranking convention, breakpoint, weighting, rebalance schedule, lag, corporate-action handling and treatment of missing securities. Small changes in these choices can produce different return series and therefore different betas and premia. A factor name such as value or momentum is not a complete definition. Reproducible factor analysis requires the construction rule and its historical information set, not merely a ticker-like label or a vendor series name.",
            "Expected-return statements require more than a covariance decomposition. In a linear pricing representation E[r]=Bλ, λ is a vector of factor premia under the model's assumptions and return convention. Estimating λ from cross-sectional data introduces uncertainty in both B and the cross-sectional relation; a high time-series R² does not establish that λ is nonzero. Pricing errors, alternative factor sets, stability and the economic restrictions used to identify factors should be assessed separately from the quality of covariance reconstruction."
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
            "q": "A one-asset two-factor model has β=(1,2)′, Σf=[[1,0.3],[0.3,4]], Cov(f,ε)=(0.2,0.15)′ and Var(ε)=0.5. Compute the full return variance, compare it with the result obtained by imposing factor-residual orthogonality, and explain why the covariance assumptions must be stated rather than inferred from the factor-model notation.",
            "a": "The factor component is β′Σfβ=1+4(4)+2(1)(2)(0.3)=18.2. The cross term is 2β′Cov(f,ε)=2(0.2+2(0.15))=1.0, so Var(r)=18.2+1.0+0.5=19.7. Imposing orthogonality would give 18.7 and understate variance by 1.0. The notation r=β′f+ε alone does not imply Cov(f,ε)=0.",
            "hints": [
              "Start from Var(β′f+ε), retaining the two cross-covariance terms.",
              "Use Var(β′f)=β′Σfβ and Cov(β′f,ε)=β′Cov(f,ε).",
              "Calculate the orthogonal-residual special case separately and identify the difference."
            ],
            "commonWrong": "Dropping the factor-residual cross term silently imposes an additional orthogonality assumption."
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
            "q": "Two assets have loading matrix B=[[1,0.5],[-0.5,1]], portfolio weights w=(0.6,0.4)′, factor covariance Σf=[[4,1],[1,9]], and residual covariance Σε=[[0.25,0.10],[0.10,0.36]]. Assuming factor-residual orthogonality, compute the portfolio's factor exposure, factor variance, residual variance and total variance. Quantify the error from treating the factors as uncorrelated.",
            "a": "The portfolio factor exposure is βp=B′w=(0.4,0.7)′. Its factor variance is βp′Σfβp=4(0.4²)+9(0.7²)+2(0.4)(0.7)(1)=0.64+4.41+0.56=5.61. Residual variance is w′Σεw=0.6²(0.25)+0.4²(0.36)+2(0.6)(0.4)(0.10)=0.1956. Total variance is 5.8056. The diagonal-factor approximation gives 5.05+0.1956=5.2456, understating variance by 0.56.",
            "hints": [
              "Aggregate asset loadings using βp=B′w before calculating portfolio factor risk.",
              "Use the full quadratic form for factor variance and the residual covariance matrix for residual risk.",
              "Repeat only the factor calculation with the off-diagonal factor covariance set to zero, then compare totals."
            ],
            "commonWrong": "Portfolio factor exposure is B′w, not Bw; also, residual covariance contributes to portfolio variance even when factor-residual covariance is zero."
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
          "q": "Two assets have loading matrix B=[[1,0.5],[-0.5,1]], factor covariance Σf=[[4,1],[1,9]], and residual covariance Σε=[[0.25,0.12],[0.12,0.36]]. Assume residuals are uncorrelated with the factors. Compute the full return covariance matrix, compare it with the result obtained by incorrectly setting the residual covariance off-diagonal entries to zero, and interpret the residual correlation.",
          "a": "The factor component is BΣfB′=[[7.25,3.25],[3.25,9.00]]. Adding Σε gives Σr=[[7.50,3.37],[3.37,9.36]]. If residual covariance is incorrectly forced to be diagonal, the off-diagonal return covariance is 3.25 rather than 3.37, an understatement of 0.12. The residual correlation is 0.12/√(0.25·0.36)=0.40. Thus residuals share material cross-asset variation; calling all residual risk asset-specific would be incorrect. The decomposition is Σr=BΣfB′+Σε only because factor-residual covariance was assumed zero.",
          "hints": [
            "First calculate BΣfB′, retaining the off-diagonal factor covariance.",
            "Add the full residual covariance matrix entry by entry; do not discard its off-diagonal terms.",
            "Compute residual correlation as Cov(ε₁,ε₂)/√(Var(ε₁)Var(ε₂)) and compare the two return covariance matrices."
          ],
          "commonWrong": "Treating residual variances as diagonal by default silently removes the 0.12 residual covariance contribution and changes the implied cross-asset risk."
        },
          {
            "id": "factor-1-exercise-7",
            "level": "hard",
            "q": "A market factor explains 60% of the cross-sectional covariance in a synthetic universe. Adding two constructed factors raises the fitted share to 82%, but the added factors are highly correlated with the market factor and their loadings change sign across samples. What can be concluded about improved fit, and what cannot be concluded about pricing or identification?",
            "a": "The expanded model describes more sample covariance, but correlated factors and unstable loadings make separate attribution uncertain. Higher fitted covariance does not establish unique identification, nonzero expected premia, an equilibrium pricing restriction or causal mechanisms. Compare out-of-sample covariance fit, conditioning, loading stability and pricing errors under explicit restrictions; distinguish a descriptive factor representation from a priced factor model.",
            "hints": [
              "Separate in-sample covariance fit from out-of-sample stability.",
              "Inspect collinearity and loading sign changes.",
              "State what additional restrictions are needed for pricing claims."
            ],
            "commonWrong": "An increase in explained covariance is not evidence by itself that the added factors are uniquely identified or priced."
          },
          {
            "id": "factor-1-exercise-8",
            "level": "hard",
            "q": "A two-factor model has R²=0.92 in the full sample. In two chronological subperiods, the estimated loading vectors are (1.1,0.2) and (−0.3,1.4), while residual variance falls in the second period. Explain why the full-sample R² does not settle whether the factor representation is stable, and specify a defensible diagnostic comparison.",
            "a": "The high pooled R² measures in-sample variation explained by the pooled specification; it does not establish stable exposures. The loading vector changes materially, possibly indicating a structural break, changing factor definitions, collinearity or estimation noise. Compare uncertainty intervals and factor covariance by period, test prespecified stability/break hypotheses, inspect residual structure and report whether the pooled model masks distinct regimes. Lower residual variance in one period does not by itself resolve loading instability.",
            "hints": [
              "Separate pooled fit from parameter stability.",
              "Compare the two loading vectors and their uncertainty, not only residual variance.",
              "Consider break tests, factor covariance and residual diagnostics."
            ],
            "commonWrong": "A high pooled R² can coexist with unstable or regime-dependent loadings."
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
            "Failure case: survivorship bias, look-ahead, stale fundamentals, universe changes and revised data can create apparent predictability. A correct backtest uses point-in-time membership and point-in-time feature availability.",
            "A point-in-time observation should carry at least an economic reference period, first-publication timestamp, each revision timestamp, source identifier, and the vintage actually available at the decision time. If a signal is formed at time τ, its information set contains only values whose availability timestamp is no later than τ, subject to the market's actual decision cutoff and timezone. A date-only join can silently use after-close or next-day information. The valid join is an as-of join on availability time, not a retrospective join on the period the value describes.",
            "Cross-sectional standardisation is date-specific. For eligible observations xᵢₜ, the usual z-score is zᵢₜ=(xᵢₜ−x̄ₜ)/sₜ, but the definition of sₜ matters: population versus sample denominator, missing-value policy, weighting and the order of winsorisation all change the result. Rank transforms reduce sensitivity to magnitude but discard distance information and require a tie convention. Winsorisation changes tail values; trimming changes the universe. These transformations define different estimands and should be specified before looking at outcomes.",
            "Sector demeaning can be written x̃ᵢₜ=xᵢₜ−x̄_{g(i),t}; weighted demeaning replaces the group mean with a weighted mean. It removes between-sector level differences under that particular grouping and weighting, not every sector-related exposure. Small groups, changing classifications and missing constituents can make the estimate unstable. Because ranking, winsorisation and demeaning are nonlinear or sample-dependent operations, their order generally does not commute. Preserve the raw characteristic and every intermediate transformed value so the full pipeline can be audited.",
            "Universe membership is itself point-in-time data. A historically valid cross-section must account for additions, deletions, mergers, delistings, trading suspensions and corporate actions as they were known and effective. Dropping firms that later disappear conditions the sample on survival. Missingness is also potentially informative: complete-case filtering can change both the universe and the signal distribution. Report eligible counts before and after each filter, reasons for exclusion, delisting-return treatment and the concentration of the resulting portfolios.",
            "Fundamental characteristics require careful handling of accounting periods, filing dates, restatements and fiscal calendars. A value reported for a fiscal year-end may not be public until a later filing, and a restatement may replace the original value in a modern database. The historical feature must use the release vintage available at the formation timestamp. When ratios are formed, document numerator and denominator definitions, currency conversion, share-count conventions and rules for zero or negative denominators; otherwise apparently identical factor labels may encode different quantities.",
            "Corporate actions affect both the characteristic and the return used to evaluate it. Splits, distributions, mergers, spin-offs and delistings can alter prices, shares, identifiers and total-return histories. A consistent pipeline must define whether characteristics are split-adjusted, how identifiers are linked through corporate events, and how terminal returns are treated. A current identifier mapped backward without a dated security-master history can create accidental look-ahead or duplicate entities. Keep the security identifier, issuer identifier and effective dates distinct.",
            "Portfolio sorts introduce choices beyond the signal itself. Breakpoints may be computed on the full universe or a reference subset; ties may be split deterministically or assigned by a documented rule; weights may be equal, value-based or capped. Each choice changes membership and exposure. Report the number of eligible names, weight concentration, turnover and sector composition by date. A top-minus-bottom return should be accompanied by the construction rule and by a check that the two legs are comparable in coverage and data quality."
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
            "q": "Within each of two sectors, firms have characteristic values A=(2,4,6) and B=(10,12,14). Compute the raw cross-sectional mean and the sector-demeaned values. Explain which between-sector information is removed and which within-sector ordering remains.",
            "a": "The raw mean is 8. Sector means are 4 and 12, so demeaned values are A=(−2,0,2) and B=(−2,0,2). Demeaning removes the sector-level location difference while preserving each sector's within-sector ordering and relative deviations. It also makes the two sectors indistinguishable in absolute level under this transformed signal; this is a change in estimand, not a neutral formatting step.",
            "hints": [
              "Compute each sector mean separately.",
              "Subtract the appropriate sector mean from each observation.",
              "Compare the raw levels with the transformed within-sector values."
            ],
            "commonWrong": "Sector demeaning removes between-sector level variation, which may itself have been part of the original signal."
          },
          {
            "id": "factor-2-exercise-5",
            "level": "hard",
            "q": "Three assets have returns 2%, −1% and 0.5%. Their portfolio weights are equal in one construction and (0.6,0.3,0.1) in another. Compute both returns, compare each asset's contribution, and explain why the higher-return weighting is not evidence of a valid historical factor construction unless the weights were fixed before the return interval.",
            "a": "Equal-weight return=(2−1+0.5)/3=0.5%. The second return is 0.6(2%)+0.3(−1%)+0.1(0.5%)=0.95%. Contributions are (1.2%,−0.3%,0.05%). The weighted portfolio outperforms here because it assigns most weight to the positive-return asset. Both calculations are valid arithmetic; historical validity additionally requires weights and eligibility to be known before the measured returns, with a documented rebalancing and corporate-action convention.",
            "hints": [
              "Check each weight vector sums to one.",
              "Compute the three weighted contributions separately before summing.",
              "Separate realised arithmetic from point-in-time portfolio construction."
            ],
            "commonWrong": "A portfolio return calculation does not establish that its weights were historically available or implementable."
          },
                  {
          "id": "factor-2-exercise-6",
          "level": "hard",
          "q": "Six firms have characteristic values: Sector A = (100, 9, 8) and Sector B = (7, 6, 5). Using ascending global ranks with no ties, compute the final signal under two pipelines: (I) rank the raw values globally, then demean ranks within sector; (II) demean raw values within sector, rank the demeaned values globally, then demean those ranks within sector. Explain precisely how the extreme value affects each pipeline and why the operations do not commute.",
          "a": "Pipeline I: global ranks are A=(6,5,4), B=(3,2,1). Sector-demeaned ranks are A=(1,0,−1), B=(1,0,−1). The magnitude 100 has no influence beyond assigning the highest rank. Pipeline II: raw sector means are 39 and 6, so demeaned values are A=(61,−30,−31), B=(1,0,−1). Their global ascending ranks are A=(6,2,1), B=(5,4,3); sector-demeaned ranks are therefore A=(3,−1,−2), B=(1,0,−1). Here the extreme value shifts Sector A's raw mean and changes the relative ordering of demeaned observations across sectors. The pipelines differ because ranking is nonlinear: sector demeaning before ranking changes the values being ordered, while ranking first discards magnitude information before demeaning.",
          "hints": [
            "For Pipeline I, rank all six raw values from smallest to largest, then subtract each sector's mean rank.",
            "For Pipeline II, first calculate each sector's raw mean and demean each observation; rank all six demeaned values globally.",
            "Compare the two final within-sector rank vectors and identify where the value 100 enters the calculations."
          ],
          "commonWrong": "Assuming ranking and demeaning commute; a monotone rank transform removes magnitude information only if it is applied before raw-value demeaning."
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
          "q": "A date's intended top decile contains 20 firms before filtering. Missing-data rules remove 16, leaving four firms. The realised portfolio assigns 70% weight to one firm and equal weights to the other three. Compute the Herfindahl concentration H=Σwᵢ² and effective number of equally weighted positions 1/H; compare them with an equal-weight portfolio of the same four survivors. Explain why the nominal decile label is inadequate and identify the minimum diagnostics needed before comparing this date with others.",
          "a": "The realised weights are (0.70,0.10,0.10,0.10), so H=0.70²+3(0.10²)=0.52 and the effective number is 1/0.52≈1.92. An equal-weight four-name portfolio has H=4(0.25²)=0.25 and effective number 4. The nominal top-decile label hides both severe attrition and concentration: the realised portfolio has only four constituents and less than two equally weighted positions' worth of effective breadth. Report pre/post-filter counts, missingness by characteristic and outcome, realised weights and concentration, eligibility rules, sector/universe composition and uncertainty. Compare dates only under a consistent point-in-time filtering rule, and test sensitivity to the missingness policy because filtering may be non-random.",
          "hints": [
            "Write the four realised weights explicitly and sum their squares.",
            "The effective number is the reciprocal of the Herfindahl concentration; calculate the equal-weight benchmark separately.",
            "Distinguish the intended selection bucket from the portfolio actually formed after filtering and weighting."
          ],
          "commonWrong": "Treating four surviving names as four equally weighted independent positions ignores the 70% concentration and the selection induced by missing-data filtering."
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
            "Failure case: annualising a noisy IC or multiplying by square-root breadth assumes stable, independent opportunities and a valid mapping from forecasts to positions. Correlated names, common shocks, capacity and costs reduce effective breadth.",
            "For date t, a cross-sectional IC can be written ICₜ=Corr_s(xᵢₜ,Rᵢ,ₜ→ₜ₊h), where the correlation may be Pearson or Spearman and s denotes the eligible cross-section. The time-series mean of ICₜ is a second aggregation step; it is not the same object as pooling every asset-date pair into one correlation. Equal-date averaging gives each date equal influence, while pooling weights dates according to their eligible observations and dispersion. State the aggregation explicitly and preserve date-level estimates.",
            "The naive standard error s(IC)/√T assumes independent, identically distributed date-level IC observations. When forward returns overlap, adjacent ICs share realised return increments and are serially dependent. Cross-sectional dependence can also arise from common shocks, industry clusters or shared factor exposures. A dependence-aware variance estimate must reflect the actual sampling structure; HAC on the date series addresses certain temporal dependence but does not automatically correct cross-sectional sampling or an invalid universe. The effective information content is therefore smaller than the raw asset-date count suggests.",
            "A quantile profile should report more than the top-minus-bottom spread. For each bucket, show membership, weights, mean and dispersion of forward returns, turnover and uncertainty; show the long-short portfolio separately. A monotone profile can support a graded association, while a positive endpoint spread with irregular interior buckets may indicate tail concentration or nonlinearity. Repeatedly changing bucket count, breakpoints, horizon or weighting until the profile looks clean creates a multiple-search problem. Keep the full prespecified profile and disclose all material variants.",
            "IC multiplied by the square root of breadth is an idealised heuristic, not an identity. It relies on assumptions about independent opportunities, stable forecast quality, portfolio construction and the mapping from forecasts to realised risk-adjusted returns. With correlated assets, a raw count N overstates independent breadth; with serially overlapping positions, time observations are not independent either. Estimation error, constraints, turnover and costs further weaken the mapping. Use it only as a diagnostic intuition and report uncertainty under the dependence actually present.",
            "Spearman IC is Pearson correlation applied to ranks, so it measures monotone ordering rather than linear return magnitude. Ties require a rank convention, and a small cross-section can make the statistic discrete and unstable. Pearson IC instead responds to magnitude and can be dominated by extreme observations. Neither is universally superior: choose the statistic to match the hypothesis, report the choice before evaluation and use consistent tie, missingness and weighting rules across dates.",
            "An average IC can conceal changing signs or a small number of influential dates. Preserve the full time series, its distribution, fraction of positive periods, quantiles, subperiod behaviour and sensitivity to the universe. If a confidence interval is reported, state the estimator and dependence assumptions. A t-statistic based on date-level ICs is not a substitute for checking whether the signal's cross-sectional coverage or measurement definition changes over time.",
            "Forward horizons are not independent merely because they have different labels. Cumulative returns over one, three and six months share underlying increments, and daily observations of a monthly horizon overlap heavily. Comparing their point estimates requires inference for the differences, accounting for their covariance. A plotted decline is descriptive; a fitted decay curve adds functional-form assumptions and should be tested against alternatives rather than inferred from two or three selected horizons."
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
            "q": "Two dates have cross-sectional ICs 0.30 and −0.10, based on 50 and 200 eligible assets respectively. Compute (i) the equal-date mean IC and (ii) the eligible-asset-count-weighted mean of the two date-level ICs. Explain why these two summaries answer different aggregation questions and why neither can automatically be called the pooled asset-date correlation.",
            "a": "The equal-date mean is (0.30−0.10)/2=0.10. The asset-count-weighted mean is [50(0.30)+200(−0.10)]/(50+200)=(15−20)/250=−0.02. Equal-date averaging gives each date equal influence; count weighting gives the larger cross-section more influence. The pooled correlation calculated from all asset-date pairs is generally not either weighted average because it also depends on within-date signal and return dispersions, means and cross-date composition. State the estimand and aggregation rule rather than treating these summaries as interchangeable.",
            "hints": [
              "Calculate the arithmetic mean of the two date-level ICs.",
              "For the second summary, weight each date-level IC by its eligible asset count and divide by 250.",
              "A pooled correlation is computed from the underlying observations, not by simply averaging date-level correlations."
            ],
            "commonWrong": "Pooling all asset-date rows does not in general equal an asset-count-weighted average of the date-level correlations."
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
            "q": "A signal has IC estimates (0.04,0.03,0.01,−0.02) at four prespecified horizons. The standard errors at the first and fourth horizons are 0.015 and 0.020, and the estimated correlation between those two IC estimators is 0.60. Calculate the first-to-fourth contrast, its standard error and a normal-approximation 95% interval. What does this establish, and what does it not establish about monotone decay across all four horizons?",
            "a": "The endpoint contrast is −0.02−0.04=−0.06. Its variance is 0.020²+0.015²−2(0.60)(0.020)(0.015)=0.000265, so its standard error is approximately 0.01628. The 95% interval is −0.06±1.96(0.01628), approximately [−0.0919,−0.0281], excluding zero under the stated normal approximation. This supports a negative endpoint contrast for the prespecified pair. It does not establish that every adjacent-horizon change is negative, that decay is linear or monotone, or that the pattern is stable in another sample. Those claims require joint or contrast-specific inference across horizons and appropriate treatment of any remaining selection and dependence.",
            "hints": [
              "Treat the first and fourth IC estimates as correlated estimators; include their covariance in the variance of a difference.",
              "Compute Var(IC₄−IC₁)=SE₄²+SE₁²−2ρSE₄SE₁.",
              "Interpret the endpoint contrast separately from the stronger claim that all adjacent differences are negative."
            ],
            "commonWrong": "A statistically negative endpoint contrast does not prove monotone decay across intermediate horizons."
          },
                  {
          "id": "factor-3-exercise-5",
          "level": "hard",
          "q": "A researcher tests 30 prespecified holding periods and selects the one with the largest estimated IC. At the selected horizon, IC=0.060 with standard error 0.025. Using a two-sided normal approximation, calculate the unadjusted z-statistic and p-value, then calculate the Bonferroni-adjusted p-value and compare it with a 5% family-wise threshold. Explain how dependence among horizons affects the correction and why a frozen chronological holdout is still useful.",
          "a": "The selected-horizon z-statistic is 0.060/0.025=2.40, giving an unadjusted two-sided normal p-value of approximately 0.0164. The Bonferroni-adjusted p-value is min(1,30×0.0164)=0.492, which is far above 0.05; equivalently, the per-horizon threshold is 0.05/30≈0.00167. Bonferroni controls family-wise error without requiring independence, so correlation among horizons does not invalidate the bound, although it can make it conservative. The calculation treats the reported standard error and normal approximation as valid; it does not repair leakage, unrecorded variants or misspecified dependence. A frozen chronological holdout evaluates the selected horizon after all choices are fixed, without reusing the selection sample.",
          "hints": [
            "Compute the selected estimate divided by its standard error.",
            "Convert z=2.40 to a two-sided normal p-value, then multiply by 30 and cap at 1.",
            "Bonferroni uses the number of tested horizons and does not assume independent tests; distinguish this correction from an untouched holdout."
          ],
          "commonWrong": "Comparing the unadjusted p-value with 0.05 ignores that the reported horizon was selected as the maximum among 30 candidates."
        },
          {
            "id": "factor-3-exercise-6",
            "level": "hard",
            "q": "Across a pooled sample, a signal has asset-level rank IC=0.12. Its five equal-weight quantile portfolios have mean forward returns (−0.1%, 0.2%, 0.1%, 0.5%, 0.0%) from Q1 to Q5. Compute the Q5−Q1 spread and the Spearman rank correlation between the five bucket labels (1–5) and their five mean returns. Explain why the positive IC does not imply a monotone or economically useful top-minus-bottom profile, and specify the diagnostics needed.",
            "a": "The Q5−Q1 spread is 0.0%−(−0.1%)=0.1 percentage point (10 bps). Ranking the five bucket returns from lowest to highest gives ranks (1,4,3,5,2); their Spearman correlation with bucket labels (1,2,3,4,5) is 0.30. Thus the asset-level rank IC of 0.12 and bucket-level rank association of 0.30 are both positive, but the bucket profile is not monotone: Q5 is below Q4 and Q3 is below Q2. They measure different aggregations and need not agree. A positive cross-sectional rank association does not establish a stable monotone payoff or a robust top-minus-bottom portfolio. Inspect date-level bucket profiles, constituent counts, weights, ties/outliers, uncertainty for each bucket and the spread, turnover/costs, and prespecified subperiod stability.",
            "hints": [
              "Compute the endpoint spread in percentage points, keeping the sign convention Q5−Q1.",
              "Rank the five returns from smallest to largest, then calculate the Spearman correlation of those ranks with bucket labels.",
              "Distinguish the asset-level rank IC from a correlation across only five aggregated bucket means; inspect uncertainty and portfolio construction."
            ],
            "commonWrong": "A positive rank IC does not force bucket means to increase at every quantile; the statistic, aggregation, weighting and sampling uncertainty differ."
          },
          {
            "id": "factor-3-exercise-7",
            "level": "hard",
            "q": "A signal is evaluated on 400 assets with equal marginal variances and average pairwise return correlation 0.65. For a first-order effective-breadth calculation, assume equicorrelation. Compute the effective number of independent assets using N_eff=N/[1+(N−1)ρ]. The strategy also holds overlapping positions across adjacent dates. Explain why the cross-sectional calculation is not a complete uncertainty estimate and identify the additional dependence that must be handled.",
            "a": "Under the equicorrelation approximation, N_eff=400/[1+399(0.65)]=400/260.35≈1.54. Thus 400 names provide only about 1.54 independent-asset equivalents for the variance of an equally weighted mean under this deliberately strong common-correlation assumption. This is an illustrative breadth calculation, not a universal measure of information or a substitute for the actual covariance matrix. Overlapping positions create serial dependence across dates in addition to cross-sectional dependence. A defensible uncertainty analysis must respect both dimensions—for example, with a resampling or covariance estimator matched to the panel and holding-period design—and report sensitivity to assumptions about correlation and temporal dependence.",
            "hints": [
              "Use the equicorrelation variance identity: Var(mean)=σ²[1+(N−1)ρ]/N.",
              "Set that variance equal to σ²/N_eff and solve for N_eff.",
              "State explicitly that the formula addresses cross-sectional dependence only; overlapping positions add a time-series dependence dimension."
            ],
            "commonWrong": "The value 1.54 is an equicorrelation-based effective breadth, not the exact number of independent observations in a panel with heterogeneous correlations and serial overlap."
          },
          {
            "id": "factor-3-exercise-8",
            "level": "hard",
            "q": "A synthetic signal has gross long-short spread 80 bps, estimated costs 95 bps, and a cost-model uncertainty range of 70–120 bps. Compute the net-spread range and explain what conclusion is robust across the range.",
            "a": "Net spread ranges from 80−120=−40 bps to 80−70=10 bps; at the central 95-bps estimate it is −15 bps. The sign is not robust to the stated cost uncertainty. Report gross and net estimates separately, the cost range and its assumptions, turnover normalisation, and uncertainty in both spread and costs; do not present a single central estimate as decisive.",
            "hints": [
              "Subtract the high and low cost estimates from gross spread.",
              "Check whether zero lies inside the resulting net range.",
              "Distinguish a central estimate from a robust sign conclusion."
            ],
            "commonWrong": "A negative central net estimate is not a robust negative conclusion if plausible costs make the range cross zero."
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
            "Failure case: a statistically significant intercept in one specification does not establish an investable or persistent premium. Distinguish estimation uncertainty, model uncertainty and selection across candidate signals.",
            "In a time-series regression rₚₜ−r_fₜ=αₚ+βₚᵀfₜ+εₚₜ, the intercept is conditional on the chosen factor set, sample, frequency and return convention. It changes when the benchmark changes. Under a correctly specified model and suitable sampling assumptions, α can be interpreted as an average return not explained by included factors; it is not automatically a causal effect or a forecast. Report units, annualisation convention, estimation window and whether factor returns are contemporaneous or lagged.",
            "OLS point estimates and their covariance estimates answer different questions. Heteroskedasticity- and autocorrelation-consistent estimators replace the conventional covariance estimate with a long-run covariance estimate using a kernel and bandwidth or lag truncation. The coefficient vector is unchanged, but standard errors can rise or fall depending on the dependence structure. HAC validity is asymptotic and depends on suitable weak-dependence and moment conditions; a very short sample, structural break or misspecified conditional mean is not repaired by changing the covariance estimator.",
            "In Fama–MacBeth estimation, each period t has a cross-sectional regression rᵢₜ=γ₀ₜ+zᵢₜᵀγₜ+uᵢₜ. The reported premium is commonly the time-series average γ̄=T⁻¹Σₜγₜ. Inference is based on variation across the period-specific estimates, with temporal dependence considered where relevant. This differs from a pooled panel regression, which imposes a different weighting and coefficient structure. The number of assets in each cross-section does not replace the number of time periods available for estimating the precision of γ̄.",
            "Estimated characteristics and factors are generated regressors. If a first-stage procedure estimates a factor or characteristic using the same observations later used in a second-stage regression, treating the generated quantity as fixed can omit first-stage uncertainty and may create mechanical dependence. A defensible bootstrap repeats the entire construction and regression pipeline within each resample; alternative constructions and carefully justified sample splitting can provide sensitivity checks. Inference conditional on a single estimated factor should be labelled as conditional rather than silently presented as if the factor were observed without error.",
            "The usual OLS covariance formula relies on assumptions about the conditional error variance and dependence. Under heteroskedasticity, the classical homoskedastic covariance estimator is generally inconsistent; under serial correlation, the long-run variance includes lagged covariance terms. HAC estimators approximate that long-run variance using a kernel and truncation choice. Results can be sensitive to lag length, especially in short samples. Report the chosen method and bandwidth, compare reasonable alternatives and avoid interpreting a single standard error as assumption-free.",
            "Fama–MacBeth standard errors are based on the time-series variation of period-specific slopes, not on the cross-sectional residual standard error from one pooled regression. With a short number of periods, the estimated slope distribution is noisy and conventional large-T approximations can be poor. Serial dependence in the slope sequence further changes uncertainty. Report T, the distribution of γₜ, the mean slope and the precise second-stage variance estimator; do not imply that thousands of assets compensate for only a few time periods.",
            "Errors-in-variables can attenuate or otherwise distort estimated relationships when regressors are measured with noise; the direction and magnitude depend on the error structure and correlations. Generated regressors add a related but distinct issue because their estimation uses data and procedures that may be statistically dependent on the second stage. Distinguish measurement error, first-stage estimation uncertainty, endogeneity and omitted-variable bias: they are not interchangeable labels and require different identification or sensitivity arguments."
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
            "q": "Six period-specific Fama–MacBeth slopes are 0.30, 0.10, 0.25, −0.05, 0.20 and 0.00. Compute their time-series mean, sample standard deviation, conventional standard error and normal-approximation t-statistic for a zero mean. Give the approximate 95% normal interval and explain why the number of assets in each cross-section does not make six time periods a large second-stage sample.",
            "a": "The mean slope is 0.80/6=0.1333. The sample standard deviation is approximately 0.14024, so the conventional standard error is 0.14024/√6≈0.05725 and the t-statistic is 0.1333/0.05725≈2.33. The normal-approximation 95% interval is 0.1333±1.96(0.05725)≈[0.0211,0.2455]. This calculation treats the six period slopes as independent for the conventional standard error and uses a normal critical value; with only six periods, finite-sample uncertainty and serial dependence can make that approximation unreliable. Cross-sectional asset counts help estimate each period's slope but do not increase the number of time-series observations used to estimate the mean slope's second-stage uncertainty.",
            "hints": [
              "Average the six period-specific slopes; do not pool the underlying asset observations.",
              "Calculate the sample standard deviation with denominator T−1, then divide by √T.",
              "State the independence and large-sample assumptions behind the conventional t-statistic and normal interval."
            ],
            "commonWrong": "The second-stage sample size is the number of time periods, not the total number of asset-period rows."
          },
          {
            "id": "factor-4-exercise-2",
            "level": "interview",
            "q": "Three period-specific cross-sectional regressions are centred within each period and have slopes γ₁=0.20, γ₂=0.10 and γ₃=−0.10. Their within-period regressor sums of squares are Sxx₁=10, Sxx₂=30 and Sxx₃=60. Compute (i) the equal-period Fama–MacBeth mean slope and (ii) the common slope from pooling all centred observations without period interactions. Explain why the pooled result can have the opposite sign and what each estimator targets.",
            "a": "The equal-period Fama–MacBeth mean is (0.20+0.10−0.10)/3=0.0667. With each period's regressor and outcome centred and no period interactions, the pooled OLS slope is weighted by the within-period regressor sums of squares: [10(0.20)+30(0.10)+60(−0.10)]/(10+30+60)=(2+3−6)/100=−0.01. The estimates differ because Fama–MacBeth gives each period equal weight, while pooled OLS gives greater influence to periods with more within-period regressor variation. The pooled sign is negative because the third period dominates this weighting. The two coefficients answer different questions; neither is a universal replacement for the other.",
            "hints": [
              "Compute the arithmetic mean of the three period-specific slopes for Fama–MacBeth.",
              "For pooled OLS with within-period centring and no period interactions, weight each slope by its Sxx.",
              "Compare the signs and identify which period dominates the pooled within-period variation."
            ],
            "commonWrong": "The pooled slope is not weighted only by the number of assets; in this centred setup its weights are the within-period regressor sums of squares."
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
            "q": "A portfolio regression estimates alpha=0.20% per month before adding a size factor and alpha=0.03% afterward. The size loading is 0.7, and the new alpha has HAC SE=0.08%. Compute the new t-statistic and give two distinct interpretations of the alpha change, including one limitation.",
            "a": "The new t-statistic is 0.03/0.08=0.375. The original intercept may have captured size-related return variation omitted from the smaller model; alternatively, the change may reflect collinearity or sample/specification sensitivity. The result is conditional on the chosen factor set and does not prove size is the unique causal explanation. Compare samples, coefficient covariance, fit and stability across reasonable specifications.",
            "hints": [
              "Compute the conditional t-statistic after adding size.",
              "Compare nested-model intercepts and the size loading.",
              "Separate omitted-exposure interpretation from collinearity/specification sensitivity."
            ],
            "commonWrong": "An alpha change after adding a factor is model-conditional attribution, not proof of a unique causal mechanism."
          },
          {
            "id": "factor-4-exercise-5",
            "level": "hard",
            "q": "A factor is first estimated from the same return panel used in a second-stage asset regression. A conventional second-stage calculation treats the estimated factor as fixed and reports coefficient SE=0.040. In a 500-replication bootstrap that re-estimates the factor and then refits the regression in every replication, the coefficient's bootstrap SE is 0.070. Compute the variance ratio and percentage increase in estimated variance. Explain what the comparison indicates and name two limitations or further checks.",
            "a": "The variance ratio is 0.070²/0.040²=0.0049/0.0016=3.0625. The bootstrap variance is therefore 3.0625 times the conditional variance, an increase of (3.0625−1)×100%=206.25%. In this synthetic comparison, treating the generated factor as fixed omits substantial factor-estimation uncertainty and materially understates the reported uncertainty. The bootstrap is informative only if its resampling scheme respects the time-series and cross-sectional dependence and the factor-estimation procedure is repeated correctly in every replication. Also report the bootstrap distribution/interval and sensitivity to alternative factor constructions or estimation universes; 500 replications may leave Monte Carlo error in tail quantiles.",
            "hints": [
              "Compare squared standard errors, not the standard errors themselves, to obtain a variance ratio.",
              "Calculate (0.070/0.040)² and convert the excess over one into a percentage.",
              "Explain that the bootstrap must repeat the first-stage factor estimation and preserve the dependence structure relevant to the data."
            ],
            "commonWrong": "The standard-error ratio is 1.75, but the variance ratio is 1.75²=3.0625; generated-regressor uncertainty is not captured by conditioning on the estimated factor."
          },
          {
            "id": "factor-4-exercise-6",
            "level": "hard",
            "q": "Two standardised regressors have sample correlation 0.98. Their estimated coefficients change from (0.7,0.2) to (0.1,0.8) after a small sample revision, while fitted values barely change. For a two-regressor model, calculate the variance-inflation factor for either coefficient and the corresponding standard-error inflation relative to orthogonal regressors, assuming the residual variance and sample size are unchanged. Explain the coefficient instability.",
            "a": "For either regressor, VIF=1/(1−r²)=1/(1−0.98²)=1/0.0396≈25.25. Under the stated comparison, the standard-error inflation factor is √VIF≈5.03 relative to an orthogonal design with the same residual variance and sample size. Near-collinearity means the design matrix has a weakly identified direction: many coefficient pairs produce similar fitted values, so small sample changes can move the individual estimates substantially while their combined fitted contribution remains similar. Report coefficient covariance and intervals, the condition diagnostics, joint tests and stability of the combined fitted contribution; do not assign separate economic interpretations without additional identification.",
            "hints": [
              "For two regressors, each regressor's R² when projected on the other is r².",
              "Use VIF=1/(1−R²), then take its square root to obtain the standard-error multiplier.",
              "Connect the large variance inflation to a weakly identified coefficient direction, not necessarily unstable fitted values."
            ],
            "commonWrong": "VIF≈25.25 is a variance multiplier; the standard-error multiplier is its square root, approximately 5.03."
          },
          {
            "id": "factor-4-exercise-7",
            "level": "hard",
            "q": "A factor regression has residual autocorrelation at lags 1–4 and a visible mean shift after a sample break. Explain why simply replacing conventional standard errors with HAC errors is insufficient, and outline the separate specification and inference questions.",
            "a": "HAC may adjust covariance estimates for certain heteroskedasticity and serial dependence, but it does not repair a changed conditional mean, omitted dynamics or a structural break. First investigate the mean shift and residual dynamics, assess stability and alternative specifications, and define the estimand across regimes. Only then choose an inference procedure appropriate to the remaining dependence and sampling assumptions.",
            "hints": [
              "Separate conditional-mean misspecification from covariance estimation.",
              "Interpret the mean shift as possible instability, not merely autocorrelation.",
              "State what HAC can and cannot change."
            ],
            "commonWrong": "Robust standard errors do not convert a misspecified or unstable model into a valid one."
          },
          {
            "id": "factor-4-exercise-8",
            "level": "hard",
            "q": "In a standardised cross-section, the population model is y=0.20x+0.60z+u, with Var(x)=Var(z)=1, Corr(x,z)=0.80 and Cov(x,u)=0. If z is omitted, calculate the population slope from regressing y on x alone. Then explain why this omitted-variable calculation still cannot establish a causal factor premium when x is constructed from the same contemporaneous asset returns being explained.",
            "a": "The omitted-variable slope is β̃ₓ=βₓ+β_z Cov(x,z)/Var(x)=0.20+0.60(0.80)=0.68. The omitted z contributes 0.48 to the apparent x slope, so the fitted association is more than three times the conditional coefficient 0.20. This calculation assumes the stated exogeneity condition for u and isolates one omitted-variable channel. If x is itself constructed using the dependent returns or contemporaneous return-responsive weights, mechanical overlap, simultaneity or shared shocks can violate that condition; the formula does not identify or remove those channels. A causal premium claim requires a defensible timing or exogenous-identification argument, not significance alone.",
            "hints": [
              "Use the omitted-variable formula β̃ₓ=βₓ+β_z Cov(x,z)/Var(x).",
              "Because x and z have unit variance, Cov(x,z)=Corr(x,z)=0.80.",
              "Separate the numerical omitted-variable bias from the additional identification problem created by contemporaneous factor construction."
            ],
            "commonWrong": "The omitted-variable formula quantifies one specified source of bias; it does not establish exogeneity or solve mechanical overlap and simultaneity."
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
            "Failure case: neutralising until a backtest looks attractive or selecting the best of hundreds of variants on one holdout consumes the holdout. Use nested chronological validation and report all material research degrees of freedom.",
            "Let Z contain an intercept and the exposures to remove, and let W be a positive-definite diagonal matrix of cross-sectional weights. Weighted least-squares residualisation is e=x−Z(ZᵀWZ)⁻¹ZᵀWx, provided ZᵀWZ is invertible. It satisfies ZᵀWe=0. Ordinary unweighted residualisation is the special case W=I. If the final portfolio uses a different weighting vector, the projection's orthogonality condition need not match the portfolio's exposure calculation. State the inner product, weights, date, universe and included columns whenever claiming neutrality.",
            "Residualisation removes only the linear component in the column space of Z under the selected metric. It does not guarantee zero exposure to omitted variables, nonlinear functions, interactions, changing future betas or exposures estimated with error. If columns of Z are collinear, the projection may be unstable or not uniquely parameterised; use rank diagnostics and define a defensible column basis. After neutralisation, recompute exposures on the resulting signal and on the final weighted portfolio, including plausible omitted exposures.",
            "Signal combination is a separate estimation problem. If signals are standardised independently, their covariance remains and determines the variance of a weighted combination: Var(wᵀx)=wᵀΣ_xw. Equal weights are transparent but not generally variance-minimising; inverse-covariance or regression-derived weights introduce estimation risk and can be unstable when Σ_x is poorly conditioned. All scaling, covariance estimation, regularisation and weight selection must occur inside the training data, with missingness and timestamp alignment handled consistently.",
            "Multiple-testing procedures answer different questions. Family-wise error control limits the probability of at least one false rejection across a family; false-discovery-rate procedures target the expected proportion of false discoveries among rejections under their assumptions. Correlated tests change the calibration and effective information in the family but do not erase selection bias. Preserve the complete tested family, dependence structure, discarded variants and decision history. A correction applied only to the reported winner cannot reconstruct an undocumented search.",
            "The projection formula requires the included design columns to have full rank under the selected weighting matrix. If an exposure is duplicated or nearly a linear combination of other columns, the inverse of ZᵀWZ may not exist or may be numerically unstable. Use a rank-revealing decomposition or a carefully specified independent basis, report dropped or combined columns, and avoid treating an arbitrary numerical regularisation as an economic identification restriction. Residual orthogonality should be verified numerically after every transformation and on the final portfolio.",
            "Covariance-aware signal combinations can be fragile because the inverse of an estimated covariance matrix magnifies noise in small-eigenvalue directions. Shrinkage, ridge penalties or constrained weights can improve numerical stability, but each introduces a tuning choice and changes the estimand. Estimate covariance and tune regularisation only within training data; report weight stability, effective number of contributing signals and sensitivity to estimation windows. A theoretically optimal weight under a known covariance matrix is not necessarily a reliable weight when that matrix is estimated.",
            "Multiplicity arises at several levels: alternative signal definitions, universes, horizons, transformations, portfolio weights, factor specifications and subperiods. Correcting only the final list of reported p-values misses unrecorded researcher degrees of freedom. Family-wise procedures and false-discovery-rate procedures control different error criteria and rely on assumptions about the test family. Preserve the full search ledger and distinguish exploratory hypotheses from a smaller set of prespecified confirmatory claims."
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
            "q": "A signal is residualised against the market exposure using an unweighted cross-sectional regression. On the same date, the final portfolio is value-weighted and its weighted market exposure is 0.12. Explain how both statements can be true and specify the calculation needed to assess the portfolio's actual neutrality.",
            "a": "Unweighted residualisation imposes 1′e=0 and m′e=0 under the ordinary inner product. It does not impose w′(e∘m)=0 for portfolio weights w, so the value-weighted portfolio can retain market exposure 0.12. Compute the final portfolio exposure using its actual signed weights and the same-date market betas; if neutrality is required under those weights, use a matching weighted projection and recheck out of sample.",
            "hints": [
              "Write the unweighted OLS normal equation.",
              "Write the weighted portfolio exposure separately.",
              "Identify the inner product that must match the neutrality claim."
            ],
            "commonWrong": "Zero unweighted cross-sectional covariance does not imply zero exposure of a value-weighted portfolio."
          },
          {
            "id": "factor-5-exercise-3",
            "level": "foundation",
            "q": "Three standardised signals have covariance matrix Σ=[[1,0.8,0.2],[0.8,1,0.1],[0.2,0.1,1]] and are combined with weights w=(0.5,0.3,0.2)′. Compute Var(w′x), separate the diagonal and pairwise-covariance contributions, and compare with the variance under an independence assumption.",
            "a": "The diagonal contribution is 0.5²+0.3²+0.2²=0.38. The pairwise contributions are 2(0.5)(0.3)(0.8)=0.24, 2(0.5)(0.2)(0.2)=0.04 and 2(0.3)(0.2)(0.1)=0.012, totalling 0.292. Thus Var(w′x)=w′Σw=0.672. Under independence it would be 0.38, so ignoring covariance understates variance by 0.292, or about 76.8% relative to the independence estimate. Standardising each input fixes its marginal variance but does not remove shared variation.",
            "hints": [
              "Expand w′Σw into squared-weight diagonal terms and twice each weighted covariance.",
              "Compute each of the three pairwise terms separately.",
              "Set only the off-diagonal covariances to zero for the independence comparison."
            ],
            "commonWrong": "The covariance terms appear twice in the quadratic form; standardised signals are not automatically independent."
          },
          {
            "id": "factor-5-exercise-4",
            "level": "interview",
            "q": "Two signals are standardised and combined with weights estimated by regression on the full sample, including the final two-year evaluation period. Explain the leakage, state a valid nested estimation sequence, and identify what must be frozen before final evaluation.",
            "a": "The full-sample regression uses outcomes from the evaluation period to choose combination weights, so the reported final result is selection-contaminated. Estimate scaling, covariance and combination weights using training data; choose regularisation and variants in validation data; freeze the full transformation and weights; then evaluate once on a chronological untouched holdout. Any later adjustment consumes that holdout and requires a new evaluation period.",
            "hints": [
              "List every fitted transformation and weight as a learned parameter.",
              "Assign training, validation and holdout roles.",
              "Explain why tuning after holdout inspection invalidates the final estimate."
            ],
            "commonWrong": "Signal weights are model parameters and must not be estimated using final-holdout outcomes."
          },
          {
            "id": "factor-5-exercise-5",
            "level": "hard",
            "q": "One hundred independent true-null hypotheses are tested at 5%. Compute the expected number of false positives and the probability of at least one. Then apply the Bonferroni threshold for a 5% family-wise error target and explain what this correction does not solve.",
            "a": "The expected false-positive count is 100(0.05)=5. Under independence, the probability of at least one is 1−0.95¹⁰⁰≈0.9941. The Bonferroni per-test threshold is 0.05/100=0.0005, which controls family-wise error at no more than 5% without requiring independence. It does not correct unrecorded hypotheses, data leakage, misspecified tests or selection outside the declared family.",
            "hints": [
              "Use linearity of expectation for the count.",
              "Use the complement probability for at least one false positive.",
              "Divide the family-wise target by the number of tests for Bonferroni and state its scope."
            ],
            "commonWrong": "A multiple-testing threshold only controls the declared test family under valid individual p-values; it cannot repair leakage or an incomplete search ledger."
          },
          {
            "id": "factor-5-exercise-6",
            "level": "hard",
            "q": "Eight prespecified hypotheses produce sorted two-sided p-values 0.001, 0.008, 0.012, 0.030, 0.041, 0.070, 0.110 and 0.400. Apply the Benjamini–Hochberg procedure at false-discovery rate q=5%: calculate the ordered critical values, identify the largest passing rank and state the rejection set. Compare this with Bonferroni control of family-wise error at 5%. Explain why the two procedures answer different questions and how dependence among tests affects the BH guarantee.",
            "a": "For m=8, the BH critical values (i/m)q are 0.00625, 0.01250, 0.01875, 0.02500, 0.03125, 0.03750, 0.04375 and 0.05000. The first three ordered p-values pass their respective thresholds: 0.001≤0.00625, 0.008≤0.01250 and 0.012≤0.01875. Rank four fails because 0.030>0.025, and all later ranks also fail, so k=3 and BH rejects the first three hypotheses. Bonferroni uses α/m=0.05/8=0.00625 and rejects only the first hypothesis. This is not a contradiction: Bonferroni controls the probability of at least one false rejection, whereas BH controls the expected false-discovery proportion among rejections under its assumptions and is generally less conservative. The standard BH guarantee holds under independence and certain positive-dependence conditions; arbitrary dependence may require a more conservative procedure such as Benjamini–Yekutieli or a justified dependence-aware resampling method. Neither procedure repairs an incomplete or undocumented hypothesis family.",
            "hints": [
              "Compute (i/8)×0.05 for each ordered rank i=1,…,8.",
              "Find the largest rank k for which p(k)≤(k/8)×0.05; reject all ranks 1 through k.",
              "For Bonferroni, compare each p-value with 0.05/8 and distinguish family-wise error from false-discovery rate."
            ],
            "commonWrong": "BH does not compare every p-value only with q, and its false-discovery guarantee is not identical to Bonferroni family-wise error control."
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
            "q": "Four assets have an unweighted-residualised signal e=(1,−1,−1,1), market exposures m=(1,1,−1,−1), sector exposures s=(1,−1,1,−1), liquidity exposures l=(1,2,3,4), and final capital weights w=(0.4,0.3,0.2,0.1). Verify that e is unweighted-orthogonal to the intercept, market and sector. Then compute the final portfolio's weighted signal exposures ∑wᵢeᵢxᵢ to market, sector and liquidity. What does this show about neutrality claims?",
            "a": "The unweighted inner products are ∑eᵢ=0, e′m=1−1+1−1=0, and e′s=1+1−1−1=0. Thus the residual is orthogonal to the included columns under the ordinary unweighted inner product. The weighted market exposure is ∑wᵢeᵢmᵢ=0.4−0.3+0.2−0.1=0.20. The weighted sector exposure is ∑wᵢeᵢsᵢ=0.4+0.3−0.2−0.1=0.40. The weighted liquidity exposure is ∑wᵢeᵢlᵢ=0.4−0.6−0.6+0.4=−0.40. Therefore unweighted residualisation does not guarantee neutrality under the final capital-weighted portfolio metric, and liquidity remains nonzero because it was omitted from the projection. Neutrality must be checked using the actual final signed weights and the complete exposure set relevant to the claim.",
            "hints": [
              "Check the three unweighted dot products separately: intercept, market and sector.",
              "For each final exposure, calculate the elementwise product wᵢeᵢxᵢ and sum it; retain the sign of eᵢ.",
              "Compare the unweighted normal-equation conditions with the portfolio's weighted exposure metric, and note that liquidity was not included."
            ],
            "commonWrong": "Orthogonality under one inner product does not imply orthogonality under another; omitting liquidity also makes any claim of full exposure neutrality incomplete."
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
            "Failure case: a reproducible pipeline can reproduce a biased result perfectly. Reproducibility is necessary, while valid timing, identification, robust inference and honest holdout discipline are separate requirements.",
            "Chronological validation must respect the information horizon of every label. If a training observation's forward-return label extends into a validation interval, the two sets are not independent merely because their signal dates differ. Purging overlapping label intervals and, where justified, applying an embargo can reduce leakage across boundaries. These procedures must be defined from the label horizon and sampling design, not selected after seeing results. Random splitting is generally unsuitable when the question is performance on future periods under temporal dependence.",
            "A placebo is informative only when it preserves nuisance structure relevant to the suspected artefact while disrupting the hypothesised signal relationship. A naive random shuffle may destroy serial structure, cross-sectional structure and missingness simultaneously, making the null comparison unrealistic. Define the null mechanism, state what is held fixed and what is randomised, run the same transformations and evaluation protocol, and inspect the distribution across many placebo replications. Systematically positive placebo results call the pipeline or null construction into question.",
            "Bootstrap and simulation uncertainty should be matched to the data-generating and sampling structure. Moving-block resampling preserves local sequences within sampled blocks but depends on approximate stability and a defensible block-length choice; stationary bootstrap randomises block lengths but retains related assumptions. Report sensitivity to block length and seed count. Neither method repairs look-ahead, omitted variables, a changing regime or a misdefined estimand. Simulation results should separate Monte Carlo error from uncertainty about the model assumptions.",
            "A reproducibility record must reconstruct both the computation and the research decision process. Preserve immutable data versions and availability timestamps, universe membership, transformation definitions, code commit, software environment, configuration, random seeds, all candidate variants, selection decisions, evaluation boundaries, benchmark definitions, cost units and output hashes. A deterministic replay can establish that an analysis was repeated; it cannot establish that the original information set or research design was valid. Report those validity questions separately.",
            "Every learned preprocessing step belongs inside the validation boundary. This includes imputation, winsorisation thresholds, standardisation means and variances, feature selection, factor estimation, covariance shrinkage and portfolio-weight optimisation. Fitting any of these using the full sample allows future distributional information to influence the historical test, even if the final regression itself is estimated only on training dates. Fit on training data, carry the frozen transformation forward and document how new observations are handled.",
            "Chronological splits should be designed around the actual research question and available history. A single final interval estimates performance in that interval, not a universal future expectation. Report the number and length of evaluation periods, regime coverage and sensitivity to plausible start/end choices without selecting a favourable window after inspection. If multiple holdout windows are inspected and used to alter the design, they become part of model selection; the final claim must reflect that adaptive process.",
            "Uncertainty in the final report has several layers: sampling variation conditional on the specification, uncertainty from estimated parameters, sensitivity to model and data choices, and uncertainty about whether the synthetic or historical data-generating assumptions are appropriate. A narrow confidence interval addresses only the first layer under its assumptions. Separate these layers in the report and avoid presenting precision from one estimator as if it covered every source of uncertainty."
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
            "level": "interview",
            "q": "A researcher compares four signal configurations using three inner chronological validation folds. Their mean validation scores are A=0.72, B=0.68, C=0.75 and D=0.70, so C is selected. A nested walk-forward evaluation, in which the complete inner selection is repeated using only each outer training window, produces outer-fold scores 0.41, 0.52 and 0.47. Compute the selected inner score and the mean outer score. Explain why the outer scores—not the winning inner score—are the relevant estimate of the selection procedure's out-of-sample performance, and state two safeguards required to make the nesting valid.",
            "a": "Configuration C is selected with inner mean score 0.75. The mean outer score is (0.41+0.52+0.47)/3=1.40/3≈0.467. The inner maximum is conditional on choosing the best of four candidates and is therefore selection-optimistic as an estimate of generalisation. Each outer score evaluates the entire selection procedure on data excluded from that outer training window; the inner folds must choose the configuration without access to the outer evaluation fold. Safeguards include preserving chronological order and fitting every data-dependent operation (such as imputation, scaling, feature selection and cost calibration) using only the relevant inner-training data. The three-fold outer mean is itself uncertain and should not be treated as a precise universal estimate.",
            "hints": [
              "Choose the largest of the four inner validation means, then average the three outer-fold scores.",
              "Distinguish the score used to select a candidate from an evaluation of the selection procedure.",
              "Check that outer evaluation data never influence inner selection or fitted preprocessing; preserve chronology in both levels."
            ],
            "commonWrong": "Reporting the maximum inner validation score as final out-of-sample performance ignores the selection step that produced that maximum."
          },
          {
            "id": "factor-6-exercise-2",
            "level": "interview",
            "q": "A researcher checks a two-year final holdout every month for 24 months and changes the signal after months 6, 12 and 18. Explain how the information flow changes the holdout's role and propose a valid reporting treatment for the observed result.",
            "a": "The holdout has repeatedly informed model changes, so it functions as an adaptive validation set rather than an untouched final test. The observed result should be labelled exploratory and the inspection/changes documented. A new chronological period, not previously inspected or used for decisions, is needed for a fresh final evaluation; repeated monthly peeking also requires inference that accounts for sequential selection if formal claims are made.",
            "hints": [
              "Track each inspection and the changes it informed.",
              "Reclassify the period according to its actual use, not its label.",
              "State what would be required for a new final evaluation."
            ],
            "commonWrong": "A holdout's role is determined by the decisions it informed, not by the date range's name."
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
            "q": "Two synthetic portfolios have the same factor-adjusted mean return. Portfolio A has turnover 40% and maximum name weight 3%; portfolio B has turnover 220% and maximum name weight 28%. Explain why the equal adjusted returns do not imply equal research quality, and list the additional comparisons needed.",
            "a": "The same adjusted mean can conceal very different trading frictions and concentration. Portfolio B may be more sensitive to cost assumptions, capacity, idiosyncratic events and estimation error. Compare gross and net results under consistent turnover-based costs, weight concentration, effective breadth, drawdowns, factor and residual exposures, uncertainty and stability across periods. No single metric establishes overall robustness.",
            "hints": [
              "Compare turnover and concentration before interpreting the shared return.",
              "Identify implementation and sampling risks implied by the differences.",
              "Specify complementary diagnostics and cost sensitivity."
            ],
            "commonWrong": "Equal average returns do not imply equal robustness when turnover and concentration differ."
          },
                  {
            "id": "factor-6-exercise-5",
            "level": "hard",
            "q": "A synthetic return series has 1,200 daily observations and an estimated mean of 0.025% per day. A moving-block bootstrap with 2,000 replications gives standard errors of 0.012%, 0.016%, 0.021% and 0.029% when block lengths are 5, 10, 20 and 40 days, respectively. Using a normal-approximation 95% interval for each result, calculate all four intervals and identify which include zero. Explain why the shortest-block result must not be selected merely because it gives the strongest apparent evidence, and state how block length should be justified.",
            "a": "Using mean ±1.96×SE, the intervals are: 5-day blocks, 0.025%±0.02352%=[0.00148%,0.04852%]; 10-day blocks, 0.025%±0.03136%=[−0.00636%,0.05636%]; 20-day blocks, 0.025%±0.04116%=[−0.01616%,0.06616%]; and 40-day blocks, 0.025%±0.05684%=[−0.03184%,0.08184%]. The 5-day interval alone excludes zero; the other three include zero. This sensitivity shows that the inference depends materially on the dependence preserved by the resampling scheme. Choosing five days because it produces the narrowest interval is outcome-driven tuning, not a defensible block-length rule. Justify block length from the sampling frequency, dependence horizon and a prespecified or established selection procedure; report a sensitivity range and explain the stability assumptions. A block bootstrap does not repair structural breaks, leakage or misspecification, and the normal intervals are approximations rather than bootstrap percentile intervals.",
            "hints": [
              "For each block length, calculate 1.96 times its reported standard error and add/subtract that margin from 0.025%.",
              "Check whether zero lies inside each interval; do not treat the narrowest interval as automatically best.",
              "Explain what longer blocks preserve and why block-length choice must be justified independently of the desired conclusion."
            ],
            "commonWrong": "The block length is a dependence-model choice, not a tuning parameter to minimise the standard error or maximise significance."
          },
                  {
          "id": "factor-6-exercise-6",
          "level": "hard",
          "q": "A factor loading is estimated as 0.8 over 80 pre-break observations and −0.3 over 20 post-break observations. Assume the regressor has the same second moment in both periods and each period's regression includes an intercept, so the pooled slope is the observation-count-weighted average of the two slopes. Compute the pooled slope. Explain how its sign can conceal the post-break relationship, and identify the evidence needed to assess the prespecified break.",
          "a": "Under the stated equal-second-moment condition, the pooled slope is (80×0.8+20×(−0.3))/100=(64−6)/100=0.58. The pooled estimate remains positive even though the post-break slope is negative, because the longer pre-break sample dominates the weighted average. A pooled positive loading therefore does not establish a stable positive relationship. Report both period-specific estimates with uncertainty, test the prespecified break using an appropriate stability procedure, inspect sensitivity to break dating and alternative specifications, and limit conclusions to the regimes supported by the data.",
          "hints": [
            "Use the stated weighting condition to form the observation-count-weighted average.",
            "Calculate the pre-break and post-break contributions separately before dividing by 100.",
            "Distinguish the pooled average from the sign and uncertainty of the post-break coefficient."
          ],
          "commonWrong": "A positive pooled slope does not imply that the slope is positive in every regime; the longer regime can dominate the average."
        },
          {
            "id": "factor-6-exercise-7",
            "level": "hard",
            "q": "Two simulation methods are compared on 20 matched random paths. The paired differences have mean 0.3 and sample standard deviation 0.2; an unpaired comparison has standard error 0.09. Compute the paired standard error and explain what the comparison establishes and does not establish.",
            "a": "The paired standard error is 0.2/√20≈0.0447, smaller than 0.09 in this example. Matched paths reduce comparison noise by controlling shared path variation. This is evidence of greater precision for this paired experiment, not proof of general superiority; repeat over independent seed sets and verify that the path pairing is valid for both methods.",
            "hints": [
              "Use s_d/√n for the paired differences.",
              "Compare the result with the supplied unpaired standard error.",
              "Limit the conclusion to the matched simulation design."
            ],
            "commonWrong": "Common random numbers improve precision only relative to the paired outcome variability and do not replace replication."
          },
          {
            "id": "factor-6-exercise-8",
            "level": "hard",
            "q": "A reported research result has a code commit and a random seed, but no data vintage, universe history, feature availability timestamps, configuration, cost assumptions or record of tried variants. Explain why it is not reproducible enough to audit and construct a minimum evidence record grouped by data, method and selection.",
            "a": "A commit and seed cannot reconstruct the information set, sample or research path. Data record: source, immutable version/vintage, point-in-time availability, universe membership and delistings. Method record: transformations, missing-data rules, code commit, environment/configuration, random seeds, portfolio/benchmark and cost units. Selection record: all variants tried, train/validation/holdout boundaries, inspection history, metrics and uncertainty. Preserve outputs and hashes so the exact result can be replayed.",
            "hints": [
              "Separate data lineage, computational method and research selection.",
              "Include timestamps and universe history, not just a download date.",
              "Record unsuccessful variants and every holdout inspection."
            ],
            "commonWrong": "Reproducibility includes the data and selection process, not only code and a random seed."
          },
          {
            "id": "factor-6-exercise-9",
            "level": "hard",
            "q": "A chronological evaluation block uses signal dates 31–40, and every observation has a three-session forward label whose interval is (t,t+3]. The candidate training set includes dates 1–60. Purge every pre-evaluation training date whose label interval intersects any evaluation label interval. Then suppose a purged cross-validation design also permits post-evaluation training dates and applies an explicitly defined three-session embargo on dates immediately after the evaluation block. Identify the pre-block dates removed and the post-block embargo dates. Explain why the purge and embargo solve different boundary problems and why neither replaces a strictly chronological final holdout.",
            "a": "The evaluation labels collectively cover (31,43], because the last evaluation signal date is 40 and its label ends at 43. A pre-block training label (t,t+3] intersects this interval when t<43 and t+3>31; among candidate dates 1–30, the dates removed are 29 and 30. The specified three-session post-block embargo removes dates 41, 42 and 43. Purging removes training observations whose outcome labels overlap the evaluation-label interval; the embargo excludes observations immediately after the evaluation block under the stated boundary policy, where nearby information and label overlap can contaminate a non-chronological fold. These are fold-construction safeguards, not proof of independence. A final future-period test must still be frozen in advance and evaluated without using its outcomes to revise the model.",
            "hints": [
              "The latest evaluation label ends at 40+3=43; express the union of evaluation-label intervals before checking intersections.",
              "For a pre-block training date t, test whether (t,t+3] intersects (31,43].",
              "Apply the explicitly stated post-block embargo separately; do not confuse it with the purge calculation."
            ],
            "commonWrong": "Removing only dates 31–40 misses pre-block training labels that reach into the evaluation-label interval; purge and embargo are distinct rules."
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
      "check": "A submission is complete only if it includes: (1) a reproducible synthetic data generator with documented parameters, seeds and a verified factor/residual covariance decomposition; (2) a point-in-time data table distinguishing reference, first-publication and revision timestamps, plus a quantified look-ahead comparison; (3) date-wise IC and quantile results with uncertainty that addresses overlapping horizons and cross-sectional dependence; (4) period-by-period time-series and Fama–MacBeth estimates with a clear comparison of coefficient estimates and conventional versus dependence-robust uncertainty; (5) neutralisation diagnostics under both the estimation inner product and portfolio weighting scheme, including omitted exposures; and (6) a complete experiment ledger, prespecified placebo, frozen chronological holdout, gross/net synthetic outcomes and cost sensitivity. Include code, configuration, environment, data-generation assumptions, all attempted variants, tables and a written limitations section. A result fails the audit if it uses future data, omits unsuccessful specifications, tunes on the final holdout, treats correlated observations as iid without justification, or claims conclusions beyond the known synthetic data-generating process."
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
