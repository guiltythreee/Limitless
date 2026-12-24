import { QUANT_TRADING_TOPICS } from "./topics.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import type {
  CurriculumQualityConceptEvidence,
  CurriculumQualityProfile,
  CurriculumQualityTopicElementEvidence
} from "../shared/studies/contracts";

/**
 * Quant Trading is an applied programme assembled from discipline-owned
 * foundations, topic outlines and curated external resources. It does not
 * currently own native assessment or progress records.
 */
export const QUANT_TRADING_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
  contractVersion: 1,
  profileId: "quant-trading.programme",
  profileRevision: 1,
  unitId: "quant-trading-course",
  unitKind: "programme",
  title: "Quant Trading applied programme",
  learner: {
    level: "Advanced undergraduate / early-career quantitative finance; formal programme alignment pending",
    intendedLearner: "Learners building mathematical, statistical and computational foundations for quantitative research and trading."
  },
  scope: {
    identified: QUANT_TRADING_TOPICS.map(topic => topic.title),
    core: [],
    elective: [],
    enrichment: [],
    planned: [],
    exclusions: [],
    scopeReviewStatus: "pending"
  },
  prerequisites: [],
  prerequisiteReviewStatus: "pending",
  references: [],
  outcomes: QUANT_TRADING_TOPICS.map(topic => ({
    id: topic.id,
    statement: topic.objective,
    evidence: { teaching: [topic.id], demonstration: [topic.id] }
  })),
  parameters: {
    "identity-boundary": { applicability: "required" },
    "reference-provenance": { applicability: "required" },
    "outcome-coverage": { applicability: "required" },
    "prerequisite-integrity": { applicability: "required" },
    "teaching-completeness": { applicability: "required" },
    "practice-completeness": {
      applicability: "not-applicable",
      reason: "The programme includes self-marked problems inside the Autonomous Dealer course, but does not yet provide a programme-wide normalized practice-set bank, automatic grading or mastery workflow. These course exercises are not graded assessments or verified learner mastery."
    },
    "assessment-alignment": {
      applicability: "not-applicable",
      reason: "The programme does not yet own an assessment bank or grading workflow."
    },
    "accessibility-representation": { applicability: "required" },
    "evidence-provenance": { applicability: "required" }
  },
  domainRequirements: [{
    id: "topic-outline-and-external-resource-boundary",
    description: "Keep programme topic objectives, cross-discipline canonical references and curated external resources distinguishable; do not count a linked resource as a Limitless-authored lesson or assessment.",
    applicability: "required",
    validationMode: "deterministic",
    evidenceContentIds: QUANT_TRADING_TOPICS.map(topic => topic.id)
  }],
  accessibilityReview: { status: "pending" },
  sourceEvidence: {
    sourcePaths: ["quant-trading/registration.ts", "quant-trading/topics.mjs", "quant-trading/resources.mjs", "quant-trading/curriculum.mjs", "quant-trading/curriculum-autonomous-dealer.mjs", "quant-trading/autonomous-dealer-simulator.mjs", "quant-trading/autonomous-dealer-starter.py", "quant-trading/quant-trading.js", "quant-trading/quant-trading.test.mjs", "quant-trading/assets/autonomous-dealer-rfq-cycle.svg", "quant-trading/assets/autonomous-dealer-settlement-graph.svg", "quant-trading/assets/autonomous-dealer-quote-probability.svg", "quant-trading/assets/autonomous-dealer-inventory-skew.svg", "quant-trading/assets/autonomous-dealer-round-ladder.svg", "quant-trading/assets/autonomous-dealer-research-loop.svg", "quant-trading/assets/autonomous-dealer-api-loop.svg"]
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending"
  },
  evidenceGranularity: "Each applied-module outcome maps to the corresponding canonical lesson for teaching, demonstration and practice evidence. The seven topic concepts carry their own structured worked-example and practice-progression records; self-marked exercises are not a graded assessment bank and do not produce automatic mastery results or learner-progress writes."
};


const autonomousDealerCourse = QUANT_CURRICULUM["autonomous-dealer"];
const autonomousDealerReference = (locator: string) => [{ contentId: "autonomous-dealer", locator }];
const autonomousDealerArchetypes = [
  "mechanism-process",
  "quantitative-model",
  "quantitative-model",
  "quantitative-model",
  "quantitative-model",
  "method-algorithm",
  "method-algorithm"
] as const;

