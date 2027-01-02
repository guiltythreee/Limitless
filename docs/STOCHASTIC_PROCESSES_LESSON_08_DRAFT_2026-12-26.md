# Stochastic Processes — Lesson 8 Draft
## Martingale Pricing Foundations

> **Status:** Research draft for technical review. This file is not registered in the course catalogue, routed, published, or learner-facing.

## 1. From a model of prices to a pricing measure

Consider a market on a filtered probability space $(\Omega,\mathcal F,(\mathcal F_t)_{0\leq t\leq T},P)$. The measure $P$ describes the model's physical probabilities. It is not automatically the measure used to express prices as conditional expectations.

Let $B_t>0$ be a traded numeraire, often a money-market account, and let $S_t^i$ be the prices of traded assets. Define discounted prices
\[
\widetilde S_t^i=\frac{S_t^i}{B_t}.
\]
A probability measure $Q$ equivalent to $P$ is an **equivalent martingale measure (EMM)** for this numeraire if every discounted traded asset price is a $Q$-martingale (or, in general continuous-time models, satisfies the appropriate local-martingale condition).

Equivalence matters: $P$ and $Q$ agree on which events are impossible. A measure that assigns zero probability to an event that had positive $P$-probability is not an equivalent pricing measure.

The numeraire must be strictly positive, and the choice of numeraire is part of the statement. Changing the numeraire changes the discounted price processes and the associated measure; it does not change the underlying economic cash flows.

## 2. The conditional-expectation pricing rule

Suppose a claim pays $H$ at time $T$. If it is attainable by a self-financing strategy with discounted wealth process $\widetilde V$, and the discounted wealth is a true $Q$-martingale, then
\[
\widetilde V_t=E_Q\!\left[\frac{H}{B_T}\middle|\mathcal F_t\right].
\]
Equivalently, in currency units,
\[
V_t=B_tE_Q\!\left[\frac{H}{B_T}\middle|\mathcal F_t\right].
\]
If $B_t=e^{rt}$ for a constant continuously compounded rate $r$, this becomes
\[
V_t=e^{-r(T-t)}E_Q[H\mid\mathcal F_t].
\]

The martingale property gives the conditional-expectation identity. The crucial economic step is attainability: a replicating strategy fixes the claim's price in an arbitrage-free market. For a non-attainable claim in an incomplete market, equivalent martingale measures can give different expectations. No unique price follows from the martingale condition alone.

Do not silently replace “local martingale” by “true martingale.” A local martingale need not preserve expectations. For a pricing identity based on conditional expectation, the required integrability/class-D or true-martingale condition must be justified for the wealth process or the relevant stopped/replication argument.

## 3. One-period finite-state model: the basic theorem

Let the time-0 price vector be $S_0\in\mathbb R^d$, and let $S_1(\omega)$ be the time-1 vector in a finite state space $\{\omega_1,\ldots,\omega_n\}$. Assume every state has positive physical probability. A portfolio $h\in\mathbb R^d$ has initial cost $h^\top S_0$ and terminal value $h^\top S_1(\omega_j)$ in state $j$. Assume the cash numeraire is traded and included in the price vector, with price and terminal payoff both equal to one.

A zero-cost arbitrage is a portfolio with $h^\top S_0=0$, terminal value nonnegative in every state, and strictly positive in at least one state. In this finite one-period setting, absence of arbitrage is equivalent to existence of strictly positive state probabilities $q_j>0$, $\sum_jq_j=1$, satisfying
\[
S_0=\sum_{j=1}^nq_jS_1(\omega_j)=E_Q[S_1].
\]
This is the finite-state martingale-measure criterion when the numeraire is one. With a nontrivial numeraire, apply the same statement to discounted prices.

The strict positivity of every $q_j$ corresponds to equivalence with the physical measure in this full-support finite model. A merely nonnegative vector of weights may omit states and is not enough for equivalence.

### Why the criterion is plausible

If such a strictly positive $Q$ exists, a zero-cost portfolio has
\[
E_Q[h^\top S_1]=h^\top E_Q[S_1]=h^\top S_0=0.
\]
A nonnegative random variable with zero expectation under a measure assigning positive probability to every state must be zero in every state. Thus no arbitrage is possible.

