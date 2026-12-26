// Learner journey: download the compiler once, go offline, run and stress test.
// Needs the site served at LIMITLESS_AUDIT_BASE_URL and the runtime assets prepared.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => console.log("[page]", message.text().slice(0, 300)));
context.on("requestfailed", request => console.log("[request failed]", request.url(), request.failure()?.errorText));
// Never hang a CI job: unbounded page promises are covered by this watchdog.
let step = "open workspace";
// Same hermetic KaTeX stand-in as the practice audit, so the service worker
// install does not depend on a third-party CDN during this check.
await context.route("https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/**", route => {
  const path = new URL(route.request().url()).pathname;
  const css = path.endsWith(".css");
  return route.fulfill({
    status: 200, headers: { "Access-Control-Allow-Origin": "*" },
    contentType: css ? "text/css" : path.endsWith(".js") ? "application/javascript" : "font/woff2",
    body: css ? "@font-face{font-family:KaTeX_Main;src:url(fonts/KaTeX_Main-Regular.woff2)}" : ""
  });
});
const watchdog = setTimeout(() => {
  console.error("Timed out during: " + step);
  process.exit(1);
}, 240000);
const program = body => "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ " + body + " }\n";
const sum = program("int n; cin>>n; long long s=0,x; while(n--){cin>>x;s+=x;} cout<<s<<'\\n';");
const wrong = program("int n; cin>>n; long long s=0,x; while(n--){cin>>x;if(x>0)s+=x;} cout<<s<<'\\n';");

try {
  await page.goto(base + "/codeforces-red/workspace.html", { waitUntil: "domcontentloaded" });
  step = "service worker install";
  const state = await page.evaluate(() => Promise.race([
    navigator.serviceWorker.ready.then(() => "ready"),
    new Promise(resolve => setTimeout(async () => {
      const list = await navigator.serviceWorker.getRegistrations();
      resolve(JSON.stringify(list.map(r => ({ scope: r.scope, installing: r.installing?.state,
        waiting: r.waiting?.state, active: r.active?.state }))) + " status=" +
        document.getElementById("cf-offline-status")?.textContent);
    }, 45000))
  ]));
  assert.equal(state, "ready", "The workspace service worker did not become ready: " + state);
  console.log("PASS service worker ready");
  step = "download";
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.LimitlessCodeforcesLocalCompiler && navigator.serviceWorker.controller);
  await page.evaluate(() => { document.getElementById("cf-practice-workspace").hidden = false; });
  await page.getByRole("button", { name: "Download compiler" }).click();
  await page.getByRole("button", { name: "Remove compiler" }).waitFor({ timeout: 120000 });
  console.log("PASS download");
  step = "offline run";

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.LimitlessCodeforcesExecution
    ?.selectProvider({ language: "cpp17" })?.id === "local-clang", null, { timeout: 30000 });
  console.log("PASS offline reload selects the local compiler");

  const results = await page.evaluate(async ({ sum, wrong }) => {
    const provider = window.LimitlessCodeforcesExecution.selectProvider({ language: "cpp17" });
    const run = (sourceCode, stdin = "") => provider.execute({ sourceCode, stdin, language: "cpp17" });
    const generateInput = ({ randomInt }) => {
      const n = randomInt(1, 8);
      return n + "\n" + Array.from({ length: n }, () => randomInt(-9, 9)).join(" ") + "\n";
    };
    const stress = candidateSource => window.LimitlessCodeforcesStress.runDifferentialStress({
      provider, generateInput, candidateSource, referenceSource: sum, seed: 7, maxIterations: 40
    });
    return {
      ok: await run(sum, "3\n1 2 3\n"),
      broken: await run("int main( {"),
      crash: await run("#include <cstdlib>\nint main(){ std::abort(); }"),
      same: await stress(sum),
      differs: await stress(wrong),
      gnu: await run("#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n#ifdef ONLINE_JUDGE\ncout<<__gcd(12,18)<<' '<<__lg(10);\n#endif\n}\n"),
      deep: await run("int d(int n){volatile int x[8];x[0]=n;return n?d(n-1)+x[0]:0;}\nint main(){volatile int n=2000000;return d(n)==1;}\n"),
      after: await run(sum, "1\n5\n")
    };
  }, { sum, wrong });

  assert.equal(results.ok.status, "Accepted"); assert.equal(results.ok.stdout, "6\n");
  assert.equal(results.broken.status, "Compilation Error"); assert.match(results.broken.compileOutput, /error/);
  assert.doesNotMatch(results.broken.compileOutput, /GCC-only library/, "an ordinary compile error must not be blamed on a GCC-only library");
  assert.equal(results.crash.status, "Runtime Error");
  assert.equal(results.same.status, "passed", JSON.stringify(results.same));
  assert.equal(results.same.iterationsCompleted, 40);
  assert.equal(results.differs.status, "mismatch", JSON.stringify(results.differs));
  assert.equal(results.after.stdout, "5\n");
  assert.equal(results.gnu.stdout, "6 3", results.gnu.compileOutput);
  assert.equal(results.deep.status, "Runtime Error");
  assert.match(results.deep.stderr, /Recursion went deeper/);
  console.log("PASS offline run, compile error, crash");
  console.log("PASS offline stress: 40 matching cases in " + results.same.elapsedMs + " ms; wrong solution caught at case " + (results.differs.iteration + 1));

  // The same journey through the buttons the learner sees, on a saved problem.
  await page.evaluate(() => window.LimitlessCodeforcesPractice.openOffline({
    version: 1, problem: { contestId: 1, index: "A", name: "Sum", tags: [] },
    samples: [{ input: "3\n1 2 3\n", output: "6\n" }],
    statementHtml: '<div class="problem-statement"><p>Print the sum.</p></div>'
  }));
  await page.locator("#cf-practice-code").fill(wrong);
  await page.locator("#cf-practice-run").click();
  await page.getByText("All 1 sample tests passed").waitFor({ timeout: 120000 });
  await page.locator("#cf-stress-workbench > summary").click();
  await page.locator("#cf-stress-reference").fill(sum);
  await page.locator("#cf-stress-workbench summary", { hasText: "Settings" }).click();
  await page.locator("#cf-stress-min-value").fill("-9");
  await page.locator("#cf-stress-max-value").fill("9");
  await page.locator("#cf-stress-run").click();
  await page.getByText("First mismatch").first().waitFor({ timeout: 120000 });
  console.log("PASS offline sample run and stress buttons");

  await page.evaluate(() => { document.getElementById("cf-practice-workspace").hidden = false; });
  await page.getByRole("button", { name: "Remove compiler" }).click();
  await page.getByRole("button", { name: "Download compiler" }).waitFor();
  assert.notEqual(await page.evaluate(() => window.LimitlessCodeforcesExecution.selectProvider({ language: "cpp17" })?.id), "local-clang");
  console.log("PASS remove");
  assert.deepEqual(errors, []);
} finally {
  clearTimeout(watchdog);
  await browser.close();
}
