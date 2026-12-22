import assert from "node:assert/strict";
import { SITE_THEME_KEY, SITE_THEME_EVENT, normalizeSiteTheme, oppositeSiteTheme, readSiteTheme, applySiteTheme, toggleSiteTheme, subscribeSiteTheme } from "./site-theme.ts";
function fakeDoc({ failStorage = false } = {}) {
  const store = new Map(), listeners = new Map();
  const doc = {
    documentElement: { dataset: {} },
    defaultView: {
      localStorage: { setItem(k,v) { if (failStorage) throw new Error("denied"); store.set(k,v); }, getItem(k) { return store.get(k) ?? null; } },
      CustomEvent: class { constructor(type,init) { this.type=type; this.detail=init?.detail; } }
    },
    addEventListener(t,fn) { (listeners.get(t) ?? listeners.set(t,new Set()).get(t)).add(fn); },
    removeEventListener(t,fn) { listeners.get(t)?.delete(fn); },
    dispatchEvent(e) { listeners.get(e.type)?.forEach(fn=>fn(e)); return true; }
  };
  return { doc, store };
}
assert.equal(SITE_THEME_KEY,"limitless.site.theme");
assert.equal(SITE_THEME_EVENT,"limitless:themechange");
assert.equal(normalizeSiteTheme("light"),"light");
for (const bad of ["dark","",null,undefined,"LIGHT",3]) assert.equal(normalizeSiteTheme(bad),"dark");
assert.equal(oppositeSiteTheme("dark"),"light");
assert.equal(oppositeSiteTheme("light"),"dark");
const {doc,store}=fakeDoc();
assert.equal(readSiteTheme(doc),"dark");
assert.equal(toggleSiteTheme(doc),"light");
assert.equal(doc.documentElement.dataset.theme,"light");
assert.equal(store.get(SITE_THEME_KEY),"light");
assert.equal(toggleSiteTheme(doc),"dark");
assert.equal(store.get(SITE_THEME_KEY),"dark");
const seen=[],off=subscribeSiteTheme(t=>seen.push(t),doc);
applySiteTheme("light",doc);
assert.deepEqual(seen,["light"]);
off(); applySiteTheme("dark",doc);
assert.deepEqual(seen,["light"]);
const blocked=fakeDoc({failStorage:true});
assert.equal(applySiteTheme("light",blocked.doc),"light");
assert.equal(blocked.doc.documentElement.dataset.theme,"light");
console.log("site-theme: all checks passed");
