/**
 * Safe local persistence helpers for Lectern's problem lists and ticks.
 * IndexedDB files/annotations remain owned by store.mjs; this module only
 * coordinates the existing localStorage record with those operations.
 */
export function readJsonState(storage, key, parse, emptyState) {
  try {
    const raw = storage.getItem(key);
    if (raw === null) return { state: emptyState(), blocked: false, raw: null };
    try {
      return { state: parse(raw), blocked: false, raw };
    } catch (error) {
      return { state: emptyState(), blocked: true, raw, error, reason: "corrupt" };
    }
  } catch (error) {
    return { state: emptyState(), blocked: true, raw: null, error, reason: "unavailable" };
  }
}

export function writeJsonState(storage, key, value, {
  blocked = false,
  allowUnreadableReplacement = false,
} = {}) {
  if (blocked && !allowUnreadableReplacement) {
    return { ok: false, reason: "read-blocked" };
  }

  let previous;
  try {
    previous = storage.getItem(key);
    if (blocked && allowUnreadableReplacement && previous !== null) {
      const recoveryKey = key + ".recovery";
      storage.setItem(recoveryKey, previous);
      if (storage.getItem(recoveryKey) !== previous) {
        throw new Error("The unreadable Lectern record could not be backed up.");
      }
    }

    const serialized = JSON.stringify(value);
    storage.setItem(key, serialized);
    if (storage.getItem(key) !== serialized) {
      throw new Error("The saved Lectern record could not be verified.");
    }
    return { ok: true };
  } catch (error) {
    const rollbackSucceeded = previous === undefined
      ? false
      : restoreRaw(storage, key, previous);
    return { ok: false, reason: "write-failed", error, rollbackSucceeded };
  }
}

function restoreRaw(storage, key, raw) {
  try {
    if (storage.getItem(key) === raw) return true;
    if (raw === null) storage.removeItem(key);
    else storage.setItem(key, raw);
    return storage.getItem(key) === raw;
  } catch {
    return false;
  }
}

/**
 * Persist the reduced outline/tick state before deleting its IndexedDB records.
 * If the IndexedDB transaction fails, restore the exact previous localStorage
 * bytes so the book remains listed and its progress is not silently discarded.
 */
export async function deleteBookWithState({
  store,
  storage,
  key,
  currentState,
  nextState,
  bookId,
  readBlocked = false,
}) {
  if (!store || typeof store.deleteBook !== "function") {
    return { ok: false, reason: "indexeddb-unavailable", state: currentState };
  }
  if (readBlocked) {
    return { ok: false, reason: "read-blocked", state: currentState };
  }

  let previousRaw;
  try {
    previousRaw = storage.getItem(key);
  } catch (error) {
    return { ok: false, reason: "progress-read-failed", error, state: currentState };
  }

  const staged = writeJsonState(storage, key, nextState);
  if (!staged.ok) {
    const rollbackSucceeded = restoreRaw(storage, key, previousRaw);
    return { ok: false, reason: "progress-save-failed", rollbackSucceeded, error: staged.error, state: currentState };
  }

  try {
    await store.deleteBook(bookId);
    return { ok: true, state: nextState };
  } catch (error) {
    const rollbackSucceeded = restoreRaw(storage, key, previousRaw);
    return { ok: false, reason: "indexeddb-delete-failed", rollbackSucceeded, error, state: currentState };
  }
}
