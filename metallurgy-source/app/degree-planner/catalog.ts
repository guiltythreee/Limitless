export type CourseCategory =
  | "Basic Science Core"
  | "Engineering Science Core"
  | "Humanities and Social Science Core"
  | "Programme Core"
  | "Programme Specific Elective"
  | "Project"
  | "Mandatory Learning Course"
  | "Minor Course";

export type DegreeCourse = {
  code: string;
  title: string;
  credits: number;
  category: CourseCategory;
  /** The supplied curriculum does not state whether these are GPA-graded. */
  confirmGpaTreatment?: boolean;
};

const rows: DegreeCourse[] = [
  // Basic Science Core
  { code: "CY110", title: "Chemistry", credits: 3, category: "Basic Science Core" },
  { code: "CY111", title: "Chemistry Laboratory", credits: 2, category: "Basic Science Core" },
  { code: "MA110", title: "Engineering Mathematics – I", credits: 3, category: "Basic Science Core" },
  { code: "MA111", title: "Engineering Mathematics – II", credits: 3, category: "Basic Science Core" },
  { code: "PH110", title: "Physics", credits: 4, category: "Basic Science Core" },
  { code: "PH111", title: "Physics Laboratory", credits: 1, category: "Basic Science Core" },

  // Engineering Science Core
  { code: "CS100", title: "Python Programming", credits: 3, category: "Engineering Science Core" },
  { code: "CS101", title: "Python Programming Lab", credits: 2, category: "Engineering Science Core" },
  { code: "EC100", title: "Elements of Electronics and Communication Engineering", credits: 2, category: "Engineering Science Core" },
  { code: "EE110", title: "Elements of Electrical Engineering", credits: 2, category: "Engineering Science Core" },
  { code: "ME110", title: "Elements of Mechanical Engineering", credits: 2, category: "Engineering Science Core" },
  { code: "ME111", title: "Engineering Graphics", credits: 3, category: "Engineering Science Core" },
  { code: "ME200", title: "Workshop", credits: 1, category: "Engineering Science Core" },
  { code: "WO110", title: "Engineering Mechanics", credits: 3, category: "Engineering Science Core" },
  { code: "WO200", title: "Mechanics of Materials", credits: 3, category: "Engineering Science Core" },

  // Humanities and Social Science Core
  { code: "SM110", title: "Professional Communication", credits: 3, category: "Humanities and Social Science Core" },
  { code: "SM300", title: "Engineering Economics", credits: 3, category: "Humanities and Social Science Core" },
  { code: "SM302", title: "Principles of Management", credits: 3, category: "Humanities and Social Science Core" },

  // Programme Core
  { code: "MT160", title: "Introduction to Materials Science & Technology", credits: 4, category: "Programme Core" },
  { code: "MT200", title: "Testing of Materials", credits: 3, category: "Programme Core" },
  { code: "MT201", title: "Metallurgical Thermodynamics & Kinetics", credits: 4, category: "Programme Core" },
  { code: "MT202", title: "Physical Metallurgy", credits: 4, category: "Programme Core" },
  { code: "MT203", title: "Polymer Science and Technology", credits: 3, category: "Programme Core" },
  { code: "MT251", title: "Transport Phenomena", credits: 4, category: "Programme Core" },
  { code: "MT252", title: "Phase Diagrams", credits: 4, category: "Programme Core" },
  { code: "MT253", title: "Principles of Extractive Metallurgy", credits: 4, category: "Programme Core" },
  { code: "MT254", title: "X-ray Diffraction & Electron Microscopy", credits: 4, category: "Programme Core" },
  { code: "MT255", title: "Instrumental Methods of Analysis", credits: 4, category: "Programme Core" },
  { code: "MT256", title: "Measurements and Control", credits: 3, category: "Programme Core" },
  { code: "MT300", title: "Production of Iron and Ferro Alloys", credits: 3, category: "Programme Core" },
  { code: "MT301", title: "Heat Treatment", credits: 4, category: "Programme Core" },
  { code: "MT302", title: "Machine Design", credits: 4, category: "Programme Core" },
  { code: "MT303", title: "Electronic Properties of Materials", credits: 3, category: "Programme Core" },
  { code: "MT304", title: "Physical Metallurgy Lab", credits: 2, category: "Programme Core" },
  { code: "MT305", title: "Extractive Metallurgy Lab", credits: 2, category: "Programme Core" },
  { code: "MT350", title: "Production of Steel", credits: 3, category: "Programme Core" },
  { code: "MT351", title: "Ceramics and Refractories", credits: 3, category: "Programme Core" },
  { code: "MT352", title: "Metallography Lab", credits: 2, category: "Programme Core" },
  { code: "MT353", title: "Ceramics and Polymers Lab", credits: 2, category: "Programme Core" },
  { code: "MT354", title: "Heat Treatment Lab", credits: 2, category: "Programme Core" },
  { code: "MT400", title: "Corrosion Engineering", credits: 4, category: "Programme Core" },
  { code: "MT401", title: "Metal Forming", credits: 3, category: "Programme Core" },
  { code: "MT403", title: "Phase Transformations", credits: 3, category: "Programme Core" },

  // Programme Specific Electives
  { code: "MT306", title: "Fatigue, Fracture and Creep", credits: 3, category: "Programme Specific Elective" },
  { code: "MT307", title: "Fuels and Furnaces", credits: 3, category: "Programme Specific Elective" },
  { code: "MT355", title: "Powder Metallurgy", credits: 3, category: "Programme Specific Elective" },
  { code: "MT356", title: "Joining of Metals", credits: 3, category: "Programme Specific Elective" },
  { code: "MT357", title: "Aerospace Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT402", title: "Foundry Technology", credits: 3, category: "Programme Specific Elective" },
  { code: "MT404", title: "Extraction of Non-Ferrous Metals", credits: 3, category: "Programme Specific Elective" },
  { code: "MT405", title: "Secondary Refining of Steels", credits: 3, category: "Programme Specific Elective" },
  { code: "MT406", title: "Process Plant Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT407", title: "Advanced Engineering Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT408", title: "Thin Films, Coatings and Applications", credits: 3, category: "Programme Specific Elective" },
  { code: "MT409", title: "Nuclear Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT410", title: "Fracture of Engineering Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT451", title: "Composite Materials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT452", title: "Advanced Welding Technology", credits: 3, category: "Programme Specific Elective" },
  { code: "MT453", title: "Surface Engineering", credits: 3, category: "Programme Specific Elective" },
  { code: "MT454", title: "Modeling & Simulation in Materials Processes", credits: 3, category: "Programme Specific Elective" },
  { code: "MT455", title: "Science & Technology of Nanomaterials", credits: 3, category: "Programme Specific Elective" },
  { code: "MT456", title: "Advanced Microscopic Techniques", credits: 3, category: "Programme Specific Elective" },
  { code: "MT457", title: "Smart Materials and Sensors", credits: 3, category: "Programme Specific Elective" },

  // Project
  { code: "MT493", title: "Cornerstone / Capstone Project", credits: 4, category: "Programme Specific Elective" },
  { code: "MT442", title: "Major Project – I", credits: 1, category: "Project" },
  { code: "MT492", title: "Major Project – II", credits: 3, category: "Project" },

  // Mandatory Learning Courses: the supplied curriculum does not specify GPA treatment.
  { code: "CV110", title: "Environmental Studies", credits: 1, category: "Mandatory Learning Course", confirmGpaTreatment: true },
  { code: "SM111", title: "Professional Ethics & Human Values", credits: 1, category: "Mandatory Learning Course", confirmGpaTreatment: true },
  { code: "UC100", title: "Introduction to Design Thinking", credits: 2, category: "Mandatory Learning Course", confirmGpaTreatment: true },
  { code: "UC401", title: "Liberal Arts / Cocurricular / Extracurricular Activities", credits: 10, category: "Mandatory Learning Course", confirmGpaTreatment: true },
  { code: "MT440", title: "Practical Training", credits: 1, category: "Mandatory Learning Course", confirmGpaTreatment: true },
  { code: "MT441", title: "Seminar", credits: 1, category: "Mandatory Learning Course", confirmGpaTreatment: true },

  // Minor courses
  { code: "MT202M", title: "Physical Metallurgy", credits: 4, category: "Minor Course" },
  { code: "MT203M", title: "Polymer Science and Technology", credits: 3, category: "Minor Course" },
  { code: "MT252M", title: "Phase Diagrams", credits: 4, category: "Minor Course" },
  { code: "MT253M", title: "Principles of Extractive Metallurgy", credits: 4, category: "Minor Course" },
  { code: "MT351M", title: "Ceramics and Refractories", credits: 3, category: "Minor Course" },
  { code: "MT494M", title: "Project for Machine Learning Minor", credits: 4, category: "Minor Course" },
];

