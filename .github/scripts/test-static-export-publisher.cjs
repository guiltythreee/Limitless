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
const productionVerifier = readFileSync("scripts/verify-static-assets-production.mjs", "utf8");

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
  assert.match(publisher, /merge-static-export-assets\.cjs --previous/);
});

test("publisher fails closed on source races and reports changed paths", () => {
  assert.match(publisher, /git diff --quiet "\$GITHUB_SHA" origin\/main -- "\$\{source_pathspecs\[@\]\}"/);
  assert.match(publisher, /git diff --name-status/);
  assert.match(publisher, /inputs changed while this export was building/);
});

test("publisher pushes only its generated branch and opens a PR", () => {
  assert.match(publisher, /push --force origin "HEAD:refs\/heads\/\$branch"/);
  assert.ok(publisher.includes("find_existing_export_pr()"));
  assert.ok(publisher.includes('gh api --method GET "repos/$GITHUB_REPOSITORY/pulls"'));
  assert.match(publisher, /gh pr edit/);
  assert.match(publisher, /gh pr create/);
  assert.doesNotMatch(publisher, /push --force origin "HEAD:refs\/heads\/main"/);
});

test("Statistics caller keeps its build and wires the exact artifact and freshness inputs", () => {
  assert.ok(statistics.includes("uses: ./.github/workflows/publish-static-export.yml"));
  assert.ok(!statistics.includes("publish-static-export.yml@"));
  assert.match(statistics, /artifact_name: statistics-export-\$\{\{ github\.sha \}\}/);
  assert.match(statistics, /source_pathspecs_json: /);
  assert.ok(statistics.includes("scripts/derive-static-export-build-id.mjs"));
  assert.ok(statistics.includes(".github/scripts/merge-static-export-assets.cjs"));
  assert.match(statistics, /LIMITLESS_AUTOMERGE_TOKEN: \$\{\{ secrets\.LIMITLESS_AUTOMERGE_TOKEN \}\}/);
  assert.match(statistics, /run: npm run build/);
});


test("publisher-only changes cannot start production deployment without manual dispatch", () => {
  assert.doesNotMatch(deploy, /^\s*push:/m, "production deployment must not run automatically on main pushes");
  assert.match(deploy, /^\s*workflow_dispatch:/m, "production deployment must remain manually dispatchable");
});

test("Statistics source changes build first while production deployment remains manual-only", () => {
  assert.ok(statistics.includes('"statistics-source/**"'));
  assert.doesNotMatch(deploy, /^\s*push:/m, "Statistics source changes must not trigger an automatic production deploy");
  assert.match(deploy, /^\s*workflow_dispatch:/m, "generated exports are released only through manual dispatch");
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
    await fs.mkdir(path.join(previous, "_next", "static", "RVDBhc8OVagy8FXsJiMHW"), { recursive: true });
    await fs.mkdir(path.join(incoming, "_next", "static", "chunks"), { recursive: true });
    await fs.mkdir(path.join(incoming, "_next", "static", "build-new"), { recursive: true });
    await fs.writeFile(path.join(previous, "index.html"), '<script src="/_next/static/chunks/2lwywzvzh897x.js"></script>');
    const oldBookOneHtml = '<script src="/probability/_next/static/chunks/2lwywzvzh897x.js"></script>';
    const oldBookTwoHtml = '<script src="/probability/_next/static/chunks/1wi426lu3h1wi.js"></script>';
    await fs.mkdir(path.join(previous, "book-01"), { recursive: true });
    await fs.mkdir(path.join(previous, "book-02"), { recursive: true });
    await fs.mkdir(path.join(incoming, "book-01"), { recursive: true });
    await fs.mkdir(path.join(incoming, "book-02"), { recursive: true });
    await fs.writeFile(path.join(previous, "book-01", "index.html"), oldBookOneHtml);
    await fs.writeFile(path.join(previous, "book-02", "index.html"), oldBookTwoHtml);
    await fs.writeFile(path.join(incoming, "book-01", "index.html"), "new-book-one-html");
    await fs.writeFile(path.join(incoming, "book-02", "index.html"), "new-book-two-html");
    await fs.writeFile(path.join(previous, "book.json"), '{"version":"old"}');
    await fs.writeFile(path.join(previous, ".source-commit"), "old-source");
    await fs.writeFile(path.join(previous, "_next", "static", "chunks", "2lwywzvzh897x.js"), "old-book-one-chunk");
    await fs.writeFile(path.join(previous, "_next", "static", "chunks", "1wi426lu3h1wi.js"), "old-book-two-chunk");
    await fs.writeFile(path.join(previous, "_next", "static", "RVDBhc8OVagy8FXsJiMHW", "_buildManifest.js"), "old-build-manifest");
    await fs.writeFile(path.join(incoming, "index.html"), '<script src="/_next/static/chunks/new-page.js"></script>');
    await fs.writeFile(path.join(incoming, "book.json"), '{"version":"new"}');
    await fs.writeFile(path.join(incoming, ".source-commit"), "new-source");
    await fs.writeFile(path.join(incoming, "_next", "static", "chunks", "new-page.js"), "new-page-chunk");
    await fs.writeFile(path.join(incoming, "_next", "static", "chunks", "new-book-02.js"), "new-book-two-chunk");
    await fs.writeFile(path.join(incoming, "_next", "static", "build-new", "_buildManifest.js"), "new-build-manifest");

    const result = await mergeStaticExportAssets({ previousDir: previous, incomingDir: incoming, targetDir: previous });

    assert.equal(result.retainedAssets, 3);
    assert.equal(result.totalAssets, 6);
    assert.match(await fs.readFile(path.join(previous, "index.html"), "utf8"), /new-page\.js/);
    assert.equal(await fs.readFile(path.join(previous, ".source-commit"), "utf8"), "new-source");
    assert.equal(await fs.readFile(path.join(previous, "book.json"), "utf8"), '{"version":"new"}');
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "chunks", "2lwywzvzh897x.js"), "utf8"), "old-book-one-chunk");
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "chunks", "1wi426lu3h1wi.js"), "utf8"), "old-book-two-chunk");
    assert.equal(await fs.readFile(path.join(previous, "book-01", "index.html"), "utf8"), "new-book-one-html");
    assert.equal(await fs.readFile(path.join(previous, "book-02", "index.html"), "utf8"), "new-book-two-html");
    assert.ok(oldBookOneHtml.includes("2lwywzvzh897x.js"));
    assert.ok(oldBookTwoHtml.includes("1wi426lu3h1wi.js"));
    assert.equal(await fs.readFile(path.join(previous, "_next", "static", "RVDBhc8OVagy8FXsJiMHW", "_buildManifest.js"), "utf8"), "old-build-manifest");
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

