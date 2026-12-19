# Consistency

**Add any new course in Studies** - add a `kind: "course"` item to its owning discipline's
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
