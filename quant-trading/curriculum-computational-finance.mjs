// Finance-specific numerical computation and Monte Carlo courses.
// General numerical analysis, probability and statistical inference remain in their canonical Mathematics sections.
// All examples are synthetic teaching cases; no live market data or trading recommendations are used.
export const QUANT_CURRICULUM_NUMERICAL_METHODS = {
  "numerical-methods": {
    title: "Numerical Methods for Financial Computation",
    level: "Advanced undergraduate; requires calculus, linear algebra, probability and basic Python",
    hours: "About 30 hours across 6 lessons, a computational project and a checkpoint",
    intro: "Financial models often define a value implicitly or through an equation that has no convenient closed form. A computer returns an approximation, not a mathematical truth. This course studies how numerical choices affect prices, sensitivities and model outputs: root solving, quadrature, tree discretisation, finite-difference equations and error control. General numerical-analysis theory belongs in the Mathematics curriculum; the examples here focus on financial computations and their model-specific assumptions. All data are synthetic.",
    outcomes: [
      "Formulate pricing and calibration tasks as numerical problems and identify existence, uniqueness and domain conditions.",
      "Choose and diagnose bracketing and open root solvers, including stopping criteria and conditioning.",
      "Approximate valuation integrals and distinguish quadrature error from model and input error.",
      "Analyse the convergence of discrete-time pricing trees and separate time-step error from other error sources.",
      "Explain consistency, stability and boundary-condition effects in finite-difference pricing equations.",
      "Construct an error budget and independently validate a numerical result."
    ],
    lessons: [
      {
        title: "Lesson 1. Numerical problems in valuation and calibration",
        time: "5 hours",
        teach: [
          "A financial computation begins with a mathematical object, not a library call. A model may define a price as an expectation, an integral, the solution of a differential equation, or the root of an equation. Before choosing an algorithm, state the unknown, the inputs, the admissible domain and the assumptions under which a solution exists. For example, an implied parameter is defined by matching a model value to a supplied synthetic price; it is not meaningful if that price violates the model's attainable bounds.",
          "A root problem has the form f(x)=0. A bracketing method starts with a and b for which f is continuous and f(a)f(b)<0. The intermediate value theorem guarantees at least one root in the interval, but not uniqueness. If f is strictly monotone there, the root is unique. Bisection halves the interval at every iteration, so after n steps its width is (b−a)/2ⁿ. This gives a transparent error bound even when derivatives are unavailable.",
          "Newton's method uses x_(n+1)=x_n−f(x_n)/f'(x_n). Near a simple root and with a sufficiently good starting value it often converges rapidly, but it can diverge, leave the admissible domain or encounter a small derivative. A small step is not proof of a small residual, and a small residual is not necessarily proof of a small parameter error when the problem is ill-conditioned. Always inspect both the residual and the local sensitivity of f."
        ],
        worked: [
          { q: "A continuous, strictly increasing function has f(0)=−2 and f(4)=6. What can be concluded about its root in [0,4]?", a: "Continuity and the sign change guarantee at least one root. Strict increase guarantees at most one, so there is exactly one root in (0,4). No numerical value follows from the endpoint data alone." },
          { q: "Bisection starts with an interval of width 8. How many iterations guarantee width at most 0.001?", a: "After n steps the width is 8/2ⁿ. We need 2ⁿ≥8000, so n≥log₂(8000)≈12.97. Thirteen iterations suffice; the final midpoint has error at most half the final interval width." },
          { q: "For f(x)=x²−2, apply one Newton step from x₀=1.5.", a: "f'(x)=2x, so x₁=1.5−(2.25−2)/3=1.4166667. The exact root is √2≈1.4142136; the step improves the approximation but does not itself certify an error bound." }
        ],
        exercises: [
          { q: "Give conditions that guarantee existence and uniqueness of a root on a closed interval.", a: "Continuity plus opposite endpoint signs guarantees existence. Strict monotonicity on the interval guarantees uniqueness. Neither condition should be silently assumed." },
          { q: "A pricing residual is f(σ)=C_model(σ)−C_target. Explain why a target outside the model price bounds makes calibration invalid.", a: "There is no admissible σ satisfying the equation. A solver failure is then not an implementation defect; the inputs are inconsistent with the model and assumptions." },
          { q: "For a bisection interval of width 3, find the smallest n that guarantees midpoint error below 10⁻⁴.", a: "The midpoint error is at most 3/2ⁿ⁺¹. Require 2ⁿ⁺¹>30000; n=14 suffices because 2¹⁵=32768, while n=13 does not." },
          { q: "Construct an example where Newton's method has a zero derivative at its starting point although a root exists.", a: "For f(x)=x²−1, starting at x₀=0 gives f'(0)=0, so the Newton update is undefined even though roots ±1 exist." },
          { q: "Explain why stopping only when |x_(n+1)−x_n| is small can be misleading.", a: "An iteration can stagnate because of finite precision or a tiny derivative while |f(x_n)| remains large. Report a residual and a parameter/interval error criterion, with domain checks." },
          { q: "A strictly decreasing residual changes sign on [1,3]. Can a bracketing method identify the unique solution without computing a derivative?", a: "Yes. Continuity and the sign change establish existence; strict decrease establishes uniqueness. Bisection uses only function values." }
        ]
      },
      {
        title: "Lesson 2. Quadrature and valuation integrals",
        time: "5 hours",
        teach: [
          "Many model values are expectations that can be written as integrals. For a density p(x) and payoff g(x), a discounted value has the form V=e^(−rT)∫g(x)p(x)dx under the stated model and measure. Numerical quadrature replaces the integral by a weighted sum. The approximation is only as meaningful as the density, payoff, integration domain and assumptions used to construct it.",
          "The composite trapezoidal rule uses endpoint and interior values with weights 1,2,…,2,1 and a common step h. For a sufficiently smooth function its global error is O(h²). Composite Simpson's rule uses quadratic interpolation and, for a sufficiently smooth function and an even number of subintervals, has global error O(h⁴). Higher formal order does not guarantee better output if the integrand has a kink, singularity or unresolved tail.",
          "A call payoff max(x−K,0) has a kink at K. Splitting the integration interval at the strike can improve quadrature because each subinterval has a smoother integrand. Infinite domains require a justified truncation or transformation; simply choosing a large endpoint is not an error analysis. Compare successive refinements, test known limiting cases and keep truncation error distinct from discretisation error."
        ],
        worked: [
          { q: "Use the trapezoidal rule with h=1 to approximate ∫₀² x² dx.", a: "The values are 0,1,4. The approximation is h[(0+4)/2+1]=3. The exact integral is 8/3, so the error is 1/3." },
          { q: "For the same integral, use Simpson's rule.", a: "With two equal subintervals, Simpson gives (h/3)[f(0)+4f(1)+f(2)]=(1/3)(0+4+4)=8/3, exact for this quadratic." },
          { q: "Why might one split a payoff integral at x=K?", a: "The payoff max(x−K,0) changes formula and derivative at K. Integrating on [a,K] and [K,b] avoids forcing a single smooth approximation across the kink." }
        ],
        exercises: [
          { q: "Apply the trapezoidal rule with h=0.5 to ∫₀¹ x³ dx.", a: "Values at 0,0.5,1 are 0,0.125,1. The estimate is 0.5[(0+1)/2+0.125]=0.3125; the exact value is 0.25." },
          { q: "Apply Simpson's rule to ∫₀¹ x³ dx using two subintervals.", a: "(1/6)[0+4(0.125)+1]=0.25, exact for a cubic." },
          { q: "A quadrature estimate changes from 8.21 to 8.205 when the step is halved. What does this tell you?", a: "It suggests refinement stability, but not a certified error unless an error bound or extrapolation assumptions are justified. Further refinements and an independent method are appropriate." },
          { q: "Explain why a discontinuous density approximation can reduce the expected order of a quadrature rule.", a: "Smoothness assumptions used in the error derivation fail at jumps. The local interpolation error can dominate, so split at discontinuities or use a method suited to the integrand." },
          { q: "Distinguish truncation error from quadrature discretisation error on an unbounded domain.", a: "Truncation error comes from replacing an infinite interval by a finite one; discretisation error comes from approximating the integral over that finite interval by a finite weighted sum." },
          { q: "Give two independent checks for a numerically integrated synthetic option payoff.", a: "Check a parameter case with a known closed-form value, and compare a second quadrature scheme or a refined grid. Also verify payoff bounds and limiting behaviour." }
        ]
      },
      {
        title: "Lesson 3. Tree discretisation and convergence",
        time: "5 hours",
        teach: [
          "A binomial tree replaces continuous-time uncertainty by a finite sequence of up and down moves. In a one-step risk-neutral model, the probability q is selected so that the discounted expected underlying value matches the current value under the model's no-arbitrage assumptions. The value at each node is then the discounted expectation of the next-step values. This is a discrete approximation to a continuous-time pricing problem, not a claim that the underlying follows a literal two-outcome process.",
          "As the number of steps increases, the tree's time increment shrinks. Convergence is not automatic for every parameterisation: the up/down factors and probability must be internally consistent, probabilities must remain admissible, and the payoff and exercise treatment must match the contract. A convergence table should report the step count, price, difference from a reference and computational cost.",
          "For a European payoff, backward induction applies the terminal payoff and repeatedly discounts conditional expected values. An American-style exercise feature introduces a maximum between continuation and immediate exercise at each eligible node. This extra comparison changes the numerical problem. A tree result should be checked against bounds, parity where applicable, and a second discretisation or a trusted analytic special case."
        ],
        worked: [
          { q: "A one-step model has S₀=100, u=1.1, d=0.9, gross risk-free growth R=1.02. Find q.", a: "The martingale condition is q·110+(1−q)·90=102. Thus 20q=12 and q=0.6, which lies in [0,1]." },
          { q: "The terminal call payoffs in that tree for K=100 are 10 and 0. Find its one-step value.", a: "The discounted risk-neutral expectation is [0.6(10)+0.4(0)]/1.02≈5.8824." },
          { q: "Why is the American node value max(exercise, continuation)?", a: "At an exercise-eligible node the holder can either receive the immediate exercise value or retain the contract. Under optimal exercise, the value is the larger of those two alternatives." }
        ],
        exercises: [
          { q: "For S₀=50, u=1.2, d=0.8 and R=1.04, compute q.", a: "q=(R−d)/(u−d)=(1.04−0.8)/0.4=0.6." },
          { q: "State the no-arbitrage condition on u,d,R for a standard one-step binomial model.", a: "The usual condition is d<R<u, which makes q=(R−d)/(u−d) strictly between zero and one." },
          { q: "A European put has terminal payoffs 0 and 20 in the up and down states of the previous tree. Compute its value.", a: "[0.6(0)+0.4(20)]/1.04≈7.6923." },
          { q: "A sequence of tree prices is 9.8, 10.1, 9.95, 10.02. Explain why monotonicity should not be assumed.", a: "Discretisation error can oscillate with grid alignment and payoff kinks. Convergence should be assessed through refinement and, where justified, extrapolation—not by assuming each larger tree moves in one direction." },
          { q: "Give a reason a computed risk-neutral probability outside [0,1] invalidates the stated tree.", a: "It violates the probability interpretation and signals that the chosen up/down returns do not bracket the risk-free growth factor; the assumed one-step model admits an arbitrage under these inputs." },
          { q: "What changes in backward induction when early exercise is allowed?", a: "At each eligible node compare immediate exercise value with continuation value and take the maximum. European valuation uses continuation only." }
        ]
      },
      {
        title: "Lesson 4. Finite differences and pricing equations",
        time: "5 hours",
        teach: [
          "A diffusion pricing model can lead to a parabolic partial differential equation with a terminal payoff and boundary conditions. A finite-difference method replaces time and space derivatives by differences on a grid. The grid solution is an approximation to the PDE solution. Before implementing it, state the equation, coefficient conventions, spatial domain, terminal condition and boundary conditions; a correct solver for the wrong equation still produces a wrong result.",
          "An explicit time step computes the next time layer directly from the current one. It is simple, but stability may require the time step to be sufficiently small relative to the square of the spatial step and the equation's coefficients. An implicit method solves a linear system at each time layer and is often more stable, but it is not automatically accurate. Crank–Nicolson averages explicit and implicit operators and can exhibit oscillations near nonsmooth terminal payoffs unless the initial time treatment is handled carefully.",
          "Consistency asks whether the discrete equation approaches the differential equation as the grid is refined. Stability asks whether perturbations in the data or numerical errors remain controlled. Convergence connects the two under appropriate hypotheses. Boundary conditions matter because a finite computational domain truncates the original spatial domain; refine the domain as well as the grid to detect boundary contamination."
        ],
        worked: [
          { q: "For the heat equation u_t=κu_xx, write the forward-time centred-space explicit update.", a: "With grid widths Δt and Δx, u_i^(n+1)=u_i^n+λ(u_(i+1)^n−2u_i^n+u_(i−1)^n), where λ=κΔt/(Δx)²." },
          { q: "For the standard explicit heat scheme, what familiar stability restriction applies?", a: "For the one-dimensional constant-coefficient heat equation, the usual condition is λ≤1/2. This is a scheme- and equation-specific condition, not a universal rule for every PDE." },
          { q: "Why must a PDE valuation solver test boundary conditions separately?", a: "The computational domain is finite while the model domain may be unbounded. Incorrect boundary values can influence interior grid points and bias the computed value even when the interior stencil is coded correctly." }
        ],
        exercises: [
          { q: "If κ=1, Δx=0.1 and Δt=0.002, compute λ.", a: "λ=κΔt/(Δx)²=0.002/0.01=0.2, below the one-dimensional explicit heat-equation threshold 0.5." },
          { q: "Keeping Δx fixed, what happens to λ if Δt is doubled?", a: "It doubles. The explicit stability restriction may be violated even though the spatial grid is unchanged." },
          { q: "Why can Crank–Nicolson oscillate near a payoff kink?", a: "Its second-order time accuracy does not suppress high-frequency components generated by nonsmooth initial/terminal data. Damping steps or a smoother representation may be needed." },
          { q: "Distinguish consistency from stability.", a: "Consistency concerns whether the discrete operator approximates the differential operator as grid spacings vanish. Stability concerns whether errors and perturbations are controlled by the numerical evolution." },
          { q: "A price changes materially when the spatial domain is widened but the grid spacing is unchanged. What is the likely issue?", a: "Boundary truncation error is material. The domain is too narrow or the imposed boundary conditions are inadequate; domain and grid refinements must be studied separately." },
          { q: "Propose a convergence study for a finite-difference valuation.", a: "Vary Δt and Δx systematically, widen the spatial domain independently, report the price and successive differences, and compare a special case with an analytic benchmark." }
        ]
      },
      {
        title: "Lesson 5. Numerical sensitivities, conditioning and error budgets",
        time: "5 hours",
        teach: [
          "A numerical sensitivity is often estimated by a finite difference. A central approximation to f'(x) is [f(x+h)−f(x−h)]/(2h), with truncation error O(h²) for a sufficiently smooth function. Making h smaller reduces truncation error but amplifies floating-point cancellation and solver noise. The total error therefore need not decrease monotonically with h.",
          "Conditioning describes how sensitive the exact mathematical answer is to small input changes. Stability describes how an algorithm behaves while computing. A well-conditioned problem can be solved poorly by an unstable algorithm; a stable algorithm cannot remove intrinsic ill-conditioning. For a scalar root f(x)=0, a local parameter perturbation δf produces approximately δx≈−δf/f'(x), so a small derivative can make the inferred parameter highly sensitive.",
          "A useful error budget separates model error, input/data error, discretisation error, solver tolerance, floating-point error and statistical error when simulation is involved. These sources are not automatically independent and should not be combined by root-sum-of-squares without justification. Report the dominant sources, test robustness to each, and avoid presenting more decimal places than the evidence supports."
        ],
        worked: [
          { q: "For f(x)=x², estimate f'(2) by a central difference with h=0.1.", a: "[2.1²−1.9²]/0.2=(4.41−3.61)/0.2=4, exactly in this case." },
          { q: "A root equation has f'(x*)=0.001. A residual perturbation of 10⁻⁵ is introduced. Estimate the local root perturbation.", a: "Using δx≈−δf/f'(x*), its magnitude is about 10⁻⁵/10⁻³=0.01. A small residual can correspond to a material parameter error." },
          { q: "List an error budget for a synthetic tree price.", a: "Separate model specification, input parameters, tree time/space discretisation, solver stopping tolerance and floating-point effects. If the inputs themselves are estimated, include their uncertainty separately." }
        ],
        exercises: [
          { q: "Use a central difference with h=0.01 to estimate the derivative of x³ at x=1.", a: "[(1.01)³−(0.99)³]/0.02=3.0001, close to the exact derivative 3; the residual is due to the finite h term." },
          { q: "Why does decreasing h indefinitely not improve a finite-difference derivative?", a: "The subtraction f(x+h)−f(x−h) loses significant digits as the two values become close; roundoff and function-evaluation noise eventually dominate." },
          { q: "A numerical method is stable but the model parameter is poorly identified. Will stability solve the identification problem?", a: "No. Stability controls algorithmic error growth; it does not improve the conditioning or identifiability of the mathematical problem." },
          { q: "Give an example of model error that grid refinement cannot remove.", a: "Using a constant-volatility model when the assumed data-generating process has state-dependent volatility is model error. A finer grid solves the wrong model more accurately." },
          { q: "A solver reports 12 decimal places but its grid-refinement changes the answer by 0.003. How should the result be reported?", a: "The displayed precision is unjustified. Report only precision supported by convergence and validation, and state the observed grid sensitivity." },
          { q: "Explain why solver tolerance and discretisation error should be varied separately.", a: "Tightening the algebraic solver tolerance does not remove grid bias. Independent variation identifies which numerical layer dominates and prevents false confidence from one very small tolerance." }
        ]
      },
      {
        title: "Lesson 6. Independent validation and computational project",
        time: "5 hours",
        teach: [
          "A reliable numerical result should survive independent checks. Recompute a special case analytically when possible, use a second algorithm with different failure modes, verify invariants and inspect limiting cases. Two implementations that share the same formula transcription can share the same bug, so independence means more than calling the same routine twice.",
          "For a valuation pipeline, record the model definition, units, compounding convention, numerical domain, grid sizes, tolerances, library versions, random seeds if relevant and validation results. A reproducible notebook is not automatically a correct notebook; it should make assumptions visible and contain assertions that fail when invariants are violated.",
          "The project in this course combines a root solve, an integral and a discretised valuation. The goal is not to produce a single impressive number. It is to explain why the number is credible within a stated model, what changes under refinement, which error source dominates and what the method cannot establish."
        ],
        worked: [
          { q: "A root solver returns σ=0.25. Name four checks before accepting it as a valid model calibration.", a: "Check admissible parameter bounds, residual magnitude, uniqueness/monotonicity over the bracket, and sensitivity to solver tolerance and starting interval. Compare a second solver if practical." },
          { q: "A tree and a PDE solver agree to four decimals. Is this proof of correctness?", a: "No. Agreement is useful independent evidence only if the implementations and assumptions are genuinely distinct. Both may share model or boundary errors; analytic bounds, limiting cases and refinement are still required." },
          { q: "What belongs in a reproducibility record for a numerical experiment?", a: "Model equations and assumptions, synthetic inputs and units, algorithm and parameters, grid/domain/tolerance, software versions, random seed, output summary and independent validation checks." }
        ],
        exercises: [
          { q: "Design an independent check for a numerical integral.", a: "Compare a second quadrature family or a transformed integral, refine the grid, and test a parameter case with a known analytic integral." },
          { q: "Why should a project preserve failed convergence experiments?", a: "They reveal instability, bad boundary choices or invalid assumptions. Removing failures hides the conditions under which the method is unreliable." },
          { q: "A price converges but its finite-difference delta does not. Give a plausible explanation.", a: "Differentiation amplifies small price errors and grid noise. Sensitivities may require a different grid alignment, smoothing, bump-size study or a method designed for derivatives." },
          { q: "Write a validation invariant for a one-step binomial probability.", a: "Assert 0≤q≤1 and that q·uS₀+(1−q)·dS₀=RS₀ within a declared numerical tolerance." },
          { q: "Explain why a benchmark should include assumptions, not only a reference number.", a: "A number without conventions is ambiguous. Compounding, dates, payoff, boundary conditions and model parameters determine what is being computed." },
          { q: "State a defensible conclusion when two methods differ materially after refinement.", a: "The computation is not yet validated. Investigate assumptions, domain, discretisation and implementation differences; do not average the outputs or select the preferred result without explanation." }
        ]
      }
    ],
    project: {
      title: "Numerical valuation audit",
      time: "6–8 hours",
      brief: "Build a small synthetic valuation study with one implicit parameter, one expectation integral and one discretised model. Treat it as a numerical-analysis report rather than a trading experiment.",
      tasks: [
        "Define a synthetic European payoff and document the model, units, discounting convention and admissible parameter ranges.",
        "Recover a model parameter from a synthetic target using bisection and a safeguarded Newton method; compare residuals, iterations and sensitivity.",
        "Compute the same expectation using trapezoidal and Simpson quadrature, split at payoff kinks and report refinement differences.",
        "Build a binomial approximation and, if time permits, a finite-difference approximation; state the stability and boundary conditions that apply.",
        "Create an error budget that separates model, input, truncation, discretisation, solver and floating-point error.",
        "Include at least two independent benchmarks, a reproducibility record and a section describing failure cases."
      ],
      check: "The report must show the equations, assumptions, convergence tables, residuals, validation invariants and a reasoned precision statement. A single final price without these elements is incomplete."
    },
    checkpoint: {
      title: "Numerical financial computation checkpoint",
      questions: [
        { q: "What guarantees that a continuous function has a root in [a,b]?", a: "A sign change f(a)f(b)<0 guarantees at least one root by the intermediate value theorem." },
        { q: "What extra condition gives uniqueness on an interval?", a: "Strict monotonicity is sufficient." },
        { q: "After 10 bisection iterations, how does interval width compare with the initial width?", a: "It is 1/1024 of the initial width." },
        { q: "Why can Newton iteration fail despite an existing root?", a: "Its derivative may vanish, the initial guess may be poor, or iterates may leave the admissible domain." },
        { q: "Which composite rule is exact for cubics under its standard assumptions: trapezoidal or Simpson?", a: "Simpson's rule." },
        { q: "What is the risk-neutral probability in a one-step binomial model?", a: "q=(R−d)/(u−d), under d<R<u and the stated one-period compounding convention." },
        { q: "What does λ=κΔt/(Δx)² measure in the explicit heat-equation scheme?", a: "It is the dimensionless diffusion number controlling the relative time and space discretisation; the standard one-dimensional scheme requires λ≤1/2." },
        { q: "Distinguish conditioning from stability.", a: "Conditioning is sensitivity of the exact problem to input perturbations; stability is control of error by the numerical algorithm." },
        { q: "Why can price convergence coexist with unstable sensitivity estimates?", a: "Numerical differentiation amplifies small price errors and grid noise." },
        { q: "Name four distinct sources in a numerical valuation error budget.", a: "Model, input, truncation, discretisation, solver and floating-point errors are distinct examples." }
      ]
    }
  }
};

