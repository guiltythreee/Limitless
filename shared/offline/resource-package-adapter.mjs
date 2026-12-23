const DEFAULT_LIMITS = Object.freeze({ maxResourceBytes: 64 * 1024 * 1024, maxPackageBytes: 256 * 1024 * 1024 });

function offlineError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function validateManifest(manifest, limits) {
  if (!manifest || typeof manifest !== "object" || !Array.isArray(manifest.resources) || manifest.resources.length === 0) {
    throw offlineError("invalid-manifest", "Offline package manifest must contain a non-empty resources array");
  }
  const paths = new Set();
  let declaredBytes = 0;
  const resources = manifest.resources.map((resource, index) => {
    if (!resource || typeof resource !== "object") throw offlineError("invalid-resource", "Invalid offline resource at index " + index);
    const { path, url, sha256, bytes } = resource;
    if (typeof path !== "string" || !path.trim() || path.startsWith("/") || path.includes("\\") ||
        path.split("/").some(segment => !segment || segment === "." || segment === "..")) {
      throw offlineError("invalid-resource-path", "Offline resource paths must be normalized relative paths");
    }
    if (paths.has(path)) throw offlineError("duplicate-resource-path", "Duplicate offline resource path: " + path);
    paths.add(path);
    if (typeof url !== "string" || !url.trim()) throw offlineError("invalid-resource-url", "Offline resource URL is required");
    let parsedUrl;
    try { parsedUrl = new URL(url); } catch { throw offlineError("invalid-resource-url", "Offline resource URLs must be absolute HTTPS URLs"); }
    if (parsedUrl.protocol !== "https:" || parsedUrl.username || parsedUrl.password) {
      throw offlineError("invalid-resource-url", "Offline resource URLs must use HTTPS and must not embed credentials");
    }
    if (!/^[a-f0-9]{64}$/i.test(sha256 ?? "")) throw offlineError("invalid-resource-digest", "Offline resource requires a SHA-256 digest");
    if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes > limits.maxResourceBytes) {
      throw offlineError("resource-size-limit", "Offline resource has an invalid or excessive declared size");
    }
    declaredBytes += bytes;
    if (!Number.isSafeInteger(declaredBytes) || declaredBytes > limits.maxPackageBytes) {
      throw offlineError("package-size-limit", "Offline package exceeds the configured size limit");
    }
    return Object.freeze({ path, url, sha256: sha256.toLowerCase(), bytes });
  });
  return Object.freeze({ ...manifest, resources: Object.freeze(resources), declaredBytes });
}


async function readResponseBytes(response, maxBytes, signal) {
  if (response.body?.getReader) {
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    try {
      while (true) {
        if (signal?.aborted) throw offlineError("install-aborted", "Offline package installation was cancelled");
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = value instanceof Uint8Array ? value : new Uint8Array(value);
        total += chunk.byteLength;
        if (total > maxBytes) {
          await reader.cancel("resource exceeds configured size limit");
          throw offlineError("resource-size-limit", "Downloaded resource exceeds the configured size limit");
        }
        chunks.push(chunk);
      }
    } catch (error) {
      try { await reader.cancel(error); } catch { /* Stream may already be closed. */ }
      throw error;
    } finally {
      reader.releaseLock?.();
    }
    const output = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      output.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return output;
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength > maxBytes) {
    throw offlineError("resource-size-limit", "Downloaded resource exceeds the configured size limit");
  }
  return bytes;
}

async function sha256(bytes, cryptoProvider) {
  if (!cryptoProvider?.subtle?.digest) {
    throw offlineError("crypto-unavailable", "Web Crypto SHA-256 is unavailable");
  }
  const digest = await cryptoProvider.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, "0")).join("");
}

function assertStorage(storage) {
  const methods = ["getInstalled", "createStage", "writeStage", "readStage", "activateStage", "rollbackStage", "discardStage", "removeInstalled"];
  for (const method of methods) {
    if (typeof storage?.[method] !== "function") throw new TypeError("resource package storage must implement " + method + "()");
  }
}

/**
 * Builds a capability adapter over feature-owned storage. The adapter verifies
 * every resource against a trusted manifest before the manager can activate it.
 * Storage implementations remain responsible for atomic swaps and persistence.
 */
