# Offline study sections

## Learner flow

Open Downloads and choose Save offline for a study section. The browser stores the section's published pages and local assets. Open the section from Downloads or its normal route. A saved section checks for a newer version when visited online, and Downloads also refreshes saved sections on opening. The previous complete copy remains available if an update fails.

The pack is opt-in because sections can be large. Browser storage is best-effort. Clearing site data or storage eviction can remove copies. Account sync, remote services and activities that require a network connection remain online-only. Local study progress uses its existing storage.

## Publishing

The deployment workflow runs `node scripts/build-offline-course-manifests.mjs --root .` after the published exports are checked. The static-export staging workflow runs the same builder against its staged tree. The generated index and per-section manifests are deployment artifacts.

The builder discovers sections from the generated Studies catalog. It includes published files under each section root and follows literal local HTML, CSS and JavaScript references to shared assets. Updating a registered section and publishing its export changes the content version automatically. New sections need a Studies registration and a published root page. Dynamic resources that cannot be found from the published files need an explicit adapter or manifest extension.

Sections with an existing worker at the same scope retain their own offline feature. The Downloads page reports that ownership. Do not replace an existing section worker with the shared one without migrating its data and behavior.

## Verification

Run `node --test scripts/offline-course-manifests.test.mjs scripts/test-downloads-manager.mjs`. The Downloads browser workflow exercises saving, offline reopening, automatic refresh and retaining the last complete copy after a failed update using a local fixture. Validate representative real sections after deployment, including lazy lessons, diagrams and exercises.

## Codeforces work

The existing Judge0 provider remains available for individual online runs. PR #1247 contains the differential workbench and PR #1251 contains a browser compiler prototype. Neither establishes a production local compiler provider. Production stress execution remains dependent on a separately validated local provider and the existing provider contract. The prototype must receive specialist validation before it is offered to learners.
