"use client";

import * as React from "react";
import { lessons, chapters } from "../content";
import { allQuestions } from "../lib/questions";
import { GoalCard, StatsPanel, StreakCard } from "./Dashboard";
import { createStudyAnalysis } from "../../../shared/studies/StudyAnalysis";

const StudyAnalysis = createStudyAnalysis(React);

export default function Analysis() {
  return (
    <StudyAnalysis
      disciplineLabel="logical reasoning"
      containerClassName="reasoning-analysis-view"
      lessons={lessons}
      chapters={chapters}
      questions={allQuestions}
      GoalCard={GoalCard}
      StreakCard={StreakCard}
      StatsPanel={StatsPanel}
    />
  );
}