const autonomousDealerConceptEvidence: CurriculumQualityConceptEvidence[] = autonomousDealerCourse.lessons.map((lesson, index) => {
  const conceptId = "autonomous-dealer-" + lesson.title.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const archetype = autonomousDealerArchetypes[index];
  const canonicalElements: CurriculumQualityTopicElementEvidence[] = archetype === "mechanism-process"
    ? [
        { kind: "mechanism", evidence: autonomousDealerReference(`lessons[${index}].teach`) },
        { kind: "principle", evidence: autonomousDealerReference(`lessons[${index}].definitions`) },
        { kind: "canonical-example", evidence: autonomousDealerReference(`lessons[${index}].worked[0]`) }
      ]
    : archetype === "quantitative-model"
      ? [
          { kind: "assumptions", evidence: autonomousDealerReference(`lessons[${index}].assumptions`) },
          { kind: "notation", evidence: autonomousDealerReference(`lessons[${index}].definitions`) },
          { kind: "result", evidence: autonomousDealerReference(`lessons[${index}].derivation`) },
          { kind: "derivation", evidence: autonomousDealerReference(`lessons[${index}].derivation`) },
          { kind: "canonical-example", evidence: autonomousDealerReference(`lessons[${index}].worked[0]`) }
        ]
      : [
          { kind: "method", evidence: autonomousDealerReference(`lessons[${index}].derivation`) },
          { kind: "canonical-example", evidence: autonomousDealerReference(`lessons[${index}].worked[0]`) },
          { kind: "problem-family", evidence: autonomousDealerReference(`lessons[${index}].exercises`) }
        ];
  return {
    id: conceptId,
    title: lesson.title,
    archetype,
    canonicalElements,
    illustration: {
      applicability: "required",
      assets: [{
        id: `autonomous-dealer-lesson-${index + 1}-figure`,
        contentId: "autonomous-dealer",
        assetRef: lesson.figure.asset,
        assetFilePath: "quant-trading/" + lesson.figure.asset.replace(/^\.\//, ""),
        purpose: lesson.figure.caption,
        caption: lesson.figure.caption,
        altText: lesson.figure.alt
      }]
    },
    workedExamples: lesson.worked.map((example, exampleIndex) => ({
      id: example.id,
      contentId: "autonomous-dealer",
      locator: `lessons[${index}].worked[${exampleIndex}]`,
      methodSelection: example.methodSelection,
      setup: example.setup,
      reasoningSteps: example.reasoningSteps,
      interpretation: example.interpretation,
      resultCheck: example.resultCheck,
      unitsAndConditions: example.unitsAndConditions
    })),
    practiceFamilies: [{
      id: conceptId + "-practice-progression",
      title: lesson.title + " practice progression",
      family: "RFQ dealer " + lesson.title.replace(/^Lesson \d+\.\s*/, "").toLowerCase(),
      requiredStages: ["guided", "independent", "variation", "mixed", "transfer"],
      stages: [
        { stage: "guided", evidence: autonomousDealerReference(`lessons[${index}].openingSolution`) },
        { stage: "independent", evidence: autonomousDealerReference(`lessons[${index}].exercises`) },
        { stage: "variation", evidence: autonomousDealerReference(`lessons[${index}].exercises[level=Hard]`) },
        { stage: "mixed", evidence: autonomousDealerReference("checkpoint.questions") },
        { stage: "transfer", evidence: autonomousDealerReference("project.tasks") }
      ]
    }]
  } satisfies CurriculumQualityConceptEvidence;
});

export const AUTONOMOUS_DEALER_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
  contractVersion: 1,
  profileId: "quant-trading.autonomous-dealer",
  profileRevision: 1,
  unitId: "autonomous-dealer",
  unitKind: "applied-module",
  title: "Autonomous Dealer applied module",
  learner: {
    level: "Beginner-friendly domain entry; basic Python, algebra and elementary probability assumed",
    intendedLearner: "Learners who want to derive, implement and experimentally evaluate a multi-product RFQ dealer using the 2026 Inter IIT Tech Meet 15.0 IMC challenge as a case study."
  },
  scope: {
    identified: ["Autonomous Dealer"],
    core: ["Autonomous Dealer"],
    elective: [],
    enrichment: [],
    planned: [],
    exclusions: [
      "The organisers' private simulator, round datasets and participant SDK are not bundled.",
      "A teaching sandbox is not the official competition runner and does not establish live profitability."
    ],
    scopeReviewStatus: "pending"
  },
  prerequisites: [
    { ownerDisciplineId: "quant-trading", contentId: "python", reason: "Basic Python functions, dictionaries, loops and classes are assumed." },
    { ownerDisciplineId: "probability", contentId: "expectation-variance", reason: "Elementary probability, expectation and variance are assumed; review the canonical Probability lesson where needed." }
  ],
  prerequisiteReviewStatus: "pending",
  references: [
    {
      id: "imc-2026-autonomous-dealer",
      title: "Inter IIT Tech Meet 15.0 — IMC Trading Autonomous Dealer Bot (archived problem-statement copy)",
      edition: "High Prep problem statement, 2026; third-party archive copy",
      publicationYear: 2026,
      sections: ["The Challenge", "Dates of the Rounds and Product Tiers", "Round Conduct and Data", "Trading Format", "Position Limits and Penalties", "API Guidelines", "Scoring Mechanism", "Deliverables", "Rules and Fair Play"],
      sourceUrl: "https://criticic.github.io/InterIIT-TechMeet-Problem-Statements/InterIIT_Tech_Meet_PDFs/2026_HighPrep_IMCTrading.pdf",
      verificationStatus: "pending"
    },
    {
      id: "cartea-jaimungal-penalva-2015",
      title: "Algorithmic and High-Frequency Trading",
      edition: "Cambridge University Press, 2015",
      publicationYear: 2015,
      sections: ["Chapter 1: Electronic Markets and the Limit Order Book", "Chapter 2.1–2.3: Market Making and Information", "Chapter 5: Stochastic Optimal Control and Stopping", "Chapter 10: Market Making, including Adverse Selection", "Chapter 12.2: Intraday Order Imbalance"],
      sourceUrl: "https://assets.cambridge.org/97811070/91146/frontmatter/9781107091146_frontmatter.pdf",
      verificationStatus: "pending"
    },
    {
      id: "zhou-2020-quant-interviews",
      title: "A Practical Guide to Quantitative Finance Interviews",
      edition: "Xinfeng Zhou, 2020 edition",
      publicationYear: 2020,
      sections: ["Chapter 4.5: Expected Value, Variance and Covariance", "Chapter 4.6: Order Statistics", "Chapter 5.1–5.3: Markov Chains, Martingales/Random Walks and Dynamic Programming", "Chapter 7.3: Monte Carlo Simulation"],
      sourceUrl: "https://books.google.com/books/about/A_Practical_Guide_to_Quantitative_Financ.html?id=QYSMzQEACAAJ",
      verificationStatus: "pending"
    },
    {
      id: "mosteller-1987-probability",
      title: "Fifty Challenging Problems in Probability with Solutions",
      edition: "Frederick Mosteller, Dover Publications, 1987",
      publicationYear: 1987,
      sections: ["Problem 6: Chuck-a-luck", "Problem 10: An experiment in personal taste for money"],
      sourceUrl: "https://old.maa.org/press/maa-reviews/fifty-challenging-problems-in-probability-with-solutions",
      verificationStatus: "pending"
    },
    {
      id: "avellaneda-stoikov-2008",
      title: "High-frequency trading in a limit order book",
      edition: "Quantitative Finance 8(3), 2008, pp. 217–224",
      publicationYear: 2008,
      sections: ["Section 1: Introduction", "Section 2.2: Optimizing Agent and Reservation Prices", "Section 2.4: Limit Orders", "Section 3.1: Optimal Bid and Ask Quotes"],
      sourceUrl: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf",
      verificationStatus: "verified"
    },
    {
      id: "glosten-milgrom-1985",
      title: "Bid, Ask and Transaction Prices in a Specialist Market with Heterogeneously Informed Traders",
      edition: "Journal of Financial Economics 14(1), 1985, pp. 71–100",
      publicationYear: 1985,
      sections: ["Model of informed and liquidity-motivated traders", "Equilibrium bid–ask spread and adverse selection"],
      sourceUrl: "https://www.sciencedirect.com/science/article/pii/0304405X85900443",
      verificationStatus: "pending"
    }
  ],
  outcomes: autonomousDealerCourse.outcomes.map((statement, index) => {
    const lesson = autonomousDealerCourse.lessons[index];
    if (!lesson) throw new Error("Every Autonomous Dealer outcome must map to an authored lesson.");
    const slug = lesson.title.normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const lessonContentId = `autonomous-dealer:lesson:${slug || "untitled"}`;
    return {
      id: `autonomous-dealer-outcome-${index + 1}`,
      statement,
      evidence: { teaching: [lessonContentId], demonstration: [lessonContentId], practice: [lessonContentId] }
    };
  }),
  topicEvidence: [{
    topicId: "autonomous-dealer",
    title: "Autonomous Dealer",
    scopeClass: "core",
    sourcePath: "quant-trading/curriculum-autonomous-dealer.mjs",
    sourceLocator: "QUANT_CURRICULUM_AUTONOMOUS_DEALER[\"autonomous-dealer\"].lessons",
    evidenceContentId: "autonomous-dealer",
    concepts: autonomousDealerConceptEvidence
  }],
  parameters: {
    "identity-boundary": { applicability: "required" },
    "reference-provenance": { applicability: "required" },
    "outcome-coverage": { applicability: "required" },
    "prerequisite-integrity": { applicability: "required" },
    "teaching-completeness": { applicability: "required" },
    "practice-completeness": { applicability: "required" },
    "assessment-alignment": {
      applicability: "not-applicable",
      reason: "The module contains self-marked exercises and a self-check checkpoint, but no graded assessment, automatic mastery result or learner-progress write."
    },
    "accessibility-representation": { applicability: "required" },
    "evidence-provenance": { applicability: "required" }
  },
  domainRequirements: [
    {
      id: "competition-kit-boundary",
      description: "Revalidate exact API fields, product parameters, penalty rates and round-specific mechanics against the organiser's participant kit before treating the course as an executable competition specification.",
      applicability: "required",
      validationMode: "human-approval",
      evidenceContentIds: ["autonomous-dealer"]
    },
    {
      id: "teaching-simulator-boundary",
      description: "Keep the one-product sandbox's synthetic tolerance distribution and illustrative penalty rate visibly distinct from the organiser's official simulator and per-product rules.",
      applicability: "required",
      validationMode: "deterministic",
      evidenceContentIds: ["autonomous-dealer"]
    },
    {
      id: "no-mastery-write",
      description: "Self-marked exercises do not create automatic grades, mastery claims or learner-progress records.",
      applicability: "required",
      validationMode: "deterministic",
      evidenceContentIds: ["autonomous-dealer"]
    }
  ],
  accessibilityReview: { status: "pending" },
  sourceEvidence: {
    sourcePaths: [
      "quant-trading/registration.ts",
      "quant-trading/topics.mjs",
      "quant-trading/curriculum.mjs",
      "quant-trading/curriculum-autonomous-dealer.mjs",
      "quant-trading/curriculum-quality-profile.ts",
      "quant-trading/autonomous-dealer-simulator.mjs",
      "quant-trading/autonomous-dealer-starter.py",
      "quant-trading/career-track.mjs",
      "quant-trading/quant-trading.js",
      "quant-trading/quant-trading.test.mjs",
      "quant-trading/resources.mjs",
      "quant-trading/assets/autonomous-dealer-rfq-cycle.svg",
      "quant-trading/assets/autonomous-dealer-settlement-graph.svg",
      "quant-trading/assets/autonomous-dealer-quote-probability.svg",
      "quant-trading/assets/autonomous-dealer-inventory-skew.svg",
      "quant-trading/assets/autonomous-dealer-round-ladder.svg",
      "quant-trading/assets/autonomous-dealer-research-loop.svg",
      "quant-trading/assets/autonomous-dealer-api-loop.svg"
    ]
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending",
    independentSampleReason: "No separate blind-solve reviewer was available for this revision. Worked examples, exercise answers and the reference baseline still require independent subject-matter review before approval."
  },
  evidenceGranularity: "Seven lesson concepts map to their assumptions, definitions, derivations or methods, figures, 21 worked examples and 36 self-marked exercises. The capstone supplies transfer evidence; the mixed checkpoint is self-marked only. No automatic mastery or learner-progress writes are created."
};
