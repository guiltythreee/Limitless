import { SEMESTER_FOUR_COURSES } from "./semester-four-courses";

export interface ProgrammeCourse {
  code: string;
  title: string;
  contactHours: string;
  credits: number;
  category: string;
}
export interface ProgrammeSemester {
  number: number;
  year: number;
  courses: readonly ProgrammeCourse[];
  electiveSlots: number;
}

const c = (code: string, title: string, contactHours: string, credits: number, category: string): ProgrammeCourse =>
  ({ code, title, contactHours, credits, category });

/**
 * NITK's suggested plan of study is transposed in the official curriculum PDF:
 * columns I–VIII are semesters and each row is a course position within them.
 * This normalized catalogue records semester placement; it is not a course-content registry.
 */
export const PROGRAMME_SEMESTERS: readonly ProgrammeSemester[] = [
  {
    number: 1, year: 1, electiveSlots: 0,
    courses: [
      c("MA110", "Engineering Mathematics – I", "3–0–0", 3, "BSC"),
      c("PH110", "Physics", "3–1–0", 4, "BSC"),
      c("PH111", "Physics Laboratory", "0–0–2", 1, "BSC"),
      c("EC100", "Elements of Electronics and Communication Engineering", "2–0–0", 2, "ESC"),
      c("EE110", "Elements of Electrical Engineering", "2–0–0", 2, "ESC"),
      c("ME110", "Elements of Mechanical Engineering", "2–0–0", 2, "ESC"),
      c("ME111", "Engineering Graphics", "1–0–3", 3, "ESC"),
      c("SM110", "Professional Communication", "3–0–0", 3, "HSC"),
      c("SM111", "Professional Ethics & Human Values", "1–0–0", 1, "MLC"),
    ],
  },
  {
    number: 2, year: 1, electiveSlots: 0,
    courses: [
      c("CY110", "Chemistry", "3–0–0", 3, "BSC"),
      c("CY111", "Chemistry Laboratory", "0–0–3", 2, "BSC"),
      c("MA111", "Engineering Mathematics – II", "3–0–0", 3, "BSC"),
      c("CS100", "Python Programming", "3–0–0", 3, "ESC"),
      c("CS101", "Python Programming Lab", "0–0–3", 2, "ESC"),
      c("WO110", "Engineering Mechanics", "3–0–0", 3, "ESC"),
      c("MT160", "Introduction to Materials Science & Technology", "3–1–0", 4, "PC"),
      c("CV110", "Environmental Studies", "1–0–0", 1, "MLC"),
      c("UC100", "Introduction to Design Thinking", "2–0–0", 2, "MLC"),
    ],
  },
  {
    number: 3, year: 2, electiveSlots: 0,
    courses: [
      c("ME200", "Workshop", "0–0–2", 1, "ESC"),
      c("WO200", "Mechanics of Materials", "3–0–0", 3, "ESC"),
      c("MT200", "Testing of Materials", "2–0–1", 3, "PC"),
      c("MT201", "Metallurgical Thermodynamics & Kinetics", "3–1–0", 4, "PC"),
      c("MT202", "Physical Metallurgy", "3–1–0", 4, "PC"),
      c("MT203", "Polymer Science and Technology", "3–0–0", 3, "PC"),
    ],
  },
  {
    number: 4, year: 2, electiveSlots: 1,
    courses: SEMESTER_FOUR_COURSES.map((course) => c(course.code, course.title, course.contactHours, course.credits, "PC")),
  },
  {
    number: 5, year: 3, electiveSlots: 0,
    courses: [
      c("SM302", "Principles of Management", "3–0–0", 3, "HSC"),
      c("MT300", "Production of Iron and Ferro Alloys", "3–0–0", 3, "PC"),
      c("MT301", "Heat Treatment", "3–1–0", 4, "PC"),
      c("MT302", "Machine Design", "3–1–0", 4, "PC"),
      c("MT303", "Electronic Properties of Materials", "3–0–0", 3, "PC"),
      c("MT304", "Physical Metallurgy Lab", "0–0–3", 2, "PC"),
      c("MT305", "Extractive Metallurgy Lab", "0–0–3", 2, "PC"),
    ],
  },
  {
    number: 6, year: 3, electiveSlots: 2,
    courses: [
      c("SM300", "Engineering Economics", "3–0–0", 3, "HSC"),
      c("MT350", "Production of Steel", "3–0–0", 3, "PC"),
      c("MT351", "Ceramics and Refractories", "3–0–0", 3, "PC"),
      c("MT352", "Metallography Lab", "0–0–3", 2, "PC"),
      c("MT353", "Ceramics and Polymers Lab", "0–0–3", 2, "PC"),
      c("MT354", "Heat Treatment Lab", "0–0–3", 2, "PC"),
    ],
  },
  {
    number: 7, year: 4, electiveSlots: 2,
    courses: [
      c("MT400", "Corrosion Engineering", "3–0–1", 4, "PC"),
      c("MT401", "Metal Forming", "2–0–1", 3, "PC"),
      c("MT403", "Phase Transformations", "3–0–0", 3, "PC"),
      c("MT442", "Major Project – I", "0–0–2", 1, "MP"),
      c("MT440", "Practical Training", "—", 1, "MLC"),
      c("MT441", "Seminar", "—", 1, "MLC"),
      c("UC401", "Liberal Arts / co-curricular / extracurricular activities", "—", 10, "MLC"),
    ],
  },
  {
    number: 8, year: 4, electiveSlots: 3,
    courses: [c("MT492", "Major Project – II", "0–0–6", 3, "MP")],
  },
] as const;

