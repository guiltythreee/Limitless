import assert from "node:assert/strict";
import { validateQuestion } from "../core/validate.mjs";
import {
  QUESTION_FORMAT_EVIDENCE_CONTRACTS,
  validateQuestionFormatEvidence
} from "../core/format-evidence.mjs";

const optionSet = [
  {id:"a",text:"Option A",correct:true},
  {id:"b",text:"Option B"},
  {id:"c",text:"Option C"},
  {id:"d",text:"Option D"},
];
const base = {id:"q",stem:"A precise question stem.",explanation:"A complete explanation."};
const fixtures = {
  "single-choice":{
    ...base,format:"single-choice",options:optionSet,answer:"a"
  },
  "multiple-choice":{
    ...base,format:"multiple-choice",
    options:[
      {id:"a",text:"A",correct:true},{id:"b",text:"B",correct:true},
      {id:"c",text:"C"},{id:"d",text:"D"}
    ],
    answer:["a","b"]
  },
  "statement-selection":{
    ...base,format:"statement-selection",options:optionSet,answer:"a",
    metadata:{statementSelection:{
      items:[{id:"s1",text:"Statement one."},{id:"s2",text:"Statement two."},{id:"s3",text:"Statement three."}],
      correctStatementIds:["s1","s3"]
    }}
  },
  "assertion-reason":{
    ...base,format:"assertion-reason",options:optionSet,answer:"a",
    metadata:{assertionReason:{
      assertion:"Assertion text.",reason:"Reason text.",
      assertionTruth:true,reasonTruth:true,logicalRelation:"reason-explains-assertion"
    }}
  },
  numerical:{
    ...base,format:"numerical",answer:12.5,
    metadata:{numerical:{
      expectedValue:12.5,unit:"MPa",tolerance:0.05,precision:2,
      roundingRule:"Round to the nearest 0.01 MPa."
    }}
  },
  match:{
    ...base,format:"match",
    metadata:{matching:{
      leftItems:[{id:"l1",text:"Term one"},{id:"l2",text:"Term two"}],
      rightItems:[{id:"r1",text:"Definition one"},{id:"r2",text:"Definition two"}],
      allowRightReuse:false
    }},
    answer:{l1:"r2",l2:"r1"}
  },
  sequence:{
    ...base,format:"sequence",
    metadata:{sequence:{items:[
      {id:"step1",text:"First step."},{id:"step2",text:"Second step."},{id:"step3",text:"Third step."}
    ]}},
    answer:["step2","step1","step3"]
  },
  "true-false":{
    ...base,format:"true-false",
    stem:"The proposition is precisely stated.",
    metadata:{proposition:"The proposition is true under the stated assumptions."},
    answer:true
  },
  "data-reading":{
    ...base,format:"data-reading",
    metadata:{dataReference:{
      kind:"table",contentId:"table-17",purpose:"Read the measured values from the table."
    }},
    answer:"12.5"
  },
  "graph-data":{
    ...base,format:"graph-data",
    metadata:{graphData:{
      contentId:"graph-4",caption:"Stress against strain.",
      altText:"A graph with labeled stress and strain axes.",
      xAxis:{label:"Strain",unit:"unitless",scale:"linear"},
      yAxis:{label:"Stress",unit:"MPa",scale:"linear"},
      series:[{id:"series-1",label:"Measured sample"}]
    }},
    answer:"The slope increases after the yield point."
  },
  "short-answer":{
    ...base,format:"short-answer",answer:"A concise model response.",
    metadata:{modelAnswer:"A concise model response.",responseRubric:{
      criteria:[
        {id:"concept",description:"States the governing concept.",maxPoints:2},
        {id:"reasoning",description:"Explains the relevant reasoning.",maxPoints:3}
      ],
      totalPoints:5
    }}
  },
  proof:{
    ...base,format:"proof",answer:"A complete proof.",
    metadata:{proof:{
      statement:"Prove the stated theorem.",
      assumptions:["The vector spaces are finite-dimensional."],
      method:"Apply rank-nullity.",
      steps:["Establish the kernel dimension.","Relate rank and nullity."],
      conclusion:"The required equality follows.",
      verification:"Check both dimensions against the theorem."
    }}
  }
};

