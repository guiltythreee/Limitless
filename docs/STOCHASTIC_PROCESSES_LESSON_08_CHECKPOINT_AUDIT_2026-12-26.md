# Stochastic Processes — Lesson 8 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all twelve checkpoints in Lesson 8, “Martingale Pricing Foundations”.  
**Scope limitation:** the finite-state results are derived directly. The continuous-time FTAP is stated with its semimartingale and admissibility hypotheses; a full proof of that functional-analytic theorem is not attempted here.

---

## 1. Strictly positive martingale measure rules out finite-state arbitrage

Let \(h\) be a zero-cost portfolio, so \(h^\top S_0=0\), and suppose its terminal payoff is nonnegative in every state and strictly positive in at least one state. If \(Q\) assigns strictly positive probability to every state, then
\[
E_Q[h^\top S_1]
=\sum_{j=1}^nq_j h^\top S_1(\omega_j)
>0.
\]
But the martingale-measure condition gives
\[
E_Q[h^\top S_1]=h^\top E_Q[S_1]=h^\top S_0=0,
\]
a contradiction. Strict positivity is used to ensure that a payoff strictly positive in even one state has strictly positive expectation. If a state has \(Q\)-probability zero, this argument cannot rule out a payoff that is positive only in that omitted state. Including the cash numeraire in the traded vector makes the zero-cost formulation equivalent to the usual non-positive-cost arbitrage convention.

## 2. Three states and one risky asset

Let the risky asset's terminal values be \(s_1,s_2,s_3\), its initial price be \(s_0\), and let the cash numeraire have price and terminal payoff one. An EMM vector satisfies
\[
q_1+q_2+q_3=1,\qquad
q_1s_1+q_2s_2+q_3s_3=s_0,\qquad
q_j>0.
\]
There are two linear equalities in three unknowns. Unless the second equation is redundant, their solution set is an affine line; its intersection with the probability simplex is empty, a point on the boundary, or a line segment. A nonempty line segment that intersects the interior gives multiple strictly positive EMMs. A singleton intersection can occur only at the boundary, so at least one state weight is zero and the measure is not equivalent to a full-support physical measure.

With three states, two linearly independent risky payoff constraints in addition to the cash constraint are needed to pin down a unique probability vector. More generally, for \(n\) states the state-payoff constraints must have rank \(n\) when the cash constraint is included.

## 3. Binomial boundary cases and arbitrage

Let \(0<d<u\), and let the risk-free account grow by \(R>0\).

- If \(R=d\), buy one share and borrow \(S_0\). Initial cost is zero. The terminal payoff is \(S_0(u-d)>0\) in the up state and zero in the down state.
- If \(R=u\), short one share and invest \(S_0\) in the risk-free account. Initial cost is zero. The terminal payoff is zero in the up state and \(S_0(u-d)>0\) in the down state.
- If \(R<d\), buy one share and borrow \(S_0\). The terminal payoff is at least \(S_0(d-R)>0\) in both states.
- If \(R>u\), short one share and invest \(S_0\). The terminal payoff is at least \(S_0(R-u)>0\) in both states.

Thus the no-arbitrage condition is strict: \(d<R<u\). At either boundary, the formal martingale probability \(q=(R-d)/(u-d)\) is zero or one, so it is not equivalent to a full-support physical measure.

## 4. Physical versus pricing probability

The martingale condition for the discounted stock is
\[
S_0=\frac1R(q\,uS_0+(1-q)dS_0),
\]
which gives \(q=(R-d)/(u-d)\). The physical up probability \(p\) does not appear. Holding traded prices, up/down multipliers and the numeraire fixed while changing \(p\) therefore leaves \(q\) unchanged. What changes is the physical distribution of returns, real-world expected return, likelihoods of events and physical risk estimates. A pricing measure is constrained by the no-arbitrage price relations; it is not a forecast of the real-world frequency of up moves.

## 5. Replication and the risk-neutral expectation

Let \(\Delta\) shares and \(\beta\) units of the risk-free account replicate payoffs \(H_u,H_d\):
\[
\Delta uS_0+\beta R=H_u,\qquad
\Delta dS_0+\beta R=H_d.
\]
Subtracting,
\[
\Delta=\frac{H_u-H_d}{S_0(u-d)}.
\]
Substitution gives
\[
\beta=\frac{uH_d-dH_u}{R(u-d)}.
\]
The initial replication cost is
\[
V_0=\Delta S_0+\beta
=\frac{H_u-H_d}{u-d}
+\frac{uH_d-dH_u}{R(u-d)}.
\]
Using \(q=(R-d)/(u-d)\), direct simplification yields
\[
V_0=\frac1R(qH_u+(1-q)H_d).
\]
Thus the discounted risk-neutral expectation is exactly the cost of the replicating portfolio. In a two-state one-stock model with \(u\ne d\), every pair \((H_u,H_d)\) can be replicated.

## 6. A finite-state incomplete-market example

