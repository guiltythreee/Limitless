const host = document.getElementById("offline-course-list");
const feedback = document.getElementById("offline-course-status");
const CATALOG_KEY = "limitless.offline-course-catalog.v1";
const WORKER = "/course-offline-sw.js";
const say = message => { feedback.textContent = message; };
const scopeFor = id => new URL("/" + id + "/", location.origin).href;

function size(bytes) {
  if (!Number.isFinite(bytes)) return "Size unavailable";
  return bytes < 1048576 ? (bytes / 1024).toFixed(1) + " KB" : (bytes / 1048576).toFixed(1) + " MB";
}
async function catalog() {
  try {
    const response = await fetch("/offline-courses.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Catalog unavailable");
    const data = await response.json();
    if (data.schemaVersion !== 1 || !Array.isArray(data.courses)) throw new Error("Invalid catalog");
    try { localStorage.setItem(CATALOG_KEY, JSON.stringify(data)); } catch (_) {}
    return data.courses;
  } catch {
    try {
      const data = JSON.parse(localStorage.getItem(CATALOG_KEY) || "null");
      if (data?.schemaVersion === 1 && Array.isArray(data.courses)) return data.courses;
    } catch (_) {}
    return [];
  }
}
function activeWorker(registration) {
  if (registration.active) return Promise.resolve(registration.active);
  const worker = registration.installing || registration.waiting;
  if (!worker) return Promise.reject(new Error("The offline worker is unavailable."));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(null), 30000);
    function finish(active) {
      clearTimeout(timer);
      worker.removeEventListener("statechange", changed);
      if (active) resolve(active); else reject(new Error("The offline worker did not start."));
    }
    function changed() {
      if (worker.state === "activated") finish(registration.active || worker);
      else if (worker.state === "redundant") finish(null);
    }
    worker.addEventListener("statechange", changed);
    changed();
  });
}
async function message(registration, type, progress = () => {}) {
  const worker = await activeWorker(registration);
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    let timer;
    function finish(error, result) {
      clearTimeout(timer);
      channel.port1.close();
      if (error) reject(error); else resolve(result);
    }
    function deadline() {
      clearTimeout(timer);
      timer = setTimeout(() => finish(new Error("The offline worker stopped responding.")), 1800000);
    }
    channel.port1.onmessage = event => {
      const result = event.data || {};
      if (result.type === "PROGRESS") { deadline(); progress(result); }
      else if (result.type === "ERROR") finish(new Error(result.message || "Offline saving failed."));
      else if (["STATUS", "COMPLETE", "REMOVED"].includes(result.type)) finish(null, result);
    };
    deadline();
    try { worker.postMessage({ type }, [channel.port2]); } catch (error) { finish(error); }
  });
}
function owns(registration, id) {
  const worker = registration?.active || registration?.installing || registration?.waiting;
  return registration?.scope === scopeFor(id) && worker && new URL(worker.scriptURL).pathname === WORKER;
}
async function registrationFor(id) {
  const registration = await navigator.serviceWorker.getRegistration(scopeFor(id));
  return registration?.scope === scopeFor(id) ? registration : null;
}
async function save(id) {
  const existing = await registrationFor(id);
  if (existing && !owns(existing, id)) throw new Error("This section already manages offline access separately.");
  const registration = existing || await navigator.serviceWorker.register(WORKER, { scope: "/" + id + "/" });
  return message(registration, "COURSE_SAVE", ({ completed, total }) => say("Saving " + id + ": " + completed + " / " + total + " files…"));
}
async function render() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) {
    say("This browser cannot save course packs for offline use.");
    return;
  }
  const courses = await catalog();
  host.replaceChildren();
  if (!courses.length) {
    say("Course packs are unavailable. Visit again after the site publishes its offline catalog.");
    return;
  }
  say("Choose a section to save. Saved sections refresh automatically when you revisit them online.");
  const saved = [];
  for (const course of courses) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.id)) continue;
    const card = document.createElement("article");
    card.className = "downloads-course-card";
    const title = document.createElement("h3");
    title.textContent = course.title;
    const detail = document.createElement("p");
    detail.textContent = size(course.sizeBytes) + " · " + course.assetCount + " files";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const action = document.createElement("button");
    action.className = "downloads-button";
    action.type = "button";
    const remove = document.createElement("button");
    remove.className = "downloads-button";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.hidden = true;
    const link = document.createElement("a");
    link.className = "downloads-button";
    link.href = course.href;
    link.textContent = "Open section";
    let registration = await registrationFor(course.id);
    let ready = false;
    if (registration && owns(registration, course.id)) {
      try { ready = (await message(registration, "COURSE_STATUS")).ready; } catch (_) {}
    }
    const update = () => {
      action.textContent = ready ? "Refresh offline copy" : "Save offline";
      remove.hidden = !ready;
      status.textContent = ready ? "Available offline" : "Not saved";
    };
    if (registration && !owns(registration, course.id)) {
      action.disabled = true;
      status.textContent = "Managed by this section's existing offline feature.";
      action.textContent = "Managed separately";
    } else update();
    action.addEventListener("click", async () => {
      action.disabled = true;
      try {
        const result = await save(course.id);
        ready = !!result.ready;
        registration = await registrationFor(course.id);
        update();
        say(result.changed ? course.title + " saved for offline use." : course.title + " is up to date.");
      } catch (error) { say(error.message); }
      finally { action.disabled = false; }
    });
    remove.addEventListener("click", async () => {
      if (!confirm("Remove the offline copy of " + course.title + "? Your study progress stays in the browser.")) return;
      remove.disabled = true;
      try {
        registration = await registrationFor(course.id);
        if (registration && owns(registration, course.id)) {
          await message(registration, "COURSE_REMOVE");
          await registration.unregister();
        }
        ready = false;
        update();
        say("Offline copy removed.");
      } catch (error) { say(error.message); }
      finally { remove.disabled = false; }
    });
    card.append(title, detail, status, action, remove, link);
    host.append(card);
    if (ready && registration) saved.push({ registration, status, course });
  }
  if (navigator.onLine) {
    for (const item of saved) {
      try {
        const result = await message(item.registration, "COURSE_REFRESH", ({ completed, total }) => {
          item.status.textContent = "Updating " + completed + " / " + total + "…";
        });
        item.status.textContent = result.changed ? "Offline copy updated" : "Available offline";
      } catch { item.status.textContent = "Previous offline copy kept. Refresh to retry."; }
    }
  }
}
void render().catch(error => say(error.message || "Offline sections could not be loaded."));
