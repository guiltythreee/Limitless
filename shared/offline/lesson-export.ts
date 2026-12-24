export type OfflineQuizItem = {
  question: string;
  options: string[];
  answer: number;
  answers?: number[];
  numericAnswer?: { value: number; tolerance: number; unit?: string };
  explanation?: string;
  difficulty?: string;
  source?: string;
};

export type OfflineLesson = {
  id: string;
  title: string;
  rank: number;
  minutes: number;
  objective: string;
  body: string[];
  formulas: Array<{ label: string; text: string }>;
  examples: Array<{ title: string; problem: string; steps: string[] }>;
  quiz: OfflineQuizItem[];
};

export type OfflineLessonExportOptions = {
  discipline?: string;
  filePrefix?: string;
  exclusionNote?: string;
  createdAt?: string;
};

export const OFFLINE_LESSON_EXPORT_VERSION = 1;

/** Mirrors the shared lesson grader; each consuming module tests parity against its own grader. */
export function gradeOfflineAnswer(item: OfflineQuizItem, picked: number[]) {
  if (item.numericAnswer) {
    const valid = picked.length === 1 && Number.isFinite(picked[0]);
    // Match the workspace grader: when the prompt requests decimal places,
    // accept only the unambiguous rounding interval, not the wider bank tolerance.
    const precision = item.question.match(/\\bto\\s+(\\d+)\\s+decimal\\s+places?\\b/i);
    const places = precision ? Math.min(15, Number(precision[1])) : undefined;
    const target = places === undefined ? item.numericAnswer.value : Number(item.numericAnswer.value.toFixed(places));
    const requestedTolerance = places === undefined ? Number.POSITIVE_INFINITY : 0.5 * 10 ** -places;
    const tolerance = Math.min(item.numericAnswer.tolerance, requestedTolerance);
    const roundingSlack = Number.EPSILON * Math.max(1, Math.abs(target)) * 4;
    const distance = valid ? Math.abs(picked[0] - target) : Number.POSITIVE_INFINITY;
    const correct = valid && (distance === 0 || distance < tolerance - roundingSlack);
    return { score: correct ? 1 : 0, status: correct ? "correct" : "incorrect" };
  }
  const right = item.answers ?? [item.answer];
  const multi = (item.answers?.length ?? 0) > 1;
  if (!multi) {
    const correct = picked.length === 1 && picked[0] === item.answer;
    return { score: correct ? 1 : 0, status: correct ? "correct" : "incorrect" };
  }
  const hits = picked.filter((value) => right.includes(value)).length;
  const wrong = picked.length - hits;
  const score = Math.max(0, (hits - wrong) / right.length);
  return { score, status: score === 1 ? "correct" : score > 0 ? "partial" : "incorrect" };
}

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function escapeHtml(value: unknown): string {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

function filenamePart(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "lesson";
}

/** A complete, self-contained copy of one lesson. Saved progress and account state are never serialized. */
export function createOfflineLessonHtml(
  lesson: OfflineLesson,
  unitLabel: string,
  options: OfflineLessonExportOptions = {},
): string {
  const discipline = options.discipline || "Study";
  const exclusionNote = options.exclusionNote || "Prerequisite lessons are not bundled. Saved progress, attempts, bookmarks and account data are not included or changed.";
  const createdAt = options.createdAt || new Date().toISOString();
  if (!lesson.id || !lesson.title || !lesson.body.length) {
    throw new Error("The selected lesson does not contain a complete offline reading task.");
  }

  const payload = safeJson({
    lessonId: lesson.id,
    title: lesson.title,
    rank: lesson.rank,
    unitLabel,
    createdAt,
    quiz: lesson.quiz,
  });
  const body = lesson.body.map((paragraph) => "<p>" + escapeHtml(paragraph) + "</p>").join("\n");
  const formulas = lesson.formulas.length
    ? lesson.formulas.map((formula) =>
      '<article class="formula-card"><h3>' + escapeHtml(formula.label) + '</h3><p class="formula">' + escapeHtml(formula.text) + "</p></article>",
    ).join("\n")
    : '<p class="muted">No standalone formulas are listed for this lesson.</p>';
  const examples = lesson.examples.length
    ? lesson.examples.map((example, index) =>
      '<article class="example"><div class="example-title"><span>' + String(index + 1) + ".</span><h3>" + escapeHtml(example.title) +
      '</h3></div><p>' + escapeHtml(example.problem) + '</p><ol>' +
      example.steps.map((step) => "<li>" + escapeHtml(step) + "</li>").join("") + "</ol></article>",
    ).join("\n")
    : '<p class="muted">No worked examples are included in this lesson.</p>';
  const questions = lesson.quiz.map((item, index) => {
    const multi = (item.answers?.length ?? 0) > 1;
    const options = item.numericAnswer
      ? '<label class="numeric-label" for="numeric-' + index + '">' + (item.numericAnswer.unit ? "Answer (" + escapeHtml(item.numericAnswer.unit) + ")" : "Numeric answer") +
        '<input id="numeric-' + index + '" type="number" step="any" inputmode="decimal" aria-label="Numeric answer"></label>'
      : '<div class="options">' + item.options.map((option, optionIndex) =>
        '<label class="option"><input type="' + (multi ? "checkbox" : "radio") + '" name="answer-' + index + '" value="' + optionIndex + '"><span>' + escapeHtml(option) + "</span></label>",
      ).join("") + "</div>";
    return '<article class="quiz-item" data-question-index="' + index + '"><div class="quiz-meta">Question ' + (index + 1) +
      (item.difficulty ? " · " + escapeHtml(item.difficulty) : "") + (item.source ? " · " + escapeHtml(item.source) : "") +
      '</div><h3>' + escapeHtml(item.question) + "</h3>" + options +
      '<div class="actions"><button class="primary" type="button" data-check>Check answer</button><button type="button" data-retry hidden>Try again</button></div>' +
      '<div class="feedback" role="status" aria-live="polite" hidden></div><div class="explanation" hidden></div><div class="answer" hidden></div></article>';
  }).join("\n");

  const script = `(() => {
"use strict";
const data = JSON.parse(document.getElementById("offline-lesson-data").textContent);
const gradeOfflineAnswer = __GRADER__;
document.getElementById("created-at").textContent = "Offline lesson v1 · Saved " + new Date(data.createdAt).toLocaleString();
document.querySelectorAll(".quiz-item").forEach((container) => {
  const index = Number(container.dataset.questionIndex);
  const item = data.quiz[index];
  const check = container.querySelector("[data-check]");
  const retry = container.querySelector("[data-retry]");
  const feedback = container.querySelector(".feedback");
  const explanation = container.querySelector(".explanation");
  const answer = container.querySelector(".answer");
  const inputs = Array.from(container.querySelectorAll("input"));
  function pickedValues() {
    if (item.numericAnswer) {
      const field = container.querySelector('input[type="number"]');
      if (!field || field.value.trim() === "") return [];
      const value = Number(field.value);
      return Number.isFinite(value) ? [value] : [];
    }
    return Array.from(container.querySelectorAll('input[type="checkbox"]:checked, input[type="radio"]:checked'))
      .map((field) => Number(field.value));
  }
  function answerLabel() {
    if (item.numericAnswer) {
      return "Expected: " + item.numericAnswer.value +
        (item.numericAnswer.unit ? " " + item.numericAnswer.unit : "") +
        " (tolerance ±" + item.numericAnswer.tolerance + ")";
    }
    const correct = item.answers && item.answers.length > 1 ? item.answers : [item.answer];
    return "Correct answer: " + correct.map((optionIndex) => item.options[optionIndex]).join("; ");
  }
  check.addEventListener("click", () => {
    const picked = pickedValues();
    if (!picked.length) {
      feedback.hidden = false;
      feedback.className = "feedback";
      feedback.textContent = "Choose or enter an answer first.";
      return;
    }
    const result = gradeOfflineAnswer(item, picked);
    feedback.hidden = false;
    feedback.className = "feedback " + result.status;
    feedback.textContent = result.status === "correct" ? "Correct" :
      result.status === "partial" ? "Partially correct" : "Not correct";
    if (item.answers && item.answers.length > 1) feedback.textContent += " · Score " + result.score.toFixed(2);
    explanation.hidden = false;
    explanation.textContent = item.explanation || "No explanation was supplied for this question.";
    answer.hidden = false;
    answer.textContent = answerLabel();
    inputs.forEach((input) => { input.disabled = true; });
    check.hidden = true;
    retry.hidden = false;
  });
  retry.addEventListener("click", () => {
    inputs.forEach((input) => {
      input.disabled = false;
      if (input.type === "checkbox" || input.type === "radio") input.checked = false;
      else input.value = "";
    });
    feedback.hidden = true;
    explanation.hidden = true;
    answer.hidden = true;
    check.hidden = false;
    retry.hidden = true;
  });
});
})();`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>__TITLE__ · Limitless __DISCIPLINE__ offline lesson</title>
<style>
:root{color-scheme:dark;--bg:#100e14;--panel:#1b1720;--line:rgba(223,194,123,.2);--text:#f1e5c5;--body:#d7c9a8;--muted:#b7aa91;--gold:#dfc27b;--green:#a8d5a0;--red:#f0a4a4;--amber:#f3d17b;font:16px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--text)}
*{box-sizing:border-box}body{margin:0;padding:clamp(16px,4vw,44px);background:radial-gradient(ellipse at 15% 0%,rgba(109,91,119,.18),transparent 36%),linear-gradient(180deg,#100e14,#15111a 55%,#0d0b10)}
main{max-width:900px;margin:0 auto}header{border-bottom:1px solid var(--line);padding-bottom:22px;margin-bottom:26px}
.eyebrow,.meta,.muted,.quiz-meta{color:var(--muted);font-size:.82rem;letter-spacing:.04em}
.eyebrow{text-transform:uppercase;letter-spacing:.16em;color:var(--gold)}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;line-height:1.3}
h1{font-size:clamp(1.8rem,5vw,2.8rem);color:var(--gold);margin:.45rem 0}
h2{font-size:1.35rem;margin:0 0 16px;color:var(--gold)}
h3{font-size:1.12rem;margin:0 0 10px}
section{margin:26px 0}.panel{background:rgba(27,23,32,.88);border:1px solid var(--line);border-radius:14px;padding:clamp(18px,3vw,28px)}
.notice{margin-top:16px;padding:12px 14px;border:1px solid var(--line);border-left:3px solid var(--gold);border-radius:8px;color:var(--muted);font-size:.88rem}
p{margin:0 0 14px;white-space:pre-wrap;color:var(--body)}.formula-card,.example,.quiz-item{padding:18px;margin:14px 0;border:1px solid var(--line);border-radius:10px;background:rgba(10,8,13,.28)}
.formula-card h3,.example-title span{color:var(--gold)}.formula{font-family:Georgia,"Times New Roman",serif;font-size:1.1rem;color:var(--gold);white-space:pre-wrap;overflow-wrap:anywhere}
.example-title{display:flex;gap:12px;align-items:baseline}.example-title h3{margin:0}.example ol{padding-left:24px;color:var(--body)}.example li{padding:5px 0;white-space:pre-wrap}
.quiz-meta{margin-bottom:8px;text-transform:uppercase;font-size:.72rem;letter-spacing:.12em}.quiz-item h3{white-space:pre-wrap}
.options{display:grid;gap:9px}.option{display:flex;gap:12px;align-items:flex-start;padding:11px 12px;border:1px solid var(--line);border-radius:8px;cursor:pointer;color:var(--body)}
.option input{margin-top:6px;accent-color:var(--gold);flex:none}.numeric-label{display:grid;gap:8px;max-width:340px;color:var(--muted);font-size:.9rem}
input[type=number]{width:100%;padding:11px;border:1px solid var(--line);border-radius:8px;background:#100e14;color:var(--text);font:inherit}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
button{padding:10px 15px;border:1px solid var(--line);border-radius:8px;background:#211a24;color:var(--text);font:inherit;cursor:pointer}
button.primary{background:var(--gold);color:#18131a;border-color:var(--gold);font-weight:700}
button:focus-visible,input:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.feedback,.explanation,.answer{margin-top:12px;padding:12px;border-radius:8px;border:1px solid var(--line);white-space:pre-wrap}
.feedback.correct{color:var(--green);border-color:#477a4d}.feedback.partial{color:var(--amber);border-color:#8a6a31}.feedback.incorrect{color:var(--red);border-color:#8a4141}
.explanation{color:var(--body)}.answer{color:var(--gold);font-size:.9rem}
footer{padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:.78rem;text-align:center}
[hidden]{display:none!important}
@media print{ :root{color-scheme:light;background:#fff;color:#111}body{background:#fff;padding:0}header{border-color:#aaa}.panel,.formula-card,.example,.quiz-item{background:#fff;border-color:#aaa}p,.example ol,.option,.explanation{color:#222}button{display:none}.notice{color:#222}.formula{color:#333} }
</style>
</head>
<body>
<main>
<header>
<div class="eyebrow">Limitless · __DISCIPLINE__ · Offline lesson</div>
<h1>__TITLE__</h1>
<div class="meta">Sequence __RANK__ · Lesson __UNIT__ · __MINUTES__ minute read · <span id="created-at"></span></div>
<div class="notice">This file contains only the selected __DISCIPLINE__ lesson: its objective, theory, formulas, worked examples and any available quiz questions. __EXCLUSION_NOTE__ Check answers to reveal explanations. No internet connection is required.</div>
</header>
<section class="panel" id="lesson-objective"><h2>Learning objective</h2><p>__OBJECTIVE__</p></section>
<section class="panel" id="lesson-theory"><h2>Theory</h2>__BODY__</section>
<section class="panel" id="lesson-formulas"><h2>Key formulas</h2>__FORMULAS__</section>
<section class="panel" id="lesson-examples"><h2>Worked examples</h2>__EXAMPLES__</section>
<section class="panel" id="lesson-practice"><h2>Check your understanding</h2>__QUESTIONS__</section>
<footer>Limitless · __DISCIPLINE__ · Original lesson copy · Offline lesson v1</footer>
</main>
<script type="application/json" id="offline-lesson-data">__PAYLOAD__</script>
<script>__SCRIPT__</script>
</body>
</html>`;

  const replacements: Record<string, string> = {
    "__TITLE__": escapeHtml(lesson.title),
    "__DISCIPLINE__": escapeHtml(discipline),
    "__EXCLUSION_NOTE__": escapeHtml(exclusionNote),
    "__RANK__": String(lesson.rank).padStart(2, "0"),
    "__UNIT__": escapeHtml(unitLabel),
    "__MINUTES__": String(lesson.minutes),
    "__OBJECTIVE__": escapeHtml(lesson.objective),
    "__BODY__": body,
    "__FORMULAS__": formulas,
    "__EXAMPLES__": examples,
    "__QUESTIONS__": questions || '<p class="muted">This lesson has no quiz questions yet.</p>',
    "__PAYLOAD__": payload,
    "__SCRIPT__": script.replace("__GRADER__", gradeOfflineAnswer.toString()),
  };
  return html.replace(/__(?:TITLE|DISCIPLINE|EXCLUSION_NOTE|RANK|UNIT|MINUTES|OBJECTIVE|BODY|FORMULAS|EXAMPLES|QUESTIONS|PAYLOAD|SCRIPT)__/g,
    (marker) => replacements[marker] ?? marker,
  );
}

export function downloadOfflineLesson(lesson: OfflineLesson, unitLabel: string, options: OfflineLessonExportOptions = {}): void {
  const html = createOfflineLessonHtml(lesson, unitLabel, options);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = (options.filePrefix || "limitless-study") + "-" + filenamePart(lesson.id) + ".html";
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
