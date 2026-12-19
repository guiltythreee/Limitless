import { createHash } from "node:crypto";
import { lookup as dnsLookup } from "node:dns/promises";
import https from "node:https";
import net from "node:net";

export const CURRICULUM_REFERENCE_HASH_SCOPE = "http-entity-body-bytes; accept-encoding=identity";
const HASH = /^[a-f0-9]{64}$/i;
const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_BYTES = 8 * 1024 * 1024;
const HARD_MAX_BYTES = 20 * 1024 * 1024;

const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const parseTime = value => nonEmpty(value) && Number.isFinite(Date.parse(value)) ? Date.parse(value) : null;

export function parseAllowedHosts(value = "") {
  return new Set(String(value).split(/[;,\s]+/).map(host => host.trim().toLowerCase()).filter(Boolean));
}

function ipv4Number(address) {
  if (net.isIP(address) !== 4) return null;
  return address.split(".").reduce((value, octet) => ((value << 8) | Number(octet)) >>> 0, 0);
}

const BLOCKED_CIDRS = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
  ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24],
  ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4]
].map(([base, prefix]) => {
  const bits = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  return { network: ipv4Number(base), mask: bits };
});

export function isPublicIPv4(address) {
  const value = ipv4Number(address);
  return value !== null && !BLOCKED_CIDRS.some(({ network, mask }) => (value & mask) === (network & mask));
}

export function validateReferenceUrl(value) {
  if (!nonEmpty(value)) return { ok: false, reason: "invalid-url" };
  let url;
  try { url = new URL(value); } catch { return { ok: false, reason: "invalid-url" }; }
  if (url.protocol !== "https:" || url.username || url.password || url.hash
    || (url.port && url.port !== "443") || !url.hostname || net.isIP(url.hostname.replace(/^\[|\]$/g, ""))) {
    return { ok: false, reason: "invalid-url" };
  }
  return { ok: true, url };
}

export function assessLiveMonitorEligibility(reference, {
  asOf = new Date().toISOString(), maxAgeDays = 365
} = {}) {
  const now = parseTime(asOf);
  const findings = [];
  if (now === null || !Number.isInteger(maxAgeDays) || maxAgeDays < 1) findings.push("invalid-monitor-clock-or-window");
  if (!nonEmpty(reference?.id)) findings.push("reference-id-missing");
  if (!nonEmpty(reference?.issuingAuthority)) findings.push("issuing-authority-missing");
  if (reference?.verificationStatus !== "verified") findings.push("source-not-verified");
  if (reference?.authorityReviewStatus !== "approved"
    || !nonEmpty(reference?.authorityReviewer) || parseTime(reference?.authorityReviewedAt) === null) {
    findings.push("authority-not-approved");
  }
  const verifiedAt = parseTime(reference?.lastVerifiedAt);
  if (verifiedAt === null) findings.push("verification-date-missing");
  else if (now !== null && (verifiedAt > now || now - verifiedAt > maxAgeDays * 86400000)) findings.push("verification-stale");
  const reviewedAt = parseTime(reference?.authorityReviewedAt);
  if (reviewedAt !== null && now !== null
    && (reviewedAt > now || now - reviewedAt > maxAgeDays * 86400000)) findings.push("authority-review-stale");
  if (!HASH.test(reference?.contentHash ?? "")) findings.push("baseline-missing-or-invalid");
  if (reference?.contentHashScope !== CURRICULUM_REFERENCE_HASH_SCOPE) findings.push("baseline-scope-unsupported");
  const url = validateReferenceUrl(reference?.sourceUrl);
  if (!url.ok) findings.push(url.reason);
  return { eligible: findings.length === 0, findings: [...new Set(findings)].sort(), url: url.ok ? url.url : null };
}

export async function resolvePublicIPv4(hostname, lookup = dnsLookup) {
  const records = await lookup(hostname, { all: true, verbatim: true });
  const ipv4 = records.filter(record => record.family === 4);
  if (!ipv4.length || ipv4.length !== records.length || ipv4.some(record => !isPublicIPv4(record.address))) {
    const error = new Error("DNS result is not exclusively public IPv4");
    error.code = "CURRICULUM_DNS_BLOCKED";
    throw error;
  }
  return ipv4[0].address;
}

