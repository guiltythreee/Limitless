"use client";

import { coverageAreas } from "../content";

export default function Coverage() {
  const visible = coverageAreas;

  return (
    <div className="space-y-6">
      <section className="panel p-5 sm:p-7">
        <div className="eyebrow">Explore probability</div>
        <h3 className="serif mt-3 text-2xl text-parchment sm:text-3xl">Topics and connections</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-dim">
          Explore probability through connected ideas, from foundational models to statistical inference and stochastic processes.
        </p>
        <p className="mt-5 text-[10px] text-faint">{visible.length} topics in the complete coverage catalogue.</p>
      </section>
      <div className="space-y-3">
        {visible.map((area) => (
          <article key={area.area} className="panel p-5 sm:p-6">
            <h4 className="serif max-w-3xl text-xl text-parchment">{area.area}</h4>
            <div className="mt-4 flex flex-wrap gap-1.5"><span className="border border-gold/15 px-2 py-1 text-[9px] uppercase tracking-[.09em] text-dim">{area.scope}</span><span className="border border-gold/15 px-2 py-1 text-[9px] uppercase tracking-[.09em] text-dim">{area.status}</span></div>
          </article>
        ))}
      </div>
    </div>
  );
}