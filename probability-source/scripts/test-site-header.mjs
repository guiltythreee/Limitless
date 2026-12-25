#!/usr/bin/env node
// Probability's shared header in a real render (jsdom): global links match the registry, the section
// row marks the current page, the page's own controls appear, and the theme toggle works and stays in
// sync with the account menu's theme switch.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-site-header.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { registerHooks } from "node:module";

// Node needs an explicit extension for this bare subpath import; the app (webpack/turbopack) does not.
registerHooks({ resolve: (spec, ctx, next) => next(spec === "next/link" ? "next/link.js" : spec, ctx) });

const dom = new JSDOM('<!doctype html><html data-theme="dark"><body><div id=root></div></body></html>', { url: "http://localhost/probability/studies/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.self = dom.window;
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const SiteHeader = (await import("../app/components/SiteHeader.tsx")).default;
const { SITE_NAV, hrefFor } = await import("../../shared/site-nav.mjs");

const root = createRoot(document.getElementById("root"));
const show = (el) => act(async () => { root.render(el); });
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// 1. global links = the registry, same order, same labels, for any depth
for (const depth of ["../", "../../"]) {
  await show(h(SiteHeader, { root: depth, current: "studies" }));
  const links = $$('nav[aria-label="Site navigation"] a');
  assert.deepEqual(links.map((a) => a.textContent), SITE_NAV.map((i) => i.label));
  assert.deepEqual(links.map((a) => a.getAttribute("href")), SITE_NAV.map((i) => hrefFor(i, depth)));
}
assert.equal($('a[aria-label="Limitless home"]').getAttribute("href"), "../../");

// Mobile uses one closed-by-default disclosure instead of wrapping the full site nav into
// multiple header rows. The same canonical registry drives desktop and mobile destinations.
const mobileNav = $('details.site-navigation-disclosure');
assert.ok(mobileNav, "mobile navigation is available as a native disclosure");
assert.equal(mobileNav.open, false, "mobile site links start collapsed");
assert.equal(mobileNav.querySelector('summary')?.textContent, "Site links");
const mobileLinks = Array.from(document.querySelectorAll('nav[aria-label="Site navigation menu"] a'));
assert.deepEqual(mobileLinks.map((a) => a.textContent), SITE_NAV.map((i) => i.label));
assert.deepEqual(mobileLinks.map((a) => a.getAttribute("href")), SITE_NAV.map((i) => hrefFor(i, "../../")));
mobileNav.open = true;
assert.equal(mobileNav.open, true, "keyboard/native disclosure can reveal mobile navigation");

// 2. the Studies page has no local self-link row; the global Study navigation is sufficient
assert.equal($$('nav[aria-label="Probability navigation"]').length, 0);
assert.equal($$('nav[aria-label="Probability navigation"] a').length, 0);
await show(h(SiteHeader, { root: "../", current: "practice" }));
const practiceLinks = $$('nav[aria-label="Probability navigation"] a');
assert.deepEqual(practiceLinks.map((a) => a.textContent), ["Studies", "Question bank"]);
assert.deepEqual(practiceLinks.filter((a) => a.getAttribute("aria-current") === "page").map((a) => a.textContent), ["Question bank"]);
await show(h(SiteHeader, { root: "../" }));
assert.equal($$('nav[aria-label="Probability navigation"]').length, 0, "the course reader does not carry a persistent second navigation row");
assert.equal($$('nav[aria-label="Probability navigation"] a[aria-current]').length, 0, "no current page means none is marked");

// 3. a page's own controls are shown in the section row
await show(h(SiteHeader, { root: "../", current: "course" }, h("nav", { "aria-label": "Probability page navigation" }, h("button", null, "Learn"), h("button", null, "Practice"))));
assert.deepEqual($$('nav[aria-label="Probability page navigation"] button').map((b) => b.textContent), ["Learn", "Practice"]);

// 4. exactly one account-menu mount point, so the account button sits inline with the theme toggle
assert.equal($$(".topbar-actions").length, 1);
assert.ok($(".topbar-actions button"), "the theme toggle lives inside it");

// 5. theme toggle: switches the site theme, stores it, relabels, and announces the change
const events = [];
document.addEventListener("limitless:themechange", (e) => events.push(e.detail.theme));
const toggle = () => $('button[aria-label="Switch between dark and light theme"]');
assert.equal(toggle().textContent, "☀ Light");
await act(async () => { toggle().click(); });
assert.equal(document.documentElement.dataset.theme, "light");
assert.equal(localStorage.getItem("limitless.site.theme"), "light");
assert.equal(toggle().textContent, "☾ Dark");
assert.deepEqual(events, ["light"]);
await act(async () => { toggle().click(); });
assert.equal(document.documentElement.dataset.theme, "dark");
assert.equal(localStorage.getItem("limitless.site.theme"), "dark");
assert.equal(toggle().textContent, "☀ Light");

// 6. the account menu's own theme switch changes the page the same way; the header follows it
await act(async () => {
  document.documentElement.setAttribute("data-theme", "light");
  document.dispatchEvent(new dom.window.CustomEvent("limitless:themechange", { detail: { theme: "light" } }));
});
assert.equal(toggle().textContent, "☾ Dark", "label follows a theme change made elsewhere");

// 7. it starts from the theme already on the page
await act(async () => root.unmount());
document.documentElement.setAttribute("data-theme", "light");
const root2 = createRoot(document.getElementById("root"));
await act(async () => { root2.render(h(SiteHeader, { root: "../" })); });
assert.equal(toggle().textContent, "☾ Dark");
await act(async () => root2.unmount());

console.log("probability site header: all checks passed");
