import { compareStaticAssetCompatibility } from "./static-export-asset-closure.mjs";

const [previousRoot, nextRoot] = process.argv.slice(2);
if (!previousRoot || !nextRoot) {
  console.error("Usage: node scripts/compare-static-export-releases.mjs <previous-release-dir> <next-release-dir>");
  process.exitCode = 2;
} else {
  const result = await compareStaticAssetCompatibility(previousRoot, nextRoot);
  console.log(JSON.stringify(result, null, 2));
  if (!result.compatible) {
    console.error("Static asset sets are not mutually compatible for old-page/new-page version skew.");
    process.exitCode = 1;
  } else {
    console.log("Both releases contain the complete referenced asset closure; shared referenced resource paths have identical bytes.");
  }
}
