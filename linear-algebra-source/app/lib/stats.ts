import type { Difficulty } from "../content";
import { questionByKey } from "./questions";
import { dayKey, type Attempt, type State } from "./store";
import {
  createStudyStats,
  STUDY_PERIODS,
  type StudyDayBar,
  type StudyPeriod,
  type StudyScope,
  type StudySummary,
} from "../../../shared/studies/legacyStats";

export type Period = StudyPeriod;
export type Scope = StudyScope;
export type Summary = StudySummary;
export type DayBar = StudyDayBar;
export const PERIODS = STUDY_PERIODS;

// Subject-specific question data and persisted state stay local; the shared
// factory owns the identical date, filtering, summary, chart and streak logic.
const stats = createStudyStats<Attempt, State, Difficulty>({ questionByKey, dayKey });
export const {
  startOfDay,
  periodStart,
  inScope,
  select,
  summarize,
  byDifficulty,
  history,
  attemptsOnDay,
  goalMet,
  goalInfo,
  fmtTime,
} = stats;
