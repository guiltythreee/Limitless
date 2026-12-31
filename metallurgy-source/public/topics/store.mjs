export const KEY = "limitless.metallurgy.topic-list.v1";
export function createStore(storage) {
  // An unreadable record is left untouched and nothing is written over it.
  function read() {
    try {
      const raw = storage.getItem(KEY);
      if (raw === null) return { ok: true, done: new Set(), locked: new Set() };
      const value = JSON.parse(raw);
      if (value?.version === 1 && Array.isArray(value.done)) return { ok: true, done: new Set(value.done), locked: new Set() };
    } catch { /* reported below */ }
    return { ok: false, done: new Set(), locked: new Set() };
  }
  function set(id, on) {
    const now = read();
    if (!now.ok) return false;
    if (on) now.done.add(id); else now.done.delete(id);
    try { storage.setItem(KEY, JSON.stringify({ version: 1, done: [...now.done] })); return true; } catch { return false; }
  }
  return { read, set };
}
