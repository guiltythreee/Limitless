import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import {
  CURRICULUM_REFERENCE_HASH_SCOPE,
  assessLiveMonitorEligibility,
  isPublicIPv4,
  httpsGetPinned,
  monitorCurriculumReferences,
  parseAllowedHosts,
  pollCurriculumReference,
  resolvePublicIPv4,
  validateReferenceUrl
} from "./curriculum-reference-monitor.mjs";

const now = "2026-12-17T00:00:00.000Z";
const body = Buffer.from("%PDF-1.7 synthetic reference baseline");
const hash = (await import("node:crypto")).createHash("sha256").update(body).digest("hex");
const approved = {
  id: "standard-1", title: "Example standard", issuingAuthority: "Example Authority",
  sourceUrl: "https://standards.example.org/spec.pdf", edition: "2026",
  sections: ["1", "2"], revision: "rev-1", contentHash: hash,
  contentHashScope: CURRICULUM_REFERENCE_HASH_SCOPE,
  lastVerifiedAt: "2026-12-01T00:00:00.000Z", verificationStatus: "verified",
  authorityReviewStatus: "approved", authorityReviewer: "subject-owner",
  authorityReviewedAt: "2026-12-02T00:00:00.000Z"
};
const allowedHosts = parseAllowedHosts("standards.example.org, docs.example.net;example.edu");
assert.deepEqual([...allowedHosts].sort(), ["docs.example.net", "example.edu", "standards.example.org"]);
assert.equal(isPublicIPv4("8.8.8.8"), true);
for (const address of ["127.0.0.1", "10.0.0.1", "172.16.0.1", "192.168.1.1", "169.254.1.1", "100.64.0.1", "198.18.0.1", "224.0.0.1", "240.0.0.1"]) {
  assert.equal(isPublicIPv4(address), false, address + " must be blocked");
}
assert.equal(isPublicIPv4("::1"), false);
assert.equal(validateReferenceUrl("https://standards.example.org/a").ok, true);
for (const url of [
  "http://standards.example.org/a", "https://user:pass@standards.example.org/a",
  "https://standards.example.org:444/a", "https://standards.example.org/a#fragment",
  "https://127.0.0.1/a", "https://[::1]/a", "file:///etc/passwd"
]) assert.equal(validateReferenceUrl(url).ok, false, url);

assert.equal(assessLiveMonitorEligibility(approved, { asOf: now }).eligible, true);
for (const invalid of [
  { ...approved, verificationStatus: "pending" },
  { ...approved, authorityReviewStatus: "pending" },
  { ...approved, authorityReviewer: "" },
  { ...approved, lastVerifiedAt: "2025-01-01T00:00:00Z" },
  { ...approved, authorityReviewedAt: "2025-01-01T00:00:00Z" },
  { ...approved, contentHash: "" },
  { ...approved, contentHashScope: "PDF bytes" },
  { ...approved, issuingAuthority: "" }
]) assert.equal(assessLiveMonitorEligibility(invalid, { asOf: now }).eligible, false);


let pinnedRequestCount = 0;
let pinnedOptions;
const pinnedResponse = await httpsGetPinned(new URL(approved.sourceUrl), {
  timeoutMs: 1000,
  maxBytes: 1024,
  resolveHost: async hostname => { assert.equal(hostname, "standards.example.org"); return "8.8.8.8"; },
  requestImpl: (_url, options, onResponse) => {
    pinnedRequestCount++;
    pinnedOptions = options;
    const request = new EventEmitter();
    request.setTimeout = () => {};
    request.destroy = error => request.emit("error", error);
    request.end = () => {
      options.lookup("standards.example.org", {}, (error, address, family) => {
        assert.equal(error, null);
        assert.equal(address, "8.8.8.8");
        assert.equal(family, 4);
        const response = new EventEmitter();
        response.statusCode = 200;
        response.headers = { "content-type": "application/pdf", "content-encoding": "identity" };
        response.resume = () => {};
        response.destroy = () => {};
        onResponse(response);
        response.emit("data", body);
        response.emit("end");
      });
    };
    return request;
  }
});
assert.equal(pinnedRequestCount, 1, "one HTTPS request is made");
assert.equal(pinnedOptions.servername, "standards.example.org", "TLS SNI retains the original hostname");
assert.equal(pinnedOptions.headers["Accept-Encoding"], "identity");
assert.equal(pinnedResponse.body.toString(), body.toString());

let redirectRequestCount = 0;
const redirectedTransport = await httpsGetPinned(new URL(approved.sourceUrl), {
  timeoutMs: 1000, maxBytes: 1024, resolveHost: async () => "8.8.8.8",
  requestImpl: (_url, _options, onResponse) => {
    redirectRequestCount++;
    const request = new EventEmitter();
    request.setTimeout = () => {};
    request.destroy = error => request.emit("error", error);
    request.end = () => {
      const response = new EventEmitter();
      response.statusCode = 302;
      response.headers = { location: "https://elsewhere.example/" };
      response.resume = () => {};
      onResponse(response);
    };
    return request;
  }
});
assert.equal(redirectedTransport.statusCode, 302);
assert.equal(redirectRequestCount, 1, "redirect response is not followed");

