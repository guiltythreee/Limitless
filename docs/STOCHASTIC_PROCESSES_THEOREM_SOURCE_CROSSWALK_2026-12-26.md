# Stochastic Processes — theorem and source crosswalk

**Status:** internal source-verification map. This is a reading and checking plan, not a claim that every theorem has already been certified against every source. No source prose, exercises, solutions, code or figures are imported.

## Primary mathematical references

### 1. Karatzas and Shreve — *Brownian Motion and Stochastic Calculus*, 2nd ed.

Springer bibliographic record: https://link.springer.com/book/10.1007/978-1-4612-0949-2

The publisher's table of contents gives the following chapter/page map:

| Chapter | Pages | Main use in this course |
|---|---:|---|
| 1. Martingales, Stopping Times, and Filtrations | 1–46 | Filtrations, continuous-time martingales, optional sampling, convergence and stopping |
| 2. Brownian Motion | 47–127 | Brownian construction, path properties, Markov property, invariance principle |
| 3. Stochastic Integration | 128–238 | Construction and isometry, Itô change-of-variable formula, continuous local martingales, Girsanov and Novikov |
| 4. Brownian Motion and Partial Differential Equations | 239–280 | Heat equation, boundary crossing, Feynman–Kac |
| 5. Stochastic Differential Equations | 281–398 | Strong and weak solutions, existence/uniqueness, Yamada–Watanabe, SDE approximation |
| 6. P. Lévy's Theory of Brownian Local Time | 399–446 | Optional extension; not required for the proposed core |

Specific section-level anchors visible in the detailed contents:
- Chapter 1: continuous-time martingales; convergence results; optional sampling theorem.
- Chapter 3: construction of the stochastic integral (beginning p.129); change-of-variable/Itô rule (beginning p.148); Girsanov theorem (beginning p.190); Novikov condition (beginning p.198).
- Chapter 4: formulas of Feynman and Kac (beginning p.267).
- Chapter 5: strong solutions (beginning p.284); approximation of SDEs (beginning p.295); weak solutions (beginning p.300); Yamada–Watanabe results (beginning p.308).

Use this as the main theorem-checking spine for Lessons 1–4 and 6–7. Check the exact edition and page numbering against the copy used by the reviewer before adding page citations to learner-facing content.

### 2. Øksendal — *Stochastic Differential Equations: An Introduction with Applications*, 6th ed.

Springer bibliographic record: https://link.springer.com/book/10.1007/978-3-642-14394-6

Relevant chapter map:
- Chapter 3, Itô Integrals.
- Chapter 4, The Itô Formula and the Martingale Representation Theorem.
- Chapter 5, Stochastic Differential Equations.
- Chapter 8, Diffusions: Basic Properties.
- Chapter 9, Other Topics in Diffusion Theory.
- Chapter 10, Applications to Boundary Value Problems.
- Chapter 13, Application to Mathematical Finance.

Use as an independent cross-check for the construction of the integral, Itô formula, SDE existence/uniqueness, diffusion theory and Feynman–Kac/PDE links. For the CIR model, Cox, Ingersoll and Ross, “A Theory of the Term Structure of Interest Rates,” *Econometrica* 53(2) (1985), pp. 385–407, is a primary source for the model and its stationary Gamma law (their steady-state density formula). It is not a substitute for a separate boundary-classification proof. Verify the Feller threshold from the one-dimensional scale/speed boundary tests, using a specialist diffusion reference; a recent exposition of Feller's scale/speed framework is useful as a secondary cross-check, not as the sole authority.

### 3. Glasserman — *Monte Carlo Methods in Financial Engineering*

Springer bibliographic record: https://link.springer.com/book/10.1007/978-0-387-21617-1

Relevant chapters:
- Chapter 3, Generating Random Numbers and Random Variables (pp.39–77).
- Chapter 4, Generating Sample Paths (pp.79–184).
- Chapter 5, Variance Reduction Techniques (pp.185–279).
- Chapter 7, Discretization Methods (pp.339–376).

Use Chapter 7 for Euler–Maruyama/Milstein and SDE discretisation assumptions; use Chapters 4–5 for path generation, Monte Carlo error and variance reduction. Numerical experiments remain supporting evidence, not proof of convergence.

### 4. Shreve — *Stochastic Calculus for Finance II: Continuous-Time Models*

Springer bibliographic record: https://link.springer.com/book/9780387401010

