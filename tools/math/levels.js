/* Per-skill level and weak spots, worked out from the saved answer history.
   Pure: nothing is stored, so export and import keep working unchanged. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MathLevels = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var SLOW_RATIO = 1.2;   /* over this share of the target time counts as slow */
  var UP_WINDOW = 5, UP_NEEDED = 4, DOWN_MISSES = 2, RECENT = 6;

  function median(values) {
    var s = values.slice().sort(function (a, b) { return a - b; }), m = Math.floor(s.length / 2);
    return !s.length ? 0 : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function ratioOf(row) {
    var target = Number(row.effectiveTarget || row.target);
    return target > 0 ? Number(row.time) / target : 0;
  }

  /* rows: saved attempts. tiers: ids, easiest first. */
  function evaluate(rows, tiers, defaultTier) {
    var bySkill = Object.create(null);
    (Array.isArray(rows) ? rows : []).map(function (row, order) { return { row: row, order: order }; })
      .filter(function (x) {
        var r = x.row;
        return r && r.primarySkillId && r.independent === true && !(r.hintCount > 0) && (r.r || r.result);
      })
      .sort(function (a, b) { return (a.row.ts || 0) - (b.row.ts || 0) || a.order - b.order; })
      .forEach(function (x) { (bySkill[x.row.primarySkillId] || (bySkill[x.row.primarySkillId] = [])).push(x.row); });

    var out = Object.create(null);
    Object.keys(bySkill).forEach(function (id) {
      var list = bySkill[id], level = -1, window = [];
      list.forEach(function (row) {
        var at = tiers.indexOf(row.adaptiveTierActual || row.t);
        if (at < 0) return;
        if (level < 0) level = at;
        if (at !== level) return; /* only answers at the current level move it */
        var ok = (row.r || row.result) === 'correct';
        window.push({ ok: ok, onTime: ok && ratioOf(row) <= SLOW_RATIO });
        if (window.length > UP_WINDOW) window.shift();
        if (window.filter(function (w) { return !w.ok; }).length >= DOWN_MISSES) {
          if (level > 0) level--;
          window = [];
        } else if (window.length === UP_WINDOW && window.filter(function (w) { return w.onTime; }).length >= UP_NEEDED) {
          if (level < tiers.length - 1) level++;
          window = [];
        }
      });
      if (level < 0) level = Math.max(0, tiers.indexOf(defaultTier));
      var recent = list.slice(-RECENT);
      var right = recent.filter(function (row) { return (row.r || row.result) === 'correct'; });
      out[id] = {
        skillId: id, level: level, tier: tiers[level],
        missed: recent.length - right.length,
        ratio: median(right.map(ratioOf))
      };
    });
    return out;
  }

  /* up to `limit` skills to train: missed or slow, keeping two places for slow ones */
  function weakest(states, limit) {
    var rows = Object.keys(states).map(function (id) { return states[id]; });
    var missed = rows.filter(function (s) { return s.missed; })
      .sort(function (a, b) { return b.missed - a.missed || b.ratio - a.ratio; });
    var slow = rows.filter(function (s) { return !s.missed && s.ratio > SLOW_RATIO; })
      .sort(function (a, b) { return b.ratio - a.ratio; });
    var pick = missed.slice(0, limit - 2).concat(slow.slice(0, 2));
    pick = pick.concat(missed.slice(limit - 2), slow.slice(2)).slice(0, limit);
    if (!pick.length) pick = rows.sort(function (a, b) { return b.ratio - a.ratio; }).slice(0, 3);
    return pick.map(function (s) {
      return { skillId: s.skillId, tier: s.tier, level: s.level,
        why: s.missed ? 'missed' : (s.ratio > SLOW_RATIO ? 'slow' : 'slowest') };
    });
  }

  return Object.freeze({ SLOW_RATIO: SLOW_RATIO, evaluate: evaluate, weakest: weakest });
});