assert.deepEqual(Object.keys(fixtures).sort(),Object.keys(QUESTION_FORMAT_EVIDENCE_CONTRACTS).sort(),
  "every declared normalized question format has an independent structural evidence contract");
for(const [format,question] of Object.entries(fixtures)){
  const issues=validateQuestionFormatEvidence(question);
  assert.deepEqual(issues,[],format+" valid fixture");
  const profile={id:"strict."+format,format,rules:{requireFormatEvidence:true,allowMultipleCorrect:format==="multiple-choice"}};
  assert.equal(validateQuestion(question,profile).passed,true,format+" integrates through validateQuestion");
}

// Defects that must be rejected rather than silently interpreted as complete.
const defective = [
  ["single-choice",{...fixtures["single-choice"],answer:"b"},"FORMAT-EVIDENCE-001"],
  ["multiple-choice",{...fixtures["multiple-choice"],answer:["a"]},"FORMAT-EVIDENCE-002"],
  ["statement-selection",{...fixtures["statement-selection"],metadata:{statementSelection:{
    items:[{id:"s1",text:"A"},{id:"s1",text:"Duplicate"}],correctStatementIds:["missing"]
  }}},"FORMAT-EVIDENCE-003"],
  ["assertion-reason",{...fixtures["assertion-reason"],metadata:{assertionReason:{
    assertion:"A",reason:"R",assertionTruth:true,logicalRelation:"explains"
  }}},"FORMAT-EVIDENCE-004"],
  ["numerical",{...fixtures.numerical,metadata:{numerical:{
    expectedValue:12.5,unit:"MPa",tolerance:-0.1,precision:2,roundingRule:"nearest"
  }}},"FORMAT-EVIDENCE-005"],
  ["match",{...fixtures.match,answer:{l1:"missing",l2:"r1"}},"FORMAT-EVIDENCE-006"],
  ["sequence",{...fixtures.sequence,answer:["step1","step1","step3"]},"FORMAT-EVIDENCE-007"],
  ["true-false",{...fixtures["true-false"],answer:"true"},"FORMAT-EVIDENCE-008"],
  ["data-reading",{...fixtures["data-reading"],metadata:{dataReference:{kind:"table",purpose:"Read values."}}},"FORMAT-EVIDENCE-009"],
  ["graph-data",{...fixtures["graph-data"],metadata:{graphData:{
    contentId:"graph-4",caption:"Graph",altText:"A graph.",
    xAxis:{label:"x",unit:"unitless",scale:"linear"},
    yAxis:{label:"y",unit:"MPa",scale:"unknown"},
    series:[{id:"s1",label:"Series"}]
  }}},"FORMAT-EVIDENCE-010"],
  ["short-answer",{...fixtures["short-answer"],metadata:{modelAnswer:"Answer.",responseRubric:{
    criteria:[{id:"a",description:"Criterion",maxPoints:2}],totalPoints:3
  }}},"FORMAT-EVIDENCE-011"],
  ["proof",{...fixtures.proof,metadata:{proof:{
    statement:"Prove it.",assumptions:[],method:"Direct",steps:[],
    conclusion:"Done.",verification:"Check."
  }}},"FORMAT-EVIDENCE-012"]
];
for(const [format,question,expectedRule] of defective){
  const issues=validateQuestionFormatEvidence(question);
  assert.ok(issues.some(issue=>issue.rule===expectedRule),format+" defective fixture must fail with "+expectedRule);
  const result=validateQuestion(question,{id:"strict."+format,format,rules:{requireFormatEvidence:true,allowMultipleCorrect:format==="multiple-choice"}});
  assert.equal(result.passed,false,format+" defective fixture must fail through the shared runner");
}

// Ambiguous/unknown formats remain explicit review failures; the validator
// never guesses a format from fields or silently downgrades an unknown type.
assert.equal(validateQuestionFormatEvidence({...base,format:"unknown"}).some(
  issue=>issue.rule==="FORMAT-EVIDENCE-999"),true);
assert.ok(validateQuestionFormatEvidence(null).some(issue=>issue.rule==="FORMAT-EVIDENCE-000"));

console.log("12 question-format evidence contracts passed (positive, negative and ambiguous fixtures).");
