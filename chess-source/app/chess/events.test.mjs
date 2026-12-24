import assert from "node:assert/strict";
import test from "node:test";
import {
  CHESS_EVENT_STORAGE_KEY,
  MAX_CHESS_EVENTS,
  buildChessAnalytics,
  createChessEventStore,
  isChessAttemptEvent,
} from "./events.ts";

class MemoryStorage {
  values = new Map();
  failNextWrite = false;
  failReads = false;
  getItem(key) {
    if (this.failReads) throw new Error("read blocked");
    return this.values.has(key) ? this.values.get(key) : null;
  }
  setItem(key, value) {
    if (this.failNextWrite) {
      this.failNextWrite = false;
      throw new Error("quota exceeded");
    }
    this.values.set(key, String(value));
  }
}

function event(overrides = {}) {
  const startedAt = 1_700_000_000_000;
  return {
    schemaVersion: 1,
    id: "event-1",
    sessionId: "session-1",
    puzzleId: "king-protection-mate-in-one",
    puzzleSetVersion: "starter-v1",
    source: "curated",
    fen: "7k/6pp/5KQ1/8/8/8/8/8 w - - 0 1",
    skillIds: ["mate-in-one", "king-safety"],
    attemptNumber: 1,
    moveUci: "g6g7",
    san: "Qxg7#",
    candidateMoves: ["g6g7"],
    correct: true,
    startedAt,
    occurredAt: startedAt + 2500,
    elapsedMs: 2500,
    hintsUsed: 0,
    solutionShown: false,
    mode: "practice",
    ...overrides,
  };
}

test("first read is non-mutating; attempts persist and reload", () => {
  const storage = new MemoryStorage();
  const store = createChessEventStore(storage);
  const loaded = store.load();
  assert.equal(loaded.status, "available");
  assert.deepEqual(loaded.events, []);
  assert.equal(storage.values.has(CHESS_EVENT_STORAGE_KEY), false);

  const saved = store.append(event());
  assert.equal(saved.status, "available");
  assert.equal(saved.events.length, 1);
  assert.equal(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).schemaVersion, 1);

  const reloaded = createChessEventStore(storage).load();
  assert.equal(reloaded.events.length, 1);
  assert.equal(reloaded.events[0].moveUci, "g6g7");
});

test("malformed and unknown-version records are preserved, never overwritten", () => {
  const storage = new MemoryStorage();
  storage.setItem(CHESS_EVENT_STORAGE_KEY, "{not-json");
  const malformed = createChessEventStore(storage);
  assert.equal(malformed.load().status, "invalid");
  assert.equal(malformed.append(event()).status, "invalid");
  assert.equal(malformed.export(), "{not-json");

  storage.setItem(CHESS_EVENT_STORAGE_KEY, JSON.stringify({ schemaVersion: 9, events: [] }));
  const unsupported = createChessEventStore(storage);
  assert.equal(unsupported.load().status, "unsupported");
  assert.equal(unsupported.append(event()).status, "unsupported");
  assert.deepEqual(JSON.parse(unsupported.export()), { schemaVersion: 9, events: [] });
});

test("write failure retains the unsaved event and can be retried", () => {
  const storage = new MemoryStorage();
  const store = createChessEventStore(storage);
  store.load();
  storage.failNextWrite = true;
  const failed = store.append(event());
  assert.equal(failed.status, "write-failed");
  assert.equal(failed.pending, true);
  assert.equal(failed.events.length, 1);
  assert.equal(storage.getItem(CHESS_EVENT_STORAGE_KEY), null);

  assert.equal(store.retry(), true);
  assert.equal(store.snapshot().status, "available");
  assert.equal(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).events.length, 1);
});

test("a stale tab cannot overwrite a newer history and can export its pending attempt", () => {
  const storage = new MemoryStorage();
  const first = createChessEventStore(storage);
  const stale = createChessEventStore(storage);
  first.load();
  stale.load();
  first.append(event({ id: "first-event" }));
  const conflict = stale.append(event({ id: "stale-event", puzzleId: "other-puzzle" }));
  assert.equal(conflict.status, "conflict");
  assert.equal(conflict.pending, true);
  assert.equal(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).events.length, 1);
  const exportedConflict = JSON.parse(stale.export());
  assert.equal(exportedConflict.events[0].id, "stale-event");
  assert.equal(JSON.parse(exportedConflict.conflictingRecord).events[0].id, "first-event");
  assert.equal(stale.retry(), false);
});

test("clear removes only event history after a verified read", () => {
  const storage = new MemoryStorage();
  const store = createChessEventStore(storage);
  store.load();
  store.append(event());
  const cleared = store.clear();
  assert.equal(cleared.status, "available");
  assert.deepEqual(cleared.events, []);
  assert.deepEqual(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).events, []);
});

