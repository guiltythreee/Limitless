/* Evidence-led adaptive practice planner.
 * Pure and deterministic: it selects a balanced session from calibrated
 * learner evidence but never persists state, labels a skill from one miss,
 * or mutates the existing Math Trainer drill prescription.
 */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.MathExercisePlanner=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var VERSION=1;
  var STRATEGIES=Object.freeze({
    remediation:'Remediation',
    transfer:'Transfer',
    maintenance:'Maintenance',
    progression:'Progression',
    retention:'Delayed retention',
    evidence:'Evidence building'
  });
  var CHANGE=Object.freeze({
    remediation:'New independent questions across varied families that improve the posterior can move this provisional concern toward uncertain or demonstrated. One correct answer cannot clear it.',
    transfer:'Additional independent responses from a previously unseen family update the evidence. A single response does not change the learner profile.',
    maintenance:'Repeated independent errors across multiple new families can move this demonstrated band back to uncertain or provisional concern.',
    progression:'Consistent performance across at least five distinct questions and two families at the next tier is needed before that tier becomes a maintenance target.',
    retention:'A delayed retrieval check revisits two previously encountered question families. Two independent responses across those families update the next review interval; one response never establishes mastery.',
    evidence:'At least five distinct prompts, two known families and calibrated posterior evidence are needed before the planner diagnoses a concern or demonstrated competence.'
  });
  function finite(value){return typeof value==='number'&&Number.isFinite(value);}
  function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
  function uniqueStrings(values){
    var seen=Object.create(null),out=[];
    (Array.isArray(values)?values:[]).forEach(function(value){
      if(typeof value==='string'&&value&& !seen[value]){seen[value]=true;out.push(value);}
    });
    return out;
  }
  function tierFromBand(band,tiers,fallback){
    if(typeof band==='string'&&band.indexOf('tier:')===0){
      var id=band.slice(5);
      if(tiers.indexOf(id)>=0)return id;
    }
    return tiers.indexOf(fallback)>=0?fallback:(tiers.indexOf('adept')>=0?'adept':tiers[0]);
  }
  function evidenceSummary(record){
    var posterior=record.posterior||{};
    return{
      status:record.status||'insufficient-evidence',
      distinctQuestions:Number(record.distinctQuestions||0),
      distinctIncorrectQuestions:Number(record.distinctIncorrectQuestions||0),
      questionFamilies:Number(record.questionFamilies||0),
      sessionCount:Number(record.sessionCount||0),lastSeenAt:finite(record.lastSeenAt)?record.lastSeenAt:null,
      accuracy:finite(record.accuracy)?record.accuracy:null,
      probabilityBelowWeaknessThreshold:finite(posterior.probabilityBelowWeaknessThreshold)
        ?posterior.probabilityBelowWeaknessThreshold:null,
      posteriorMean:finite(posterior.mean)?posterior.mean:null,
      credibleInterval90:Array.isArray(posterior.credibleInterval90)?posterior.credibleInterval90.slice(0,2):null
    };
  }
  function recentEvidence(rawAttempts,now,windowMs){
    var bySkill=Object.create(null),seen=Object.create(null);
    (Array.isArray(rawAttempts)?rawAttempts.slice().sort(function(a,b){return Number(a&&a.ts||0)-Number(b&&b.ts||0);}):[]).forEach(function(row){
      if(!row||typeof row!=='object'||typeof row.primarySkillId!=='string')return;
      if(row.independent!==true||Number(row.hintCount||0)>0||row.assisted===true)return;
      var result=row.r||row.result;
      if(result!=='correct'&&result!=='wrong')return;
      var ts=Number(row.ts||row.createdAt||0);
      if(ts>0&&now-ts>windowMs)return;
      var prompt=typeof row.questionId==='string'&&row.questionId?row.questionId:
        (typeof row.questionFingerprint==='string'&&row.questionFingerprint?row.questionFingerprint:
          (typeof row.q==='string'&&row.q.trim()?row.q.normalize('NFKC').replace(/\s+/g,' ').trim():
            (typeof row.text==='string'&&row.text.trim()?row.text.normalize('NFKC').replace(/\s+/g,' ').trim():null)));
      if(!prompt)return;
      var skill=row.primarySkillId,key=skill+String.fromCharCode(0)+prompt;
      // Only the first independent scored observation for a displayed prompt
      // contributes to recent family coverage. Skips, timeouts, hints and retries
      // cannot consume an unseen family or create new evidence.
      if(seen[key])return;
      seen[key]=true;
      var list=bySkill[skill]||(bySkill[skill]=[]);
      list.push({
        ts:finite(ts)?ts:0,
        family:typeof row.questionFamilyId==='string'?row.questionFamilyId:null,
        prompt:prompt
      });
    });
    Object.keys(bySkill).forEach(function(skill){
      bySkill[skill].sort(function(a,b){return a.ts-b.ts;});
    });
    return bySkill;
  }
  // Spaced retrieval is derived from the existing attempt stream. Completed
  // checks are ordinary adaptive attempts, so no parallel schedule store exists.
  function retentionDue(model,rawAttempts,now,familiesBySkill){
    var DAY=24*60*60*1000,intervals=[DAY,3*DAY,7*DAY,14*DAY,30*DAY],rowsByKey=Object.create(null);
    var seenPrompts=Object.create(null);
    (Array.isArray(rawAttempts)?rawAttempts.slice().sort(function(a,b){return Number(a&&a.ts||0)-Number(b&&b.ts||0);}):[]).forEach(function(row){
      if(!row||typeof row!=='object'||typeof row.primarySkillId!=='string')return;
      if(row.independent!==true||Number(row.hintCount||0)>0||row.assisted===true)return;
      var result=row.r||row.result;if(result!=='correct'&&result!=='wrong')return;
      var run=typeof row.run==='string'&&row.run?row.run:null,ts=Number(row.ts||row.createdAt||0);
      if(!run||run.indexOf('assessment:')===0||!finite(ts)||ts<=0)return;
      var prompt=typeof row.questionId==='string'&&row.questionId?row.questionId:
        (typeof row.questionFingerprint==='string'&&row.questionFingerprint?row.questionFingerprint:
          (typeof row.q==='string'&&row.q.trim()?row.q.normalize('NFKC').replace(/\s+/g,' ').trim():null));
      if(!prompt)return;
      var band=typeof row.difficultyBand==='string'&&row.difficultyBand?row.difficultyBand:
        (typeof row.t==='string'&&row.t?'tier:'+row.t:(typeof row.tier==='string'&&row.tier?'tier:'+row.tier:'unbanded'));
      var key=row.primarySkillId+'\u0000'+band,identity=key+'\u0000'+prompt;
      if(seenPrompts[identity])return;
      seenPrompts[identity]=true;
      (rowsByKey[key]||(rowsByKey[key]=[])).push({run:run,ts:ts,prompt:prompt,
        family:typeof row.questionFamilyId==='string'?row.questionFamilyId:null,result:result,
        strategy:row.adaptiveStrategy||null,target:row.adaptiveTargetSkillId||null});
    });
    var due=[];
    (model&&Array.isArray(model.skills)?model.skills:[]).forEach(function(record){
      if(!record||['demonstrated','uncertain'].indexOf(record.status)<0)return;
      var rows=rowsByKey[record.skillId+'\u0000'+record.difficultyBand]||[];
      var practice=rows.filter(function(row){return row.strategy!=='retention';});
      if(!practice.length)return;
      var familyLast=Object.create(null),known=[];
      practice.forEach(function(row){
        if(!row.family)return;
        if(known.indexOf(row.family)<0)known.push(row.family);
        familyLast[row.family]=Math.max(familyLast[row.family]||0,row.ts);
      });
      var allowed=familiesBySkill&&familiesBySkill[record.skillId]||[];
      var candidates=known.filter(function(id){return allowed.indexOf(id)>=0;})
        .sort(function(a,b){return familyLast[a]-familyLast[b]||a.localeCompare(b);});
      if(candidates.length<2)return;
      var checks=Object.create(null);
      rows.filter(function(row){return row.strategy==='retention'&&row.target===record.skillId;})
        .forEach(function(row){(checks[row.run]||(checks[row.run]=[])).push(row);});
      var completed=Object.keys(checks).map(function(run){
        var check=checks[run],prompts=new Set(check.map(function(x){return x.prompt;}));
        var families=new Set(check.map(function(x){return x.family;}).filter(Boolean));
        if(prompts.size<2||families.size<2)return null;
        return{ts:Math.max.apply(null,check.map(function(x){return x.ts;})),
          passed:check.every(function(x){return x.result==='correct';})};
      }).filter(Boolean).sort(function(a,b){return a.ts-b.ts;});
      if(record.status==='uncertain'&&!completed.length)return;
      var stage=0;
      completed.forEach(function(check){stage=check.passed?Math.min(intervals.length-1,stage+1):0;});
      var lastPractice=Math.max.apply(null,practice.map(function(row){return row.ts;}));
      var lastCheck=completed.length?completed[completed.length-1].ts:0;
      var dueAt=Math.max(lastPractice,lastCheck)+intervals[stage];
      if(dueAt<=now)due.push({skillId:record.skillId,
        tierId:record.difficultyBand.indexOf('tier:')===0?record.difficultyBand.slice(5):null,
        dueAt:dueAt,stage:stage,intervalMs:intervals[stage],
        familyIds:candidates.slice(0,2),excludeQuestionFingerprints:practice.map(function(row){return row.prompt;}),
        daysOverdue:Math.floor((now-dueAt)/DAY)});
    });
    return due.sort(function(a,b){return a.dueAt-b.dueAt||a.skillId.localeCompare(b.skillId);});
  }

  function buildPlan(model,rawAttempts,options){
    options=options||{};
    model=model&&Array.isArray(model.skills)?model:{skills:[]};
    var now=finite(options.now)?options.now:Date.now();
    var length=clamp(Math.floor(Number(options.sessionLength)||12),4,20);
    var tiers=uniqueStrings(options.tiers);
    if(!tiers.length)tiers=['acolyte','scribe','adept','sage','archmage','transcendent','abyss'];
    var defaultTier=tierFromBand('',tiers,options.defaultTier||'adept');
    var available=uniqueStrings(options.availableSkills);
    var familiesBySkill=options.familyIdsBySkill||{};
    var recent=recentEvidence(rawAttempts,now,Number(options.recentWindowMs)||90*24*60*60*1000);
    var retention=retentionDue(model,rawAttempts,now,familiesBySkill);
    var records=Object.create(null),skillRecords=Object.create(null);
    model.skills.forEach(function(record){
      if(!record||typeof record.skillId!=='string')return;
      var key=record.skillId+'\u0000'+String(record.difficultyBand||'unbanded');
      records[key]=record;
      (skillRecords[record.skillId]||(skillRecords[record.skillId]=[])).push(record);
    });
    var queues={remediation:[],transfer:[],maintenance:[],progression:[],retention:[],evidence:[]};
    var serial=0;
    function recentUnique(rows,key,limit){
      var out=[];
      for(var i=rows.length-1;i>=0&&out.length<limit;i--){
        var value=rows[i][key];
        if(value&&out.indexOf(value)<0)out.push(value);
      }
      return out.reverse();
    }
    function contextFor(skillId){
      var rows=recent[skillId]||[];
      var familyIds=uniqueStrings(rows.map(function(row){return row.family;}).filter(Boolean));
      var prompts=recentUnique(rows,'prompt',20);
      var allFamilies=uniqueStrings(familiesBySkill[skillId]||[]);
      var unseen=allFamilies.filter(function(id){return familyIds.indexOf(id)<0;});
      return{recentFamilies:familyIds,recentPrompts:prompts,unseenFamilies:unseen,allFamilies:allFamilies};
    }
    function add(strategy,record,tierId,priority,reason,context){
      var skillId=record.skillId;
      var evidence=evidenceSummary(record);
      var slot={
        strategy:strategy,skillId:skillId,tierId:tierId,
        difficultyBand:'tier:'+tierId,sourceDifficultyBand:record.difficultyBand||null,
        sourceStatus:evidence.status,evidence:evidence,
        reason:reason,evidenceToChange:CHANGE[strategy],
        excludeFamilyIds:context.recentFamilies.slice(),
        excludeQuestionFingerprints:context.recentPrompts.slice(),
        includeFamilyIds:context.includeFamilyIds?context.includeFamilyIds.slice():undefined,
        requireUnseenFamily:strategy==='transfer',requireKnownFamily:strategy==='retention',
        priority:priority,serial:serial++
      };
      queues[strategy].push(slot);
    }
    function addEvidence(record,tierId,context,reasonOverride){
      var ev=evidenceSummary(record);
      var reason=reasonOverride||('Only '+ev.distinctQuestions+' distinct prompts across '+ev.questionFamilies+
        ' known question families are available. This session gathers more independent evidence; it does not assign a weakness label.');
      var priority=20-ev.distinctQuestions+ev.distinctIncorrectQuestions*3;
      add('evidence',record,tierId,priority,reason,context);
      add('evidence',record,tierId,priority-0.1,reason,context);
    }
    retention.forEach(function(item){
      var record=model.skills.filter(function(row){return row.skillId===item.skillId&&row.difficultyBand===('tier:'+item.tierId);})[0];
      if(!record||!item.tierId)return;
      item.familyIds.forEach(function(familyId,index){
        var context=contextFor(item.skillId);context.includeFamilyIds=[familyId];
        context.recentFamilies=[];
        context.recentPrompts=item.excludeQuestionFingerprints.slice();
        var days=Math.round(item.intervalMs/(24*60*60*1000));
        var reason='Delayed retrieval is due for this demonstrated '+item.tierId+' skill. Revisit a previously encountered family after the '+days+'-day spacing interval.';
        add('retention',record,item.tierId,140-item.stage-index,reason,context);
      });
    });
    model.skills.forEach(function(record){
      if(!record||typeof record.skillId!=='string')return;
      var context=contextFor(record.skillId);
      var tierId=tierFromBand(record.difficultyBand,tiers,defaultTier);
      var ev=evidenceSummary(record);
      var priority=ev.distinctQuestions*2+(ev.probabilityBelowWeaknessThreshold||0);
      if(ev.status==='provisional-concern'){
        var p=ev.probabilityBelowWeaknessThreshold;
        var reason='Provisional concern at '+tierId+': '+ev.distinctQuestions+' distinct prompts, '+
          ev.distinctIncorrectQuestions+' independent misses across '+ev.questionFamilies+
          ' known families; posterior P(accuracy < 0.65)='+(p===null?'unavailable':p.toFixed(2))+'.';
        add('remediation',record,tierId,120+priority,reason,context);
        add('remediation',record,tierId,119+priority,reason,context);
        if(context.unseenFamilies.length)add('transfer',record,tierId,100+priority,
          'Check whether the provisional pattern generalises to a question family not used in the recent evidence.',context);
        else addEvidence(record,tierId,context,'The provisional signal needs fresh prompts. No unused family is currently mapped, so gather a new prompt without claiming transfer.');
      }else if(ev.status==='uncertain'){
        if(context.unseenFamilies.length){
          add('transfer',record,tierId,80+priority,
            'Evidence is mixed at '+tierId+' ('+ev.distinctQuestions+' distinct prompts across '+ev.questionFamilies+
            ' families). Sample a different family before changing the learner profile.',context);
        }else{
          addEvidence(record,tierId,context,'Evidence is mixed at '+tierId+'. Gather another independent prompt; do not turn uncertainty into a weakness label.');
        }
      }else if(ev.status==='demonstrated'){
        add('maintenance',record,tierId,60+priority,
          'Demonstrated at '+tierId+' from '+ev.distinctQuestions+' distinct prompts across '+ev.questionFamilies+
          ' families across '+ev.sessionCount+' separate sessions. Brief delayed practice maintains this demonstrated skill.',context);
        var index=tiers.indexOf(tierId),nextTier=index>=0?tiers[index+1]:null;
        var nextRecord=nextTier?records[record.skillId+'\u0000tier:'+nextTier]:null;
        if(nextTier&&(!nextRecord||nextRecord.status==='insufficient-evidence'||nextRecord.status==='uncertain')){
          add('progression',record,nextTier,50+priority,
            'The learner has demonstrated '+tierId+'. Sample the adjacent '+nextTier+
            ' tier once; higher-tier evidence remains separate and cannot erase lower-tier competence.',context);
        }
      }else{
        addEvidence(record,tierId,context);
      }
    });
    // Skills not represented in the evidence model receive a neutral sampling slot.
    var rotation=available.slice();
    if(rotation.length){
      var offset=Math.abs(Math.floor(Number(options.rotationOffset)||0))%rotation.length;
      rotation=rotation.slice(offset).concat(rotation.slice(0,offset));
    }
    rotation.forEach(function(skillId){
      if(skillRecords[skillId]&&skillRecords[skillId].length)return;
      var synthetic={skillId:skillId,difficultyBand:'tier:'+defaultTier,status:'insufficient-evidence',
        distinctQuestions:0,distinctIncorrectQuestions:0,questionFamilies:0,accuracy:null,posterior:{}};
      addEvidence(synthetic,defaultTier,contextFor(skillId),
        'There is not enough independent evidence for this skill yet. Sample it once; no diagnosis is inferred.');
    });
    Object.keys(queues).forEach(function(key){
      queues[key].sort(function(a,b){return b.priority-a.priority||a.skillId.localeCompare(b.skillId)||a.serial-b.serial;});
    });
    var targets={
      remediation:Math.round(length*0.25),transfer:Math.round(length*0.17),
      maintenance:Math.round(length*0.17),progression:Math.round(length*0.17),
      retention:retention.length&&length>=8?2:0
    };
    targets.evidence=Math.max(0,length-targets.remediation-targets.transfer-targets.maintenance-
      targets.progression-targets.retention);
    var perSkill=Object.create(null),selectedByStrategy={};
    function take(strategy,count){
      var queue=queues[strategy],chosen=[];
      while(count>0&&queue.length){
        // Prefer a skill not yet selected in this session before taking a
        // second slot for the same skill; this prevents one diagnosis from
        // dominating the session even when it has the highest priority.
        var candidateIndex=-1,minUsed=Infinity;
        for(var qi=0;qi<queue.length;qi++){
          var usedCount=perSkill[queue[qi].skillId]||0;
          if(usedCount<3&&usedCount<minUsed){candidateIndex=qi;minUsed=usedCount;}
        }
        if(candidateIndex<0)break;
        var candidate=queue.splice(candidateIndex,1)[0],used=perSkill[candidate.skillId]||0;
        perSkill[candidate.skillId]=used+1;
        candidate.index=selectedByStrategy[strategy]?selectedByStrategy[strategy].length+1:1;
        chosen.push(candidate);count--;
      }
      selectedByStrategy[strategy]=(selectedByStrategy[strategy]||[]).concat(chosen);
    }
    ['retention','remediation','transfer','maintenance','progression','evidence'].forEach(function(strategy){
      take(strategy,targets[strategy]);
    });
    var fallbackOrder=['evidence','transfer','maintenance','remediation','progression','retention'];
    while(fallbackOrder.some(function(strategy){return queues[strategy].length;})&&
          Object.keys(selectedByStrategy).reduce(function(n,key){return n+selectedByStrategy[key].length;},0)<length){
      var before=Object.keys(selectedByStrategy).reduce(function(n,key){return n+selectedByStrategy[key].length;},0);
      fallbackOrder.forEach(function(strategy){
        var current=Object.keys(selectedByStrategy).reduce(function(n,key){return n+selectedByStrategy[key].length;},0);
        if(current<length&&queues[strategy].length)take(strategy,1);
      });
      var after=Object.keys(selectedByStrategy).reduce(function(n,key){return n+selectedByStrategy[key].length;},0);
      if(after===before)break;
    }
    var slots=[];
    // Give transfer slots first access to unused families before other strategies consume them.
    var order=['retention','transfer','remediation','maintenance','progression','evidence'];
    var max=Math.max.apply(null,order.map(function(strategy){return(selectedByStrategy[strategy]||[]).length;}));
    for(var i=0;i<max;i++)order.forEach(function(strategy){
      var list=selectedByStrategy[strategy]||[];
      if(list[i]){var slot=Object.assign({},list[i]);delete slot.priority;delete slot.serial;delete slot.index;
        slot.id='adaptive-slot-'+(slots.length+1);slot.position=slots.length+1;slots.push(slot);}
    });
    slots=slots.slice(0,length);
    var counts={remediation:0,transfer:0,maintenance:0,progression:0,retention:0,evidence:0};
    slots.forEach(function(slot){counts[slot.strategy]++;});
    var planParts=[];
    if(counts.remediation)planParts.push('addresses evidence-backed provisional concerns');
    if(counts.transfer)planParts.push('tests transfer with less-recent question families');
    if(counts.maintenance)planParts.push('maintains demonstrated skills');
    if(counts.progression)planParts.push('samples adjacent difficulty tiers');
    if(counts.retention)planParts.push('checks delayed retention of previously demonstrated skills');
    if(counts.evidence)planParts.push('gathers more evidence where confidence is limited');
    var skillPlans=[],grouped=Object.create(null);
    slots.forEach(function(slot){
      var key=slot.skillId+'\u0000'+slot.tierId;
      if(!grouped[key])grouped[key]={skillId:slot.skillId,tierId:slot.tierId,strategies:[],reason:slot.reason,
        evidence:slot.evidence,evidenceToChange:slot.evidenceToChange,details:[]};
      if(grouped[key].strategies.indexOf(slot.strategy)<0)grouped[key].strategies.push(slot.strategy);
      var detail=grouped[key].details.filter(function(item){return item.strategy===slot.strategy;})[0];
      if(detail)detail.count++;
      else grouped[key].details.push({strategy:slot.strategy,count:1,reason:slot.reason,evidenceToChange:slot.evidenceToChange});
    });
    Object.keys(grouped).forEach(function(key){skillPlans.push(grouped[key]);});
    return{
      version:VERSION,id:'math-plan-'+now.toString(36),generatedAt:now,sessionLength:length,
      status:slots.length?'ready':'no-candidates',slots:slots,skillPlans:skillPlans,
      retentionDue:retention.map(function(item){return{skillId:item.skillId,tierId:item.tierId,dueAt:item.dueAt,stage:item.stage,daysOverdue:item.daysOverdue};}),
      summary:{slotCount:slots.length,counts:counts,
        message:planParts.length
          ?'This session '+planParts.join('; ')+'. A single response does not change a learner diagnosis.'
          :'No generator-addressable skills are available for an adaptive session yet.'}
    };
  }
  return Object.freeze({VERSION:VERSION,STRATEGIES:STRATEGIES,buildPlan:buildPlan,retentionDue:retentionDue});
});
