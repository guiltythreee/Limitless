(function () {
  'use strict';
  const status = document.getElementById('offline-pack-status');
  if (!status) return;
  let registration = null, busy = false, ready = false;
  function send(type) {
    const worker = registration && (registration.active || registration.waiting || registration.installing) ||
      navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!worker) { status.textContent = 'Offline app setup is waiting for the service worker.'; return; }
    const channel = new MessageChannel();
    channel.port1.onmessage = event => {
      const data = event.data || {};
      if (data.type === 'PACK_STATUS') {
        ready = !!data.ready;
        if (ready) {
          busy = false;
          status.textContent = 'Math Trainer app ready for offline practice (' + data.assetCount + ' app files cached).';
        } else if (navigator.onLine && !busy) {
          busy = true;
          status.textContent = 'Preparing offline app files automatically. Keep Math Trainer open while connected.';
          send('DOWNLOAD_OFFLINE_PACK');
        } else {
          status.textContent = 'Open Math Trainer while connected to prepare offline practice automatically.';
        }
      } else if (data.type === 'PROGRESS') {
        status.textContent = 'Preparing offline app: ' + data.completed + ' of ' + data.total + ' app files.';
      } else if (data.type === 'COMPLETE') {
        ready = true; busy = false;
        status.textContent = 'Math Trainer app ready for offline practice. Your progress remains in this browser.';
      } else if (data.type === 'ERROR') {
        busy = false;
        status.textContent = ready
          ? 'The app update was interrupted; the previous offline version remains available. ' + data.message
          : 'Automatic offline setup could not finish. Reconnect and reopen Math Trainer to retry. ' + data.message;
      }
    };
    worker.postMessage({ type }, [channel.port2]);
  }
  async function setup() {
    if (!('serviceWorker' in navigator)) { status.textContent = 'This browser does not support offline app caching.'; return; }
    const scope = new URL('./', window.location.href).href;
    registration = await navigator.serviceWorker.getRegistration(scope);
    if (!registration) registration = await navigator.serviceWorker.register('./offline-sw.js', { scope: './' });
    try { await registration.update(); } catch (_) { /* existing worker remains usable offline */ }
    await navigator.serviceWorker.ready;
    registration = await navigator.serviceWorker.getRegistration(scope) || registration;
    send('CHECK_OFFLINE_PACK');
  }
  navigator.serviceWorker && navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (registration) send('CHECK_OFFLINE_PACK');
  });
  window.addEventListener('offline', () => {
    status.textContent = ready
      ? 'Offline: Math Trainer app files are cached. Local progress remains available; account sync needs internet.'
      : 'You are offline and the app has not been cached on this device yet.';
  });
  window.addEventListener('online', () => {
    status.textContent = 'Connection restored. Math Trainer will check and prepare its offline app automatically.';
    if (registration) { registration.update().catch(() => {}); send('CHECK_OFFLINE_PACK'); }
  });
  setup().catch(error => {
    status.textContent = 'Automatic offline app setup is unavailable: ' +
      (error && error.message ? error.message : 'service worker registration failed.');
  });
})();
