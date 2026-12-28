// Fixed-income mathematics course: cash flows, discount curves, rate sensitivities and model limits.
// Finance-specific applications live here; general calculus, probability and numerical analysis remain in Mathematics.
export const QUANT_CURRICULUM_FIXED_INCOME = {
  "fixed-income": {
    title: "Fixed income: bond mathematics and interest-rate foundations",
    level: "Starts from arithmetic, percentages and elementary algebra",
    hours: "About 30–36 hours across 6 lessons, a computational project and a checkpoint",
    intro: "Fixed-income instruments are contracts whose cash flows occur on specified dates. Their values depend on the amount, timing, currency and risk of those cash flows, together with the discount factors used to value them. This course develops bond pricing, discount curves, forward rates, swaps, duration, convexity and short-rate models from explicit assumptions. All examples use synthetic cash flows and simplified conventions; they are mathematical exercises, not current market quotes or investment instructions.",
    outcomes: [
      "Represent coupon bonds and discount instruments as dated cash-flow streams, including accrued-interest and compounding distinctions.",
      "Price fixed cash flows from discount factors and derive zero rates under stated compounding conventions.",
      "Bootstrap a small discount curve and explain interpolation, instrument-selection and consistency assumptions.",
      "Derive forward rates and a par swap rate from discount factors and accrual fractions.",
      "Calculate Macaulay duration, modified duration, convexity and first-order curve sensitivities, while identifying their approximation limits.",
      "Explain parallel and non-parallel curve risk, key-rate duration and the mathematics of liability cash-flow matching.",
      "Describe Vasicek and CIR short-rate models, their assumptions and the limits of interpreting model output."
    ],
    lessons: [
      {
        title: "Lesson 1. Fixed-income cash flows, prices and conventions",
        time: "5 hours",
        teach: [
          "A fixed-income contract specifies payments at future dates. A dated coupon bond usually pays coupons during its life and returns principal at maturity. A zero-coupon bond pays one amount at maturity. A Treasury bill is commonly issued below its redemption amount and has no periodic coupon. A floating-rate note resets its coupon according to a reference rate plus or minus a contractual spread. These instruments differ in cash-flow structure even when their quoted maturities are similar.",
          "Start with a timeline. Let CF_i be the cash flow paid at time t_i, measured in years from the valuation date. If D(t_i) is the price today of one unit paid at t_i, then the present value is P = Σ_i CF_i D(t_i). This formula is the central valuation identity. It requires that the cash flows and discount factors use consistent currency, dates, collateral/discounting assumptions and risk treatment.",
          "For a single annual-compounding yield y and annual payment dates, D(t) = (1+y)^(-t), so P(y) = Σ_t CF_t/(1+y)^t. This is a yield-to-maturity representation: one scalar yield is chosen so that the formula reproduces the observed clean or dirty price under the specified convention. It does not mean every maturity has the same market discount rate. A curve-based valuation instead uses a separate D(t) for each payment date.",
          "Compounding conventions matter. Under annual effective compounding, D(t) = (1+z_t)^(-t). Under continuous compounding, D(t) = exp(-z_t t). Under a nominal annual rate compounded m times per year, D(t) = (1+z_t/m)^(-mt). These are different parameterisations; converting between them requires the same time unit and rate convention.",
          "A quoted clean bond price excludes accrued coupon interest; the dirty or invoice price includes it. In a simple regular coupon period, accrued interest is coupon amount multiplied by the fraction of the coupon period elapsed, but actual day-count conventions determine that fraction. Settlement date, ex-coupon rules, business-day adjustments, payment calendars and day-count bases are contract-specific. A numerical example must state them rather than silently assume them.",
          "A bond's yield-to-maturity is the single discount rate that equates the present value of its promised cash flows to its price under a chosen compounding convention. It is not generally the expected return: it assumes contractual cash flows occur as specified and does not by itself account for default, reinvestment uncertainty, taxes, transaction costs or future sale price."
        ],
        worked: [
          { q: "A two-year bond has face value 100 and pays an annual coupon of 5. If the annual effective yield is 4%, find its price.", a: "The cash flows are 5 at year 1 and 105 at year 2. P = 5/1.04 + 105/(1.04)^2 = 4.807692 + 97.078402 = 101.886094, approximately 101.8861." },
          { q: "A zero-coupon bond pays 100 in 3 years. Its continuously compounded zero rate is 4%. Find its price.", a: "D(3) = exp(-0.04×3) = exp(-0.12) ≈ 0.886920. Price = 100D(3) ≈ 88.6920." },
          { q: "A bond's clean price is 98.40 and accrued interest is 1.15. Find the invoice price.", a: "Dirty price = clean price + accrued interest = 98.40 + 1.15 = 99.55. The accrued-interest figure is assumed already calculated under the bond's stated day-count convention." }
        ],
        exercises: [
          { q: "A one-year zero-coupon bond pays 100 and has an annual effective yield of 6%. Find its price.", a: "P = 100/1.06 ≈ 94.3396." },
          { q: "A bond pays 4 after one year and 104 after two years. Discount factors are 0.97 and 0.93. Find its present value.", a: "P = 4(0.97) + 104(0.93) = 3.88 + 96.72 = 100.60." },
          { q: "Why can two bonds with the same maturity have different yields?", a: "Their coupons, credit and liquidity characteristics, embedded options, tax treatment and market conventions can differ. A single yield compresses several features into one number and is not a complete description of value." },
          { q: "Under annual effective compounding, find the discount factor for 2.5 years at a constant 4% rate.", a: "D(2.5) = (1.04)^(-2.5) ≈ 0.9065. The fractional exponent is valid because the convention has been explicitly defined." },
          { q: "Explain why a clean price cannot be used as the settlement cash amount without further information.", a: "The settlement amount normally includes accrued interest and may also depend on settlement date, ex-coupon status and contractual settlement conventions. Clean price alone is insufficient." }
        ]
      },
      {
        title: "Lesson 2. Discount factors, zero curves and bootstrapping",
        time: "6 hours",
        teach: [
          "A discount factor D(t) is the time-t price, at the valuation date, of one unit of currency paid at t. For a positive discount factor, the zero rate is the constant rate which reproduces that factor under a chosen compounding convention. Under annual effective compounding z(t) = D(t)^(-1/t) - 1; under continuous compounding z_c(t) = -ln(D(t))/t.",
          "A zero curve is the maturity-indexed family of discount factors or zero rates. It is more informative than one bond yield because each dated cash flow can be discounted at its own maturity. The curve is inferred from market instruments whose cash flows collectively constrain discount factors at selected dates.",
          "Bootstrapping solves for discount factors sequentially. Suppose the one-year discount factor is known from a one-year zero instrument. A two-year annual-pay par bond with annual coupon c per unit notional has price 1 and equation cD(1) + (1+c)D(2) = 1. Rearranging gives D(2) = [1-cD(1)]/(1+c). The same idea extends: use previously solved payment-date discount factors to isolate the next unknown.",
          "The bootstrap is only as reliable as its inputs and assumptions. Instruments must be consistently quoted and settled; cash-flow dates must be correct; discounting and projection curves must be distinguished where the market convention requires it. Real curves may need interpolation between liquid maturities, extrapolation beyond them, treatment of basis and collateral conventions, and careful handling of instruments with multiple unknown cash flows.",
          "Interpolation is a modelling choice, not a neutral clerical step. Linear interpolation of zero rates, log-linear interpolation of discount factors and interpolation of instantaneous forwards can produce different intermediate values and different forward-rate behaviour. A curve should be checked for unintended discontinuities or implausible local shapes.",
          "A useful validation is repricing: discount every cash flow of every input instrument using the constructed curve and compare the model price with the input price. Report residuals by instrument and maturity. Small residuals do not prove that the curve is economically correct; they show only that it fits the selected instruments under the chosen conventions."
        ],
        worked: [
          { q: "A one-year par instrument has annual coupon 4% and unit notional, so D(1)=1/1.04. A two-year annual-pay par bond has coupon 4.5%. Bootstrap D(2).", a: "D(1)=0.96153846. The two-year equation is 0.045D(1)+1.045D(2)=1. Thus D(2)=[1-0.045(0.96153846)]/1.045 ≈ 0.915533. The two-year annual-effective zero rate is D(2)^(-1/2)-1 ≈ 4.5113%." },
          { q: "A discount factor at 3 years is 0.88. Find the continuously compounded zero rate.", a: "z_c(3) = -ln(0.88)/3 ≈ 0.04262, or 4.262% per year." }
        ],
        exercises: [
          { q: "If D(2)=0.90 under annual effective compounding, calculate the two-year zero rate.", a: "z(2) = 0.90^(-1/2)-1 ≈ 5.4093%." },
          { q: "A two-year annual-pay par bond has coupon 5%, and D(1)=0.96. Find D(2).", a: "0.05(0.96)+1.05D(2)=1, so D(2)=0.952/1.05≈0.906667." },
          { q: "Why does a par coupon bond not usually reveal a single zero rate for every payment date?", a: "Its price equation contains several dated cash flows, each multiplied by a different discount factor. One observed price gives one equation involving multiple unknown discount factors." },
          { q: "A curve fits all input instruments but has a sharp oscillation between quoted maturities. What might be wrong?", a: "The interpolation or parameterisation may be unstable or economically implausible between instruments. Repricing inputs alone does not validate the shape between them." },
          { q: "Name two diagnostics for a bootstrapped curve.", a: "Reprice all calibration instruments and inspect residuals; inspect discount factors, zero rates and implied forwards for discontinuities or implausible behaviour." }
        ]
      },
      {
        title: "Lesson 3. Forward rates, par swaps and curve identities",
        time: "5–6 hours",
        teach: [
          "A forward rate is the rate implied today for borrowing or lending over a future interval under a specified no-arbitrage discounting framework. It is derived from discount factors; it is not a guaranteed prediction of the future realised short rate.",
          "Under annual effective compounding, let D(t) be the discount factor. The annualised forward rate f over [t1,t2] satisfies (1+f)^(t2-t1)=D(t1)/D(t2). If the interval is exactly one year, f=D(t1)/D(t2)-1. For continuous compounding, the continuously compounded forward rate is [ln D(t1)-ln D(t2)]/(t2-t1). The interval length must not be omitted.",
          "A plain fixed-for-floating interest-rate swap exchanges a fixed-rate payment stream for a floating-rate stream on a notional amount. The notional is normally a calculation reference rather than an exchanged principal amount in a standard interest-rate swap. The par fixed rate is the rate that makes the swap's initial value zero under the specified curve and payment conventions.",
          "In a simplified single-curve setup with unit notional, payment dates t_i, accrual fractions α_i and discount factors D(t_i), the par swap rate is K=[1-D(T)]/[Σ_i α_iD(t_i)]. The numerator is the present value of the floating leg under the simplifying assumptions; the denominator is the discounted fixed-leg accrual annuity. If accrual fractions are all one, the α_i factors disappear. Multi-curve valuation and market-specific conventions require a more careful projection/discounting treatment.",
          "The discount curve and forward curve are related but conceptually distinct in multi-curve frameworks. Discount factors value collateralised cash flows; projection curves determine expected floating reference-rate coupons. Do not assume a single curve is universally sufficient.",
          "Curve identities are useful consistency checks. A forward rate derived from discount factors must reproduce the same compounded growth as investing over the full interval. A par swap rate must make the present values of the two legs equal under the model assumptions. These are algebraic identities, not forecasts of future policy decisions."
        ],
        worked: [
          { q: "Given D(1)=0.96 and D(2)=0.91, find the one-year forward rate from year 1 to year 2 under annual effective compounding.", a: "f = D(1)/D(2)-1 = 0.96/0.91-1 ≈ 0.054945, or 5.4945%." },
          { q: "A two-year annual-pay swap has D(1)=0.96 and D(2)=0.91. Find its simplified par fixed rate.", a: "K=[1-0.91]/[0.96+0.91]=0.09/1.87≈0.048128, or 4.8128%." }
        ],
        exercises: [
          { q: "D(2)=0.94 and D(3)=0.90. Find the one-year forward rate from year 2 to year 3.", a: "f=0.94/0.90-1≈4.4444%." },
          { q: "D(1)=0.98 and D(2)=0.94. Find the continuously compounded forward rate over [1,2].", a: "f_c=ln(0.98/0.94)≈0.04167, or 4.167%." },
          { q: "A swap pays annually with D(1)=0.97, D(2)=0.93 and D(3)=0.88. Find the simplified three-year par rate.", a: "K=(1-0.88)/(0.97+0.93+0.88)=0.12/2.78≈4.3165%." },
          { q: "Why is a forward rate not necessarily an unbiased forecast of the future spot rate?", a: "Forward rates are implied by prices and can include risk premia, convexity effects and market frictions. Their interpretation depends on the model and assumptions." },
          { q: "What changes in the swap formula if annual accruals are replaced by half-year accruals?", a: "Each fixed payment is multiplied by its accrual fraction α_i, and the sum must include every payment date with its own discount factor. One cannot simply keep the annual-payment denominator." }
        ]
      },
      {
        title: "Lesson 4. Duration, convexity and local price sensitivity",
        time: "6 hours",
        teach: [
          "A bond price is a function of its discount rates. Duration measures a first-order sensitivity; convexity measures a second-order curvature effect. These are local derivatives of price, not guarantees about the price change for a large or irregular curve movement.",
          "For annual coupon periods and a single annual effective yield y, Macaulay duration is D_Mac=[Σ_t t·CF_t/(1+y)^t]/P. It is the present-value-weighted average payment time. Modified duration is D_mod=D_Mac/(1+y), and equals -(1/P)(dP/dy) under this convention.",
          "For a small yield change Δy, the first-order approximation is ΔP/P≈-D_modΔy. Yield changes must be entered as decimals: a one-percentage-point rise is Δy=0.01, not 1. The approximation becomes less accurate as the change grows because it ignores curvature.",
          "Convexity under the same annual convention is C=(1/P)Σ_t [t(t+1)CF_t/(1+y)^(t+2)]. The second-order approximation is ΔP/P≈-D_modΔy + 0.5C(Δy)^2. For a conventional option-free bond with positive cash flows and positive yield, convexity is positive, so the second-order term offsets part of the linear estimate for either sign of a small yield move.",
          "The common rule that longer maturity and lower coupon often imply greater duration has a mathematical basis: more present value is concentrated in later cash flows. But comparisons depend on yield, coupon frequency, embedded options and the exact cash-flow schedule. Callable and putable bonds can have effective duration and convexity that differ materially from fixed-cash-flow formulas.",
          "A single yield-duration number assumes a parallel shift in the yield used to discount all cash flows. A real curve can twist or change shape. Key-rate duration measures sensitivity to a local change around a selected curve maturity while holding other curve points under a specified bump convention. The sum of key-rate sensitivities need not equal a simple scalar duration unless the bump construction and model are consistent."
        ],
        worked: [
          { q: "A five-year bond pays 6 annually on face value 100 and has a 5% annual effective yield. Calculate price, Macaulay duration and modified duration.", a: "Cash flows are 6, 6, 6, 6 and 106. Discounting gives P≈104.3295. The present-value-weighted time is D_Mac≈4.4778 years, so D_mod=4.4778/1.05≈4.2645 years." },
          { q: "Using D_mod=4.2645 and C=23.44, estimate the percentage price change for a 0.01 increase in yield.", a: "ΔP/P≈-(4.2645)(0.01)+0.5(23.44)(0.01)^2 = -0.042645+0.001172 = -0.041473, or about -4.1473%. This is a local approximation, not an exact repricing." }
        ],
        exercises: [
          { q: "A bond has modified duration 5.2. Estimate its percentage price change for a 0.002 yield increase, ignoring convexity.", a: "ΔP/P≈-5.2(0.002)=-0.0104, or -1.04%." },
          { q: "Why must a 25-basis-point yield change be entered as 0.0025 in the duration formula?", a: "Duration multiplies a decimal change in yield. Twenty-five basis points is 0.25 percentage points, which is 0.0025 as a decimal." },
          { q: "A bond has modified duration 4 and convexity 20. Estimate ΔP/P for Δy=-0.01.", a: "First order is +0.04. Convexity term is 0.5(20)(0.01)^2=0.001. Total estimate is +0.041, or +4.1%." },
          { q: "Why does positive convexity make the price-yield curve bend upward for a conventional option-free bond?", a: "The second derivative of price with respect to yield is positive under the stated fixed-cash-flow assumptions. The price-yield relation is convex, so the quadratic term is positive." },
          { q: "What limitation does a scalar duration have when the yield curve twists?", a: "It approximates a parallel shift. A twist changes discount rates by maturity, so cash-flow-specific or key-rate sensitivities are needed to represent the exposure." }
        ]
      },
      {
        title: "Lesson 5. Curve risk, key-rate exposure and cash-flow matching",
        time: "5–6 hours",
        teach: [
          "A curve move is a change in discount factors or rates across maturities. A parallel shift moves rates by approximately the same amount at every maturity. A steepening, flattening or twist changes different maturity regions by different amounts. Two bonds with the same scalar duration can therefore respond differently to a non-parallel move.",
          "For small changes at a set of curve nodes, a first-order approximation can be written ΔP≈Σ_j (∂P/∂z_j)Δz_j. A key-rate duration converts the local price derivative at node j into a percentage sensitivity: KRD_j=-(1/P)(∂P/∂z_j), using a specified bump and reinterpolation rule. State the bump method because different curve construction choices can change the measured result.",
          "Cash-flow matching is a mathematical way to align assets with known future liabilities. In the idealised case, if an asset portfolio produces cash flows equal to each liability at the same dates and in the same currency, the cash-flow amounts can meet those liabilities without needing to sell assets at intermediate market prices. This idealisation ignores default, reinvestment, taxes, transaction costs and operational constraints.",
          "Duration matching is weaker than exact cash-flow matching. Matching present value and duration can align value and first-order sensitivity to a parallel yield shift, but it does not generally match convexity, key-rate exposures or cash flows date by date. A curve twist or a large rate change can leave residual mismatch.",
          "A simple two-date example makes the distinction clear. A liability of 100 due in two years has present value 100D(2). An asset paying 100 at two years matches the nominal cash flow. An asset paying 50 at one year and 50 at two years may have the same or similar present value under some curve, but it creates an intermediate cash flow and different sensitivity to curve changes.",
          "Risk reports should separate market-value sensitivity from cash-flow liquidity. Duration and key-rate duration describe local price response; they do not state whether cash will be available on a particular date. Cash-flow schedules, scenario analysis and model assumptions answer different questions."
        ],
        worked: [
          { q: "A portfolio has value 1,000 and key-rate durations 1.2 at two years and 2.0 at ten years. Approximate its percentage and currency change if those zero rates rise by 0.001 and 0.002 respectively, with other nodes unchanged.", a: "Approximate percentage change = -(1.2)(0.001)-(2.0)(0.002)=-0.0052, or -0.52%. Currency change is about -5.20. This uses the stated key-rate bump convention and ignores second-order effects." },
          { q: "A known liability pays 1,000 in exactly five years. What cash-flow feature would an idealised matching asset have?", a: "It would pay 1,000 in the same currency on the same date, subject to the same settlement and payment assumptions. This matches the dated nominal cash flow rather than merely matching a duration statistic." }
        ],
        exercises: [
          { q: "Explain why equal modified duration does not imply equal exposure to a steepening curve.", a: "Modified duration compresses exposure into one parallel-shift statistic. A steepening moves short and long rates by different amounts, and the two portfolios may have different maturity-specific cash-flow exposures." },
          { q: "A portfolio has KRDs 0.8 and 1.5 at two curve nodes. The nodes rise by 10 and 20 basis points. Estimate the percentage price change.", a: "ΔP/P≈-(0.8)(0.001)-(1.5)(0.002)=-0.0038, or -0.38%." },
          { q: "What is the difference between cash-flow matching and duration matching?", a: "Cash-flow matching aligns amounts and dates of asset receipts with liabilities. Duration matching aligns present value and a first-order rate sensitivity under a specified model; it does not guarantee date-by-date cash availability." },
          { q: "Why should a key-rate duration report state how the curve is reinterpolated after a node bump?", a: "The bump changes the entire curve shape according to the interpolation rule. Different rules produce different discount-factor changes and therefore different measured sensitivities." },
          { q: "Can a portfolio with zero net duration have zero risk?", a: "No. It may retain convexity, key-rate, basis, credit, liquidity, optionality and cash-flow risks. A single sensitivity cannot summarise all risk dimensions." }
        ]
      },
      {
        title: "Lesson 6. Short-rate models and the limits of rate modelling",
        time: "5–6 hours",
        teach: [
          "A short-rate model describes the instantaneous interest rate r_t through time. A model specifies both a stochastic process and parameters; it does not reveal the future rate with certainty. Its outputs depend on the chosen probability measure, calibration instruments, numerical method and assumptions about the dynamics.",
          "The Vasicek model is dr_t=a(b-r_t)dt+σdW_t, with a>0. The parameter a controls mean reversion speed, b is the long-run level and σ is volatility. The process is Gaussian and can take negative values. Its tractable distribution and bond-pricing formulas make it a useful teaching model, but its normal rate distribution may be unsuitable in settings where negative rates are ruled out by the modelling specification.",
          "The Cox–Ingersoll–Ross model is dr_t=a(b-r_t)dt+σ√r_t dW_t, with positive parameters and non-negative initial rate. The square-root diffusion reduces volatility near zero. The process preserves non-negativity; the Feller condition 2ab≥σ² makes the zero boundary unattainable under the standard model assumptions. If the condition fails, zero can be attainable even though the process remains non-negative.",
          "The physical probability measure describes statistical dynamics under the real-world probability model. A risk-neutral measure is a pricing measure under which appropriately discounted traded asset prices are martingales, subject to no-arbitrage and model assumptions. Parameters estimated from historical time series need not equal parameters implied by market prices because risk premia can differ.",
          "Calibration chooses model parameters to fit selected observed prices or yields. A close fit to calibration instruments does not guarantee accurate behaviour outside the fitted maturities, under stress, or for products not included in calibration. Check residuals, parameter stability, out-of-sample behaviour and sensitivity to model specification.",
          "Short-rate models are not the only term-structure models. More flexible frameworks model the forward curve directly or use multiple factors to represent level, slope and curvature changes. A one-factor model imposes strong co-movement restrictions on the entire curve; that simplicity is useful for learning but can be a poor description of complex curve movements."
        ],
        worked: [
          { q: "In the Vasicek model, a=0.5, b=0.04 and current rate r=0.06. Find the drift term before multiplying by dt.", a: "a(b-r)=0.5(0.04-0.06)=-0.01. The instantaneous expected drift is -0.01 per year, pulling the rate toward b under the model." },
          { q: "For a CIR model with a=0.4, b=0.05 and σ=0.1, check the Feller condition.", a: "2ab=2(0.4)(0.05)=0.04 and σ²=0.01. Since 0.04≥0.01, the Feller condition holds and the zero boundary is unattainable under the standard CIR assumptions." }
        ],
        exercises: [
          { q: "What does the mean-reversion parameter a control in the Vasicek model?", a: "It controls the speed at which the conditional mean is pulled toward the long-run level b. Larger a means faster mean reversion." },
          { q: "Can the standard Vasicek model produce negative rates?", a: "Yes. Its Gaussian distribution has support over the whole real line." },
          { q: "For CIR parameters a=0.2, b=0.03 and σ=0.15, does the Feller condition hold?", a: "2ab=0.012 while σ²=0.0225, so it does not hold. Zero may be attainable; the process remains non-negative under the standard CIR specification." },
          { q: "Why can historical estimates and risk-neutral calibration parameters differ?", a: "They refer to different probability measures and can incorporate risk premia differently. Historical frequencies do not directly determine market prices without a pricing model." },
          { q: "Why is a one-factor short-rate model restrictive for curve risk?", a: "It drives the curve through one stochastic factor, imposing a constrained pattern of co-movement. Real curves can change in level, slope and curvature in ways one factor cannot capture." }
        ]
      }
    ],
    project: {
      title: "Project: construct and validate a small discount curve",
      time: "6–8 hours",
      goal: "Build a transparent, reproducible fixed-income valuation workbook from synthetic instruments and verify every formula against hand calculations.",
      tasks: [
        "Create a dated cash-flow table for a zero-coupon instrument, two annual coupon bonds and one simplified annual-pay par swap. State the valuation date, payment dates, compounding convention and accrual fractions.",
        "Bootstrap discount factors from the shortest maturity outward. Print each equation, solved discount factor and residual rather than hiding the calculation inside a library call.",
        "Convert the discount factors to annual-effective and continuously compounded zero rates. Verify that both conventions reproduce the same discount factors.",
        "Calculate one-year forward rates for every adjacent annual interval and the par swap rate. Check each identity by recomputing the implied compounded discount-factor ratio.",
        "Price the five-year 6% coupon bond at a 5% annual yield. Compute Macaulay duration, modified duration and convexity, then compare duration-only and duration-plus-convexity estimates with exact repricing for yield changes of -100, -50, +50 and +100 basis points.",
        "Construct two illustrative portfolios with similar scalar duration but different maturity cash flows. Apply parallel, steepening and flattening curve scenarios and explain why scalar duration does not fully describe their results.",
        "Add automated checks for positive discount factors, monotonic discount factors when the supplied curve assumptions imply them, instrument repricing residuals, forward-rate identities and unit consistency. Document cases where monotonicity is not guaranteed by negative-rate environments."
      ],
      check: "For the reference annual-pay example, D(1)=0.96153846 and D(2)≈0.915533; the two-year zero rate is about 4.5113% and the one-year forward from year 1 to 2 is about 5.0251%. The five-year 6% bond at 5% yield has price about 104.3295, Macaulay duration about 4.4778, modified duration about 4.2645 and convexity about 23.44. Your curve should reprice its synthetic calibration instruments to numerical tolerance. Scenario results for portfolios with different cash-flow distributions need not match even if their scalar durations are close."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "75 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "A two-year bond pays 5 at year one and 105 at year two. The annual effective yield is 4%. Find its price.", a: "P=5/1.04+105/(1.04)^2≈4.807692+97.078402=101.886094." },
        { q: "A three-year zero-coupon bond pays 100 and has a continuously compounded zero rate of 3%. Find its price.", a: "P=100e^(-0.03×3)=100e^(-0.09)≈91.3931." },
        { q: "D(1)=0.97 and D(2)=0.92. Find the one-year forward rate from year 1 to year 2 under annual effective compounding.", a: "f=0.97/0.92-1≈5.4348%." },
        { q: "D(1)=0.96 and D(2)=0.90. Find the two-year annual-pay par swap rate in the simplified single-curve setup.", a: "K=(1-0.90)/(0.96+0.90)=0.10/1.86≈5.3763%." },
        { q: "A two-year par bond has a 4% annual coupon and D(1)=0.98. Solve for D(2).", a: "0.04(0.98)+1.04D(2)=1, so D(2)=0.9608/1.04≈0.923846." },
        { q: "A bond has modified duration 6.0. Estimate the percentage price change for a 15-basis-point increase in yield, ignoring convexity.", a: "Δy=0.0015, so ΔP/P≈-6(0.0015)=-0.009, or -0.9%." },
        { q: "A bond has modified duration 4 and convexity 30. Estimate ΔP/P for a 1% yield fall.", a: "Δy=-0.01. Estimate = -4(-0.01)+0.5(30)(0.01)^2=0.04+0.0015=0.0415, or +4.15%." },
        { q: "Why can two portfolios with equal duration have different P&L under a curve twist?", a: "Scalar duration represents a parallel-shift sensitivity. A twist affects maturity nodes differently, and the portfolios can have different key-rate exposures." },
        { q: "For CIR parameters a=0.3, b=0.04 and σ=0.12, check the Feller condition.", a: "2ab=0.024 and σ²=0.0144, so 2ab≥σ². The zero boundary is unattainable under the standard CIR assumptions." },
        { q: "Does a forward rate necessarily equal the future realised short rate?", a: "No. It is a rate implied by current discount factors and can reflect risk premia, convexity effects and model assumptions; it is not a guaranteed forecast." }
      ]
    }
  }
};