Take three states, cash, and one risky asset with
\[
S_0=1,\qquad S_1=(1/2,1,3/2).
\]
The EMM constraints are
\[
q_1+q_2+q_3=1,\qquad
\tfrac12q_1+q_2+\tfrac32q_3=1.
\]
Subtracting gives \(q_1=q_3\), so
\[
(q_1,q_2,q_3)=(a,1-2a,a),\qquad 0<a<1/2.
\]
There are infinitely many strictly positive EMMs. For the nontraded payoff \(H=(1,0,0)\),
\[
E_Q[H]=q_1=a,
\]
which varies over \((0,1/2)\). The claim therefore has different EMM expectations. The market is incomplete because cash and the one risky payoff do not span all three state-contingent payoffs.

## 7. Agreement on every state-contingent payoff forces equal EMMs

For each state \(\omega_j\), consider the indicator payoff \(H_j=\mathbf1_{\{\omega_j\}}\). Its expectation under \(Q\) is exactly \(q_j\). If two EMMs \(Q\) and \(Q'\) agree on the expectation of every state-contingent payoff, then
\[
q_j=E_Q[H_j]=E_{Q'}[H_j]=q'_j
\]
for every \(j\). Hence their probability vectors are identical and \(Q=Q'\). The full state-contingent claim space is important: it contains the state indicators that identify the entire measure.

## 8. Why a local martingale does not automatically give a pricing expectation

An ELMM makes discounted traded prices local martingales, not necessarily true martingales. A nonnegative local martingale is a supermartingale and can lose expectation. A sufficient condition for
\[
\widetilde S_t=E_Q[\widetilde S_T\mid\mathcal F_t]
\]
is that \(\widetilde S\) is a true \(Q\)-martingale on the interval; uniform integrability/class-D conditions are a standard sufficient route for the relevant family. For a claim, one additionally needs an admissible replicating strategy and the corresponding discounted wealth process to be a true martingale. Local-martingale status alone is insufficient.

## 9. Continuous-time FTAP scope

For a general semimartingale discounted-price model, the standard fundamental theorem states that NFLVR is equivalent to the existence of an equivalent sigma-martingale measure. If the discounted price process is locally bounded, the sigma-martingale measure can be expressed as an equivalent local-martingale measure. The local-boundedness qualification is what permits the stronger ELMM formulation in the standard theorem. The theorem also depends on the chosen admissible-strategy class and the topology used to define free lunches with vanishing risk; it is not a statement about arbitrary path processes or unrestricted doubling strategies.

This audit states the theorem and its scope; it does not supply a full proof of the semimartingale separation theorem.

## 10. Girsanov workflow before declaring an EMM

A drift cancellation is only a formal candidate. The independent checks are:
1. specify a strictly positive numeraire and form discounted traded prices;
2. derive the drift that each discounted asset must have under the candidate measure;
3. use a consistent Girsanov sign convention to obtain the candidate density process;
4. establish that the stochastic exponential is a true martingale with expectation one on the full horizon;
5. establish strict positivity of the terminal density when equivalence is required;
6. verify that every discounted traded asset is a local martingale under the resulting measure;
7. for a claim, separately verify attainability/admissibility and any true-martingale condition needed for the expectation formula.

## 11. What changes when the numeraire changes

The martingale condition is imposed on prices measured in units of the chosen strictly positive numeraire \(N\):
\[
S_t/N_t.
\]
Changing from numeraire \(B\) to \(N\) changes the discounted processes and generally changes the associated measure. Under standard numeraire-change conditions, if \(Q^B\) is the measure associated with \(B\), the density process for the \(N\)-numeraire measure has the form
\[
\left.\frac{dQ^N}{dQ^B}\right|_{\mathcal F_t}
=\frac{N_t/B_t}{N_0/B_0},
\]
provided the normalized relative-numeraire process is a true martingale under \(Q^B\). One must re-check positivity, martingale normalization and the new discounted-price martingale property. The underlying cash flows do not change; their units and probability representation do.

## 12. Completeness is relative to a claim space

Completeness means every claim in a specified claim space can be replicated by a strategy in a specified admissible class. A market may be complete for a restricted collection (for example, constants) while failing to replicate arbitrary state-contingent payoffs. The finite-state equivalence “complete iff unique EMM” uses the full state-contingent claim space and the usual full-support/admissibility assumptions. If the claim space is restricted, the relevant completeness statement must say which claims are included; a theorem about all measurable payoffs cannot be silently applied to a smaller space or vice versa.

---

## Verification record

- All twelve checkpoint solutions independently derived.
- The finite-state no-arbitrage argument uses strict positivity of state weights and explicitly includes the cash numeraire.
- The three-state/one-risky-asset constraints cannot yield a unique strictly positive EMM; a singleton can only occur on the boundary.
- Binomial boundary arbitrages, replication holdings and risk-neutral expectation price are derived algebraically.
- The continuous-time FTAP is stated with its semimartingale, admissibility, sigma-martingale and local-boundedness distinctions; its full proof remains outside this solution audit.
- Local-martingale versus true-martingale pricing requirements are kept separate.
- No external text, exercises, solutions, code or figures are copied.
