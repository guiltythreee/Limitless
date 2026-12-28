# Probability guided proof-practice audit

**Status:** internal mathematical verification of the 21 new open-response practice items in probability-source/app/content/probability-practice-additions.ts. These are learner-facing practice examples once assembled by the Probability lesson registry; this audit is not learner-facing content.

## Audit result

All 21 problems and worked solutions were independently checked against their stated assumptions. No answer-key or derivation error was found in this set.

| Lesson | Exercise | Independent verification |
|---|---|---|
| Conditional independence | Pairwise versus mutual independence | The four XOR triples are equiprobable; every two-coordinate projection is uniform on four pairs, but the all-zero triple has probability 1/4, not 1/8. |
| Continuous random variables | Memorylessness characterises the exponential law | g = −log S is continuous additive and nondecreasing, hence g(t) = λt; properness and positivity of S(t) force λ > 0. |
| Conditional expectation | L² projection | The defining identity gives orthogonality for indicators, then simple functions and L² limits; Pythagoras gives the unique mean-square minimiser. |
| Joint distributions | Convolution formula | The map (x,y) to (x,s=x+y) has absolute Jacobian one; independence supplies the product density f(x)g(s−x). |
| Multivariate normal | Zero covariance and independence | The bivariate Gaussian characteristic function factorises when covariance is zero; Y = εX gives standard-normal marginals, zero covariance and dependence. |
| Markov chains | Detailed balance implies stationarity | (πP)ⱼ = ΣᵢπᵢPᵢⱼ = πⱼΣᵢPⱼᵢ = πⱼ. |
| Martingales | Nonnegative local martingale is a supermartingale | Conditional Fatou applied to stopped martingales yields E[Mₜ given Fₛ] ≤ Mₛ; the conclusion is not equality in general. |
| Brownian motion | Wₜ²−t is a martingale | Independent increments give E[Wₜ² given Fₛ] = Wₛ²+t−s; integrability follows from E[Wₜ²]=t. |
| MCMC | Metropolis–Hastings detailed balance | For i≠j, πᵢq(i,j)α(i,j) = min{πᵢq(i,j),πⱼq(j,i)}, symmetric in i,j; diagonal balance is automatic. |
| Copulas/dependence | Same marginals, different dependence | The three joint event probabilities are 1/2, 0 and 1/4, respectively, while both marginals remain Uniform(0,1). |
| Heavy tails | Pareto moments | Tail integration gives 1+k∫₁∞t^(k−1−α)dt = α/(α−k) for 0<k<α, with logarithmic divergence at k=α. |
| Change of measure | Conditional Bayes formula | For Z=Eₚ[L given G], N=Eₚ[LX given G], the ratio N/Z satisfies the defining Q-conditional expectation identity on {Z>0}. |
| Poisson processes | Independent thinning | The joint PGF factorises into exp(λtp(s−1)) exp(λt(1−p)(u−1)), proving independent Poisson counts with rates λp and λ(1−p). |

## Chapter 2 additions independently checked

The eight new open-response problems in the Chapter 2 batch were independently re-derived:

| Lesson | Exercise | Independent verification |
|---|---|---|
| Conditional probability | Chain rule and conditional mixture | The chain rule gives 0.6·0.5·0.2=0.06. Inside A, B and Bᶜ form a partition, so P(C|A)=0.5·0.2+0.5·0.4=0.30; no independence is assumed. |
| Conditional probability | Conditioning defines a probability measure | For disjoint Aᵢ, the sets Aᵢ∩B remain disjoint and union to B∩(⋃Aᵢ); countable additivity of P divided by P(B) proves countable additivity of Q. |
| Conditional independence | Common-cause mixture | Marginals are 0.5; the joint success probability is 0.5(0.9²)+0.5(0.1²)=0.41, hence covariance 0.16. |
| Conditional independence | Conditioning can destroy independence | Given X≠Y, the only outcomes are (0,1),(1,0); both conditional marginals are 0.5 but the joint success probability is 0, not 0.25. |
| Total probability | Three-source mixture | P(D)=0.5(0.1)+0.3(0.4)+0.2(0.8)=0.33; P(B₃|D)=0.16/0.33=16/33. |
| Total probability | Posterior normalisation | The partition makes E∩Bᵢ a disjoint decomposition of E, so ΣP(E|Bᵢ)P(Bᵢ)=P(E), and the posterior sum is one. |
| Bayes | Sequential evidence | Prior odds 1:49 multiplied by joint likelihood ratio 4²=16 gives posterior odds 16:49 and probability 16/65. |
| Bayes | Independence under only one hypothesis | The joint likelihoods are 0.25 under H and 0.4 under Hᶜ; equal priors give posterior 0.25/(0.25+0.4)=5/13. |

## Cognitive-demand classification of the Chapter 2 batch

The eight new guided problems were classified by the reasoning they require (not by their difficulty label):

| Demand | Count | Problems |
|---|---:|---|
| Multi-step reasoning | 3 | Chain rule with conditional mixture; weighted-source posterior; sequential likelihood-ratio update |
| Unfamiliar application | 1 | Common-cause latent-state model and marginal covariance |
| Proofs | 2 | Conditional probability as a probability measure; posterior normalisation from a partition |
| Counterexamples | 2 | Conditioning destroys independence; independence under only one hypothesis does not justify multiplying likelihood ratios |

This is a classification of the eight-problem addition only. It is not a claim that the complete Probability bank meets the six-category target distribution; the full-bank cognitive-demand audit remains open.

## Edge-case checks

1. **Memorylessness:** S(t)>0 at every finite time and properness are needed. They rule out undefined logarithms and the degenerate λ=0 case.
2. **Conditional expectation:** X,U in L² is used for the projection/orthogonality statement and the Cauchy–Schwarz extension from simple functions.
3. **Convolution:** independence is used only to factor the joint density; without independence, the transformed joint density must be integrated instead.
4. **Gaussian independence:** the theorem requires joint Gaussianity, not merely Gaussian marginals.
5. **Metropolis–Hastings:** if a proposal probability is zero in one direction, the reverse acceptance probability is zero; detailed balance still holds. The ratio is evaluated only when its denominator is positive.
6. **Pareto moments:** equality k=α diverges logarithmically, so the finite-moment condition is strict.
7. **Conditional Bayes:** {Z=0} has Q-probability zero; the ratio is asserted only where Z>0.
8. **Poisson thinning:** process-level independent increments follow by applying the same marking/PGF argument on disjoint intervals and using independent increments of the original process.

## Scope limitation

This audit verifies the 21 new guided proof exercises only. It does not certify the full 639-question Probability bank or replace the outstanding full-bank cold-solve and problem-type distribution review. Difficulty labels (easy/medium/hard) are not a substitute for classifying problem types such as routine foundations, multi-step reasoning, unfamiliar applications, proofs/counterexamples and mixed advanced problems.
