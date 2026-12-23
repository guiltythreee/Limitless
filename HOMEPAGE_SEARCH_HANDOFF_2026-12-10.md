# Homepage Search Production Verification Handoff

Updated: 2026-12-10

## Reported symptom

The homepage global search displays: "Search is temporarily unavailable. Please try again." The user reproduced it with the query "monte".

## Findings

- The homepage loads `site-search.js`, which requests the generated root asset `/search-index.json`.
- `scripts/content-engine.mjs build` generates `search-index.json` during the Cloudflare deployment workflow; the generated JSON is intentionally not committed to the repository.
- The deployment workflow already builds and validates the index before Wrangler deployment.
- The latest inspected deployment run (#521, commit `a784d35632d2406992a0bdf0001d2e9ca9753c8b`) reported successful content generation, compatibility validation, and Cloudflare deployment.
- The current frontend maps every fetch/HTTP/JSON failure to the same generic message, hiding the actual failure from browser diagnostics.
- Direct production endpoint verification was not possible in this execution environment. Therefore, the exact live HTTP failure (if any) remains unconfirmed; do not label a 404 or deployment omission as proven.

## Changes on this branch

1. `site-search.js`: validate that the returned JSON contains a non-empty `documents` array and log the underlying failure (including HTTP status) to the browser console while preserving the user-facing message.
2. `scripts/test-production-search.mjs`: add a post-deployment smoke test against the real Cloudflare URL. It retries transient propagation/network failures, then checks HTTP status, JSON content type, document count, required search terms (including `monte`), discipline coverage, and route shape.
3. `.github/workflows/deploy-cloudflare.yml`: run the production smoke test immediately after Wrangler deployment.
4. This handoff records the findings and remaining verification.

## Validation still required

- PR CI / syntax checks.
- After merge, the Cloudflare deployment must pass the new production smoke test.
- If it fails, use the reported HTTP status or validation message to isolate asset publication, response format, or index-content issues.
- After a successful deployment, manually test `monte`, `probability`, `metallurgy`, `logical reasoning`, and `quant trading` in the homepage search UI.

## Scope

No content records, user data, module routes, or search ranking rules are intentionally changed. The patch adds diagnostics and production verification rather than replacing the search architecture.
