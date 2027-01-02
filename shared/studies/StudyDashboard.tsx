/** Shared React factory is injected by the consuming subject package. */
/// <reference path="./jsx.d.ts" />
/** @jsxRuntime classic */
/** @jsx React.createElement */




export type StudyGoalSnapshot = {
  today: number;
  goal: number;
  reached: boolean;
  streak: number;
  best: number;
  week: Array<{
    day: string;
    name: string;
    count: number;
    met: boolean;
    isToday: boolean;
    future: boolean;
  }>;
};

export function createStudyDashboard(React: any) {
  const h = React.createElement;
  const useState = React.useState as <T>(initial: T) => [T, (value: T) => void];
  const useMemo = React.useMemo as <T>(factory: () => T, dependencies: unknown[]) => T;

  function StudyGoalCard({
  goal,
  onSetGoal,
  maxGoal,
  storedGoal,
}: {
  goal: StudyGoalSnapshot;
  onSetGoal: (value: number) => void;
  maxGoal: number;
  storedGoal: number;
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const frac = Math.min(1, goal.today / goal.goal);

  return (
    <section className="study-utility-panel">
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">Your Daily Goal</h2></div>
        <button onClick={() => setOpen(!open)} className="text-sm text-gold hover:underline">{open ? "Close" : "View more ›"}</button>
      </div>
      <div className="study-utility-panel__content">
        <div className="mt-3 text-lg text-body">{goal.today}/{goal.goal} Qs {goal.reached && <span className="ml-2 text-sm text-emerald-500">goal reached ✓</span>}</div>
        <div className="mile" aria-label={`${goal.today} of ${goal.goal} questions today`}>
          <div className="mile-fill" style={{ width: `${frac * 100}%` }} />
          {["🥾", "🚶", "🏃", "⚡", "🏁"].map((mile, index) => <span key={index} className={`mile-node ${frac >= index / 4 && (index === 0 || goal.today > 0) ? "mile-node-on" : ""}`}>{mile}</span>)}
        </div>
        {open && (
          <form className="study-utility-form mt-5 border-t border-gold/10 pt-4" onSubmit={(event: { preventDefault: () => void }) => {
            event.preventDefault();
            if (text) {
              onSetGoal(Number(text));
              setText("");
            }
          }}>
            <label htmlFor="goal" className="text-xs text-dim">Questions per day</label>
            <input id="goal" type="number" min={1} max={maxGoal} value={text} placeholder={String(storedGoal)} onChange={(event: { target: { value: string } }) => setText(event.target.value)} className="field study-utility-control w-24" />
            <button className="btn-gold study-utility-action">Set goal</button>
            <span className="text-[11px] text-faint">Changing it affects today and the days after, not past days.</span>
          </form>
        )}
      </div>
    </section>
  );
}

function StudyStreakCard({ goal }: { goal: StudyGoalSnapshot }) {
  return (
    <section className="study-utility-panel">
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">Daily Goal Streak</h2></div>
        <div className="text-sm text-body">{goal.streak} day streak <span className="text-orange-500">🔥</span> <span className="ml-2 text-xs text-faint">best {goal.best}</span></div>
      </div>
      <div className="study-utility-panel__content">
        <div className="study-utility-visual study-utility-week-grid mt-4">
          {goal.week.map((day) => (
            <div key={day.day} className={`study-utility-week-cell weekcol ${day.met ? "weekcol-met" : ""} ${day.isToday ? "weekcol-today" : ""}`}>
              <b>{day.name}</b>
              <span className="mt-1 block">{day.future ? "--" : day.count ? `${day.count} Qs` : "--"}</span>
              <span className="mt-1 block h-4 text-base leading-none">{day.met ? "🔥" : ""}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type DayBar = { day: string; label: string; total: number; correct: number };
type Summary = { attempts: number; questions: number; accuracy: number; avgMs: number };
type DifficultySummary = Record<"easy" | "medium" | "hard", { attempts: number; accuracy: number; avgMs: number }>;
type PeriodOption<Period extends string> = { id: Period; label: string };
type ComponentType<Props> = (props: Props) => any;
type DiffBarProps = {
  title: string;
  headline: string;
  sub: string;
  color: string;
  max?: number;
  data: { label: string; value: number; tip: string }[];
};
type DayBarsProps = { bars: DayBar[]; goal: number };

function StudyStatsPanel<Attempt, Scope, Period extends string>({
  scope,
  poolSize,
  scopeControl,
  attempts,
  goal,
  goalByDay,
  periods,
  select,
  summarize,
  byDifficulty,
  history,
  formatTime,
  DayBars,
  DiffBars,
}: {
  scope: Scope;
  poolSize: number;
  scopeControl?: any;
  attempts: Attempt[];
  goal: number;
  goalByDay: Record<string, number>;
  periods: readonly PeriodOption<Period>[];
  select: (attempts: Attempt[], scope: Scope, period: Period) => Attempt[];
  summarize: (attempts: Attempt[]) => Summary;
  byDifficulty: (attempts: Attempt[]) => DifficultySummary;
  history: (attempts: Attempt[], period: Period) => DayBar[];
  formatTime: (milliseconds: number) => string;
  DayBars: ComponentType<DayBarsProps>;
  DiffBars: ComponentType<DiffBarProps>;
}) {
  const [period, setPeriod] = useState<Period>(periods.find((option) => option.id === "week")?.id ?? periods[0].id);
  const scopeKey = JSON.stringify(scope);
  const list = useMemo(() => select(attempts, scope, period), [attempts, scopeKey, period]); // eslint-disable-line react-hooks/exhaustive-deps
  const sum = summarize(list);
  const difficulty = byDifficulty(list);
  const bars = history(list, period);
  const labels = { easy: "Easy", medium: "Medium", hard: "Hard" } as const;
  const difficulties = ["easy", "medium", "hard"] as const;
  const chartGoal = goalByDay[bars[bars.length - 1]?.day] ?? goal;

  return (
    <div className="space-y-5">
      <section className="study-utility-panel">
        <div className="study-utility-panel__header">
          <div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">History of Qs Solved</h2></div>
          {scopeControl}
        </div>
        <div className="study-utility-panel__content">
          <div className="mt-4 flex flex-wrap gap-1 rounded-full border border-gold/20 p-1">
            {periods.map((option) => <button key={option.id} onClick={() => setPeriod(option.id)} className={`flex-1 rounded-full px-3 py-2 text-sm ${period === option.id ? "bg-gold/15 text-gold outline outline-1 outline-gold/50" : "text-dim hover:text-parchment"}`}>{option.label}</button>)}
          </div>
          <div className="study-utility-metrics mt-4">
            <div className="study-utility-metric" style={{ background: "color-mix(in srgb, var(--c-attempt) 12%, transparent)" }}><div className="study-utility-metric__value" style={{ color: "var(--c-attempt)" }}>{sum.questions}</div><div className="study-utility-metric__label">Qs Solved</div></div>
            <div className="study-utility-metric" style={{ background: "color-mix(in srgb, var(--warn) 12%, transparent)" }}><div className="study-utility-metric__value" style={{ color: "var(--warn)" }}>{sum.avgMs ? formatTime(sum.avgMs) : "–"}</div><div className="study-utility-metric__label">Time per Q (m:ss)</div></div>
            <div className="study-utility-metric" style={{ background: "color-mix(in srgb, var(--good) 12%, transparent)" }}><div className="study-utility-metric__value" style={{ color: "var(--good)" }}>{sum.attempts ? `${Math.round(sum.accuracy * 100)}%` : "–"}</div><div className="study-utility-metric__label">Accuracy</div></div>
          </div>
          <div className="study-utility-visual mt-5">
            <DayBars bars={bars} goal={chartGoal} />
            <div className="study-utility-legend"><span className="study-utility-legend__item"><i className="study-utility-legend__swatch" style={{ background: "var(--good)" }} />correct</span><span className="study-utility-legend__item"><i className="study-utility-legend__swatch" style={{ background: "var(--bad)" }} />not correct</span></div>
          </div>
        </div>
      </section>

      <section className="study-utility-panel">
        <div className="study-utility-panel__header"><div className="study-utility-panel__heading"><h2 className="study-utility-panel__title">Progress</h2></div><div className="text-sm text-dim">{sum.questions}/{poolSize} questions · {poolSize ? (sum.questions / poolSize * 100).toFixed(1) : "0.0"}%</div></div>
        <div className="study-utility-panel__content">
          <div className="study-utility-progress study-utility-progress--overview mt-3"><div className="study-utility-progress__fill" style={{ width: `${poolSize ? Math.min(100, (sum.questions / poolSize) * 100) : 0}%` }} /></div>
        </div>
      </section>

      <DiffBars title="Qs Attempted" headline={`${sum.attempts} Qs`} sub="Total attempted" color="var(--c-attempt)"
        data={difficulties.map((key) => ({ label: labels[key], value: difficulty[key].attempts, tip: `Attempted : ${difficulty[key].attempts}` }))} />
      <DiffBars title="Accuracy" headline={sum.attempts ? `${(sum.accuracy * 100).toFixed(1)}%` : "0.0%"} sub="Overall accuracy" color="var(--good)" max={1}
        data={difficulties.map((key) => ({ label: labels[key], value: difficulty[key].accuracy, tip: `Accuracy : ${(difficulty[key].accuracy * 100).toFixed(0)}%` }))} />
      <DiffBars title="Time Per Qs" headline={sum.avgMs ? `${Math.floor(sum.avgMs / 60000)}m ${Math.round((sum.avgMs % 60000) / 1000)}s` : "0m 0s"} sub="Average time per Qs" color="var(--c-time)"
        data={difficulties.map((key) => ({ label: labels[key], value: difficulty[key].avgMs, tip: `Time : ${Math.floor(difficulty[key].avgMs / 60000)}M ${Math.round((difficulty[key].avgMs % 60000) / 1000)}S` }))} />
    </div>
  );
}


  return { StudyGoalCard, StudyStreakCard, StudyStatsPanel };
}
