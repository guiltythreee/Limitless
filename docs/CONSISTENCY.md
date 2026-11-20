# Keeping Limitless consistent

Run `node scripts/sync-site-nav.mjs --check` any time. CI runs it on every push
(`.github/workflows/test-site-nav.yml`). If you forget a step below, it fails and tells you
exactly what to add.

## Where things live (change it once, it updates everywhere)

| What | Single source | Then run |
|---|---|---|
| Global destinations (Home, Study, Competition...) | `shared/site-nav.mjs` | `node scripts/sync-site-nav.mjs` |
| Metallurgy courses (hub + course switcher) | `metallurgy-source/app/courses/hub-courses.ts` | rebuild Metallurgy (CI does this on `main`) |
| Which features each course offers | `studies-catalog.js` (generated from each discipline's registration) | `node scripts/generate-parity-matrix.mjs` (writes `docs/PARITY.md`) |

## Recipes

**Add or rename a global destination** - edit `SITE_NAV` in `shared/site-nav.mjs`, run the sync script.
Plain-HTML pages are rewritten automatically; Next apps pick it up on their next build.

**Add a new plain-HTML page** - put these two comment lines where its nav links go:
`<!-- site-nav:start -->` and `<!-- site-nav:end -->`, add the page to `PAGES` in
`scripts/sync-site-nav.mjs` (file, path back to root, which nav item is current), run the script.
A page with only a meta-refresh redirect needs nothing.

**Add a Metallurgy course** - create `app/courses/manifests/<code>.ts`, add it to `HUB_COURSES`.
Give its `page.tsx` `<SiteHeader root="../../" ... local={METALLURGY_COURSE_LINKS("<id>")} />`.

**Add a new Next.js app** - use `SiteHeader` (copy `metallurgy-source/app/platform/SiteHeader.tsx`),
then add the app's `app/` folder to `NEXT_APPS` in the sync script. Until it is migrated it must
sit in `PENDING_APPS`, so it can't be forgotten.

**Migrate a pending app** (Probability, typing-next) - move it from `PENDING_APPS` to `NEXT_APPS`.
The check then fails until every page uses the shared header.

## Rules the check enforces
- Every source `index.html` is registered (or is a redirect stub).
- Every `*/app/layout.tsx` app is strict or explicitly pending.
- Strict apps have no hand-written `<header className="navbar">` and use `<SiteHeader>`.
- Global links on every registered page equal the registry, in order.
