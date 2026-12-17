/* ==================================================================
   Math Trainer — Run / session state  (Phase 4b)

   Owns the TEMPORARY run/session state and its lifecycle transitions.
   Everything here is reset between runs and is never persisted.

   Responsibilities:
     • createRun(cfg)   — build a run object from a resolved start config (pure)
     • startRun(cfg)    — install a newly created run as the current state
     • getState()       — return the current run object, or null between runs
     • nextQuestion()   — select the next question for the current run
     • markEnded()      — flag the current run as ended
     • reset()          — clear the current run between runs

   game.js owns: the game clock timer, DOM rendering, input wiring,
   answer resolution (which runs against this state), user prefs, and
   persistence through MathStorage.
   ================================================================== */
(function (root, E) {
  'use strict';

  var state = null;   // the current run object, or null between runs

  /* Build a run object from a fully resolved start configuration.
     Pure: no DOM, no storage, no timer, no game.js rule tables. */
  function createRun(cfg) {
    var trick = cfg.trick || null;
    var adaptivePlan=cfg.adaptivePlan&&Array.isArray(cfg.adaptivePlan.slots)?cfg.adaptivePlan:null;
    var count = trick ? cfg.trickPhase.count : (adaptivePlan ? adaptivePlan.slots.length : (cfg.modeId === 'drill' ? 40 : (cfg.modeId === 'test80' ? 80 : undefined)));
    var deck = (cfg.modeId === 'test80') ? E.buildDeck(cfg.tierId, count, cfg.rng) : null;

    return {
      id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ts: Date.now(),
      mode: cfg.modeId,
      tier: cfg.tierId,
      penalty: cfg.penaltyId,
      rng: cfg.rng,
      ctx: { recent: [] },
      trick: trick,
      drill: cfg.drill || null,
      adaptivePlan: adaptivePlan,
      adaptiveSeenFamilies: Object.create(null),
      adaptiveSeenPrompts: Object.create(null),
      factor: cfg.factor,
      count: count,
      deck: deck,
      retry: [],
      timeouts: 0,
      attempts: [],
      points: 0,
      streak: 0,
      bestStreak: 0,
      wrongRow: 0,
      lives: cfg.maxLives,
      maxLives: cfg.maxLives,
      diff: cfg.diffId,
      correct: 0,
      wrong: 0,
      skipped: 0,
      topTierIndex: 0,
      q: null,
      qStart: 0,
      qLimit: 0,
      t0: performance.now(),
      ended: false,
      busy: false
    };
  }

  function currentTierId(s) {
    if (s.mode === 'limitless') return E.limitlessTier(s.correct);
    return s.tier;
  }

  function startRun(cfg) {
    state = createRun(cfg);
    return state;
  }

  function getState() { return state; }

  function markEnded() {
    if (state) state.ended = true;
  }

  function reset() {
    state = null;
  }

  /* Select the next question for the current run.
     Sets state.q / state.qStart / state.qLimit and returns the question.
     Mutates state only; no DOM, no storage. */
  function nextQuestion() {
    var s = state;
    if (!s) return null;
    var q = null;
    if (s.trick) {
      q = E.trickQuestion(s.trick.id, s.rng, s.ctx);
    } else {
      if (s.retry.length && s.attempts.length >= s.retry[0].at) {
        q = E.retryQuestion(s.retry.shift().q, s.rng, s.ctx);
        if (q) q.tag = 'Retry';
      }
      if (!q) {
        if (s.adaptivePlan && s.adaptivePlan.slots.length) {
          var slot=s.adaptivePlan.slots[Math.min(s.attempts.length,s.adaptivePlan.slots.length-1)];
          var seenFamilies=s.adaptiveSeenFamilies[slot.skillId]||[];
          var seenPrompts=s.adaptiveSeenPrompts[slot.skillId]||[];
          var excludedFamilies=(slot.excludeFamilyIds||[]).concat(seenFamilies);
          var excludedPrompts=(slot.excludeQuestionFingerprints||[]).concat(seenPrompts);
          var targeted=false;
          try {
            q=E.assessmentQuestion(slot.skillId,slot.tierId,s.rng,s.ctx,{
              excludeFamilyIds:excludedFamilies,
              excludeQuestionFingerprints:excludedPrompts,
              includeFamilyIds:slot.includeFamilyIds
            });
            targeted=!!(q&&q.primarySkillId===slot.skillId);
          } catch (targetedError) {
            try {
              q=E.assessmentQuestion(slot.skillId,slot.tierId,s.rng,s.ctx,{
                excludeQuestionFingerprints:excludedPrompts,includeFamilyIds:slot.includeFamilyIds
              });
              targeted=!!(q&&q.primarySkillId===slot.skillId);
            } catch (unfilteredError) {
              q=E.nextQuestion(slot.tierId||s.tier,s.rng,s.ctx);
            }
          }
          var familyId=q&&q.questionFamilyId;
          var promptId=q&&q.questionFingerprint;
          var unseenFamily=familyId&&excludedFamilies.indexOf(familyId)<0;
          var knownFamily=!slot.requireKnownFamily||(familyId&&Array.isArray(slot.includeFamilyIds)&&slot.includeFamilyIds.indexOf(familyId)>=0);
          var newPrompt=promptId&&excludedPrompts.indexOf(promptId)<0;
          var strategy=slot.strategy;
          var reason=slot.reason;
          if(!targeted){
            strategy='evidence';
            reason='A taxonomy-targeted question was unavailable, so this general practice question is not attributed to the planned skill.';
          }else if(!newPrompt){
            strategy='evidence';
            reason='The generator returned a prompt fingerprint already present in recent evidence. A repeated prompt is not counted as new independent evidence.';
          }else if(slot.requireUnseenFamily&&!unseenFamily){
            strategy='evidence';
            reason='The generator could not supply an unused question family for this slot. This is treated as fresh evidence gathering, not a transfer check.';
          }else if(!knownFamily){
            strategy='evidence';
            reason='The generator could not reproduce a previously encountered question family. This question is not counted as a delayed retention check.';
          }
          q.adaptiveStrategy=strategy;
          q.adaptiveReason=reason;
          q.adaptiveEvidenceToChange=(!targeted||!newPrompt)
            ?'Repeated prompts and questions not mapped to the exact planned skill are not attributed as new evidence.'
            :(slot.requireUnseenFamily&&!unseenFamily
              ?'This is a new prompt but not a new question family. It may add one correctness observation, but it does not establish transfer across families.'
              :slot.evidenceToChange);
          q.adaptiveTargetSkillId=targeted&&newPrompt&&knownFamily?slot.skillId:null;
          q.adaptiveTierRequested=slot.tierId;
          q.adaptiveTierActual=q.tier||slot.tierId;
          q.adaptiveSourceDifficultyBand=targeted&&newPrompt&&knownFamily?slot.sourceDifficultyBand||null:null;
          q.adaptiveSourceStatus=targeted&&newPrompt&&knownFamily?slot.sourceStatus||null:null;
          q.adaptiveSlotPosition=slot.position;
          if(targeted&&familyId){
            if(!s.adaptiveSeenFamilies[slot.skillId])s.adaptiveSeenFamilies[slot.skillId]=[];
            if(s.adaptiveSeenFamilies[slot.skillId].indexOf(familyId)<0)s.adaptiveSeenFamilies[slot.skillId].push(familyId);
          }
          if(targeted&&newPrompt&&promptId){
            if(!s.adaptiveSeenPrompts[slot.skillId])s.adaptiveSeenPrompts[slot.skillId]=[];
            if(s.adaptiveSeenPrompts[slot.skillId].indexOf(promptId)<0)s.adaptiveSeenPrompts[slot.skillId].push(promptId);
          }
        } else if (s.mode === 'drill') q = E.drillQuestion(s.drill.skills, s.drill.weights, s.tier, s.rng, s.ctx, {
          generalRate: s.drill.kind === 'standard' ? 0.25 : 0
        });
        else if (s.mode === 'test80') q = E.deckQuestion(s.deck[Math.min(s.attempts.length, s.deck.length - 1)], s.rng, s.ctx);
        else q = E.nextQuestion(currentTierId(s), s.rng, s.ctx);
      }
    }
    s.q = q;
    s.qStart = performance.now();
    s.qLimit = s.factor ? E.strictLimit(q, s.factor) : 0;
    if (q.tier) s.topTierIndex = Math.max(s.topTierIndex, E.TIER_BY_ID[q.tier].index);
    return q;
  }

  root.MathRunState = {
    state: getState,
    getState: getState,
    startRun: startRun,
    markEnded: markEnded,
    reset: reset,
    nextQuestion: nextQuestion
  };
})(typeof window !== 'undefined' ? window : globalThis, window.MathEngine);
