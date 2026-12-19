const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { mergeStaticExportAssets } = require("./merge-static-export-assets.cjs");
const test = require("node:test");

const publisher = readFileSync(".github/workflows/publish-static-export.yml", "utf8");
const statistics = readFileSync(".github/workflows/build-statistics.yml", "utf8");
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
  assert.match(publisher, /merge-static-export-assets\\.cjs --previous/);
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
  assert.match(statistics, /publish-static-export\\.yml@[0-9a-f]{40}/);
  assert.match(statistics, /artifact_name: statistics-export-\$\{\{ github\.sha \}\}/);
  assert.ok(statistics.includes(".github/scripts/merge-static-export-assets.cjs"));
  assert.match(statistics, /LIMITLESS_AUTOMERGE_TOKEN: \$\{\{ secrets\.LIMITLESS_AUTOMERGE_TOKEN \}\}/);
  assert.match(statistics, /run: npm run build/);
});


test("publisher-only changes do not start a production deployment before the generated export is merged", () => {
  const ignoreBlock = deploy.match(/paths-ignore:\n([\s\S]*?)\n  workflow_dispatch:/)?.[1] ?? "";
  assert.match(ignoreBlock, /\.github\/workflows\/publish-static-export\.yml/);
  assert.match(ignoreBlock, /\.github\/scripts\/test-static-export-publisher\.cjs/);
  assert.match(ignoreBlock, /\.github\/scripts\/merge-static-export-assets\.cjs/);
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
    '.github/scripts/merge-static-export-assets.cjs',
  ]) {
    const count = statistics.split("\n").filter((line) => line.trim() === `- "${path}"`).length;
    assert.equal(count, 2, `${path} must be included in both push and pull_request path filters`);
  }
});


test("static export merge retains old hashed assets but replaces HTML and route data", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "limitless-static-export-retention-"));
  const previous = path.join(root, "previous");
  const incoming = path.join(root, "incoming");
  try {
    await fs.mkdir(path.join(previous, "_next", "static", "chunks"), { recursive: true });
    await fs.mkdir(path.join(previous, "_next", "static", "build-old"), { recursive: true });
    await fs.mkdir(path.join(incoming, "_next", "static", "chunks"), { recursive: true });
    await fs.mkdir(path.join(incoming, "_next", "static", "build-new"), { recursive: true });
    await fs.writeFile(path.join(previous, "index.html"), '<script src="/_next/static/chunks/old-page.js"></script>');
    await fs.writeFile(path.join(previous, "book.json"), '{"version":"old"}');
    await fs.writeFile(path.join(previous, ".source-commit"), "old-source");
    await fs.writeFile(path.join(previous, "_next", "static", "chunks", "old-page.js"), "old-page-chunk");
    await fs.writeFile(path.join(previous, "_next", "static", "build-old", "_buildManifest.js"), "old-build-manifest");
    await fs.writeFile(path.join(incoming, "index.html"), '<script src="/_next/static/chunks/new-page.js"></script>');
    await fs.writeFile(path.join(incoming, "book.json"), '{"version":"new"}');
    await fs.writeFile(path.join(incoming, ".source-commit"), "new-source");
    await fs.writeFile(path.join(incoming, "_next", "static", "chunks", "new-page.js"), "new-page-chunk");
    await fs.writeFile(path.join(incoming, "_next", "static", "build-new", "_buildManifest.js"), "new-build-manifest");

    const result = await mergeStaticExportAssets({ previousDir: previous, incomingDir: incoming, targetDir: previous });

    assert.equal(result.retainedAssets, 2);
    assert.equal(result.totalAssets, 4);
    assert.match(await fs.readFile(path.join(previous, "index.html"), "utf8"), /new-page\.js/);
    assert.equal(await fs.readFile(path.join(previous, ".source-commit"), "utf8"), "new-source");
    assert.equal(await fs.readFile(path.join(previous, "book.json"), "utf8"), '{"version":"new"}');
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "chunks", "old-page.js"), "utf8"), "old-page-chunk");
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "build-old", "_buildManifest.js"), "utf8"), "old-build-manifest");
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "chunks", "new-page.js"), "utf8"), "new-page-chunk");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("static export merge fails closed on a hashed-path collision and preserves the previous target", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "limitless-static-export-collision-"));
  const previous = path.join(root, "previous");
  const incoming = path.join(root, "incoming");
  try {
    await fs.mkdir(path.join(previous, "_next", "static", "chunks"), { recursive: true });
    await fs.mkdir(path.join(incoming, "_next", "static", "chunks"), { recursive: true });
    await fs.writeFile(path.join(previous, "index.html"), "previous-html");
    await fs.writeFile(path.join(previous, "_next", "static", "chunks", "same.js"), "previous-bytes");
    await fs.writeFile(path.join(incoming, "index.html"), "incoming-html");
    await fs.writeFile(path.join(incoming, "_next", "static", "chunks", "same.js"), "different-bytes");

    await assert.rejects(
      mergeStaticExportAssets({ previousDir: previous, incomingDir: incoming, targetDir: previous }),
      /Content-hashed static asset collision/,
    );
    assert.equal(await fs.readFile(path.join(previous, "index.html"), "utf8"), "previous-html");
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "chunks", "same.js"), "utf8"), "previous-bytes");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("static export merge supports a first publication with no previous asset directory", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "limitless-static-export-first-"));
  const incoming = path.join(root, "incoming");
  const target = path.join(root, "target");
  try {
    await fs.mkdir(path.join(incoming, "_next", "static", "chunks"), { recursive: true });
    await fs.writeFile(path.join(incoming, "index.html"), "first-html");
    await fs.writeFile(path.join(incoming, "_next", "static", "chunks", "first.js"), "first-chunk");
    const result = await mergeStaticExportAssets({ previousDir: path.join(root, "missing"), incomingDir: incoming, targetDir: target });
    assert.equal(result.retainedAssets, 0);
    assert.equal(result.totalAssets, 1);
    assert.equal(await fs.readFile(path.join(target, "index.html"), "utf8"), "first-html");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("all production export publishers and the staging prototype use the compatibility merge helper", () => {
  const workflows = [
    ".github/workflows/publish-static-export.yml",
    ".github/workflows/build-probability.yml",
    ".github/workflows/build-linear-algebra.yml",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/workflows/test-metallurgy.yml",
    ".github/workflows/prototype-static-export-build-stage.yml",
  ];
  for (const workflowPath of workflows) {
    const workflow = readFileSync(workflowPath, "utf8");
    assert.match(workflow, /merge-static-export-assets\.cjs/, `${workflowPath} must retain prior hashed assets`);
  }
  assert.ok(statistics.includes(".github/scripts/merge-static-export-assets.cjs"), "Statistics source freshness includes the helper");
});


test("all module build workflows trigger and run the asset-retention contract", () => {
  const workflows = [
    ".github/workflows/build-probability.yml",
    ".github/workflows/build-linear-algebra.yml",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/workflows/build-statistics.yml",
    ".github/workflows/test-metallurgy.yml",
  ];
  for (const workflowPath of workflows) {
    const workflow = readFileSync(workflowPath, "utf8");
    const helperTriggers = workflow.split("\n").filter((line) => line.trim() === '- ".github/scripts/merge-static-export-assets.cjs"');
    assert.equal(helperTriggers.length, 2, workflowPath + " must trigger on push and pull_request");
    assert.match(workflow, /node --test \.github\/scripts\/test-static-export-publisher\.cjs/);
  }
});