import assert from "node:assert/strict";
import {
  assessCurriculumQualityReference,
  diffCurriculumQualityReferenceBaseline,
  diffCurriculumQualityReferenceSets
} from "./curriculum-quality-reference-drift.mjs";
import {
  buildCurriculumQualityDependencyGraph,
  diffCurriculumQualityDependencyGraphs
} from "./curriculum-quality-dependencies.mjs";

const current = {
  id: "standard-1",
  title: "Materials testing standard",
  issuingAuthority: "Example Standards Body",
  sourceUrl: "https://standards.example.org/spec/1",
  edition: "2025 edition",
  revision: "rev-2",
  sections: ["1", "2.3"],
  contentHash: "a".repeat(64),
  contentHashScope: "Downloaded PDF bytes; SHA-256",
  lastVerifiedAt: "2026-12-01T00:00:00.000Z",
  verificationStatus: "verified",
  authorityReviewStatus: "approved",
  authorityReviewer: "subject-owner",
  authorityReviewedAt: "2026-12-02T00:00:00.000Z"
};
const options = { asOf: "2026-12-17T00:00:00.000Z", maxAgeDays: 365 };

const assessed = assessCurriculumQualityReference(current, options);
assert.equal(assessed.status, "metadata-current");
assert.equal(assessed.authorityApproved, true);
assert.deepEqual(assessed.findings, []);

assert.ok(assessCurriculumQualityReference({
  ...current, lastVerifiedAt: "2025-01-01T00:00:00.000Z"
}, options).findings.includes("verification-stale"));
assert.ok(assessCurriculumQualityReference({
  ...current, sourceUrl: "http://standards.example.org/spec/1"
}, options).findings.includes("reference-url-invalid"));
assert.ok(assessCurriculumQualityReference({
  ...current, sourceUrl: "https://user:pass@standards.example.org/spec/1"
}, options).findings.includes("reference-url-invalid"));
assert.ok(assessCurriculumQualityReference({
  ...current, sourceUrl: "https://127.0.0.1/private"
}, options).findings.includes("reference-url-invalid"));
assert.ok(assessCurriculumQualityReference({
  ...current, contentHash: "not-a-hash"
}, options).findings.includes("content-hash-invalid"));
assert.ok(assessCurriculumQualityReference({
  ...current, contentHashScope: ""
}, options).findings.includes("content-hash-scope-missing"));
assert.ok(assessCurriculumQualityReference({
  ...current, authorityReviewStatus: "pending", authorityReviewer: null
}, options).findings.includes("authority-review-pending"));
assert.ok(assessCurriculumQualityReference({
  ...current, verificationStatus: "pending"
}, options).findings.includes("source-verification-pending"));
assert.ok(assessCurriculumQualityReference({
  ...current, authorityReviewedAt: "2025-01-01T00:00:00.000Z"
}, options).findings.includes("authority-review-stale"));
assert.ok(assessCurriculumQualityReference({
  ...current, lastVerifiedAt: "2027-01-01T00:00:00.000Z"
}, options).findings.includes("verification-date-in-future"));

const changed = {
  ...current, issuingAuthority: "Updated Standards Body", edition: "2026 edition", revision: "rev-3", contentHash: "b".repeat(64), contentHashScope: "New official PDF bytes; SHA-256"
};
const drift = diffCurriculumQualityReferenceBaseline(current, changed);
assert.equal(drift.status, "drifted");
assert.deepEqual(drift.changedFields, ["issuingAuthority", "edition", "revision", "contentHash", "contentHashScope"]);
assert.equal(drift.requiresHumanRevalidation, true);
assert.equal(diffCurriculumQualityReferenceBaseline(current, current).status, "unchanged");
assert.equal(diffCurriculumQualityReferenceBaseline(null, current).status, "baseline-added");
assert.equal(diffCurriculumQualityReferenceBaseline(current, null).status, "baseline-removed");

const setDiff = diffCurriculumQualityReferenceSets([current], [changed, {
  ...current, id: "new-standard"
}]);
assert.deepEqual(setDiff.map(item => item.status), ["baseline-added", "drifted"]);

// The existing dependency graph already models each reference as a stable node.
// A changed edition/hash must therefore invalidate its dependent profile evidence.
const makeGraph = reference => buildCurriculumQualityDependencyGraph([{
  descriptor: { id: "materials", title: "Materials", status: "active" },
  curriculumQualityProfiles: [{
    profileId: "materials-course",
    profileRevision: 1,
    references: [reference],
    outcomes: []
  }],
  content: []
}]);
const graphDiff = diffCurriculumQualityDependencyGraphs(makeGraph(current), makeGraph(changed));
assert.ok(graphDiff.updatedNodeIds.some(id => id.includes("reference")));
assert.ok(graphDiff.invalidatedNodeIds.some(id => id.includes("profile")));
console.log("Curriculum reference drift fixtures passed");
