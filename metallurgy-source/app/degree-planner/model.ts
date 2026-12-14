export const DEGREE_PLANNER_STORAGE_KEY = "mm-degree-planner-v1";

export type PlannedCourse = {
  id: string;
  code: string;
  title: string;
  credits: number;
  category: string;
  semester: number;
  gradePoint: number | null;
  gpaIncluded: boolean | null;
  /** True when this course credit is already included in the starting CGPA denominator. */
  repeatOfBaseline: boolean;
  previousGradePoint: number | null;
  difficulty: number;
  confidence: number;
};

export type DegreePlan = {
  currentCgpa: number | null;
  currentCgpaCredits: number | null;
  targetCgpa: number;
  weeklyStudyHours: number;
  entries: PlannedCourse[];
};

export const DEFAULT_DEGREE_PLAN: DegreePlan = {
  currentCgpa: null,
  currentCgpaCredits: null,
  targetCgpa: 8,
  weeklyStudyHours: 24,
  entries: [],
};

export const GRADE_POINT_OPTIONS = [
  { point: 10, label: "10 · AA" },
  { point: 9, label: "9 · AB" },
  { point: 8, label: "8 · BB" },
  { point: 7, label: "7 · BC" },
  { point: 6, label: "6 · CC" },
  { point: 5, label: "5 · CD" },
  { point: 4, label: "4 · DD" },
  { point: 0, label: "0 · zero-point / failed grade" },
] as const;

const VALID_GRADE_POINTS = new Set<number>(GRADE_POINT_OPTIONS.map((option) => option.point));
const VALID_SEMESTERS = new Set([4, 5, 6, 7, 8]);

export function createPlannedCourse(
  course: { code: string; title: string; credits: number; category: string; confirmGpaTreatment?: boolean },
  semester: number,
  id = `${course.code.toLowerCase()}-s${semester}`,
): PlannedCourse {
  return {
    id,
    code: course.code,
    title: course.title,
    credits: course.credits,
    category: course.category,
    semester,
    gradePoint: null,
    gpaIncluded: course.confirmGpaTreatment ? null : true,
    repeatOfBaseline: false,
    previousGradePoint: null,
    difficulty: 3,
    confidence: 3,
  };
}

