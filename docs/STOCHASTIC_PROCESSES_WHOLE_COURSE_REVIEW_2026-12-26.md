# Stochastic Processes — whole-course mathematical and pedagogical review

**Review date:** 2026-12-26  
**Repository:** guiltythreee/Limitless  
**Review target:** PR #1557, nine internal Stochastic Processes lesson drafts and their checkpoint-solution audits  
**Status:** internal review record; not learner-facing approval

## Executive verdict

The nine-unit sequence is logically coherent and the major theorem dependencies are mostly visible. It is a defensible progression from filtered Brownian probability to Itô integration, Itô's formula, SDEs, diffusion boundaries, continuous-time martingales, Girsanov, pricing foundations, and numerical SDE/PDE methods.

**The course is not yet publication-ready.** The main mathematical theorem interfaces now have substantially better source and hypothesis coverage, including CIR boundaries, Yamada–Watanabe uniqueness, optional sampling, Girsanov, FTAP scope, and numerical convergence. The remaining risks are full second-method verification of all 82 retained solutions, a small number of edition-specific theorem/page checks, the cognitive-demand gap in unfamiliar applications, and current-main ancestry reconciliation.

This review does not register the subject, create learner-facing routes, publish assessments, change progress records, merge the PR, or deploy production content.

### Standards and repository-state check

The review was checked against the current-main Mathematics Content Standard, Quant Authoring Rulebook, and Question Authoring Standard. This proposed subject is the canonical Mathematics owner for general stochastic-process theory, so the Mathematics Content Standard governs its foundations; the Quant Authoring Rulebook remains the profile for Quant Trading's market-specific applications and interview practice. In particular, the Mathematics subject is not forced to use the Quant Trading rulebook's 12-problem minimum or opening interview puzzle.

At the latest continuation check (2026-12-26), PR #1557 is open and draft at head `a88e1910248e2d69f0a76bb00dc9fcef2c212e26`, with 220 commits and 25 changed files. GitHub reports it as mergeable, but this metadata is not a substitute for a fresh ancestry and semantic comparison against current main. No rebase or merge from main was performed.

## 1. Dependency and progression review

| Unit | Dependency judgement | Review result |
|---|---|---|
| 1. Filtered spaces and Brownian motion | Foundational entry point | Appropriate. Establishes filtration-relative information, predictability, Brownian increments and quadratic variation. |
| 2. Itô integral | Depends on 1 and conditional expectation/L2 foundations | Appropriate. The simple-process construction precedes the isometry and completion. |
| 3. Itô formula | Depends on 1–2 and multivariable Taylor calculus | Appropriate. It distinguishes the partition heuristic from the theorem and retains covariance cross-terms. |
| 4. SDEs | Depends on 1–3 and ODE integrating factors | Appropriate. Strong/weak solution and uniqueness notions are separated; global Lipschitz/linear-growth assumptions are not conflated with local existence. |
| 5. CIR boundaries | Depends on 1–4 | Appropriate position, but the generator/forward-equation bridge and full boundary classification must be explicit in the lesson. |
| 6. Martingales and stopping | Depends on 1–3; Lesson 4 is useful but not essential | Appropriate. It correctly distinguishes local martingales, true martingales, bounded stopping, UI and localization. |
| 7. Girsanov | Depends on 2–3 and 6 | Appropriate. Density process, stochastic exponential, finite-horizon scope and sign convention are explicit. |
| 8. Martingale pricing | Depends on 6–7 plus finite-dimensional separation and semimartingale vocabulary | Appropriate. Finite-state geometry is separated from the continuous-time FTAP. |
| 9. Numerical SDE/PDE methods | Depends on 2–4; Lesson 6 supports expectation arguments | Appropriate. Feynman–Kac belongs here rather than in Lesson 8; the course proposal now reflects that boundary. |

### Progression decisions retained

- Keep the nine-unit order. Lesson 6 can be studied after Lesson 3 in principle, but placing it after the CIR example is a reasonable pedagogical choice.
- Keep Lesson 8 focused on EMMs, completeness and FTAP. Do not reintroduce applied binomial replication material owned by Quant Trading Options & Derivatives.
- Keep Feynman–Kac and the backward-PDE bridge in Lesson 9. This avoids duplicating Lesson 8.
- Keep existing Probability lessons as prerequisites rather than copying their introductory material into the new subject.

## 2. Mathematical findings and publication gates

### P0 — Lesson 5: CIR scale/speed boundary bridge

**Finding:** the original draft derived the CIR scale density and correctly warned that a scale integral alone is not a complete boundary test. However, it then stated the full attainability classification without showing the speed-density/accessibility step.

**Correction made in this PR:** Lesson 5 now derives the speed density
\[
m(x)\propto x^{\nu-1}e^{-2\kappa x/\sigma^2},
\qquad \nu=\frac{2\kappa\theta}{\sigma^2},
\]
checks the accessibility integral for \(0<\nu<1\), and distinguishes the regular, entrance and exit cases:
- \(0<\nu<1\): regular and accessible; the standard nonnegative CIR solution is instantaneously reflecting;
- \(\nu\geq1\): entrance and inaccessible from an interior start;
- \(\nu=0\): exit/absorbing.

The corresponding checkpoint audit now records the same derivation. The model-specific reflecting classification is cross-checked against Mendoza-Arriaga and Linetsky (2014), Example 2.1, DOI 10.1214/13-AAP936.

**Source verification completed in this pass:** the lesson now evaluates the accessibility integral for the regular/exit cases and the complementary entrance integral for \\(\\nu\\ge1\\), including the logarithmic threshold case \\(\\nu=1\\). The classification is cross-checked against Kallenberg, *Foundations of Modern Probability*, Theorem 20.12, and Mendoza-Arriaga–Linetsky (2014), Example 2.1. The selected textbook edition/page citation still needs final bibliographic alignment, but the previous missing speed/entrance-integral derivation has been addressed.

### Closed — Lesson 5: generator and forward-equation entry bridge

