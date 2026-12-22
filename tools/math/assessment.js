/* Evidence-first Maths Trainer screening and confirmation rules.
   This module never infers a weakness from a single screening response. */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.MathAssessment=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var SCREENING_SKILLS=Object.freeze([
    'math.arithmetic.addition','math.arithmetic.subtraction',
    'math.arithmetic.multiplication','math.arithmetic.division',
    'math.arithmetic.signed-operations','math.arithmetic.mixed-operations',
    'math.number.decimals','math.number.fractions','math.number.powers-roots',
    'math.number.theory.modular-arithmetic','math.number.logarithms',
    'math.percentages','math.estimation','math.ratios-proportions',
    'math.statistics.mean','math.probability.events',
    'math.probability.expected-value','math.combinatorics'
  ]);
  function createScreening(now){
    var timestamp=Number.isFinite(now)?now:Date.now();
    return{id:'math-assessment-'+timestamp.toString(36),createdAt:timestamp,updatedAt:timestamp,
      version:1,phase:'screening',screeningAttempts:[],confirmationResults:[],activeConfirmation:null};
  }
  function screeningSummary(attempts){
    var rows=Array.isArray(attempts)?attempts:[];
    return SCREENING_SKILLS.map(function(skillId){
      var row=rows.find(function(a){return a&&a.targetSkillId===skillId;});
      return{skillId:skillId,result:row?row.result:'unmeasured',
        questionFamilyId:row?row.questionFamilyId:null,
        questionFingerprint:row?row.questionFingerprint:null};
    });
  }
  function confirmationCandidates(attempts){
    var seen=Object.create(null),out=[];
    (Array.isArray(attempts)?attempts:[]).forEach(function(row){
      if(row&&row.result==='wrong'&&typeof row.targetSkillId==='string'&&!seen[row.targetSkillId]){
        seen[row.targetSkillId]=true;out.push(row.targetSkillId);
      }
    });
    return out;
  }
  function summarizeConfirmation(skillId,attempts){
    var rows=(Array.isArray(attempts)?attempts:[]).filter(function(row){
      return row&&row.targetSkillId===skillId&&(row.result==='correct'||row.result==='wrong')&&
        row.independent===true;
    });
    var questions=new Set(rows.map(function(row){return row.questionFingerprint;}).filter(Boolean));
    var families=new Set(rows.map(function(row){return row.questionFamilyId;}).filter(Boolean));
    var correct=rows.filter(function(row){return row.result==='correct';}).length;
    var wrong=rows.filter(function(row){return row.result==='wrong';}).length;
    var status='insufficient-evidence',reason='Complete three new, independently answered questions.';
    if(rows.length>=3&&questions.size>=3){
      if(wrong>=2&&families.size>=2){
        status='provisional-concern';
        reason='Repeated errors appeared across distinct question families. This is a provisional signal, not a mastery verdict.';
      }else if(wrong<=1&&correct>=2){
        status='no-concern-observed';
        reason='The confirmation set did not reproduce a consistent difficulty. This does not establish mastery.';
      }else if(wrong>=2&&families.size<2){
        status='insufficient-evidence';
        reason='The available questions did not cover enough distinct families to support a skill-level concern.';
      }else{
        status='mixed-evidence';
        reason='Responses were mixed; keep the skill unclassified and gather more varied evidence later.';
      }
    }
    // Keep response-level evidence so the calibrated model can combine completed
    // confirmation sets with later training. Older imported summaries remain valid
    // and are never reverse-engineered into fabricated per-question outcomes.
    var responses=rows.map(function(row){
      return{
        questionId:typeof row.questionFingerprint==='string'?row.questionFingerprint:null,
        questionFingerprint:typeof row.questionFingerprint==='string'?row.questionFingerprint:null,
        questionFamilyId:typeof row.questionFamilyId==='string'?row.questionFamilyId:null,
        primarySkillId:typeof row.primarySkillId==='string'?row.primarySkillId:null,
        q:typeof row.text==='string'?row.text:'',
        result:row.result,independent:row.independent===true,hintCount:0,
        tier:typeof row.tier==='string'?row.tier:null,
        ts:Number.isFinite(Number(row.createdAt))?Number(row.createdAt):0
      };
    });
    return{skillId:skillId,status:status,reason:reason,attempts:rows.length,
      distinctQuestions:questions.size,distinctFamilies:families.size,questionFingerprints:Array.from(questions),
      questionFamilyIds:Array.from(families),correct:correct,incorrect:wrong,responses:responses};
  }
  function mergeConfirmationEvidence(skillId,previous,attempts){
    // Rehydrate only response-level evidence that was actually recorded. Older
    // aggregate-only imports remain useful as historical summaries, but are not
    // reverse-engineered into synthetic question outcomes.
    var priorRows=previous&&Array.isArray(previous.responses)?previous.responses.map(function(row){
      return{
        targetSkillId:skillId,
        primarySkillId:row.primarySkillId||null,
        questionFingerprint:row.questionFingerprint||row.questionId||null,
        questionFamilyId:row.questionFamilyId||null,
        text:typeof row.q==='string'?row.q:'',
        result:row.result,
        independent:row.independent===true,
        tier:row.tier||null,
        createdAt:Number.isFinite(Number(row.ts))?Number(row.ts):0
      };
    }):[];
    var currentRows=Array.isArray(attempts)?attempts:[];
    var seen=Object.create(null),uniqueRows=[];
    priorRows.concat(currentRows).forEach(function(row){
      if(!row||typeof row.questionFingerprint!=='string'||!row.questionFingerprint)return;
      // A displayed question contributes once across the entire assessment,
      // matching the learner model's first-independent-observation policy.
      if(seen[row.questionFingerprint])return;
      seen[row.questionFingerprint]=true;
      uniqueRows.push(row);
    });
    var merged=summarizeConfirmation(skillId,uniqueRows);
    var round=summarizeConfirmation(skillId,currentRows);
    var history=previous&&Array.isArray(previous.roundHistory)?previous.roundHistory.slice():[];
    history.push({
      status:round.status,attempts:round.attempts,
      distinctQuestions:round.distinctQuestions,distinctFamilies:round.distinctFamilies,
      correct:round.correct,incorrect:round.incorrect
    });
    merged.roundHistory=history;
    return merged;
  }
  function remainingCandidates(screeningAttempts,confirmationResults){
    var settled=new Set((Array.isArray(confirmationResults)?confirmationResults:[]).filter(function(row){
      return row.status==='provisional-concern'||row.status==='no-concern-observed';
    }).map(function(row){return row.skillId;}));
    return confirmationCandidates(screeningAttempts).filter(function(skillId){return!settled.has(skillId);});
  }
  return Object.freeze({VERSION:1,SCREENING_SKILLS:SCREENING_SKILLS,createScreening:createScreening,
    screeningSummary:screeningSummary,confirmationCandidates:confirmationCandidates,
    summarizeConfirmation:summarizeConfirmation,mergeConfirmationEvidence:mergeConfirmationEvidence,
    remainingCandidates:remainingCandidates});
});