test("analytics records assistance and withholds mastery until five distinct puzzles", () => {
  const base = 1_700_000_000_000;
  const events = [
    event({ id: "a", puzzleId: "puzzle-a", occurredAt: base + 1_000, correct: false }),
    event({ id: "b", puzzleId: "puzzle-b", occurredAt: base + 2_000, correct: true, hintsUsed: 1 }),
    event({ id: "c", puzzleId: "puzzle-c", occurredAt: base + 3_000, correct: true }),
  ];
  const analytics = buildChessAnalytics(events, base + 3_000 + 2 * 86_400_000);
  assert.equal(analytics.totalAttempts, 3);
  assert.equal(analytics.correctAttempts, 2);
  assert.equal(analytics.accuracyPercent, 67);
  assert.equal(analytics.assistedAttempts, 1);
  assert.equal(analytics.mastery[0].status, "insufficient-data");
  assert.equal(analytics.mastery[0].distinctQuestions, 3);
  assert.equal(analytics.revisionQueue.length, 1);
});


test("read failure blocks writes until a safe reload succeeds",()=>{
  const storage=new MemoryStorage();
  storage.failReads=true;
  const store=createChessEventStore(storage);
  assert.equal(store.load().status,"read-failed");
  assert.equal(store.append(event()).status,"read-failed");
  assert.equal(storage.values.has(CHESS_EVENT_STORAGE_KEY),false);
  storage.failReads=false;
  assert.equal(store.load().status,"available");
  assert.equal(store.append(event()).status,"available");
  assert.equal(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).events.length,1);
});

test("malformed event rows are preserved instead of silently discarded",()=>{
  const storage=new MemoryStorage();
  const raw=JSON.stringify({schemaVersion:1,events:[{id:"partial"}]});
  storage.setItem(CHESS_EVENT_STORAGE_KEY,raw);
  const store=createChessEventStore(storage);
  assert.equal(store.load().status,"invalid");
  assert.equal(store.append(event()).status,"invalid");
  assert.equal(store.export(),raw);
});


test("history cap preserves all existing attempts and supports an explicit clear",()=>{
  const storage=new MemoryStorage();
  const records=Array.from({length:MAX_CHESS_EVENTS},(_,index)=>event({
    id:"attempt-"+index,
    puzzleId:"puzzle-"+index,
  }));
  storage.setItem(CHESS_EVENT_STORAGE_KEY,JSON.stringify({schemaVersion:1,events:records}));
  const store=createChessEventStore(storage);
  assert.equal(store.load().status,"limit-reached");
  assert.equal(store.snapshot().events.length,MAX_CHESS_EVENTS);
  assert.equal(store.append(event({id:"over-cap"})).status,"limit-reached");
  assert.equal(store.snapshot().events.length,MAX_CHESS_EVENTS);
  const cleared=store.clear();
  assert.equal(cleared.status,"available");
  assert.equal(cleared.events.length,0);
  assert.equal(JSON.parse(storage.getItem(CHESS_EVENT_STORAGE_KEY)).events.length,0);
});


test("context-only Lichess attempts are retained without inventing skill evidence",()=>{
  const generalPractice=event({source:"lichess",skillIds:[]});
  assert.equal(isChessAttemptEvent(generalPractice),true);
  const invalidCurated=event({source:"curated",skillIds:[]});
  assert.equal(isChessAttemptEvent(invalidCurated),false);
  const storage=new MemoryStorage();
  const store=createChessEventStore(storage);
  store.load();
  const saved=store.append(generalPractice);
  assert.equal(saved.status,"available");
  assert.equal(saved.events.length,1);
  assert.deepEqual(saved.events[0].skillIds,[]);
  const analytics=buildChessAnalytics(saved.events,generalPractice.occurredAt);
  assert.equal(analytics.totalAttempts,1);
  assert.deepEqual(analytics.mastery,[]);
});


test("revision queue prioritizes repeated misses and keeps dataset/source identities separate",()=>{
  const base=1_700_000_000_000;
  const events=[
    event({id:"miss-a1",source:"lichess",puzzleId:"repeat",puzzleSetVersion:"set-a",correct:false,occurredAt:base+1}),
    event({id:"miss-a2",source:"lichess",puzzleId:"repeat",puzzleSetVersion:"set-a",correct:false,occurredAt:base+2}),
    event({id:"miss-b",source:"lichess",puzzleId:"single",puzzleSetVersion:"set-a",correct:false,occurredAt:base+3}),
    event({id:"miss-other-set",source:"lichess",puzzleId:"repeat",puzzleSetVersion:"set-b",correct:false,occurredAt:base+4}),
    event({id:"miss-other-source",source:"curated",puzzleId:"repeat",puzzleSetVersion:"set-a",correct:false,occurredAt:base+5}),
  ];
  const analytics=buildChessAnalytics(events,base+3*86_400_000);
  assert.equal(analytics.revisionQueue.length,4);
  assert.equal(analytics.revisionQueue[0].puzzleId,"repeat");
  assert.equal(analytics.revisionQueue[0].incorrectAttempts,2);
  assert.equal(analytics.revisionQueue[0].source,"lichess");
  assert.equal(analytics.revisionQueue[0].puzzleSetVersion,"set-a");
  assert.deepEqual(analytics.revisionQueue.slice(1).map(item=>item.incorrectAttempts),[1,1,1]);
});
