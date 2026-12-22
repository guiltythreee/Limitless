// Use the Math Trainer's existing offline worker and message protocol.
function activatedWorker(registration) {
  if (registration.active) return Promise.resolve(registration.active);
  const worker = registration.installing || registration.waiting;
  if (!worker) return Promise.reject(new Error("The Math Trainer offline worker is unavailable."));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(null), 30000);
    function finish(active) {
      clearTimeout(timer);
      worker.removeEventListener("statechange", changed);
      if (active) resolve(active);
      else reject(new Error("The offline worker did not start. Try opening Math Trainer online."));
    }
    function changed() {
      if (worker.state === "activated") finish(registration.active || worker);
      else if (worker.state === "redundant") finish(null);
    }
    worker.addEventListener("statechange", changed);
    changed();
  });
}

export async function saveMathOffline(onProgress = () => {}) {
  if (!("serviceWorker" in navigator) || !window.isSecureContext)
    throw new Error("Offline storage is unavailable in this browser.");
  if (!navigator.onLine) throw new Error("Connect to the internet to enable or refresh offline app files.");
  const scope = new URL("/tools/math/", location.origin).href;
  const registration = await navigator.serviceWorker.register("/tools/math/offline-sw.js", { scope });
  const worker = await activatedWorker(registration);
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
      timer = setTimeout(() => finish(new Error("The offline worker stopped responding. Check Math Trainer before retrying.")), 600000);
    }
    channel.port1.onmessage = event => {
      const data = event.data || {};
      if (data.type === "PROGRESS") {
        deadline();
        onProgress(data.completed, data.total);
      } else if (data.type === "COMPLETE") finish(null, data);
      else if (data.type === "ERROR") finish(new Error(data.message || "The offline app could not be prepared."));
    };
    deadline();
    try { worker.postMessage({ type: "DOWNLOAD_OFFLINE_PACK" }, [channel.port2]); }
    catch (error) { finish(error); }
  });
}
