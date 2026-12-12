import type { StudyDisciplineRegistration } from "../shared/studies/contracts";
const topics = [
  {
    "id": "players-actions",
    "title": "Players, Actions and Outcomes",
    "description": "Translate strategic situations into decision-makers, feasible actions and outcomes."
  },
  {
    "id": "preferences",
    "title": "Preferences and Utility",
    "description": "Represent what each player values and distinguish ordinal from cardinal utility."
  },
  {
    "id": "dominance",
    "title": "Dominant Strategies and Best Responses",
    "description": "Compare actions without guessing what opponents will do."
  },
  {
    "id": "rationality",
    "title": "Rationality and Common Knowledge",
    "description": "Understand assumptions behind equilibrium predictions."
  },
  {
    "id": "normal-form",
    "title": "Normal-Form Games",
    "description": "Build payoff matrices for simultaneous strategic decisions."
  },
  {
    "id": "pure-nash",
    "title": "Pure-Strategy Nash Equilibrium",
    "description": "Find profiles where no player benefits from unilateral deviation."
  },
  {
    "id": "canonical-games",
    "title": "Canonical Strategic Games",
    "description": "Understand cooperation, conflict, coordination and competition through classic models."
  },
  {
    "id": "mixed-strategies",
    "title": "Mixed Strategies",
    "description": "Model deliberate randomisation when pure equilibrium is unavailable."
  },
  {
    "id": "existence",
    "title": "Existence of Nash Equilibrium",
    "description": "Understand why finite games admit mixed equilibrium and what existence does not imply."
  },
  {
    "id": "efficiency",
    "title": "Pareto Efficiency and Welfare",
    "description": "Separate strategic stability from social desirability."
  },
  {
    "id": "extensive-form",
    "title": "Extensive-Form Games and Game Trees",
    "description": "Represent sequential decisions, information sets and terminal payoffs."
  },
  {
    "id": "backward-induction",
    "title": "Backward Induction",
    "description": "Solve finite perfect-information games from the end toward the beginning."
  },
  {
    "id": "subgame-perfect",
    "title": "Subgame-Perfect Equilibrium",
    "description": "Refine Nash equilibrium by requiring optimal behaviour in every subgame."
  },
  {
    "id": "commitment",
    "title": "Commitment, Entry Deterrence and Credible Threats",
    "description": "Analyse how commitments and credible responses shape entry and bargaining."
  },
  {
    "id": "repeated-games",
    "title": "Repeated Games and Cooperation",
    "description": "Explain when future interaction sustains cooperation despite short-run incentives to defect."
  },
  {
    "id": "bayesian-games",
    "title": "Bayesian Games and Incomplete Information",
    "description": "Represent uncertainty about opponents' types and calculate optimal actions under beliefs."
  },
  {
    "id": "bayesian-nash",
    "title": "Bayesian Nash Equilibrium",
    "description": "Solve games where players know their own types but not others' types."
  },
  {
    "id": "signalling",
    "title": "Signalling, Screening and Adverse Selection",
    "description": "Understand how informed agents reveal or conceal private information."
  },
  {
    "id": "mechanism-design",
    "title": "Mechanism Design and Incentive Compatibility",
    "description": "Design rules that align self-interested agents with desired outcomes."
  },
  {
    "id": "bargaining-auctions",
    "title": "Bargaining and Auction Theory",
    "description": "Model negotiation, outside options, offers and competitive bidding."
  },
  {
    "id": "oligopoly",
    "title": "Oligopoly and Market Competition",
    "description": "Apply strategic models to firms choosing quantities, prices, capacity and entry."
  },
  {
    "id": "network-games",
    "title": "Network Games and Strategic Complementarities",
    "description": "Study how incentives depend on neighbours and network structure."
  },
  {
    "id": "evolutionary",
    "title": "Evolutionary Game Theory",
    "description": "Explain how strategies spread when agents adapt rather than fully optimise."
  },
  {
    "id": "computational",
    "title": "Computational Game Theory",
    "description": "Use algorithms and simulation to find equilibria and study large systems."
  },
  {
    "id": "research-frontiers",
    "title": "Research Frontiers and Model Criticism",
    "description": "Read game-theoretic models critically and recognise contested assumptions."
  }
];
export const GAME_THEORY_STUDIES_REGISTRATION = {
 descriptor:{id:"game-theory",title:"Game Theory",description:"A structured curriculum in strategic interaction, Nash equilibrium, dynamic games, incomplete information, mechanism design and applications.",route:"/game-theory",status:"active",capabilities:["theory"]},
 content:[{id:"game-theory-course",disciplineId:"game-theory",kind:"course",title:"Game Theory Curriculum",description:"Five stages and 25 topics.",route:"/",symbol:"♟",capabilities:["theory"]},...topics.map(topic=>({id:topic.id,disciplineId:"game-theory",kind:"topic" as const,title:topic.title,description:topic.description,parentId:"game-theory-course",capabilities:["theory"] as const}))],
 pathways:[{id:"game-theory-roadmap",disciplineId:"game-theory",title:"Game Theory Roadmap",description:"Progress from strategic-form foundations to equilibrium theory, information economics and modern applications.",sequenceLabel:"5 stages · 25 topics",contentIds:topics.map(topic=>topic.id)}]
} satisfies StudyDisciplineRegistration;