Conversely, in a finite-dimensional finite-state model, a separating-hyperplane argument applied to the attainable payoff space and the nonnegative orthant produces strictly positive state-price weights when the model is arbitrage-free. Normalizing those weights gives the probability vector $q$. This converse is a finite-dimensional separation result; it should not be generalized to arbitrary continuous-time models without the appropriate functional-analytic hypotheses.

## 4. Worked example: a three-state incomplete market

Take three states, cash, and one risky asset with
\[
S_0=1,\qquad S_1=(1/2,1,3/2).
\]
An EMM must satisfy
\[
q_1+q_2+q_3=1,\qquad
\frac12q_1+q_2+\frac32q_3=1,\qquad q_j>0.
\]
Subtracting the first equation from the second gives \(q_1=q_3\). Thus
\[
(q_1,q_2,q_3)=(a,1-2a,a),\qquad 0<a<1/2.
\]
There is a continuum of equivalent martingale measures. For the state-contingent payoff \(H=(1,0,0)\),
\[
E_Q[H]=q_1=a,
\]
so its EMM expectation is not unique. This is not a contradiction: the one risky payoff and cash do not span all three state-contingent payoffs. The example isolates incompleteness without repeating the binomial replication/pricing calculations already taught in Quant Trading.

## 5. Completeness and uniqueness

A market is **complete** if every contingent claim in the chosen claim space can be replicated by an admissible self-financing strategy. In a finite one-period model with $n$ states, completeness is a rank condition: the traded payoff vectors (including the numeraire/cash asset) must span the full $n$-dimensional state-contingent payoff space.

In the standard finite-state, finite-dimensional setting:
- No arbitrage is equivalent to existence of at least one strictly positive martingale measure.
- Completeness is equivalent to uniqueness of the equivalent martingale measure, when the claim space is all state-contingent payoffs and the usual full-support assumptions hold.

The logic is important. If every claim can be replicated, its price is fixed by the replicating strategy; distinct EMMs cannot disagree on the expectation of any payoff in the full claim space. Conversely, if the payoff span is not full, there is an unspanned direction; under the finite-dimensional hypotheses, the martingale-measure constraints leave room for multiple EMMs.

Do not state “one EMM implies completeness.” Existence gives no-arbitrage in this finite model; **uniqueness** is the completeness criterion. Nor should the finite-state rank argument be transplanted unchanged into continuous time, where admissibility, topology, and the claim space matter.

## 6. Continuous-time theorem: state the framework

For this theorem, take the time interval to be \([0,\infty)\), and let the discounted price vector \(S\) be an \(\mathbb R^d\)-valued semimartingale on a filtered probability space. Since stochastic gains depend on \(dS\), we may replace \(S\) by \(S-S_0\) and assume \(S_0=0\) without changing any gain process. A trading strategy is a predictable, \(S\)-integrable process \(H\) with \(H_0=0\). For \(a>0\), call \(H\) \(a\)-admissible when
\[
(H\cdot S)_t>-a\quad\text{for every }t\ge0,
\]
and the terminal limit \((H\cdot S)_\infty\) exists as a finite real-valued limit almost surely. Call \(H\) admissible if it is \(a\)-admissible for some finite \(a>0\). This strict lower-bound convention follows the cited Delbaen–Schachermayer formulation. Because the admissible class is the union over all finite \(a\), replacing \(>-a\) by \(\ge-a\) does not change that union: a process bounded below by \(-a\) is strictly above \(-(a+1)\).

Define the set of terminal gains and the bounded free-lunch cone by
\[
K=\{(H\cdot S)_\infty:H\text{ admissible}\},\qquad
C=(K-L_+^0)\cap L^\infty,
\]
where \(L_+^0\) denotes the almost-surely nonnegative finite random variables. In this formulation, **No Free Lunch with Vanishing Risk (NFLVR)** means
\[
\overline C^{\,\|\cdot\|_\infty}\cap L_+^\infty=\{0\}.
\]
The closure is in the \(L^\infty\)-norm topology; replacing it by an unspecified topology changes the theorem.

The Delbaen–Schachermayer fundamental theorem has two forms that must not be conflated:

- **General semimartingale form:** NFLVR is equivalent to existence of an equivalent probability measure \(Q\sim P\) under which \(S\) is a sigma-martingale.
- **Locally bounded specialization:** if \(S\) is locally bounded, the equivalent measure can be chosen so that \(S\) is a local martingale (an ELMM).

