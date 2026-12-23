# Keeping Limitless consistent

Run `node scripts/sync-site-nav.mjs --check` any time. CI runs it on every push
(`.github/workflows/test-site-nav.yml`). If you forget a step below, it fails and tells you
exactly what to add.

## Where things live (change it once, it updates everywhere)

| What | Single source | Then run |
|---|---|---|
| Global destinations (Home, Study, Competition...) | `shared/site-nav.mjs` | `node scripts/sync-site-nav.mjs` |
| Metallurgy courses (hub + course switcher) | `metallurgy-source/app/courses/hub-courses.ts` | rebuild Metallurgy (CI does this on `main`) |
| Which lessons / examples each course has | `metallurgy-source/public/data/<course>/{lessons,examples}/*.json` | `cd metallurgy-source && node --import ./scripts/ts-resolve-hook.mjs scripts/sync-course-content.mjs` (writes `app/courses/content-index.ts`) |
| Quant Trading topic list and tab content | `quant-trading/topics.mjs` | Update the shared topic records; the workspace and Studies registration consume the same list |
| Where a topic belongs (Mathematics vs Quant Trading vs other disciplines) | `docs/CONTENT_PLACEMENT.md`, constrained by `shared/studies/academic-taxonomy.json` | Read before adding or moving content; update the placement table when ownership changes |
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

**Register any new course in Studies** - add a `kind: "course"` item to its owning discipline registration,
`StudyDisciplineRegistration.content`, with a stable ID, route and an explicit `capabilities` array.
Use `capabilities: []` when no shared capabilities currently apply; omitting the property is invalid.
The registry test enforces this for every new course. The generated `studies-catalog.js` and
`docs/PARITY.md` then include the course automatically from the canonical registrations. Do not
edit either generated file by hand. Declare only capabilities that have a real, reachable
implementation; do not use a declaration to imply that a missing lesson, screen or tool exists.

**Evidence boundary:** a capability declaration is an explicit registration claim, not proof that its
learner-facing route is reachable or that its implementation, persistence and tests work. The runtime
evidence audit under #418 must verify those independently before a capability is described as usable.

**Add a new Next.js app** - use `SiteHeader` (copy `metallurgy-source/app/platform/SiteHeader.tsx`),
then add the app's `app/` folder to `NEXT_APPS` in the sync script. Until it is migrated it must
sit in `PENDING_APPS`, so it can't be forgotten.

**Migrate a pending app** (typing-next) - move it from `PENDING_APPS` to `NEXT_APPS`.
The check then fails until every page uses the shared header.

## Content placement

Before adding or moving a course, topic or lesson, read [the content placement policy](CONTENT_PLACEMENT.md). The academic taxonomy owns placement/readiness; the discipline's existing source registry owns the actual learning content. Do not duplicate a general course inside Quant Trading.

## Adding content (theory, formulas, worked examples)

The screens already exist in every Metallurgy course. Add a file and the matching menu entry appears
by itself: **Theory notes**, **Formula sheet**, **Worked examples**.

1. Put a lesson at `metallurgy-source/public/data/<course>/lessons/<topicId>.json` (topic ids are in the
   course manifest, e.g. `m1` for MT200, `ch01` for MT201):

   ```json
   {
     "title": "Tensile testing",
     "aim": "One line on what the learner will be able to do.",
     "sections": [{ "heading": "The test", "body": "Markdown, with $math$ if needed." }],
     "formulas": [{ "name": "Engineering stress", "expr": "\\sigma = \\frac{F}{A_0}", "vars": ["F — load"], "note": "optional" }],
     "memorise": ["A short fact to learn cold"],
     "examples": [{ "title": "Steel bar", "problem": "Markdown problem text.", "steps": ["Step one", "Step two"] }]
   }
   ```
   Every part except `title` is optional, but a lesson needs at least one of sections, formulas, examples or memorise.
2. To add **only worked examples** (for example to MT202 or MT203, whose lessons are built in), put a list at
   `.../<course>/examples/<topicId>.json`: `[{ "title": "...", "problem": "...", "steps": ["...", "..."] }]`.
   They are added to that topic's lesson.
3. Run the sync command in the table above. It validates every file, names the file and the problem if
   something is wrong, and updates the index. CI fails if the index is stale or a file is invalid.
4. A lesson file replaces a course's built-in lesson for that topic; an examples file never replaces anything.

**Add a subject tool** - add it to the course manifest's `tools` and set `capabilities.tools: true`
(a test fails if the two disagree). A "Subject tools" entry then appears.

## In-app views and the Back button

A page that switches between views without changing URL (a course's Bookmarks, Attempt history, a
chapter, the exam...) must record them in the browser history, or Back leaves the whole page.
Call `useViewHistory(view, setView, initialView)` (`metallurgy-source/app/platform/useViewHistory.ts`)
right after the view state. Views must be small plain objects. The rules live in
`shared/studies/view-history.ts` so other apps can reuse them. A test fails if a course page uses
`setView` without it. Pages already covered: MT200 practice, MT201, MT202, MT203, the Metallurgy
hub, Codeforces and Bookkeys. Not covered yet: Probability's tabs, Math Trainer, Progression.

## Rules the check enforces
- Every source `index.html` is registered (or is a redirect stub).
- Every `*/app/layout.tsx` app is strict or explicitly pending.
- Strict apps have no hand-written `<header className="navbar">` and use `<SiteHeader>`.
- Global links on every registered page equal the registry, in order.

## Studies visual identity

Studies & Disciplines use the **Neon Nocturne** cyberpunk visual system where it improves the existing interface. The canonical tokens and shared component overrides live in
`shared/studies/neon-cyberpunk.css`; future additions must follow
`docs/STUDIES_VISUAL_SYSTEM.md`. Do not fork the palette or create a discipline-specific UI framework. **Do not reskin Metallurgy:** its manually curated blue engineering visuals are explicitly protected; preserve `metallurgy-source/app/globals.css` and keep the shared neon stylesheet out of its layout unless a reviewed side-by-side redesign is clearly better.
Run `node scripts/test-studies-visual-system.mjs` after changing study layouts or theme integration.
