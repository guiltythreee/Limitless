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
    button.textContent = packReady ? 'Refresh offline pack' : 'Download offline pack';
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
          ? 'Offline pack ready (' + data.assetCount + ' static assets).'
          : 'No offline pack has been downloaded yet.';
        renderButton();
      } else if (data.type === 'PROGRESS') {
        status.textContent = 'Downloading static assets: ' + data.completed + ' / ' + data.total + '. Keep this tab open.';
      } else if (data.type === 'COMPLETE') {
        packReady = true;
        busy = false;
        status.textContent = 'Offline pack ready. Reload the Math Trainer after disconnecting to verify offline practice.';
        renderButton();
      } else if (data.type === 'ERROR') {
        busy = false;
        status.textContent = packReady
          ? 'Update interrupted. The previous complete offline pack is still available. ' + data.message
          : 'Offline pack download failed. Reconnect and retry. ' + data.message;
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
      status.textContent = 'Reconnect to download or refresh the offline pack. An existing complete pack remains usable.';
      return;
    }
    busy = true;
    status.textContent = 'Preparing the offline pack. Keep this tab open.';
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
      ? 'Offline. Static app assets are available from the last complete pack; progress remains in this browser.'
      : 'You are offline and have not downloaded an offline pack yet.';
  });
  window.addEventListener('online', () => {
    status.textContent = 'Connection restored. Local progress remains on this device; reload to resume optional account sync, or refresh the offline pack.';
    if (registration) registration.update().catch(() => {});
  });

  setup().catch(error => {
    status.textContent = 'Offline installation is unavailable: ' + (error && error.message ? error.message : 'service worker registration failed.');
    button.disabled = true;
  });
})();
