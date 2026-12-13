/**
 * Identifier and difficulty vocabulary shared by every study engine module.
 * Disciplines keep their own richer course/question types and only need to satisfy these.
 */
export type CourseId = string;
export type TopicId = string;
export type UnitId = string;
export type Difficulty = 1 | 2 | 3 | 4;
export interface QuestionRef { id: string; topicId: TopicId; difficulty: Difficulty; }
