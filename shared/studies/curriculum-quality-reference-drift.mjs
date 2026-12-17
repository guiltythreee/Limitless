/**
 * Deterministic reference-baseline drift and revalidation checks.
 *
 * This module performs no network requests. It compares declared baselines and
 * review metadata only; it never treats URL reachability as content identity or
 * issuing-authority approval. Downstream evidence invalidation is delegated to
 * curriculum-quality-dependencies.mjs, which already diffs reference nodes.
 */

const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const HASH = /^[a-f0-9]{64}$/i;
const DRIFT_FIELDS = ["sourceUrl", "issuingAuthority", "edition", "revision", "contentHash", "contentHashScope"];

function parseDate(value) {
  if (!nonEmpty(value)) return null;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : null;
}

function validExternalUrl(value) {
  if (!nonEmpty(value)) return false;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return false;
    const host = url.hostname.toLowerCase();
    if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return false;
    if (/^(127\.|10\.|192\.168\.|169\.254\.)/.test(host)) return false;
    const private172 = host.match(/^172\.(\d+)\./);
    if (private172 && Number(private172[1]) >= 16 && Number(private172[1]) <= 31) return false;
    if (host === "::1" || host === "[::1]" || host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80:") || host.startsWith("[fc") || host.startsWith("[fd") || host.startsWith("[fe80:")) return false;
    return Boolean(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Assess one reference record against its declared verification metadata.
 * A "current" result means the record is complete and its review is recent;
 * it does not certify the reference's academic authority or correctness.
 */
export function assessCurriculumQualityReference(reference, {
  asOf = new Date().toISOString(),
  maxAgeDays = 365
} = {}) {
  const findings = [];
  const now = parseDate(asOf);
  if (now === null) findings.push("assessment-date-invalid");
  if (!Number.isInteger(maxAgeDays) || maxAgeDays < 1) findings.push("freshness-window-invalid");

  if (!nonEmpty(reference?.id)) findings.push("reference-id-missing");
  if (!nonEmpty(reference?.title)) findings.push("reference-title-missing");
  if (!nonEmpty(reference?.issuingAuthority)) findings.push("issuing-authority-missing");
  if (!validExternalUrl(reference?.sourceUrl)) findings.push("reference-url-invalid");
  if (!nonEmpty(reference?.edition) && !nonEmpty(reference?.revision)) findings.push("edition-or-revision-missing");
  if (!Array.isArray(reference?.sections) || reference.sections.length === 0
    || reference.sections.some(section => !nonEmpty(section))) findings.push("inspected-sections-missing");

  if (reference?.contentHash !== undefined && reference.contentHash !== null) {
    if (!HASH.test(reference.contentHash)) findings.push("content-hash-invalid");
    if (!nonEmpty(reference.contentHashScope)) findings.push("content-hash-scope-missing");
  }

  const verifiedAt = parseDate(reference?.lastVerifiedAt);
  if (!verifiedAt) findings.push("verification-date-missing-or-invalid");
  else if (now !== null && verifiedAt > now) findings.push("verification-date-in-future");
  else if (now !== null && Number.isInteger(maxAgeDays) && maxAgeDays > 0
    && now - verifiedAt > maxAgeDays * 86400000) findings.push("verification-stale");

  if (reference?.verificationStatus !== "verified") findings.push("source-verification-pending");
  const authorityReviewedAt = parseDate(reference?.authorityReviewedAt);
  if (reference?.authorityReviewStatus !== "approved"
    || !nonEmpty(reference?.authorityReviewer) || authorityReviewedAt === null) {
    findings.push("authority-review-pending");
  } else if (now !== null && authorityReviewedAt > now) {
    findings.push("authority-review-date-in-future");
  } else if (now !== null && Number.isInteger(maxAgeDays) && maxAgeDays > 0
    && now - authorityReviewedAt > maxAgeDays * 86400000) {
    findings.push("authority-review-stale");
  }

  const blocking = findings.length > 0;
  return {
    referenceId: reference?.id ?? null,
    status: blocking ? (findings.includes("verification-stale") ? "stale" : "needs-review") : "metadata-current",
    findings: [...new Set(findings)].sort(),
    authorityApproved: reference?.authorityReviewStatus === "approved"
      && nonEmpty(reference?.authorityReviewer)
      && authorityReviewedAt !== null && now !== null && authorityReviewedAt <= now\n      && now - authorityReviewedAt <= maxAgeDays * 86400000,
    freshnessWindowDays: maxAgeDays
  };
}

/**
 * Compare two versions of a reference baseline. A changed source identity,
 * edition, revision, or content hash is drift and requires human revalidation.
 */
export function diffCurriculumQualityReferenceBaseline(previous, current) {
  const changedFields = DRIFT_FIELDS.filter(field =>
    (previous?.[field] ?? null) !== (current?.[field] ?? null));
  const removed = !current;
  const added = !previous;
  return {
    referenceId: current?.id ?? previous?.id ?? null,
    status: added ? "baseline-added" : removed ? "baseline-removed"
      : changedFields.length ? "drifted" : "unchanged",
    changedFields,
    requiresHumanRevalidation: added || removed || changedFields.length > 0
  };
}

/** Compare profile reference arrays by stable reference ID. */
export function diffCurriculumQualityReferenceSets(previous = [], current = []) {
  const before = new Map((Array.isArray(previous) ? previous : [])
    .filter(item => nonEmpty(item?.id)).map(item => [item.id, item]));
  const after = new Map((Array.isArray(current) ? current : [])
    .filter(item => nonEmpty(item?.id)).map(item => [item.id, item]));
  const ids = [...new Set([...before.keys(), ...after.keys()])].sort();
  return ids.map(id => diffCurriculumQualityReferenceBaseline(before.get(id), after.get(id)));
}
