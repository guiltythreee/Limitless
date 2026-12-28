"use client";

import type { ReactNode } from "react";
import { setGoal, useStore } from "../lib/store";
import { PERIODS, byDifficulty, fmtTime, goalInfo, history, select, summarize, type Scope } from "../lib/stats";
import { DayBars, DiffBars } from "./Charts";
import { StudyGoalCard, StudyStatsPanel, StudyStreakCard } from "../../../shared/studies/StudyDashboard";

export function GoalCard() {
  const store = useStore();
  return <StudyGoalCard goal={goalInfo(store)} onSetGoal={setGoal} maxGoal={500} />;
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
