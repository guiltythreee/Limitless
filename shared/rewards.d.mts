export type ActivityClass =
  | "micro-practice"
  | "standard-task"
  | "focused-practice"
  | "assessment"
  | "unit-milestone"
  | "major-completion"
  | "bespoke-project"
  | "rated-problem";
export type DifficultyTier = "foundational" | "intermediate" | "advanced";
export type RewardRecord = {
  policyVersion: "LSR-1";
  eventId: string;
  moduleId: string;
  itemId: string;
  ts: number;
  activityClass: ActivityClass;
  difficulty: DifficultyTier;
  completionEvidence: string;
  completed: boolean;
  eligible: boolean;
  reason: string;
  countsTowardRepeatCap: boolean;
  repeatOrdinal: number;
  baseExp: number;
  difficultyMultiplier: number;
  correctnessWeight?: number;
  qualityBonus: number;
  passBonus: number;
  totalExp: number;
  checkpointId: string | null;
};
export type RewardInput = {
  eventId: string;
  moduleId: string;
  itemId: string;
  ts: number;
  activityClass: ActivityClass;
  difficulty: DifficultyTier;
  completionEvidence: string;
  completed: boolean;
  quality?: number;
  problemRating?: number;
  questionCount?: number;
  correctness?: number;
  passed?: boolean;
  checkpointId?: string | null;
  assignedBaseExp?: number;
};
export const REWARD_POLICY_VERSION: "LSR-1";
export const ACTIVITY_BASE_EXP: Readonly<Record<Exclude<ActivityClass, "bespoke-project">, number>>;
export const DIFFICULTY_MULTIPLIER: Readonly<Record<DifficultyTier, number>>;
export const REPEAT_POLICY: Readonly<{ fullAwardsPerItemPerDay: number; laterRepeatExp: 0 }>;
export const CHECKPOINT_PASS_THRESHOLD: number;
export const QUALITY_BONUS_THRESHOLD: number;
export const QUALITY_BONUS_CAP: number;
export type RewardUnlock = { level: number; id: string; slot: "title" | "emblem" | "effect"; name: string; description: string };
export const UNIVERSAL_REWARD_UNLOCKS: readonly RewardUnlock[];
export function unlockedRewardsForLevel(level: number): RewardUnlock[];
export function nextRewardForLevel(level: number): RewardUnlock | null;
export const REWARD_SOURCE_REGISTRY: readonly { moduleId: string; label: string; storageKey: string; shape: "rewardLedger" }[];
export function localDayKey(timestamp: number): string;
export function sanitiseRewardRecord(value: unknown): RewardRecord | null;
export function sanitiseRewardRecords(raw: unknown): RewardRecord[];
export const REWARD_ARCHIVE_VERSION: 1;
export const REWARD_RECENT_RECORD_LIMIT: 20;
export function decodeRewardLedgerArchive(raw: unknown): RewardRecord[];
export function encodeRewardLedgerArchive(records: readonly RewardRecord[]): { version: 1; strings: string[]; records: unknown[][] };
export function isValidRewardLedgerArchive(raw: unknown): boolean;
export function readRewardLedger(payload: unknown): RewardRecord[];
export function compactRewardLedgerPayload(payload: unknown, recentLimit?: number): Record<string, unknown> & { rewardLedgerArchive: { version: 1; strings: string[]; records: unknown[][] }; rewardLedger: RewardRecord[] };
export function calculateReward(input: RewardInput, priorRecords?: readonly RewardRecord[]): RewardRecord;
export function buildRewardRecords(input: RewardInput, priorRecords?: readonly RewardRecord[]): RewardRecord[];
export function levelForExp(value: number): { level: number; currentLevelStart: number; nextLevelAt: number; xpIntoLevel: number; xpForNextLevel: number; xpToNextLevel: number; progressPct: number };
export function summariseRewards(records: readonly RewardRecord[]): { totalExp: number; awardCount: number; recordCount: number; level: ReturnType<typeof levelForExp>; unlockedRewards: RewardUnlock[]; nextReward: RewardUnlock | null; byModule: { moduleId: string; exp: number; awards: number }[]; recentAwards: RewardRecord[] };
export function readGlobalRewardSummary(storage: { getItem(key: string): string | null }): ReturnType<typeof summariseRewards> & { sources: { moduleId: string; label: string; exp: number; awards: number }[]; registeredModules: { moduleId: string; label: string }[] };
export function dispatchRewardUpdate(): void;

export interface ActivityClassDef {
  readonly baseExp: number;
  readonly resolveBase?: (input: RewardInput) => number;
  readonly difficultyMultiplier?: boolean;
  readonly validate?: (input: RewardInput) => boolean;
  readonly dailyBudget?: boolean;
  readonly correctnessFloor?: number;
}
export const ACTIVITY_CLASS_DEFS: Readonly<Record<string, ActivityClassDef>>;
export function ratedProblemBaseExp(rating: number | undefined): number;
export function assessmentBaseExp(questionCount: number | undefined): number;
export const DAILY_PRACTICE_POLICY: Readonly<{ fullRateExp: number; reducedRateExp: number; reducedMultiplier: number; exemptModules: readonly string[] }>;
export function applyDailyPracticeBudget(rawExp: number, usedToday: number): number;
