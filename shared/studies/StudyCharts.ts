export interface StudyDayBar {
  day: string;
  label: string;
  total: number;
  correct: number;
}

interface DiffBarDatum {
  label: string;
  value: number;
  tip: string;
}

interface DiffBarsProps {
  title: string;
  headline: string;
  sub: string;
  color: string;
  max?: number;
  data: DiffBarDatum[];
}

interface DayBarsProps {
  bars: StudyDayBar[];
  goal: number;
}

interface ReactRuntime {
  createElement: (...args: any[]) => any;
  useState: <T>(initial: T) => [T, (value: T) => void];
}

/**
 * Shared chart rendering for the study dashboards.
 * React is injected by each app so the shared workspace does not resolve
 * React from outside the consuming application's dependency tree.
 */
export function createStudyCharts(React: ReactRuntime) {
  const h = React.createElement;

  function DiffBars({ title, headline, sub, data, color, max }: DiffBarsProps) {
    const [hover, setHover] = React.useState<number | null>(null);
    const top = max ?? Math.max(1, ...data.map((d) => d.value));
    const W = 560, H = 190, base = H - 26, plot = base - 14;
    const slot = W / data.length;

    return h("section", { className: "study-utility-panel", "aria-label": title },
      h("div", { className: "study-utility-panel__header" },
        h("div", { className: "study-utility-panel__heading" },
          h("h2", { className: "study-utility-panel__title" }, title),
        ),
        h("div", { className: "text-right" },
          h("div", { className: "serif text-xl text-parchment" }, headline),
          h("div", { className: "study-utility-panel__description" }, sub),
        ),
      ),
      h("div", { className: "study-utility-panel__content" },
        h("div", { className: "relative mt-3" },
          h("svg", { viewBox: `0 0 ${W} ${H}`, className: "h-auto w-full text-mutedgold", role: "img", "aria-label": title },
            ...[0, 1, 2, 3, 4].map((i) => h("line", {
              key: i, x1: "0", x2: W, y1: base - (plot * i) / 4,
              y2: base - (plot * i) / 4, stroke: "currentColor",
              opacity: ".25", strokeDasharray: "4 4",
            })),
            h("line", { x1: "0", x2: W, y1: base, y2: base, stroke: "currentColor", opacity: ".7" }),
            ...data.map((d, i) => {
              const barHeight = (d.value / top) * plot;
              const cx = slot * i + slot / 2;
              return h("g", {
                key: d.label,
                onMouseEnter: () => setHover(i),
                onMouseLeave: () => setHover(null),
                onClick: () => setHover(hover === i ? null : i),
              },
                h("rect", { x: slot * i, y: "0", width: slot, height: H, fill: "transparent" }),
                h("rect", { x: cx - 9, y: base - barHeight, width: "18", height: Math.max(barHeight, 0), rx: "2", fill: color }),
                h("text", { x: cx, y: H - 8, textAnchor: "middle", fontSize: "12", fill: "currentColor" }, d.label),
              );
            }),
          ),
          hover !== null ? h("div", {
            className: "pointer-events-none absolute top-2 -translate-x-1/2 rounded-xl border border-gold/30 bg-panel px-3 py-2 text-sm shadow-lg",
            style: { left: `${((hover + 0.5) / data.length) * 100}%` },
          },
            h("div", { className: "text-body" }, data[hover].label),
            h("div", { style: { color } }, data[hover].tip),
          ) : null,
        ),
      ),
    );
  }

  function DayBars({ bars, goal }: DayBarsProps) {
    const W = 760, H = 190, padL = 30, padB = 22, padT = 10;
    const max = Math.max(goal, ...bars.map((bar) => bar.total), 4);
    const bw = (W - padL) / bars.length;
    const y = (value: number) => padT + (H - padT - padB) * (1 - value / max);
    const every = Math.ceil(bars.length / 12);

    return h("svg", {
      viewBox: `0 0 ${W} ${H}`,
      className: "h-auto w-full text-mutedgold",
      role: "img",
      "aria-label": "Questions solved per day",
    },
      ...[0, 0.5, 1].map((fraction) => h("g", { key: fraction },
        h("line", {
          x1: padL, x2: W, y1: y(max * fraction), y2: y(max * fraction),
          stroke: "currentColor", opacity: ".2", strokeDasharray: "4 4",
        }),
        h("text", {
          x: padL - 6, y: y(max * fraction) + 3, textAnchor: "end",
          fontSize: "9", fill: "currentColor",
        }, String(Math.round(max * fraction))),
      )),
      ...bars.map((bar, index) => {
        const x = padL + index * bw + bw * 0.18;
        const width = Math.max(2, bw * 0.64);
        return h("g", { key: bar.day },
          h("title", null, `${bar.day}: ${bar.total} solved, ${bar.correct} correct`),
          h("rect", {
            x, y: y(bar.total), width, height: y(0) - y(bar.total),
            fill: "var(--bad)", opacity: ".85", rx: "1.5",
          }),
          h("rect", {
            x, y: y(bar.correct), width, height: y(0) - y(bar.correct),
            fill: "var(--good)", rx: "1.5",
          }),
          index % every === 0 ? h("text", {
            x: x + width / 2, y: H - 6, textAnchor: "middle",
            fontSize: "9", fill: "currentColor",
          }, bar.label) : null,
        );
      }),
      h("line", { x1: padL, x2: W, y1: y(goal), y2: y(goal), stroke: "var(--gold)", strokeDasharray: "5 4" }),
      h("text", { x: W, y: y(goal) - 4, textAnchor: "end", fontSize: "9", fill: "var(--gold)" }, `daily goal ${goal}`),
    );
  }

  return { DiffBars, DayBars };
}
