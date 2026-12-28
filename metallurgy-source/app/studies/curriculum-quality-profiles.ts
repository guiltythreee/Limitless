import { MT202_MANIFEST } from "../courses/manifests/mt202";
import { LESSONS } from "../data/lessons";
import { SEMESTER_FOUR_COURSES } from "../semester-four-courses";
import type { CurriculumQualityProfile, CurriculumQualityTopicEvidence } from "../../../shared/studies/contracts";

const lessonRef=(chapterId:string)=>"mt202:"+chapterId+":lesson";
const topicRef=(chapterId:string)=>"mt202:"+chapterId;
const chapters=MT202_MANIFEST.topics.filter(topic=>topic.hasLesson);

const mt202Profile: CurriculumQualityProfile = {
 contractVersion:1,profileId:"metallurgy.mt202",profileRevision:1,
 unitId:"mt202",unitKind:"applied-module",title:MT202_MANIFEST.code+" — "+MT202_MANIFEST.title,
 learner:{
  level:"Undergraduate-level; exact programme alignment remains to be reviewed",
  intendedLearner:"Learners studying physical metallurgy, material structure, defects, deformation, strengthening and diffusion."
 },
 scope:{
  identified:MT202_MANIFEST.topics.map(topic=>topic.title),core:[],elective:[],enrichment:[],
  planned:[],exclusions:[],scopeReviewStatus:"pending"
 },
 prerequisites:[],prerequisiteReviewStatus:"pending",references:[],
 outcomes:chapters.map(topic=>({
  id:"mt202-"+topic.id,
  statement:LESSONS[topic.id]?.aim ?? ("Explain "+topic.title+"."),
  evidence:{
   teaching:[lessonRef(topic.id)],
   demonstration:[lessonRef(topic.id)]
  }
 })),
 parameters:{
  "identity-boundary":{applicability:"required"},
  "reference-provenance":{applicability:"required"},
  "outcome-coverage":{applicability:"required"},
  "prerequisite-integrity":{applicability:"required"},
  "teaching-completeness":{applicability:"required"},
  "practice-completeness":{applicability:"required"},
  "assessment-alignment":{applicability:"required"},
  "accessibility-representation":{applicability:"required"},
  "evidence-provenance":{applicability:"required"}
 },
 domainRequirements:[
  {id:"chapter-question-bank-validation",description:"Use the existing MT202 course validator to verify the chapter-owned question banks, answer keys and detailed solutions; the registered lesson ID is the evidence anchor, not a new question record.",applicability:"required",validationMode:"deterministic",evidenceContentIds:chapters.map(topic=>lessonRef(topic.id))},
  {id:"microstructure-property-reasoning",description:"Review links among atomic bonding, crystal structures, defects and material properties.",applicability:"required",validationMode:"semantic-signal",evidenceContentIds:[lessonRef("ch01"),lessonRef("ch02"),lessonRef("ch05")]},
  {id:"processing-and-phase-transformations",description:"Review solidification, alloy constitution and phase transformations as connected processing/microstructure concepts.",applicability:"required",validationMode:"semantic-signal",evidenceContentIds:[lessonRef("ch03"),lessonRef("ch04")]},
  {id:"deformation-strengthening-diffusion",description:"Review deformation, strengthening and diffusion with engineering assumptions and applications.",applicability:"required",validationMode:"semantic-signal",evidenceContentIds:[lessonRef("ch06"),lessonRef("ch07"),lessonRef("ch08")]},
  {id:"diagrammatic-quantitative-interpretation",description:"A subject reviewer checks whether phase/structure diagrams and quantitative engineering interpretations are taught and assessed.",applicability:"required",validationMode:"human-approval",evidenceContentIds:[lessonRef("ch03"),lessonRef("ch04"),lessonRef("ch08")]}
 ],
 accessibilityReview:{status:"pending"},
 sourceEvidence:{sourcePaths:["metallurgy-source/app/courses/manifests/mt202.ts","metallurgy-source/app/data/lessons.ts","metallurgy-source/public/data/mt202/index.json","metallurgy-source/scripts/validate-courses.mjs"]},
 review:{profileStatus:"draft",independentSampleStatus:"pending"},
 evidenceGranularity:"One registered lesson node per teaching chapter; chapter question banks and detailed solutions are separate JSON payloads validated by metallurgy-source/scripts/validate-courses.mjs. Existing chapter topic IDs resolve the corresponding practice/assessment pool; no new question or assessment IDs are introduced."
};

