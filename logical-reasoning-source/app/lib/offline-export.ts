import type { Q } from "./questions";

export type OfflineQuestion = Q & { lessonTitle: string };

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function filenamePart(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "practice-set";
}

/** A self-contained question copy. Learner progress is deliberately not serialized. */
export function createOfflineQuestionSetHtml(
  questions: readonly OfflineQuestion[],
  title: string,
  createdAt = new Date().toISOString(),
): string {
  if (!questions.length) throw new Error("There are no questions in this practice set.");
  const payload = safeJson({
    title,
    createdAt,
    questions: questions.map(({ key, lessonId, rank, difficulty, item, lessonTitle }) => ({
      key, lessonId, rank, difficulty, lessonTitle, item,
    })),
  });
  const safeTitle = title.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const template = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>__TITLE__ · Limitless offline practice</title>
<style>
:root{color-scheme:dark;--bg:#0b1020;--panel:#111a2d;--line:#34435e;--text:#e8edf7;--muted:#a8b4c8;--gold:#e7bd68;--green:#86efac;--red:#fca5a5;--amber:#fcd34d;font:16px/1.6 system-ui,sans-serif;background:var(--bg);color:var(--text)}
*{box-sizing:border-box}body{margin:0;padding:clamp(16px,4vw,40px)}main{max-width:820px;margin:0 auto}
header{border-bottom:1px solid var(--line);padding-bottom:18px;margin-bottom:24px}
h1{font-size:clamp(1.35rem,4vw,2rem);line-height:1.2;margin:0;color:var(--gold)}
.meta{color:var(--muted);font-size:.85rem;margin-top:8px}
.notice{background:#17243a;border:1px solid var(--line);border-radius:10px;padding:12px 14px;color:var(--muted);font-size:.85rem;margin-top:16px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:clamp(16px,3vw,26px)}
.topline{display:flex;justify-content:space-between;gap:12px;align-items:center;color:var(--muted);font-size:.85rem;margin-bottom:16px}
.topic{color:var(--gold);font-size:.8rem;text-transform:uppercase;letter-spacing:.08em}
h2{font-size:1.15rem;line-height:1.55;margin:8px 0 20px;white-space:pre-wrap}
.options{display:grid;gap:10px}
.option{display:flex;align-items:flex-start;gap:12px;padding:12px;border:1px solid var(--line);border-radius:9px;cursor:pointer}
.option input{margin-top:5px;accent-color:var(--gold);flex:none}
.option.correct{border-color:#27834b;background:#102b20}.option.incorrect{border-color:#a33b3b;background:#32191e}
.numeric{width:100%;max-width:320px;background:#0b1020;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:12px;font:inherit}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
button{border:1px solid var(--line);border-radius:8px;padding:10px 16px;background:#1a2941;color:var(--text);font:inherit;cursor:pointer}
button.primary{background:#775b2a;border-color:#b68a43;color:#fff}button:disabled{opacity:.45;cursor:not-allowed}
.feedback{margin-top:18px;padding:14px;border-radius:9px;border:1px solid var(--line);white-space:pre-wrap}
.feedback.correct{border-color:#27834b;color:var(--green)}.feedback.partial{border-color:#9a762e;color:var(--amber)}.feedback.incorrect{border-color:#a33b3b;color:var(--red)}
.explanation{margin-top:12px;color:var(--muted);white-space:pre-wrap}.answer{margin-top:10px;color:var(--gold);font-size:.9rem}
footer{margin-top:20px;color:var(--muted);font-size:.8rem;text-align:center}[hidden]{display:none!important}
@media print{:root{color-scheme:light;background:#fff;color:#111}body{padding:0}.panel{background:#fff;border-color:#aaa}.notice{background:#fff;color:#333}button{display:none}header{border-color:#aaa}.meta,.topic,.explanation,footer{color:#333}}
</style>
</head>
<body>
<main>
<header>
<h1 id="title"></h1><div class="meta" id="meta"></div>
<div class="notice">Standalone copy of the selected Logical Reasoning questions. Check answers to reveal explanations. Your Limitless attempts, bookmarks, drafts and progress are not included or changed. No internet connection is required.</div>
</header>
<section class="panel" aria-labelledby="question">
<div class="topline"><span id="counter"></span><span id="difficulty"></span></div>
<div class="topic" id="topic"></div><h2 id="question"></h2>
<div class="options" id="options"></div>
<div class="feedback" id="feedback" role="status" aria-live="polite" hidden></div>
<div class="explanation" id="explanation" hidden></div><div class="answer" id="answer" hidden></div>
<div class="actions">
<button id="previous" type="button">Previous</button><button id="check" class="primary" type="button">Check answer</button>
<button id="retry" type="button" hidden>Try again</button><button id="next" type="button">Next</button>
</div>
</section>
<footer>Limitless · Logical Reasoning · Offline practice</footer>
</main>
<script type="application/json" id="offline-question-data">__PAYLOAD__</script>
<script>
(() => {
"use strict";
const data = JSON.parse(document.getElementById("offline-question-data").textContent);
const state = new Map(); let index = 0;
const $ = (id) => document.getElementById(id);
$("title").textContent = data.title;
$("meta").textContent = data.questions.length + " questions · Created " + new Date(data.createdAt).toLocaleString();
function correctIndexes(item){return item.answers&&item.answers.length>1?item.answers:[item.answer]}
function evaluate(item,picked){
 if(item.numericAnswer){const valid=picked.length===1&&Number.isFinite(picked[0]);const ok=valid&&Math.abs(picked[0]-item.numericAnswer.value)<=item.numericAnswer.tolerance;return{score:ok?1:0,status:ok?"correct":"incorrect"}}
 const right=correctIndexes(item),multi=(item.answers?.length||0)>1;
 if(!multi){const ok=picked.length===1&&picked[0]===item.answer;return{score:ok?1:0,status:ok?"correct":"incorrect"}}
 const hits=picked.filter(v=>right.includes(v)).length,wrong=picked.length-hits,score=Math.max(0,(hits-wrong)/right.length);
 return{score,status:score===1?"correct":score>0?"partial":"incorrect"}
}
function pickedValues(item){
 if(item.numericAnswer){const field=$("options").querySelector("input[type=number]");if(!field||field.value.trim()==="")return[];const value=Number(field.value);return Number.isFinite(value)?[value]:[]}
 return Array.from($("options").querySelectorAll("input:checked")).map(field=>Number(field.value))
}
function answerLabel(item){
 if(item.numericAnswer)return"Expected: "+item.numericAnswer.value+(item.numericAnswer.unit?" "+item.numericAnswer.unit:"")+" (tolerance ±"+item.numericAnswer.tolerance+")";
 return"Correct answer: "+correctIndexes(item).map(i=>item.options[i]).join("; ")
}
function updateCheckButton(){
 const saved=state.get(index);if(saved?.result){$("check").disabled=true;return}
 $("check").disabled=pickedValues(data.questions[index].item).length===0
}
function render(){
 const q=data.questions[index],item=q.item,saved=state.get(index);
 $("counter").textContent="Question "+(index+1)+" of "+data.questions.length;
 $("difficulty").textContent=q.difficulty+" · Sequence "+String(q.rank).padStart(2,"0");
 $("topic").textContent=q.lessonTitle;$("question").textContent=item.question;$("options").replaceChildren();
 if(item.numericAnswer){
  const input=document.createElement("input");input.className="numeric";input.type="number";input.step="any";input.setAttribute("aria-label","Numeric answer");
  input.placeholder=item.numericAnswer.unit?"Answer ("+item.numericAnswer.unit+")":"Enter a number";input.value=saved?.picked?.[0]??"";input.disabled=Boolean(saved?.result);
  input.addEventListener("input",updateCheckButton);$("options").append(input)
 }else{
  const multi=(item.answers?.length||0)>1;
  item.options.forEach((option,optionIndex)=>{
   const label=document.createElement("label");label.className="option";const input=document.createElement("input");
   input.type=multi?"checkbox":"radio";input.name="answer";input.value=String(optionIndex);input.checked=Boolean(saved?.picked?.includes(optionIndex));
   input.disabled=Boolean(saved?.result);input.id="option-"+optionIndex;input.addEventListener("change",updateCheckButton);
   const text=document.createElement("span");text.textContent=option;label.htmlFor=input.id;label.append(input,text);
   if(saved?.result&&correctIndexes(item).includes(optionIndex))label.classList.add("correct");
   if(saved?.result&&input.checked&&!correctIndexes(item).includes(optionIndex))label.classList.add("incorrect");
   $("options").append(label)
  })
 }
 $("feedback").hidden=!saved?.result;$("explanation").hidden=!saved?.result;$("answer").hidden=!saved?.result;
 if(saved?.result){
  const result=saved.result;$("feedback").className="feedback "+result.status;
  $("feedback").textContent=result.status==="correct"?"Correct":result.status==="partial"?"Partially correct":"Not correct";
  if(item.answers?.length>1)$("feedback").textContent+=" · Score "+result.score.toFixed(2);
  $("explanation").textContent=item.explanation;$("answer").textContent=answerLabel(item)
 }else{$("feedback").textContent="";$("explanation").textContent="";$("answer").textContent=""}
 $("previous").disabled=index===0;$("next").disabled=index===data.questions.length-1;
 $("check").hidden=Boolean(saved?.result);$("retry").hidden=!saved?.result;
 $("check").disabled=Boolean(saved?.result)||!saved?.picked?.length;$("check").textContent="Check answer";updateCheckButton()
}
$("retry").addEventListener("click",()=>{state.delete(index);render()});
$("check").addEventListener("click",()=>{
 const item=data.questions[index].item,picked=pickedValues(item);if(!picked.length||state.get(index)?.result)return;
 state.set(index,{picked,result:evaluate(item,picked)});render()
});
$("previous").addEventListener("click",()=>{if(index>0){index--;render()}});
$("next").addEventListener("click",()=>{if(index<data.questions.length-1){index++;render()}});
render()
})();
</script>
</body>
</html>`;
  return template.replace("__PAYLOAD__", payload).replace("__TITLE__", safeTitle);
}

export function downloadOfflineQuestionSet(questions: readonly OfflineQuestion[], title: string): void {
  const html = createOfflineQuestionSetHtml(questions, title);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "limitless-logical-reasoning-" + filenamePart(title) + ".html";
  anchor.style.display = "none";
  document.body.append(anchor); anchor.click(); anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