export function httpsGetPinned(url, { timeoutMs, maxBytes, resolveHost, requestImpl = https.request }) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let request;
    let totalTimer;
    const finish = (fn, value) => {
      if (!settled) {
        settled = true;
        clearTimeout(totalTimer);
        fn(value);
      }
    };
    totalTimer = setTimeout(() => {
      const error = new Error("Total request deadline exceeded"); error.code = "ETIMEDOUT";
      request?.destroy(error);
      finish(reject, error);
    }, timeoutMs);
    resolveHost(url.hostname).then(address => {
      if (settled) return;
      request = requestImpl(url, {
        method: "GET",
        agent: false,
        servername: url.hostname,
        headers: { "Accept": "application/octet-stream, application/pdf, text/html;q=0.8, */*;q=0.1", "Accept-Encoding": "identity", "User-Agent": "Limitless-Curriculum-Reference-Monitor/1.0" },
        lookup: (_hostname, _options, callback) => callback(null, address, 4)
      }, response => {
        const statusCode = response.statusCode ?? 0;
        const headers = Object.fromEntries(Object.entries(response.headers).map(([key, value]) => [key.toLowerCase(), value]));
        if (statusCode >= 300 && statusCode < 400) { response.resume(); finish(resolve, { statusCode, headers, body: Buffer.alloc(0) }); return; }
        if (statusCode !== 200) { response.resume(); finish(resolve, { statusCode, headers, body: Buffer.alloc(0) }); return; }
        if (headers["content-encoding"] && headers["content-encoding"].toLowerCase() !== "identity") {
          response.resume(); finish(resolve, { statusCode, headers, body: Buffer.alloc(0), transportError: "content-encoding-unsupported" }); return;
        }
        const length = Number(headers["content-length"]);
        if (Number.isFinite(length) && length > maxBytes) {
          response.destroy(); finish(resolve, { statusCode, headers, body: Buffer.alloc(0), transportError: "too-large" }); return;
        }
        const chunks = [];
        let size = 0;
        response.on("data", chunk => {
          size += chunk.length;
          if (size > maxBytes) {
            response.destroy();
            finish(resolve, { statusCode, headers, body: Buffer.alloc(0), transportError: "too-large" });
          } else chunks.push(chunk);
        });
        response.on("end", () => finish(resolve, { statusCode, headers, body: Buffer.concat(chunks) }));
        response.on("error", error => finish(reject, error));
      });
      request.setTimeout(timeoutMs, () => {
        const error = new Error("Request timed out"); error.code = "ETIMEDOUT";
        request.destroy(error);
      });
      request.on("error", error => finish(reject, error));
      request.end();
    }).catch(error => finish(reject, error));
  });
}

function classifyHttp(statusCode) {
  if (statusCode >= 300 && statusCode < 400) return "redirected";
  if ([403, 418, 429].includes(statusCode)) return "blocked";
  if ([404, 410].includes(statusCode)) return "unavailable";
  if (statusCode !== 200) return "http-error";
  return "ok";
}