const semesterFourOutcomeMap: Record<string, readonly {id:string;statement:string;topicIds:readonly string[]}[]> = {
 mt251:[
  {id:"mt251-co1",statement:"Formulate conservation/transport models.",topicIds:["l1","l6"]},
  {id:"mt251-co2",statement:"Calculate flow, heat and mass transfer.",topicIds:["l2","l3","l4","l5"]},
  {id:"mt251-co3",statement:"Critique coupled models.",topicIds:["l6"]}
 ],
 mt252:[
  {id:"mt252-co1",statement:"Apply phase rule/lever rule.",topicIds:["l1","l2","l3"]},
  {id:"mt252-co2",statement:"Interpret binary/ternary equilibria.",topicIds:["l2","l3","l5","l6"]},
  {id:"mt252-co3",statement:"Predict microstructures and validate diagrams.",topicIds:["l3","l4","l6"]}
 ],
 mt253:[
  {id:"mt253-co1",statement:"Balance extraction routes.",topicIds:["l1","l2","l3","l4","l5","l6"]},
  {id:"mt253-co2",statement:"Compare pyro-/hydro-/electrometallurgy.",topicIds:["l3","l4","l5"]},
  {id:"mt253-co3",statement:"Assess recovery and sustainability.",topicIds:["l1","l4","l5","l6"]}
 ],
 mt254:[
  {id:"mt254-co1",statement:"Identify phases/structures.",topicIds:["l1","l2","l3","l4"]},
  {id:"mt254-co2",statement:"Interpret XRD, SEM, EPMA and TEM evidence.",topicIds:["l2","l3","l4","l5","l6"]}
 ],
 mt255:[
  {id:"mt255-co1",statement:"Select analytical methods.",topicIds:["l1","l6"]},
  {id:"mt255-co2",statement:"Interpret thermal, spectroscopic, elemental and surface measurements.",topicIds:["l2","l3","l4","l5"]},
  {id:"mt255-co3",statement:"Quantify uncertainty.",topicIds:["l1","l6"]}
 ],
 mt256:[
  {id:"mt256-co1",statement:"Specify sensors.",topicIds:["l1","l2","l3","l4"]},
  {id:"mt256-co2",statement:"Quantify measurement uncertainty.",topicIds:["l1","l2","l3","l4"]},
  {id:"mt256-co3",statement:"Analyse and validate feedback loops.",topicIds:["l5","l6"]}
 ]
};

const lessonEvidence = (courseId:string, topicId:string, title:string): CurriculumQualityTopicEvidence => {
 const contentId=courseId+":"+topicId+":lesson";
 return {
  topicId:courseId+":"+topicId,title,scopeClass:"core",
  sourcePath:"metallurgy-source/public/data/semester-four/"+courseId+".json",
  sourceLocator:topicId,
  evidenceContentId:contentId,
  concepts:[{
   id:courseId+":"+topicId,
   title,
   archetype:"concept-principle",
   canonicalElements:[
    {kind:"definition",evidence:[{contentId,locator:"sections[0]"}]},
    {kind:"principle",evidence:[{contentId,locator:"sections[1]"}]},
    {kind:"canonical-example",evidence:[{contentId,locator:"examples[0]"},{contentId,locator:"examples[1]"}]}
   ],
   workedExamples:[],
   illustration:{applicability:"recommended",reason:"No verified source-owned visual asset is mapped in this draft; a subject reviewer must decide which concepts require diagrams, micrographs or data plots and attach licensed/original assets with accessible alternatives."},
   practiceFamilies:[{
    id:courseId+"-"+topicId+"-lesson-exercises",
    title:title+" lesson exercises",
    family:"authored short-answer and calculation exercises",
    requiredStages:["independent"],
    stages:[{stage:"independent",evidence:Array.from({length:6},(_,index)=>({contentId,locator:"exercises["+index+"]"}))}]
   }]
  }]
 };
};