await assert.rejects(() => httpsGetPinned(new URL(approved.sourceUrl), {
  timeoutMs: 10, maxBytes: 1024, resolveHost: () => new Promise(() => {}),
  requestImpl: () => { throw new Error("request must not start before DNS completes"); }
}), error => error.code === "ETIMEDOUT");


let timedOutRequestDestroyed = false;
await assert.rejects(() => httpsGetPinned(new URL(approved.sourceUrl), {
  timeoutMs: 15, maxBytes: 1024, resolveHost: async () => "8.8.8.8",
  requestImpl: () => {
    const request = new EventEmitter();
    request.setTimeout = () => {};
    request.end = () => {};
    request.destroy = error => { timedOutRequestDestroyed = true; request.emit("error", error); };
    return request;
  }
}), error => error.code === "ETIMEDOUT");
assert.equal(timedOutRequestDestroyed, true, "absolute deadline destroys a slow/stalled request");

let calls = 0;
const fakeFetch = async (_url, _options) => {
  calls++;
  return { statusCode: 200, headers: { "content-type": "application/pdf", "content-encoding": "identity" }, body };
};
const unchanged = await pollCurriculumReference(approved, { allowedHosts, asOf: now, fetchImpl: fakeFetch });
assert.equal(unchanged.status, "unchanged");
assert.equal(calls, 1);
const drifted = await pollCurriculumReference({ ...approved, contentHash: "a".repeat(64) }, {
  allowedHosts, asOf: now, fetchImpl: fakeFetch
});
assert.equal(drifted.status, "drifted");
assert.equal(drifted.requiresHumanReview, true);
const callsBeforeBlock = calls;
const blockedHost = await pollCurriculumReference(approved, { allowedHosts: new Set(), asOf: now, fetchImpl: fakeFetch });
assert.equal(blockedHost.status, "host-not-allowlisted");
assert.equal(calls, callsBeforeBlock, "unallowlisted host must never be requested");

for (const [statusCode, expected] of [[301, "redirected"], [302, "redirected"], [403, "blocked"], [418, "blocked"], [429, "blocked"], [404, "unavailable"], [410, "unavailable"], [500, "http-error"]]) {
  const result = await pollCurriculumReference(approved, {
    allowedHosts, asOf: now, fetchImpl: async () => ({ statusCode, headers: {}, body: Buffer.alloc(0) })
  });
  assert.equal(result.status, expected, String(statusCode));
}
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, fetchImpl: async () => ({ statusCode: 200, headers: { "content-encoding": "gzip" }, body })
})).status, "content-encoding-unsupported");
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, expectedContentType: "application/pdf",
  fetchImpl: async () => ({ statusCode: 200, headers: { "content-type": "text/html" }, body })
})).status, "content-type-mismatch");
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, maxBytes: 1024,
  fetchImpl: async () => ({ statusCode: 200, headers: {}, body: Buffer.alloc(2048) })
})).status, "too-large");
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, fetchImpl: async () => { const error = new Error("timeout"); error.code = "ETIMEDOUT"; throw error; }
})).status, "timeout");
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, fetchImpl: async () => { const error = new Error("blocked DNS"); error.code = "CURRICULUM_DNS_BLOCKED"; throw error; }
})).status, "dns-blocked");
assert.equal((await pollCurriculumReference(approved, {
  allowedHosts, asOf: now, fetchImpl: async () => { throw new Error("offline"); }
})).status, "network-error");

const dnsCalls = [];
await assert.rejects(() => resolvePublicIPv4("internal.example", async (host, options) => {
  dnsCalls.push({ host, options }); return [{ address: "10.0.0.2", family: 4 }];
}), error => error.code === "CURRICULUM_DNS_BLOCKED");
assert.equal(dnsCalls.length, 1);
assert.equal(dnsCalls[0].options.all, true);
assert.equal(await resolvePublicIPv4("public.example", async () => [{ address: "8.8.8.8", family: 4 }]), "8.8.8.8");
await assert.rejects(() => resolvePublicIPv4("mixed.example", async () => [
  { address: "8.8.8.8", family: 4 }, { address: "::1", family: 6 }
]), error => error.code === "CURRICULUM_DNS_BLOCKED");

const empty = await monitorCurriculumReferences([{ descriptor: { id: "empty" }, curriculumQualityProfiles: [{ profileId: "draft", references: [] }] }], { asOf: now, allowedHosts });
assert.equal(empty.summary.referenceCount, 0);
assert.equal(empty.summary.unchangedCount, 0);
const ineligible = await monitorCurriculumReferences([{ descriptor: { id: "draft" }, curriculumQualityProfiles: [{ profileId: "p", references: [{ ...approved, authorityReviewStatus: "pending" }] }] }], { asOf: now, allowedHosts });
assert.equal(ineligible.results[0].status, "not-eligible");
assert.equal(ineligible.policy.automaticBaselineUpdates, false);
assert.equal(ineligible.policy.learnerProgressRead, false);
assert.equal(approved.contentHash, hash, "monitor must not mutate reference metadata");

console.log("Curriculum live reference monitor fixtures passed");