export const DEGREE_COURSES: DegreeCourse[] = rows;
export const COURSE_CATEGORIES = [...new Set(rows.map((course) => course.category))];

/**
 * Official suggested semester placement from the NITK 2025 B.Tech plan.
 * This is programme-catalogue metadata only; it does not register lesson
 * content or imply that a course has a live learning route.
 */
export type ProgrammeSemester = {
  year: 1 | 2 | 3 | 4;
  semester: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  courseCodes: readonly string[];
  focusCourseCodes?: readonly string[];
  electiveSlots?: number;
  electiveNote?: string;
};

export const PROGRAMME_SEMESTER_PLAN: readonly ProgrammeSemester[] = [
  { year: 1, semester: 1, courseCodes: ["MA110", "PH110", "PH111", "EC100", "EE110", "ME110", "ME111", "SM110", "SM111"] },
  { year: 1, semester: 2, courseCodes: ["CY110", "CY111", "MA111", "CS100", "CS101", "WO110", "MT160", "CV110", "UC100"], focusCourseCodes: ["CY110", "CY111", "MT160"] },
  { year: 2, semester: 3, courseCodes: ["ME200", "WO200", "MT200", "MT201", "MT202", "MT203"] },
  { year: 2, semester: 4, courseCodes: ["MT251", "MT252", "MT253", "MT254", "MT255", "MT256"] },
  { year: 3, semester: 5, courseCodes: ["SM302", "MT300", "MT301", "MT302", "MT303", "MT304", "MT305"] },
  { year: 3, semester: 6, courseCodes: ["SM300", "MT350", "MT351", "MT352", "MT353", "MT354"], electiveSlots: 2, electiveNote: "Two programme elective slots are shown in the suggested plan; specific elective courses are not assigned." },
  { year: 4, semester: 7, courseCodes: ["MT400", "MT401", "MT403", "MT442", "MT440", "MT441", "UC401"], electiveSlots: 2, electiveNote: "Two programme elective slots are shown in the suggested plan; specific elective courses are not assigned." },
  { year: 4, semester: 8, courseCodes: ["MT492"], electiveSlots: 3, electiveNote: "Three programme elective slots are shown in the suggested plan; specific elective courses are not assigned." },
];

/** Programme-specific electives remain a pool unless the official plan assigns one. */
export const PROGRAMME_ELECTIVE_POOL = DEGREE_COURSES.filter(
  (course) => course.category === "Programme Specific Elective",
);


export const HONORS_REQUIREMENT_NOTE =
  "Honors requires at least 15 additional credits from at least five postgraduate courses; the department's DUGC decides the offered courses. Individual PG course options are not listed in the supplied curriculum.";
