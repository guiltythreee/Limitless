/* Delayed retention review planner for Maths Trainer.
 * Pure and deterministic: derives due checks from demonstrated, exact-skill/tier
 * evidence and completed review records. It owns no persistence or question generation.
 */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.MathRetentionReview=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var VERSION=1;
  var DAY=24*60*60*1000;
  var INTERVALS=[DAY,7*DAY,30*DAY];
  var QUESTIONS_PER_REVIEW=3;
  function finite(value){return typeof value==='number'&&Number.isFinite(value);}
  function promptIdentity(row){
    if(typeof row.questionId==='string'&&row.questionId.trim())return row.questionId.trim();
    if(typeof row.questionFingerprint==='string'&&row.questionFingerprint.trim())return row.questionFingerprint.trim();
    var prompt=String(row.q||row.text||'').normalize('NFKC').replace(/\s+/g,' ').trim();
    return prompt||null;
  }
  function bandOf(row){
    if(typeof row.difficultyBand==='string'&&row.difficultyBand)return row.difficultyBand;
    if(typeof row.t==='string'&&row.t)return 'tier:'+row.t;
    if(typeof row.tier==='string'&&row.tier)return 'tier:'+row.tier;
    return 'unbanded';
  }
  function scored(row){
    var result=row&&(row.r||row.result);
    return !!(row&&row.independent===true&&!row.assisted&&Number(row.hintCount||0)===0&&
      (result==='correct'||result==='wrong'));
  }
  function evidenceFor(attempts,skillId,band){
    var seen=Object.create(null),rows=[];
    (Array.isArray(attempts)?attempts:[]).forEach(function(row){
      if(!row||row.primarySkillId!==skillId||bandOf(row)!==band||!scored(row))return;
      if(typeof row.run==='string'&&row.run.indexOf('assessment:')===0)return;
      var id=promptIdentity(row);if(!id||seen[id])return;
      seen[id]=true;
      var ts=Number(row.ts||row.createdAt||0);
      rows.push({id:id,family:typeof row.questionFamilyId==='string'?row.questionFamilyId:null,ts:finite(ts)?ts:0});
    });
    return rows;
  }
  function completedReviews(runs,attempts,skillId,band){
    var reviews=(Array.isArray(runs)?runs:[]).filter(function(run){
      var review=run&&run.retentionReview;
      return !!(review&&review.completed===true&&review.skillId===skillId&&
        review.difficultyBand===band&&Number.isInteger(review.stage)&&review.stage>=0);
    }).map(function(run){return run.retentionReview;});
    // Attempt records retain a compact completion marker as well. This keeps
    // spacing durable even after the bounded 500-run summary window rolls over.
    var groups=Object.create(null);
    (Array.isArray(attempts)?attempts:[]).forEach(function(row){
      if(!row||row.adaptiveTargetSkillId!==skillId||bandOf(row)!==band||
        !row.adaptiveReviewId||!Number.isInteger(row.adaptiveRetentionStage)||
        !finite(Number(row.adaptiveRetentionCompletedAt))||Number(row.adaptiveRetentionCompletedAt)<=0||
        !scored(row))return;
      var key=row.adaptiveReviewId,group=groups[key]||(groups[key]={
        reviewId:key,stage:row.adaptiveRetentionStage,reviewedAt:Number(row.adaptiveRetentionCompletedAt),
        prompts:Object.create(null),families:Object.create(null)
      });
      var id=promptIdentity(row);if(id)group.prompts[id]=true;
      if(typeof row.questionFamilyId==='string'&&row.questionFamilyId)group.families[row.questionFamilyId]=true;
    });
    Object.keys(groups).forEach(function(key){
      var group=groups[key],promptCount=Object.keys(group.prompts).length,familyCount=Object.keys(group.families).length;
      if(promptCount>=3&&familyCount>=2&&!reviews.some(function(review){return review.reviewId===group.reviewId;})){
        reviews.push({reviewId:group.reviewId,completed:true,skillId:skillId,difficultyBand:band,
          stage:group.stage,reviewedAt:group.reviewedAt});
      }
    });
    return reviews.sort(function(a,b){return Number(a.reviewedAt||0)-Number(b.reviewedAt||0);});
  }
  function buildPlan(model,attempts,runs,options){
    options=options||{};
    var now=finite(options.now)?options.now:Date.now();
    var familiesBySkill=options.familyIdsBySkill||{};
    var available=Array.isArray(options.availableSkills)?options.availableSkills:null;
    var candidates=[];
    (model&&Array.isArray(model.skills)?model.skills:[]).forEach(function(record){
      if(!record||record.status!=='demonstrated'||typeof record.skillId!=='string')return;
      if(available&&available.indexOf(record.skillId)<0)return;
      var band=String(record.difficultyBand||'unbanded');
      var tierId=band.indexOf('tier:')===0?band.slice(5):null;
      if(!tierId)return;
      var families=Array.isArray(familiesBySkill[record.skillId])?familiesBySkill[record.skillId]:[];
      if(families.length<2)return;
      var evidence=evidenceFor(attempts,record.skillId,band);
      if(evidence.length<5)return;
      var latestEvidence=evidence.reduce(function(max,row){return Math.max(max,row.ts);},0);
      if(!latestEvidence)return;
      var reviews=completedReviews(runs,attempts,record.skillId,band);
      var latestReview=reviews.length?reviews[reviews.length-1]:null;
      var stage=0,dueAt=latestEvidence+INTERVALS[0];
      if(latestReview){
        var reviewedAt=Number(latestReview.reviewedAt||0);
        if(latestEvidence>reviewedAt){
          // New independent practice resets the spacing sequence from fresh evidence.
          stage=0;dueAt=latestEvidence+INTERVALS[0];
        }else{
          stage=Math.min(INTERVALS.length-1,latestReview.stage+1);
          dueAt=reviewedAt+INTERVALS[stage];
        }
      }
      candidates.push({skillId:record.skillId,difficultyBand:band,tierId:tierId,
        dueAt:dueAt,stage:stage,latestEvidenceAt:latestEvidence,
        recentPromptIds:evidence.slice(-20).map(function(row){return row.id;}),
        recentFamilyIds:evidence.slice(-20).map(function(row){return row.family;}).filter(Boolean),
        allFamilyIds:families.slice()});
    });
    candidates.sort(function(a,b){return a.dueAt-b.dueAt||a.skillId.localeCompare(b.skillId);});
    var due=candidates.filter(function(row){return row.dueAt<=now;});
    var selected=due.slice(0,Math.max(1,Math.floor(Number(options.maxSkills)||2)));
    var slots=[];
    selected.forEach(function(row){
      for(var i=0;i<QUESTIONS_PER_REVIEW;i++){
        slots.push({
          position:slots.length+1,skillId:row.skillId,tierId:row.tierId,
          strategy:'retention',retentionStage:row.stage,retentionDueAt:row.dueAt,
          retentionEvidenceAt:row.latestEvidenceAt,difficultyBand:row.difficultyBand,
          requireUnseenFamily:i===1,
          excludeFamilyIds:[],
          excludeQuestionFingerprints:row.recentPromptIds.slice(),
          reason:'A previously demonstrated skill is due for a delayed check. This question tests retention rather than introducing a new topic.',
          evidenceToChange:'A complete review with three distinct independent responses across at least two question families advances the spacing interval. Mixed or incomplete results do not create a weakness label.'
        });
      }
    });
    var nextDue=candidates.length?candidates[0].dueAt:null;
    return {
      version:VERSION,id:'math-retention-'+now.toString(36),createdAt:now,
      purpose:'delayed-retention',slots:slots,
      dueSkills:selected.map(function(row){return {skillId:row.skillId,difficultyBand:row.difficultyBand,
        tierId:row.tierId,stage:row.stage,dueAt:row.dueAt};}),
      dueCount:due.length,nextDueAt:nextDue,
      summary:{message:due.length?'Delayed retention checks are due for demonstrated skills.':'No delayed retention checks are due yet.',
        dueSkills:due.length,scheduledSkills:candidates.length,questions:slots.length}
    };
  }
  return Object.freeze({VERSION:VERSION,INTERVALS:INTERVALS.slice(),QUESTIONS_PER_REVIEW:QUESTIONS_PER_REVIEW,buildPlan:buildPlan});
});
