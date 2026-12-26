export type CoverageStatus = "expanded" | "starter" | "planned";
export type CoverageArea = {
  id: string;
  area: string;
  blitzsteinHwang: string;
  ross: string;
  pathways: string[];
  status: CoverageStatus;
  acceptance: string;
  scope: "core" | "elective" | "enrichment" | "planned";
  referenceSections: string[];
  lessonIds: string[];
  prerequisiteLessonIds: string[];
  assessmentLessonIds: string[];
};

/**
 * Coverage ledger for original Limitless material. Textbooks are scope references;
 * Limitless does not reproduce their prose or problem statements. "Expanded" means
 * substantial authored lessons exist, not that either textbook has been exhausted.
 */
export const coverageAreas: CoverageArea[] = [
  { area: "Sample spaces, events, axioms, set algebra", id: "sample-spaces-events-axioms-set-algebra", blitzsteinHwang: "Probability foundations and event algebra", ross: "Probability axioms and event operations", pathways: ["Foundations", "Statistics"], status: "expanded", acceptance: "Definitions, examples, set identities, event-modeling questions." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 1","Ross (10e), ch. 2"],
    lessonIds: ["sample-space","events-operations","set-theory","mutually-exclusive","exhaustive-partitions","axioms","properties","equally-likely","probability-counting","de-morgan","continuity"],
    prerequisiteLessonIds: [],
    assessmentLessonIds: ["sample-space","events-operations","set-theory","mutually-exclusive","exhaustive-partitions","axioms","properties","equally-likely","probability-counting","de-morgan","continuity"]
  },
  { area: "Counting, permutations, combinations, inclusion–exclusion", id: "counting-permutations-combinations-inclusion-exclusion", blitzsteinHwang: "Counting, combinatorial probability, inclusion–exclusion", ross: "Combinatorics and probability calculations", pathways: ["Foundations", "Statistics", "Quant Finance"], status: "expanded", acceptance: "Ordered/unordered outcomes, complements, overlaps, case splits." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 1","Ross (10e), ch. 1"],
    lessonIds: ["counting","combinations","multinomials","advanced-counting"],
    prerequisiteLessonIds: ["sample-space"],
    assessmentLessonIds: ["counting","combinations","multinomials","advanced-counting"]
  },
  { area: "Occupancy, birthday/matching and coupon collection", id: "occupancy-birthday-matching-and-coupon-collection", blitzsteinHwang: "Occupancy, matching, coupon-collector methods", ross: "Combinatorial probability and waiting problems", pathways: ["Foundations", "Statistics"], status: "expanded", acceptance: "Exact counting, inclusion–exclusion, waiting-time expectation and edge cases." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 1 and 4","Ross (10e), ch. 1 and 4"],
    lessonIds: ["occupancy-coupon"],
    prerequisiteLessonIds: ["counting","combinations"],
    assessmentLessonIds: ["occupancy-coupon"]
  },
  { area: "Conditional probability, independence, Bayes", id: "conditional-probability-independence-bayes", blitzsteinHwang: "Conditioning, independence, total probability, Bayes", ross: "Conditional probability and Bayes' formula", pathways: ["Foundations", "Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Conditional probability as a renormalized measure; chain rule without independence assumptions; weighted partition law; Bayes and posterior odds/likelihood ratios; conditional versus marginal independence; latent-variable and collider counterexamples; mixture-weight reversals." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 2","Ross (10e), ch. 3"],
    lessonIds: ["conditional","conditional-independence","total-probability"],
    prerequisiteLessonIds: ["sample-space","events-operations","axioms"],
    assessmentLessonIds: ["conditional","conditional-independence","total-probability"]
  },
  { area: "Discrete random variables and standard distributions", id: "discrete-random-variables-and-standard-distributions", blitzsteinHwang: "Discrete distributions and expectation", ross: "Bernoulli, binomial, geometric, hypergeometric, Poisson models", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Model assumptions, PMFs, tails, expectation, model choice." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 3–4","Ross (10e), ch. 4"],
    lessonIds: ["random-variables","distributions","discrete-distributions"],
    prerequisiteLessonIds: ["conditional","counting"],
    assessmentLessonIds: ["random-variables","distributions","discrete-distributions"]
  },
  { area: "Continuous random variables and transformations", id: "continuous-random-variables-and-transformations", blitzsteinHwang: "Continuous distributions, density transformations", ross: "Continuous distributions, CDF/PDF, expectation", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Normalization, areas, transformations, moments, density-versus-probability." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 5 and 8","Ross (10e), ch. 5"],
    lessonIds: ["continuous-rv"],
    prerequisiteLessonIds: ["random-variables"],
    assessmentLessonIds: ["continuous-rv"]
  },
  { area: "Joint laws, covariance, conditional expectation", id: "joint-laws-covariance-conditional-expectation", blitzsteinHwang: "Joint distributions, covariance, conditional expectation", ross: "Multivariate distributions and conditional expectation", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Marginalization and factorisation; conditional densities; support-aware convolution; differentiable change of variables with Jacobian and transformed support; covariance-versus-dependence counterexamples; conditional expectation relative to information σ-algebras; L² projection and total variance." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 7 and 9","Ross (10e), ch. 6–7"],
    lessonIds: ["expectation-variance","joint-distributions","conditional-expectation"],
    prerequisiteLessonIds: ["random-variables"],
    assessmentLessonIds: ["expectation-variance","joint-distributions","conditional-expectation"]
  },
  { area: "Generating functions", id: "generating-functions", blitzsteinHwang: "Generating functions and sum distributions", ross: "Moment-generating functions and distributional methods", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "PGF/MGF definitions, derivatives, independent sums and domain caveats; characteristic functions, existence for all real-valued laws, uniqueness and independent-sum products." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 6","Ross (10e), ch. 7"],
    lessonIds: ["generating-functions"],
    prerequisiteLessonIds: ["random-variables","expectation-variance"],
    assessmentLessonIds: ["generating-functions"]
  },
  { area: "Inequalities, LLN, CLT and convergence", id: "inequalities-lln-clt-and-convergence", blitzsteinHwang: "Limit theorems and concentration techniques", ross: "Chebyshev, LLN, CLT and approximations", pathways: ["Statistics", "Quant Finance", "Stochastic", "Computation"], status: "expanded", acceptance: "Distinguish almost-sure, probability and distributional convergence; state IID moment assumptions for WLLN/SLLN/CLT; derive Chebyshev WLLN; standardize CLT correctly; separate bounds from finite-sample approximations." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 10","Ross (10e), ch. 8"],
    lessonIds: ["limit-theorems"],
    prerequisiteLessonIds: ["expectation-variance","generating-functions"],
    assessmentLessonIds: ["limit-theorems"]
  },
  { area: "Geometric probability", id: "geometric-probability", blitzsteinHwang: "Geometric probability and continuous sample spaces", ross: "Geometric probability models", pathways: ["Foundations", "Statistics", "Quant Finance"], status: "expanded", acceptance: "Length/area ratios, zero-probability points, explicit sampling measures, Bertrand chord models, Buffon needle derivation and applications, integral-region calculations, worked examples and graded questions." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 1 and 5","Ross (10e), ch. 5"],
    lessonIds: ["geometric-probability"],
    prerequisiteLessonIds: ["sample-space","events-operations","continuous-rv"],
    assessmentLessonIds: ["geometric-probability"]
  },
  { area: "Borel–Cantelli and events infinitely often", id: "borel-cantelli-and-events-infinitely-often", blitzsteinHwang: "Infinite sequences of events and Borel–Cantelli", ross: "Continuity, limit events and Borel–Cantelli methods", pathways: ["Statistics", "Stochastic", "Quant Finance"], status: "expanded", acceptance: "Limsup/liminf events, Fatou for events, first lemma without independence, second lemma under mutual independence, proofs and counterexamples." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 10","Ross (10e), ch. 8"],
    lessonIds: ["borel-cantelli"],
    prerequisiteLessonIds: ["axioms","continuity","limit-theorems"],
    assessmentLessonIds: ["borel-cantelli"]
  },
  { area: "Markov chains and random walks", id: "markov-chains-and-random-walks", blitzsteinHwang: "Markov chains and random walks", ross: "Markov chains, stationary behaviour and absorption", pathways: ["Stochastic", "Quant Finance", "Computation"], status: "expanded", acceptance: "Transition and first-step equations with boundary conditions; stationary versus limiting distributions; irreducibility/aperiodicity; periodic counterexample; detailed balance as sufficient, not necessary." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 11","Ross (10e), ch. 9"],
    lessonIds: ["markov","markov-chain-analysis"],
    prerequisiteLessonIds: ["conditional","conditional-independence","discrete-distributions"],
    assessmentLessonIds: ["markov","markov-chain-analysis"]
  },
  { area: "Poisson processes and waiting times", id: "poisson-processes-and-waiting-times", blitzsteinHwang: "Poisson process and continuous-time models", ross: "Poisson processes, exponential interarrival times", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Independent stationary increments and count law; exponential inter-arrivals; Gamma k-th arrival; conditional uniformity given the count; thinning/superposition; compound Poisson moments; model assumptions." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 13","Ross (10e), ch. 9"],
    lessonIds: ["poisson-processes"],
    prerequisiteLessonIds: ["discrete-distributions","continuous-rv"],
    assessmentLessonIds: ["poisson-processes"]
  },
  { area: "Martingales and stopping times", id: "martingales-and-stopping-times", blitzsteinHwang: "Martingales and stopping-time methods", ross: "Selected stochastic-process extensions", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Full adapted/integrable/conditional-mean definition; Doob martingale from conditional forecasts; stopping-time measurability; proof of bounded optional stopping; explicit additional hypotheses for unbounded stopping." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), beyond core ch. 11–13 coverage","Ross (10e), beyond first-course scope"],
    lessonIds: ["martingales"],
    prerequisiteLessonIds: ["conditional-expectation","markov-chain-analysis"],
    assessmentLessonIds: ["martingales"]
  },
  { area: "Monte Carlo and MCMC", id: "monte-carlo-and-mcmc", blitzsteinHwang: "Simulation and computational probability extensions", ross: "Simulation methods and stochastic-process applications", pathways: ["Computation", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Unbiased estimator and standard error under IID finite variance; 1/√n scaling; derive optimal control variate; antithetic/common-random-number conditions; MH detailed balance, convergence conditions and ESS/autocorrelation caveats." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 12 and computational appendix","Ross (10e), ch. 10"],
    lessonIds: ["monte-carlo","mcmc"],
    prerequisiteLessonIds: ["distributions","conditional","limit-theorems"],
    assessmentLessonIds: ["monte-carlo","mcmc"]
  },
  { area: "Random permutations, derangements and fixed points", id: "random-permutations-derangements-and-fixed-points", blitzsteinHwang: "Combinatorial probability and random permutations", ross: "Permutation-based probability problems", pathways: ["Foundations", "Statistics"], status: "expanded", acceptance: "Fixed-point indicators, inclusion–exclusion, exact derangement probabilities." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 1","Ross (10e), ch. 1"],
    lessonIds: ["random-permutations"],
    prerequisiteLessonIds: ["counting","combinations"],
    assessmentLessonIds: ["random-permutations"]
  },
  { area: "Negative-binomial waiting times", id: "negative-binomial-waiting-times", blitzsteinHwang: "Repeated successes and waiting-time distributions", ross: "Geometric and negative-binomial models", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "State support convention, derive PMF, moments and waiting-time decomposition." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 4","Ross (10e), ch. 4"],
    lessonIds: ["negative-binomial"],
    prerequisiteLessonIds: ["random-variables","discrete-distributions"],
    assessmentLessonIds: ["negative-binomial"]
  },
  { area: "Normal, gamma, exponential and beta distributions", id: "normal-gamma-exponential-and-beta-distributions", blitzsteinHwang: "Common continuous distributions and transformations", ross: "Normal, exponential, gamma and beta distributions", pathways: ["Statistics", "Quant Finance", "Stochastic"], status: "expanded", acceptance: "Parameterization, units, moments, survival, standardization and model assumptions." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 5 and 8","Ross (10e), ch. 5"],
    lessonIds: ["normal-distribution","gamma-beta-distributions"],
    prerequisiteLessonIds: ["continuous-rv","expectation-variance"],
    assessmentLessonIds: ["normal-distribution","gamma-beta-distributions"]
  },
  { area: "Sums, convolution and order statistics", id: "sums-convolution-and-order-statistics", blitzsteinHwang: "Sums of random variables and extrema", ross: "Convolutions, sample maxima/minima and order statistics", pathways: ["Statistics", "Quant Finance", "Stochastic", "Computation"], status: "expanded", acceptance: "Support-aware extrema CDFs; k-th order-statistic CDF/density; Beta law and moments for uniform samples; Dirichlet spacings; expected maxima for exponential samples." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 7–8","Ross (10e), ch. 6"],
    lessonIds: ["sums-convolution","order-statistics"],
    prerequisiteLessonIds: ["joint-distributions","continuous-rv"],
    assessmentLessonIds: ["sums-convolution","order-statistics"]
  },
  { area: "Bayesian updating and posterior prediction", id: "bayesian-updating-and-posterior-prediction", blitzsteinHwang: "Bayesian probability and prior/posterior reasoning", ross: "Bayesian methods and conditional probability", pathways: ["Statistics", "Quant Finance", "Computation"], status: "expanded", acceptance: "Derive the Beta–Binomial posterior from prior × likelihood; sequential updating; posterior mean; integrate the multi-trial predictive PMF; derive predictive moments by total variance; explain induced dependence between future indicators." ,
    scope: "core",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 2","Ross (10e), ch. 3"],
    lessonIds: ["bayes","bayesian-inference","simpson-prosecutor"],
    prerequisiteLessonIds: ["conditional","total-probability"],
    assessmentLessonIds: ["bayes","bayesian-inference","simpson-prosecutor"]
  },
  { area: "Joint transformations and Jacobians", id: "joint-transformations-and-jacobians", blitzsteinHwang: "Multivariate transformations", ross: "Joint densities and transformations", pathways: ["Statistics", "Quant Finance", "Stochastic", "Computation"], status: "expanded", acceptance: "Inverse mapping, transformed support, Jacobian magnitude, marginalization and factorization." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 8","Ross (10e), ch. 5–6"],
    lessonIds: ["joint-transformations"],
    prerequisiteLessonIds: ["joint-distributions","continuous-rv"],
    assessmentLessonIds: ["joint-transformations"]
  },
  { area: "Chernoff and Hoeffding inequalities", id: "chernoff-and-hoeffding-inequalities", blitzsteinHwang: "Exponential-moment and concentration bounds", ross: "Tail bounds for sums and sample means", pathways: ["Statistics", "Quant Finance", "Computation"], status: "expanded", acceptance: "Derive Chernoff step, apply bounded-variable Hoeffding, distinguish bound from estimate." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 10","Ross (10e), ch. 8"],
    lessonIds: ["chernoff-hoeffding","concentration-inequalities"],
    prerequisiteLessonIds: ["expectation-variance","generating-functions","limit-theorems"],
    assessmentLessonIds: ["chernoff-hoeffding","concentration-inequalities"]
  },
  { area: "Absorbing random walks and boundary hitting", id: "random-walks-and-gambler-s-ruin", blitzsteinHwang: "Random walks and first-step arguments", ross: "Discrete Markov chains and hitting probabilities", pathways: ["Stochastic", "Quant Finance", "Computation"], status: "expanded", acceptance: "Finite-state hitting probabilities via first-step equations; absorbing boundary conditions; transient-state linear systems; expected absorption times; conditions for almost-sure absorption." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 11","Ross (10e), ch. 9"],
    lessonIds: ["random-walks","gamblers-ruin"],
    prerequisiteLessonIds: ["conditional","markov-chain-analysis"],
    assessmentLessonIds: ["random-walks","gamblers-ruin"]
  },
  { area: "Branching processes, renewal, queueing and reliability", id: "branching-processes-renewal-queueing-and-reliability", blitzsteinHwang: "Branching and stochastic-process applications", ross: "Branching, renewal, queueing and reliability models", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Extinction fixed points, renewal rates, M/M/1 stability, survival/hazard and system reliability." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 4 and 13 (selected foundations)","Ross (10e), ch. 9 (selected foundations); extensions beyond text"],
    lessonIds: ["branching-processes","renewal-queueing","reliability-hazards"],
    prerequisiteLessonIds: ["discrete-distributions","markov-chain-analysis"],
    assessmentLessonIds: ["branching-processes","renewal-queueing","reliability-hazards"]
  },
  { area: "Advanced measure-theoretic probability", id: "advanced-measure-theoretic-probability", blitzsteinHwang: "Measure and rigorous probability foundations where relevant", ross: "Advanced theoretical extensions beyond a first course", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Countable additivity and continuity; measurability and integrability; distinguish convergence modes; state and apply MCT/DCT/Fatou; explain uniform integrability and conditional expectation relative to σ-algebras." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), beyond first-course measure-theory scope","Ross (10e), beyond first-course measure-theory scope"],
    lessonIds: ["measure-theoretic-foundations"],
    prerequisiteLessonIds: ["axioms","borel-cantelli","conditional-expectation"],
    assessmentLessonIds: ["measure-theoretic-foundations"]
  },
  { area: "Multivariate normal and Gaussian vectors", id: "multivariate-normal-and-gaussian-vectors", blitzsteinHwang: "Multivariate normal distribution", ross: "Joint normal variables", pathways: ["Statistics", "Quant Finance", "Stochastic", "Computation"], status: "expanded", acceptance: "Gaussian vector construction, portfolio variance, bivariate conditioning, Cholesky simulation and the chi-square quadratic form." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 7","Ross (10e), ch. 6–7"],
    lessonIds: ["multivariate-normal"],
    prerequisiteLessonIds: ["joint-distributions","normal-distribution"],
    assessmentLessonIds: ["multivariate-normal"]
  },
  { area: "Copulas and dependence beyond correlation", id: "copulas-and-dependence-beyond-correlation", blitzsteinHwang: "Beyond the textbook scope (quant extension)", ross: "Beyond the textbook scope (quant extension)", pathways: ["Statistics", "Quant Finance"], status: "expanded", acceptance: "Sklar decomposition, Fréchet–Hoeffding bounds, Kendall and Spearman correlation and tail dependence." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), extension beyond ch. 7","Ross (10e), extension beyond ch. 6–7"],
    lessonIds: ["copulas-dependence"],
    prerequisiteLessonIds: ["multivariate-normal","joint-distributions"],
    assessmentLessonIds: ["copulas-dependence"]
  },
  { area: "Heavy tails and extreme values", id: "heavy-tails-and-extreme-values", blitzsteinHwang: "Beyond the textbook scope (quant extension)", ross: "Beyond the textbook scope (quant extension)", pathways: ["Statistics", "Quant Finance", "Computation"], status: "expanded", acceptance: "Pareto tails, moment existence, one-big-jump behaviour, growth of maxima and extreme-event probabilities." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), extension beyond first-course scope","Ross (10e), ch. 5 and 8 context; extreme-value extension"],
    lessonIds: ["heavy-tails-extremes"],
    prerequisiteLessonIds: ["continuous-rv","expectation-variance","limit-theorems"],
    assessmentLessonIds: ["heavy-tails-extremes"]
  },
  { area: "Brownian motion and geometric Brownian motion", id: "brownian-motion-and-geometric-brownian-motion", blitzsteinHwang: "Beyond the textbook scope (quant extension)", ross: "Beyond the textbook scope (quant extension)", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Gaussian increments, covariance, reflection principle, quadratic variation and geometric Brownian motion." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), extension beyond ch. 13","Ross (10e), extension beyond ch. 9"],
    lessonIds: ["brownian-motion"],
    prerequisiteLessonIds: ["normal-distribution","limit-theorems"],
    assessmentLessonIds: ["brownian-motion"]
  },
  { area: "Change of measure and importance sampling", id: "change-of-measure-and-importance-sampling", blitzsteinHwang: "Beyond the textbook scope (quant extension)", ross: "Beyond the textbook scope (quant extension)", pathways: ["Stochastic", "Quant Finance", "Computation"], status: "expanded", acceptance: "Likelihood ratios, importance sampling, one-period risk-neutral pricing and the Girsanov drift change." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), computational extension beyond ch. 12–13","Ross (10e), ch. 10 simulation context; measure-change extension"],
    lessonIds: ["change-of-measure"],
    prerequisiteLessonIds: ["conditional","expectation-variance","monte-carlo"],
    assessmentLessonIds: ["change-of-measure"]
  },
  { area: "Bayesian computation and posterior diagnostics", id: "bayesian-computation-and-posterior-diagnostics", blitzsteinHwang: "Computational Bayesian methods and posterior approximation", ross: "Simulation-based methods for Bayesian models", pathways: ["Statistics", "Computation", "Quant Finance"], status: "expanded", acceptance: "Posterior expectation simulation, IID Monte Carlo error, MCMC autocorrelation and effective sample size, trace plots, multi-chain R-hat limitations, warm-up/thinning, posterior predictive checks and calibration." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 12 and computational appendix","Ross (10e), ch. 10"],
    lessonIds: ["bayesian-computation"],
    prerequisiteLessonIds: ["bayesian-inference","monte-carlo"],
    assessmentLessonIds: ["bayesian-computation"]
  },
  { area: "Likelihood and statistical estimation", id: "likelihood-and-statistical-estimation", blitzsteinHwang: "Estimators, likelihood and sampling distributions", ross: "Estimation and statistical inference", pathways: ["Statistics", "Quant Finance"], status: "expanded", acceptance: "Likelihood construction, MLE derivations, bias, variance, MSE, consistency and parameter interpretation." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), selected inference extensions beyond core chapters","Ross (10e), ch. 4 and 8 probability foundations; inference extension"],
    lessonIds: ["likelihood-estimation"],
    prerequisiteLessonIds: ["random-variables","distributions","expectation-variance"],
    assessmentLessonIds: ["likelihood-estimation"]
  },
  { area: "Confidence intervals and hypothesis testing", id: "confidence-intervals-and-hypothesis-testing", blitzsteinHwang: "Statistical inference and sampling distributions", ross: "Confidence intervals and hypothesis tests", pathways: ["Statistics", "Quant Finance"], status: "expanded", acceptance: "Frequentist coverage, z/t intervals, p-values, Type I/II errors, power and interpretation limits." ,
    scope: "elective",
    referenceSections: ["Blitzstein & Hwang (2e), ch. 10 probability foundations; inference extension","Ross (10e), ch. 8 probability foundations; inference extension"],
    lessonIds: ["confidence-hypothesis-tests"],
    prerequisiteLessonIds: ["likelihood-estimation","limit-theorems"],
    assessmentLessonIds: ["confidence-hypothesis-tests"]
  },
  { area: "Characteristic functions and the proof of the CLT", id: "characteristic-functions-and-the-proof-of-the-clt", blitzsteinHwang: "Beyond the textbook scope (advanced extension)", ross: "Beyond the textbook scope (advanced extension)", pathways: ["Statistics", "Stochastic"], status: "expanded", acceptance: "Lévy continuity theorem and characteristic-function derivation of the IID finite-variance CLT, including the small-argument expansion and the limiting Gaussian law." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), beyond stated scope (advanced extension)","Ross (10e), beyond stated scope (advanced extension)"],
    lessonIds: ["limit-theorems-deep"],
    prerequisiteLessonIds: ["generating-functions","limit-theorems"],
    assessmentLessonIds: ["limit-theorems-deep"]
  },
  { area: "Gaussian processes and mean-reverting models", id: "gaussian-processes-and-mean-reverting-models", blitzsteinHwang: "Beyond the textbook scope (quant extension)", ross: "Beyond the textbook scope (quant extension)", pathways: ["Stochastic", "Quant Finance"], status: "expanded", acceptance: "Gaussian-process definition and covariance kernels; Brownian covariance; OU SDE solution, conditional Gaussian transitions, stationary law/covariance and mean-reversion half-life." ,
    scope: "enrichment",
    referenceSections: ["Blitzstein & Hwang (2e), beyond stated scope (advanced extension)","Ross (10e), beyond stated scope (advanced extension)"],
    lessonIds: ["brownian-motion"],
    prerequisiteLessonIds: ["multivariate-normal"],
    assessmentLessonIds: ["brownian-motion"]
  },
  { area: "Stochastic calculus and continuous-time pricing", id: "stochastic-calculus-and-continuous-time-pricing", blitzsteinHwang: "Beyond the textbook scope (future extension)", ross: "Beyond the textbook scope (future extension)", pathways: ["Stochastic", "Quant Finance"], status: "planned", acceptance: "Future extension: construct the Itô integral, establish quadratic variation and Itô's lemma, solve and interpret SDEs, and connect Girsanov changes of measure to risk-neutral pricing. These topics are not claimed as taught by the current Probability lessons.",
    scope: "planned",
    referenceSections: ["Blitzstein & Hwang (2e), beyond stated scope (future extension)","Ross (10e), beyond stated scope (future extension)"],
    lessonIds: [],
    prerequisiteLessonIds: ["brownian-motion","change-of-measure"],
    assessmentLessonIds: []
  },
];