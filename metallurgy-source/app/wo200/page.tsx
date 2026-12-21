"use client";

import SiteHeader, { METALLURGY_COURSE_LINKS } from "../platform/SiteHeader";
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadTheme, saveTheme } from "../lib/progress";
import styles from "./wo200.module.css";

const modules = [
  { id: "m1", title: "Beam Statics and Diagrams", count: 18, focus: "Support reactions, determinacy, shear-force and bending-moment diagrams." },
  { id: "m2", title: "Bending Stress and Section Properties", count: 20, focus: "Flexure formula, neutral axis, section properties and unsymmetric bending." },
  { id: "m3", title: "Shear Stress in Beams", count: 20, focus: "First moment of area, shear flow and stress distribution across beam sections." },
  { id: "m4", title: "Curvature and Deflection of Beams", count: 20, focus: "Elastic curves, integration methods, boundary conditions and Macaulay's method." },
  { id: "m5", title: "Torsion of Circular Shafts", count: 18, focus: "Torsion equation, stepped and hollow shafts, stiffness and power transmission." },
  { id: "m6", title: "Stress Transformation and Principal Stresses", count: 18, focus: "Plane stress, principal planes, maximum shear stress and Mohr's circle." },
  { id: "m7", title: "Constant-Strength Beams", count: 12, focus: "Designing beam sections to maintain a uniform limiting bending stress." },
];

export default function WO200Course() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => setTheme(loadTheme()), []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <>
      <SiteHeader root="../" theme={theme} onToggleTheme={toggleTheme} local={METALLURGY_COURSE_LINKS("wo200")} />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.eyebrow}>WO200 · Semester III</div>
          <h1>Mechanics of Materials</h1>
          <p>Study how beams and shafts carry loads: determine internal forces, calculate stresses and deflections, and understand the design limits that govern safe sections.</p>
          <div className={styles.stats}>
            <span><strong>7</strong> modules</span>
            <span><strong>126</strong> explained questions</span>
            <span><strong>1</strong> formula reference</span>
          </div>
          <div className={styles.actions}>
            <Link className="btn btn-gold" href="/wo200/learn?m=m1">Start learning</Link>
            <Link className="btn" href="/wo200/learn?m=m1&mode=practice">Practice questions</Link>
            <Link className="btn" href="/wo200/formulas">Formula sheet</Link>
            <Link className="btn" href="/wo200/practice">Past and practice papers</Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.eyebrow}>Course structure</div>
          <h2>Seven modules</h2>
          <div className={styles.moduleGrid}>
            {modules.map((module, index) => (
              <article className={styles.moduleCard} key={module.id}>
                <div className={styles.moduleNumber}>0{index + 1}</div>
                <h3>{module.title}</h3>
                <p>{module.focus}</p>
                <div className={styles.moduleMeta}>{module.count} questions</div>
                <div className={styles.actions}>
                  <Link className="btn" href={"/wo200/learn?m=" + module.id}>Lesson</Link>
                  <Link className="btn" href={"/wo200/learn?m=" + module.id + "&mode=practice"}>Practice</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.outcomes}>
          <div className={styles.eyebrow}>Learning outcomes</div>
          <h2>By the end of the course</h2>
          <ul>
            <li>Determine support reactions and construct shear-force and bending-moment diagrams.</li>
            <li>Calculate bending and transverse shear stresses for standard and unsymmetric sections.</li>
            <li>Find beam slopes and deflections using the elastic-curve equation and integration methods.</li>
            <li>Analyse solid, hollow and stepped shafts under torsion.</li>
            <li>Transform plane stresses and determine principal stresses and maximum shear stress.</li>
            <li>Explain the geometry and design logic of constant-strength beams.</li>
          </ul>
        </section>
      </main>
    </>
  );
}
