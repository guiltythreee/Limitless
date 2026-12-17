const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");

const publisher = readFileSync(".github/workflows/publish-static-export.yml", "utf8");
const statistics = readFileSync(".github/workflows/build-statistics.yml", "utf8");
const statisticsNextConfig = readFileSync("statistics-source/next.config.ts", "utf8");
const deploy = readFileSync(".github/workflows/deploy-cloudflare.yml", "utf8");

test("shared publisher is callable and declares typed module inputs", () => {
  assert.match(publisher, /^on:\n  workflow_call:/m);
  for (const input of [
    "module_key",
    "module_label",
    "artifact_name",
    "export_target",
    "source_pathspecs_json",
    "source_workflow",
    "source_description",
    "first_use_path",
  ]) {
    assert.match(publisher, new RegExp(`^      ${input}:$`, "m"));
    assert.match(publisher, new RegExp(`^        type: string$`, "m"));
  }
});

test("publisher requires the dedicated write token and least-privilege permissions", () => {
  assert.match(publisher, /LIMITLESS_AUTOMERGE_TOKEN:\n\s+description:/);
  assert.match(publisher, /LIMITLESS_AUTOMERGE_TOKEN:\n\s+description:[^\n]*\n\s+required: true/);
  assert.match(publisher, /permissions:\n  actions: read\n  contents: write\n  pull-requests: write/);
  assert.match(publisher, /persist-credentials: false/);
  assert.match(publisher, /fetch-depth: 0/);
});

test("publisher restricts targets and artifact provenance", () => {
  assert.match(publisher, /probability:probability\|logical-reasoning:logical-reasoning\|statistics:statistics\|linear-algebra:linear-algebra\|metallurgy:metallurgy/);
  assert.match(publisher, /ARTIFACT_NAME.*MODULE_KEY.*GITHUB_SHA/);
  assert.match(publisher, /jq -e 'type == "array" and length > 0/);
  assert.match(publisher, /rsync -a --delete/);
});

test("publisher fails closed on source races and reports changed paths", () => {
  assert.match(publisher, /git diff --quiet "\$GITHUB_SHA" origin\/main -- "\$\{source_pathspecs\[@\]\}"/);
  assert.match(publisher, /git diff --name-status/);
  assert.match(publisher, /inputs changed while this export was building/);
});

test("publisher pushes only its generated branch and opens a PR", () => {
  assert.match(publisher, /push --force origin "HEAD:refs\/heads\/\$branch"/);
  assert.match(publisher, /gh pr list/);
  assert.match(publisher, /gh pr edit/);
  assert.match(publisher, /gh pr create/);
  assert.doesNotMatch(publisher, /push --force origin "HEAD:refs\/heads\/main"/);
});

test("Statistics caller keeps its build and wires the exact artifact and freshness inputs", () => {
  assert.ok(statistics.includes("uses: guiltythreee/Limitless/.github/workflows/publish-static-export.yml@630012cadda2e8de42ee497e82fd7963eae84626"));
  assert.match(statistics, /artifact_name: statistics-export-\$\{\{ github\.sha \}\}/);
  assert.match(statistics, /source_pathspecs_json: '\["statistics-source\/","shared\/","\.github\/workflows\/build-statistics\.yml","\.github\/workflows\/publish-static-export\.yml","\.github\/scripts\/test-static-export-publisher\.cjs"\]'/);
  assert.match(statistics, /LIMITLESS_AUTOMERGE_TOKEN: \$\{\{ secrets\.LIMITLESS_AUTOMERGE_TOKEN \}\}/);
  assert.match(statistics, /run: npm run build/);
});


test("publisher-only changes do not start a production deployment before the generated export is merged", () => {
  const ignoreBlock = deploy.match(/paths-ignore:\n([\s\S]*?)\n  workflow_dispatch:/)?.[1] ?? "";
  assert.match(ignoreBlock, /\.github\/workflows\/publish-static-export\.yml/);
  assert.match(ignoreBlock, /\.github\/scripts\/test-static-export-publisher\.cjs/);
  assert.match(ignoreBlock, /\.github\/workflows\/deploy-cloudflare\.yml/);
});

test("Statistics source changes build first while generated exports retain the production deploy trigger", () => {
  const ignoreBlock = deploy.match(/paths-ignore:\n([\s\S]*?)\n  workflow_dispatch:/)?.[1] ?? "";
  assert.ok(statistics.includes('"statistics-source/**"'));
  assert.ok(ignoreBlock.includes('"statistics-source/**"'));
  assert.ok(!ignoreBlock.includes('"statistics/**"'));
});

test("publisher and contract-test changes trigger Statistics validation on push and pull request", () => {
  for (const path of [
    '.github/workflows/publish-static-export.yml',
    '.github/scripts/test-static-export-publisher.cjs',
  ]) {
    const count = statistics.split("\n").filter((line) => line.trim() === `- "${path}"`).length;
    assert.equal(count, 2, `${path} must be included in both push and pull_request path filters`);
  }
});

test("Statistics uses a stable build ID derived from the exact source and shared trees", () => {
  assert.match(statisticsNextConfig, /const nextBuildId = process\.env\.NEXT_BUILD_ID/);
  assert.match(statisticsNextConfig, /generateBuildId: async \(\) => nextBuildId/);
  assert.match(statistics, /git rev-parse HEAD:statistics-source/);
  assert.match(statistics, /git rev-parse HEAD:shared/);
  assert.match(statistics, /sha256sum/);
  assert.match(statistics, /NEXT_BUILD_ID=\$build_id/);
  assert.match(statistics, /cat statistics-source\/\.next\/BUILD_ID/);
  assert.match(statistics, /out\/_next\/static\/\$NEXT_BUILD_ID/);
  assert.ok(statistics.indexOf("Derive stable Next.js build ID") < statistics.indexOf("Build static website"));
  assert.match(statistics, /if: github\.event_name == 'pull_request'/);
  assert.match(statistics, /Verify clean rebuild is byte-for-byte reproducible/);
  assert.match(statistics, /diff -qr/);
});