Without local boundedness, the general theorem cannot in full generality replace “sigma-martingale” by “local martingale.” The authors' 1998 paper gives an explicit example showing why this distinction matters.

These statements use an infinite-horizon terminal-gain convention. A finite-horizon version must specify its horizon, admissibility class and terminal-gain cone rather than silently transplanting the infinite-horizon definition.

The theorem is about the specified semimartingale and admissible strategy class. It does not by itself prove completeness or unique prices for every measurable payoff. Those conclusions require a specified claim space, attainability/replication conditions, and the corresponding second fundamental theorem hypotheses. In particular, an ELMM is generally a local martingale measure, not automatically a true martingale measure. A true-martingale expectation formula for a claim needs additional integrability and replication/admissibility arguments.

The discrete-time finite-state theorem is the best place to learn the geometry first. The continuous-time theorem is deeper and should be studied as a theorem about semimartingale models and admissible trading, not as a slogan.

## 7. How Girsanov connects to pricing

Lesson 7 established a measure change under which a drifted Brownian motion becomes Brownian. In a diffusion model, this can be used to construct a candidate measure under which discounted traded prices have zero drift. That is a construction technique, not a guarantee that the candidate measure is valid.

A correct workflow is:
1. Specify the numeraire and discount the traded prices.
2. Derive the drift that the discounted prices must have under the candidate measure.
3. Use a consistent Girsanov sign convention to identify the candidate density process.
4. Verify that the stochastic exponential is a true martingale on the horizon and is strictly positive when equivalence is required.
5. Check that each discounted asset is a local martingale under the new measure.
6. For a particular payoff, separately establish replication or explain why multiple measures may yield different expectations.

A formal drift cancellation without step 4 is not a proof of an EMM. Likewise, an EMM does not by itself prove market completeness or uniqueness of prices for every non-attainable claim.

## 8. Common reasoning failures

- **Confusing physical and pricing probabilities:** the EMM is constrained by traded prices; it is not generally the physical distribution.
- **Forgetting the numeraire:** the martingale condition applies to prices expressed in units of the chosen numeraire.
- **Treating local martingales as true martingales:** expectation identities require more than localization notation.
- **Claiming every claim has a unique price:** this requires attainability/completeness or another explicit pricing criterion.
- **Equating no-arbitrage with completeness:** no-arbitrage concerns existence of a pricing measure; completeness concerns uniqueness/replication under the stated framework.
- **Using an invalid density:** the candidate Radon–Nikodym derivative must have expectation one, and equivalence requires strict positivity.
- **Ignoring admissibility:** unrestricted trading strategies can admit pathological doubling constructions and invalidate naive arguments.

## 9. Checkpoint problems

