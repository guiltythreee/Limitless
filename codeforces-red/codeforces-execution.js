(function (root) {
  "use strict";

  // Code runs only through providers on this device (codeforces-local-compiler.js).
  const providers = [];

  function registerProvider(provider) {
    if (!provider || typeof provider.id !== "string" || !provider.id.trim()
      || typeof provider.canExecute !== "function" || typeof provider.execute !== "function") {
      throw new TypeError("An execution provider requires a stable id, canExecute(context), and execute(context).");
    }
    const normalized = Object.freeze({
      ...provider,
      label: typeof provider.label === "string" && provider.label.trim() ? provider.label : provider.id,
      priority: Number.isFinite(provider.priority) ? provider.priority : 50,
      requiresNetwork: provider.requiresNetwork !== false
    });
    const existing = providers.findIndex((item) => item.id === normalized.id);
    if (existing >= 0) providers.splice(existing, 1, normalized);
    else providers.push(normalized);
    providers.sort((left, right) => Number(left.priority) - Number(right.priority));
    root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
    return () => {
      const index = providers.findIndex((item) => item === normalized);
      if (index >= 0) {
        providers.splice(index, 1);
        root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
      }
    };
  }

  function selectProvider(context) {
    for (const provider of providers) {
      try {
        if (provider.canExecute(context) === true) return provider;
      } catch {
        // A capability probe must not prevent another provider from being considered.
      }
    }
    return null;
  }

  root.LimitlessCodeforcesExecution = Object.freeze({
    registerProvider,
    selectProvider,
    getProviders: () => providers.map(({ id, label, priority }) => ({ id, label, priority }))
  });
})(window);
