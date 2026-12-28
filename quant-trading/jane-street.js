import { PHASES, STEPS, PLAN_KEY, completedSteps, dailyTasks, dayKey, nextStep, readPlan, setDailyDone, setStepDone } from "./jane-street-plan.mjs";

const storage = { getItem: (key) => window.localStorage.getItem(key), setItem: (key, value) => window.localStorage.setItem(key, value) };
const $ = (id) => document.getElementById(id);
const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; };
const link = (href, text, className) => { const node = el("a", className, text); node.href = href; return node; };
const button = (text, onClick, className = "js-button") => { const node = el("button", className, text); node.type = "button"; node.addEventListener("click", onClick); return node; };
let message = "";

function save(ok) {
  message = ok ? "" : "Could not save: your browser is blocking storage, or the saved plan is unreadable and was left untouched.";
  render();
}

function taskCard(number, label, task, action) {
  const card = el("article", "js-task");
  card.append(el("p", "js-label", `${number}. ${label}`), el("h2", "", task.title), el("p", "js-how", task.how), link(task.href, "Open →", "js-open"), action);
  return card;
}

function render() {
  const done = completedSteps(storage);
  const plan = readPlan(storage);
  const today = plan.days[dayKey()] ?? [];
  const [warmup, drill] = dailyTasks();
  const step = nextStep(done);
  const daily = (task) => today.includes(task.id)
    ? button("✓ Done today (undo)", () => save(setDailyDone(storage, task.id, false)), "js-button js-done")
    : button("Done", () => save(setDailyDone(storage, task.id, true)));

  const main = step
    ? taskCard(2, `Main study · ${step.course} · about 45–60 minutes`, step, button("Done — show me the next one", () => save(setStepDone(storage, step.id, true))))
    : taskCard(2, "Main study", { title: "Every step is done", how: "Keep doing the warm-up and the daily practice until your interview.", href: "https://www.janestreet.com/trading-interviews/" }, el("span"));
  $("today").replaceChildren(taskCard(1, "Warm-up", warmup, daily(warmup)), main, taskCard(3, "Practice", drill, daily(drill)));

  const count = STEPS.filter((item) => done.has(item.id)).length;
  $("status").textContent = message || (plan.ok ? `${count} of ${STEPS.length} steps done.` : "Your saved plan could not be read. It was not changed.");

  const open = new Set([...$("route").querySelectorAll("details[open]")].map((node) => node.dataset.phase));
  $("route").replaceChildren(...PHASES.map((phase, index) => {
    const section = el("details", "js-phase");
    section.dataset.phase = index;
    section.open = open.has(String(index));
    const finished = phase.steps.filter((item) => done.has(item.id)).length;
    section.append(el("summary", "", `${index + 1}. ${phase.title} · ${finished}/${phase.steps.length}`));
    const list = el("ol", "");
    for (const item of phase.steps) {
      const row = el("li", done.has(item.id) ? "is-done" : "");
      row.append(link(item.href, item.title));
      if (done.has(item.id)) {
        row.append(el("span", "js-tick", " ✓ "));
        if (plan.done.includes(item.id)) row.append(button("Undo", () => save(setStepDone(storage, item.id, false)), "js-undo"));
      } else {
        row.append(button("I know this", () => save(setStepDone(storage, item.id, true)), "js-undo"));
      }
      list.append(row);
    }
    section.append(list);
    return section;
  }));
}

// Remember that this tab came from the plan, so other pages can offer the way back.
document.addEventListener("click", (event) => {
  if (!event.target.closest?.("a.js-open, .js-phase li a")) return;
  try { window.sessionStorage.setItem("limitless.plan.active", "1"); } catch { /* the browser back button still works */ }
});
render();
window.addEventListener("pageshow", render);
window.addEventListener("storage", (event) => { if (event.key === PLAN_KEY) render(); });
window.addEventListener("limitless:cloud-sync-hydrated", render);
