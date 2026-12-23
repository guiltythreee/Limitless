import { MT202_MANIFEST } from "../courses/manifests/mt202";
import { LESSONS } from "../data/lessons";
import type { CurriculumQualityProfile } from "../../../shared/studies/contracts";

const lessonRef=(chapterId:string)=>"mt202:"+chapterId+":lesson";
const topicRef=(chapterId:string)=>"mt202:"+chapterId;
const chapters=MT202_MANIFEST.topics.filter(topic=>topic.hasLesson);

export const METALLURGY_CURRICULUM_QUALITY_PROFILES: readonly CurriculumQualityProfile[] = [{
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
}];
