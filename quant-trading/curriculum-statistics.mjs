// Trading-specific statistics: empirical evidence, uncertainty and validation.
// Mathematical probability foundations remain in the canonical Probability course.
export const QUANT_CURRICULUM_STATISTICS = {
  statistics: {
    title: "Statistics for quantitative strategy research",
    level: "Uses probability and basic algebra; no prior trading experience assumed",
    hours: "About 30–36 hours across 6 lessons, a research project and a checkpoint",
    intro: "This course teaches the statistical workflow needed to decide whether a trading idea is supported by data. It focuses on return measurement, sampling uncertainty, hypothesis tests, multiple testing, regression diagnostics and leakage-safe validation. It is an applied trading course; the canonical Probability course remains the owner of probability theory.",
    outcomes: [
      "Construct returns and define the unit of observation before calculating summary statistics.",
      "Estimate averages and variability while explaining sampling uncertainty.",
      "Interpret confidence intervals, p-values and effect sizes without overstating evidence.",
      "Recognise multiple-testing and selection bias in strategy searches.",
      "Diagnose regression and time-series assumptions that invalidate naive inference.",
      "Evaluate a strategy using chronological out-of-sample tests, realistic costs and uncertainty."
    ],
    lessons: [
      {
        title: "Lesson 1. Returns, samples and the research question",
        time: "4–5 hours",
        teach: [
          "A statistical analysis begins by defining the observation. It might be a one-minute return, a trade, a day, an instrument or a strategy run. Mixing units changes the question. Decide what one row represents, which population it is intended to represent and how the observations were selected.",
          "For a price P_t, the simple return is P_t/P_(t-1) - 1. The log return is ln(P_t/P_(t-1)). Simple returns compound multiplicatively; log returns add across time. They are close for small moves but are not identical. Do not average prices when the question concerns returns.",
          "A sample mean describes the observed sample, not automatically the future expected return. Its usefulness depends on how observations were generated, whether they are dependent, whether the regime changed and whether the sample contains survivorship or selection bias.",
          "The sample variance measures dispersion around the sample mean and uses n-1 in the denominator when estimating the population variance from an independent sample. The standard deviation is the square root of variance and has the same units as the data.",
          "Returns can be heavy-tailed, clustered in volatility and serially dependent. A single mean and standard deviation can conceal large losses, asymmetry and regime changes. Always inspect quantiles, drawdowns, tail observations and the time path."
        ],
        worked: [
          { q: "A price moves from 100 to 102 and then to 99. Calculate both simple returns and the total compounded return.", a: "The returns are 2% and 99/102 - 1 = -2.9412%. The compounded factor is 1.02 × 99/102 = 0.99, so the total return is -1%." },
          { q: "Why is the arithmetic average of +50% and -50% not the two-period compounded return?", a: "The arithmetic average is 0%, but the compounded factor is 1.5 × 0.5 = 0.75, a loss of 25%. Returns compound multiplicatively." }
        ],
        exercises: [
          { q: "A price rises from 200 to 204. Calculate the simple return.", a: "204/200 - 1 = 0.02, or 2%." },
          { q: "A price falls from 100 to 90. Calculate the log return.", a: "ln(90/100) = ln(0.9) ≈ -0.10536." },
          { q: "Five-minute returns are being treated as independent daily observations. What must be checked?", a: "Whether dependence and clustering make that independence assumption invalid, and whether the sample unit matches the research question." },
          { q: "Why should a mean return be reported with a distributional summary?", a: "The mean can hide skewness, fat tails, outliers and drawdowns that materially affect a trading strategy." },
          { q: "What does the n-1 denominator in sample variance help correct?", a: "It corrects the downward bias of the sample variance as an estimator of population variance under independent, identically distributed sampling." }
        ]
      },
      {
        title: "Lesson 2. Estimation and sampling uncertainty",
        time: "5 hours",
        teach: [
          "An estimator is a rule that turns a sample into an estimate. The sample mean estimates a population mean. Different samples produce different estimates, even when drawn from the same population. That variability is sampling uncertainty, not a coding error.",
          "For independent observations with population standard deviation σ, the standard error of the sample mean is σ/√n. In practice σ is unknown and is estimated by the sample standard deviation s, giving s/√n. More observations reduce standard error only at the square-root rate.",
          "A confidence interval combines an estimate and its uncertainty. A 95% confidence procedure has 95% coverage over repeated samples under its assumptions. It does not mean there is a 95% probability that the fixed parameter lies inside this one realised interval.",
          "The normal approximation to a sample mean can be useful for large samples under suitable conditions, but financial returns may be dependent or heavy-tailed. For time series, ordinary independent-sample standard errors can be too small. Use a dependence-aware method when the data structure requires it.",
          "A bootstrap estimates sampling uncertainty by resampling observed units. Resample independent units only when the independence assumption is credible. For time series, consider block resampling to preserve short-range dependence; an ordinary row-by-row bootstrap destroys temporal structure."
        ],
        worked: [
          { q: "A sample has standard deviation 0.02 and n=400 independent observations. Estimate the standard error of the mean.", a: "SE = 0.02/√400 = 0.02/20 = 0.001." },
          { q: "A mean estimate is 0.001 with standard error 0.0005. Using 1.96 standard errors, calculate the approximate 95% interval.", a: "0.001 ± 1.96×0.0005 = 0.001 ± 0.00098. The interval is approximately [0.00002, 0.00198]. The interpretation depends on the sampling assumptions." }
        ],
        exercises: [
          { q: "A return series has n=1000 observations and lag-one autocorrelation ρ=0.6. Using the large-sample AR(1) approximation n_eff ≈ n(1-ρ)/(1+ρ), estimate the effective sample size and compare the naive and adjusted standard errors.", a: "n_eff ≈ 1000(0.4)/(1.6) = 250. Since standard error scales as 1/√n, the dependence-adjusted standard error is about √(1000/250)=2 times the naive independent-row estimate. This approximation assumes a stationary AR(1)-like dependence structure; it is not a universal effective-sample-size formula." },
          { q: "A confidence interval procedure has 95% coverage. What does that mean?", a: "Across repeated samples under the model assumptions, about 95% of intervals produced by the procedure contain the fixed parameter." },
          { q: "Why can a row bootstrap be inappropriate for intraday returns?", a: "It breaks temporal dependence and volatility clustering by treating each row as independently exchangeable." },
          { q: "What happens to the standard error when independent sample size is multiplied by nine?", a: "It falls to one-third, because standard error scales as 1/√n." },
          { q: "A tiny standard error is reported from millions of ticks. Name one reason the estimate may still be unreliable.", a: "Ticks are dependent and clustered, so the effective independent sample size may be much smaller; regime changes or data-quality problems may also invalidate the model." }
        ]
      },
      {
        title: "Lesson 3. Hypothesis tests, p-values and effect sizes",
        time: "5 hours",
        teach: [
          "A hypothesis test begins with a null model H0 and an alternative H1. The test statistic measures how unusual the observed sample would be if H0 were true. The p-value is the probability, under H0 and the test assumptions, of a result at least as extreme as the observed one.",
          "A p-value is not the probability that H0 is true, not the probability the result will replicate and not the size of the effect. A small p-value indicates incompatibility with H0 under the model; it does not prove that the strategy is economically useful.",
          "A Type I error rejects a true null; its probability is controlled by the significance level under the assumptions. A Type II error fails to reject a false null. Power is the probability of detecting a specified alternative. Power depends on effect size, noise, sample size and test design.",
          "A statistical effect can be too small to pay costs. For a strategy, report the estimated edge in units that matter, its uncertainty, turnover, spread crossing, fees, market impact and capacity. Statistical significance and economic significance are separate questions.",
          "The phrase 'fail to reject' is deliberate. A non-significant result does not establish that the effect is exactly zero. It may mean the data are too noisy or the test has low power."
        ],
        worked: [
          { q: "A test reports p=0.03. What is the correct interpretation at a 5% significance level?", a: "Under H0 and the test assumptions, data at least this extreme would occur with probability 3%. The result is conventionally significant at 5%, but this does not give the probability H0 is true." },
          { q: "A strategy earns 0.4 basis points per trade but pays 0.7 basis points in total costs. Is a statistically significant gross edge sufficient?", a: "No. The estimated net edge is negative before other frictions. Statistical significance does not make an uneconomic strategy profitable." }
        ],
        exercises: [
          { q: "A strategy's estimated mean return is 0.0004 per trade, sample standard deviation 0.004 and n=400 independent trades. Approximate its z-statistic for a zero-mean null, then assess it if total costs are 0.0003 per trade.", a: "The standard error is 0.004/√400 = 0.0002, so z = 0.0004/0.0002 = 2. The gross mean is only about two standard errors above zero; after subtracting 0.0003 costs, the estimated net mean is 0.0001. Its uncertainty must be recomputed for the net-return series, and the independence/normal approximation must be justified. A marginal gross result is not evidence of robust net profitability." },
          { q: "Does p=0.01 mean there is a 99% probability the strategy works?", a: "No. The p-value is conditional on H0 and the test assumptions; it is not the posterior probability that the strategy works." },
          { q: "A researcher tests 40 independent null hypotheses at α=0.05 and observes two rejections. What is the expected number of false rejections under the global null, and why can the observed two not be treated as two discoveries automatically?", a: "Under the global null, the expected number is mα = 40×0.05 = 2. The count is therefore unsurprising by chance alone; the family-wise error probability is 1-(0.95)^40 ≈ 87.1%, so multiplicity and the research design must be considered." },
          { q: "Why can a non-significant backtest still contain a useful effect estimate?", a: "The estimate and interval describe magnitude and uncertainty; insufficient power can prevent rejection even when the estimated effect is not exactly zero." },
          { q: "Which matters for deployment: gross or net edge?", a: "Net edge after realistic fees, spread, impact and other execution costs, with uncertainty and capacity considered." }
        ]
      },
      {
        title: "Lesson 4. Multiple testing and selection bias",
        time: "5–6 hours",
        teach: [
          "If you test many strategies, some will look successful by chance. With m independent tests each at a 5% false-positive rate, the probability of at least one false positive is 1 - 0.95^m. For 100 tests this is about 99.4%. Independence is a simplifying assumption, but the selection problem remains.",
          "The winner's curse occurs when the best observed result is selected from noisy estimates. Even if every candidate has the same true edge, the largest measured edge tends to be upward-biased because it includes favourable noise.",
          "Write down the hypothesis and evaluation plan before searching. Record how many variants, features, thresholds and markets were tried. Hiding failed experiments does not make them disappear from the statistical selection process.",
          "Corrections such as Bonferroni control family-wise error by tightening the per-test threshold. False-discovery-rate procedures control the expected proportion of false discoveries among rejected hypotheses. These tools address different goals; neither repairs data leakage or poor sample design.",
          "An untouched holdout period can provide a more honest final check, but repeated inspection turns it into another validation set. For systematic research, use nested or walk-forward procedures and maintain a final period that is not used for model selection."
        ],
        worked: [
          { q: "You test 20 independent null strategies at 5% significance. Calculate the chance of at least one false positive.", a: "1 - 0.95^20 ≈ 0.6415, or about 64.2%." },
          { q: "A researcher tests 300 parameter combinations and reports only the best Sharpe ratio. What is the principal problem?", a: "Selection bias from many comparisons. The winning statistic is likely upward-biased even if no strategy has a genuine edge." }
        ],
        exercises: [
          { q: "For 100 independent tests at 5%, calculate the family-wise chance of at least one false positive approximately.", a: "1 - 0.95^100 ≈ 0.9941, or about 99.4%." },
          { q: "Why should failed parameter combinations be recorded?", a: "They are part of the total search process and affect the interpretation of the selected winner." },
          { q: "What is the purpose of a Bonferroni correction?", a: "To control family-wise error by using a more stringent per-test significance threshold, commonly alpha/m." },
          { q: "Does a holdout set stay independent if you repeatedly change the model after viewing its performance?", a: "No. Repeated feedback turns the holdout into part of the model-selection process." },
          { q: "Name two risks that multiple-testing corrections do not repair.", a: "Look-ahead leakage and incorrect sampling assumptions; they also do not fix unrealistic execution costs." }
        ]
      },
      {
        title: "Lesson 5. Regression and time-series diagnostics",
        time: "5–6 hours",
        teach: [
          "A linear regression models a response y as a linear combination of predictors plus an error term. The fitted coefficients describe the conditional relationship under the model. They are not automatically causal effects or stable trading signals.",
          "Residuals are observed outcomes minus fitted values. Inspect their time path, variance, autocorrelation and outliers. Patterns in residuals indicate that the model has not captured some structure or that the inferential assumptions are not appropriate.",
          "Heteroskedasticity means error variance changes across observations. Autocorrelation means errors are correlated over time. Both can invalidate naive standard errors. A model can have plausible coefficients while its reported uncertainty is wrong.",
          "Stationarity is a property of a stochastic process whose distributional features do not change with time, in the relevant sense. Many price levels are non-stationary; returns may be closer to stationary in some periods but can still have regime shifts and volatility clustering.",
          "Correlation is not causation. A market signal correlated with future returns may reflect a common driver, microstructure effects, data leakage or selection bias. Use a causal timing audit and out-of-sample evaluation before treating it as predictive."
        ],
        worked: [
          { q: "A regression residual series is strongly autocorrelated. What is one consequence?", a: "Ordinary independent-error standard errors can be misleading, often too small. The model or covariance estimator must account for time dependence." },
          { q: "A price series trends over time and two unrelated assets have high R² when regressed in levels. What should be checked?", a: "The apparent relationship may be spurious due to non-stationary levels. Examine returns, differences, cointegration where appropriate and out-of-sample stability." }
        ],
        exercises: [
          { q: "What is a regression residual?", a: "The observed response minus the model's fitted response." },
          { q: "What diagnostic is relevant when residual variance increases with the fitted value?", a: "Heteroskedasticity diagnostics and residual plots; naive constant-variance standard errors may be invalid." },
          { q: "Why is a high in-sample R² not proof of predictive value?", a: "It measures in-sample fit, not stability or future predictive performance. It can be driven by leakage, overfitting or non-stationarity." },
          { q: "What is volatility clustering?", a: "Periods of high return variance tend to be followed by high variance and low-volatility periods by low volatility." },
          { q: "A signal is computed using a closing auction result but timestamped just before the auction. What is the likely issue?", a: "The feature uses data that was not yet available at the claimed decision time; this is look-ahead leakage." }
        ]
      },
      {
        title: "Lesson 6. Time-series validation and backtest integrity",
        time: "6–7 hours",
        teach: [
          "A backtest evaluates a decision rule on historical data. It is a model of both the signal and the execution process. The data split, timestamp convention, costs, fill assumptions and instrument universe must be stated before interpreting performance.",
          "Use chronological train, validation and test periods. Fit preprocessing parameters on training data only, choose model settings using validation data and reserve the final test for one evaluation after the design is fixed. Random shuffling typically violates time order.",
          "A walk-forward procedure repeats this process over multiple historical windows: train on earlier data, select on a later validation window and test on the next unseen window. It reveals whether a result survives different regimes, though it does not guarantee future performance.",
          "Transaction costs must match the strategy's turnover and liquidity. A daily close-to-close model may be acceptable for a slow strategy but cannot validate a market-making strategy whose fills depend on queue priority and millisecond order flow.",
          "Report a baseline, net returns, volatility, drawdown, turnover, transaction costs, exposure, sample size and uncertainty. Explain parameter search, rejected variants and failure regimes. A strategy is not validated by its best equity curve alone."
        ],
        worked: [
          { q: "A dataset runs from 2022 through 2025. Give a simple chronological train/validation/test split.", a: "For example: train 2022–2023, validation 2024 H1 and test 2024 H2–2025. The exact fractions depend on the data and strategy, but time order must be preserved." },
          { q: "A strategy earns 12% gross, pays 4% estimated costs and has a 15% maximum drawdown. State two facts still needed before evaluating it.", a: "We need uncertainty and sample size, an appropriate benchmark, exposure/capacity, the realism of costs and fills, and out-of-sample regime performance." }
        ],
        exercises: [
          { q: "Why should normalisation means and standard deviations be fitted only on training data?", a: "Using the full dataset lets future distribution information influence the training features." },
          { q: "What does walk-forward testing add over one chronological split?", a: "It evaluates repeated train/validation/test windows and shows stability across multiple regimes and decision dates." },
          { q: "Why is a market-making backtest with daily bars usually insufficient?", a: "It cannot represent queue position, order arrival, partial fills, cancellations and short-horizon adverse selection." },
          { q: "A strategy has a high Sharpe ratio but large turnover and no fee model. What is missing?", a: "Realistic spread, commissions, impact, fill and capacity assumptions; net performance may be much lower." },
          { q: "What should be reported besides a single annualised return?", a: "Drawdown, volatility, turnover, costs, exposure, sample size, uncertainty, benchmark comparison and failure periods." }
        ]
      }
    ],
    project: {
      title: "Project: evaluate a trading hypothesis without leakage",
      time: "8–10 hours",
      goal: "Produce a short research report that separates a plausible signal from an overfit backtest.",
      tasks: [
        "Write one falsifiable hypothesis and define the observation, target, decision timestamp and instrument universe.",
        "Construct the feature with only data available at the decision time. Add tests for timestamp order, missing values and future-data leakage.",
        "Choose a baseline and one strategy variant before opening the final test period. Record every variant explored.",
        "Use chronological train, validation and test windows or a walk-forward schedule. Do not shuffle time-series rows.",
        "Calculate net performance after explicit fees, spread and a conservative execution assumption. Report uncertainty, drawdown, turnover and exposure.",
        "Write a report with the result, a failure case, limitations, reproducibility instructions and a clear statement that historical backtest results do not guarantee live profitability."
      ],
      check: "Another person can reproduce the result from the documented code and configuration. The final test was not used for tuning; all costs and selection attempts are disclosed; results include uncertainty and failure periods."
    },
    checkpoint: {
      title: "Trading statistics checkpoint",
      time: "60–75 minutes",
      questions: [
        { q: "A sample standard deviation is 0.02 and n=100 independent observations. What is the estimated standard error?", a: "0.02/√100 = 0.002." },
        { q: "What does a p-value of 0.04 mean under the null and test assumptions?", a: "The probability of observing a result at least this extreme is 4% under the null model; it is not the probability the null is true." },
        { q: "What is the chance of at least one false positive in 20 independent tests at 5%?", a: "1 - 0.95^20 ≈ 64.2%." },
        { q: "Why can autocorrelated residuals invalidate ordinary regression standard errors?", a: "The assumed independent-error covariance structure is wrong, so naive uncertainty estimates may be biased." },
        { q: "Which period must remain unused during model selection?", a: "The final test/holdout period. It should be evaluated only after the strategy design is fixed." },
        { q: "Why is net edge more important than gross edge?", a: "Fees, spread, impact and adverse selection reduce realised returns; gross edge can be economically negative after costs." },
        { q: "What does a walk-forward test repeat?", a: "Train on earlier data, select on a later validation window, and evaluate on the next unseen window." },
        { q: "Name three diagnostics required before trusting a strategy backtest.", a: "Any three of: timestamp leakage audit, multiple-testing disclosure, realistic costs/fills, uncertainty, drawdown, benchmark, turnover, out-of-sample stability and reproducibility." }
      ]
    }
  }
};
