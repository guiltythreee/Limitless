import { QUANT_TRADING_TOPICS } from "./topics.mjs";
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Quant Trading registration. The workspace currently provides topic outlines
 * and learning objectives; it does not claim to provide question banks,
 * assessments or progress tracking.
 */
export const QUANT_TRADING_STUDIES_REGISTRATION = {
  descriptor: {
    id: "quant-trading",
    title: "Quant Trading",
    description: "A structured path through mathematical foundations, computational methods, quantitative research and financial applications for quantitative trading careers.",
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
      description: "Twenty-six topic areas from mathematical foundations to trading and risk.",
      route: "/",
      symbol: "⌁",
      capabilities: ["theory"],
    },
    ...QUANT_TRADING_TOPICS.map((topic) => ({
      id: topic.id,
      disciplineId: "quant-trading",
      kind: "topic" as const,
      title: topic.title,
      description: topic.summary,
      parentId: "quant-trading-course",
      capabilities: ["theory"] as const,
    })),
  ],
  pathways: [{
    id: "quant-trading-roadmap",
    disciplineId: "quant-trading",
    title: "Quant Trading Roadmap",
    description: "Move from mathematical and computational foundations into research methods and market applications.",
    sequenceLabel: "4 learning stages · 26 topics",
    contentIds: QUANT_TRADING_TOPICS.map((topic) => topic.id),
  }],
} satisfies StudyDisciplineRegistration;
