const STORAGE_FAILURE_EVENT = 'limitless:storage-failure';
const STORAGE_RECOVERED_EVENT = 'limitless:storage-recovered';
const failures = new Map();
let host = null;
let shadow = null;

function storageManagerDefault() {
  return globalThis.navigator && globalThis.navigator.storage ? globalThis.navigator.storage : null;
}

function dispatch(name, detail) {
  if (!globalThis.window || typeof globalThis.window.dispatchEvent !== 'function') return;
  if (typeof globalThis.CustomEvent === 'function') {
    globalThis.window.dispatchEvent(new globalThis.CustomEvent(name, { detail }));
  }
}

export function isQuotaExceededError(error) {
  return error?.name === 'QuotaExceededError' ||
    error?.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error?.code === 22 ||
    error?.code === 1014;
}

export function formatStorageBytes(value) {
  if (!Number.isFinite(value) || value < 0) return 'Unknown';
  if (value < 1024) return Math.round(value) + ' B';
  const units = ['KB', 'MB', 'GB', 'TB'];
  let amount = value / 1024;
  let unit = units[0];
  for (let index = 1; amount >= 1024 && index < units.length; index += 1) {
    amount /= 1024;
    unit = units[index];
  }
  return amount.toFixed(amount >= 100 ? 0 : 1) + ' ' + unit;
}

export async function estimateStorage(storageManager = storageManagerDefault()) {
  if (!storageManager || typeof storageManager.estimate !== 'function') {
    return { supported: false, usage: null, quota: null, available: null, percentUsed: null, persisted: null };
  }
  try {
    const estimatePromise = storageManager.estimate();
    const persistedPromise = typeof storageManager.persisted === 'function'
      ? storageManager.persisted().catch(() => null)
      : Promise.resolve(null);
    const results = await Promise.all([estimatePromise, persistedPromise]);
    const estimate = results[0];
    const persisted = results[1];
    const usage = Number.isFinite(estimate?.usage) ? estimate.usage : null;
    const quota = Number.isFinite(estimate?.quota) ? estimate.quota : null;
    const available = usage !== null && quota !== null ? Math.max(0, quota - usage) : null;
    const percentUsed = usage !== null && quota > 0 ? Math.min(100, (usage / quota) * 100) : null;
    return { supported: true, usage, quota, available, percentUsed, persisted: typeof persisted === 'boolean' ? persisted : null };
  } catch (error) {
    return { supported: true, usage: null, quota: null, available: null, percentUsed: null, persisted: null, errorName: error?.name || 'StorageEstimateError' };
  }
}

export async function requestPersistentStorage(storageManager = storageManagerDefault()) {
  if (!storageManager || typeof storageManager.persist !== 'function') {
    return { supported: false, granted: false, alreadyPersisted: false };
  }
  try {
    if (typeof storageManager.persisted === 'function' && await storageManager.persisted()) {
      return { supported: true, granted: true, alreadyPersisted: true };
    }
    const granted = Boolean(await storageManager.persist());
    return { supported: true, granted, alreadyPersisted: false };
  } catch (error) {
    return { supported: true, granted: false, alreadyPersisted: false, errorName: error?.name || 'PersistenceRequestError' };
  }
}

function safeFailure(failure) {
  return {
    owner: failure.owner,
    operation: failure.operation,
    errorName: failure.errorName,
    quotaExceeded: failure.quotaExceeded,
    createdAt: failure.createdAt,
    retryAvailable: typeof failure.retry === 'function',
  };
}

