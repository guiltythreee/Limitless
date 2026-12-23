(function () {
  "use strict";

  const BUTTON_SELECTOR = "[data-offline-export-button]";
  const HELPER_SELECTOR = "script[data-offline-export-helper]";
  const CONTROL_SELECTOR = "[data-offline-export-controls]";

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function replaceAsync(source, pattern, replacer) {
    return (async function () {
      const matches = Array.from(source.matchAll(pattern));
      const replacements = await Promise.all(matches.map(function (match) {
        return replacer(match);
      }));
      let output = source;
      for (let i = matches.length - 1; i >= 0; i -= 1) {
        const match = matches[i];
        const start = match.index;
        output = output.slice(0, start) + replacements[i] + output.slice(start + match[0].length);
      }
      return output;
    })();
  }

  function blobToDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result)); };
      reader.onerror = function () { reject(new Error("Could not embed a local asset.")); };
      reader.readAsDataURL(blob);
    });
  }

  function allowedResource(url, prefixes) {
    if (url.origin === window.location.origin) return true;
    return url.protocol === "https:" && prefixes.some(function (prefix) {
      return url.href.startsWith(prefix);
    });
  }

  function createBudget(button) {
    const configured = Number.parseInt(button.dataset.offlineExportMaxBytes || "", 10);
    return {
      bytes: 0,
      maxBytes: Number.isFinite(configured) && configured > 0 ? configured : 20 * 1024 * 1024
    };
  }

  function allowedPrefixes(button) {
    return (button.dataset.offlineExportAllowedPrefixes || "")
      .split(",")
      .map(function (value) { return value.trim(); })
      .filter(function (value) {
        return value.startsWith("https://") && value.endsWith("/");
      });
  }

  async function fetchBlob(rawUrl, prefixes, budget) {
    const url = new URL(rawUrl, window.location.href);
    if (!allowedResource(url, prefixes)) {
      throw new Error("An external dependency is not in the pinned offline allowlist: " + url.href);
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Unsupported resource protocol: " + url.protocol);
    }

    const sameOrigin = url.origin === window.location.origin;
    const requestOptions = {
      mode: sameOrigin ? "same-origin" : "cors",
      credentials: sameOrigin ? "same-origin" : "omit",
      cache: "force-cache"
    };
    if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
      requestOptions.signal = AbortSignal.timeout(20_000);
    }
    const response = await fetch(url.href, requestOptions);
    if (!response.ok) {
      throw new Error("Could not retrieve offline dependency (" + response.status + "): " + url.href);
    }
    const finalUrl = new URL(response.url || url.href);
    if (!allowedResource(finalUrl, prefixes)) {
      throw new Error("A dependency redirected outside the pinned offline allowlist: " + finalUrl.href);
    }

    const blob = await response.blob();
    budget.bytes += blob.size;
    if (budget.bytes > budget.maxBytes) {
      throw new Error("The standalone pack exceeds its " + formatBytes(budget.maxBytes) + " size limit.");
    }
    return blob;
  }

  async function fetchText(rawUrl, prefixes, budget) {
    const blob = await fetchBlob(rawUrl, prefixes, budget);
    return blob.text();
  }

  async function inlineCss(css, stylesheetUrl, prefixes, budget, visited, options) {
    const importPattern = /@import\s+(?:url\(\s*)?(['"]?)([^'")\s;]+)\1\s*\)?\s*([^;]*);/gi;
    css = await replaceAsync(css, importPattern, async function (match) {
      const importedUrl = new URL(match[2], stylesheetUrl);
      if (visited.has(importedUrl.href)) return "";
      visited.add(importedUrl.href);
      const importedCss = await fetchText(importedUrl.href, prefixes, budget);
      const resolvedCss = await inlineCss(importedCss, importedUrl.href, prefixes, budget, visited, options);
      const media = (match[3] || "").trim();
      return media ? "@media " + media + " {\n" + resolvedCss + "\n}" : resolvedCss;
    });

    const urlPattern = /url\(\s*(['"]?)(.*?)\1\s*\)/gi;
    css = await replaceAsync(css, urlPattern, async function (match) {
      const raw = match[2].trim();
      if (!raw || /^(?:data:|blob:|#)/i.test(raw)) return match[0];
      const assetUrl = new URL(raw, stylesheetUrl);
      const extension = assetUrl.pathname.toLowerCase().split(".").pop();
      if (options && options.skipLegacyFontFallbacks && (extension === "ttf" || extension === "woff")) {
        const mime = extension === "ttf" ? "font/ttf" : "font/woff";
        return 'url("data:' + mime + ';base64,")';
      }
      try {
        const asset = await fetchBlob(assetUrl.href, prefixes, budget);
        return 'url("' + await blobToDataUrl(asset) + '")';
      } catch (error) {
        const isOptionalLegacyFont = (extension === "ttf" || extension === "woff") &&
          error && /\(404\)/.test(error.message || "");
        if (isOptionalLegacyFont) {
          const mime = extension === "ttf" ? "font/ttf" : "font/woff";
          return 'url("data:' + mime + ';base64,")';
        }
        throw error;
      }
    });
    return css;
  }

  async function inlineStylesheets(clone, prefixes, budget, options) {
    const links = Array.from(clone.querySelectorAll('link[rel~="stylesheet"][href]'));
    for (const link of links) {
      const url = new URL(link.getAttribute("href"), window.location.href);
      const css = await fetchText(url.href, prefixes, budget);
      const resolved = await inlineCss(css, url.href, prefixes, budget, new Set([url.href]), options);
      const style = document.createElement("style");
      if (link.media) style.media = link.media;
      style.textContent = resolved;
      link.replaceWith(style);
    }
  }

  async function inlineInlineStyles(clone, prefixes, budget, options) {
    const blocks = Array.from(clone.querySelectorAll("style"));
    for (const style of blocks) {
      style.textContent = await inlineCss(
        style.textContent || "",
        window.location.href,
        prefixes,
        budget,
        new Set(),
        options
      );
    }

    const attributes = Array.from(clone.querySelectorAll("[style]"));
    for (const element of attributes) {
      const value = element.getAttribute("style") || "";
      element.setAttribute(
        "style",
        await inlineCss(value, window.location.href, prefixes, budget, new Set(), options)
      );
    }

    const icons = Array.from(clone.querySelectorAll('link[rel~="icon"][href]'));
    for (const icon of icons) {
      const url = new URL(icon.getAttribute("href"), window.location.href);
      const blob = await fetchBlob(url.href, prefixes, budget);
      icon.setAttribute("href", await blobToDataUrl(blob));
    }
  }

  async function inlineScripts(clone, prefixes, budget) {
    const deferredScripts = [];
    const scripts = Array.from(clone.querySelectorAll("script[src]"));

    for (const original of scripts) {
      if (original.matches(HELPER_SELECTOR)) {
        original.remove();
        continue;
      }
      if (original.hasAttribute("async")) {
        throw new Error("Async scripts cannot be safely packaged; remove or sequence this dependency first.");
      }
      const type = (original.getAttribute("type") || "").toLowerCase();
      if (type === "module") continue;

      const url = new URL(original.getAttribute("src"), window.location.href);
      const source = await fetchText(url.href, prefixes, budget);
      const inline = document.createElement("script");
      if (type) inline.setAttribute("type", type);
      if (original.hasAttribute("nomodule")) inline.setAttribute("nomodule", "");
      inline.textContent = source;

      if (original.hasAttribute("defer")) {
        original.remove();
        deferredScripts.push(inline);
      } else {
        original.replaceWith(inline);
      }
    }

    const body = clone.querySelector("body");
    if (!body && deferredScripts.length) {
      throw new Error("The page has no body in which to place deferred dependencies.");
    }
    deferredScripts.forEach(function (script) { body.appendChild(script); });
  }

  async function inlineModuleScripts(clone, prefixes, budget) {
    const scripts = Array.from(clone.querySelectorAll('script[type="module"]'));
    for (const original of scripts) {
      if (original.hasAttribute("async")) {
        throw new Error("Async module scripts cannot be safely packaged; remove or sequence this dependency first.");
      }

      const entryUrl = original.hasAttribute("src")
        ? new URL(original.getAttribute("src"), window.location.href)
        : new URL(window.location.href);
      const entrySource = original.hasAttribute("src")
        ? await fetchText(entryUrl.href, prefixes, budget)
        : (original.textContent || "");
      const modules = [];
      const indexes = new Map();
      const visiting = new Set();

      async function addModule(moduleUrl, source) {
        const key = moduleUrl.href;
        if (indexes.has(key)) return indexes.get(key);
        if (visiting.has(key)) {
          throw new Error("Circular module imports cannot be packaged as a standalone file: " + key);
        }
        visiting.add(key);

        if (/\bimport\s*\(/.test(source)) {
          throw new Error("Dynamic module imports need an explicit offline bundle: " + key);
        }
        if (/\bimport\.meta\b/.test(source)) {
          throw new Error("import.meta-based asset paths need an explicit offline bundle: " + key);
        }

        const importPattern = /\b(?:import\s+(?:[^'"]*?\s+from\s+)?|export\s+(?:\*|\{[\s\S]*?\})\s+from\s+)["']([^'"]+)["']/g;
        const matches = Array.from(source.matchAll(importPattern));
        const replacements = [];
        const edges = [];

        for (const match of matches) {
          const specifier = match[1];
          if (!/^(?:\.{1,2}\/|\/)/.test(specifier)) {
            throw new Error("Bare module imports are not supported in standalone exports: " + specifier);
          }
          const dependencyUrl = new URL(specifier, moduleUrl);
          if (dependencyUrl.origin !== window.location.origin || !allowedResource(dependencyUrl, prefixes)) {
            throw new Error("A module import is outside the same-origin offline package: " + dependencyUrl.href);
          }
          const dependencySource = await fetchText(dependencyUrl.href, prefixes, budget);
          const dependencyIndex = await addModule(dependencyUrl, dependencySource);
          const token = "__LIMITLESS_OFFLINE_MODULE_DEP_" + modules.length + "_" + edges.length + "__";
          const specifierOffset = match[0].lastIndexOf(specifier);
          replacements.push({
            start: match.index + specifierOffset,
            end: match.index + specifierOffset + specifier.length,
            token
          });
          edges.push({ token, dependencyIndex });
        }

        let transformed = source;
        for (let index = replacements.length - 1; index >= 0; index -= 1) {
          const replacement = replacements[index];
          transformed = transformed.slice(0, replacement.start) + replacement.token +
            transformed.slice(replacement.end);
        }

        const moduleIndex = modules.length;
        modules.push({ source: transformed, edges });
        indexes.set(key, moduleIndex);
        visiting.delete(key);
        return moduleIndex;
      }

      const rootIndex = await addModule(entryUrl, entrySource);
      const payload = JSON.stringify({ modules, rootIndex }).replace(/</g, "\\u003c");
      const bootstrap = document.createElement("script");
      bootstrap.type = "module";
      bootstrap.textContent =
        "const graph = " + payload + ";\n" +
        "const urls = [];\n" +
        "for (let i = 0; i < graph.modules.length; i += 1) {\n" +
        "  let source = graph.modules[i].source;\n" +
        "  for (const edge of graph.modules[i].edges) {\n" +
        "    const dependencyUrl = urls[edge.dependencyIndex];\n" +
        "    if (!dependencyUrl) throw new Error('Offline module dependency order is invalid.');\n" +
        "    source = source.replace(edge.token, dependencyUrl);\n" +
        "  }\n" +
        "  urls[i] = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));\n" +
        "}\n" +
        "try { await import(urls[graph.rootIndex]); }\n" +
        "finally { urls.forEach((url) => URL.revokeObjectURL(url)); }";
      original.replaceWith(bootstrap);
    }
  }

  async function inlineMedia(clone, prefixes, budget) {
    const nodes = Array.from(clone.querySelectorAll("img[src], source[src], audio[src], video[src], video[poster]"));
    for (const node of nodes) {
      const attribute = node.hasAttribute("src") ? "src" : "poster";
      const raw = node.getAttribute(attribute);
      if (!raw || /^(?:data:|blob:)/i.test(raw)) continue;
      const assetUrl = new URL(raw, window.location.href);
      const blob = await fetchBlob(assetUrl.href, prefixes, budget);
      node.setAttribute(attribute, await blobToDataUrl(blob));
    }
  }

  function makeStandaloneDocument(button, prefixes, budget) {
    return (async function () {
      const clone = document.documentElement.cloneNode(true);
      const title = button.dataset.offlineExportTitle || document.title || "Limitless";
      const notice = button.dataset.offlineExportNotice ||
        "External reading links and navigation back to Limitless require internet. This file does not sync progress.";

      clone.querySelectorAll(CONTROL_SELECTOR).forEach(function (node) { node.remove(); });
      clone.querySelectorAll("[data-offline-export-status]").forEach(function (node) { node.remove(); });
      clone.querySelectorAll(HELPER_SELECTOR).forEach(function (node) { node.remove(); });

      const options = {
        skipLegacyFontFallbacks: button.dataset.offlineExportSkipLegacyFonts === "true"
      };
      await inlineStylesheets(clone, prefixes, budget, options);
      await inlineInlineStyles(clone, prefixes, budget, options);

      // Static server-rendered pages can opt out of the framework runtime.
      // Their HTML and styles are still packaged; scripts and preload hints are removed.
      const skipScripts = button.dataset.offlineExportSkipScripts === "true";
      if (skipScripts) {
        clone.querySelectorAll("script, link[rel~='preload'], link[rel~='modulepreload']").forEach(function (node) {
          node.remove();
        });
      } else {
        await inlineScripts(clone, prefixes, budget);
        await inlineModuleScripts(clone, prefixes, budget);
      }
      await inlineMedia(clone, prefixes, budget);

      clone.querySelectorAll('link[rel~="preconnect"], link[rel="dns-prefetch"]').forEach(function (node) {
        node.remove();
      });

      clone.querySelectorAll("a[href]").forEach(function (anchor) {
        const raw = anchor.getAttribute("href") || "";
        if (raw.startsWith("#") || /^(?:https?:|mailto:|tel:|data:)/i.test(raw)) return;
        try {
          const target = new URL(raw, window.location.href);
          if (target.origin === window.location.origin) {
            anchor.removeAttribute("href");
            anchor.setAttribute("aria-disabled", "true");
            anchor.setAttribute("title", "Navigation back to Limitless requires internet.");
            anchor.classList.add("offline-unavailable-link");
          }
        } catch (_) {}
      });

      const unresolved = clone.querySelectorAll(
        "script[src], link[rel~='stylesheet'][href], img[src], source[src], audio[src], video[src], video[poster], iframe[src]"
      );
      if (unresolved.length) {
        throw new Error("The page still contains " + unresolved.length + " external runtime resource(s) that are not packaged.");
      }

      const head = clone.querySelector("head");
      const body = clone.querySelector("body");
      if (!head || !body) throw new Error("Could not construct a complete standalone HTML document.");

      const titleNode = head.querySelector("title");
      if (titleNode) titleNode.textContent = title + " — Offline copy";

      const meta = document.createElement("meta");
      meta.setAttribute("name", "limitless-offline-copy");
      meta.setAttribute("content", "standalone-html-v1");
      head.appendChild(meta);

      const style = document.createElement("style");
      style.textContent =
        ".offline-export-notice{position:relative;z-index:5;padding:10px 16px;border-bottom:1px solid rgba(120,145,170,.35);background:#101b2b;color:#e8edf5;font:13px/1.5 system-ui,sans-serif}" +
        ".offline-export-notice strong{color:#70e1d5;margin-right:5px}" +
        ".offline-unavailable-link{opacity:.58;cursor:not-allowed;text-decoration:none!important}" +
        ".offline-unavailable-link:focus{outline:2px solid currentColor;outline-offset:2px}" +
        ".offline-export-third-party-notices{margin-top:9px}" +
        ".offline-export-third-party-notices summary{cursor:pointer;color:#b8c7d8}" +
        ".offline-export-third-party-notices h3{font-size:12px;margin:10px 0 4px}" +
        ".offline-export-third-party-notices pre{white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%;font:11px/1.45 ui-monospace,monospace;color:#d2dbe6}";
      head.appendChild(style);

      const banner = document.createElement("aside");
      banner.className = "offline-export-notice";
      banner.setAttribute("role", "note");
      const strong = document.createElement("strong");
      strong.textContent = title + " — standalone offline copy.";
      const detail = document.createElement("span");
      detail.textContent = " " + notice;
      banner.append(strong, detail);
      const thirdPartyNotices = clone.querySelector("template[data-offline-export-third-party-notices]");
      if (thirdPartyNotices) {
        banner.appendChild(thirdPartyNotices.content.cloneNode(true));
        thirdPartyNotices.remove();
      }
      body.insertBefore(banner, body.firstChild);

      return "<!doctype html>\n" + clone.outerHTML;
    })();
  }

  function bindButton(button) {
    const statusId = button.dataset.offlineExportStatusId || "";
    const container = button.closest(CONTROL_SELECTOR);
    const status = (statusId && document.getElementById(statusId)) ||
      (container && container.querySelector("[data-offline-export-status]")) ||
      document.querySelector("[data-offline-export-status]");

    function updateAvailability() {
      const unavailable = !navigator.onLine;
      button.disabled = unavailable || button.dataset.exportBusy === "true";
      if (unavailable && status) {
        status.textContent = "Connect to the internet to prepare the offline copy.";
      } else if (status && status.textContent.startsWith("Connect to the internet")) {
        status.textContent = "";
      }
    }

    button.addEventListener("click", async function () {
      if (!navigator.onLine || button.dataset.exportBusy === "true") {
        updateAvailability();
        return;
      }
      const filename = button.dataset.offlineExportFilename || "Limitless-Offline.html";
      const prefixes = allowedPrefixes(button);
      const budget = createBudget(button);
      button.dataset.exportBusy = "true";
      button.setAttribute("aria-busy", "true");
      button.disabled = true;
      if (status) status.textContent = "Preparing a self-contained offline file…";

      try {
        const html = await makeStandaloneDocument(button, prefixes, budget);
        const blob = new Blob([html], { type: "text/html;charset=utf-8" });
        if (blob.size > budget.maxBytes) {
          throw new Error("The finished file exceeds its " + formatBytes(budget.maxBytes) + " size limit.");
        }
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = filename;
        anchor.hidden = true;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 60_000);
        if (status) {
          status.textContent = "Downloaded " + formatBytes(blob.size) +
            ". Save the file; external reading links still require internet.";
        }
      } catch (error) {
        if (status) {
          status.textContent = "Offline download failed: " +
            (error && error.message ? error.message : "an asset could not be packaged") +
            ". Reconnect and retry.";
        }
      } finally {
        button.dataset.exportBusy = "false";
        button.removeAttribute("aria-busy");
        updateAvailability();
      }
    });

    window.addEventListener("online", updateAvailability);
    window.addEventListener("offline", updateAvailability);
    updateAvailability();
  }

  function bindAll() {
    document.querySelectorAll(BUTTON_SELECTOR).forEach(bindButton);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAll, { once: true });
  } else {
    bindAll();
  }
})();