function safeNumber(value: unknown, fallback: number | null): number | null {
  if (value === null || value === undefined || value === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function sanitiseDegreePlan(value: unknown): DegreePlan {
  if (!value || typeof value !== "object") return { ...DEFAULT_DEGREE_PLAN, entries: [] };
  const source = value as Record<string, unknown>;
  const rawEntries = Array.isArray(source.entries) ? source.entries : [];
  const seenCodes = new Set<string>();
  const entries: PlannedCourse[] = [];

  for (const raw of rawEntries.slice(0, 100)) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const code = typeof item.code === "string" ? item.code.trim().slice(0, 24) : "";
    const id = typeof item.id === "string" ? item.id.slice(0, 80) : "";
    const title = typeof item.title === "string" ? item.title.trim().slice(0, 180) : "";
    const credits = safeNumber(item.credits, null);
    const semester = safeNumber(item.semester, null);
    if (!code || !id || !title || credits === null || credits <= 0 || credits > 50 ||
      semester === null || !VALID_SEMESTERS.has(semester)) continue;
    const codeKey = code.toUpperCase();
    if (seenCodes.has(codeKey)) continue;
    seenCodes.add(codeKey);
    const rawGpa = item.gpaIncluded;
    const gpaIncluded = rawGpa === true || rawGpa === false ? rawGpa : null;
    const grade = safeNumber(item.gradePoint, null);
    const previousGrade = safeNumber(item.previousGradePoint, null);
    const difficulty = Math.min(5, Math.max(1, Math.round(safeNumber(item.difficulty, 3) ?? 3)));
    const confidence = Math.min(5, Math.max(1, Math.round(safeNumber(item.confidence, 3) ?? 3)));
    entries.push({
      id,
      code,
      title,
      credits,
      category: typeof item.category === "string" ? item.category.slice(0, 80) : "Custom course",
      semester,
      gradePoint: grade !== null && VALID_GRADE_POINTS.has(grade) ? grade : null,
      gpaIncluded,
      repeatOfBaseline: item.repeatOfBaseline === true,
      previousGradePoint: previousGrade !== null && VALID_GRADE_POINTS.has(previousGrade) ? previousGrade : null,
      difficulty,
      confidence,
    });
  }

  const currentCgpa = safeNumber(source.currentCgpa, null);
  const currentCgpaCredits = safeNumber(source.currentCgpaCredits, null);
  const targetCgpa = safeNumber(source.targetCgpa, DEFAULT_DEGREE_PLAN.targetCgpa) ?? DEFAULT_DEGREE_PLAN.targetCgpa;
  const weeklyStudyHours = safeNumber(source.weeklyStudyHours, DEFAULT_DEGREE_PLAN.weeklyStudyHours) ?? DEFAULT_DEGREE_PLAN.weeklyStudyHours;

  return {
    currentCgpa: currentCgpa !== null && currentCgpa >= 0 && currentCgpa <= 10 ? currentCgpa : null,
    currentCgpaCredits: currentCgpaCredits !== null && currentCgpaCredits >= 0 ? currentCgpaCredits : null,
    targetCgpa: Math.min(10, Math.max(0, targetCgpa)),
    weeklyStudyHours: Math.min(100, Math.max(0, weeklyStudyHours)),
    entries,
  };
}

export type SemesterMetrics = {
  semester: number;
  plannedCredits: number;
  gpaCredits: number;
  repeatCredits: number;
  gradedCredits: number;
  sgpa: number | null;
};

export type DegreePlanMetrics = {
  plannedCourseCount: number;
  plannedCredits: number;
  gpaCredits: number;
  repeatCredits: number;
  unconfirmedGpaCourses: number;
  pendingGradeCourses: number;
  assignedGradeCredits: number;
  projectedCgpa: number | null;
  requiredAverage: number | null;
  targetAlreadyMet: boolean;
  targetImpossible: boolean;
  semesters: SemesterMetrics[];
};

export function calculateDegreePlanMetrics(plan: DegreePlan): DegreePlanMetrics {
  const entries = plan.entries.filter((entry) => Number.isFinite(entry.credits) && entry.credits > 0);
  const gpaEntries = entries.filter((entry) => entry.gpaIncluded === true);
  const newGpaEntries = gpaEntries.filter((entry) => !entry.repeatOfBaseline);
  const repeatEntries = gpaEntries.filter((entry) => entry.repeatOfBaseline);
  const assignedNewEntries = newGpaEntries.filter((entry) => entry.gradePoint !== null && VALID_GRADE_POINTS.has(entry.gradePoint));
  const assignedRepeatEntries = repeatEntries.filter((entry) =>
    entry.gradePoint !== null && VALID_GRADE_POINTS.has(entry.gradePoint) &&
    entry.previousGradePoint !== null && VALID_GRADE_POINTS.has(entry.previousGradePoint));
  const plannedCredits = entries.reduce((sum, entry) => sum + entry.credits, 0);
  // Retaken course credits are already in the starting CGPA denominator.
  const gpaCredits = newGpaEntries.reduce((sum, entry) => sum + entry.credits, 0);
  const repeatCredits = repeatEntries.reduce((sum, entry) => sum + entry.credits, 0);
  const assignedNewCredits = assignedNewEntries.reduce((sum, entry) => sum + entry.credits, 0);
  const assignedGradeCredits = assignedNewCredits + assignedRepeatEntries.reduce((sum, entry) => sum + entry.credits, 0);
  const earnedFuturePoints = assignedNewEntries.reduce((sum, entry) => sum + entry.credits * (entry.gradePoint ?? 0), 0);
  const repeatPointDelta = assignedRepeatEntries.reduce((sum, entry) =>
    sum + entry.credits * ((entry.gradePoint ?? 0) - (entry.previousGradePoint ?? 0)), 0);
  const validBaseline = plan.currentCgpa !== null && plan.currentCgpa >= 0 && plan.currentCgpa <= 10 &&
    plan.currentCgpaCredits !== null && plan.currentCgpaCredits > 0;
  const currentPoints = validBaseline ? plan.currentCgpa! * plan.currentCgpaCredits! : 0;
  const projectedCgpa = validBaseline && (assignedNewCredits > 0 || assignedRepeatEntries.length > 0)
    ? (currentPoints + earnedFuturePoints + repeatPointDelta) / (plan.currentCgpaCredits! + assignedNewCredits)
    : null;
  const requiredAverage = validBaseline && gpaCredits > 0
    ? (plan.targetCgpa * (plan.currentCgpaCredits! + gpaCredits) - currentPoints - repeatPointDelta) / gpaCredits
    : null;

  const semesters = [4, 5, 6, 7, 8].map((semester) => {
    const semesterEntries = entries.filter((entry) => entry.semester === semester);
    const semesterGpaEntries = semesterEntries.filter((entry) => entry.gpaIncluded === true);
    const semesterGraded = semesterGpaEntries.filter((entry) => entry.gradePoint !== null && VALID_GRADE_POINTS.has(entry.gradePoint));
    const gradedCredits = semesterGraded.reduce((sum, entry) => sum + entry.credits, 0);
    const gradePoints = semesterGraded.reduce((sum, entry) => sum + entry.credits * (entry.gradePoint ?? 0), 0);
    return {
      semester,
      plannedCredits: semesterEntries.reduce((sum, entry) => sum + entry.credits, 0),
      gpaCredits: semesterGpaEntries.reduce((sum, entry) => sum + entry.credits, 0),
      repeatCredits: semesterGpaEntries.filter((entry) => entry.repeatOfBaseline).reduce((sum, entry) => sum + entry.credits, 0),
      gradedCredits,
      sgpa: gradedCredits > 0 ? gradePoints / gradedCredits : null,
    };
  });

  return {
    plannedCourseCount: entries.length,
    plannedCredits,
    gpaCredits,
    repeatCredits,
    unconfirmedGpaCourses: entries.filter((entry) => entry.gpaIncluded === null).length,
    pendingGradeCourses: gpaEntries.filter((entry) => entry.gradePoint === null || (entry.repeatOfBaseline && entry.previousGradePoint === null)).length,
    assignedGradeCredits,
    projectedCgpa,
    requiredAverage,
    targetAlreadyMet: requiredAverage !== null && requiredAverage <= 0,
    targetImpossible: requiredAverage !== null && requiredAverage > 10,
    semesters,
  };
}

/**
 * Splits weekly study time for one semester. Priority rises with course credits,
 * difficulty and low confidence. The output is rounded to 0.1 h and sums back
 * to the requested weekly total; it is a planning heuristic, not a grade model.
 */
export function calculateWeeklyAllocations(
  entries: PlannedCourse[],
  weeklyHours: number,
): Array<{ entryId: string; hours: number; weight: number }> {
  const courses = entries.filter((entry) => entry.credits > 0);
  const totalHours = Number.isFinite(weeklyHours) ? Math.max(0, Math.min(100, weeklyHours)) : 0;
  if (!courses.length || totalHours === 0) {
    return courses.map((entry) => ({ entryId: entry.id, hours: 0, weight: entry.credits * entry.difficulty * (6 - entry.confidence) }));
  }
  const weights = courses.map((entry) => ({
    entryId: entry.id,
    weight: entry.credits * Math.max(1, entry.difficulty) * (6 - Math.min(5, Math.max(1, entry.confidence))),
  }));
  const weightTotal = weights.reduce((sum, row) => sum + row.weight, 0);
  const unitsTotal = Math.round(totalHours * 10);
  const raw = weights.map((row) => {
    const exact = weightTotal > 0 ? unitsTotal * row.weight / weightTotal : unitsTotal / weights.length;
    const units = Math.floor(exact);
    return { ...row, units, remainder: exact - units };
  });
  let remaining = unitsTotal - raw.reduce((sum, row) => sum + row.units, 0);
  const order = [...raw].sort((a, b) => b.remainder - a.remainder || a.entryId.localeCompare(b.entryId));
  for (let i = 0; i < remaining; i++) order[i % order.length].units += 1;
  const unitsById = new Map(raw.map((row) => [row.entryId, row.units]));
  return weights.map((row) => ({
    entryId: row.entryId,
    hours: (unitsById.get(row.entryId) ?? 0) / 10,
    weight: row.weight,
  }));
}
