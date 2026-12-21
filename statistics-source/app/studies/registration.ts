import { statisticsModules } from "../content";
import { STATISTICS_CURRICULUM_QUALITY_PROFILE } from "./curriculum-quality-profile";
import type { StudyDisciplineRegistration } from "../../../shared/studies/contracts";

export const STATISTICS_STUDIES_REGISTRATION = {
  descriptor: {
    id: "statistics",
    title: "Statistics",
    description: "A dedicated workspace for statistical methods and data analysis.",
    route: "/statistics/studies",
    status: "active",
    capabilities: ["theory", "practice"],
  },
  content: [
    {
      id: "statistics-course",
      disciplineId: "statistics",
      kind: "course",
      title: "Statistics Workspace",
      route: "/",
      symbol: "σ",
      capabilities: ["theory", "practice"],
    },
    ...statisticsModules.map((module) => ({
      id: module.id,
      disciplineId: "statistics",
      kind: "topic" as const,
      title: module.title,
      description: module.description,
      route: module.href ? `/statistics${module.href}` : undefined,
      parentId: "statistics-course",
      capabilities: ["theory", "practice"] as const
    })),
  ],
  pathways: [],
  curriculumQualityProfiles: [STATISTICS_CURRICULUM_QUALITY_PROFILE],
  readProgress: () => [],
} satisfies StudyDisciplineRegistration;

