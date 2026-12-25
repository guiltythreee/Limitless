# Curriculum reference monitor

**Status:** implemented as read-only infrastructure; live polling remains inactive until an exact hostname allowlist and human-approved baselines are configured.

## What it does

The weekly GitHub Actions workflow reads only discipline-owned `curriculumQualityProfiles[].references` from `shared/studies/registrations.ts`. It polls references only when their metadata contains a verified source, recent verification and authority-review timestamps, a named issuing authority, an approved human authority review, an exact SHA-256 baseline, and the supported hash scope:

```text
http-entity-body-bytes; accept-encoding=identity
```

The digest is SHA-256 over the HTTP entity-body bytes returned by the origin with `Accept-Encoding: identity`. It is not a semantic document hash: even benign PDF metadata or HTML changes can trigger drift. A drift result is a review signal, not proof that a syllabus changed or that the new source is authoritative.

## Enable polling

A repository administrator must configure the repository Actions variable:

- Name: `CURRICULUM_REFERENCE_ALLOWED_HOSTS`
- Value: exact DNS hostnames separated by commas, spaces or semicolons, for example `standards.example.edu, publications.example.org`.

Do not use wildcards, URL paths or schemes. Only HTTPS on port 443 is accepted. An unset/empty variable causes every otherwise eligible reference to report `host-not-allowlisted`; no request is sent. The workflow is read-only and needs no token or secret for external polling.

## Security and operating limits

- Exact hostname allowlist; HTTPS only; no credentials, fragments, literal IPs or non-443 ports.
- DNS is resolved immediately before the request and pinned to a public IPv4 address in the socket lookup callback. Private, loopback, link-local, shared, documentation, benchmarking, multicast and reserved IPv4 ranges are rejected. IPv6-only or mixed IPv4/IPv6 DNS answers are rejected.
- Redirects are never followed. A redirect requires a human to review and update the canonical source URL.
- No cookies, authentication headers or user-specific data are sent.
- `Accept-Encoding: identity`; non-identity content encodings are rejected.
- 10-second request/DNS timeout, 8 MiB default response cap, 20 MiB hard cap.
- Only HTTP 200 responses are hashed. Forbidden/rate-limited responses, missing documents, unexpected status, content-type mismatch and transport failures are reported separately.
- The monitor never updates reference metadata, hashes, review status, course readiness or certification. It never reads learner progress, browser storage or account data.
- Reports are retained as a GitHub Actions artifact for 90 days. The workflow has `contents: read` permission and creates no issues, commits, PRs or deployments.

## Result meanings

| Status | Meaning / action |
|---|---|
| `unchanged` | Fetched bytes match the approved baseline. This does not re-approve the source. |
| `drifted` | Bytes differ. A qualified subject owner must inspect the source and decide whether to update the baseline. |
| `not-eligible` | Required verification, authority approval, freshness, URL or hash metadata is missing/invalid. |
| `host-not-allowlisted` | Exact host is not configured; no request was made. |
| `redirected` | Origin returned a redirect; it was not followed. |
| `blocked` / `unavailable` / `http-error` | Origin denied, removed or otherwise failed the request. |
| `dns-blocked` | DNS resolved to a prohibited or unsupported address set. |
| `timeout` / `network-error` / `too-large` | Bounded request failed; review the report before retrying. |

## Current data state

The first pull-request workflow run discovered 14 references across the current registrations. All 14 failed the eligibility gate; zero were eligible for polling. The repository host allowlist was unset, and the report shows no external requests were made. Subject owners must review and complete genuine source metadata and approval before any of these references can be polled. Do not manufacture references or hashes. No profile is certified by this workflow.

## Validation

The monitor's deterministic test suite covers URL and host policy, approval/freshness gates, public/private DNS classification, DNS pinning interface, no-request behavior for unallowlisted hosts, redirects, blocked/unavailable statuses, content encoding/type, response-size bounds, timeouts, network errors, unchanged/drifted hashes, empty profiles and metadata immutability. The GitHub Actions workflow runs the suite before executing the read-only report runner.