The current Lesson 5 draft resolves this earlier finding. Its prerequisite section explicitly says that the generator and forward equation are introduced in the lesson, rather than assumed from an unowned prerequisite. Section 5 derives
\[
\mathcal Lf=bf'+\tfrac12af''
\]
from Itô's formula, obtains the forward equation as the adjoint identity under stated density and boundary regularity, and distinguishes the stationary zero-current solution from a transient density or a boundary condition to impose indiscriminately. The zero-current reduction is then used to derive and normalise the CIR Gamma invariant density. This item is closed at the draft level; the general density-existence and boundary hypotheses remain explicit caveats.

### P1 — Lesson 4: Yamada–Watanabe and sublinear-diffusion checkpoint

**Finding:** the draft is appropriately cautious: failure of the sufficient modulus criterion is not treated as proof of non-uniqueness. The checkpoint audit verifies the criterion's implication, not the exact uniqueness classification for every \(\alpha\in(0,\tfrac12)\).

**Correction made in this PR:** Lesson 4 now states the one-dimensional sufficient modulus criterion with its key hypotheses: a drift Lipschitz in the state uniformly over time, a non-decreasing diffusion modulus \(\rho\) vanishing at zero, and the divergence condition \(\int_{0+}\rho(u)^{-2}du=\infty\). It applies the test to \(\sigma(x)=|x|^\alpha\) and explicitly distinguishes the range where the criterion proves uniqueness from the range where it is inconclusive. The weak-existence/pathwise-uniqueness Yamada–Watanabe principle is kept conceptually separate from this modulus criterion.

**Source status:** the original Yamada–Watanabe (1971) Theorem 1, pp. 164–165, has now been checked directly. Lesson 4's scalar Lipschitz-drift condition is its specialization; the failure of the sufficient modulus test below the threshold remains explicitly inconclusive. Glasserman Appendix B, Theorem B.2.1, independently cross-checks the global-Lipschitz/linear-growth strong-solution hypotheses. Exact K&S/Øksendal edition/page alignment for that separate theorem remains open.

### Closed — Lesson 6: bounded optional sampling

The lesson and checkpoint audit now state a right-continuous true martingale on a finite horizon with integrable terminal value, bounded stopping times, and the usual filtration conditions. They explain the finite-horizon uniform-integrability step via \(M_t=E[M_T\mid\mathcal F_t]\), and keep it separate from the additional UI condition used for unbounded stopping times.

**Direct source check:** Karatzas–Shreve, corrected 2nd ed., §1.3, Theorem 3.22 (Theorem 1.3.22 outside Chapter 1, p. 20), was checked directly. It gives optional sampling for right-continuous submartingales with a last element; equality holds for martingales. Problem 3.23(i) gives the bounded-stopping-time specialization. The finite-horizon process is extended constantly after (T) to supply the last element (M_T). This item is closed at the stated finite-horizon scope; no unrestricted optional-sampling claim is made for arbitrary almost-surely finite stopping times.

### Closed at stated scope — Lesson 8: continuous-time FTAP

**Correction made in this PR:** the Lesson 8 exposition, checkpoint and solution audit now define the infinite-horizon setup, (S_0=0) without loss of generality, predictable (S)-integrable strategies, (H_0=0), strict (a>0) admissibility, finite almost-sure terminal gains, the terminal-gain cone (K), the dominated cone (C=(K-L_+^0)\cap L^\infty), and the NFLVR closure in the (L^\infty)-norm. They distinguish the general equivalent sigma-martingale measure theorem from the locally bounded ELMM specialization.

**Source status:** Delbaen–Schachermayer (1998), Main Theorem 1.1 and its opening discussion, were checked directly; the authors explicitly attribute the locally bounded ELMM formulation to their 1994 paper. The 1994 bibliographic record is confirmed as *Mathematische Annalen* 300(2), 463–520, but its full text was not directly available in this pass, so no unverified theorem/page pinpoint is claimed. The lesson keeps the full functional-analytic proof outside its scope and does not infer completeness without a specified claim space and admissibility framework. This item is closed at the stated theorem scope.

### P1 — Lesson 9: convergence-order hypotheses and PDE solution class

**Finding:** the draft distinguishes strong from weak error, warns that smooth-payoff weak-order results do not automatically cover discontinuous payoffs, and separates discretisation bias from Monte Carlo variance. The scalar Milstein formula is not incorrectly generalized to multidimensional non-commutative noise.

