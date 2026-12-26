import type { Example } from "./types";

const practice = (
  title: string,
  level: NonNullable<Example["level"]>,
  problem: string,
  hints: string[],
  answer: string,
  steps: string[],
  mistake: string,
): Example => ({ title, level, problem, hints, answer, steps, mistake });

/**
 * Proof and counterexample practice for advanced Probability lessons.
 * These are deliberately open-response exercises rather than more MCQs.
 */
export const probabilityPracticeAdditions: Record<string, Example[]> = {
  "conditional": [
    practice(
      "Derivation · The chain rule without independence",
      "interview",
      "Let A, B and C be events with P(A)=0.6, P(B|A)=0.5 and P(C|A∩B)=0.2. (i) Find P(A∩B∩C). (ii) If P(C|A∩Bᶜ)=0.4, find P(C|A). Explain why neither calculation requires independence.",
      [
        "Apply the chain rule to the three-way intersection.",
        "For P(C|A), partition A into A∩B and A∩Bᶜ.",
        "Use P(B|A) and its complement as the conditional mixture weights.",
      ],
      "P(A∩B∩C)=0.6·0.5·0.2=0.06, and P(C|A)=0.5·0.2+0.5·0.4=0.3.",
      [
        "The chain rule gives P(A∩B∩C)=P(A)P(B|A)P(C|A∩B)=0.6·0.5·0.2=0.06.",
        "Within the conditional model given A, the events B and Bᶜ form a partition. Therefore P(C|A)=P(C|A∩B)P(B|A)+P(C|A∩Bᶜ)P(Bᶜ|A).",
        "Substitute the values: 0.2(0.5)+0.4(1−0.5)=0.1+0.2=0.3.",
        "The chain rule is an identity from repeated conditioning. The second calculation is total probability inside A. Independence is not assumed in either step.",
      ],
      "Multiplying P(A)P(B)P(C) would silently assume mutual independence. The correct factors are the conditional probabilities along the event history.",
    ),
    practice(
      "Proof · Conditional probability is a probability measure",
      "hard",
      "Fix an event B with P(B)>0 and define Q(A)=P(A∩B)/P(B). Prove that Q is a probability measure on the original event σ-algebra. Identify where countable additivity of P is used.",
      [
        "Check non-negativity and Q(Ω)=1.",
        "For pairwise disjoint A₁,A₂,…, intersect each set with B.",
        "Show that the intersections remain disjoint and their union is B∩(⋃Aᵢ).",
      ],
      "Q is a probability measure: Q(Ω)=1, Q(A)≥0, and Q(⋃Aᵢ)=ΣQ(Aᵢ) for pairwise disjoint events. Countable additivity follows from that of P applied to Aᵢ∩B.",
      [
        "Since P(A∩B)≥0 and P(B)>0, Q(A)≥0. Also Q(Ω)=P(B)/P(B)=1.",
        "If the Aᵢ are pairwise disjoint, then Aᵢ∩B are pairwise disjoint as well.",
        "Their union is ⋃ᵢ(Aᵢ∩B)=B∩(⋃ᵢAᵢ). Countable additivity of P gives P(B∩(⋃ᵢAᵢ))=ΣᵢP(Aᵢ∩B).",
        "Divide by P(B) to obtain Q(⋃ᵢAᵢ)=ΣᵢQ(Aᵢ). Thus Q satisfies all probability axioms.",
      ],
      "Checking only finite additivity is insufficient. A probability measure requires countable additivity, inherited here from P.",
    ),
  ],
  "conditional-independence": [
    practice(
      "Proof · Pairwise does not mean mutually independent",
      "hard",
      "Let X and Y be independent Bernoulli(1/2) variables and set Z = X ⊕ Y (addition modulo 2). Prove that X, Y and Z are pairwise independent, but not mutually independent.",
      [
        "List the four equally likely values of (X,Y), then calculate Z.",
        "For each pair, check whether all four binary pairs occur with probability 1/4.",
        "Compare P(X=0,Y=0,Z=0) with P(X=0)P(Y=0)P(Z=0).",
        practice(
      "Derivation · A common cause creates marginal dependence",
      "interview",
      "Let S be Bernoulli(1/2). Conditional on S, let X and Y be independent Bernoulli variables with success probability 0.9 when S=1 and 0.1 when S=0. Compute P(X=1), P(Y=1), P(X=1,Y=1), and Cov(X,Y). Explain why conditional independence does not imply independence.",
      [
        "Condition on the two values of S and use the stated conditional independence.",
        "Average each conditional success probability over S to obtain the marginal.",
        "For the joint success probability, average the two conditional products; then subtract E[X]E[Y].",
      ],
      "P(X=1)=P(Y=1)=1/2, P(X=1,Y=1)=0.41, and Cov(X,Y)=0.41−0.25=0.16. Thus X and Y are conditionally independent given S but dependent marginally.",
      [
        "By total probability, P(X=1)=0.5(0.9)+0.5(0.1)=0.5; the same holds for Y.",
        "Conditional independence gives P(X=1,Y=1|S=1)=0.9² and P(X=1,Y=1|S=0)=0.1².",
        "Therefore P(X=1,Y=1)=0.5(0.81)+0.5(0.01)=0.41.",
        "For Bernoulli variables, Cov(X,Y)=E[XY]−E[X]E[Y]=0.41−0.25=0.16>0. The shared latent state induces positive marginal dependence.",
      ],
      "Multiplying the marginal success probabilities assumes marginal independence. The factorisation is valid inside each S-case, not after mixing unless an additional equality happens to hold.",
    ),
    practice(
      "Counterexample · Conditioning can destroy independence",
      "hard",
      "Let X and Y be independent Bernoulli(1/2) variables and condition on C={X≠Y}. Calculate P(X=1|C), P(Y=1|C), and P(X=1,Y=1|C). Use these values to decide whether X and Y remain independent given C.",
      [
        "List the outcomes in C and note that they are equally likely before conditioning.",
        "Count the outcomes in C with X=1 and with Y=1.",
        "Compare the conditional joint probability with the product of the conditional marginals.",
      ],
      "Both conditional marginals equal 1/2, but the conditional joint probability is 0 rather than 1/4. The variables are dependent given C.",
      [
        "The event C consists of exactly (0,1) and (1,0), each with conditional probability 1/2.",
        "Exactly one of these outcomes has X=1, and exactly one has Y=1. Hence P(X=1|C)=P(Y=1|C)=1/2.",
        "The outcome (1,1) is excluded by C, so P(X=1,Y=1|C)=0.",
        "Conditional independence would require this joint probability to equal (1/2)(1/2)=1/4. It does not.",
      ],
      "Independence is not generally preserved under conditioning. Always test the factorisation in the conditional probability model rather than carrying over an unconditional conclusion.",
    ),

  ],
      "Every pair is independent, but the triple is not: P(X=Y=Z=0)=1/4, whereas the product of the three marginal probabilities is 1/8.",
      [
        "The four equally likely triples are (0,0,0), (0,1,1), (1,0,1) and (1,1,0).",
        "Projecting onto any two coordinates gives each of (0,0), (0,1), (1,0), (1,1) exactly once. Each pair therefore has the product Bernoulli(1/2) law.",
        "The event {X=0,Y=0,Z=0} is the single outcome (0,0,0), so its probability is 1/4. Mutual independence would make it 1/8. Contradiction.",
      ],
      "Assuming pairwise independence lets probabilities factor for every intersection. It only guarantees factorisation for intersections involving at most two variables.",
    ),
  ],
  "total-probability": [
    practice(
      "Multi-stage reasoning · Recover a mixture and its posterior",
      "interview",
      "A randomly selected item comes from sources B₁, B₂, B₃ with probabilities 0.5, 0.3, 0.2. The probabilities of a defect conditional on the source are 0.1, 0.4, 0.8. Find (i) the overall defect probability and (ii) the probability that a defective item came from B₃. Verify that the posterior is consistent with the joint probability.",
      [
        "Use the source identity as a partition and weight each conditional defect rate by its source probability.",
        "Compute the joint probability of source B₃ and a defect.",
        "Divide the joint probability by the overall defect probability.",
      ],
      "P(D)=0.33 and P(B₃|D)=0.16/0.33=16/33. The joint probability P(B₃∩D)=0.16 is recovered by multiplying the posterior by P(D).",
      [
        "The source events form a partition, so P(D)=0.5(0.1)+0.3(0.4)+0.2(0.8)=0.05+0.12+0.16=0.33.",
        "The joint probability of B₃ and D is P(B₃∩D)=P(D|B₃)P(B₃)=0.8(0.2)=0.16.",
        "Bayes' theorem gives P(B₃|D)=0.16/0.33=16/33.",
        "Check: P(B₃|D)P(D)=(16/33)(0.33)=0.16, the original joint probability.",
      ],
      "An unweighted average of 0.1, 0.4 and 0.8 ignores the source proportions. Bayes' denominator is the total probability across every partition cell.",
    ),
    practice(
      "Proof · Posterior probabilities sum to one",
      "hard",
      "Let B₁,…,Bₙ be a finite partition with P(Bᵢ)>0, and let E have P(E)>0. Starting from Bayes' formula, prove that ΣᵢP(Bᵢ|E)=1. State precisely where the partition assumption is used.",
      [
        "Write each posterior as P(E|Bᵢ)P(Bᵢ)/P(E).",
        "Sum the numerators and identify the law of total probability.",
        "Explain why disjointness and exhaustiveness are both needed.",
      ],
      "The sum equals [ΣᵢP(E|Bᵢ)P(Bᵢ)]/P(E)=P(E)/P(E)=1. The partition property makes the events E∩Bᵢ a disjoint decomposition of E.",
      [
        "Bayes' formula gives ΣᵢP(Bᵢ|E)=Σᵢ[P(E|Bᵢ)P(Bᵢ)]/P(E).",
        "Because the Bᵢ are disjoint and their union is Ω, the events E∩Bᵢ are disjoint and their union is E.",
        "Finite additivity and conditional probability therefore give ΣᵢP(E|Bᵢ)P(Bᵢ)=ΣᵢP(E∩Bᵢ)=P(E).",
        "Since P(E)>0, division yields a sum of one. Without exhaustiveness, the numerator omits possible ways E can occur; without disjointness, it can double-count.",
      ],
      "Bayes' numerators are not automatically a probability distribution. Their normalisation follows from the complete, non-overlapping partition and the total-probability denominator.",
    ),
  ],
  "bayes": [
    practice(
      "Sequential evidence · When likelihood ratios may be multiplied",
      "hard",
      "A hypothesis H has prior probability 0.02. Two signals E₁ and E₂ each have likelihood ratio 4 in favour of H. Assume E₁ and E₂ are conditionally independent both given H and given Hᶜ. Find the posterior probability P(H|E₁∩E₂) using odds, and state why both conditional-independence assumptions matter.",
      [
        "Convert the prior probability into prior odds.",
        "Use conditional independence under H and Hᶜ to obtain the joint likelihood ratio.",
        "Multiply prior odds by the joint likelihood ratio, then convert back to probability.",
      ],
      "Prior odds are 1:49; the joint likelihood ratio is 16; posterior odds are 16:49, so P(H|E₁∩E₂)=16/65.",
      [
        "The prior odds are 0.02/0.98=1/49.",
        "Under H, conditional independence gives P(E₁∩E₂|H)=P(E₁|H)P(E₂|H); the same factorisation under Hᶜ gives a joint likelihood ratio 4·4=16.",
        "Posterior odds are (1/49)·16=16/49.",
        "Odds a:b correspond to probability a/(a+b), so the posterior is 16/(16+49)=16/65.",
        "If conditional independence fails under either H or Hᶜ, the joint likelihood ratio need not equal the product of the marginal likelihood ratios.",
      ],
      "Multiplying marginal likelihood ratios after checking independence under H alone is insufficient. The denominator likelihood under Hᶜ must factorise too.",
    ),
    practice(
      "Counterexample · Independence under one hypothesis is not enough",
      "hard",
      "Let P(H)=1/2. Under H, E₁ and E₂ are independent with P(Eᵢ|H)=1/2. Under Hᶜ, let P(E₁=1,E₂=1|Hᶜ)=0.4, P(1,0|Hᶜ)=0.1, P(0,1|Hᶜ)=0.1, and P(0,0|Hᶜ)=0.4. After observing E₁=E₂=1, calculate P(H|E₁=1,E₂=1). Explain the error in multiplying the two marginal likelihood ratios.",
      [
        "Find the joint likelihood of the observation under H and under Hᶜ.",
        "Apply Bayes' theorem with equal prior probabilities.",
        "Compare the joint likelihood under Hᶜ with the product of its marginal likelihoods.",
      ],
      "The posterior is 0.25/(0.25+0.4)=5/13. Under Hᶜ each signal has marginal probability 1/2, but their joint probability is 0.4, not 1/4; they are dependent under Hᶜ.",
      [
        "Under H, independence gives P(E₁=1,E₂=1|H)=0.5·0.5=0.25.",
        "Under Hᶜ, the specified joint probability is 0.4. The two marginal probabilities are each 0.4+0.1=0.5, so their product would incorrectly be 0.25.",
        "With equal priors, Bayes' theorem gives P(H|E₁=E₂=1)=0.25(0.5)/[0.25(0.5)+0.4(0.5)]=0.25/0.65=5/13.",
        "The signals are independent under H but not under Hᶜ. Their individual likelihood ratios therefore cannot be multiplied to obtain the joint likelihood ratio.",
      ],
      "Checking only one hypothesis' conditional law does not justify multiplying likelihood ratios. The joint likelihood under both H and its complement is required.",
    ),
  ],
  "continuous-rv": [
    practice(
      "Proof · Memorylessness characterises the exponential law",
      "hard",
      "Let T be a proper, nonnegative lifetime with continuous survival function S(t)=P(T>t)>0 for every finite t. Suppose T is memoryless: S(s+t)=S(s)S(t) for all s,t≥0. Prove that S(t)=e^(−λt) for some λ>0.",
      [
        "Take negative logarithms and define g(t)=−log S(t).",
        "Show g(s+t)=g(s)+g(t), and use continuity to solve this additive equation.",
        "Use that S is non-increasing and T is proper to determine the sign of the constant.",
      ],
      "S(t)=e^(−λt), where λ>0; hence T has an exponential distribution.",
      [
        "Since S(t)>0, g(t)=−log S(t) is well-defined and continuous. The memoryless identity gives g(s+t)=g(s)+g(t).",
        "A continuous additive function on the nonnegative reals is linear: g(t)=λt. This follows first for nonnegative rationals and then for all real t by continuity.",
        "Because S is non-increasing, g is non-decreasing, so λ≥0. Properness gives S(t)→0 as t→∞, ruling out λ=0. Therefore λ>0 and S(t)=e^(−λt).",
      ],
      "Checking only that the exponential distribution is memoryless proves one direction. The logarithm and additive-function argument is needed for the converse.",
    ),
  ],
  "conditional-expectation": [
    practice(
      "Proof · Conditional expectation is an L² projection",
      "hard",
      "Let X∈L² and let G be a sub-σ-algebra. Put Z=E[X|G]. Prove that E[(X−Z)U]=0 for every G-measurable U∈L², then deduce that Z is the unique best mean-square G-measurable predictor of X.",
      [
        "Start with U=1_A for A∈G and use the defining property of conditional expectation.",
        "Extend from indicators to simple functions, then to L² limits using Cauchy–Schwarz.",
        "Write X−U=(X−Z)+(Z−U) and expand the square.",
      ],
      "The residual X−Z is orthogonal in L² to every G-measurable square-integrable variable, and E[(X−U)²]=E[(X−Z)²]+E[(Z−U)²].",
      [
        "For U=1_A, E[(X−Z)1_A]=E[X1_A]−E[Z1_A]=0 by the defining identity. Linearity gives the result for simple G-measurable U.",
        "Simple G-measurable functions are dense in L²(G). If U_n→U in L², then |E[(X−Z)(U_n−U)]|≤||X−Z||₂||U_n−U||₂→0, so orthogonality extends to U.",
        "Expand the square. The cross term is 2E[(X−Z)(Z−U)]=0 because Z−U is G-measurable and in L². The displayed Pythagorean identity follows.",
        "The second term is nonnegative and vanishes only when U=Z almost surely, proving optimality and uniqueness up to almost-sure equality.",
      ],
      "Minimising pointwise or choosing the most likely value is not the same as minimising mean-square error. The relevant geometry is orthogonal projection in L².",
    ),
  ],
  "joint-distributions": [
    practice(
      "Proof · Derive the convolution formula",
      "hard",
      "Let X and Y be independent real-valued random variables with densities f and g. Derive the density of S=X+Y, stating where independence is used.",
      [
        "Write the joint density of (X,Y).",
        "Use the transformation (x,y)↦(x,s=x+y), whose inverse is (x,s)↦(x,s−x).",
        "Compute the Jacobian and integrate out x.",
      ],
      "f_S(s)=∫_{−∞}^{∞} f(x)g(s−x) dx.",
      [
        "Independence gives the joint density f_{X,Y}(x,y)=f(x)g(y).",
        "Set s=x+y and retain x as the second coordinate. The inverse map is (x,s)↦(x,s−x), with absolute Jacobian determinant 1.",
        "Thus f_{X,S}(x,s)=f(x)g(s−x). Integrating over x gives f_S(s)=∫f(x)g(s−x)dx.",
        "Without independence the same change of variables works, but the integrand is the joint density f_{X,Y}(x,s−x), not a product of marginal densities.",
      ],
      "Writing f_X(s)f_Y(s) or multiplying marginal CDFs silently assumes the wrong transformation and loses the dependence structure.",
    ),
  ],
  "multivariate-normal": [
    practice(
      "Proof and counterexample · When does zero covariance imply independence?",
      "hard",
      "First prove that two jointly Gaussian variables with zero covariance are independent. Then construct two standard normal variables that have zero covariance but are dependent, showing why joint Gaussianity matters.",
      [
        "Write the joint characteristic function of a bivariate Gaussian.",
        "Set the covariance term to zero and factor the characteristic function.",
        "For the counterexample, multiply a standard normal variable by an independent random sign.",
      ],
      "For a jointly Gaussian pair, zero covariance makes the joint characteristic function factor into the two marginals. Outside the jointly Gaussian class, X∼N(0,1) and Y=εX with an independent fair sign ε are uncorrelated but dependent.",
      [
        "For means μ_X,μ_Y, variances σ_X²,σ_Y² and covariance c, the joint characteristic function is exp(iuμ_X+ivμ_Y−½(u²σ_X²+v²σ_Y²+2uvc)).",
        "If c=0, this expression is the product of the marginal characteristic functions. Uniqueness of characteristic functions gives independence.",
        "Now let X∼N(0,1), let ε independently equal ±1 with probability 1/2, and put Y=εX. Symmetry gives Y∼N(0,1), while Cov(X,Y)=E[εX²]=E[ε]E[X²]=0.",
        "But |Y|=|X| almost surely, so X and Y are dependent. Their joint law is not bivariate Gaussian.",
      ],
      "Using only the two marginal normal distributions is insufficient. The theorem requires the pair to be jointly Gaussian, not merely that each coordinate is normal.",
    ),
  ],
  "markov-chain-analysis": [
    practice(
      "Proof · Detailed balance implies stationarity",
      "interview",
      "Let P be the transition matrix of a finite Markov chain and let π be a probability vector satisfying π_i P_{ij}=π_j P_{ji} for every i,j. Prove that π is stationary.",
      [
        "Fix a destination state j and write the jth coordinate of πP.",
        "Use detailed balance to swap the indices in each summand.",
        "Recognise a row sum of P.",
      ],
      "For every j, (πP)_j=π_j, so πP=π.",
      [
        "(πP)_j=Σ_i π_iP_{ij}.",
        "Detailed balance turns each summand into π_jP_{ji}, giving (πP)_j=π_jΣ_iP_{ji}.",
        "The final sum is row j of P and equals 1. Hence (πP)_j=π_j for every j.",
      ],
      "Detailed balance is sufficient but not necessary for stationarity. Do not claim every stationary chain must be reversible.",
    ),
  ],
  "martingales": [
    practice(
      "Proof · A nonnegative local martingale is a supermartingale",
      "hard",
      "Let M be a nonnegative local martingale with a localising sequence (τ_n) increasing to infinity almost surely. Prove that for s≤t, E[M_t|F_s]≤M_s.",
      [
        "For each n, the stopped process M^{τ_n} is a martingale.",
        "Apply conditional Fatou to the nonnegative variables M_{t∧τ_n}.",
        "Let n tend to infinity on both sides.",
      ],
      "E[M_t|F_s]≤M_s almost surely; nonnegative local martingales need not be true martingales.",
      [
        "For every n, E[M_{t∧τ_n}|F_s]=M_{s∧τ_n} because the stopped process is a martingale.",
        "Since M is nonnegative, conditional Fatou gives E[M_t|F_s]≤liminf_n E[M_{t∧τ_n}|F_s].",
        "The right side is liminf_n M_{s∧τ_n}=M_s almost surely. This proves the supermartingale inequality.",
      ],
      "A local martingale is not automatically a true martingale. Localisation plus nonnegativity gives only the supermartingale inequality unless additional integrability or uniform-integrability conditions are proved.",
    ),
  ],
  "brownian-motion": [
    practice(
      "Proof · The process W_t²−t is a martingale",
      "interview",
      "Let W be standard Brownian motion with its natural filtration. Prove directly from independent increments that M_t=W_t²−t is a martingale.",
      [
        "Write W_t=W_s+(W_t−W_s) for s<t.",
        "Condition on F_s and use the mean and variance of the independent increment.",
        "Check integrability of M_t.",
      ],
      "E[W_t²−t|F_s]=W_s²−s, so (W_t²−t) is a martingale.",
      [
        "Let Δ=W_t−W_s. Brownian independent increments give Δ independent of F_s, E[Δ]=0 and E[Δ²]=t−s.",
        "Expand W_t²=(W_s+Δ)². Conditional expectation gives E[W_t²|F_s]=W_s²+2W_sE[Δ]+E[Δ²]=W_s²+(t−s).",
        "Subtract t to obtain E[M_t|F_s]=W_s²−s=M_s. Also E[W_t²]<∞, so M_t is integrable.",
      ],
      "Using E[W_t²]=t alone proves only that E[M_t]=0. The martingale property requires the conditional identity for every s<t.",
    ),
  ],
  "mcmc": [
    practice(
      "Proof · Metropolis–Hastings preserves its target",
      "hard",
      "On a finite state space, let π_i>0 be a target probability and q(i,j) a proposal kernel. Use α(i,j)=min(1,π_jq(j,i)/(π_iq(i,j))) for proposed moves with positive denominator, with rejected proposals retained at i. Prove detailed balance for the resulting Metropolis–Hastings transition matrix.",
      [
        "Write the off-diagonal transition probability as q(i,j)α(i,j).",
        "Multiply by π_i and simplify the minimum.",
        "Handle the diagonal entries using row sums.",
      ],
      "For i≠j, π_iP(i,j)=min{π_iq(i,j),π_jq(j,i)}=π_jP(j,i). The diagonal identity is automatic, so detailed balance holds and π is stationary.",
      [
        "For i≠j, π_iP(i,j)=π_iq(i,j)min(1,π_jq(j,i)/(π_iq(i,j))).",
        "This equals min{π_iq(i,j),π_jq(j,i)}, which is symmetric in i and j.",
        "Therefore π_iP(i,j)=π_jP(j,i). Summing over i and using that each row of P sums to one gives (πP)_j=π_j.",
      ],
      "The proposal kernel q need not itself be reversible with respect to π. The acceptance ratio corrects the proposal asymmetry; omitting q(j,i)/q(i,j) is generally wrong.",
    ),
  ],
  "copulas-dependence": [
    practice(
      "Counterexample · Same marginals, three different dependence structures",
      "interview",
      "Let U be Uniform(0,1). Compare three pairs: (U,U), (U,1−U), and (U,V) where V is an independent Uniform(0,1). Show that all three pairs have uniform marginals but compute P(U≤1/2,V≤1/2) in each case.",
      [
        "Check the marginal law of the second coordinate in each construction.",
        "Translate the joint event into an interval condition on U.",
        "For the independent pair, multiply the marginal probabilities.",
      ],
      "The three probabilities are 1/2, 0 and 1/4, respectively, despite identical Uniform(0,1) marginals.",
      [
        "In (U,U), both inequalities reduce to U≤1/2, which has probability 1/2.",
        "In (U,1−U), the inequalities require U≤1/2 and U≥1/2 simultaneously. This occurs only at U=1/2, a null event, so the probability is 0.",
        "For independent U and V, the probability is (1/2)(1/2)=1/4.",
        "Thus marginals alone do not determine the joint law or its tail dependence.",
      ],
      "Assuming that identical marginals imply identical joint behaviour. Dependence is extra information, represented by the copula.",
    ),
  ],
  "heavy-tails-extremes": [
    practice(
      "Proof · Moments of a Pareto tail",
      "hard",
      "Suppose X≥1 has Pareto tail P(X>x)=x^(−α) for x≥1, with α>0. Using the tail-integral identity, prove that E[X^k] is finite exactly when 0<k<α.",
      [
        "For k>0, use E[X^k]=∫₀∞ k t^(k−1)P(X>t)dt.",
        "Split the integral at t=1.",
        "Determine when the power integral over [1,∞) converges, and treat equality separately.",
      ],
      "E[X^k]=α/(α−k) for 0<k<α, and it diverges for k≥α.",
      [
        "Since X≥1, the integral over [0,1] contributes 1. The tail contribution is k∫₁∞ t^(k−1−α)dt.",
        "This improper integral converges exactly when k−1−α<−1, i.e. k<α.",
        "For k<α, its value is k/(α−k), so E[X^k]=1+k/(α−k)=α/(α−k).",
        "At k=α the integral is proportional to ∫₁∞dt/t and diverges logarithmically; for k>α it diverges as a positive power.",
      ],
      "Using the density without checking the boundary case k=α can hide the logarithmic divergence. The strict inequality k<α matters.",
    ),
  ],
  "change-of-measure": [
    practice(
      "Proof · Radon–Nikodym weighting and conditional Bayes",
      "hard",
      "Let L≥0 with E_P[L]=1 and define Q(A)=E_P[L·1_A]. Prove E_Q[X]=E_P[LX] for nonnegative X. Then, for a sub-σ-algebra G, derive E_Q[X|G]=E_P[LX|G]/E_P[L|G] on the set where the denominator is positive.",
      [
        "Start with indicator functions, then extend to nonnegative simple functions.",
        "Use monotone convergence for general nonnegative X.",
        "For the conditional formula, verify the defining integral identity on every A∈G.",
      ],
      "The density is dQ/dP=L and E_Q[X]=E_P[LX]. The conditional formula is the ratio of the two P-conditional expectations wherever E_P[L|G]>0.",
      [
        "For X=1_A, E_Q[1_A]=Q(A)=E_P[L1_A]. Linearity gives the identity for nonnegative simple X, and monotone convergence extends it to every nonnegative measurable X.",
        "Put Z=E_P[L|G] and N=E_P[LX|G]. On {Z>0}, define Y=N/Z. For A∈G, E_Q[1_A Y]=E_P[1_A YL]=E_P[1_A YZ]=E_P[1_A N]=E_P[1_A LX]=E_Q[1_A X].",
        "The defining property of conditional expectation therefore gives Y=E_Q[X|G] Q-almost surely. On {Z=0}, the value is irrelevant under Q because that set has Q-probability zero.",
      ],
      "Using E_P[LX|G] alone omits the normalising conditional density E_P[L|G]. The denominator is essential unless it is known to equal one.",
    ),
  ],
  "poisson-processes": [
    practice(
      "Proof · Independent thinning of a Poisson process",
      "hard",
      "Let N_t be a Poisson process of rate λ. Independently mark each arrival red with probability p and blue otherwise. Prove that the red and blue counts by time t are independent Poisson random variables with rates λp and λ(1−p).",
      [
        "Condition on N_t=n: the red count is Binomial(n,p).",
        "Compute the joint probability generating function of the red and blue counts.",
        "Factorise the result into the product of two Poisson generating functions.",
      ],
      "The joint PGF is exp(λtp(s−1))·exp(λt(1−p)(u−1)), proving independent Poisson counts with the stated rates.",
      [
        "Conditional on N_t=n, the joint PGF is E[s^R u^B|N_t=n]=(ps+(1−p)u)^n.",
        "Average over N_t∼Poisson(λt): E[s^R u^B]=exp(λt((ps+(1−p)u)−1)).",
        "Rewrite this as exp(λtp(s−1))exp(λt(1−p)(u−1)). This is the product of the PGFs of independent Poisson(λpt) and Poisson(λ(1−p)t) variables.",
        "The same argument on disjoint time intervals, together with independent increments of N, gives the process-level independent-increment property for the two thinned processes.",
      ],
      "Knowing that R+B is Poisson does not by itself prove R and B are independent. The factorisation of the joint PGF establishes both marginal laws and independence.",
    ),
  ],
};