export const PROGRAMME_ELECTIVE_POOL = [
  ["MT306", "Fatigue, Fracture and Creep", "3–0–0", 3],
  ["MT307", "Fuels and Furnaces", "2–1–0", 3],
  ["MT355", "Powder Metallurgy", "3–0–0", 3],
  ["MT356", "Joining of Metals", "3–0–0", 3],
  ["MT357", "Aerospace Materials", "3–0–0", 3],
  ["MT402", "Foundry Technology", "2–0–1", 3],
  ["MT404", "Extraction of Non-Ferrous Metals", "3–0–0", 3],
  ["MT405", "Secondary Refining of Steels", "3–0–0", 3],
  ["MT406", "Process Plant Materials", "3–0–0", 3],
  ["MT407", "Advanced Engineering Materials", "3–0–0", 3],
  ["MT408", "Thin Films, Coatings and Applications", "3–0–0", 3],
  ["MT409", "Nuclear Materials", "3–0–0", 3],
  ["MT410", "Fracture of Engineering Materials", "3–0–0", 3],
  ["MT451", "Composite Materials", "3–0–0", 3],
  ["MT452", "Advanced Welding Technology", "3–0–0", 3],
  ["MT453", "Surface Engineering", "3–0–0", 3],
  ["MT454", "Modeling & Simulation in Materials Processes", "3–0–0", 3],
  ["MT455", "Science & Technology of Nanomaterials", "3–0–0", 3],
  ["MT456", "Advanced Microscopic Techniques", "3–0–0", 3],
  ["MT457", "Smart Materials and Sensors", "3–0–0", 3],
] as const;

export const PROGRAMME_UNPLACED_COURSES = [
  c("MT493", "Cornerstone / Capstone Project", "0–0–6", 4, "PC"),
  c("MT494M", "Project for Machine Learning Minor", "0–0–6", 4, "Interdisciplinary Minor"),
] as const;

export const MINOR_COURSE_VARIANTS = [
  ["MT202M", "Physical Metallurgy", 4],
  ["MT203M", "Polymer Science and Technology", 3],
  ["MT252M", "Phase Diagrams", 4],
  ["MT253M", "Principles of Extractive Metallurgy", 4],
  ["MT351M", "Ceramics and Refractories", 3],
] as const;

export const semesterCredits = (semester: ProgrammeSemester) =>
  semester.courses.reduce((sum, course) => sum + course.credits, 0);
