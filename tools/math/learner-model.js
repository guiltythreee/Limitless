/* Calibrated Maths Trainer learner evidence model.
 * Pure, deterministic and storage-agnostic. It consumes Phase-1 attempt metadata;
 * it never writes learner data or promotes child evidence to a parent skill.
 */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.MathLearnerModel=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var VERSION=1;
  var PRIOR={alpha:2,beta:2};
  var POLICY={
    minDistinctQuestions:5,
    minDistinctIncorrectQuestions:2,
    minQuestionFamilies:2,
    weaknessAccuracyThreshold:0.65,
    posteriorConcernProbability:0.90,
    posteriorSecureProbability:0.90,
    secureAccuracyThreshold:0.80,
    credibleMass:0.90
  };
  function finite(n){return typeof n==='number'&&Number.isFinite(n);}
  function normalisePrompt(value){return String(value==null?'':value).normalize('NFKC').replace(/\s+/g,' ').trim();}
  function logGamma(z){
    var p=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
    if(z<0.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);
    z-=1;var x=0.99999999999980993;
    for(var i=0;i<p.length;i++)x+=p[i]/(z+i+1);
    var t=z+p.length-0.5;
    return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x);
  }
  function betaFraction(a,b,x){
    var qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;
    if(Math.abs(d)<1e-30)d=1e-30;d=1/d;var h=d;
    for(var m=1;m<=200;m++){
      var m2=2*m,aa=m*(b-m)*x/((qam+m2)*(a+m2));
      d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;
      c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;
      d=1/d;h*=d*c;
      aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));
      d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;
      c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;
      d=1/d;var delta=d*c;h*=delta;
      if(Math.abs(delta-1)<3e-12)break;
    }
    return h;
  }
  function betaCdf(x,a,b){
    if(x<=0)return 0;if(x>=1)return 1;
    var bt=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));
    return x<(a+1)/(a+b+2)?bt*betaFraction(a,b,x)/a:1-bt*betaFraction(b,a,1-x)/b;
  }
  function betaQuantile(prob,a,b){
    var lo=0,hi=1;
    for(var i=0;i<64;i++){var mid=(lo+hi)/2;if(betaCdf(mid,a,b)<prob)lo=mid;else hi=mid;}
    return (lo+hi)/2;
  }
  function identity(row){
    if(typeof row.questionId==='string'&&row.questionId.trim())return row.questionId.trim();
    var prompt=normalisePrompt(row.q||row.text);
    return prompt?'prompt:'+prompt:null;
  }
  function outcome(row){
    if(row.independent!==true||Number(row.hintCount||0)>0||row.assisted===true)return null;
    if(row.r==='correct'||row.result==='correct')return 1;
    if(row.r==='wrong'||row.result==='wrong')return 0;
    return null;
  }
  function difficultyBand(row){
    if(typeof row.difficultyBand==='string'&&row.difficultyBand)return row.difficultyBand;
    if(row.questionSettings&&typeof row.questionSettings.difficultyBand==='string')return row.questionSettings.difficultyBand;
    if(typeof row.t==='string'&&row.t)return 'tier:'+row.t;
    if(typeof row.tier==='string'&&row.tier)return 'tier:'+row.tier;
    return 'unbanded';
  }
  function evaluate(rawAttempts,options){
    options=options||{};
    var policy=Object.assign({},POLICY,options.policy||{});
    var byKey=new Map(),ignored={unknownSkill:0,nonIndependent:0,nonScored:0,missingIdentity:0};
    (Array.isArray(rawAttempts)?rawAttempts:[]).forEach(function(row){
      if(!row||typeof row!=='object')return;
      var skill=typeof row.primarySkillId==='string'?row.primarySkillId:'';
      if(!skill){ignored.unknownSkill++;return;}
      var result=outcome(row);
      if(result===null){
        if(row.independent!==true||Number(row.hintCount||0)>0||row.assisted===true)ignored.nonIndependent++;
        else ignored.nonScored++;
        return;
      }
      var question=identity(row);
      if(!question){ignored.missingIdentity++;return;}
      var band=difficultyBand(row),key=skill+'\u0000'+band+'\u0000'+question;
      // A displayed prompt contributes once. Later retries cannot inflate breadth
      // or overwrite the first independent observation.
      if(!byKey.has(key))byKey.set(key,{skillId:skill,difficultyBand:band,questionId:question,
        familyId:typeof row.questionFamilyId==='string'?row.questionFamilyId:'unknown-family',
        sessionId:typeof row.run==='string'&&row.run?row.run:null,
        correct:result===1,ts:finite(Number(row.ts))?Number(row.ts):0,
        elapsed:Number.isFinite(Number(row.time))?Number(row.time):null,
        target:Number.isFinite(Number(row.effectiveTarget||row.target))?Number(row.effectiveTarget||row.target):null});
    });
    var groups=new Map();
    byKey.forEach(function(item){
      var key=item.skillId+'\u0000'+item.difficultyBand;
      if(!groups.has(key))groups.set(key,{skillId:item.skillId,difficultyBand:item.difficultyBand,items:[]});
      groups.get(key).items.push(item);
    });
    var skills=Array.from(groups.values()).map(function(group){
      group.items.sort(function(a,b){return a.ts-b.ts;});
      var n=group.items.length,correct=group.items.filter(function(x){return x.correct;}).length;
      var incorrect=n-correct,families=new Set(group.items.map(function(x){return x.familyId;}).filter(function(x){return x!=='unknown-family';}));
      // Baseline assessment responses inform diagnosis but are not practice sessions.
      var practiceItems=group.items.filter(function(x){return x.sessionId&&x.sessionId.indexOf('assessment:')!==0;});
      var sessions=new Set(practiceItems.map(function(x){return x.sessionId;}));
      var practiceTimestamps=practiceItems.map(function(x){return x.ts;}).filter(function(x){return x>0;});
      var alpha=PRIOR.alpha+correct,beta=PRIOR.beta+incorrect;
      var pWeak=betaCdf(policy.weaknessAccuracyThreshold,alpha,beta);
      var low=betaQuantile((1-policy.credibleMass)/2,alpha,beta),high=betaQuantile(1-(1-policy.credibleMass)/2,alpha,beta);
      var breadth=n>=policy.minDistinctQuestions&&families.size>=policy.minQuestionFamilies;
      var concernBreadth=breadth&&incorrect>=policy.minDistinctIncorrectQuestions;
      var status='insufficient-evidence',reason='More independent, varied questions are needed.';
      if(concernBreadth&&pWeak>=policy.posteriorConcernProbability){
        status='provisional-concern';reason='Independent results across varied question families indicate a likely difficulty at this difficulty band.';
      }else if(breadth&&pWeak<=1-policy.posteriorSecureProbability&&correct/n>=policy.secureAccuracyThreshold){
        status='demonstrated';reason='Independent results across varied question families support current competence at this difficulty band.';
      }else if(breadth){
        status='uncertain';reason='Evidence is mixed; collect more varied questions before changing the learner profile.';
      }
      var pace=group.items.filter(function(x){return x.correct&&x.elapsed!==null&&x.target>0;}).map(function(x){return x.elapsed/x.target;}).sort(function(a,b){return a-b;});
      var medianPace=pace.length?(pace.length%2?pace[(pace.length-1)/2]:(pace[pace.length/2-1]+pace[pace.length/2])/2):null;
      return {skillId:group.skillId,difficultyBand:group.difficultyBand,status:status,reason:reason,
        distinctQuestions:n,distinctIncorrectQuestions:incorrect,questionFamilies:families.size,
        sessionCount:sessions.size,firstSeenAt:practiceTimestamps.length?Math.min.apply(null,practiceTimestamps):null,
        lastSeenAt:practiceTimestamps.length?Math.max.apply(null,practiceTimestamps):null,
        correct:correct,accuracy:n?correct/n:null,posterior:{alpha:alpha,beta:beta,mean:alpha/(alpha+beta),
          probabilityBelowWeaknessThreshold:pWeak,credibleInterval90:[low,high]},
        pace:{correctTimedQuestions:pace.length,medianTargetRatio:medianPace}};
    }).sort(function(a,b){return a.skillId.localeCompare(b.skillId)||a.difficultyBand.localeCompare(b.difficultyBand);});
    return {version:VERSION,policy:Object.assign({},policy),skills:skills,ignored:ignored,
      evidenceQuestions:byKey.size};
  }
  return {VERSION:VERSION,POLICY:POLICY,evaluate:evaluate,betaCdf:betaCdf,betaQuantile:betaQuantile};
});