1. **Derive the one-period criterion.** Prove that a strictly positive state-probability vector satisfying $S_0=E_Q[S_1]$ rules out zero-cost arbitrage in a finite full-support model. Identify exactly where strict positivity is used.
2. **Find all martingale measures.** For a one-period, three-state model with one risky asset and a cash numeraire, write the linear constraints on $(q_1,q_2,q_3)$. Show that when a strictly positive solution exists, the constraints generically leave a line segment of EMMs; explain why a singleton solution can occur only at the boundary (and then is not equivalent), and what additional independent traded payoffs are needed to pin down a unique strictly positive measure.
3. **Strict positivity matters.** Construct a two-state model with a nonnegative state-price vector that assigns zero weight to one state. Show how a payoff supported only in that omitted state can have zero expectation under the candidate measure, and explain why this does not rule out arbitrage under a full-support physical measure.
4. **Physical versus pricing probability.** In a one-period model let \(S_0=100\), the stock multipliers be \(u=1.2\) and \(d=0.9\), and the risk-free gross return be \(R=1.05\). The physical up probability is initially \(p=0.7\). Compute the EMM up probability, the no-arbitrage price of a digital claim paying \(10\) in the up state and \(0\) in the down state, and the physical expected payoff. Repeat the physical expectation when \(p\) changes to \(0.4\), holding all traded prices and contract terms fixed. Explain which quantities change, which do not, and why the discounted physical expected payoff is not generally the no-arbitrage price.
5. **Conditional pricing rule.** Starting from a self-financing replicating strategy whose discounted wealth is a true $Q$-martingale, derive $V_t=B_tE_Q[H/B_T\mid\mathcal F_t]$. State exactly where attainability and true-martingale integrability enter.
6. **Rank, null spaces and EMM uniqueness.** Let A be the state-by-asset payoff matrix, including the cash numeraire, and suppose a strictly positive EMM q exists. Prove that if rank(A)<n, where n is the number of states, then a nonzero vector in ker(A^T) generates a nearby distinct strictly positive EMM. Use a claim payoff not orthogonal to that vector to show that its EMM expectation is not unique. Explain why rank(A)=n gives uniqueness and completeness in the full finite-state claim space.
7. **Robust price interval in a three-state incomplete market.** A one-period market has a cash numeraire with gross return \(R=1.05\) and one risky asset whose gross-return multipliers in three states are \((0.8,1.0,1.3)\). A contingent claim pays \(H=(0,1,4)\) in those states. Characterize every equivalent martingale measure \(q=(q_1,q_2,q_3)\), including the strict-positivity restrictions. Derive the full interval of no-arbitrage time-zero prices for \(H\), discounting by \(R\). Determine whether the endpoints are attained by equivalent measures, and prove that the claim is not replicable by the cash and risky asset. Explain how this concrete interval illustrates the distinction between no-arbitrage and completeness.
8. **Local versus true martingale.** Explain why an ELMM does not automatically justify $\widetilde S_t=E_Q[\widetilde S_T\mid\mathcal F_t]$. State a sufficient condition that would justify the identity.
9. **Continuous-time FTAP hypotheses.** Let \(S\) be an \(\mathbb R^d\)-valued semimartingale on \([0,\infty)\); explain why one may take \(S_0=0\) without changing gains. For \(a>0\), define an \(a\)-admissible strategy \(H\) by predictability, \(S\)-integrability, \(H_0=0\), the strict lower bound \(H\cdot S>-a\) at all times, and a finite almost-sure terminal gain. Define the cone \(K\) of terminal gains and \(C=(K-L_+^0)\cap L^\infty\). State the NFLVR closure condition in the \(L^\infty\) norm. Then state the general semimartingale theorem and its locally bounded specialization. Explain why an equivalent sigma-martingale measure cannot be replaced by an equivalent local-martingale measure without the local-boundedness hypothesis, and why this theorem alone does not establish completeness for an unspecified claim space.
10. **Girsanov workflow.** A candidate density formally removes the drift of a discounted diffusion. List the independent checks still needed before calling it an EMM.
11. **Change of numeraire.** Let \(B\) be a strictly positive base numeraire with equivalent martingale measure \(Q^B\), and let \(N\) be another strictly positive traded numeraire. Assume \(N/B\) is a true \(Q^B\)-martingale. Derive the density process of the \(N\)-numeraire measure \(Q^N\) relative to \(Q^B\). Then use Bayes' formula to prove that \(S/N\) is a \(Q^N\)-martingale whenever \(S/B\) is a true \(Q^B\)-martingale. Identify exactly where strict positivity and the true-martingale assumptions are used, and explain why replacing them by local-martingale assumptions is not sufficient for this derivation.
12. **Completeness is relative to a claim space.** Explain why completeness must specify both a claim space and an admissible strategy class. Give a finite-state example of a market that is complete for a restricted claim space but incomplete for the full state-contingent claim space. Relate the full-space finite-state result to uniqueness of the equivalent martingale measure, and explain why uniqueness conclusions cannot be transferred unchanged to an unspecified or restricted claim space.

## 10. Prerequisites and scope

Prerequisites: conditional expectation, martingales and uniform integrability, Brownian motion, Itô integration/formula, SDEs, and the Girsanov theorem. Link to existing Probability lesson IDs rather than duplicating them.

This lesson introduces mathematical pricing foundations and theorem-level distinctions. Detailed option-pricing models, hedging practice, calibration, trading strategies, and interview applications remain in the Quant Trading course. Do not duplicate that applied course's existing Stochastic Processes lessons.

---

**Publication gate:** Independently verify the finite-state separation theorem and completeness equivalence, the semimartingale NFLVR theorem's exact hypotheses, all checkpoint solutions, and the distinction between local-martingale and true-martingale pricing identities before registering this lesson.
