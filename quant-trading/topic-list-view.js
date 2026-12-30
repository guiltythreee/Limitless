import { LEVELS, MODULES, TOPICS, carryOver, problemId, topicStatus } from "./practice-list.mjs";

const KEY = "limitless.quant.practice-list.v1";
const el = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };

// An unreadable record is left untouched and nothing is written over it.
function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) return { ok: true, done: [] };
    const value = JSON.parse(raw);
    return value?.version === 1 && Array.isArray(value.done) ? { ok: true, done: carryOver(value.done) } : { ok: false, done: [] };
  } catch { return { ok: false, done: [] }; }
}

export function mountTopicList(mount, { progress, count }) {
  const first = read();
  let done = new Set(first.done), failed = !first.ok;
  const filters = { level: "all", stars: "all", status: "all" };
  const rows = [], modules = [];

  function set(id, checked) {
    checked ? done.add(id) : done.delete(id);
    const saved = read();
    if (!saved.ok) failed = true;
    else try {
      const next = new Set(saved.done); checked ? next.add(id) : next.delete(id);
      window.localStorage.setItem(KEY, JSON.stringify({ version: 1, done: [...next] }));
    } catch { failed = true; }
    refresh();
  }
  function refresh() {
    const finished = TOPICS.filter((topic) => topicStatus(topic, done) === "done").length;
    const problems = TOPICS.flatMap((topic) => topic.solve);
    progress.max = TOPICS.length; progress.value = finished;
    count.textContent = `${finished}/${TOPICS.length} topics · ${problems.filter((entry) => done.has(problemId(entry))).length}/${problems.length} problems${failed ? " · not saved: this browser is blocking storage" : ""}`;
    for (const { topic, node, solved } of rows) {
      const status = topicStatus(topic, done);
      node.dataset.status = status;
      solved.textContent = topic.solve.length ? `${topic.solve.filter((entry) => done.has(problemId(entry))).length}/${topic.solve.length}` : status === "done" ? "✓" : "–";
      node.hidden = (filters.level !== "all" && topic.level !== Number(filters.level))
        || (filters.stars !== "all" && topic.stars !== Number(filters.stars))
        || (filters.status !== "all" && status !== filters.status);
    }
    for (const { module, node, tally } of modules) {
      const shown = rows.filter((row) => module.topics.includes(row.topic) && !row.node.hidden).length;
      node.hidden = !shown;
      tally.textContent = `${module.topics.filter((topic) => topicStatus(topic, done) === "done").length}/${module.topics.length}`;
    }
  }
  function select(label, name, options) {
    const wrap = el("label", label), box = el("select");
    for (const [value, text] of options) { const option = el("option", text); option.value = value; box.append(option); }
    box.addEventListener("change", () => { filters[name] = box.value; refresh(); });
    wrap.append(box);
    return wrap;
  }
  function tick(id, label) {
    const box = el("input"); box.type = "checkbox"; box.checked = done.has(id); box.setAttribute("aria-label", label);
    box.addEventListener("change", () => set(id, box.checked));
    return box;
  }
  function links(heading, entries, ticked) {
    const list = el("ul");
    for (const entry of entries) {
      const [title, href, source] = entry, item = el("li"), link = el("a", title);
      link.href = href;
      if (ticked) item.append(tick(problemId(entry), `Solved: ${title}`));
      item.append(link, el("small", source));
      list.append(item);
    }
    return [el("h3", heading), list];
  }

  const bar = el("div", undefined, "qt-filters");
  bar.append(
    select("Difficulty", "level", [["all", "All"], ...LEVELS.map((name, index) => [String(index + 1), name])]),
    select("Importance", "stars", [["all", "All"], ["3", "★★★"], ["2", "★★☆"], ["1", "★☆☆"]]),
    select("Status", "status", [["all", "All"], ["new", "Not started"], ["started", "Started"], ["done", "Done"]]),
  );
  let number = 0;
  const sections = MODULES.map((module, index) => {
    const section = el("details", undefined, "qt-module");
    section.open = index === 0;
    const heading = el("summary"), tally = el("span");
    heading.append(el("span", `${module.title} (${module.topics.length})`), tally);
    const head = el("div", undefined, "qt-head");
    head.append(...["#", "Topic", "Difficulty", "Weight", "Solved"].map((text) => el("span", text)));
    section.append(heading, head);
    for (const topic of module.topics) {
      number += 1;
      const node = el("details", undefined, "qt-topic"), summary = el("summary"), solved = el("span", "", "qt-solved");
      const stars = el("span", "★".repeat(topic.stars) + "☆".repeat(3 - topic.stars));
      summary.append(el("span", String(number)), el("span", topic.title, "qt-name"), el("span", LEVELS[topic.level - 1]), stars, solved);
      const body = el("div", undefined, "qt-body");
      if (topic.learn.length) body.append(...links("Read", topic.learn, false));
      if (topic.solve.length) body.append(...links("Solve", topic.solve, true));
      else {
        const label = el("label");
        label.append(tick("t:" + topic.id, `Done: ${topic.title}`), "Mark topic as done");
        body.append(label);
      }
      node.append(summary, body);
      section.append(node);
      rows.push({ topic, node, solved });
    }
    modules.push({ module, node: section, tally });
    return section;
  });
  mount.replaceChildren(bar, ...sections);
  refresh();
}
