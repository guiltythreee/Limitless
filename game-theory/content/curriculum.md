# Game Theory — curriculum

Game Theory studies strategic interaction: outcomes depend on choices made by multiple decision-makers. This curriculum moves from formal modelling to equilibrium analysis, sequential decisions, private information and applied research.

## Foundations of Strategic Interaction

Formalise players, actions, outcomes and preferences.

### Players, Actions and Outcomes

Translate strategic situations into decision-makers, feasible actions and outcomes.

**Learning objective:** Identify players, each action set and the outcome produced by every action profile.

**Core coverage:** Players; action sets; action profiles; outcome functions.

**Prerequisites:** None.

### Preferences and Utility

Represent what each player values and distinguish ordinal from cardinal utility.

**Learning objective:** Construct payoff representations that preserve preference rankings and explain valid transformations.

**Core coverage:** Preference relations; completeness; transitivity; utility representation.

**Prerequisites:** Players and actions.

### Dominant Strategies and Best Responses

Compare actions without guessing what opponents will do.

**Learning objective:** Find dominant and dominated actions and best responses in payoff tables.

**Core coverage:** Strict and weak dominance; iterated elimination; best responses.

**Prerequisites:** Preferences and utility.

### Rationality and Common Knowledge

Understand assumptions behind equilibrium predictions.

**Learning objective:** Explain rationality, beliefs and common knowledge and identify implausible assumptions.

**Core coverage:** Rationality; beliefs; common knowledge; bounded rationality.

**Prerequisites:** Preferences; dominance.

### Normal-Form Games

Build payoff matrices for simultaneous strategic decisions.

**Learning objective:** Represent finite games and interpret payoff matrices consistently.

**Core coverage:** Strategy sets; payoff functions; zero-sum and general-sum games.

**Prerequisites:** Players, actions and preferences.

## Static Games and Nash Equilibrium

Solve simultaneous-move games and understand equilibrium, multiplicity and efficiency.

### Pure-Strategy Nash Equilibrium

Find profiles where no player benefits from unilateral deviation.

**Learning objective:** Compute pure Nash equilibria from best-response intersections and verify candidates.

**Core coverage:** Nash equilibrium; unilateral deviation; best-response intersections.

**Prerequisites:** Normal-form games.

### Canonical Strategic Games

Understand cooperation, conflict, coordination and competition through classic models.

**Learning objective:** Analyse Prisoner's Dilemma, Stag Hunt, Chicken, Battle of the Sexes and matching pennies.

**Core coverage:** Social dilemmas; coordination; anti-coordination; zero-sum conflict.

**Prerequisites:** Pure Nash equilibrium.

### Mixed Strategies

Model deliberate randomisation when pure equilibrium is unavailable.

**Learning objective:** Derive mixing probabilities by making opponents indifferent among supported actions.

**Core coverage:** Mixed strategies; expected payoffs; indifference; support.

**Prerequisites:** Probability; pure equilibrium.

### Existence of Nash Equilibrium

Understand why finite games admit mixed equilibrium and what existence does not imply.

**Learning objective:** State Nash's existence theorem and distinguish existence from uniqueness and efficiency.

**Core coverage:** Simplex; fixed-point intuition; existence versus computation.

**Prerequisites:** Mixed strategies; proof literacy.

### Pareto Efficiency and Welfare

Separate strategic stability from social desirability.

**Learning objective:** Identify Pareto-dominated outcomes and compare equilibrium with cooperative optima.

**Core coverage:** Pareto dominance; frontier; social welfare; externalities.

**Prerequisites:** Nash equilibrium; canonical games.

## Dynamic Games and Sequential Reasoning

Study how timing, commitment and credible threats change outcomes.

### Extensive-Form Games and Game Trees

Represent sequential decisions, information sets and terminal payoffs.

**Learning objective:** Draw game trees and distinguish histories, decision nodes, actions and strategies.

**Core coverage:** Game trees; histories; terminal nodes; information sets.

**Prerequisites:** Normal-form games.

### Backward Induction

Solve finite perfect-information games from the end toward the beginning.

**Learning objective:** Apply backward induction to identify sequentially rational outcomes.

**Core coverage:** Continuation games; terminal decisions; recursive solution.

**Prerequisites:** Extensive-form games.

### Subgame-Perfect Equilibrium

Refine Nash equilibrium by requiring optimal behaviour in every subgame.

**Learning objective:** Find subgame-perfect equilibria and detect non-credible Nash equilibria.

**Core coverage:** Subgames; continuation strategies; equilibrium refinement.

**Prerequisites:** Backward induction; Nash equilibrium.

### Commitment, Entry Deterrence and Credible Threats

Analyse how commitments and credible responses shape entry and bargaining.

**Learning objective:** Distinguish cheap talk from costly commitment and test sequential rationality of threats.

