// Which chapters the reader has marked as done. Kept in this browser only.
export const DONE_KEY = "limitless.quant.textbook.done";

export function readDone(storage) {
  try {
    const list = JSON.parse(storage.getItem(DONE_KEY) || "[]");
    return new Set(Array.isArray(list) ? list.filter((path) => typeof path === "string") : []);
  } catch {
    return new Set();
  }
}

// Returns whether the change was saved, so the page never shows a tick that will not survive a reload.
export function setDone(storage, path, done) {
  const list = readDone(storage);
  if (done) list.add(path); else list.delete(path);
  try {
    storage.setItem(DONE_KEY, JSON.stringify([...list]));
    return true;
  } catch {
    return false;
  }
}