const semesterFourProfiles: CurriculumQualityProfile[] = SEMESTER_FOUR_COURSES.map(course=>{
 const courseId=course.code.toLowerCase();
 const outcomeSpecs=semesterFourOutcomeMap[courseId];
 if(!outcomeSpecs) throw new Error("Missing provisional outcome map for "+courseId);
 const outcomes=outcomeSpecs.map(outcome=>{
  const lessonIds=outcome.topicIds.map(topicId=>courseId+":"+topicId+":lesson");
  return {
   id:outcome.id,
   statement:outcome.statement,
   evidence:{
    teaching:lessonIds,
    demonstration:lessonIds,
    practice:lessonIds,
    assessment:lessonIds
   }
  };
 });
 return {
  contractVersion:1,profileId:"metallurgy."+courseId,profileRevision:1,
  unitId:courseId,unitKind:"course",title:course.code+" — "+course.title,
  learner:{
   level:"Undergraduate-level; NITK programme alignment and admission-batch applicability require academic confirmation",
   intendedLearner:"Undergraduate Metallurgical and Materials Engineering learners studying "+course.title+"."
  },
  scope:{
   identified:course.topics.map(topic=>topic.title),core:course.topics.map(topic=>topic.title),elective:[],enrichment:[],
   planned:[],exclusions:[],scopeReviewStatus:"pending"
  },
  prerequisites:[],prerequisiteReviewStatus:"pending",references:[],
  outcomes,
  topicEvidence:course.topics.map(topic=>lessonEvidence(courseId,topic.id,topic.title)),
  parameters:{
   "identity-boundary":{applicability:"required"},
   "reference-provenance":{applicability:"required"},
   "outcome-coverage":{applicability:"required"},
   "prerequisite-integrity":{applicability:"required"},
   "teaching-completeness":{applicability:"required"},
   "practice-completeness":{applicability:"required"},
   "assessment-alignment":{applicability:"required"},
   "accessibility-representation":{applicability:"required"},
   "evidence-provenance":{applicability:"required"}
  },
  domainRequirements:[
   {id:"lesson-example-exercise-locators",description:"Deterministically verify all six registered lesson nodes, four theory sections, two worked-example locators and six solved exercise locators per topic against the source-owned JSON bundle.",applicability:"required",validationMode:"deterministic",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"formative-checkpoint-locators",description:"Map each authored open-response lesson checkpoint as formative assessment evidence; this does not claim a separate formal assessment or grading system.",applicability:"required",validationMode:"deterministic",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"provisional-lesson-outcome-review",description:"These provisional course outcome families are transcribed from the Semester 4 curriculum draft; a subject owner must confirm or revise them against the official admission-batch syllabus and published NITK course outcomes.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"course-reference-baseline",description:"The curriculum draft lists university course-search pages and standard textbooks but does not yet record verified editions, exact inspected sections or issuing-authority metadata. Add reference records only after those details are checked against the official course description and source editions.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"worked-example-completeness",description:"Subject reviewers inspect both source-owned worked examples per lesson for method selection, problem setup, meaningful intermediate reasoning, interpretation, units/conditions and result checks; locator presence alone is not a quality pass.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"metallurgical-engineering-interpretation",description:"Independent subject review checks that models, mechanisms, process-property relationships, diagrams and engineering interpretations are technically correct and appropriate to the course.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"quantitative-units-and-assumptions",description:"Review calculations for dimensional consistency, standard engineering units, stated assumptions, boundary conditions and result checks.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")},
   {id:"cold-solvability-and-practice-progression",description:"A reviewer solves a representative sample using only the taught lessons and declared prerequisites; confirm independent practice is fair and solutions are complete.",applicability:"required",validationMode:"human-approval",evidenceContentIds:course.topics.map(topic=>courseId+":"+topic.id+":lesson")}
  ],
  accessibilityReview:{status:"pending"},
  sourceEvidence:{sourcePaths:["docs/METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md","metallurgy-source/app/semester-four-courses.ts","metallurgy-source/app/semester-four-assessments.ts","metallurgy-source/public/data/semester-four/"+courseId+".json","metallurgy-source/scripts/test-semester-four-content.mjs","metallurgy-source/scripts/test-semester-four-mcq.mjs","metallurgy-source/scripts/test-semester-four-mcq-browser.mjs"]},
  review:{profileStatus:"draft",independentSampleStatus:"pending"},
  evidenceGranularity:"Course outcome statements are taken verbatim from the outcome-family table in docs/METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md and split into individual profile outcomes; they remain draft outcomes pending confirmation against the admission-batch syllabus. Topic evidence classifies the currently authored lesson topics as proposed core scope while scopeReviewStatus remains pending; this is not an approved syllabus classification. Outcome teaching, demonstration, practice and formative-assessment evidence resolves to the existing registered lesson node; its checkpoint locator is `checkpoint`. Topic evidence maps the two source-owned worked examples and six solved exercises by their actual JSON array locators; nested items have no separately authored stable IDs, so no synthetic IDs are invented. Source locators are verified, but structured worked-example quality records remain intentionally empty until a subject reviewer has checked and authored their method/setup/reasoning/interpretation/result-check metadata; the quality audit must retain this finding. Lesson checkpoints are formative assessment evidence, not a separate formal assessment system. The course-specific MCQ option/key layer maps all 36 existing exercises per course to four selectable options and one keyed answer; the shared practice workspace grades selections and reuses each exercise's worked explanation. This is formative practice, not a formal exam. No formal assessment IDs, reference claims or learner progress records are invented."
 } satisfies CurriculumQualityProfile;
});

export const METALLURGY_CURRICULUM_QUALITY_PROFILES: readonly CurriculumQualityProfile[] = [mt202Profile,...semesterFourProfiles];