**Core coverage:** Commitment; sunk costs; entry games; credible threats.

**Prerequisites:** Extensive form; subgame perfection.

### Repeated Games and Cooperation

Explain when future interaction sustains cooperation despite short-run incentives to defect.

**Learning objective:** Derive discount-factor conditions for cooperation in repeated Prisoner's Dilemma.

**Core coverage:** Histories; trigger strategies; discounting; folk theorem intuition.

**Prerequisites:** Canonical games; Nash equilibrium.

## Information, Signalling and Bargaining

Model hidden information, private types, communication and negotiated outcomes.

### Bayesian Games and Incomplete Information

Represent uncertainty about opponents' types and calculate optimal actions under beliefs.

**Learning objective:** Construct type spaces, beliefs and Bayesian Nash equilibria.

**Core coverage:** Types; common prior; beliefs; expected payoffs.

**Prerequisites:** Probability; expected utility; Nash equilibrium.

### Bayesian Nash Equilibrium

Solve games where players know their own types but not others' types.

**Learning objective:** Derive type-contingent strategies and verify optimality for each type.

**Core coverage:** Interim expected utility; type-dependent best responses.

**Prerequisites:** Bayesian games; mixed strategies.

### Signalling, Screening and Adverse Selection

Understand how informed agents reveal or conceal private information.

**Learning objective:** Analyse separating and pooling equilibria and distinguish signalling from screening.

**Core coverage:** Private information; separating/pooling; adverse selection.

**Prerequisites:** Bayesian games; sequential rationality.

### Mechanism Design and Incentive Compatibility

Design rules that align self-interested agents with desired outcomes.

**Learning objective:** Explain incentive compatibility, individual rationality and revelation-principle intuition.

**Core coverage:** Direct mechanisms; truth-telling; participation constraints.

**Prerequisites:** Bayesian games; optimisation.

### Bargaining and Auction Theory

Model negotiation, outside options, offers and competitive bidding.

**Learning objective:** Solve simple alternating-offers bargaining and compare first- and second-price auctions.

**Core coverage:** Nash bargaining; discounting; private values; truthful bidding.

**Prerequisites:** Dynamic and Bayesian games.

## Applications and Advanced Game Theory

Connect equilibrium models to markets, networks, evolutionary behaviour and computation.

### Oligopoly and Market Competition

Apply strategic models to firms choosing quantities, prices, capacity and entry.

**Learning objective:** Derive Cournot, Bertrand and Stackelberg outcomes.

**Core coverage:** Strategic substitutes; market power; first-mover advantage.

**Prerequisites:** Static games; calculus.

### Network Games and Strategic Complementarities

Study how incentives depend on neighbours and network structure.

**Learning objective:** Analyse coordination and diffusion games and explain the role of centrality.

**Core coverage:** Network externalities; threshold models; diffusion.

**Prerequisites:** Static games; graph theory.

### Evolutionary Game Theory

Explain how strategies spread when agents adapt rather than fully optimise.

**Learning objective:** Compute replicator dynamics for simple games and identify evolutionarily stable strategies.

**Core coverage:** Population games; replicator equation; evolutionary stability.

**Prerequisites:** Probability; differential equations.

### Computational Game Theory

Use algorithms and simulation to find equilibria and study large systems.

**Learning objective:** Implement best-response dynamics and regret-based learning for finite games.

**Core coverage:** Equilibrium search; regret; fictitious play; no-regret learning.

**Prerequisites:** Programming; probability; mixed strategies.

### Research Frontiers and Model Criticism

Read game-theoretic models critically and recognise contested assumptions.

**Learning objective:** Translate research questions into models and assess empirical relevance.

**Core coverage:** Robustness; equilibrium selection; behavioural theory; experiments.

**Prerequisites:** All previous stages.

## Open learning resources

- [Yale Open Courses — Game Theory (ECON 159)](https://oyc.yale.edu/economics/econ-159): lecture sequence and worked strategic examples.
- [MIT OpenCourseWare — Economic Applications of Game Theory](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2016/): lecture notes and problem sets for formal analysis.
- [Stanford Encyclopedia of Philosophy — Game Theory](https://plato.stanford.edu/entries/game-theory/): reference for definitions and conceptual distinctions.
- [The Evolution of Trust](https://ncase.me/trust/): interactive intuition for repeated interaction and cooperation.

## Study method

1. Identify players, action spaces, information and timing.
2. State payoff assumptions explicitly.
3. Derive best responses or sequentially rational strategies.
4. Verify equilibrium by checking deviations and relevant subgames.
5. Compare strategic stability with Pareto efficiency.
6. Explain model limitations and how predictions could be tested.

This is a theory curriculum with curated resources; it does not claim to provide a native question bank, grading engine or learner-progress tracking.
