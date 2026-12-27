"use client";

import * as React from "react";
import { lessons, ranks } from "../content";
import { allQuestions } from "../lib/questions";
import { GoalCard, StatsPanel, StreakCard } from "./Dashboard";
import { createStudyAnalysis } from "../../../shared/studies/StudyAnalysis";

const StudyAnalysis = createStudyAnalysis(React);

export default function Analysis() {
  return (
    <StudyAnalysis
      disciplineLabel="probability"
      containerClassName="probability-analysis-view"
      lessons={lessons}
      ranks={ranks}
      questions={allQuestions}
      GoalCard={GoalCard}
      StreakCard={StreakCard}
      StatsPanel={StatsPanel}
    />
  );
}
