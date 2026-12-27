"use client";

import { lessons, ranks } from "../content";
import { allQuestions } from "../lib/questions";
import { GoalCard, StatsPanel, StreakCard } from "./Dashboard";
import StudyAnalysis from "../../../shared/studies/StudyAnalysis";

export default function Analysis() {
  return (
    <StudyAnalysis
      disciplineLabel="logical reasoning"
      containerClassName="reasoning-analysis-view"
      lessons={lessons}
      ranks={ranks}
      questions={allQuestions}
      GoalCard={GoalCard}
      StreakCard={StreakCard}
      StatsPanel={StatsPanel}
    />
  );
}