**Correction made in this PR:** the Euler–Maruyama strong-order statement is tied to a globally Lipschitz sufficient theorem, a common Brownian driver, an explicit continuous interpolation and a root-mean-square supremum norm. The scalar Milstein order-one statement is tied to the autonomous scalar specialization of Kloeden–Platen Theorem 10.3.5: \(b\), \(\sigma\), and the derived coefficient \(c=\sigma\sigma'\) satisfy the theorem's Lipschitz/growth bounds; the estimate is terminal-time \(L^2\), not a path-supremum result. The weak-order-one statement is tied to a deliberately restrictive smooth, uniformly elliptic compact-state theorem, not asserted automatically for arbitrary real-line models or nonsmooth payoffs. The Feynman–Kac expectation step now states an explicit square-integrability condition sufficient to make the Itô integral a true martingale, and explains the alternative localization/UI route.

**Source status:** Kloeden–Platen, *Numerical Solution of Stochastic Differential Equations* (1995 corrected printing), Chapter 10, Theorems 10.2.2, 10.3.5 and 10.6.3, has been checked directly. The scalar Milstein reduction explicitly includes the derived coefficient \(c=\sigma\sigma'\) in its Lipschitz/growth controls; the autonomous lesson makes the source's time-regularity conditions automatic. Vaes Proposition 3 and Theorem 4 were also checked directly: smooth periodic drift, diffusion and test function on the one-dimensional torus, with \(\sigma(x)\ge c>0\), yield the terminal weak-error bound \(O(h)\). Lesson 9 now states that exact ellipticity condition and preserves the real-line and nonsmooth-payoff caveats. These source-to-hypothesis checks are closed at the stated scope; numerical slopes remain evidence, not proof.

### Closed — Lesson 2: density of elementary predictable processes

Lesson 2 now gives a self-contained monotone-class proof. The predictable sigma-algebra is generated, up to the time-zero slice, by rectangles ((s,t]\times A) with (Ainmathcal F_s). On the finite measure space (([0,T]	imesOmega,dt	imes dP)), the class of sets whose indicators lie in the (L^2)-closure of the rectangle algebra is a monotone class; continuity of the finite measure proves closure under increasing unions and decreasing intersections. The monotone-class theorem then gives density of rectangle-simple processes, and truncation plus simple-function approximation gives density for all predictable (L^2) integrands. The time-zero slice has zero product measure and does not affect the completion.

**Source check:** Eberle, *Stochastic Analysis*, §2.5, gives the predictable-rectangle generator; Scheutzow, *Wahrscheinlichkeitstheorie III*, §2.1, Remark 2.6 and Proposition 2.7, independently establishes simple-predictable density in the martingale-integrand norm. For Brownian motion this norm reduces to (Eint_0^T H_t^2dt). Karatzas–Shreve is retained as an integral/isometry reference, not misrepresented as introducing predictability (its preface says it deliberately avoids that machinery). This item is closed for the finite-horizon Brownian (L^2) construction.

## 3. Problem-bank audit

There are **82 retained checkpoint prompts** across the nine drafts (5, 6, 7, 10, 11, 10, 11, 12 and 10 respectively). Independent solution audits exist for all nine lessons. This count establishes coverage, not quality or cognitive-demand balance.

### Redundancy corrections made in this PR

1. **Lesson 1 Problem 5 vs Lesson 2 Problem 5:** removed the repeated adapted-plus-integrability theorem-hypothesis diagnosis from Lesson 1. Lesson 1 now uses a deterministic time-change application of Brownian independent increments and covariance; Lesson 2 retains the integrand-domain diagnosis where it belongs.
2. **Lesson 6 Problems 7 and 11:** merged the tail/infinite-mean calculation into the Brownian first-passage problem and removed the repeated prompt. The corresponding duplicate solution section was removed.
3. **Lesson 7 Problems 4 and 11:** removed the repeated Novikov-logic question; the retained question tests the sufficient-versus-necessary distinction. The solution audit was aligned.
4. **Lesson 8 Problems 2 and 6:** replaced the second worked incomplete-market construction with a rank/null-space proof. It now derives the local family of strictly positive EMMs when payoff rank is below the number of states, and connects full rank to completeness and uniqueness. The solution audit contains the independent proof.\n5. **Lesson 8 Problem 7 vs Problem 6:** removed the near-tautological indicator-payoff proof that equal expectations on every state claim force equal probability vectors; Problem 6 already establishes the stronger rank/null-space uniqueness and completeness relationship. Problem 7 now computes a concrete robust price interval for a non-replicable claim in a three-state incomplete market.

The prompt changes and their matching solution-audit changes were committed together. No weak question was retained merely to meet a count.

### Cognitive-demand status — refreshed after prompt upgrades

All 82 retained prompts have now been reclassified by their **primary actual demand**, after the latest transfer/synthesis upgrades. A prompt receives one category only; secondary skills are not double-counted.

| Primary demand | Count | Share | Target |
|---|---:|---:|---:|
| Conceptual understanding (C) | 11 | 13.4% | 10% |
| Routine foundations (R) | 8 | 9.8% | 10% |
| Multi-step reasoning (M) | 18 | 22.0% | 25% |
| Unfamiliar applications (U) | 15 | 18.3% | 25% |
| Proofs and counterexamples (P) | 19 | 23.2% | 15% |
| Mixed advanced synthesis (A) | 11 | 13.4% | 15% |
| **Total** | **82** | **100%** | **100%** |

The ledger below records the primary classification for each problem number, in lesson order. These labels describe the work demanded by the current prompt, not the original author labels.

| Lesson | Primary-demand codes by problem number |
|---|---|
| 1 | P, M, U, M, U |
| 2 | P, M, U, U, P, P |
| 3 | M, M, U, U, M, P, P |
| 4 | R, C, R, P, M, A, P, P, M, C |
| 5 | R, C, M, M, M, R, P, P, U, P, U |
| 6 | C, P, R, R, C, C, M, P, P, U |
| 7 | M, M, U, C, R, M, P, C, A, A, C |
| 8 | P, M, U, U, M, P, U, C, A, M, A, U |
| 9 | R, C, U, P, A, A, A, A, A, A |

**What changed in the bank:** the previous routine OU stability item became a stationary-law bias and experiment-design synthesis; the heat-equation item now derives the full centred advection–diffusion stability region; the Feynman–Kac item requires a localized proof and a valid expectation-limit condition; the OU lesson derives transition kernels and strict stationarity; the OU–CIR comparison matches moments before distinguishing laws; and Girsanov/numeraire/numerical-method prompts now require matrix range conditions, Bayes calculations, cost scaling and statistically defensible convergence diagnostics. Lesson 2 gained a constrained-noise calibration design problem; Lesson 3 now includes correlated relative-price dynamics and general linear-transform covariance geometry.

**Remaining distribution gap:** unfamiliar applications remain below target (18.3% versus 25%), and proof/counterexample prompts remain above target (23.2% versus 15%). Mixed advanced synthesis is close to target (13.4% versus 15%). This is a real content gap, not a reason to relabel prompts. The next pass should identify genuinely new transfer contexts that follow from taught material, and replace redundant theorem-proof repetitions where they do not add a distinct skill. Do not add filler or alter labels merely to match percentages.

### Verification boundary

The nine lesson checkpoint-solution audit documents contain worked derivations for the retained exercises. Their existence establishes solution coverage, not full independent verification under the Mathematics Content Standard. Before publication, each retained answer still needs a genuinely separate check where appropriate (alternative derivation, exact calculation, exhaustive finite-case check or independent numerical experiment), and theorem statements need primary-source verification. Do not describe the whole bank as independently certified.

## 4. Duplication and ownership review

- The new subject adds the general stochastic-calculus theory missing between existing Probability foundations and applied Quant Trading lessons.
- Existing Probability Brownian motion, measure foundations, conditional expectation and discrete-time martingales remain prerequisite owners.
- The six-lesson Quant Trading Stochastic Processes course remains the applied owner for random walks, Markov chains, Poisson arrivals, diffusion interpretation, stationarity and simulation.
- Quant Trading Options & Derivatives retains instrument-specific pricing, hedging and binomial replication applications.
- Lesson 8's current finite-state theorem is mathematical foundation, not a return to the removed applied binomial pricing lesson.
- No evidence in the reviewed draft set justifies creating a parallel Probability course or moving finance-specific applications into this academic subject.

## 5. Overall readiness decision

| Area | Decision |
|---|---|
| Nine-lesson logical progression | Pass, with explicit local prerequisites retained |
| Scope boundaries with existing courses | Pass |
| Checkpoint-solution coverage | Derivations exist for all lessons; second-method verification remains open |
| CIR boundary derivation | Improved in this PR; specialist-source verification remains |
| Generator/forward-equation prerequisite bridge | Corrected in this PR; retain source/regularity review |
| SDE theorem and Yamada–Watanabe source precision | Criterion hypotheses made explicit; exact primary-edition theorem numbering and broader classification remain open |
| Optional-sampling hypothesis precision | Corrected in this PR |
| Continuous-time FTAP theorem specification | Admissibility, NFLVR topology and sigma-/local-martingale distinction now stated and source-anchored; full proof remains out of scope |
| Numerical convergence/Feynman–Kac theorem precision | Significantly tightened in this PR; final primary-copy and solution-verification checks remain |
| Problem-bank quality and demand balance | Duplicate prompts removed; several transfer/synthesis problems upgraded; all 82 retained prompts reclassified; unfamiliar-application gap remains |

**Decision:** retain the nine-unit architecture and continue technical corrections. Do not register or publish the subject yet. The next pass should strengthen unfamiliar applications without padding, complete the primary-source checks for Lessons 4, 5, 8 and 9, and finish second-method solution verification. No taxonomy, learner route, assessment registration, progress record or production deployment is authorized by this review.


## 7. Additional independent checks completed on 2026-12-26

Two checkpoint-solution audits now contain independent calculations beyond the original direct derivations:

- **Lesson 3, multidimensional Itô correction:** for \(a=\begin{psmallmatrix}4&1\\1&1\end{psmallmatrix}\) and \(f(x,y)=x^2y\), the direct Hessian contraction and a Cholesky/diffusion-direction decomposition both give \(4y+2x\). The covariance matrix is positive definite, and the two methods independently confirm the off-diagonal contribution is \(2x\).
- **Lesson 9, Euler–Maruyama applied to GBM:** the one-step probability of a negative multiplier is derived exactly as a Gaussian tail. Independence across uniform-grid increments gives the finite-horizon probability \(1-(1-p_h)^{T/h}\). Mills' ratio shows this probability tends to zero as \(h\downarrow0\) on a fixed horizon, even though it is strictly positive on every fixed finite grid. This separates a finite-step positivity defect from the scheme's convergence-rate claim.

These additions do not change the checkpoint count or its category labels. They strengthen two existing solution audits; they do not constitute a complete independent verification of every theorem or checkpoint in the course.


## Lesson 6 redundancy correction (2026-12-26)

- Removed former Lesson 6 Problem 11 because its localization-versus-uniform-integrability comparison duplicated the work already required by Problem 9: identify the steps needed to pass from stopped martingales to a true-martingale conclusion, including the limiting-integrability justification.
- Removed the matching worked-solution section. The distinction itself remains taught in the lesson exposition and is still exercised by Problems 8–9 and the Brownian first-passage counterexample; no unique learning objective was lost.
- Preserved Lesson 4 Problems 2 and 10: the former tests definitions (strong/weak solutions and pathwise/law uniqueness), while the latter tests the Yamada–Watanabe implication from weak existence plus pathwise uniqueness. They are related but not duplicate.
- Lesson 6 now has 10 retained prompts; the course total is 82. Reclassified distribution: C 11 (13.4%), R 8 (9.8%), M 19 (23.2%), U 14 (17.1%), P 19 (23.2%), A 11 (13.4%). One-decimal shares may sum to 100.1% because of rounding.
- No replacement prompt was added: removing a redundant item is preferable to padding the bank. No lesson registration, route, learner progress, assessment bank, merge, rebase or deployment was changed.


### Lesson 2 transfer upgrade — constrained-noise calibration (2026-12-26)

- Replaced the algebraic approximation-rate checkpoint with a constrained design problem: minimize the variance of a deterministic Brownian-noise integral subject to multiple linear calibration-response constraints.
- The independently derived solution uses the Itô isometry to identify the objective as the squared \\(L^2\\) norm, solves the Gram system \\(G\\lambda=c\\), proves global optimality and uniqueness by orthogonal decomposition, and gives the minimum variance \\(c^TG^{-1}c\\).
- The solution also treats linearly dependent response templates: feasibility is equivalent to \\(c\\in\\operatorname{Range}(G)\\), and the Moore–Penrose inverse gives the unique minimum-norm profile even when coefficient representations are non-unique.
- Lesson 2 remains at six prompts and the course total remains 82. Problem 3 remains classified as unfamiliar application; no demand count changes. This is a replacement, not a seventh prompt.

### Lesson 3 checkpoint alignment and transfer upgrade (2026-12-26)

- Corrected a stale solution-audit mismatch: the current Lesson 3 Problem 4 asks for arbitrary linear transforms of correlated Brownian drivers, while the audit still solved an earlier two-factor special case. The solution now derives both marginal quadratic variations, the full cross-variation, the exact zero-cross-variation condition, and the joint-Gaussian independence conclusion after normalization.
- Replaced Lesson 3 Problem 3's log-GBM exercise, which substantially duplicated Lesson 4's GBM derivation, with an unfamiliar relative-price problem for two correlated geometric Brownian motions.
- Independently derived the log-ratio drift and variance, the degenerate-variance case, the ratio SDE and the exact true-martingale condition. The solution explicitly distinguishes zero log drift from zero ratio drift because exponentiation contributes the variance correction.
- Lesson 3 remains at seven prompts and the course remains at 82. The demand ledger changes Problem 3 from multi-step reasoning to unfamiliar application; aggregate counts are now M 18 (22.0%) and U 15 (18.3%). This is a replacement, not an added prompt.
- No learner-facing route, registration, assessment bank, progress record, merge, rebase or deployment was changed.

### Lesson 4 counterexample precision pass (2026-12-26)

- Tightened Problem 7 so it no longer reuses the \(x'=x^2\) explosion example already used in Problem 4. Problem 4 remains the local-Lipschitz/non-explosion distinction; Problem 7 now isolates continuity-versus-uniqueness.
- Replaced the generic continuity prompt with an explicit family of delayed solutions for \(dX_t=\sqrt{|X_t|}\,dt\), \(X_0=0\). The worked audit verifies each path directly in the integral equation and shows that the coefficient is continuous but not locally Lipschitz at zero.
- This preserves the distinct learning objective and classification (P), leaves Lesson 4 at ten prompts and the course at 82, and does not change aggregate demand counts.
- No lesson registration, route, learner progress, assessment bank, merge, rebase or deployment was changed.

### Lesson 5 checkpoint-audit alignment (2026-12-26)

- Found and corrected a coverage mismatch: the Lesson 5 draft contained eleven checkpoints, while the solution audit ended at Problem 10.
- Replaced the stale Problem 9 solution with the actual matched-moment OU–CIR derivation: \(\eta^2=\theta\sigma^2\), common mean/variance parameterisation, distinct support and skewness, and the CIR Feller threshold expressed as \(v\leq m^2\) versus \(v>m^2\).
- Added the missing Problem 11 solution. Monotonicity gives the exact calibration-box extrema \(\nu_{\min}=7/9\) and \(\nu_{\max}=44/25\), proving that the specified uncertainty box contains both attainable and unattainable zero-boundary regimes. Equality is correctly assigned to the unattainable case.
- The Lesson 5 draft remains at eleven prompts; course total remains 82. The existing ledger classifications are unchanged. This closes a solution-coverage gap; it does not by itself constitute a separate second-method verification of every CIR theorem.
- No learner registration, route, progress, assessment bank, merge, rebase or deployment was changed.

### Lesson 6 solution-audit synchronization (2026-12-26)

- The Lesson 6 draft has ten retained checkpoints, but the worked-solution audit still contained the removed Problems 11 and 12. Deleted those stale duplicate solution sections; the first-passage tail calculation remains inside Problem 7, and the localization/UI distinction remains in Problem 9 and the lesson exposition.
- Tightened the Problem 6 solution to the finite-horizon optional-sampling statement actually specified by the lesson: right-continuous true martingale, integrable terminal value, bounded stopping times, and the uniform-integrability argument from conditional expectations of \(M_T\).
- Lesson 6 remains at ten prompts; the course remains at 82. No demand labels or aggregate counts change.
- This corrects solution-audit synchronization and theorem hypotheses; it does not claim a separate second-method verification of every martingale result.

### Lesson 7 checkpoint-audit synchronization (2026-12-26)

- The current Lesson 7 draft has eleven prompts, while the solution audit still reflected the earlier twelve-prompt bank: the removed Novikov-logic duplicate remained, and the current vector drift-targeting prompt was still solved only in its scalar form.
- Removed the stale duplicate solution, replaced the scalar drift-targeting solution with the matrix range condition and Moore–Penrose/null-space family, and aligned the measure-interpretation solution to current Problem 11.
- Refreshed the audit's per-lesson coverage record to the current retained counts: 5, 6, 7, 10, 11, 10, 11, 12 and 10 (82 total). These counts indicate prompt/solution coverage, not universal second-method certification.
- Lesson 7 remains at eleven prompts; no category labels or course totals change. No learner registration, route, progress, assessment bank, merge, rebase or deployment was changed.

### Lesson 8 prompt/solution alignment correction (2026-12-26)

- Reconciliation found the lesson draft had not received the earlier intended Problem 7 replacement: it still contained the near-tautological “agreement on every payoff” uniqueness proof, while the separate solution audit had already moved the robust three-state price-interval solution into Problem 7.
- Replaced the stale draft Problem 7 with the audited robust price-interval application, and restored the distinct “completeness is relative to a claim space” checkpoint as Problem 12, matching the solution audit's scope.
- Lesson 8 remains at twelve prompts and the course remains at 82. This is a prompt/solution numbering alignment, not an addition; no demand classification changes.
- No learner registration, route, progress, assessment bank, merge, rebase or deployment was changed.



## Deeper mathematical verification pass — Lessons 4–9 (2026-12-26)

This pass independently rechecked representative derivations and theorem interfaces in the current lesson drafts and their solution audits. It is an algebraic/structural verification pass, not a substitute for checking every theorem against the final selected primary-source editions.

### Checks that passed

- **Lesson 4 — SDE solution concepts:** the delayed family for (dX_t=\sqrt{|X_t|}\,dt), (X_0=0), satisfies the integral equation; the Yamada–Watanabe modulus integral has the stated threshold; the OU integrating-factor solution and transition variance are consistent. The lesson correctly treats failure of a sufficient uniqueness test as inconclusive.
- **Lesson 5 — CIR:** recomputed the scale and speed asymptotics at zero for (\nu=2\kappa\theta/\sigma^2). The accessibility integral is finite for (0<\nu<1); the scale divergence makes zero inaccessible for (\nu\ge1), including equality; the (\nu=0) speed mass is divergent and the absorbing zero state is treated separately. Rechecked Gamma shape/rate normalisation, moments, integrable density singularity, matched OU–CIR variance condition (\eta^2=\theta\sigma^2), and the robust calibration extrema (7/9) and (44/25).
- **Lesson 7 — Girsanov:** rederived the scalar and vector drift signs from the density convention (\mathcal E(-\int\theta^\top dW)); checked the range condition and pseudoinverse/null-space family for vector drift targeting. The distinction between a true-martingale density and a positive local martingale, and between finite-horizon equivalence and an infinite-horizon extension, is correctly maintained.
- **Lesson 8 — martingale pricing:** independently solved the three-state EMM constraints, obtaining (1/6<q_3<1/2) and the strict no-arbitrage price interval (10/7<V_0<40/21). The endpoints are not attained by equivalent measures. The affine-payoff test proves non-replicability. The rank/null-space argument correctly uses the cash column to force perturbations to sum to zero; full row rank spans the full finite-state claim space. The NFLVR statement keeps the sigma-martingale general theorem distinct from the locally bounded ELMM specialization.
- **Lesson 9 — numerical methods:** recomputed the OU Euler invariant variance (V_h=\eta^2/(2\kappa-\kappa^2h)), its leading bias (\eta^2h/4+O(h^2)), and the exact centred advection–diffusion stability region (c^2\le2r,\ 0<r\le1/2). The weak-bias/Monte-Carlo balance gives the stated baseline cost (O(\varepsilon^{-3})). The Feynman–Kac argument correctly separates stopped martingale identities from the uniform-integrability/dominating condition needed to pass to the terminal expectation.

### Audit metadata corrected

- Lesson 5 solution-audit header now says **eleven retained checkpoints**, matching the current lesson draft and the eleven solution sections.
- Lesson 7 solution-audit header now says **eleven retained checkpoints**, matching the current lesson draft and its eleven retained solution sections. Older twelve-prompt counts in historical notes refer to the pre-deduplication version and are not current coverage.

### Remaining publication gates

1. The CIR existence/non-negative strong-solution and Feller boundary statements are now checked against Mendoza-Arriaga–Linetsky (2014), Example 2.1; the lesson independently derives the scale/speed integrals, including the entrance test at equality. Final selected-textbook page alignment is still desirable, but the mathematical boundary derivation and CIR-specific source check are recorded.
2. Yamada–Watanabe (1971), original Theorem 1, has now been checked directly; Lesson 4's scalar Lipschitz-drift criterion matches its stated diffusion/drift modulus hypotheses. The general global-Lipschitz existence theorem still needs final edition-specific page alignment.
3. The Delbaen–Schachermayer (1998) Main Theorem 1.1 and its general sigma-martingale versus locally bounded local-martingale distinction have been checked directly. Still verify the exact theorem number/page and admissibility convention in the selected 1994 locally bounded source copy.
4. The Kloeden–Platen corrected-printing Euler and Milstein conditions were checked directly (Theorems 10.2.2 and 10.3.5), including the derived scalar coefficient \(\sigma\sigma'\). Vaes Proposition 3 and Theorem 4 were also checked directly: smooth periodic drift, diffusion and test function on the one-dimensional torus, with \(\sigma(x)\ge c>0\), imply the stated terminal weak-error bound \(O(h)\). Lesson 9 now matches the source's exact ellipticity condition and keeps the real-line and nonsmooth-payoff caveats.
5. Independently check every retained solution by a second method where appropriate; the representative checks above do not certify all 82 answers.
6. Reconcile the PR branch with current main before any merge decision. The latest GitHub metadata snapshot now reports the PR as mergeable; this status is transient and does not authorize a rebase or merge.

No taxonomy registration, route, learner-facing publication, assessment migration, learner-progress change, merge, rebase, or production deployment occurred.


### Direct source-to-hypothesis check — Milstein (2026-12-26)

The selected Kloeden–Platen corrected printing was inspected directly. The specific Milstein result is Theorem 10.3.5 (not merely a generic smooth-coefficient slogan): its coefficient conditions include the drift, diffusion, and the derived diffusion-direction coefficient (L^1\sigma=\sigma\sigma'), with Lipschitz and growth controls, as well as time-regularity controls. In the autonomous scalar lesson setting, the time-regularity requirements are automatic. The draft now states the derived-coefficient condition explicitly, and the Lesson 9 solution audit records the theorem mapping. The broader Theorem 10.6.3 remains the general strong Itô–Taylor framework.

This check found and corrected an assumption gap in the previous draft wording. It does not certify the weak-order theorem or all retained checkpoint solutions; those remain separate publication gates.


### Direct source verification — FTAP and weak-order Euler theorem (2026-12-26)

- **Continuous-time FTAP:** Delbaen–Schachermayer (1998), Main Theorem 1.1, was inspected directly. It gives NFLVR iff an equivalent sigma-martingale measure exists for the general semimartingale model; its introduction explicitly says the earlier DS94 theorem gives an equivalent local-martingale measure when the price process is locally bounded. Its Section 2.3 supplies a counterexample showing why the general sigma-martingale formulation is needed. The 1994 article's bibliographic record is *Mathematische Annalen* 300(2) (1994), 463–520. The full 1994 text was not directly available in this source pass, so an exact theorem number/page is not asserted.
- **Admissibility:** the cited convention is predictable \(S\)-integrability, \(H_0=0\), strict lower bound \((H\cdot S)_t>-a\), and an almost-sure terminal gain. The union over finite \(a\) is unchanged if a non-strict lower bound is used, by increasing \(a\). Lesson 8 and its solution audit now use the source convention explicitly.
- **Weak Euler order:** Vaes Proposition 3 assumes smooth periodic \(b,\sigma,f\) on the one-dimensional torus and \(\sigma(x)\ge c>0\); Theorem 4 proves a terminal-expectation weak-error bound \(C h\). Remark 3 limits that theorem to the torus and separately states real-line sufficient conditions \(b,\sigma\in C_b^4\), \(f\in C_p^4\), with additional PDE regularity work. Lesson 9 now states the exact torus condition and does not extrapolate the result to arbitrary real-line SDEs or nonsmooth payoffs.

These source checks close the previously listed FTAP-formulation and compact-state weak-order checks at the stated scope. They do not certify all 82 checkpoint solutions or the remaining SDE/CIR source gates.


### CIR and Yamada–Watanabe source verification (2026-12-26)

- Directly checked Mendoza-Arriaga and Linetsky (2014), *The Annals of Applied Probability* 24(2), Example 2.1. It states unique strong solvability for the standard CIR parameter range, identifies the square-root coefficient's Yamada–Watanabe condition, uses the one-dimensional comparison theorem for non-negativity, and gives the Feller threshold: zero is entrance/unattainable from an interior start when \(2\kappa\theta\ge\sigma^2\), and instantaneously reflecting/attainable below it.
- Lesson 5 now separates the logical roles: the square-root modulus plus Lipschitz drift gives pathwise uniqueness; weak existence plus the Yamada–Watanabe principle supplies a strong solution; comparison with the zero solution of the \(\theta=0\) equation establishes non-negativity.
- Directly checked Yamada and Watanabe (1971), Theorem 1, pp. 164–165. The scalar Lesson 4 criterion is a specialization of the original theorem's concave drift-modulus and diffusion-modulus assumptions. The \(\alpha\ge1/2\) conclusion for \(|x|^\alpha\) is retained; below that threshold the criterion is inconclusive, not a proof of non-uniqueness.
- The scale/speed derivation and boundary-extension convention remain explicitly recorded in Lesson 5 and its checkpoint audit. These source checks do not constitute second-method certification of every checkpoint answer.


### Independent CIR boundary-threshold cross-check (2026-12-26)

- Added a second derivation to the Lesson 5 solution audit by transforming the CIR process into a squared-Bessel process under a deterministic time change:
  \[
  Z_t=\frac{4}{\sigma^2}e^{\kappa t}X_t,\qquad
  u(t)=\frac{e^{\kappa t}-1}{\kappa},\qquad
  dY_u=\delta\,du+2\sqrt{Y_u}\,dB_u,\quad
  \delta=\frac{4\kappa\theta}{\sigma^2}=2\nu.
  \]
- The squared-Bessel boundary regimes independently reproduce the CIR threshold: \(\delta\ge2\) (equivalently \(\nu\ge1\)) is unattainable/entrance; \(0<\delta<2\) is attainable/instantaneously reflecting; \(\delta=0\) is absorbing.
- This is a second-method threshold check. The lesson's primary boundary classification remains the explicit scale/speed calculation, and the CIR-specific peer-reviewed source remains the cross-check for the boundary extension.


### Global-Lipschitz SDE theorem cross-check (2026-12-26)

- Cross-checked Lesson 4's finite-horizon strong-existence theorem against Glasserman, *Monte Carlo Methods in Financial Engineering*, Appendix B, Theorem B.2.1.
- The source states the expected sufficient hypotheses: square-integrable initial data, global Lipschitz coefficients and linear growth uniformly over the horizon; it concludes strong existence, pathwise uniqueness and finite second moments, and points to Karatzas–Shreve and Øksendal for proofs.
- Lesson 4's scalar time-measurable formulation includes the corresponding initial-condition/Brownian independence and moment assumptions. This is an independent textbook cross-check; exact K&S/Øksendal edition/page pinning remains separate.


### Direct Girsanov source verification (2026-12-26)

Karatzas–Shreve, *Brownian Motion and Stochastic Calculus*, corrected 2nd ed., §3.5, was checked directly. Theorem 5.1 (pp. 191–193) assumes the stochastic exponential is a martingale; Corollary 5.2 gives the progressively measurable formulation; Corollary 5.13 (p. 199) gives Novikov's sufficient condition. The source's density and Brownian-shift signs match Lesson 7 after setting its integrand \(X=-\theta\). It also explicitly warns that consistent finite-horizon measures need not extend to a single measure on the full sigma-field. Lesson 7 and its solution audit now record this source mapping; the true-martingale, positivity/equivalence and finite/infinite-horizon distinctions remain explicit.


### Independent CIR invariant-law verification (2026-12-26)

- The stationary Fokker–Planck/zero-current calculation in Lesson 5 gives the Gamma candidate with shape \(\nu=2\kappa\theta/\sigma^2\) and rate \(\beta=2\kappa/\sigma^2\).
- Added a second verification through the affine backward equation: the transition Laplace transform is
  \[
  E_x[e^{-uX_t}]
  =D_t(u)^{-\nu}\exp\!\left(-\frac{xue^{-\kappa t}}{D_t(u)}\right),
  \quad D_t(u)=1+\frac{\sigma^2u}{2\kappa}(1-e^{-\kappa t}).
  \]
- Averaging this transform over the candidate Gamma initial law returns \((1+u/\beta)^{-\nu}\), exactly its initial Laplace transform. Thus the transition semigroup preserves the candidate law; it is not merely a formal stationary PDE solution. The \(\theta=0\) absorbing case remains separate.
- The derivation is now in the Lesson 5 exposition and its checkpoint audit.

### Independent linear-SDE verification — Lesson 4 Problem 9 (2026-12-26)

- Added a reverse-direction check of the affine linear-SDE solution using Itô's formula for the inverse fundamental solution and the product \(\Phi_t^{-1}X_t\).
- The direct calculation cancels the state-dependent drift and recovers \(d(\Phi^{-1}X)=\Phi^{-1}(c-bd)dt+d\Phi^{-1}dW\), independently confirming the solution formula and the \(-bd\) covariation correction.
- This verifies the specific variation-of-constants checkpoint by a second algebraic route. It does not constitute second-method verification of all ten Lesson 4 checkpoints or all 82 course checkpoints.
- The audit remains internal and documentation-only; no learner-facing registration, route, assessment, progress record, merge, rebase or deployment occurred.

### Independent incomplete-market price-bound verification — Lesson 8 Problem 7 (2026-12-26)

- Added a second solution route using finite-state subhedging/superhedging duality for the three-state claim.
- The affine subhedge \(10u-9\) has terminal values \((-1,1,4)\) and initial cost \(10/7\); the affine superhedge \(8u-6.4\) has values \((0,1.6,4)\) and initial cost \(40/21\).
- Taking expectations under any EMM with \(E_q[u]=1.05\) bounds the claim price by these costs. Each bound is sharp only at a limiting measure that assigns zero probability to one state, so equivalence leaves the open interval \((10/7,40/21)\).
- This independently verifies the direct EMM parameterisation and its endpoint interpretation. It does not certify every Lesson 8 checkpoint or the full continuous-time FTAP proof.
- All work remains internal documentation; no learner-facing registration, route, assessment, progress record, merge, rebase or deployment occurred.


### Independent finite-state claim-space verification — Lesson 8 Problem 12

- Constructed a three-state one-period market with attainable space \(\mathcal A=\operatorname{span}\{(1,1,1),(1/2,1,3/2)\}\). It is complete for the restricted claim space \(\mathcal C=\mathcal A\), but the payoff \((0,1,0)\) is not attainable in the full \(\mathbb R^3\) claim space.
- Solved the EMM constraints independently: \(q=(t,1-2t,t)\), \(0<t<1/2\). Multiple EMMs agree on every attainable affine payoff, while differing on non-attainable state claims.
- The payoff-space/orthogonal-complement argument independently explains why uniqueness of the EMM is equivalent to completeness only for the full finite-state claim space under the stated full-support assumptions. This verifies the scope distinction in Problem 12; it does not prove the continuous-time FTAP or certify all Lesson 8 checkpoints.


### Independent Yamada–Watanabe implication check — Lesson 4 Problem 10

- Tightened the prompt to fix the initial law and require the standard weak-solution compatibility assumptions.
- Independently checked the conclusion by conditionally coupling two solution paths over the same Brownian driver. Pathwise uniqueness forces the conditional law given the driver to be Dirac, yielding a strong measurable solution; coupling two weak solution laws over the same input then gives uniqueness in law.
- The argument explicitly records why compatibility is needed to preserve the Brownian property in the joint filtration, and how a random initial input must be included in the conditioning. This verifies the theorem's two-part conclusion for the stated framework; it does not replace the primary theorem citation.


### Independent Brownian first-passage check — Lesson 6 Problem 6

- Re-derived the infinite mean of the level-hitting time using its Laplace transform, obtained from the Brownian boundary-value problem: \(E[e^{-\lambda\tau_a}]=e^{-a\sqrt{2\lambda}}\).
- Monotone convergence applied to \((1-e^{-\lambda\tau_a})/\lambda\) gives \(E[\tau_a]=\infty\), independently of integrating the reflection-principle survival tail. The calculation also distinguishes almost-sure finiteness from finite expectation.


### Lesson 3 Problem 3 audit alignment and independent quotient-rule check

- Reconciled the solution audit with the current correlated-relative-price prompt. The former single-GBM logarithm solution was stale and has been replaced by the log-ratio law, degenerate-variance case, ratio SDE and exact finite-horizon true-martingale condition.
- Independently derived the ratio SDE using the reciprocal process and Itô's product rule. The cross-variation \(d[S^1,(S^2)^{-1}]=-\rho\sigma_1\sigma_2 Zdt\) reproduces the drift \(\mu_1-\mu_2+\sigma_2^2-\rho\sigma_1\sigma_2\), confirming the log-ratio derivation.
- The audit now matches the current prompt and has two derivations of the ratio dynamics. This verifies Problem 3, not every Lesson 3 checkpoint.


### Independent second-method check — Lesson 2 calibration problem (2026-12-26)

- Re-derived the minimum-noise calibration solution by Hilbert-space Lagrange multipliers/KKT stationarity, independently of the existing orthogonal-projection perturbation proof.
- Stationarity gives \(h=F\lambda\), the constraints give \(G\lambda=c\), and strict convexity on the affine feasible set proves the unique global minimum. The Moore–Penrose form and feasibility condition \(c\in\operatorname{Range}(G)\) are confirmed for dependent templates.
- This independently verifies Lesson 2 Problem 3 only; it is not a second-method certification of the other Lesson 2 checkpoints or all 82 course checkpoints.

### Independent second-method check — Lesson 2 Problem 4 (2026-12-26)

- Re-derived joint Gaussianity of deterministic Brownian integrals using simultaneous deterministic step approximations and finite-dimensional characteristic functions, rather than the existing scalar linear-combination/Cramér–Wold argument.
- The approximating integral vector is Gaussian with covariance matrix equal to the step-function Gram matrix. Itô-isometry convergence gives convergence in probability; the Gram matrices converge by (L^2) inner-product continuity. The limiting characteristic function is therefore \(\exp(-\tfrac12u^TGu)\).
- This independently confirms the Gram covariance formula, the two-component zero-covariance/independence equivalence, and singular-Gram degeneracy. It verifies Lesson 2 Problem 4 only; it does not certify the other Lesson 2 answers or all 82 checkpoints.

### Independent second-method check — Lesson 2 Problem 6 (2026-12-26)

- Verified the covariance identity directly for elementary predictable integrands by expanding the two finite stochastic sums. Off-diagonal terms vanish by conditioning on the left endpoint of the later Brownian increment; diagonal terms give \(\Delta t_i\,E[H_iG_i]\).
- Extended the identity to the completed predictable \(L^2(dt\times dP)\) space using separate \(L^1\)-product convergence estimates on the stochastic-integral side and integrand side.
- This is independent of the existing polarization proof and explicitly justifies the limiting products. It verifies Lesson 2 Problem 6 only.
