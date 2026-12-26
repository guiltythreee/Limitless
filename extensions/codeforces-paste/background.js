// Opens the Codeforces submit tab and holds the code until that tab asks for it.
'use strict';

async function open(url, code) {
  if (typeof code !== 'string' || !/^https:\/\/codeforces\.com\/(problemset|gym\/\d+)\/submit\?/.test(url)) return { ok: false };
  // Start blank, so the code is saved before the Codeforces page can ask for it.
  const tab = await chrome.tabs.create({ url: 'about:blank' });
  await chrome.storage.session.set({ ['tab' + tab.id]: code });
  await chrome.tabs.update(tab.id, { url });
  return { ok: true };
}

async function take(tabId) {
  const key = 'tab' + tabId;
  const code = (await chrome.storage.session.get(key))[key];
  await chrome.storage.session.remove(key);
  return { code };
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (message?.type === 'open') open(message.url, message.code).then(respond, () => respond({ ok: false }));
  else if (message?.type === 'take') take(sender.tab.id).then(respond, () => respond({}));
  else return false;
  return true; // the reply is sent later
});
