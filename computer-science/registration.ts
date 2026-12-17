import { COMPUTER_SCIENCE_CURRICULUM_QUALITY_PROFILE } from "./curriculum-quality-profile";
import type { StudyDisciplineRegistration } from "../shared/studies/contracts";

/**
 * Computer Science is an academic discipline directory, not a published course.
 * The route currently curates trusted external entry points; planned subjects are
 * deliberately not represented as completed internal lessons.
 */
export const COMPUTER_SCIENCE_STUDIES_REGISTRATION = {
  descriptor: {
    id: "computer-science",
    title: "Computer Science",
    description: "A curated academic directory spanning theory, algorithms, programming languages, systems and software engineering.",
    route: "/computer-science",
    status: "active",
    capabilities: ["theory"],
  },
  content: [
    { id: "cs-algorithms-resource", disciplineId: "computer-science", kind: "resource", title: "Algorithms and data structures", description: "Structured algorithms study and problem practice.", route: "https://usaco.guide/" },
    { id: "cs-systems-resource", disciplineId: "computer-science", kind: "resource", title: "Operating systems", description: "A free, comprehensive operating-systems text.", route: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
    { id: "cs-languages-resource", disciplineId: "computer-science", kind: "resource", title: "Programming languages and interpreters", description: "Build a programming language and interpreter from first principles.", route: "https://craftinginterpreters.com/" },
    { id: "cs-cpp-resource", disciplineId: "computer-science", kind: "resource", title: "C++ language", description: "A structured C++ learning reference.", route: "https://www.learncpp.com/" },
    { id: "cs-reference-resource", disciplineId: "computer-science", kind: "resource", title: "C++ standard library reference", description: "Language and standard-library reference.", route: "https://en.cppreference.com/w/" },
  ],
  pathways: [{
    id: "computer-science-entry-path", disciplineId: "computer-science", title: "Computer Science entry path",
    description: "Start with algorithms and programming, then study systems, languages and software engineering.",
    sequenceLabel: "5 curated starting resources · 5 academic branches",
    contentIds: ["cs-algorithms-resource", "cs-cpp-resource", "cs-systems-resource", "cs-languages-resource", "cs-reference-resource"],
  }],
  curriculumQualityProfiles: [COMPUTER_SCIENCE_CURRICULUM_QUALITY_PROFILE],
} satisfies StudyDisciplineRegistration;