export async function pollCurriculumReference(reference, {
  allowedHosts = new Set(),
  asOf = new Date().toISOString(),
  maxAgeDays = 365,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  maxBytes = DEFAULT_MAX_BYTES,
  expectedContentType,
  fetchImpl = httpsGetPinned,
  resolveHost = resolvePublicIPv4
} = {}) {
  const base = { referenceId: reference?.id ?? null, title: reference?.title ?? null, sourceUrl: reference?.sourceUrl ?? null };
  const eligibility = assessLiveMonitorEligibility(reference, { asOf, maxAgeDays });
  if (!eligibility.eligible) return { ...base, eligible: false, status: "not-eligible", findings: eligibility.findings };
  const host = eligibility.url.hostname.toLowerCase();
  if (!(allowedHosts instanceof Set ? allowedHosts : parseAllowedHosts(allowedHosts)).has(host)) {
    return { ...base, eligible: false, status: "host-not-allowlisted", findings: ["exact-host-not-allowlisted"] };
  }
  const boundedTimeout = Math.max(1000, Math.min(30_000, Number(timeoutMs) || DEFAULT_TIMEOUT_MS));
  const boundedBytes = Math.max(1024, Math.min(HARD_MAX_BYTES, Number(maxBytes) || DEFAULT_MAX_BYTES));
  let response;
  try {
    response = await fetchImpl(eligibility.url, { timeoutMs: boundedTimeout, maxBytes: boundedBytes, resolveHost });
  } catch (error) {
    const status = error?.code === "CURRICULUM_DNS_BLOCKED" ? "dns-blocked"
      : error?.code === "ETIMEDOUT" ? "timeout" : "network-error";
    return { ...base, eligible: true, status, findings: [String(error?.code ?? error?.message ?? "network-error")] };
  }
  if (response.transportError) return { ...base, eligible: true, status: response.transportError, findings: [response.transportError] };
  const httpStatus = classifyHttp(response.statusCode);
  if (httpStatus !== "ok") return { ...base, eligible: true, status: httpStatus, httpStatus: response.statusCode, findings: ["http-" + response.statusCode] };
  const encoding = String(response.headers?.["content-encoding"] ?? "identity").toLowerCase();
  if (encoding !== "identity") return { ...base, eligible: true, status: "content-encoding-unsupported", findings: [encoding] };
  const contentType = String(response.headers?.["content-type"] ?? "").split(";")[0].trim().toLowerCase();
  if (expectedContentType && contentType !== expectedContentType.toLowerCase()) {
    return { ...base, eligible: true, status: "content-type-mismatch", contentType, findings: ["expected-" + expectedContentType] };
  }
  const body = Buffer.isBuffer(response.body) ? response.body : Buffer.from(response.body ?? "");
  if (body.length > boundedBytes) return { ...base, eligible: true, status: "too-large", findings: ["response-exceeds-size-limit"] };
  const observedHash = createHash("sha256").update(body).digest("hex");
  const unchanged = observedHash === reference.contentHash.toLowerCase();
  return { ...base, eligible: true, status: unchanged ? "unchanged" : "drifted", observedHash, baselineHash: reference.contentHash.toLowerCase(), bytes: body.length, contentType, findings: unchanged ? [] : ["content-hash-changed"], requiresHumanReview: !unchanged };
}

export async function monitorCurriculumReferences(registrations = [], options = {}) {
  const references = [];
  for (const registration of Array.isArray(registrations) ? registrations : []) {
    const disciplineId = registration?.descriptor?.id ?? null;
    for (const profile of Array.isArray(registration?.curriculumQualityProfiles) ? registration.curriculumQualityProfiles : []) {
      for (const reference of Array.isArray(profile?.references) ? profile.references : []) {
        references.push({ ...reference, id: reference.id, disciplineId, profileId: profile.profileId });
      }
    }
  }
  const results = [];
  for (const reference of references) {
    results.push({ disciplineId: reference.disciplineId, profileId: reference.profileId,
      ...await pollCurriculumReference(reference, options) });
  }
  const counts = results.reduce((all, item) => { all[item.status] = (all[item.status] ?? 0) + 1; return all; }, {});
  return {
    schemaVersion: 1,
    generatedAt: options.asOf ?? new Date().toISOString(),
    policy: { maxAgeDays: options.maxAgeDays ?? 365, hashScope: CURRICULUM_REFERENCE_HASH_SCOPE,
      automaticBaselineUpdates: false, authorityApproval: "human-only", learnerProgressRead: false },
    summary: { referenceCount: references.length, eligibleCount: results.filter(item => item.eligible).length,
      unchangedCount: counts.unchanged ?? 0, driftedCount: counts.drifted ?? 0, requiresHumanReviewCount: results.filter(item => item.requiresHumanReview || ["not-eligible","host-not-allowlisted","redirected","blocked","unavailable","dns-blocked","network-error","timeout","too-large","content-type-mismatch","content-encoding-unsupported","http-error"].includes(item.status)).length,
      statusCounts: counts },
    results
  };
}
