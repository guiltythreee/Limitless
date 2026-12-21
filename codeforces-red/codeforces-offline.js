(function () {
  'use strict';
  const DB_NAME = 'limitless-codeforces-offline';
  const DB_VERSION = 1;
  const STORE = 'problems';
  const $ = id => document.getElementById(id);
  const STORAGE_OWNER = 'Codeforces offline library';
  let dbPromise;
  function reportStorageFailure(operation, error, retry) {
    window.LimitlessStorageHealth?.reportFailure({ owner: STORAGE_OWNER, key: DB_NAME, operation, error, retry });
  }
  function reportStorageRecovered(operation) {
    window.LimitlessStorageHealth?.reportRecovered(STORAGE_OWNER, DB_NAME, operation);
  }
  async function retryOpenDb() {
    try { await openDb(); reportStorageRecovered('read'); return true; }
    catch { return false; }
  }
  function openDb() {
    if (dbPromise) return dbPromise;
    const pending = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('This browser does not support offline problem storage.'));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); dbPromise = null; };
        resolve(db);
      };
      request.onerror = () => reject(request.error || new Error('Could not open offline storage.'));
      request.onblocked = () => reject(new Error('Offline storage upgrade is blocked by another open Limitless tab. Close older tabs and retry.'));
    });
    dbPromise = pending.then(db => { reportStorageRecovered('read'); return db; }).catch(error => {
      dbPromise = null;
      reportStorageFailure('read', error, retryOpenDb);
      throw error;
    });
    return dbPromise;
  }
  function idFor(problem) { return String(problem.contestId) + '-' + String(problem.index).toUpperCase(); }
  async function transact(mode, operation) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      let result;
      try { result = operation(store); } catch (error) { reject(error); return; }
      tx.oncomplete = () => resolve(result && result.result !== undefined ? result.result : result);
      tx.onerror = () => reject(tx.error || new Error('Offline storage transaction failed.'));
      tx.onabort = () => reject(tx.error || new Error('Offline storage transaction was interrupted.'));
    });
  }
  async function list() {
    try {
      const db = await openDb();
      const records = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const request = tx.objectStore(STORE).getAll();
        request.onsuccess = () => resolve((request.result || []).sort((a,b) => String(b.savedAt || b.downloadedAt || "").localeCompare(String(a.savedAt || a.downloadedAt || ""))));
        request.onerror = () => reject(request.error || new Error('Could not read offline problem library.'));
        tx.onabort = () => reject(tx.error || new Error('Could not read offline problem library.'));
      });
      reportStorageRecovered('read');
      return records;
    } catch (error) { reportStorageFailure('read', error, () => list()); throw error; }
  }
  // Embed statement images in the package so the saved statement does not
  // depend on Codeforces image hosts after download. Keep strict byte limits.
  async function embedStatementAssets(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const images = Array.from(doc.querySelectorAll('img[src]'));
    let embeddedBytes = 0;
    let embeddedAssets = 0;
    let unavailableAssets = 0;
    for (const image of images) {
      const raw = image.getAttribute('src') || '';
      if (/^data:/i.test(raw)) {
        const match = raw.match(/^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,([a-z0-9+/=]+)$/i);
        if (!match) {
          image.removeAttribute('src');
          unavailableAssets++;
          continue;
        }
        const bytes = Math.max(0, Math.floor(match[2].length * 3 / 4) - (match[2].endsWith('==') ? 2 : match[2].endsWith('=') ? 1 : 0));
        if (bytes > 1024 * 1024 || embeddedBytes + bytes > 4 * 1024 * 1024) {
          image.removeAttribute('src');
          unavailableAssets++;
          continue;
        }
        embeddedBytes += bytes;
        embeddedAssets++;
        continue;
      }
      if (!raw || /^blob:/i.test(raw)) {
        image.removeAttribute('src');
        unavailableAssets++;
        continue;
      }
      let url;
      try { url = new URL(raw, 'https://codeforces.com/'); }
      catch { unavailableAssets++; continue; }
      if (url.protocol !== 'https:' || !/(^|\.)codeforces\.com$/i.test(url.hostname)) {
        unavailableAssets++;
        continue;
      }
      try {
        const assetEndpoint = new URL('/api/codeforces-problem-asset', window.location.origin);
        assetEndpoint.searchParams.set('url', url.href);
        const response = await fetch(assetEndpoint.href, { credentials: 'same-origin', cache: 'force-cache', signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const blob = await response.blob();
        if (!/^image\/(png|jpeg|gif|webp|svg\+xml)$/i.test(blob.type) || blob.size > 1024 * 1024 || embeddedBytes + blob.size > 4 * 1024 * 1024) throw new Error('Unsupported or oversized image');
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not encode image'));
          reader.readAsDataURL(blob);
        });
        image.setAttribute('src', dataUrl);
        image.removeAttribute('srcset');
        embeddedBytes += blob.size;
        embeddedAssets++;
      } catch { unavailableAssets++; }
    }
    return { html: doc.body.innerHTML, embeddedAssets, unavailableAssets, totalAssets: images.length };
  }
  async function retrySave(pack) {
    const record = await save(pack);
    status('Saved ' + pack.problem.name + ' after browser storage recovered.');
    await render();
    return record;
  }
  async function retryRemove(id) {
    await remove(id);
    status('Removed the downloaded problem after browser storage recovered.');
    await render();
  }

  async function save(pack) {
    if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string') || typeof pack.statementHtml !== 'string') throw new Error('Problem package is incomplete and cannot be saved.');
    if (!new DOMParser().parseFromString(pack.statementHtml, 'text/html').querySelector('.problem-statement')) throw new Error('Problem statement wrapper is missing; the incomplete package was not saved.');
    const record = { ...pack, id: idFor(pack.problem), savedAt: new Date().toISOString() };
    try { await transact('readwrite', store => store.put(record)); reportStorageRecovered('write'); return record; }
    catch (error) { reportStorageFailure('write', error, () => retrySave(pack)); throw error; }
  }
  async function get(id) {
    try {
      const db = await openDb();
      const record = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const request = tx.objectStore(STORE).get(id);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error('Could not open the saved problem.'));
        tx.onabort = () => reject(tx.error || new Error('Could not open the saved problem.'));
      });
      reportStorageRecovered('read');
      return record;
    } catch (error) { reportStorageFailure('read', error, () => get(id)); throw error; }
  }
  async function remove(id) {
    try { await transact('readwrite', store => store.delete(id)); reportStorageRecovered('write'); }
    catch (error) { reportStorageFailure('write', error, () => retryRemove(id)); throw error; }
  }
  function status(message) { if ($('cf-offline-status')) $('cf-offline-status').textContent = message; }
  function escape(value) { return String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  async function render() {
    const host = $('cf-offline-list');
    if (!host) return;
    try {
      const records = await list();
      host.innerHTML = records.length ? records.map(pack => { const missing = Number(pack.assetSummary?.unavailable) || 0; const imageState = pack.assetSummary ? (missing ? '<small class="cf-offline-asset-warning">Partial copy · ' + missing + ' statement image(s) may need internet</small>' : '<small class="cf-offline-asset-ok">Statement images checked · ' + (Number(pack.assetSummary.embedded) || 0) + ' embedded</small>') : '<small class="cf-offline-asset-warning">Image coverage unknown · download again online to verify</small>'; return '<article class="cf-offline-item" role="listitem" data-offline-id="' + escape(pack.id) + '"><div><strong>' + escape(pack.problem.name) + '</strong><span>Codeforces ' + escape(pack.id) + ' · ' + pack.samples.length + ' public sample(s)</span>' + imageState + '<small>Saved ' + escape(new Date(pack.savedAt || pack.downloadedAt).toLocaleString()) + '</small></div><div><button type="button" data-offline-open="' + escape(pack.id) + '">Open offline</button><button type="button" data-offline-remove="' + escape(pack.id) + '">Remove</button></div></article>'; }).join('') : '<p class="cf-empty">No problems downloaded yet. Open a problem and choose Download for offline.</p>';
    } catch (error) { host.innerHTML = '<p class="cf-empty">Offline library unavailable: ' + escape(error.message) + '</p>'; }
  }
  async function download(problem) {
    status('Preparing ' + problem.name + ' for offline use…');
    try {
      const pack = await window.LimitlessCodeforcesPractice.preparePackage(problem);
      const assets = await embedStatementAssets(pack.statementHtml);
      pack.statementHtml = assets.html;
      pack.assetSummary = { embedded: assets.embeddedAssets, unavailable: assets.unavailableAssets };
      await save(pack);
      status('Saved ' + pack.problem.name + ' with its statement and public samples. ' + (assets.unavailableAssets ? 'Partial copy: ' + assets.unavailableAssets + ' statement image(s) could not be stored and may be missing offline. ' : assets.totalAssets ? assets.embeddedAssets + ' statement image(s) embedded. ' : 'No statement images were found. ') + 'Code execution still needs an internet-connected runtime.');
      await render();
      return true;
    } catch (error) {
      status('Download failed: ' + (error.message || 'Could not save this problem.'));
      return false;
    }
  }
  function init() {
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('./codeforces-offline-sw.js', { scope: './' })
        .then(() => status('Offline app shell is being prepared on this device. Open this page once while online before relying on offline access.'))
        .catch(() => status('Problem downloads work, but this browser could not enable offline page caching.'));
    }
    $('cf-offline-refresh')?.addEventListener('click', render);
    $('cf-offline-download')?.addEventListener('click', async () => {
      try {
        const pack = window.LimitlessCodeforcesPractice.currentPackage();
        await download(pack.problem);
      } catch (error) { status(error.message || 'Open a problem before downloading it.'); }
    });
    document.addEventListener('click', async event => {
      const open = event.target.closest('[data-offline-open]');
      if (open) {
        try {
          const pack = await get(open.dataset.offlineOpen);
          if (!pack) throw new Error('This saved problem is no longer available.');
          window.LimitlessCodeforcesPractice.openOffline(pack);
        } catch (error) { status(error.message || 'Could not open saved problem.'); }
      }
      const removeButton = event.target.closest('[data-offline-remove]');
      if (removeButton) {
        const id = removeButton.dataset.offlineRemove;
        try { await remove(id); status('Removed the downloaded problem. Your editor draft is kept separately.'); await render(); }
        catch (error) { status(error.message || 'Could not remove the download.'); }
      }
      const downloadButton = event.target.closest('[data-offline-download-key]');
      if (downloadButton) {
        const key = downloadButton.dataset.offlineDownloadKey;
        const problem = window.LimitlessCodeforcesCatalogue?.getProblem?.(key);
        if (problem) await download(problem);
      }
    });
    render();
  }
  window.LimitlessCodeforcesOffline = { save, list, get, remove, render, download };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();