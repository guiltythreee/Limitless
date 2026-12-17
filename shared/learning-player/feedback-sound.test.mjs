import assert from "node:assert/strict";
import {
  DEFAULT_LEARNING_FEEDBACK_PREFERENCES,
  LEARNING_FEEDBACK_STORAGE_KEY,
  createLearningFeedbackAudioEngine,
  normalizeLearningFeedbackPreferences,
  readLearningFeedbackPreferences,
  updateLearningFeedbackPreferences,
  writeLearningFeedbackPreferences,
} from "./feedback-sound.ts";

class MemoryStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
}

const storage = new MemoryStorage();
assert.deepEqual(readLearningFeedbackPreferences(storage), DEFAULT_LEARNING_FEEDBACK_PREFERENCES);
assert.deepEqual(normalizeLearningFeedbackPreferences({ enabled: false, volume: 150 }), {
  enabled: false, answerFeedback: true, typingSounds: true, volume: 100,
});
writeLearningFeedbackPreferences({
  enabled: true, answerFeedback: false, typingSounds: true, volume: 45,
}, storage);
assert.deepEqual(JSON.parse(storage.getItem(LEARNING_FEEDBACK_STORAGE_KEY)), {
  enabled: true, answerFeedback: false, typingSounds: true, volume: 45,
});
assert.deepEqual(updateLearningFeedbackPreferences({ answerFeedback: true, volume: -10 }, storage), {
  enabled: true, answerFeedback: true, typingSounds: true, volume: 0,
});

function fakeAudioContext() {
  const calls = { frequencies: [], gains: [], starts: 0, stops: 0, resumes: 0 };
  const makeParam = (onSet) => ({
    value: 0,
    setValueAtTime(value) { onSet(value); },
    exponentialRampToValueAtTime() {},
  });
  const context = {
    state: "suspended",
    currentTime: 1,
    destination: {},
    resume() { calls.resumes += 1; this.state = "running"; return Promise.resolve(); },
    close() { this.state = "closed"; return Promise.resolve(); },
    createOscillator() {
      return {
        type: "sine",
        frequency: makeParam((value) => calls.frequencies.push(value)),
        connect() {},
        start() { calls.starts += 1; },
        stop() { calls.stops += 1; },
      };
    },
    createGain() {
      return { gain: makeParam((value) => calls.gains.push(value)), connect() {} };
    },
  };
  return { context, calls };
}

let preferences = { enabled: true, answerFeedback: true, typingSounds: true, volume: 50 };
const fake = fakeAudioContext();
const engine = createLearningFeedbackAudioEngine(() => preferences, () => fake.context);
assert.equal(engine.playAnswer("correct"), true);
assert.deepEqual(fake.calls.frequencies, [880]);
assert.deepEqual(fake.calls.gains, [0.06]);
assert.equal(fake.calls.starts, 1);
assert.equal(fake.calls.stops, 1);
assert.equal(fake.calls.resumes, 1);

assert.equal(engine.playAnswer("incorrect"), false);
fake.context.currentTime += 0.2;
assert.equal(engine.playAnswer("incorrect"), true);
assert.equal(fake.calls.frequencies.at(-1), 220);

preferences = { ...preferences, answerFeedback: false };
fake.context.currentTime += 0.2;
assert.equal(engine.playAnswer("partial"), false);
preferences = { ...preferences, enabled: false, answerFeedback: true };
fake.context.currentTime += 0.2;
assert.equal(engine.playAnswer("correct"), false);
engine.close();

console.log("Learning feedback preferences, persistence, throttling and generated answer tones passed.");
