export interface StatisticsQuestion {
  id: string;
  kind: "single-choice" | "multiple-choice" | "numeric" | "short-answer";
  prompt: string;
  options?: readonly string[];
  answer?: string | readonly string[] | number;
  explanation?: string;
  difficulty?: "introductory" | "intermediate" | "advanced";
}
export interface StatisticsLesson {
  id: string;
  title: string;
  description?: string;
  objectives?: readonly string[];
  sections?: readonly string[];
  formulas?: readonly string[];
  examples?: readonly { id: string; title: string; prompt: string; steps: readonly string[] }[];
  questions?: readonly StatisticsQuestion[];
}
export interface StatisticsModule {
  href?: string;
  id: string;
  title: string;
  description?: string;
  order: number;
  lessons: readonly StatisticsLesson[];
}
export { statisticsModules } from "./modules";