Use as a financial-mathematics comparison for continuous-time Brownian models, stochastic calculus, martingales, risk-neutral pricing, PDE connections and changes of numeraire. Keep its instrument-specific examples as references only: the new academic subject must not reproduce the Quant Trading course's applied options, hedging, calibration or trading lessons.

### 5. Continuous-time Fundamental Theorem of Asset Pricing

The finite-state separation argument in Lesson 8 can be independently derived within the lesson. For finite discrete time on general probability spaces, the Dalang–Morton–Willinger theorem is treated in *The Mathematics of Arbitrage*, pp. 85–109. For the continuous-time theorem, use Delbaen and Schachermayer, *The Mathematics of Arbitrage*, Chapter 9, “A General Version of the Fundamental Theorem of Asset Pricing,” pp. 149–205; the book also includes their treatment of unbounded stochastic processes, pp. 279–317. The underlying 1998 paper, “The Fundamental Theorem of Asset Pricing for Unbounded Stochastic Processes,” *Mathematische Annalen* 312, pp. 215–250, explains why the general semimartingale statement uses equivalent sigma-martingale measures, while local boundedness permits the local-martingale formulation. The theorem must not be inferred from a binomial model or a Girsanov calculation.

Before publication, the reviewer must pin down:
- the precise NFLVR definition and admissible-strategy class;
- the semimartingale assumptions;
- the equivalent sigma-martingale-measure formulation;
- the additional local-boundedness hypothesis under which the measure can be taken to make discounted prices local martingales;
- the claim-space and admissibility assumptions behind any completeness/uniqueness statement.

The 1998 original paper has now been checked directly. Its Main Theorem 1.1 states, for an \(\mathbb R^d\)-valued semimartingale on \(\mathbb R_+\), that NFLVR is equivalent to existence of an equivalent sigma-martingale measure; its Introduction explicitly says that the earlier Delbaen–Schachermayer (1994) theorem gives the local-martingale formulation under local boundedness. Section 2.3 supplies an example showing why the sigma-martingale notion cannot generally be replaced by local martingales without that hypothesis. The 1994 publication record confirms *Mathematische Annalen* 300 (1994), no. 2, pp. 463–520. The original 1994 full text was not directly available in the inspected source set, so no theorem number or page-level pinpoint is asserted for that article.

---

### 6. CIR-specific boundary classification

Mendoza-Arriaga and Linetsky, “Time-Changed CIR Default Intensities with Two-Sided Mean-Reverting Jumps,” *The Annals of Applied Probability* 24(2) (2014), 811–856, DOI: https://doi.org/10.1214/13-AAP936.

- Section 2, Example 2.1 (pp. 5–6 of the article): states the CIR SDE, unique strong solution, non-negativity, and the Feller threshold (2\kappa\theta\geq\sigma^2) for zero to be unattainable from a positive start; below the threshold, zero is attainable and instantaneously reflecting.
- The same example cites Revuz and Yor (1999), Theorem IX.1.7, for the Yamada–Watanabe condition and Theorem IX.3.7 for the one-dimensional comparison result.
- For the underlying Feller boundary classification, the paper points to Ethier and Kurtz (1986), pp. 366–367, and Borodin and Salminen (2002), Chapter II.

The lesson now derives the relevant Feller integrals rather than inferring a boundary type from the scale integral alone: for (0<\nu<1), the accessibility integral is finite and the speed mass is finite (regular); for (\nu\ge1), the scale endpoint is infinite and the complementary entrance integral is finite (entrance); for (\nu=0), the scale endpoint is finite and the speed mass diverges while the accessibility integral is finite (exit). The endpoint asymptotics are shown explicitly, including the logarithmic (
u=1) case.

For the general classification after transformation to natural scale, see Kallenberg, *Foundations of Modern Probability*, Theorem 20.12 (Feller boundary behaviour). The CIR-specific extension is checked directly against Mendoza-Arriaga and Linetsky, Example 2.1, which states the same threshold and the standard instantaneously reflecting extension below it. Exact pagination should be aligned with the selected textbook editions before learner-facing publication; do not substitute the article's summary for the lesson's scale/speed derivation.

### 7. Continuous-time FTAP primary references

- Delbaen and Schachermayer, “A General Version of the Fundamental Theorem of Asset Pricing,” *Mathematische Annalen* 300 (1994), 463–520.
- Delbaen and Schachermayer, “The Fundamental Theorem of Asset Pricing for Unbounded Stochastic Processes,” *Mathematische Annalen* 312 (1998), 215–250, DOI: https://doi.org/10.1007/s002080050220.