export function createResourcePackageAdapter({
  storage,
  getManifest,
  fetchResource = globalThis.fetch,
  cryptoProvider = globalThis.crypto,
  limits = {},
} = {}) {
  assertStorage(storage);
  if (typeof getManifest !== "function") throw new TypeError("getManifest() is required");
  if (typeof fetchResource !== "function") throw new TypeError("fetchResource() is required");
  const effectiveLimits = Object.freeze({ ...DEFAULT_LIMITS, ...limits });
  if (!Number.isSafeInteger(effectiveLimits.maxResourceBytes) || effectiveLimits.maxResourceBytes < 0 ||
      !Number.isSafeInteger(effectiveLimits.maxPackageBytes) || effectiveLimits.maxPackageBytes < 0) {
    throw new TypeError("resource package limits must be non-negative safe integers");
  }

  return Object.freeze({
    getInstalled({ descriptor }) {
      return storage.getInstalled({ capabilityId: descriptor.id });
    },

    async install({ descriptor, signal, onProgress }) {
      let stage = null;
      try {
        if (signal?.aborted) throw offlineError("install-aborted", "Offline package installation was cancelled");
        const rawManifest = await getManifest({ descriptor, signal });
        const manifest = validateManifest(rawManifest, effectiveLimits);
        if (manifest.version !== descriptor.version) {
          throw offlineError("manifest-version-mismatch", "Offline package manifest version does not match the registered capability");
        }
        stage = await storage.createStage({ capabilityId: descriptor.id, version: descriptor.version, manifest });
        if (!stage?.id) throw offlineError("stage-unavailable", "Feature storage did not create a staging area");
        let loaded = 0;
        for (const resource of manifest.resources) {
          if (signal?.aborted) throw offlineError("install-aborted", "Offline package installation was cancelled");
          const response = await fetchResource(resource.url, { signal });
          if (!response?.ok) throw offlineError("resource-download-failed", "Could not download offline resource: " + resource.path);
          const bytes = await readResponseBytes(response, Math.min(resource.bytes, effectiveLimits.maxResourceBytes), signal);
          if (bytes.byteLength !== resource.bytes) {
            throw offlineError("resource-size-mismatch", "Downloaded resource size does not match its manifest: " + resource.path);
          }
          const actualDigest = await sha256(bytes, cryptoProvider);
          if (actualDigest !== resource.sha256) {
            throw offlineError("resource-integrity-failed", "SHA-256 verification failed for offline resource: " + resource.path);
          }
          await storage.writeStage({ stage, path: resource.path, bytes, metadata: resource });
          loaded += bytes.byteLength;
          if (typeof onProgress === "function") {
            onProgress({ loaded, total: manifest.declaredBytes, completedResources: manifest.resources.indexOf(resource) + 1, totalResources: manifest.resources.length });
          }
        }
        return Object.freeze({ stageId: stage.id, version: descriptor.version, manifest, resourceCount: manifest.resources.length, totalBytes: loaded });
      } catch (error) {
        if (stage?.id) {
          try { await storage.discardStage({ stage, reason: error }); }
          catch (cleanupError) {
            throw offlineError("stage-cleanup-failed", "Offline package failed and its incomplete staging area could not be removed: " + cleanupError.message);
          }
        }
        throw error;
      }
    },

    async verify({ candidate }) {
      if (!candidate?.stageId || !candidate.manifest?.resources) return false;
      for (const resource of candidate.manifest.resources) {
        const bytes = await storage.readStage({ stageId: candidate.stageId, path: resource.path });
        if (!(bytes instanceof Uint8Array) && !(bytes instanceof ArrayBuffer)) return false;
        const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
        if (view.byteLength !== resource.bytes || await sha256(view, cryptoProvider) !== resource.sha256) return false;
      }
      return true;
    },

    async activate({ descriptor, candidate, previous }) {
      return storage.activateStage({ capabilityId: descriptor.id, stageId: candidate.stageId, version: candidate.version, previous });
    },

    rollback({ descriptor, previous, candidate, error }) {
      return storage.rollbackStage({ capabilityId: descriptor.id, stageId: candidate?.stageId, previous, error });
    },

    remove({ descriptor }) {
      return storage.removeInstalled({ capabilityId: descriptor.id });
    },
  });
}
