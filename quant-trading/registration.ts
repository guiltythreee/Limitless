import { QUANT_TRADING_TOPICS } from "./topics.mjs";
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Quant Trading registration. The workspace provides topic outlines, learning
 * objectives and curated external learning resources; question banks,
 * assessments and progress tracking remain future work.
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
      description: "Thirty-six topic areas from mathematical foundations to trading and risk.",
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
    sequenceLabel: "4 learning stages · 36 topics",
    contentIds: QUANT_TRADING_TOPICS.map((topic) => topic.id),
  }],
} satisfies StudyDisciplineRegistration;
