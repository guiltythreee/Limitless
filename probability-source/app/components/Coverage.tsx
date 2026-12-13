"use client";

import { useMemo, useState } from "react";
import { coverageAreas, pathways } from "../content";

type RouteFilter = "all" | "foundations" | "statistics" | "quant-finance" | "stochastic" | "computation";

const routeTags: Record<Exclude<RouteFilter, "all">, string> = {
  foundations: "Foundations",
  statistics: "Statistics",
  "quant-finance": "Quant Finance",
  stochastic: "Stochastic",
  computation: "Computation",
};

export default function Coverage() {
  const [route, setRoute] = useState<RouteFilter>("all");
  const visible = useMemo(
    () => route === "all" ? coverageAreas : coverageAreas.filter((area) => area.pathways.includes(routeTags[route])),
    [route],
  );

  return (
    <div className="space-y-6">
      <section className="panel p-5 sm:p-7">
        <div className="eyebrow">Explore probability</div>
        <h3 className="serif mt-3 text-2xl text-parchment sm:text-3xl">Topics and connections</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-dim">
          Explore probability through connected ideas, from foundational models to statistical inference and stochastic processes.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label htmlFor="coverage-pathway" className="text-[10px] uppercase tracking-[.14em] text-mutedgold">Explore a pathway</label>
          <select id="coverage-pathway" value={route} onChange={(event) => setRoute(event.target.value as RouteFilter)} className="border border-gold/20 bg-ink px-3 py-2 text-xs text-parchment outline-none focus:border-gold/60">
            <option value="all">All topics</option>
            {pathways.map((pathway) => <option key={pathway.id} value={pathway.id}>{pathway.label}</option>)}
          </select>
          <span className="text-[10px] text-faint">{visible.length} topics</span>
        </div>
      </section>
      <div className="space-y-3">
        {visible.map((area) => (
          <article key={area.area} className="panel p-5 sm:p-6">
            <h4 className="serif max-w-3xl text-xl text-parchment">{area.area}</h4>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {area.pathways.map((tag) => <span key={tag} className="border border-gold/15 px-2 py-1 text-[9px] uppercase tracking-[.09em] text-dim">{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}