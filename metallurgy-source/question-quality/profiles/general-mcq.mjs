import { registerProfile } from "./registry.mjs";

registerProfile({
  id: "general.single-choice.v1",
  version: "1.0.0",
  discipline: "general",
  format: "single-choice",
  rules: {
    optionCount: 4,
    requireExplanation: true,
    requireSource: true,
    requireDifficulty: true,
    allowMultipleCorrect: false,
  },
});


/** Opt-in LQAS-1.0 profile; registering it does not enroll any live bank. */
registerProfile({
  id: "general.single-choice.lqas.v1",
  version: "1.0.0",
  discipline: "general",
  format: "single-choice",
  rules: {
    optionCount: 4,
    requireExplanation: true,
    requireSource: true,
    requireDifficulty: true,
    allowMultipleCorrect: false,
    requireOptionRationales: true,
    minimumOptionRationaleWords: 6,
    requireMisconceptionTags: true,
    warnOptionLengthGiveaway: true,
  },
});
