import { QUANT_TRADING_TOPICS } from "./topics.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";

// Only expose modules whose existing lesson content is a Quant Trading application or workflow.
// General mathematical foundations remain canonical in their academic discipline and are linked by references.
const QUANT_TRADING_LESSON_MODULE_IDS = new Set([
  "python",
  "market-microstructure",
  "market-making",
  "options-derivatives",
  "position-sizing-kelly",
  "quant-interview-prep",
  "autonomous-dealer",
  "numerical-methods",
  "monte-carlo-methods",
  "portfolio-optimization",
  "econometrics",
  "execution-transaction-costs",
  "factor-models-alpha",
]);

function topicCapabilities(topicId: string) {
  return topicId === "autonomous-dealer" ? ["theory", "examples", "practice"] as const : ["theory"] as const;
}

function lessonContentId(topicId: string, title: string): string {
  const slug = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${topicId}:lesson:${slug || "untitled"}`;
}
import { AUTONOMOUS_DEALER_CURRICULUM_QUALITY_PROFILE, QUANT_TRADING_CURRICULUM_QUALITY_PROFILE } from "./curriculum-quality-profile";
import { referencesForQuantTopic } from "./math-links.mjs";
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Quant Trading registration. Full authored modules expose lesson content and
 * assessments through curriculum.mjs; remaining topic outlines provide discovery
 * and references. Shared Studies owns navigation and progress contracts.
 */
export const QUANT_TRADING_STUDIES_REGISTRATION = {
  descriptor: {
    id: "quant-trading",
    title: "Quant Trading",
    description: "A structured path through mathematical foundations, computational methods, quantitative research, financial applications and career readiness for quantitative trading.",
    route: "/quant-trading",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    {
      id: "quant-trading-course",
      disciplineId: "quant-trading",
      kind: "course",
      title: "Quant Trading Curriculum",
      description: `${QUANT_TRADING_TOPICS.length} topic areas from mathematical foundations to trading, risk and career readiness.`,
      route: "/",
      symbol: "⌁",
      capabilities: ["theory"],
    },
    ...QUANT_TRADING_TOPICS.flatMap((topic) => [
      {
        id: topic.id,
        disciplineId: "quant-trading",
        kind: "topic" as const,
        title: topic.title,
        description: topic.summary,
        parentId: "quant-trading-course",
        capabilities: topicCapabilities(topic.id),
        prerequisiteIds: topic.id === "autonomous-dealer" ? ["python", "probability"] : undefined,
        references: referencesForQuantTopic(topic.id),
      },
      ...(QUANT_TRADING_LESSON_MODULE_IDS.has(topic.id) ? (QUANT_CURRICULUM[topic.id]?.lessons ?? []) : []).map((lesson) => ({
        id: lessonContentId(topic.id, lesson.title),
        disciplineId: "quant-trading",
        kind: "lesson" as const,
        title: lesson.title,
        parentId: topic.id,
        capabilities: topicCapabilities(topic.id),
      })),
    ]),
  ],
  curriculumQualityProfiles: [QUANT_TRADING_CURRICULUM_QUALITY_PROFILE, AUTONOMOUS_DEALER_CURRICULUM_QUALITY_PROFILE],
  pathways: [{
    id: "quant-trading-roadmap",
    disciplineId: "quant-trading",
    title: "Quant Trading Roadmap",
    description: "Move from mathematical and computational foundations into research methods and market applications.",
    sequenceLabel: `5 learning stages · ${QUANT_TRADING_TOPICS.length} topics`,
    contentIds: QUANT_TRADING_TOPICS.map((topic) => topic.id),
  }],
} satisfies StudyDisciplineRegistration;
