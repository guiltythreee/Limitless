import { TOPICS, itemId, carryOver } from "./practice-list.mjs";

const KEY = "limitless.quant.practice-list.v1";
const el = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };

// An unreadable record is left untouched and nothing is written over it.
function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) return { ok: true, done: [] };
    const value = JSON.parse(raw);
    return value?.version === 1 && Array.isArray(value.done) ? { ok: true, done: value.done } : { ok: false, done: [] };
  } catch { return { ok: false, done: [] }; }
}
let done = new Set(carryOver(read().done)), failed = !read().ok;
function toggle(id, checked) {
  checked ? done.add(id) : done.delete(id);
  const saved = read();
  if (!saved.ok) failed = true;
  else try { const next = new Set(saved.done); checked ? next.add(id) : next.delete(id);
    if (!checked) for (const old of ["more-easy", "more-medium"]) next.delete(`${old}:${id.slice(id.indexOf(":") + 1)}`); window.localStorage.setItem(KEY, JSON.stringify({ version: 1, done: [...next] })); } catch { failed = true; }
  summary();
}
// Problem ticks only; reading links have none.
const ids = (topic) => topic.solve.map(([title]) => itemId(topic, title));
function summary() {
  const all = TOPICS.flatMap(ids);
  document.getElementById("status").textContent = `${all.filter((id) => done.has(id)).length} of ${all.length} problem links ticked.${failed ? " Ticks cannot be saved in this browser." : ""}`;
  for (const topic of TOPICS) document.getElementById(`count-${topic.id}`).textContent = `${ids(topic).filter((id) => done.has(id)).length}/${topic.solve.length}`;
}
function row([title, href, source], id) {
  const item = el("li");
  const link = el("a", title); link.href = href;
  if (id) {
    const box = el("input"); box.type = "checkbox"; box.checked = done.has(id); box.setAttribute("aria-label", `Done: ${title}`);
    box.addEventListener("change", () => toggle(id, box.checked));
    item.append(box);
  }
  item.append(link, el("span", source, "js-source"));
  return item;
}
document.getElementById("topics").replaceChildren(...TOPICS.map((topic, index) => {
  const section = el("details", undefined, "js-phase");
  section.open = index === 0;
  const heading = el("summary", `${index + 1}. ${topic.title} · `);
  const count = el("span"); count.id = `count-${topic.id}`; heading.append(count);
  const learn = el("ul", undefined, "js-links"), solve = el("ul", undefined, "js-links");
  learn.append(...topic.learn.map((entry) => row(entry)));
  solve.append(...topic.solve.map((entry) => row(entry, itemId(topic, entry[0]))));
  section.append(heading, el("p", topic.why, "js-how"), el("h3", "Read"), learn, el("h3", "Solve"), solve);
  return section;
}));
summary();
