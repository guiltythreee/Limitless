import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const REPO_TREE = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/tree\/([0-9a-f]{40})\/?$/i;
const REPO_BLOB = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([0-9a-f]{40})\/(.+)$/i;
const FIELDS = ["Artifact", "Compatibility", "Behavior", "Corroboration", "Rights"];

export function extractReuseSection(body) {
  const lines = String(body ?? "").split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Reuse Decision(?:\s+Record)?\s*$/i.test(line.trim()));
  if (start < 0) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i].trim())) { end = i; break; }
  }
  return lines.slice(start + 1, end).join("\n");
}

function externalDeclaration(section) {
  const lines = section.split(/\r?\n/);
  const normalizeHeading = (line) => line.trim().replace(/\*\*/g, "");
  const index = lines.findIndex((line) => /^External candidates:\s*/i.test(normalizeHeading(line)));
  if (index < 0) return { declared: false, value: "" };
  const first = normalizeHeading(lines[index]).replace(/^External candidates:\s*/i, "");
  const rest = [];
  for (let i = index + 1; i < lines.length; i += 1) {
    if (/^\s*\*\*?(?:Scope|Evidence|Architecture reuse|Decision|Tests|Verification|Next):/i.test(lines[i])) break;
    rest.push(lines[i]);
  }
  return { declared: true, value: [first, ...rest].join("\n").trim() };
}

export function parseExternalCandidateReceipts(section) {
  const declaration = externalDeclaration(section);
  if (!declaration.declared) return { declared: false, localOnly: false, candidates: [] };
  const localOnly = /^(?:none|n\/a|not warranted|local(?:-only)?(?: reuse)?)(?:\b|\s|[—-])/i.test(declaration.value);
  const hasCandidateReceipts = /^\s*###\s+External candidate:/im.test(declaration.value);
  if (localOnly && hasCandidateReceipts) {
    return {
      declared: true,
      localOnly: false,
      candidates: [],
      error: "A local-only declaration cannot be combined with external candidate receipt blocks.",
    };
  }
  if (localOnly) return { declared: true, localOnly: true, candidates: [] };

  const lines = declaration.value.split(/\r?\n/);
  const starts = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (/^\s*###\s+External candidate:/i.test(lines[i])) starts.push(i);
  }
  if (starts.length === 0) {
    return { declared: true, localOnly: false, candidates: [], error: "External candidates are declared, but no '### External candidate:' receipt blocks were provided." };
  }
  if (starts.length > 3) {
    return { declared: true, localOnly: false, candidates: [], error: `The reuse skill permits screening at most 3 external candidates; found ${starts.length}.` };
  }

  const candidates = starts.map((start, index) => {
    const end = starts[index + 1] ?? lines.length;
    const block = lines.slice(start, end);
    const identity = block[0].replace(/^\s*###\s+External candidate:\s*/i, "").trim();
    const fields = {};
    for (const field of FIELDS) {
      const line = block.find((entry) => new RegExp(`^\\s*[-*]\\s*${field}:\\s*`, "i").test(entry));
      if (line) fields[field] = line.replace(new RegExp(`^\\s*[-*]\\s*${field}:\\s*`, "i"), "").trim();
    }
    const statusLine = block.find((entry) => /^\s*[-*]\s*Status:\s*/i.test(entry));
    const status = statusLine?.replace(/^\s*[-*]\s*Status:\s*/i, "").trim().toLowerCase() ?? "selected";
    return { identity, fields, status };
  });
  return { declared: true, localOnly: false, candidates };
}

function parseIdentity(identity) {
  const match = identity.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)@([0-9a-f]{40})$/i);
  return match ? { owner: match[1], repo: match[2], sha: match[3].toLowerCase() } : null;
}

function parseBlobUrl(value) {
  const match = String(value ?? "").match(REPO_BLOB);
  return match ? { owner: match[1], repo: match[2], sha: match[3].toLowerCase(), path: match[4] } : null;
}

