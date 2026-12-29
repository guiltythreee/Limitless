(function () {
  "use strict";
  const { project, normalise } = window.LimitlessCppCourse;
  const $ = id => document.getElementById(id);
  const KEY = "limitless.cppcourse.v1." + project.id;
  const code = $("code"), run = $("run"), status = $("status"), results = $("results");

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function save(patch) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...load(), ...patch }));
      return true;
    } catch { return false; }
  }

  $("title").textContent = project.title;
  $("io-input").textContent = project.input;
  $("io-output").textContent = project.output;
  $("sample-in").textContent = project.cases[0].stdin;
  $("sample-out").textContent = project.cases[0].expected;
  code.value = load().code || project.starter;
  if (load().passed) status.textContent = "You have passed this project before.";

  code.addEventListener("input", () => {
    if (!save({ code: code.value })) status.textContent = "Your code cannot be saved in this browser. Keep a copy.";
  });
  $("reset").addEventListener("click", () => {
    if (!confirm("Replace your code with the starting code?")) return;
    code.value = project.starter;
    save({ code: code.value });
  });

  function row(text, detail) {
    const item = document.createElement("li");
    item.textContent = text;
    if (detail) {
      const pre = document.createElement("pre");
      pre.textContent = detail;
      item.append(pre);
    }
    results.append(item);
  }

  run.addEventListener("click", async () => {
    const context = { language: "cpp17", sourceCode: code.value, limits: { maxOutputChars: 10000 } };
    const provider = window.LimitlessCodeforcesExecution.selectProvider(context);
    if (!provider) {
      status.textContent = "Download the compiler first, using the button above the editor.";
      return;
    }
    run.disabled = true;
    results.replaceChildren();
    let passed = 0;
    try {
      for (const [index, test] of project.cases.entries()) {
        status.textContent = "Running check " + (index + 1) + " of " + project.cases.length + "…";
        const out = await provider.execute({ ...context, stdin: test.stdin });
        if (out.status === "Compilation Error") {
          row("Your code did not compile.", out.compileOutput);
          break;
        }
        const ok = out.ok && normalise(out.stdout) === normalise(test.expected);
        if (ok) passed++;
        row((ok ? "✓ " : "✗ ") + "Check " + (index + 1) + " · input " + test.stdin,
          ok ? "" : "Expected:\n" + test.expected + "\n\nYour output:\n" + (out.stdout || "(nothing)") +
            (out.ok ? "" : "\n" + out.status + "\n" + out.stderr));
      }
      const all = passed === project.cases.length;
      if (all) save({ passed: true });
      status.textContent = all ? "All checks passed." : passed + " of " + project.cases.length + " checks passed.";
    } catch (error) {
      status.textContent = "Could not run your code: " + error.message;
    } finally {
      run.disabled = false;
    }
  });

  // The offline worker serves the downloaded compiler to pages in this folder.
  navigator.serviceWorker?.register("../codeforces-offline-sw.js", { scope: "../" }).catch(() => {});
})();