export const QUANT_CURRICULUM_MONTE_CARLO = {
  "monte-carlo-methods": {
    title: "Monte Carlo Methods for Financial Models",
    level: "Advanced undergraduate; requires probability, statistics and basic Python",
    hours: "About 30 hours across 6 lessons, a computational project and a checkpoint",
    intro: "Monte Carlo methods approximate expectations by averages over simulated samples. Their usefulness depends on the estimator, the sampling design, the uncertainty calculation and the validity of the model being simulated. This course develops pricing-oriented simulation, estimator error, variance reduction, importance sampling, stratification, quasi-Monte Carlo and Markov-chain diagnostics. General probability and statistical inference remain in their canonical Mathematics sections; the focus here is on finance-specific computational applications using synthetic models.",
    outcomes: [
      "Derive a Monte Carlo estimator for a model expectation and state the conditions supporting its convergence.",
      "Calculate standard errors and confidence intervals while respecting independent sampling units.",
      "Compare antithetic, control-variate and conditional-expectation estimators.",
      "Derive likelihood weights for importance sampling and diagnose weight degeneracy.",
      "Explain stratified and quasi-Monte Carlo designs and when their advantages may disappear.",
      "Diagnose Markov-chain Monte Carlo using stationarity, effective sample size, autocorrelation and convergence checks."
    ],
    lessons: [
      {
        title: "Lesson 1. Expectations as simulation estimators",
        time: "5 hours",
        teach: [
          "Suppose a model quantity is V=E[g(X)]. If X₁,…,X_N are independent and identically distributed draws from the model distribution and E[|g(X)|] is finite, the sample average V̂_N=N⁻¹Σg(X_i) is an unbiased estimator of V. Under a finite-variance condition, the law of large numbers gives convergence and the central limit theorem describes its large-sample fluctuation. These are statements about the estimator under the assumed distribution, not evidence that the model itself is correct.",
          "For a discounted terminal payoff, the simulated observation is Y_i=e^(−rT)g(S_T^(i)) under a stated pricing model and measure. The estimate is the sample mean of Y_i. The discount factor must be applied consistently, and the simulated path must follow the model's specified dynamics. Mixing a real-world drift with a risk-neutral pricing expectation is a model error, not a Monte Carlo issue.",
          "A Monte Carlo experiment should separate the target expectation, the random estimator, the sampling distribution and the model assumptions. Fixing a random seed aids reproducibility but does not remove sampling uncertainty. Repeating the experiment with a different seed is useful for checking variability; it does not create a new independent source of evidence about the model."
        ],
        worked: [
          { q: "The observations of a synthetic discounted payoff are 2, 4, 6 and 8. Compute the Monte Carlo estimate.", a: "The sample mean is (2+4+6+8)/4=5." },
          { q: "If Y has variance 16 and N=400 independent draws, what is the standard error of the sample mean?", a: "SE=σ/√N=4/20=0.2." },
          { q: "Why does a fixed random seed not make an estimate exact?", a: "It makes the pseudo-random sequence reproducible. The sample average still differs from the target expectation because it uses a finite sample." }
        ],
        exercises: [
          { q: "State sufficient basic conditions for the sample average to converge to E[Y].", a: "Independent identically distributed observations with E[|Y|]<∞ are sufficient for the strong law of large numbers." },
          { q: "A sample of 100 independent observations has standard deviation 3. Estimate the standard error of its mean.", a: "3/√100=0.3." },
          { q: "Why is the standard deviation of observations not the standard error of their mean?", a: "The standard deviation describes dispersion of individual observations; the standard error describes dispersion of the estimator and scales as σ/√N for iid observations." },
          { q: "A discounted payoff is simulated under drift μ although the stated pricing expectation requires drift r. What kind of error is this?", a: "A model/measure specification error. More samples reduce sampling error around the wrong expectation but do not fix the drift mismatch." },
          { q: "Explain why 10,000 paths from one seed are not 10,000 independent model validations.", a: "They are draws used to estimate one expectation under one assumed model. They quantify numerical sampling variability, not the validity of the model assumptions." },
          { q: "An estimator is unbiased but has infinite variance. Can the usual standard-error formula be trusted?", a: "No. The finite-variance condition required for the usual central-limit standard-error approximation fails." }
        ]
      },
      {
        title: "Lesson 2. Monte Carlo uncertainty and convergence",
        time: "5 hours",
        teach: [
          "For iid observations Y_i with sample standard deviation s, the estimated standard error of the sample mean is s/√N. A large-sample confidence interval is V̂±z_(1−α/2)s/√N when a central-limit approximation is appropriate. The interval quantifies Monte Carlo sampling uncertainty conditional on the model and estimator. It does not include parameter uncertainty, model misspecification or data uncertainty unless those are explicitly incorporated.",
          "The canonical root-mean-square error rate for ordinary Monte Carlo is O(N⁻¹/²) under finite variance. Reducing standard error by a factor of ten therefore requires roughly one hundred times as many independent samples. This slow rate motivates variance reduction and better sampling designs. A log-log plot of empirical RMSE against N should have slope near −1/2 across a suitable range, but finite samples can be noisy.",
          "When observations are dependent, the iid formula is generally wrong. Markov-chain output has autocorrelation, and clustered or path-based estimators may have dependence between reported values. Identify the independent sampling unit first: paired antithetic observations, for example, form one pair-level observation for standard-error calculations. Never divide by the square root of the raw number of correlated payoffs without checking the design."
        ],
        worked: [
          { q: "An estimator has standard error 0.08 at N=2,500. Approximately how large must N be to reach 0.02 under the same variance?", a: "The error target is four times smaller, so sample size must be multiplied by 4²=16. N≈40,000." },
          { q: "A simulated mean is 10.4 with standard error 0.05. Give an approximate 95% interval using 1.96.", a: "10.4±1.96(0.05) gives approximately [10.302,10.498]." },
          { q: "A pair of antithetic payoffs has values 3 and 7. What is the pair-level observation?", a: "The pair average is (3+7)/2=5. The independent sampling unit is the pair, not either payoff separately." }
        ],
        exercises: [
          { q: "If N increases from 1,000 to 9,000, by what factor should ordinary Monte Carlo standard error change approximately?", a: "It scales by √(1,000/9,000)=1/3." },
          { q: "A 95% interval is narrow. What important uncertainty may still be absent?", a: "Model uncertainty, parameter uncertainty, data uncertainty and implementation bias may be absent; the interval usually describes only estimator sampling error." },
          { q: "Why should repeated RMSE experiments use multiple independent replications?", a: "A single sample path gives a noisy error estimate. Independent replications estimate the distribution of the estimator's error at each sample size." },
          { q: "A path simulation produces 20 time points per path. Is the sample size automatically 20N?", a: "No. The path is the sampling unit; time points within a path are generally dependent." },
          { q: "What slope is expected when plotting log RMSE against log N for ordinary finite-variance Monte Carlo?", a: "Approximately −1/2." },
          { q: "Explain why confidence intervals based on the usual normal approximation can fail for very heavy-tailed payoffs.", a: "The finite-variance or finite-sample approximation may be poor; rare extreme observations can dominate and the central-limit approximation may converge slowly or not apply." }
        ]
      },
      {
        title: "Lesson 3. Antithetic variables, control variates and conditioning",
        time: "5 hours",
        teach: [
          "Variance reduction changes how samples are used while preserving the target expectation. Antithetic sampling uses a transformation with the same marginal distribution, such as Z and −Z for a standard normal variable. Averaging paired outputs is beneficial when the two outputs have negative covariance. The variance of the pair average is one quarter of Var(Y₁+Y₂), so the covariance term determines whether the method helps.",
          "A control variate uses a correlated random variable C with known expectation. The adjusted observation is Y−β(C−E[C]); its expectation remains E[Y] for fixed β. The variance-minimising coefficient is Cov(Y,C)/Var(C), when Var(C)>0. Estimating β from the same sample introduces a small finite-sample complication; an independent pilot sample or cross-fitting can avoid using an estimated coefficient as if it were fixed.",
          "Conditioning can reduce variance through the identity Var(Y)=E[Var(Y|X)]+Var(E[Y|X]). Replacing Y by E[Y|X] removes the first non-negative term and cannot increase variance. In practice the conditional expectation must be available or accurately computable. Every variance-reduction method should be assessed by variance per unit of computational cost, not variance alone."
        ],
        worked: [
          { q: "Two antithetic observations have variance 9 each and covariance −5. Find the variance of their average.", a: "Var((Y₁+Y₂)/2)=[9+9+2(−5)]/4=2. This is below the variance 9 of one observation." },
          { q: "Let Var(Y)=4, Var(C)=1 and Cov(Y,C)=1. Find the optimal control coefficient and adjusted variance.", a: "β*=1. The adjusted variance is 4−Cov(Y,C)²/Var(C)=4−1=3." },
          { q: "State the law of total variance and its implication for conditioning.", a: "Var(Y)=E[Var(Y|X)]+Var(E[Y|X]). Thus Var(E[Y|X])≤Var(Y), so exact conditioning cannot increase variance." }
        ],
        exercises: [
          { q: "When do antithetic variables fail to reduce variance?", a: "When the covariance between paired outputs is zero or positive, the pair average provides no reduction or can increase variance relative to a single draw." },
          { q: "Show that a fixed-coefficient control variate remains unbiased.", a: "E[Y−β(C−E[C])]=E[Y]−β(E[C]−E[C])=E[Y]." },
          { q: "If Cov(Y,C)=0, what is the optimal control coefficient?", a: "β*=0; the control provides no linear variance reduction." },
          { q: "Why is a control variate with high correlation not automatically the best practical choice?", a: "Its evaluation may be expensive, its expectation may be uncertain, or the coefficient may be unstable. Compare variance reduction per unit cost." },
          { q: "A conditional expectation is exact but computationally expensive. What should be compared?", a: "Compare total estimator variance and computational cost against the original estimator, using variance-times-cost or standard error at a fixed time budget." },
          { q: "Explain why the conditional expectation estimator is a Rao–Blackwell improvement.", a: "It replaces a random variable by its conditional expectation given a statistic or sigma-field, preserving expectation and not increasing variance." }
        ]
      },
      {
        title: "Lesson 4. Importance sampling and stratification",
        time: "5 hours",
        teach: [
          "Importance sampling changes the sampling distribution to place more draws in regions important to the expectation. If the target density is p(x) and samples are drawn from a proposal density q(x) that is positive wherever p(x)g(x) contributes, then E_p[g(X)]=E_q[g(X)p(X)/q(X)]. The likelihood ratio p/q is essential: omitting it changes the estimand and creates bias.",
          "A proposal that places more samples in a rare but important payoff region can reduce variance, but extreme likelihood weights can make the estimator unstable. Monitor weight ranges, effective sample size and the contribution of the largest weights. A finite sample may appear precise while being dominated by a few observations. Proposal design is an estimation problem, not simply a matter of shifting the mean toward a desired answer.",
          "Stratification partitions the sampling space into disjoint regions and samples within each region. The full expectation is a weighted sum of conditional region expectations, with weights equal to region probabilities. Proportional allocation is a natural baseline; Neyman allocation assigns more samples to strata with larger probability-weighted standard deviation when costs are equal. Empty or poorly sampled strata can invalidate naive uncertainty estimates."
        ],
        worked: [
          { q: "For p(x)=2x on [0,1], q(x)=1 and g(x)=x, write the importance-sampling estimator observation.", a: "The weight is p/q=2x, so the observation under q is g(x)p(x)/q(x)=2x². Its expectation under the uniform proposal is ∫₀¹2x²dx=2/3, matching E_p[X]." },
          { q: "Two strata have probabilities 0.25 and 0.75 and conditional means 2 and 6. Find the overall expectation.", a: "0.25(2)+0.75(6)=5." },
          { q: "Why can a few huge likelihood weights create a misleading estimate?", a: "The estimate may be dominated by rare weighted observations that are poorly represented in a finite sample. The nominal path count overstates the effective information." }
        ],
        exercises: [
          { q: "State the support condition required for importance sampling.", a: "The proposal density q must be positive wherever p(x)g(x) is nonzero, so the likelihood ratio is defined for all contributing regions." },
          { q: "If p/q is omitted from an importance-sampling average, what happens?", a: "The estimator targets E_q[g(X)], not E_p[g(X)], so it is generally biased for the original target." },
          { q: "A likelihood ratio has mean 1 under q. What is a useful diagnostic beyond checking its mean?", a: "Inspect variance, maximum and quantiles of weights, weight concentration and effective sample size." },
          { q: "For two strata with probabilities 0.4 and 0.6 and conditional means 3 and 8, compute the total expectation.", a: "0.4(3)+0.6(8)=6." },
          { q: "Why is stratification especially useful when a payoff changes sharply across a known boundary?", a: "It ensures controlled sampling on both sides of the boundary and avoids relying on random allocation that may undersample a material region." },
          { q: "Describe the equal-cost Neyman allocation principle.", a: "Allocate sample counts in proportion to stratum probability times within-stratum standard deviation, n_h∝W_hσ_h, to minimise variance for a fixed total sample count." }
        ]
      },
      {
        title: "Lesson 5. Quasi-Monte Carlo and low-discrepancy designs",
        time: "5 hours",
        teach: [
          "Quasi-Monte Carlo replaces pseudorandom points with deterministic low-discrepancy sequences designed to cover the unit cube evenly. For sufficiently regular integrands, this can reduce integration error substantially compared with random sampling. The classical Koksma–Hlawka bound links error to the integrand's variation and the point set's star discrepancy; it is informative but may be loose and its assumptions matter.",
          "A financial path model often begins with independent uniform coordinates transformed into normal variables and then into time increments. The effective dimension of the payoff matters: if most variation is driven by a few coordinates, a low-discrepancy design can be effective. A poor variable ordering can place important variation in late coordinates and weaken the benefit. Brownian-bridge or principal-component constructions can reorder path variation, but they must preserve the intended joint distribution.",
          "Deterministic quasi-Monte Carlo does not have an ordinary iid standard error. Randomised quasi-Monte Carlo applies independent random scramblings or shifts and estimates uncertainty across independent randomisations. Compare at equal computational cost, test multiple dimensions and parameter regimes, and do not claim universal superiority: discontinuities, high effective dimension and transformations can reduce the gain."
        ],
        worked: [
          { q: "What is the principal difference between Monte Carlo and quasi-Monte Carlo point sets?", a: "Monte Carlo uses random or pseudorandom points; quasi-Monte Carlo uses deterministic low-discrepancy points intended to cover the integration domain more evenly." },
          { q: "Why is an iid standard error not valid for one deterministic Sobol sequence estimate?", a: "The points are not iid random observations. There is no sampling variance estimate from the pointwise sample standard deviation divided by √N." },
          { q: "How can randomised quasi-Monte Carlo estimate uncertainty?", a: "Run independent random scramblings or shifts of the low-discrepancy sequence and estimate variability across the resulting independent replicate estimates." }
        ],
        exercises: [
          { q: "What property does low discrepancy attempt to control?", a: "Unevenness in the coverage of subregions of the unit cube." },
          { q: "Why does low discrepancy not guarantee fast convergence for every payoff?", a: "The error bound also depends on integrand variation and effective dimension; discontinuities and high-dimensional structure can weaken performance." },
          { q: "What is effective dimension in this context?", a: "A measure of how much of the integrand's variation is driven by a small subset or low-order combinations of input coordinates." },
          { q: "Why can Brownian-bridge ordering help a path-dependent integral?", a: "It can place large-scale path variation in early coordinates, where low-discrepancy sequences often provide their strongest coverage." },
          { q: "How should a randomised QMC comparison report uncertainty?", a: "Use independent randomisations as replicate units and report the mean and standard error across replicate estimates." },
          { q: "Give a fair comparison between iid Monte Carlo and randomised QMC.", a: "Use the same model and payoff, equal computational budgets, multiple independent replicates, transparent transforms and report error against a known benchmark or high-accuracy reference." }
        ]
      },
      {
        title: "Lesson 6. Markov-chain simulation and diagnostics",
        time: "5 hours",
        teach: [
          "Markov-chain Monte Carlo constructs a dependent sequence whose stationary distribution is the target distribution. In a Metropolis–Hastings step, propose y from a proposal density q(y|x) and accept with probability min(1,π(y)q(x|y)/[π(x)q(y|x)]). Under appropriate irreducibility, recurrence and aperiodicity conditions, the chain can have π as its stationary distribution. Correct acceptance probabilities alone do not prove that a finite run has explored the target adequately.",
          "Autocorrelation reduces the information in a chain relative to the same number of independent draws. The effective sample size is approximately N divided by 1+2Σρ_k when the autocorrelation sum is suitably defined and estimable. Monte Carlo standard errors should reflect this dependence. A chain with high nominal sample count but very low effective sample size may estimate expectations poorly.",
          "Diagnostics include trace plots, multiple chains from dispersed initial values, rank-normalised split R-hat, effective sample size, Monte Carlo standard error and checks for divergent or stuck behaviour where relevant. These diagnostics can reveal problems but cannot certify convergence in every high-dimensional or multimodal setting. State the target, parameterisation, warm-up treatment and diagnostic limitations."
        ],
        worked: [
          { q: "For a symmetric proposal q(y|x)=q(x|y), simplify the Metropolis–Hastings acceptance probability.", a: "The proposal terms cancel, giving α(x,y)=min(1,π(y)/π(x))." },
          { q: "A chain has N=10,000 draws and estimated integrated autocorrelation time 20. Approximate ESS.", a: "ESS≈N/20=500." },
          { q: "Why do multiple chains started from different points provide useful evidence?", a: "They can reveal dependence on initialisation and failure to explore different regions. Agreement is evidence, not a proof that all modes have been found." }
        ],
        exercises: [
          { q: "What distribution is MCMC designed to sample from?", a: "A specified target distribution, typically known up to a normalising constant." },
          { q: "Why does the normalising constant cancel in Metropolis–Hastings?", a: "The acceptance ratio uses π(y)/π(x), so a common multiplicative normalising constant cancels." },
          { q: "A chain has ESS 250 from 5,000 retained draws. Interpret this.", a: "Its estimated information content for the relevant mean is roughly comparable to 250 independent draws, not 5,000." },
          { q: "What does R-hat near 1 indicate, and what does it not establish?", a: "It indicates that between-chain and within-chain variation are similar; it does not prove global convergence or discovery of every mode." },
          { q: "Why should warm-up draws generally be excluded from stationary expectation estimates?", a: "The chain may still be influenced by its initial state before reaching its stationary regime; retaining warm-up can bias the estimate." },
          { q: "Give two reasons a chain may have poor effective sample size.", a: "Strong autocorrelation from small moves, poor parameter scaling, highly correlated dimensions, multimodality or an unsuitable proposal can all reduce ESS." }
        ]
      }
    ],
    project: {
      title: "Monte Carlo estimator comparison",
      time: "6–8 hours",
      brief: "Use one synthetic pricing expectation to compare estimators and quantify their uncertainty. The objective is to understand estimator behaviour, not to make a market decision.",
      tasks: [
        "Implement a plain iid estimator and report the estimate, sample standard deviation, standard error and confidence interval.",
        "Add antithetic variables and calculate uncertainty using independent pair averages.",
        "Add a control variate with a known expectation; derive the coefficient and compare fixed, pilot-estimated and full-sample estimates.",
        "Implement importance sampling with the exact likelihood ratio; report weight diagnostics and effective sample size.",
        "Compare stratified and randomised quasi-Monte Carlo estimates at equal computational budgets using independent replicates.",
        "Write a short diagnostic note explaining which methods helped, which did not, why and what model uncertainty remains outside the reported Monte Carlo error."
      ],
      check: "The report must preserve the target expectation, use the correct independent sampling unit, include uncertainty estimates appropriate to each design, and compare methods at equal cost. Any estimator that omits a likelihood weight or treats dependent draws as iid fails the project."
    },
    checkpoint: {
      title: "Monte Carlo methods checkpoint",
      questions: [
        { q: "What is the ordinary Monte Carlo estimator of E[Y]?", a: "The sample average N⁻¹ΣY_i." },
        { q: "What is its standard error for iid finite-variance observations?", a: "The sample standard deviation divided by √N." },
        { q: "How does ordinary Monte Carlo RMSE scale with N?", a: "Typically O(N⁻¹/²) under finite-variance conditions." },
        { q: "Why are antithetic payoffs averaged in pairs for uncertainty estimation?", a: "The pair is the independent sampling unit; the two payoffs within a pair are dependent." },
        { q: "What makes a control-variate adjustment unbiased?", a: "The control is centred by its known expectation, so the adjustment has expectation zero for fixed coefficient." },
        { q: "Write the importance-sampling identity.", a: "E_p[g(X)]=E_q[g(X)p(X)/q(X)], provided the proposal covers the target's contributing support." },
        { q: "What does stratification control?", a: "It fixes representation across disjoint regions of the sampling space." },
        { q: "Why does one deterministic low-discrepancy sequence lack an ordinary iid standard error?", a: "Its points are deterministic and dependent by design, not iid random observations." },
        { q: "What does effective sample size account for in MCMC?", a: "The loss of information caused by autocorrelation in the chain." },
        { q: "Name two uncertainties not captured by a conditional Monte Carlo confidence interval.", a: "Model misspecification and parameter/input uncertainty are examples." }
      ]
    }
  }
};
