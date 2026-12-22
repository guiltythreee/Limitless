import { realpath, stat } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";

const nonEmpty = value => typeof value === "string" && value.trim().length > 0;
const allowedVisualExtensions = new Set([".svg",".png",".jpg",".jpeg",".webp",".gif",".avif",".pdf"]);
const isWithinRoot = (root,target) => {
  const rel = relative(root,target);
  return rel === "" || (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep));
};

/**
 * Verify local illustration files referenced by source-owned quality profiles.
 * Local files must remain inside the repository and be non-empty regular
 * files. Remote URL reachability/reference drift is a separate validation mode.
 */
export async function auditCurriculumQualityIllustrationAssets(registrations = [], options = {}) {
  const root = await realpath(options.root ?? process.cwd());
  const realpathImpl = options.realpathImpl ?? realpath;
  const statImpl = options.statImpl ?? stat;
  const findings = [];
  let checkedAssetCount = 0;
  let missingAssetCount = 0;
  let invalidAssetCount = 0;

  const add = (registration,profile,asset,code,message,invalid=false) => {
    const severity = profile?.review?.profileStatus === "approved" ? "error" : "warning";
    if (invalid) invalidAssetCount++;
    else missingAssetCount++;
    findings.push({
      severity,code,
      sectionId:registration?.descriptor?.id ?? null,
      profileId:profile?.profileId ?? null,
      unitId:profile?.unitId ?? null,
      parameterId:"accessibility-representation",
      reference:asset?.assetFilePath ?? asset?.id ?? null,
      message
    });
  };

  for (const registration of Array.isArray(registrations) ? registrations : []) {
    for (const profile of Array.isArray(registration?.curriculumQualityProfiles) ? registration.curriculumQualityProfiles : []) {
      for (const topic of Array.isArray(profile?.topicEvidence) ? profile.topicEvidence : []) {
        for (const concept of Array.isArray(topic?.concepts) ? topic.concepts : []) {
          const assets = Array.isArray(concept?.illustration?.assets) ? concept.illustration.assets : [];
          for (const asset of assets) {
            if (!nonEmpty(asset?.assetFilePath)) continue;
            checkedAssetCount++;
            const normalized = asset.assetFilePath.replaceAll("\\","/");
            const segments = normalized.split("/");
            if (isAbsolute(asset.assetFilePath) || normalized.startsWith("/")
              || /^[a-z]:\//i.test(normalized) || segments.includes("..") || segments.includes("")) {
              add(registration,profile,asset,"curriculum-quality-illustration-file-path-invalid",
                "Local illustration path must be repository-relative without traversal or empty segments.",true);
              continue;
            }
            if (!allowedVisualExtensions.has(extname(normalized).toLowerCase())) {
              add(registration,profile,asset,"curriculum-quality-illustration-file-type-invalid",
                "Local illustration must use SVG, PNG, JPEG, WebP, GIF, AVIF or PDF.",true);
              continue;
            }
            const target = resolve(root,normalized);
            if (!isWithinRoot(root,target)) {
              add(registration,profile,asset,"curriculum-quality-illustration-file-outside-repository",
                "Local illustration resolves outside the repository root.",true);
              continue;
            }
            let actualPath;
            try { actualPath = await realpathImpl(target); }
            catch {
              add(registration,profile,asset,"curriculum-quality-illustration-file-missing",
                "Referenced local illustration file does not exist at the declared path.");
              continue;
            }
            if (!isWithinRoot(root,actualPath)) {
              add(registration,profile,asset,"curriculum-quality-illustration-symlink-escape",
                "Local illustration resolves through a symlink outside the repository.",true);
              continue;
            }
            let metadata;
            try { metadata = await statImpl(actualPath); }
            catch {
              add(registration,profile,asset,"curriculum-quality-illustration-file-unreadable",
                "Referenced local illustration cannot be inspected by the CI runner.");
              continue;
            }
            if (!metadata.isFile()) add(registration,profile,asset,"curriculum-quality-illustration-not-a-file",
              "Local illustration path must resolve to a regular file.",true);
            else if (metadata.size <= 0) add(registration,profile,asset,"curriculum-quality-illustration-file-empty",
              "Local illustration file exists but is empty.",true);
          }
        }
      }
    }
  }

  findings.sort((a,b)=>a.severity.localeCompare(b.severity)||a.code.localeCompare(b.code)
    ||String(a.reference??"").localeCompare(String(b.reference??"")));
  return {
    findings,
    summary:{
      checkedAssetCount,missingAssetCount,invalidAssetCount,
      errorCount:findings.filter(item=>item.severity==="error").length,
      warningCount:findings.filter(item=>item.severity==="warning").length
    }
  };
}