test("production publishers and the shared staging workflow retain prior hashed assets", () => {
  const publishers = [
    ".github/workflows/publish-static-export.yml",
    ".github/workflows/build-probability.yml",
    ".github/workflows/build-linear-algebra.yml",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/workflows/test-metallurgy.yml",
  ];
  for (const workflowPath of publishers) {
    const workflow = readFileSync(workflowPath, "utf8");
    assert.ok(workflow.includes("merge-static-export-assets.cjs"), workflowPath + " must retain prior hashed assets");
  }

  const staging = readFileSync(".github/workflows/build-and-stage-static-exports.yml", "utf8");
  assert.ok(staging.includes("merge-static-export-assets.cjs"), "the reusable staging workflow must retain prior hashed assets");

  for (const wrapperPath of [
    ".github/workflows/prototype-static-export-build-stage.yml",
    ".github/workflows/site-visual-quality.yml",
  ]) {
    const wrapper = readFileSync(wrapperPath, "utf8");
    assert.ok(wrapper.includes("uses: $/.github/workflows/build-and-stage-static-exports.yml"), wrapperPath + " must call the shared staging workflow");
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
    const testTriggers = workflow.split("\n").filter((line) => line.trim() === '- ".github/scripts/test-static-export-publisher.cjs"');
    assert.equal(testTriggers.length, 2, workflowPath + " must trigger the contract test on push and pull_request");
    assert.ok(workflow.includes("node --test .github/scripts/test-static-export-publisher.cjs"));
  }
});

test("production smoke applies the homepage quality guard to all five module roots", () => {
  assert.match(productionVerifier, /inspectStaticExportHomepage\(moduleKey, html\)/);
  for (const module of ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"]) {
    assert.ok(productionVerifier.includes(`["/${module}/", "${module}"]`));
  }
});

test("homepage quality validator changes cannot trigger an automatic production deployment", () => {
  assert.doesNotMatch(deploy, /^\s*push:/m, "homepage quality checks must not trigger production deployment");
  assert.match(deploy, /^\s*workflow_dispatch:/m, "production release must remain manually dispatchable");
});

test("all static-export publishers use REST-based exact branch/base PR discovery and recover create races", () => {
  const publisherWorkflows = [
    ".github/workflows/build-linear-algebra.yml",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/workflows/build-probability.yml",
    ".github/workflows/test-metallurgy.yml",
    ".github/workflows/publish-static-export.yml",
  ];
  for (const workflowPath of publisherWorkflows) {
    const workflow = readFileSync(workflowPath, "utf8");
    assert.match(workflow, /find_existing_export_pr\(\)\s*\{/m, workflowPath + " must define the shared exact export PR lookup");
    assert.match(workflow, /gh api --method GET "repos\/\$GITHUB_REPOSITORY\/pulls"/, workflowPath + " must use the REST pulls endpoint");
    assert.match(workflow, /-f head="\$GITHUB_REPOSITORY_OWNER:\$branch"/, workflowPath + " must select the exact automation branch");
    assert.match(workflow, /-f base=main/, workflowPath + " must limit discovery to main-targeted PRs");
    assert.match(workflow, /existing_pr="\$\(find_existing_export_pr\)"/, workflowPath + " must use the REST lookup before creating a PR");
    assert.doesNotMatch(workflow, /^\s+::(?:warning|error)::/m, workflowPath + " must emit workflow annotations through a shell command, not execute annotation syntax as a command");
    assert.match(workflow, /(?:elif|if) gh pr create[\s\S]*?existing_pr="\$\(find_existing_export_pr\)"[\s\S]*?gh pr edit/, workflowPath + " must reconcile the race when a PR appears during creation");
  }
});


test("publisher PR creation failures fail closed when the race lookup finds no matching PR", () => {
  const publisherWorkflows = [
    ".github/workflows/build-linear-algebra.yml",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/workflows/build-probability.yml",
    ".github/workflows/test-metallurgy.yml",
    ".github/workflows/publish-static-export.yml",
  ];
  for (const workflowPath of publisherWorkflows) {
    const workflow = readFileSync(workflowPath, "utf8");
    const createAttempt = workflow.lastIndexOf("elif gh pr create");
    assert.notEqual(createAttempt, -1, workflowPath + " must attempt PR creation after exact-branch lookup");
    const recovery = workflow.slice(createAttempt);
    assert.match(
      recovery,
      /else\s+echo ["']::error::Generated export branch was pushed, but PR creation failed and no matching open PR exists\.[^\n]*\n\s+exit 1\s+fi\s+fi/,
      workflowPath + " must fail visibly if PR creation fails and no race-created PR can be recovered",
    );
  }
});
