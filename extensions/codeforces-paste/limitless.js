// Runs on Limitless: relays a submit request from the page to the extension.
'use strict';

window.addEventListener('message', async event => {
  if (event.source !== window || event.origin !== location.origin) return;
  const data = event.data;
  if (data?.type !== 'limitless:codeforces-paste') return;
  const reply = await chrome.runtime.sendMessage({ type: 'open', url: data.url, code: data.code });
  if (reply?.ok) window.postMessage({ type: 'limitless:codeforces-paste-opened', id: data.id }, location.origin);
});

// Tells the page the extension is installed.
document.documentElement.dataset.limitlessPaste = 'ready';
