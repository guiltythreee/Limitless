#!/usr/bin/env node
"use strict";

const origin = (process.env.PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev").replace(/\/+$/, "");
const url = origin + "/tools/python-lab/";

async function main() {
  const response = await fetch(url, { redirect: "follow" });
  if (!response.ok) {
    throw new Error("Python lab route returned HTTP " + response.status + " at " + url);
  }
  const html = await response.text();
  if (!/jupyter|notebook/i.test(html) || !/<html[\s>]/i.test(html)) {
    throw new Error("Python lab route returned an unexpected document.");
  }
  console.log("PASS: deployed JupyterLite entry route is reachable at " + url);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
