(function () {
  'use strict';
  const button = document.getElementById('btn-offline-pack');
  const status = document.getElementById('offline-pack-status');
  if (!button || !status) return;

  let registration = null;
  let packReady = false;
  let busy = false;

  function renderButton() {
    button.disabled = busy || !registration;
    button.textContent = packReady ? 'Refresh app files' : 'Enable offline app';
  }

  function send(type) {
    const worker = registration && (registration.active || registration.waiting || registration.installing) ||
      navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!worker) throw new Error('The offline worker is not ready yet.');
    const channel = new MessageChannel();
    channel.port1.onmessage = event => {
      const data = event.data || {};
      if (data.type === 'PACK_STATUS') {
        packReady = !!data.ready;
        status.textContent = packReady
          ? 'Offline app ready (' + data.assetCount + ' app assets).'
          : 'Offline app files are not cached yet.';
        renderButton();
      } else if (data.type === 'PROGRESS') {
        status.textContent = 'Caching app assets: ' + data.completed + ' / ' + data.total + '. Keep this tab open.';
      } else if (data.type === 'COMPLETE') {
        packReady = true;
        busy = false;
        status.textContent = 'Math Trainer app ready. Reload after disconnecting to verify offline practice.';
        renderButton();
      } else if (data.type === 'ERROR') {
        busy = false;
        status.textContent = packReady
          ? 'App refresh interrupted. The previous complete app files are still available. ' + data.message
          : 'Offline app setup failed. Reconnect and retry. ' + data.message;
        renderButton();
      }
    };
    worker.postMessage({ type }, [channel.port2]);
  }

  async function setup() {
    if (!('serviceWorker' in navigator)) {
      status.textContent = 'This browser does not support offline installation.';
      button.disabled = true;
      return;
    }
    const scope = new URL('./', window.location.href).href;
    registration = await navigator.serviceWorker.getRegistration(scope);
    if (!registration) {
      registration = await navigator.serviceWorker.register('./offline-sw.js', { scope: './' });
    }
    try { await registration.update(); } catch (_) { /* an existing worker remains usable offline */ }
    await navigator.serviceWorker.ready;
    if (!registration.active) registration = await navigator.serviceWorker.getRegistration(scope);
    renderButton();
    send('CHECK_OFFLINE_PACK');
  }

  button.addEventListener('click', () => {
    if (busy) return;
    if (!navigator.onLine) {
      status.textContent = 'Reconnect to enable or refresh the offline app. Existing complete app files remain usable.';
      return;
    }
    busy = true;
    status.textContent = 'Preparing Math Trainer app files. Keep this tab open.';
    renderButton();
    try { send('DOWNLOAD_OFFLINE_PACK'); }
    catch (error) {
      busy = false;
      status.textContent = error.message || 'The offline worker is unavailable.';
      renderButton();
    }
  });

  window.addEventListener('offline', () => {
    status.textContent = packReady
      ? 'Offline. App assets are available from the last complete cache; progress remains in this browser.'
      : 'You are offline and the app files have not been cached on this device yet.';
  });
  window.addEventListener('online', () => {
    status.textContent = 'Connection restored. Local progress remains on this device; reload to resume optional account sync, or refresh app files.';
    if (registration) registration.update().catch(() => {});
  });

  setup().catch(error => {
    status.textContent = 'Offline app setup is unavailable: ' + (error && error.message ? error.message : 'service worker registration failed.');
    button.disabled = true;
  });
})();
