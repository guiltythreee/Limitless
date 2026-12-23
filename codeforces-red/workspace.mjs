import { parseProblemId, parseProblemIds, problemId } from "./workspace-ids.mjs";

const byId = id => document.getElementById(id);
const feedback = message => { byId("workspace-feedback").textContent = message; };
const input = byId("workspace-problem-id");
let generation = 0;
let savedRenderGeneration = 0;
let bulkSaveOwner = 0;

function asProblem(id) {
  return { ...id, name: "Codeforces " + problemId(id), tags: [] };
}
async function savedCopy(id) {
  try { return await window.LimitlessCodeforcesOffline.get(id.contestId + "-" + id.index); }
  catch { return null; }
}
async function renderSaved() {
  const current = ++savedRenderGeneration;
  const list = byId("workspace-saved-list");
  try {
    const packs = await window.LimitlessCodeforcesOffline.list();
    if (current !== savedRenderGeneration) return;
    list.replaceChildren();
    for (const pack of packs) {
      if (window.LimitlessCodeforcesOffline.validatePackage(pack)) continue;
      const link = document.createElement("a");
      link.href = "./workspace.html?problem=" + encodeURIComponent(problemId(pack.problem)) + "&offline=1";
      link.textContent = problemId(pack.problem) + " · " + pack.problem.name;
      list.append(link);
    }
    if (!list.childElementCount) list.textContent = "No problems saved yet.";
  } catch {
    if (current === savedRenderGeneration) list.textContent = "Saved problems could not be read in this browser.";
  }
}
async function openProblem(id, updateUrl = true, preferSaved = false) {
  const current = ++generation;
  input.value = problemId(id);
  if (updateUrl) history.pushState({}, "", "?problem=" + encodeURIComponent(problemId(id)));
  feedback("Opening " + problemId(id) + "…");
  const pack = await savedCopy(id);
  if (current !== generation) return;
  const practice = window.LimitlessCodeforcesPractice;
  if ((preferSaved || !navigator.onLine) && pack) {
    try {
      const opened = await practice.openOffline(pack);
      if (current !== generation) return;
      feedback(opened !== false ? "Opened the saved offline copy." : "Resolve the current draft before switching problems.");
    } catch (error) {
      if (current === generation) feedback(error.message);
    }
    return;
  }
  const problem = pack?.problem ? { ...pack.problem } : asProblem(id);
  const loaded = await practice.open(problem);
  if (current !== generation) return;
  if (!loaded && pack) {
    try {
      const opened = await practice.openOffline(pack);
      if (current !== generation) return;
      feedback(opened !== false ? "Online statement unavailable. Opened the saved copy." : "Resolve the current draft before switching problems.");
    } catch (error) {
      if (current === generation) feedback(error.message);
    }
  } else {
    feedback(loaded ? "Workspace ready." : "Could not load this problem. Check the ID or try again online.");
  }
}
async function saveProblems(ids) {
  if (!navigator.onLine) { feedback("Connect to the internet to save new problems."); return; }
  const current = ++generation;
  bulkSaveOwner = current;
  const button = byId("workspace-save");
  button.disabled = true;
  byId("workspace-open-form").inert = true;
  byId("cf-practice-workspace").inert = true;
  let saved = 0;
  try {
    for (const [index, id] of ids.entries()) {
      if (current !== generation) return;
      feedback("Saving " + (index + 1) + " of " + ids.length + ": " + problemId(id) + "…");
      try {
        const completed = await window.LimitlessCodeforcesOffline.download(asProblem(id));
        if (current !== generation) return;
        if (completed) saved++;
      } catch {
        if (current !== generation) return;
        /* Continue saving the remaining problems. */
      }
    }
    if (current !== generation) return;
    await renderSaved();
    if (current !== generation) return;
    feedback(saved + " of " + ids.length + " problems saved. " +
      (saved < ids.length ? "Some could not be saved. Retry those IDs individually." : "Available in Saved offline problems."));
  } finally {
    if (bulkSaveOwner === current) {
      bulkSaveOwner = 0;
      if (current === generation) byId("cf-practice-workspace").hidden = true;
      byId("cf-practice-workspace").inert = false;
      byId("workspace-open-form").inert = false;
      button.disabled = false;
    }
  }
}
function readLocation() {
  const params = new URLSearchParams(location.search);
  if (params.has("save")) {
    const parsed = parseProblemIds(params.get("save"));
    history.replaceState({}, "", location.pathname);
    if (!parsed) {
      feedback("Enter up to 20 valid IDs, such as 1900A, 1791B.");
      return;
    }
    void saveProblems(parsed);
    return;
  }
  const value = params.get("problem");
  if (!value) return;
  const id = parseProblemId(value);
  if (id) void openProblem(id, false, params.get("offline") === "1");
  else feedback("That problem ID is invalid. Try 1900A or 1900/A.");
}
byId("workspace-open-form").addEventListener("submit", event => {
  event.preventDefault();
  const id = parseProblemId(input.value);
  if (!id) { feedback("Enter a valid ID such as 1900A or 1900/A."); return; }
  void openProblem(id);
});
byId("workspace-save").addEventListener("click", () => {
  const id = parseProblemId(input.value);
  if (!id) { feedback("Enter a valid ID such as 1900A or 1900/A."); return; }
  void saveProblems([id]);
});
function clearSelection() {
  generation++;
  history.replaceState({}, "", location.pathname);
  feedback("Choose another problem.");
  input.focus();
}
window.addEventListener("limitless:codeforces-problem-closed", clearSelection);
window.addEventListener("popstate", async () => {
  if (!new URLSearchParams(location.search).has("problem")) {
    const current = ++generation;
    const practice = window.LimitlessCodeforcesPractice;
    if (typeof practice?.close === "function") {
      const closed = await practice.close();
      if (current !== generation) return;
      if (closed === false) {
        let activeId = parseProblemId(input.value);
        try {
          const active = practice.currentPackage().problem;
          activeId = parseProblemId(problemId(active));
        } catch { /* Keep the parsed problem ID from the input. */ }
        if (activeId) history.replaceState({}, "", "?problem=" + encodeURIComponent(problemId(activeId)));
        feedback("Draft could not be saved. Keep this workspace open and copy your code before leaving.");
      }
    } else {
      byId("cf-practice-workspace").hidden = true;
    }
  } else readLocation();
});
void renderSaved();
readLocation();
