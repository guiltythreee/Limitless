import { LEVELS, MODULES } from "./practice-list.mjs";
import { CORE, PLAN_KEY, backupId, currentTopic, readId, readProgress, setTick, solveId, topicStatus } from "./path.mjs";

const storage = { getItem: (key) => window.localStorage.getItem(key), setItem: (key, value) => window.localStorage.setItem(key, value) };
const el = (tag, text, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; };
const remember = () => { try { window.sessionStorage.setItem("limitless.plan.active", "1"); } catch { /* the back button still works */ } };

// `now` (optional) receives the current topic; `next` receives its name.
export function mountTopicList(mount, { progress, count, now, next, plan = false }) {
  let state = readProgress(storage), failed = !state.ok, shownTopic;
  const filters = { level: "all", stars: "all", status: "all" };
  const rows = [], modules = [], boxes = [], nowBoxes = [];

  function tick(id, label, registry) {
    const box = el("input"); box.type = "checkbox"; box.setAttribute("aria-label", label);
    box.addEventListener("change", () => {
      if (!setTick(storage, id, box.checked)) failed = true;
      reload();
    });
    registry.push({ box, id });
    return box;
  }
  function links(heading, entries, idOf, verb, registry) {
    const list = el("ul");
    for (const entry of entries) {
      const [title, href, source] = entry, item = el("li"), link = el("a", title);
      link.href = href;
      if (plan) link.addEventListener("click", remember);
      item.append(tick(idOf(entry), `${verb}: ${title}`, registry), link, el("small", source));
      list.append(item);
    }
    return [el("h3", heading), list];
  }
  function body(topic, registry) {
    const node = el("div", undefined, "qt-body");
    if (topic.learn.length) node.append(...links("1. Read", topic.learn, readId, "Read", registry));
    if (topic.solve.length) node.append(...links(topic.learn.length ? "2. Solve" : "Solve", topic.solve, solveId, "Solved", registry));
    if (topic.backup) {
      const more = el("details", undefined, "qt-backup");
      more.append(el("summary", "Backup on Limitless"), ...links("If the links above are not enough", topic.backup, backupId, "Done", registry));
      node.append(more);
    }
    const skip = el("label", undefined, "qt-skip");
    skip.append(tick("t:" + topic.id, `Finished: ${topic.title}`, registry), "I have finished this topic");
    node.append(skip);
    return node;
  }
  function drawNow(topic) {
    if (!now || topic === shownTopic) return;
    shownTopic = topic;
    nowBoxes.length = 0;
    if (!topic) { now.replaceChildren(el("p", "Every topic is finished. Keep doing timed sets until your interview.")); return; }
    now.replaceChildren(el("h2", `Now: ${CORE.indexOf(topic) + 1}. ${topic.title}`), body(topic, nowBoxes));
  }
  function refresh() {
    const { done, locked } = state;
    const current = currentTopic(done);
    const finished = CORE.filter((topic) => topicStatus(topic, done) === "done").length;
    progress.max = CORE.length; progress.value = finished;
    count.textContent = `${finished}/${CORE.length} topics finished${failed ? " · not saved: this browser is blocking storage" : ""}`;
    if (next) next.textContent = current ? `Now: ${current.title}` : "Every topic is finished.";
    drawNow(current);
    for (const { box, id } of [...boxes, ...nowBoxes]) { box.checked = done.has(id); box.disabled = locked.has(id); box.title = locked.has(id) ? "Recorded by the course itself" : ""; }
    for (const { topic, node, solved } of rows) {
      const status = topicStatus(topic, done);
      node.dataset.status = status;
      node.classList.toggle("is-now", topic === current);
      solved.textContent = status === "done" ? "✓" : `${[...topic.learn.map(readId), ...topic.solve.map(solveId)].filter((id) => done.has(id)).length}/${topic.learn.length + topic.solve.length}`;
      node.hidden = (filters.level !== "all" && topic.level !== Number(filters.level))
        || (filters.stars !== "all" && topic.stars !== Number(filters.stars))
        || (filters.status !== "all" && status !== filters.status);
    }
    for (const { module, node, tally } of modules) {
      node.hidden = !rows.some((row) => module.topics.includes(row.topic) && !row.node.hidden);
      tally.textContent = `${module.topics.filter((topic) => topicStatus(topic, done) === "done").length}/${module.topics.length}`;
    }
  }
  function reload() { state = readProgress(storage); refresh(); }
  function select(label, name, options) {
    const wrap = el("label", label), box = el("select");
    for (const [value, text] of options) { const option = el("option", text); option.value = value; box.append(option); }
    box.addEventListener("change", () => { filters[name] = box.value; refresh(); });
    wrap.append(box);
    return wrap;
  }

  const bar = el("div", undefined, "qt-filters");
  bar.append(
    select("Difficulty", "level", [["all", "All"], ...LEVELS.map((name, index) => [String(index + 1), name])]),
    select("Importance", "stars", [["all", "All"], ["3", "★★★"], ["2", "★★☆"], ["1", "★☆☆"]]),
    select("Status", "status", [["all", "All"], ["new", "Not started"], ["started", "Started"], ["done", "Finished"]]),
  );
  const open = currentTopic(state.done);
  let number = 0;
  const sections = MODULES.map((module) => {
    const section = el("details", undefined, "qt-module");
    section.open = module.topics.includes(open);
    const heading = el("summary"), tally = el("span");
    heading.append(el("span", `${module.title} (${module.topics.length})`), tally);
    const head = el("div", undefined, "qt-head");
    head.append(...["#", "Topic", "Difficulty", "Weight", "Done"].map((text) => el("span", text)));
    section.append(heading, head);
    for (const topic of module.topics) {
      number += 1;
      const node = el("details", undefined, "qt-topic"), summary = el("summary"), solved = el("span", "", "qt-solved");
      const stars = el("span", "★".repeat(topic.stars) + "☆".repeat(3 - topic.stars));
      summary.append(el("span", String(number)), el("span", topic.title, "qt-name"), el("span", LEVELS[topic.level - 1]), stars, solved);
      node.append(summary, body(topic, boxes));
      section.append(node);
      rows.push({ topic, node, solved });
    }
    modules.push({ module, node: section, tally });
    return section;
  });
  mount.replaceChildren(bar, ...sections);
  refresh();
  window.addEventListener("pageshow", reload);
  window.addEventListener("storage", reload);
  window.addEventListener("limitless:cloud-sync-hydrated", reload);
  return { key: PLAN_KEY };
}
