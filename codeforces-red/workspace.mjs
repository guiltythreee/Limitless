import { parseProblemId, parseProblemIds, problemId } from "./workspace-ids.mjs";

const byId = id => document.getElementById(id);
const feedback = message => { byId("workspace-feedback").textContent = message; };
const input = byId("workspace-problem-id");
let generation = 0;

function asProblem(id) {
  return { ...id, name: "Codeforces " + problemId(id), tags: [] };
}
async function savedCopy(id) {
  try { return await window.LimitlessCodeforcesOffline.get(id.contestId + "-" + id.index); }
  catch { return null; }
}
async function renderSaved() {
  const list = byId("workspace-saved-list");
  try {
    const packs = await window.LimitlessCodeforcesOffline.list();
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
    list.textContent = "Saved problems could not be read in this browser.";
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
    try { if (await practice.openOffline(pack) !== false) feedback("Opened the saved offline copy."); else feedback("Resolve the current draft before switching problems."); }
    catch (error) { feedback(error.message); }
    return;
  }
  const problem = pack?.problem ? { ...pack.problem } : asProblem(id);
  const loaded = await practice.open(problem);
  if (current !== generation) return;
  if (!loaded && pack) {
    try { if (await practice.openOffline(pack) !== false) feedback("Online statement unavailable. Opened the saved copy."); else feedback("Resolve the current draft before switching problems."); }
    catch (error) { feedback(error.message); }
  } else {
    feedback(loaded ? "Workspace ready." : "Could not load this problem. Check the ID or try again online.");
  }
}
async function saveProblems(ids) {
  if (!navigator.onLine) { feedback("Connect to the internet to save new problems."); return; }
  generation++;
  const button = byId("workspace-save");
  button.disabled = true;
  byId("workspace-open-form").inert = true;
  byId("cf-practice-workspace").inert = true;
  let saved = 0;
  try {
    for (const [index, id] of ids.entries()) {
      feedback("Saving " + (index + 1) + " of " + ids.length + ": " + problemId(id) + "…");
      try { if (await window.LimitlessCodeforcesOffline.download(asProblem(id))) saved++; }
      catch { /* Continue saving the remaining problems. */ }
    }
    await renderSaved();
    feedback(saved + " of " + ids.length + " problems saved. " +
      (saved < ids.length ? "Some could not be saved. Retry those IDs individually." : "Available in Saved offline problems."));
  } finally {
    byId("cf-practice-workspace").hidden = true;
    byId("cf-practice-workspace").inert = false;
    byId("workspace-open-form").inert = false;
    button.disabled = false;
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
window.addEventListener("popstate", () => {
  if (!new URLSearchParams(location.search).has("problem")) {
    generation++;
    byId("cf-practice-workspace").hidden = true;
  } else readLocation();
});
void renderSaved();
readLocation();
