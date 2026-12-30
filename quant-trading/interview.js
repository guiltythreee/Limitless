import { PROBLEMS, isCorrect, parseAnswer, pickSet } from "./interview-problems.mjs";

const KEY = "limitless.quant.interview-set.v1";
const MINUTES = 25;
const $ = (id) => document.getElementById(id);
const el = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };
const button = (text, onClick, className = "js-button") => { const node = el("button", text, className); node.type = "button"; node.addEventListener("click", onClick); return node; };

// An unreadable record is left untouched and nothing is written over it.
function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) return { ok: true, results: {} };
    const value = JSON.parse(raw);
    return value?.version === 1 && value.results && typeof value.results === "object" ? { ok: true, results: value.results } : { ok: false, results: {} };
  } catch { return { ok: false, results: {} }; }
}
let session = read().results, saveFailed = false;
function record(id, outcome) {
  session = { ...session, [id]: outcome };
  const saved = read();
  if (!saved.ok) { saveFailed = true; return; }
  try { window.localStorage.setItem(KEY, JSON.stringify({ version: 1, results: { ...saved.results, [id]: outcome } })); } catch { saveFailed = true; }
}

let timer = 0;
const link = (href, text) => { const node = el("a", text, "js-open"); node.href = href; return node; };
function status() {
  const solved = PROBLEMS.filter((problem) => session[problem.id] === "solved").length;
  const missed = PROBLEMS.filter((problem) => session[problem.id] === "missed").length;
  $("status").textContent = `${solved} of ${PROBLEMS.length} solved without help · ${missed} to redo.${saveFailed || !read().ok ? " Results cannot be saved in this browser." : ""}`;
}

function start() {
  status();
  $("stage").replaceChildren(
    el("p", `Five mixed problems, ${MINUTES} minutes. Use paper, say your reasoning aloud, then type an answer. A problem counts as solved only if your first answer is right without a hint.`),
    button("Start a set", () => run(pickSet(session))),
  );
}

function run(set, single = false) {
  const deadline = Date.now() + MINUTES * 60000;
  const clock = el("p", "", "js-label");
  const holder = el("div");
  let index = 0, score = 0;
  const tick = () => {
    const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
    clock.textContent = left ? `Time left ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Time is up. Finish this problem; in an interview you would be asked for your best estimate.";
  };
  clearInterval(timer);
  if (!single) { timer = setInterval(tick, 1000); tick(); }
  $("stage").replaceChildren(clock, holder);

  function show() {
    const problem = set[index];
    let tries = 0, hinted = false, done = false;
    const card = el("article", undefined, "js-task");
    const input = el("input"); input.type = "text"; input.inputMode = "text"; input.autocomplete = "off";
    input.setAttribute("aria-label", "Your answer"); input.placeholder = "e.g. 1/4, 0.25 or 25%";
    const feedback = el("p"); feedback.setAttribute("role", "status");
    const help = el("div"), reveal = el("div");
    const finish = (correct) => {
      if (done) return;
      done = true;
      const clean = correct && tries === 1 && !hinted;
      if (clean) score += 1;
      record(problem.id, clean ? "solved" : "missed");
      status();
      const follow = el("details"); follow.append(el("summary", "Show the follow-up answer"), el("p", problem.followAnswer));
      reveal.replaceChildren(
        el("p", `Answer: ${problem.shown}`), el("p", problem.solution),
        el("h3", "Interviewer's follow-up"), el("p", problem.follow), follow,
        single ? link("jane-street.html", "Back to today →") : button(index + 1 < set.length ? "Next problem →" : "See my result", () => { index += 1; index < set.length ? show() : end(); }),
      );
      for (const control of [input, check, hint, giveUp]) control.disabled = true;
    };
    const check = button("Check", () => {
      const value = parseAnswer(input.value);
      if (value === null) { feedback.textContent = "Type a number, a fraction or a percentage."; return; }
      tries += 1;
      if (isCorrect(problem, value)) { feedback.textContent = "Correct."; finish(true); }
      else feedback.textContent = "Not right. Check your assumptions and try again, or take the hint.";
    });
    const hint = button("Hint", () => { hinted = true; help.replaceChildren(el("p", problem.hint, "js-how")); });
    const giveUp = button("Show solution", () => { feedback.textContent = ""; finish(false); });
    input.addEventListener("keydown", (event) => { if (event.key === "Enter") check.click(); });
    card.append(el("p", `Problem ${index + 1} of ${set.length} · ${problem.topic}`, "js-label"), el("h2", problem.q), input, el("br"), check, hint, giveUp, help, feedback, reveal);
    holder.replaceChildren(card);
  }

  function end() {
    clearInterval(timer);
    const left = Math.round((deadline - Date.now()) / 1000);
    $("stage").replaceChildren(
      el("h2", `${score} of ${set.length} solved without help`),
      el("p", left >= 0 ? "Finished inside the time limit." : "Over the time limit. Speed comes after accuracy, but it counts."),
      el("p", "Missed problems come back first in your next set."),
      button("Start another set", () => run(pickSet(session))),
    );
  }
  show();
}

const wanted = PROBLEMS.find((problem) => problem.id === new URLSearchParams(location.search).get("problem"));
if (wanted) { status(); run([wanted], true); } else start();