The authors' 1998 paper directly confirms the theorem distinction: its Main Theorem 1.1 gives the general equivalent sigma-martingale measure, and its Introduction attributes the locally bounded equivalent local-martingale measure result to DS94. The 1994 bibliographic record confirms volume 300, no. 2, pages 463–520. A later joint paper reproduces the strict admissibility convention \((H\cdot S)_t>-a\), predictable \(S\)-integrability, \(H_0=0\), and an almost-sure terminal gain; the Lesson 8 exposition and checkpoint audit now use that convention. The 1994 full text itself was not directly inspected here, so theorem numbering/page pinpointing remains intentionally unclaimed.

## Lesson-to-source map and acceptance checks

| Lesson | Main theorem or technical claim | Primary source sections | Independent check still required |
|---|---|---|---|
| 1. Filtered spaces and Brownian motion | Filtration-relative Brownian property; predictable sigma-algebra; quadratic variation/covariation | K&S Ch.1–2 | Verify all filtration completions, time-zero conventions, deterministic-partition convergence modes |
| 2. Itô integral | Elementary predictable construction; conditional-mean argument; Itô isometry; \(L^2\) completion | K&S Ch.3 (Brownian integral/isometry construction); Eberle, *Stochastic Analysis*, §2.5 (predictable sigma-algebra/rectangles); Scheutzow, *Wahrscheinlichkeitstheorie III*, §2.1, Remark 2.6 and Proposition 2.7 (simple predictable density) | Lesson 2 now gives a self-contained monotone-class proof that rectangle indicators span a dense subspace of predictable \(L^2(dt\times dP)\), including the time-zero null-slice qualification. Scheutzow's integrand norm reduces to this Brownian norm because \(d\langle W\rangle=dt\). K&S explicitly avoids introducing predictability in its construction, so it is cited for the integral/isometry but not the predictable-density theorem. |
| 3. Itô formula | One- and multidimensional formula; product rule; quadratic covariation | K&S Ch.3, change-of-variable formula; Øksendal Ch.4 | Check local versus global integrability, Hessian contraction and mixed terms |
| 4. SDEs | Integral formulation; strong/weak solutions; global Lipschitz theorem; one-dimensional Yamada–Watanabe modulus criterion | Yamada and Watanabe (1971), Theorem 1, pp. 164–165, DOI 10.1215/kjm/1250523691; K&S Ch.5; Revuz and Yor, 3rd ed., Ch. IX, §3 | The global Lipschitz/linear-growth strong-existence theorem is independently cross-checked against Glasserman, *Monte Carlo Methods in Financial Engineering*, Appendix B, Theorem B.2.1, which states the finite-second-moment initial-data, global Lipschitz and linear-growth hypotheses and cites Karatzas–Shreve and Øksendal for proofs. The original Theorem 1 has been checked directly. Lesson 4's scalar Lipschitz-drift condition is its specialization; for \(\sigma(x)=|x|^\alpha\), the theorem proves uniqueness at \(\alpha\ge1/2\), while failure below that threshold is inconclusive. Verify the global Lipschitz existence theorem against the selected textbook edition before adding exact page citations. |
| 5. CIR boundaries | Non-negativity; Feller condition; scale/speed boundary classification; invariant Gamma law | Mendoza-Arriaga and Linetsky (2014), Example 2.1; Revuz and Yor (1999), Theorems IX.1.7 and IX.3.7; Ethier and Kurtz (1986), pp. 366–367; Borodin and Salminen (2002), Ch. II; K&S Ch.5; Øksendal Ch.8–9 | The lesson derives the scale/speed integrals and Gamma candidate, then verifies genuine invariance independently by solving the affine backward equation and preserving the Gamma Laplace transform. The CIR-specific source confirms strong solvability, non-negativity, the Feller threshold and the entrance/instantaneously-reflecting alternatives. Final selected-edition page pinning remains source hygiene, not an unresolved boundary derivation. |
| 6. Martingales and stopping | Local martingales; optional sampling; uniform integrability; localization | Karatzas and Shreve, corrected 2nd ed., §1.3, Theorem 3.22 (Theorem 1.3.22 outside Chapter 1, p. 20), Problem 3.23(i); K&S Ch.3 | Directly checked: Theorem 1.3.22 gives optional sampling for right-continuous submartingales with a last element; equality holds for martingales. Problem 3.23(i) gives the bounded optional-time specialization. The lesson's finite-horizon process can be extended constantly after \(T\), giving the required last element \(M_T\). The unbounded first-passage example still requires a separate UI/integrability analysis. |
| 7. Girsanov | Density process; stochastic exponential; Novikov; drift shift; finite-horizon equivalence | Karatzas and Shreve, 2nd ed., §3.5, Theorem 5.1 (pp. 191–193), Corollary 5.2, Corollary 5.13 (p. 199); Øksendal, Ch. 9 | Directly checked K&S: the theorem assumes the exponential is a martingale; Corollary 5.13 gives Novikov; the source's plus-density/minus-shift convention becomes the lesson's minus-density/plus-shift convention under \(X=-\theta\). It explicitly warns finite-horizon measures need not extend to one equivalent measure on the infinite-horizon sigma-field. The lesson's predictable-integrand formulation is sufficient under the usual conditions. |
| 8. Martingale pricing | Finite-state EMM theorem; completeness/uniqueness; NFLVR and sigma-martingale measure; conditional pricing identity | Delbaen and Schachermayer (1994), *A General Version of the Fundamental Theorem of Asset Pricing*, Mathematische Annalen 300(2), 463–520, DOI 10.1007/BF01450498 (locally bounded semimartingales); Delbaen and Schachermayer (1998), *The Fundamental Theorem of Asset Pricing for Unbounded Stochastic Processes*, Main Theorem 1.1 (general semimartingale/sigma-martingale form); Shreve, risk-neutral pricing/PDE chapters | The lesson and audit now define a-admissibility, terminal gains, the (L^\infty)-closed NFLVR cone and the general versus locally bounded theorem forms. Completeness remains claim-space/admissibility-relative; no full functional-analytic proof is claimed. |
| 9. Numerical SDE/PDE methods | Euler–Maruyama and Milstein orders; Monte Carlo error; heat-equation stability; Feynman–Kac | Glasserman Ch.4, Ch.5 and Ch.7; K&S Ch.4–5; Eberle, *Stochastic Analysis* (2013), §3.4, Theorem 3.20, pp. 148–151; Vaes, *Strong and Weak Convergence of the Euler–Maruyama Method*, Theorems 1, 2 and 4, pp. 1–6 | Use the exact norm and interpolation in each theorem. Kloeden–Platen Theorem 10.3.5 gives the scalar Milstein order-one estimate under Lipschitz/growth controls on the drift, diffusion, and derived coefficient \(\sigma\sigma'\), with the corresponding time-regularity conditions; these are automatic in the autonomous lesson setting. Eberle gives an independent strong Euler/Milstein cross-check, but its terminal-time estimate must not be promoted to a path-supremum or multidimensional claim. Multidimensional iterated integrals include Lévy areas. Vaes's weak-order-one theorem is explicitly on the torus with smooth periodic drift, diffusion and test function on the one-dimensional torus, with the scalar diffusion bounded below by a positive constant; his real-line remark gives the separate sufficient conditions b, sigma in C_b^4 and f in C_p^4, which still do not cover every common diffusion (for example, an OU drift is unbounded). Verify any broader theorem independently. |

### Lesson 9 source verification detail

The numerical-order statements have been checked against two independently authored stochastic-analysis lecture sources:

- Kloeden and Platen, *Numerical Solution of Stochastic Differential Equations* (1995 corrected printing), Chapter 10, §10.2, Theorem 10.2.2 (Euler strong order), §10.3, Theorem 10.3.5 (Milstein strong order one), and §10.6, Theorem 10.6.3 (general strong Itô–Taylor approximations); Andreas Eberle, *Stochastic Analysis* (Winter Semester 2012/13), §3.4, Theorem 3.20, pp. 148–151, is an independent lecture-note cross-check. The direct Kloeden–Platen check confirms that the scalar Milstein coefficient conditions include the derived diffusion-direction coefficient \(\sigma\sigma'\), not only the original drift and diffusion; the estimate is terminal-time \(L^2\). The autonomous lesson setting makes the source's time-regularity conditions automatic. Eberle provides an independent regularity route, but the exact assumptions of each theorem must be kept distinct. The notes also explain why multidimensional iterated integrals contain antisymmetric Lévy-area terms that are not determined by Brownian increments alone. This supports keeping the lesson's explicit scalar Milstein formula separate from a general multidimensional scheme.
- Urbain Vaes, *Strong and Weak Convergence of the Euler–Maruyama Method*, Theorem 1 and Remark 1 (strong error/interpolation), and Theorems 2 and 4 (Feynman–Kac and weak error). The strong result uses globally Lipschitz coefficients, linear growth and a square-integrable initial value; it distinguishes the piecewise-constant interpolation norm from stronger continuous interpolations. Theorem 4 assumes smooth periodic drift, diffusion and test function on the one-dimensional torus, with the scalar diffusion uniformly bounded below by a positive constant. The notes explicitly warn that the real-line case requires additional PDE regularity work; their separate sufficient real-line condition is b, sigma in C_b^4 and f in C_p^4, and does not cover an unbounded OU drift.

These sources justify only the sufficient cases stated in Lesson 9. They do not certify every possible time-inhomogeneous, unbounded-coefficient, nonsmooth-payoff or multidimensional scheme. The Feynman–Kac proof also requires the stochastic integral to be a true martingale (or an independently justified localization/limit argument); the lesson and checkpoint audit now state this requirement explicitly.

## Publication gates by topic

1. **Measurability:** no general Itô-integrability claim may use adaptedness alone. State predictable/progressive admissibility and the correct energy condition.
2. **Martingale status:** every expectation identity must distinguish true martingale, local martingale, uniform integrability and stopping-time hypotheses.
3. **SDE theorems:** the original Yamada–Watanabe (1971) Theorem 1 has been checked directly and the scalar Lesson 4 condition matches its Lipschitz-drift specialization. The global Lipschitz existence theorem still needs final edition-specific page alignment; state time/state regularity, growth, initial-condition and non-explosion assumptions.
4. **CIR:** the CIR-specific existence/non-negativity/Feller statement has been checked against Mendoza-Arriaga–Linetsky (2014), Example 2.1, and the lesson derives the scale, speed, accessibility and entrance integrals. Do not infer strict positivity from non-negativity; equality belongs to the unattainable regime.
5. **Girsanov:** verify that the stochastic exponential is a true martingale and is strictly positive when equivalence is claimed.
6. **Pricing:** do not infer the continuous-time FTAP from the finite-state theorem. Pin down semimartingale and admissibility assumptions.
7. **Numerics:** state the exact strong/weak norm and all coefficient/payoff regularity assumptions. A numerical slope does not prove a convergence theorem.

## Current review status

- Lessons 1–9 and their checkpoint solution audits exist as internal drafts.
- The source crosswalk identifies the main textbook chapters and section anchors for the core theory.
- CIR strong-solution, non-negativity and Feller-boundary claims are cross-checked against the peer-reviewed CIR source; the scale/speed classification is independently derived in the lesson and audit. Yamada–Watanabe Theorem 1 has been checked directly against the original 1971 paper. Final textbook edition/page alignment remains source hygiene.
- The continuous-time FTAP is cross-referenced to Delbaen–Schachermayer (1994, locally bounded case) and (1998, unbounded sigma-martingale extension); theorem numbering is intentionally not guessed.
- No taxonomy, course registration, route, learner-facing question bank, progress record or production deployment has been changed.


### Direct source checks — FTAP and weak Euler order (2026-12-26)

**Delbaen–Schachermayer.** The authors' 1998 original paper was inspected at its Main Theorem 1.1 and opening discussion. It states the general semimartingale NFLVR equivalence with an equivalent sigma-martingale measure, then explicitly attributes the locally bounded equivalent-local-martingale-measure version to their 1994 paper. Its Section 2.3 gives a sigma-martingale example that is not a local martingale, demonstrating why the hypothesis cannot be dropped. The 1994 article's publication metadata is confirmed as *Mathematische Annalen* 300(2) (1994), 463–520. A later joint paper reproduces the strict lower-bound admissibility convention; the lesson now uses it. The 1994 full text itself was not directly available for exact theorem-number/page checking, so this record does not invent a pinpoint citation.

**Vaes weak-order theorem.** The source's Proposition 3 assumes smooth periodic \(b,\sigma,f\) on the one-dimensional torus and \(\sigma(x)\ge c>0\). Theorem 4 then proves a terminal-expectation weak-error bound \(C\Delta t\). The proof uses the classical backward PDE/Feynman–Kac representation and bounded derivatives on the compact state space. Its Remark 3 explicitly says the theorem as stated applies only to the torus; on \(\mathbb R\), the notes describe a separate sufficient route with \(b,\sigma\in C_b^4\), \(f\in C_p^4\), and additional PDE regularity work. That real-line sufficient case does not cover an unbounded OU drift. Lesson 9's diffusion condition has been narrowed from \(|\sigma|\ge c\) to the exact source condition \(\sigma\ge c>0\), and the text continues to prohibit extrapolation to nonsmooth payoffs or general real-line models.


### Direct source verification — CIR and Yamada–Watanabe uniqueness (2026-12-26)

**CIR strong solution and boundary behaviour.** Mendoza-Arriaga and Linetsky (2014), *The Annals of Applied Probability* 24(2), Example 2.1, was checked directly. For the standard CIR parameter range, the drift \(b(x)=\kappa(\theta-x)\) is Lipschitz and the square-root diffusion satisfies the Yamada–Watanabe modulus condition. The authors state unique strong solvability for \(x\ge0\), use the one-dimensional comparison theorem to establish non-negativity, and state that zero is unattainable from \(x>0\) when \(2\kappa\theta\ge\sigma^2\); below the threshold it is attainable and instantaneously reflecting. When started at zero in the Feller regime, the boundary is entrance. Lesson 5 now separates the uniqueness, existence and comparison/non-negativity arguments instead of attributing all three to the global Lipschitz theorem.

**Yamada–Watanabe theorem.** The original 1971 Theorem 1 was checked directly. It assumes coordinatewise diffusion moduli \(\rho\) with \(\int_{0+}\rho^{-2}(u)\,du=\infty\), and a concave drift modulus \(\kappa\) with \(\int_{0+}\kappa^{-1}(u)\,du=\infty\). The scalar Lipschitz-drift specialization in Lesson 4 satisfies the latter condition by taking a linear modulus. For \(\sigma(x)=|x|^\alpha\), the diffusion integral diverges for \(\alpha\ge1/2\); below \(1/2\), this sufficient criterion fails and does not prove non-uniqueness. The lesson's wording preserves that distinction.


### Global-Lipschitz SDE existence theorem cross-check (2026-12-26)

Glasserman, *Monte Carlo Methods in Financial Engineering*, Appendix B, Theorem B.2.1, was checked as an independent textbook statement of the standard strong-solution theorem. It assumes a square-integrable initial condition, global Lipschitz continuity in the state, and linear growth, uniformly over the finite time horizon; it concludes existence of a strong solution, pathwise uniqueness, and finite second moments. The theorem explicitly points to Karatzas–Shreve and Øksendal for proofs. Lesson 4 states the corresponding measurable-time scalar specialization, including the initial condition's independence from future Brownian increments and the finite-horizon moment bound. This is a cross-check of the theorem's sufficient hypotheses, not a claim that the original K&S/Øksendal edition/page citations have been independently pinned.


### Direct source verification — Girsanov and Novikov (2026-12-26)

Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, corrected 2nd ed., §3.5, was checked directly. Theorem 5.1 (pp. 191–193) assumes the stochastic exponential is a martingale and gives the shifted Brownian motion under each finite-horizon measure. Corollary 5.2 gives the progressively measurable version; Corollary 5.13 (p. 199) gives Novikov's sufficient condition. The source's density uses \(+\int X^\top dW\) and its Brownian shift uses \(W-\int X\,ds\); setting \(X=-\theta\) yields the lesson's exact sign convention. The book also states that consistent finite-horizon measures need not extend to a single measure on the full sigma-field. The lesson and its checkpoint audit now record this exact source mapping and preserve the distinction between true martingale, positive local martingale, and finite/infinite-horizon equivalence.


### Direct source verification — bounded optional sampling (2026-12-26)

Karatzas–Shreve, *Brownian Motion and Stochastic Calculus*, corrected 2nd ed., §1.3, Theorem 3.22 (Theorem 1.3.22 outside Chapter 1, p. 20), was inspected directly. It states optional sampling for a right-continuous submartingale with a last element and ordered optional times; for a martingale the conclusion is equality. Problem 3.23(i) records the bounded-stopping-time specialization. Lesson 6's finite-horizon theorem is obtained by extending \(M\) constantly after \(T\), producing a right-continuous martingale with last element \(M_T\). The source supports the stated bounded result, not an unrestricted optional-sampling claim for arbitrary almost-surely finite stopping times.
