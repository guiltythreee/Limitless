import test from "node:test";
import assert from "node:assert/strict";
import { saveMathOffline } from "./math-offline.mjs";

test("uses the existing Math Trainer worker and reports progress", async () => {
  const originals = Object.fromEntries(["navigator", "window", "location", "MessageChannel"].map(
    key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]
  ));
  const calls = [];
  class Channel {
    constructor() {
      const port = { close() {} };
      this.port1 = port;
      this.port2 = { send: data => port.onmessage({ data }) };
    }
  }
  const worker = { postMessage(message, ports) {
    calls.push(message.type);
    ports[0].send({ type: "PROGRESS", completed: 1, total: 2 });
    ports[0].send({ type: "COMPLETE" });
  } };
  try {
    Object.defineProperties(globalThis, {
      navigator: { configurable: true, value: { onLine: true, serviceWorker: {
        async register(url, options) { calls.push([url, options.scope]); return { active: worker }; }
      } } },
      window: { configurable: true, value: { isSecureContext: true } },
      location: { configurable: true, value: { origin: "https://limitless.test" } },
      MessageChannel: { configurable: true, value: Channel }
    });
    const progress = [];
    await saveMathOffline((...values) => progress.push(values));
    assert.deepEqual(calls, [["/tools/math/offline-sw.js", "https://limitless.test/tools/math/"], "DOWNLOAD_OFFLINE_PACK"]);
    assert.deepEqual(progress, [[1, 2]]);
    navigator.onLine = false;
    await assert.rejects(saveMathOffline(), /Connect to the internet/);
    assert.equal(calls.length, 2);
  } finally {
    for (const [key, descriptor] of Object.entries(originals)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
