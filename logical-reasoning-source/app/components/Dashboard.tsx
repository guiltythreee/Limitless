"use client";

import * as React from "react";
import type { ReactNode } from "react";
import { setGoal, useStore } from "../lib/store";
import { PERIODS, byDifficulty, fmtTime, goalInfo, history, select, summarize, type Scope } from "../lib/stats";
import { DayBars, DiffBars } from "./Charts";
import { createStudyDashboard } from "../../../shared/studies/StudyDashboard";

const { StudyGoalCard, StudyStatsPanel, StudyStreakCard } = createStudyDashboard(React);

export function GoalCard() {
  const store = useStore();
  return <StudyGoalCard goal={goalInfo(store)} onSetGoal={setGoal} maxGoal={500} storedGoal={store.goal} />;
}

export function StreakCard() {
  const store = useStore();
  return <StudyStreakCard goal={goalInfo(store)} />;
}

/** Subject-owned data and statistics are adapted into the shared dashboard presentation. */
export function StatsPanel({ scope, poolSize, scopeControl }: { scope: Scope; poolSize: number; scopeControl?: ReactNode }) {
  const store = useStore();
  return (
    <StudyStatsPanel
      scope={scope}
      poolSize={poolSize}
      scopeControl={scopeControl}
      attempts={store.attempts}
      goal={store.goal}
      goalByDay={store.goalByDay}
      periods={PERIODS}
      select={select}
      summarize={summarize}
      byDifficulty={byDifficulty}
      history={history}
      formatTime={fmtTime}
      DayBars={DayBars}
      DiffBars={DiffBars}
    />
  );
}