export async function verifyExternalReuseEvidence(section, options = {}) {
  const parsed = parseExternalCandidateReceipts(section);
  const errors = [];
  const warnings = [];
  if (!parsed.declared) {
    warnings.push("Legacy PR: no External candidates declaration; no external adoption receipt was checked.");
    return { valid: true, errors, warnings, checked: 0 };
  }
  if (parsed.localOnly) return { valid: true, errors, warnings: ["Local/platform reuse declared; no external source fetch required."], checked: 0 };
  if (parsed.error) return { valid: false, errors: [parsed.error], warnings, checked: 0 };

  const fetchImpl = options.fetchImpl ?? fetch;
  const token = options.token ?? process.env.GITHUB_TOKEN;
  let checked = 0;

  for (const candidate of parsed.candidates) {
    if (!["selected", "rejected", "unverified"].includes(candidate.status)) {
      errors.push(`Candidate ${candidate.identity} has unsupported Status '${candidate.status}'.`);
      continue;
    }
    if (candidate.status === "unverified") {
      warnings.push(`Candidate ${candidate.identity} is explicitly unverified and cannot be selected for adoption.`);
      continue;
    }
    const identity = parseIdentity(candidate.identity);
    if (!identity) {
      errors.push(`Candidate identity must be owner/repo@<40-character immutable commit SHA>: ${candidate.identity}`);
      continue;
    }

    const artifact = String(candidate.fields.Artifact ?? "").match(/https:\/\/github\.com\/[^\s)>]+/i)?.[0];
    const tree = artifact?.match(REPO_TREE);
    if (!tree || tree[1].toLowerCase() !== identity.owner.toLowerCase() || tree[2].toLowerCase() !== identity.repo.toLowerCase() || tree[3].toLowerCase() !== identity.sha) {
      errors.push(`Candidate ${candidate.identity} Artifact must link to that repository's tree at the same pinned commit.`);
      continue;
    }

    const sourceUrls = {};
    for (const field of FIELDS.slice(1)) {
      const value = candidate.fields[field] ?? "";
      const url = value.match(/https:\/\/github\.com\/[^\s)>]+/i)?.[0];
      const blob = parseBlobUrl(url);
      if (!blob || blob.owner.toLowerCase() !== identity.owner.toLowerCase() || blob.repo.toLowerCase() !== identity.repo.toLowerCase() || blob.sha !== identity.sha) {
        errors.push(`Candidate ${candidate.identity} ${field} must link to a file in the same repository at the same pinned commit.`);
      } else {
        sourceUrls[field] = blob;
      }
    }
    if (FIELDS.slice(1).some((field) => !sourceUrls[field])) continue;

    const apiHeaders = { Accept: "application/vnd.github+json" };
    if (token) apiHeaders.Authorization = `Bearer ${token}`;
    try {
      const signal = AbortSignal.timeout(15000);
      const apiRequestOptions = { headers: apiHeaders, signal };
      const rawRequestOptions = { headers: { Accept: "text/plain" }, signal };
      const commitResponse = await fetchImpl(`https://api.github.com/repos/${identity.owner}/${identity.repo}/commits/${identity.sha}`, apiRequestOptions);
      if (!commitResponse.ok) {
        errors.push(`Candidate ${candidate.identity} pinned commit could not be resolved (HTTP ${commitResponse.status}).`);
        continue;
      }
      const commit = await commitResponse.json();
      if (String(commit.sha ?? "").toLowerCase() !== identity.sha) {
        errors.push(`Candidate ${candidate.identity} resolved to a different commit SHA.`);
        continue;
      }
      for (const [field, source] of Object.entries(sourceUrls)) {
        const rawUrl = `https://raw.githubusercontent.com/${source.owner}/${source.repo}/${source.sha}/${source.path}`;
        const response = await fetchImpl(rawUrl, rawRequestOptions);
        if (!response.ok) errors.push(`Candidate ${candidate.identity} ${field} source file could not be fetched at the pinned revision (HTTP ${response.status}): ${source.path}`);
        else {
          const text = await response.text();
          if (!text.trim()) errors.push(`Candidate ${candidate.identity} ${field} source file is empty: ${source.path}`);
          else checked += 1;
        }
      }
    } catch (error) {
      errors.push(`Candidate ${candidate.identity} verification request failed: ${error.message}`);
    }
  }
  return { valid: errors.length === 0, errors, warnings, checked };
}

async function main() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) throw new Error("GITHUB_EVENT_PATH is required.");
  const payload = JSON.parse(await readFile(eventPath, "utf8"));
  const section = extractReuseSection(payload.pull_request?.body);
  if (section === null) throw new Error("Missing 'Reuse Decision' section.");
  const result = await verifyExternalReuseEvidence(section);
  for (const warning of result.warnings) console.log(`WARN: ${warning}`);
  if (!result.valid) {
    for (const error of result.errors) console.error(`ERROR: ${error}`);
    process.exitCode = 1;
    return;
  }
  console.log(`External reuse evidence passed structural and pinned-source checks (${result.checked} source files fetched).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
