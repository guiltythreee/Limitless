import type { CourseManifest } from "../types";
import { capabilities } from "../capabilities";

/** WO200 — Mechanics of Materials. Content is kept separate from MT200. */
export const WO200_MANIFEST: CourseManifest = {
  id: "wo200",
  code: "WO200",
  title: "Mechanics of Materials",
  subtitle: "Beam statics, bending and shear, deflection, torsion and stress transformation",
  description:
    "Seven modules of lessons and 126 explained questions covering beam statics, flexure, beam shear, deflection, torsion, stress transformation and constant-strength beams.",
  symbol: "⌖",
  status: "live",
  route: "wo200",
  storageKey: "mm-wo200-learn-v1",
  contentBase: "data/wo200",
  capabilities: capabilities({
    theory: true,
    drafts: true, // written answers are autosaved to the browser-local WO200 practice key
    formulas: true,
    practice: true,
    review: true,
    units: true,
    practiceScopes: { all: true },
  }),
  units: [
    { id: "m1", num: 1, title: "Beam Statics and Diagrams", topicIds: ["m1"] },
    { id: "m2", num: 2, title: "Bending Stress and Section Properties", topicIds: ["m2"] },
    { id: "m3", num: 3, title: "Shear Stress in Beams", topicIds: ["m3"] },
    { id: "m4", num: 4, title: "Curvature and Deflection of Beams", topicIds: ["m4"] },
    { id: "m5", num: 5, title: "Torsion of Circular Shafts", topicIds: ["m5"] },
    { id: "m6", num: 6, title: "Stress Transformation and Principal Stresses", topicIds: ["m6"] },
    { id: "m7", num: 7, title: "Constant-Strength Beams", topicIds: ["m7"] },
  ],
  topics: [
    { id: "m1", unitId: "m1", num: 1, title: "Beam Statics and Diagrams", count: 18, hasLesson: true },
    { id: "m2", unitId: "m2", num: 2, title: "Bending Stress and Section Properties", count: 20, hasLesson: true },
    { id: "m3", unitId: "m3", num: 3, title: "Shear Stress in Beams", count: 20, hasLesson: true },
    { id: "m4", unitId: "m4", num: 4, title: "Curvature and Deflection of Beams", count: 20, hasLesson: true },
    { id: "m5", unitId: "m5", num: 5, title: "Torsion of Circular Shafts", count: 18, hasLesson: true },
    { id: "m6", unitId: "m6", num: 6, title: "Stress Transformation and Principal Stresses", count: 18, hasLesson: true },
    { id: "m7", unitId: "m7", num: 7, title: "Constant-Strength Beams", count: 12, hasLesson: true },
  ],
  taxonomy: {
    types: [],
    difficulties: [
      { level: 1, name: "Basic" },
      { level: 2, name: "Intermediate" },
      { level: 3, name: "Advanced" },
      { level: 4, name: "Exam challenge" },
    ],
  },
  tools: [],
};
