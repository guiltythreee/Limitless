export interface SemesterCourseSection {
  code: string;
  title: string;
  contactHours: string;
  credits: number;
}

/**
 * Semester 4 registration supplied by the learner.
 * This is a semester presentation list, not a second course-content registry.
 * Course teaching material remains owned by the course modules when authored.
 */
export const SEMESTER_FOUR_COURSES = [
  { code: "MT251", title: "Transport Phenomena", contactHours: "3–1–0", credits: 4 },
  { code: "MT252", title: "Phase Diagrams", contactHours: "3–1–0", credits: 4 },
  { code: "MT253", title: "Principles of Extractive Metallurgy", contactHours: "3–1–0", credits: 4 },
  { code: "MT254", title: "X-ray Diffraction & Electron Microscopy", contactHours: "3–1–0", credits: 4 },
  { code: "MT255", title: "Instrumental Methods of Analysis", contactHours: "3–0–1", credits: 4 },
  { code: "MT256", title: "Measurements and Control", contactHours: "3–0–0", credits: 3 },
] as const satisfies readonly SemesterCourseSection[];
