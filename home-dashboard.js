(function () {
  'use strict';

  var learningIntelligenceModule = null;
  var learningIntelligenceLoading = false;

  function renderLearningIntelligenceUnavailable() {
    var host = document.getElementById('learning-intelligence-content');
    if (!host) return;

    var message = document.createElement('p');
    message.className = 'learning-pulse-error';
    message.setAttribute('role', 'alert');
    message.textContent = 'Learning Pulse could not load. Your saved progress is unchanged, and the other modules remain available.';

    var retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'learning-pulse-retry';
    retry.setAttribute('aria-label', 'Reload the page to retry Learning Pulse');
    retry.textContent = 'Reload to retry';
    retry.addEventListener('click', function () {
      // A full document reload resets the browser module map. This matters
      // when the failed request was a transitive static import: re-importing
      // only the parent module can reuse the browser's cached failed child.
      window.location.reload();
    });

    host.replaceChildren(message, retry);
  }

  function loadLearningIntelligence() {
    if (learningIntelligenceLoading || learningIntelligenceModule) return;
    learningIntelligenceLoading = true;
    import('./home-learning-intelligence.mjs').then(function (module) {
      module.renderLearningIntelligence();
      learningIntelligenceModule = module;
      learningIntelligenceLoading = false;
    }).catch(function () {
      learningIntelligenceLoading = false;
      renderLearningIntelligenceUnavailable();
    });
  }

  function refreshLearningIntelligence() {
    if (!learningIntelligenceModule) return;
    try {
      learningIntelligenceModule.renderLearningIntelligence();
    } catch (_) {
      learningIntelligenceModule = null;
      renderLearningIntelligenceUnavailable();
    }
  }

  loadLearningIntelligence();
  window.addEventListener('focus', refreshLearningIntelligence);
  window.addEventListener('pageshow', refreshLearningIntelligence);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) refreshLearningIntelligence();
  });
})();