function ensureBanner() {
  if (shadow || !globalThis.document?.createElement) return shadow;
  host = globalThis.document.createElement('div');
  host.id = 'limitless-storage-health-host';
  host.setAttribute('aria-live', 'polite');
  host.style.position = 'fixed';
  host.style.inset = '0 0 auto 0';
  host.style.zIndex = '2147483647';
  host.style.pointerEvents = 'none';
  const mount = globalThis.document.body || globalThis.document.documentElement;
  if (!mount) return null;
  mount.appendChild(host);
  shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  shadow.innerHTML = '<style>' +
    ':host{all:initial}' +
    '.panel{box-sizing:border-box;margin:8px auto;width:min(760px,calc(100vw - 20px));max-height:min(70vh,520px);overflow:auto;padding:14px 16px;border:1px solid #b45309;border-radius:12px;background:#fffaf0;color:#1f2937;box-shadow:0 8px 32px rgba(0,0,0,.22);font:14px/1.45 system-ui,sans-serif;pointer-events:auto}' +
    '.heading{font-size:15px;font-weight:700;margin:0 0 4px}.summary{margin:0 0 10px}.failures{margin:0 0 10px;padding-left:20px}.failure{margin:3px 0}.failure button{margin-left:8px}' +
    '.actions{display:flex;flex-wrap:wrap;gap:8px}button{min-height:36px;padding:6px 10px;border:1px solid #6b7280;border-radius:7px;background:#fff;color:#111827;font:inherit;cursor:pointer}' +
    'button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}button:disabled{opacity:.55;cursor:wait}.status{margin:10px 0 0;font-size:13px}.note{margin:8px 0 0;color:#4b5563;font-size:12px}[hidden]{display:none!important}' +
    '@media(prefers-color-scheme:dark){.panel{background:#1f2937;color:#f9fafb;border-color:#f59e0b}button{background:#374151;color:#f9fafb;border-color:#9ca3af}.note{color:#d1d5db}}' +
    '</style>' +
    '<section class="panel" id="panel" role="region" aria-label="Local storage recovery warning" hidden>' +
    '<p class="heading">Local data may not be saved</p>' +
    '<p class="summary" id="summary" role="alert" aria-live="assertive"></p>' +
    '<ul class="failures" id="failures"></ul>' +
    '<div class="actions"><button type="button" data-action="estimate">Check storage</button><button type="button" data-action="persist">Protect this device</button></div>' +
    '<p class="status" id="status" role="status" aria-live="polite"></p>' +
    '<p class="note">Storage estimates are approximate. Persistent storage is best-effort, not a backup. Keep original files and use the section export/backup feature where available.</p>' +
    '</section>';
  shadow.addEventListener('click', async event => {
    const button = event.target?.closest?.('button[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const status = shadow.querySelector('#status');
    button.disabled = true;
    try {
      if (action === 'estimate') {
        const result = await estimateStorage();
        if (!result.supported) {
          status.textContent = 'This browser does not expose a storage estimate.';
        } else if (result.errorName) {
          status.textContent = 'Storage estimate failed (' + result.errorName + ').';
        } else {
          const used = formatStorageBytes(result.usage);
          const quota = formatStorageBytes(result.quota);
          const available = formatStorageBytes(result.available);
          const persisted = result.persisted === null ? 'unknown' : result.persisted ? 'yes' : 'no';
          status.textContent = 'Estimated usage: ' + used + ' of ' + quota + '; estimated available: ' + available + '; persistent storage granted: ' + persisted + '.';
        }
      } else if (action === 'persist') {
        const result = await requestPersistentStorage();
        if (!result.supported) status.textContent = 'This browser does not support persistent-storage requests.';
        else if (result.alreadyPersisted) status.textContent = 'Persistent storage is already granted. Keep backups anyway.';
        else if (result.granted) status.textContent = 'The browser granted persistent storage. This reduces eviction risk but is not a backup.';
        else status.textContent = 'The browser did not grant persistent storage. Keep a separate backup of important data.';
      } else if (action === 'retry') {
        const owner = button.dataset.owner;
        const ok = await retryStorageFailure(owner);
        status.textContent = ok ? owner + ' saved successfully.' : 'Retry for ' + owner + ' did not complete. Keep this tab open and try again.';
      }
    } catch (error) {
      status.textContent = 'Storage action failed (' + (error?.name || 'UnknownError') + ').';
    } finally {
      button.disabled = false;
      renderBanner();
    }
  });
  return shadow;
}

function renderBanner() {
  const root = ensureBanner();
  if (!root) return;
  const panel = root.querySelector('#panel');
  const list = root.querySelector('#failures');
  const summary = root.querySelector('#summary');
  if (!panel || !list || !summary) return;
  const current = [...failures.values()];
  panel.hidden = current.length === 0;
  list.replaceChildren();
  if (!current.length) return;
  summary.textContent = 'A local save or read failed. The latest change may not be durable. Do not clear site data or close this tab until the owning section reports recovery or you have exported a backup.';
  for (const failure of current) {
    const item = globalThis.document.createElement('li');
    item.className = 'failure';
    const detail = globalThis.document.createElement('span');
    const quota = failure.quotaExceeded ? ' (storage quota exceeded)' : '';
    const errorName = failure.errorName ? ' (' + failure.errorName + ')' : '';
    detail.textContent = failure.owner + ': ' + failure.operation + ' failed' + quota + errorName + '.';
    item.appendChild(detail);
    if (typeof failure.retry === 'function') {
      const retry = globalThis.document.createElement('button');
      retry.type = 'button';
      retry.dataset.action = 'retry';
      retry.dataset.owner = failure.owner;
      retry.textContent = 'Retry save';
      item.appendChild(retry);
    }
    list.appendChild(item);
  }
}

export function reportStorageFailure(owner, operation, error, retry) {
  const key = String(owner || 'This section');
  const failure = {
    owner: key,
    operation: String(operation || 'save local data'),
    errorName: error?.name || (error ? 'StorageError' : ''),
    quotaExceeded: isQuotaExceededError(error),
    createdAt: Date.now(),
    retry: typeof retry === 'function' ? retry : null,
  };
  failures.set(key, failure);
  dispatch(STORAGE_FAILURE_EVENT, safeFailure(failure));
  renderBanner();
  return safeFailure(failure);
}

export function reportStorageRecovered(owner) {
  const key = String(owner || 'This section');
  const previous = failures.get(key);
  failures.delete(key);
  dispatch(STORAGE_RECOVERED_EVENT, { owner: key, recovered: true });
  renderBanner();
  return Boolean(previous);
}

export function getStorageFailures() {
  return [...failures.values()].map(safeFailure);
}

export async function retryStorageFailure(owner) {
  const failure = failures.get(String(owner));
  if (!failure || typeof failure.retry !== 'function') return false;
  try {
    const result = await failure.retry();
    if (result === false) return false;
    reportStorageRecovered(failure.owner);
    return true;
  } catch (error) {
    failure.errorName = error?.name || 'StorageRetryError';
    failure.quotaExceeded = isQuotaExceededError(error);
    renderBanner();
    return false;
  }
}

export function showStorageHealthPanel() {
  const root = ensureBanner();
  if (!root) return false;
  const panel = root.querySelector('#panel');
  if (!panel) return false;
  panel.hidden = false;
  const summary = root.querySelector('#summary');
  if (summary) summary.textContent = 'Check this browser’s estimated storage usage or request persistent storage. A grant is best-effort and does not replace backups.';
  return true;
}

export { STORAGE_FAILURE_EVENT, STORAGE_RECOVERED_EVENT };
