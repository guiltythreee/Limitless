(function () {
  'use strict';
  const DB_NAME = 'limitless-codeforces-offline';
  const DB_VERSION = 1;
  const STORE = 'problems';
  const $ = id => document.getElementById(id);
  let dbPromise;
  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('This browser does not support offline problem storage.'));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open offline storage.'));
      request.onblocked = () => reject(new Error('Offline storage upgrade is blocked by another open Limitless tab. Close older tabs and retry.'));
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
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const request = tx.objectStore(STORE).getAll();
      request.onsuccess = () => resolve((request.result || []).sort((a,b) => String(b.downloadedAt).localeCompare(String(a.downloadedAt))));
      request.onerror = () => reject(request.error || new Error('Could not read offline problem library.'));
    });
  }
  async function save(pack) {
    if (!pack || pack.version !== 1 || !pack.problem || !Array.isArray(pack.samples) || typeof pack.statementHtml !== 'string') throw new Error('Problem package is incomplete and cannot be saved.');
    const record = { id: idFor(pack.problem), ...pack, savedAt: new Date().toISOString() };
    await transact('readwrite', store => store.put(record));
    return record;
  }
  async function get(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const request = tx.objectStore(STORE).get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error('Could not open the saved problem.'));
    });
  }
  async function remove(id) { await transact('readwrite', store => store.delete(id)); }
  function status(message) { if ($('cf-offline-status')) $('cf-offline-status').textContent = message; }
  function escape(value) { return String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  async function render() {
    const host = $('cf-offline-list');
    if (!host) return;
    try {
      const records = await list();
      host.innerHTML = records.length ? records.map(pack => '<article class="cf-offline-item" role="listitem" data-offline-id="' + escape(pack.id) + '"><div><strong>' + escape(pack.problem.name) + '</strong><span>Codeforces ' + escape(pack.id) + ' · ' + pack.samples.length + ' public sample(s)</span><small>Saved ' + escape(new Date(pack.savedAt || pack.downloadedAt).toLocaleString()) + '</small></div><div><button type="button" data-offline-open="' + escape(pack.id) + '">Open offline</button><button type="button" data-offline-remove="' + escape(pack.id) + '">Remove</button></div></article>').join('') : '<p class="cf-empty">No problems downloaded yet. Open a problem and choose Download for offline.</p>';
    } catch (error) { host.innerHTML = '<p class="cf-empty">Offline library unavailable: ' + escape(error.message) + '</p>'; }
  }
  async function download(problem) {
    status('Preparing ' + problem.name + ' for offline use…');
    try {
      const pack = await window.LimitlessCodeforcesPractice.preparePackage(problem);
      await save(pack);
      status('Downloaded ' + pack.problem.name + '. Statement and public samples are available offline; code execution still needs a runtime.');
      await render();
      return true;
    } catch (error) {
      status('Download failed: ' + (error.message || 'Could not save this problem.'));
      return false;
    }
  }
  function init() {
    $('cf-offline-refresh')?.addEventListener('click', render);
    $('cf-offline-download')?.addEventListener('click', async () => {
      try { const pack = window.LimitlessCodeforcesPractice.currentPackage(); await save(pack); status('Downloaded ' + pack.problem.name + ' for offline use.'); await render(); }
      catch (error) { status(error.message || 'Open a problem before downloading it.'); }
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