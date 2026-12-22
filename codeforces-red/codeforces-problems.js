(function () {
  'use strict';
  const API = 'https://codeforces.com/api/';
  const STORAGE = 'limitless.competition.codeforces-problemset.v2';
  const MISTAKE_STORAGE = 'limitless.competition.codeforces-mistake-tags.v1';
  const MISTAKE_TYPES = [['conceptual','Conceptual error'],['observation','Observation error'],['mathematical','Mathematical error'],['implementation','Implementation error'],['syntax-gap','Syntax gap']];
  // One localStorage record per problem, so the cloud adapter backs each note up as its own
  // row and two devices editing different notes can never overwrite each other.
  const NOTE_PREFIX = 'limitless.competition.codeforces-note.v1.';
  const NOTE_LEGACY_KEY = 'limitless.competition.codeforces-notes.v1';
  const NOTE_MAX = 4000;
  const MAX_PER_RATING = 250;
  const MIN_PER_TOPIC = 6;
  const TOPIC_BALANCE = 0.6;
  const POPULAR_PER_RATING = 40;
  const RECENT_PER_RATING = 30;
  // Contest IDs rise over time. Calculate freshness windows from the latest live problemset response.
  const RECENT_CONTEST_WINDOW = 220;
  const HISTORY_CONTEST_WINDOW = 650;
  const PERSONAL_REPLACEMENT_RATING_MIN = 800;
  const PERSONAL_REPLACEMENT_RATING_MAX = 1000;
  // Canonical Codeforces staples are pinned when present, regardless of age. Current ratings and tags
  // still come from the live API, so these move automatically if Codeforces re-rates a problem.
  const CORE_PROBLEM_KEYS = new Set([
    '4-A', '71-A', '231-A', '282-A', '158-A', '50-A', '263-A', '112-A',
    '236-A', '339-A', '281-A', '791-A', '546-A', '617-A', '734-A', '977-A',
    '96-A', '318-A', '266-A', '110-A',
    '706-B', '1352-C', '279-B', '371-C', '580-B', '455-A', '545-C', '466-C',
    '448-C', '103-B', '1528-A', '1056-D', '2005-C',
    '13-E', '61-E', '840-D', '755-F', '484-E', '580-E', '914-F', '3-D',
    '896-E', '911-G', '1067-C',
    // Long-standing high-solve 800-rated staples that predate the rolling history window.
    '59-A', '41-A', '677-A', '271-A', '116-A', '1030-A', '266-B', '486-A', '467-A', '344-A',
    '200-B', '136-A', '228-A', '61-A', '705-A', '520-A', '469-A', '144-A', '996-A', '443-A', '148-A', '1328-A',
    // Canonical older problems outside the rolling window at the next rating levels.
    '160-A',
    '1-A', '118-A', '69-A', '58-A', '230-A',
    '158-B', '349-A',
    '466-A', '313-B', '456-A',
    '4-C',
    '520-B',
    '20-C',
    // Historical high-solve standards outside the rolling 650-contest window.
    // Keep a small canonical seed at each exact rating; Popular/Recent still
    // fill dynamically from the live Codeforces statistics and contest feed.
    '380-C', '2-B', '432-D', '1366-D', '242-E',
    '1187-E', '474-F', '543-B', '546-E', '525-E',
    '86-D', '52-C', '617-E', '165-E', '570-D',
    '600-E', '438-D', '786-B', '1009-F', '558-E',
    '342-E', '375-D', '865-D', '449-D', '1083-E',
    '868-F', '55-D', '508-D', '1100-F', '1305-F',
    '321-E', '622-F', '896-C', '662-C', '1208-F',
    '383-E', '932-F', '455-D', '1270-G', '906-D',
    '10-D', '613-D', '19-D', '555-E', '1442-D',
    '741-D', '19-E', '364-D',
    '526-F', '739-E',
    '765-F', '855-F',
    '487-E',
    // Earlier rating bands also retain their highest-solve historical standards.
    '492-B', '514-A', '1520-D', '474-B', '433-B',
    '25-A', '230-B', '189-A', '451-B',
    '489-C', '698-A', '1201-C',
    '580-C', '550-A', '276-C',
    '1398-C', '1526-C2', '431-C',
    '486-C', '1406-C', '1336-B', '1093-D',
    '478-C', '161-D', '448-D', '1509-C',
    '5-C', '607-B',
    // Additional highest-solve 900–1100 standards that predate the history floor.
    '405-A', '1374-B', '451-A',
    '122-A', '479-A', '131-A', '339-B', '579-A', '43-A', '500-A',
    '363-B', '368-B',
    // Historical high-solve standards above 3200 that predate the history floor.
    '576-E', '700-E', '1416-F', '1558-F', '906-E',
    '715-E', '1572-F', '1276-F', '794-G', '1630-F',
    '1305-G', '1264-F', '1428-H', '1446-E', '1276-E',
    // More established high-solve standards in the 3000–3200 bands.
    '1019-C', '587-F', '1163-F', '559-E',
    '708-E', '1383-C',
    '553-E', '1017-G', '1517-F', '1209-G2', '1523-G', '1091-H'
  ]);
  const $ = id => document.getElementById(id);
  const state = { problems: [], problemsetResult: null, solved: new Set(), wrong: new Map(), saved: new Set(), mistakeTags: {}, page: 0, pageSize: 40, loaded: false, loading: false, badgeHandle: '', badgeNote: '', shelfMissing: [], notes: {}, openNotes: new Set() };
  // Two separate jobs, kept apart on purpose:
  //   SHELF  - which problems are listed. Anything solved by a FIXED handle in
  //            SHELF_HANDLES (lord_limitless) is swapped out. Problems solved by
  //            unwonted_contriver stay listed and just show the Solved badge. Fetched fresh on every load and Sync;
  //            the last saved copy is only a fallback if the request fails.
  //   BADGES - the Solved / Wrong badges. They follow the handle linked on the page and
  //            are re-fetched every time "Sync with Codeforces" is pressed.
  const SHELF_HANDLES = ['lord_limitless'];
  const SHELF_SNAPSHOT_KEY = 'limitless.competition.codeforces-shelf-snapshot.v1';
  const REPLACEMENT_SNAPSHOT_KEY = 'limitless.competition.codeforces-replacement-snapshot.v1';
  function sameHandle(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  // Badge snapshot: the linked handle's submissions, saved with the handle's name so that
  // it is only reused for that same handle. Sync ignores it and fetches fresh data.
  function readReplacementSnapshot() {
    try {
      const saved = JSON.parse(localStorage.getItem(REPLACEMENT_SNAPSHOT_KEY) || 'null');
      if (!saved || saved.version !== 1 || !Array.isArray(saved.solvedKeys)) return null;
      return {
        handle: typeof saved.handle === 'string' ? saved.handle : '',
        solved: new Set(saved.solvedKeys.filter(key => typeof key === 'string')),
        wrong: new Map(Array.isArray(saved.wrongEntries)
          ? saved.wrongEntries.filter(entry => Array.isArray(entry) && typeof entry[0] === 'string' && Number.isFinite(entry[1]))
          : [])
      };
    } catch (_) { return null; }
  }
  function persistReplacementSnapshot(solved, wrong, handle) {
    try {
      localStorage.setItem(REPLACEMENT_SNAPSHOT_KEY, JSON.stringify({
        version: 1,
        handle: handle,
        capturedAt: new Date().toISOString(),
        solvedKeys: [...solved],
        wrongEntries: [...wrong]
      }));
    } catch (_) {}
  }
  // Shelf snapshot: one saved set of solved problem keys per fixed handle.
  function readShelfSnapshot() {
    const out = {};
    try {
      const saved = JSON.parse(localStorage.getItem(SHELF_SNAPSHOT_KEY) || 'null');
      if (saved && saved.version === 1 && saved.handles && typeof saved.handles === 'object') {
        SHELF_HANDLES.forEach(handle => {
          const keys = saved.handles[handle];
          if (Array.isArray(keys)) out[handle] = new Set(keys.filter(key => typeof key === 'string'));
        });
      }
    } catch (_) {}
    return out;
  }
  function persistShelfSnapshot(byHandle) {
    try {
      const handles = {};
      Object.keys(byHandle).forEach(handle => { handles[handle] = [...byHandle[handle]]; });
      localStorage.setItem(SHELF_SNAPSHOT_KEY, JSON.stringify({ version: 1, capturedAt: new Date().toISOString(), handles }));
    } catch (_) {}
  }
  function linkedHandle() {
    let handle = $('linked-handle') ? $('linked-handle').textContent.trim() : '';
    if (!handle || handle === '—') {
      try { const linked = JSON.parse(localStorage.getItem('limitless.competition.linked-accounts.v1') || '{}'); handle = (linked.codeforcesHandle || '').trim(); } catch (_) {}
    }
    return handle === '—' ? '' : handle;
  }
  const CATEGORIES = {
    'Implementation & Basics':['implementation','brute force','bitmasks','strings'],
    'Mathematics':['math','number theory','combinatorics','probabilities','geometry','matrices'],
    'Greedy & Constructive':['greedy','constructive algorithms','sortings'],
    'Data Structures':['data structures','dsu','trees','binary indexed tree','segment tree','sparse table','two pointers'],
    'Graphs':['dfs and similar','graphs','graph matchings','shortest paths','flows','2-sat'],
    'Dynamic Programming':['dp'],
    'Strings':['strings','string suffix structures'],
    'Search & Techniques':['binary search','meet-in-the-middle','divide and conquer','ternary search','schedules'],
    'Games & Miscellaneous':['games','interactive','chinese remainder theorem','fft','expression parsing','hashing']
  };
  function readSaved() {
    try { const x = JSON.parse(localStorage.getItem(STORAGE) || '{}'); state.saved = new Set(Array.isArray(x.saved) ? x.saved : []); }
    catch (_) { state.saved = new Set(); }
  }
  function persistSaved() { localStorage.setItem(STORAGE, JSON.stringify({ saved:[...state.saved] })); }
  function readMistakeTags() {
    try { const value = JSON.parse(localStorage.getItem(MISTAKE_STORAGE) || '{}'); state.mistakeTags = value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
    catch (_) { state.mistakeTags = {}; }
  }
  function persistMistakeTags() { localStorage.setItem(MISTAKE_STORAGE, JSON.stringify(state.mistakeTags)); }
  function readNotes() {
    // One-time move from the earlier single-record format to one record per problem.
    try {
      const legacy = JSON.parse(localStorage.getItem(NOTE_LEGACY_KEY) || 'null');
      if (legacy && typeof legacy === 'object' && !Array.isArray(legacy)) {
        Object.keys(legacy).forEach(key => {
          if (typeof legacy[key] === 'string' && legacy[key].trim() && localStorage.getItem(NOTE_PREFIX + key) === null) {
            localStorage.setItem(NOTE_PREFIX + key, legacy[key]);
          }
        });
      }
      if (localStorage.getItem(NOTE_LEGACY_KEY) !== null) localStorage.removeItem(NOTE_LEGACY_KEY);
    } catch (_) {}
    const notes = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const name = localStorage.key(i);
        if (!name || !name.startsWith(NOTE_PREFIX)) continue;
        const value = localStorage.getItem(name);
        if (typeof value === 'string' && value.trim()) notes[name.slice(NOTE_PREFIX.length)] = value;
      }
    } catch (_) {}
    state.notes = notes;
  }
  function saveNote(key, text) {
    try {
      if (text.trim()) { state.notes[key] = text; localStorage.setItem(NOTE_PREFIX + key, text); }
      else { delete state.notes[key]; localStorage.removeItem(NOTE_PREFIX + key); }
    } catch (_) {}
  }
  function noteFor(key) { return typeof state.notes[key] === 'string' ? state.notes[key] : ''; }
  function noteLabel(key) { return noteFor(key).trim() ? '✎ Note ●' : '✎ Note'; }
  function noteControls(key) {
    return '<details class="cf-note-editor" data-note-details="' + esc(key) + '"' + (state.openNotes.has(key) ? ' open' : '') +
      '><summary>' + noteLabel(key) + '</summary><div class="cf-note-box"><textarea class="cf-note-text" data-note-key="' + esc(key) +
      '" maxlength="' + NOTE_MAX + '" rows="5" placeholder="Write anything about this problem…" aria-label="Note for this problem">' +
      esc(noteFor(key)) + '</textarea><small>Saved automatically in this browser.</small></div></details>';
  }
  function mistakeTagsFor(key) {
    const values = state.mistakeTags[key];
    return Array.isArray(values) ? values.filter(value => MISTAKE_TYPES.some(([id]) => id === value)) : [];
  }
  function mistakeTagControls(key) {
    const selected = new Set(mistakeTagsFor(key));
    const labels = MISTAKE_TYPES.map(([id, label]) => '<label class="cf-mistake-option"><input type="checkbox" data-mistake-key="' + esc(key) + '" data-mistake="' + id + '"' + (selected.has(id) ? ' checked' : '') + '><span>' + label + '</span></label>').join('');
    return '<details class="cf-mistake-editor"><summary>' + (selected.size ? '⚑ Tags · ' + selected.size : '⚑ Tag') + '</summary><div class="cf-mistake-options">' + labels + '</div></details>';
  }
  function categoriesFor(tags) {
    const lower = (tags || []).map(x => x.toLowerCase());
    const matches = Object.entries(CATEGORIES).filter(([, values]) => lower.some(tag => values.includes(tag))).map(([category]) => category);
    return matches.length ? matches : ['Other'];
  }
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function status(message) { $('cf-problem-status').textContent = message; }
  async function api(method, params, options) {
    const query = new URLSearchParams(params || {}).toString();
    const client = await import('../competition/codeforces-api.mjs');
    const data = await client.requestCodeforcesApi(
      API + method + (query ? '?' + query : ''),
      options && options.signal ? { signal: options.signal } : undefined
    );
    return data.result;
  }
  // `excludedKeys` = problems that must not be on the shelf (solved by the shelf handles).
  function curateProblemset(result, excludedKeys) {
    const excluded = excludedKeys instanceof Set ? excludedKeys : new Set(excludedKeys || []);
    const problems = Array.isArray(result.problems) ? result.problems : [];
    const stats = Array.isArray(result.problemStatistics) ? result.problemStatistics : [];
    // Codeforces returns problem and statistics arrays separately. Join by the public
    // composite identity instead of assuming their array positions always correspond.
    const solvedCounts = new Map();
    stats.forEach(stat => {
      // Some problemset entries have no contestId; retain positional fallback for those.
      if (!stat || stat.contestId == null || typeof stat.index !== 'string') return;
      const key = problemKey(stat);
      const solvedCount = Number(stat.solvedCount);
      if (!Number.isFinite(solvedCount) || solvedCount < 0) return;
      solvedCounts.set(key, Math.max(solvedCounts.get(key) || 0, solvedCount));
    });
    const latestContestIds = problems.reduce((latest, problem) => {
      const id = Number(problem && problem.contestId);
      if (!Number.isInteger(id) || id <= 0) return latest;
      if (id >= 100000) latest.gym = Math.max(latest.gym, id);
      else latest.regular = Math.max(latest.regular, id);
      return latest;
    }, {regular: 0, gym: 0});
    const latestContestId = latestContestIds.regular;
    const latestGymContestId = latestContestIds.gym;
    const recentFloor = Math.max(1, latestContestId - RECENT_CONTEST_WINDOW);
    const historyFloor = Math.max(1, latestContestId - HISTORY_CONTEST_WINDOW);
    // Gym contest IDs occupy a separate 100000+ namespace, so freshness must be
    // measured against their own newest contest rather than mixing the two counters.
    const recentGymFloor = latestGymContestId
      ? Math.max(100000, latestGymContestId - RECENT_CONTEST_WINDOW)
      : Infinity;
    const gymHistoryFloor = latestGymContestId
      ? Math.max(100000, latestGymContestId - HISTORY_CONTEST_WINDOW)
      : Infinity;
    const isRecent = row => {
      const id = Number(row.contestId);
      return Number.isInteger(id) && (id >= 100000 ? id >= recentGymFloor : id >= recentFloor);
    };
    const isCore = row => CORE_PROBLEM_KEYS.has(problemKey(row));
    const buckets = new Map();
    problems.forEach((problem, index) => {
      if (!problem || !Number.isFinite(problem.rating)) return;
      const keyedCount = solvedCounts.get(problemKey(problem));
      const positionalStat = stats[index];
      // Reject any contradictory identity component, even when contestId is omitted.
      // ProblemStatistics.contestId is optional, but its index can still disprove alignment.
      const positionalIndexMismatch =
        typeof positionalStat?.index === 'string' &&
        typeof problem.index === 'string' &&
        positionalStat.index !== problem.index;
      const positionalContestMismatch =
        positionalStat?.contestId != null &&
        problem.contestId != null &&
        Number(positionalStat.contestId) !== Number(problem.contestId);
      const positionalIdentityMatches = !positionalIndexMismatch && !positionalContestMismatch;
      const positionalCount = positionalIdentityMatches
        ? Number(positionalStat && positionalStat.solvedCount) : NaN;
      const solvedCount = keyedCount ?? (Number.isFinite(positionalCount) && positionalCount >= 0 ? positionalCount : 0);
      const row = {...problem, catalogueSolvedCount: solvedCount};
      if (!buckets.has(problem.rating)) buckets.set(problem.rating, []);
      buckets.get(problem.rating).push(row);
    });
    function eligibleRows(rating) {
      return (buckets.get(rating) || []).filter(row => {
        if (isCore(row)) return true;
        const id = Number(row.contestId);
        if (!Number.isInteger(id) || id <= 0) return false;
        return id >= 100000 ? id >= gymHistoryFloor : id >= historyFloor;
      });
    }
    const curated = [];
    [...buckets.keys()].sort((a,b)=>a-b).forEach(rating => {
      curated.push(...selectCuratedRating(eligibleRows(rating), MAX_PER_RATING, isRecent));
    });

    // The existing fixed-handle replacement rule stays exact-rating/exact-tag. Core staples
    // are protected; replacements must also come from the rolling freshness-eligible pool.
    const pools = new Map();
    function poolFor(rating) {
      if (!pools.has(rating)) {
        pools.set(rating, eligibleRows(rating).slice().sort(cataloguePopularityCompare)
          .map(row => ({row, key: problemKey(row), signature: tagsSignature(row.tags)})));
      }
      return pools.get(rating);
    }
    const slots = [];
    curated.forEach((problem, index) => {
      if (problem.rating >= PERSONAL_REPLACEMENT_RATING_MIN &&
          problem.rating <= PERSONAL_REPLACEMENT_RATING_MAX &&
          !isCore(problem) && excluded.has(problemKey(problem))) slots.push(index);
    });
    const taken = new Set(curated.map(problemKey));
    const removed = new Set();
    const replacementKeys = new Set();
    let replacementCount = 0;
    slots.forEach(index => {
      const original = curated[index];
      const originalKey = problemKey(original);
      const signature = tagsSignature(original.tags);
      taken.delete(originalKey);
      const pool = poolFor(original.rating).filter(candidate =>
        !excluded.has(candidate.key) && !CORE_PROBLEM_KEYS.has(candidate.key) &&
        candidate.signature === signature);
      const recentPool = pool.filter(candidate => isRecent(candidate.row));
      const eligible = recentPool.length ? recentPool : pool;
      const available = eligible.filter(candidate => !taken.has(candidate.key));
      let replacement = available[0] || null;
      if (!replacement) {
        const selected = eligible.find(candidate => taken.has(candidate.key) && !replacementKeys.has(candidate.key));
        if (selected) {
          const selectedIndex = curated.findIndex(problem => problemKey(problem) === selected.key);
          const filler = eligible.find(candidate =>
            candidate.key !== selected.key && candidate.key !== originalKey &&
            !excluded.has(candidate.key) && !CORE_PROBLEM_KEYS.has(candidate.key) &&
            !taken.has(candidate.key));
          if (selectedIndex >= 0 && filler) {
            const displacedTier = curated[selectedIndex].catalogueTier || 'niche';
            curated[selectedIndex] = {...filler.row, catalogueTier: displacedTier};
            taken.delete(selected.key);
            taken.add(filler.key);
            replacement = selected;
            replacementKeys.add(selected.key);
          }
        }
      }
      if (!replacement) {
        removed.add(index);
        return;
      }
      curated[index] = {...replacement.row, catalogueTier: original.catalogueTier || 'niche'};
      taken.add(replacement.key);
      replacementKeys.add(replacement.key);
      replacementCount += 1;
    });
    const shelf = curated.filter((problem, index) => !removed.has(index));
    shelf.sort((a,b) => a.rating-b.rating || compareCataloguePriority(a,b));
    Object.defineProperty(shelf, 'replacementCount', {value:replacementCount, enumerable:false});
    Object.defineProperty(shelf, 'droppedCount', {value:removed.size, enumerable:false});
    Object.defineProperty(shelf, 'latestContestId', {value:latestContestId, enumerable:false});
    Object.defineProperty(shelf, 'latestGymContestId', {value:latestGymContestId, enumerable:false});
    Object.defineProperty(shelf, 'historyFloor', {value:historyFloor, enumerable:false});
    Object.defineProperty(shelf, 'recentFloor', {value:recentFloor, enumerable:false});
    Object.defineProperty(shelf, 'gymHistoryFloor', {value:gymHistoryFloor, enumerable:false});
    Object.defineProperty(shelf, 'gymRecentFloor', {value:recentGymFloor, enumerable:false});
    return shelf;
  }

  function selectCuratedRating(rows, limit, isRecent) {
    if (!rows.length || limit <= 0) return [];
    const selected = new Map();
    function addTier(candidates, tier) {
      for (const row of candidates) {
        if (selected.size >= limit) break;
        const key = problemKey(row);
        if (!selected.has(key)) selected.set(key, {...row, catalogueTier: tier});
      }
    }
    addTier(rows.filter(row => CORE_PROBLEM_KEYS.has(problemKey(row))).sort(cataloguePopularityCompare), 'core');
    const remaining = rows.filter(row => !selected.has(problemKey(row)));
    addTier(remaining.slice().sort(cataloguePopularityCompare)
      .slice(0, Math.min(POPULAR_PER_RATING, limit - selected.size)), 'popular');
    const afterPopular = rows.filter(row => !selected.has(problemKey(row)));
    const recent = afterPopular.filter(isRecent)
      .sort((a,b) => compareContestRecency(a,b) || cataloguePopularityCompare(a,b))
      .slice(0, Math.min(RECENT_PER_RATING, limit - selected.size));
    addTier(recent, 'recent');
    const remainder = rows.filter(row => !selected.has(problemKey(row)));
    addTier(selectBalanced(remainder, limit - selected.size), 'niche');
    return [...selected.values()].sort(compareCataloguePriority);
  }

  function problemKey(problem) {
    return String(problem.contestId || 'gym') + '-' + String(problem.index || problem.name || '');
  }
  function tagsSignature(tags) {
    return JSON.stringify([...new Set((tags || []).map(tag => String(tag)))].sort());
  }
  function compareContestRecency(a, b) {
    const aGym = Number(a.contestId) >= 100000 ? 1 : 0;
    const bGym = Number(b.contestId) >= 100000 ? 1 : 0;
    return aGym - bGym ||
      (Number(b.contestId) || 0) - (Number(a.contestId) || 0);
  }
  function cataloguePopularityCompare(a, b) {
    return (Number(b.catalogueSolvedCount) || 0) - (Number(a.catalogueSolvedCount) || 0) ||
      compareContestRecency(a, b) ||
      (a.name || '').localeCompare(b.name || '');
  }
  const CATALOGUE_TIER_ORDER = {core: 0, popular: 1, recent: 2, niche: 3};
  function compareCataloguePriority(a, b) {
    const tier = (CATALOGUE_TIER_ORDER[a.catalogueTier] ?? 4) -
      (CATALOGUE_TIER_ORDER[b.catalogueTier] ?? 4);
    if (tier) return tier;
    if (a.catalogueTier === 'recent') {
      return compareContestRecency(a, b) || cataloguePopularityCompare(a, b);
    }
    return cataloguePopularityCompare(a, b);
  }
  function ratingBracketStart(rating) {
    if (!Number.isFinite(rating)) return Infinity;
    if (rating < 1200) return Math.floor(rating / 100) * 100;
    if (rating < 2000) return 1200 + Math.floor((rating - 1200) / 200) * 200;
    return Math.floor(rating / 100) * 100;
  }
  function sortProblemRows(rows, sort) {
    return rows.slice().sort((a,b) => {
      if (sort === 'name') return (a.name || '').localeCompare(b.name || '');
      const aBand = ratingBracketStart(a.rating), bBand = ratingBracketStart(b.rating);
      const bandOrder = sort === 'rating-desc' ? bBand - aBand : aBand - bBand;
      if (bandOrder) return bandOrder;
      const aTier = CATALOGUE_TIER_ORDER[a.catalogueTier] ?? 4;
      const bTier = CATALOGUE_TIER_ORDER[b.catalogueTier] ?? 4;
      if (aTier !== bTier) return aTier - bTier;
      const ratingOrder = sort === 'rating-desc'
        ? (Number(b.rating) || 0) - (Number(a.rating) || 0)
        : (Number(a.rating) || 0) - (Number(b.rating) || 0);
      return ratingOrder || compareCataloguePriority(a,b);
    });
  }
  function selectBalanced(rows, limit) {
    if (!rows.length || limit <= 0) return [];
    if (rows.length <= limit) return rows.slice().sort(cataloguePopularityCompare);
    const lists = new Map();
    rows.forEach(row => categoriesFor(row.tags).forEach(cat => {
      if (!lists.has(cat)) lists.set(cat, []);
      lists.get(cat).push(row);
    }));
    lists.forEach(list => list.sort(cataloguePopularityCompare));
    const cats = [...lists.keys()].sort((a,b) => lists.get(a).length-lists.get(b).length);
    const weight = new Map(cats.map(cat => [cat, Math.pow(lists.get(cat).length, TOPIC_BALANCE)]));
    const total = [...weight.values()].reduce((a,b) => a+b, 0);
    const target = new Map(cats.map(cat => [cat, limit*weight.get(cat)/total]));
    const picked = new Set(), taken = new Map(cats.map(cat => [cat,0])), cursor = new Map(cats.map(cat => [cat,0]));
    function nextFree(cat) {
      const list=lists.get(cat); let i=cursor.get(cat);
      while(i<list.length && picked.has(list[i])) i++;
      cursor.set(cat,i); return i<list.length ? list[i] : null;
    }
    function takeFrom(cat) {
      const row=nextFree(cat); if(!row) return false;
      picked.add(row); taken.set(cat,taken.get(cat)+1); return true;
    }
    cats.forEach(cat => {
      if(cat==='Other') return;
      for(let n=0;n<MIN_PER_TOPIC && picked.size<limit;n++) if(!takeFrom(cat)) break;
    });
    while(picked.size<limit) {
      let best=null,gapBest=-Infinity;
      cats.forEach(cat => {
        if(!nextFree(cat)) return;
        const gap=target.get(cat)-taken.get(cat);
        if(gap>gapBest){gapBest=gap;best=cat;}
      });
      if(!best) break;
      takeFrom(best);
    }
    return rows.filter(row=>picked.has(row)).sort(cataloguePopularityCompare);
  }

  function catalogueStatus() {
    // Only warnings are shown. When everything worked, the line stays empty.
    const parts = [];
    if (state.shelfMissing.length) {
      parts.push('could not read ' + state.shelfMissing.join(', ') + (state.shelfMissing.length === SHELF_HANDLES.length ? '; no swaps were applied' : '; swaps used the other handle only') + ' (press Sync to retry)');
    }
    if (state.badgeNote && !/^Solved badges follow .*(\(last synced\)| solved · \d)/.test(state.badgeNote)) parts.push(state.badgeNote);
    return parts.length ? parts.join(' · ') + '.' : '';
  }
  // Pull one handle's accepted / failed problem keys out of a user.status payload.
  function parseSubmissions(payload) {
    const solved = new Set(), wrong = new Map();
    ((payload && payload.result) || []).forEach(s => {
      if (!s.problem || !s.verdict || s.verdict === 'TESTING') return;
      const key = (s.problem.contestId || 'gym') + '-' + (s.problem.index || '');
      if (s.verdict === 'OK') solved.add(key);
      else wrong.set(key, (wrong.get(key) || 0) + 1);
    });
    return { solved, wrong };
  }
  async function fetchHandle(handle, timeoutMs) {
    const client = await import('../competition/codeforces-api.mjs');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs || 40000);
    try {
      const payload = await client.requestCodeforcesApi(
        'https://codeforces.com/api/user.status?handle=' + encodeURIComponent(handle) + '&from=1&count=10000',
        { signal: controller.signal }
      );
      return parseSubmissions(payload);
    } finally {
      clearTimeout(timeoutId);
    }
  }
  // SHELF: solved keys of the two fixed handles. Each is fetched once and then reused
  // from the saved snapshot, so the list does not reshuffle on every Sync.
  async function loadShelfExclusions(fresh) {
    const saved = readShelfSnapshot();
    const byHandle = Object.assign({}, saved);
    const missing = [];
    const todo = fresh ? SHELF_HANDLES.slice() : SHELF_HANDLES.filter(handle => !byHandle[handle]);
    await Promise.all(todo.map(async handle => {
      try { byHandle[handle] = (await fetchHandle(handle)).solved; }
      catch (_) { if (!byHandle[handle]) missing.push(handle); } // keep the last saved copy if there is one
    }));
    if (todo.length > missing.length) persistShelfSnapshot(byHandle);
    const excluded = new Set();
    SHELF_HANDLES.forEach(handle => { if (byHandle[handle]) byHandle[handle].forEach(key => excluded.add(key)); });
    return { excluded, missing };
  }
  // BADGES: the handle linked on the page. `fresh` (the Sync button) always re-fetches.
  async function loadBadges(fresh) {
    const handle = linkedHandle();
    state.badgeHandle = handle;
    if (!handle) {
      state.solved = new Set();
      state.wrong = new Map();
      state.badgeNote = 'no handle is linked, so Solved badges are unavailable';
      return false;
    }
    const snapshot = readReplacementSnapshot();
    const snapshotMatches = !!snapshot && sameHandle(snapshot.handle, handle);
    if (!fresh && snapshotMatches) {
      state.solved = snapshot.solved;
      state.wrong = snapshot.wrong;
      state.badgeNote = 'Solved badges follow ' + handle + ' (last synced)';
      return true;
    }
    try {
      const fetched = await fetchHandle(handle);
      state.solved = fetched.solved;
      state.wrong = fetched.wrong;
      persistReplacementSnapshot(fetched.solved, fetched.wrong, handle);
      state.badgeNote = 'Solved badges follow ' + handle + ' · ' + fetched.solved.size.toLocaleString() + ' solved · ' + fetched.wrong.size.toLocaleString() + ' attempted';
      return true;
    } catch (error) {
      if (snapshotMatches) {
        state.solved = snapshot.solved;
        state.wrong = snapshot.wrong;
        state.badgeNote = 'could not refresh ' + handle + ' (' + (error.message || 'request failed') + '); showing the last synced badges';
        return true;
      }
      state.solved = new Set();
      state.wrong = new Map();
      state.badgeNote = 'solved badges unavailable: ' + (error.message || 'request failed');
      return false;
    }
  }
  async function loadProblemset(fresh) {
    if (state.loading) return;
    state.loading = true;
    $('cf-sync-codeforces').disabled = true;

    // Fetch the public catalogue independently of any account's submission history,
    // so a slow user.status response never holds the explorer on "Waiting for catalogue".
    const catalogueController = new AbortController();
    const catalogueTimeout = setTimeout(() => catalogueController.abort(), 25000);

    try {
      status('Loading the official Codeforces problem catalogue…');
      state.solved = new Set();
      state.wrong = new Map();
      state.shelfMissing = [];
      state.badgeNote = '';

      const shelfPromise = loadShelfExclusions(fresh === true);
      const badgePromise = loadBadges(fresh === true);
      const result = await api('problemset.problems', {}, { signal: catalogueController.signal });
      if (!result || !Array.isArray(result.problems)) {
        throw new Error('Codeforces returned an invalid problem catalogue.');
      }

      state.problemsetResult = result;
      // Public baseline first, so the list is usable straight away.
      state.problems = curateProblemset(result, new Set());
      state.loaded = true;
      state.page = 0;
      populateFilters();
      status('Catalogue loaded · syncing…');
      render();

      // Second pass: apply the shelf swaps and the linked handle's badges.
      const [shelf] = await Promise.all([shelfPromise, badgePromise]);
      state.shelfMissing = shelf.missing;
      try {
        state.problems = curateProblemset(result, shelf.excluded);
      } catch (error) {
        status('Catalogue loaded, but swapping solved problems failed: ' + error.message);
        render();
        return;
      }
      state.page = 0;
      populateFilters();
      status(catalogueStatus());
      render();
    } catch (error) {
      const message = error.name === 'AbortError'
        ? 'The Codeforces problem catalogue request timed out after 25 seconds.'
        : (error.message || 'Unable to load the Codeforces problem catalogue.');
      const offlineHint = window.LimitlessCodeforcesOffline
        ? ' Downloaded problems remain available in My Offline Problems below.'
        : '';
      status(message + offlineHint + ' Use “Sync with Codeforces” to retry.');
      $('cf-result-count').textContent = 'Live catalogue unavailable';
      $('cf-problem-list').innerHTML = '<p class="cf-empty">' + esc(message) + offlineHint + ' The live catalogue needs internet; saved problem packages remain available in My Offline Problems below.</p>';
    } finally {
      clearTimeout(catalogueTimeout);
      state.loading = false;
      $('cf-sync-codeforces').disabled = false;
    }
  }
  function populateFilters() {
    const tags = [...new Set(state.problems.flatMap(p => p.tags || []))].sort((a,b) => a.localeCompare(b));
    $('cf-tag-filter').innerHTML = tags.map(tag => '<option value="' + esc(tag) + '">' + esc(tag) + '</option>').join('');
    const categories = [...new Set(state.problems.flatMap(p => categoriesFor(p.tags)))].sort();
    $('cf-category-filter').innerHTML = '<option value="">All categories</option>' + categories.map(x => '<option value="' + esc(x) + '">' + esc(x) + '</option>').join('');
  }
  function selectedTags() { return [...$('cf-tag-filter').selectedOptions].map(o => o.value); }
  function filtered() {
    const min = $('cf-rating-min').value === '' ? -Infinity : Number($('cf-rating-min').value);
    const max = $('cf-rating-max').value === '' ? Infinity : Number($('cf-rating-max').value);
    const tags = selectedTags(), category = $('cf-category-filter').value, search = $('cf-search').value.trim().toLowerCase();
    const statusFilter = $('cf-status-filter').value, sort = $('cf-sort').value;
    const mistakeFilter = $('cf-mistake-filter').value;
    let rows = state.problems.filter(p => {
      const rating = Number.isFinite(p.rating) ? p.rating : null;
      if (rating === null ? !$('cf-include-unrated').checked : (rating < min || rating > max)) return false;
      if (tags.length && !tags.every(t => (p.tags || []).includes(t))) return false;
      if (category && !categoriesFor(p.tags).includes(category)) return false;
      if (search && !(p.name || '').toLowerCase().includes(search) && !(String(p.contestId) + (p.index || '')).toLowerCase().includes(search)) return false;
      const key = (p.contestId || 'gym') + '-' + (p.index || '');
      if (statusFilter === 'solved' && !state.solved.has(key)) return false;
      if (statusFilter === 'unsolved' && (state.solved.has(key) || state.wrong.has(key))) return false;
      if (statusFilter === 'wrong' && !state.wrong.has(key)) return false;
      if (statusFilter === 'saved' && !state.saved.has(key)) return false;
      if (statusFilter === 'noted' && !noteFor(key).trim()) return false;
      if (mistakeFilter && !mistakeTagsFor(key).includes(mistakeFilter)) return false;
      return true;
    });
    return sortProblemRows(rows, sort);
  }
  function render() {
    if (!state.loaded) return;
    const rows = filtered(), pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages - 1);
    const slice = rows.slice(state.page * state.pageSize, (state.page + 1) * state.pageSize);
    $('cf-result-count').textContent = rows.length.toLocaleString() + ' matching problems';
    $('cf-problem-list').innerHTML = slice.map(p => {
      const key = (p.contestId || 'gym') + '-' + (p.index || ''), solved = state.solved.has(key), wrongCount=state.wrong.get(key)||0, saved = state.saved.has(key);
      const tags = (p.tags || []).map(tag => '<span class="cf-chip">' + esc(tag) + '</span>').join('');
      const ratingLabel = Number.isFinite(p.rating) ? String(p.rating) : 'Unrated';
      const tierLabels = {core:'Core', popular:'Popular', recent:'Recent', niche:'Niche'};
      const tierLabel = tierLabels[p.catalogueTier] || 'Curated';
      const curationChip = '<span class="cf-chip cf-curation-tier cf-curation-' + esc(p.catalogueTier || 'niche') + '">' + tierLabel + '</span>';
      const tagsDisclosure = tags ? '<details class="cf-problem-tags"><summary>Tags</summary><div>' + tags + '</div></details>' : '';
      const isGym = Number(p.contestId) >= 100000;
      const url = p.contestId ? (isGym ? 'https://codeforces.com/gym/' + p.contestId + '/problem/' : 'https://codeforces.com/problemset/problem/' + p.contestId + '/') + encodeURIComponent(p.index || '') : 'https://codeforces.com/problemset';
      const progressLabel=solved?'Solved':wrongCount?'Wrong submissions ('+wrongCount+')':'Unsolved';
      const progressClass=solved?'solved':wrongCount?'wrong':'unsolved';
      const wrongBadge=solved&&wrongCount?'<span class="cf-chip wrong">'+wrongCount+' failed before solve</span>':'';
      return '<article class="cf-problem-card cf-problem-row"><div class="cf-problem-main"><a class="cf-problem-title" href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(p.name) + ' ↗</a><div class="cf-problem-meta"><span class="cf-chip rating">' + ratingLabel + '</span>' + curationChip + '<span class="cf-chip">' + esc(p.contestId || 'Gym') + ' · ' + esc(p.index || '') + '</span><span class="cf-chip ' + progressClass + '">' + progressLabel + '</span>' + wrongBadge + tagsDisclosure + '</div></div><div class="cf-problem-right"><label class="cf-offline-select"><input type="checkbox" data-offline-select="' + esc(key) + '" aria-label="Select ' + esc(p.name) + ' for offline download"><span>Offline</span></label><button class="cf-offline-download" type="button" data-offline-download="' + esc(key) + '">↓ Download</button><button class="cf-practice-open" type="button" data-practice-key="' + esc(key) + '" aria-label="Solve ' + esc(p.name) + ' in Limitless">Solve here ↗</button><button class="cf-save-problem" type="button" data-save="' + esc(key) + '" aria-pressed="' + saved + '">' + (saved ? '★ Saved' : '☆ Save') + '</button>' + mistakeTagControls(key) + noteControls(key) + '</div></article>';
    }).join('') || '<p class="cf-empty">No problems match these filters. Try widening the rating range or removing a tag.</p>';
    $('cf-page-label').textContent = 'Page ' + (state.page + 1) + ' of ' + pages;
    $('cf-prev-page').disabled = state.page === 0;
    $('cf-next-page').disabled = state.page >= pages - 1;
    $('cf-problem-list').querySelectorAll('[data-mistake]').forEach(input => input.addEventListener('change', () => {
      const key = input.dataset.mistakeKey, type = input.dataset.mistake;
      const selected = new Set(mistakeTagsFor(key));
      if (input.checked) selected.add(type); else selected.delete(type);
      if (selected.size) state.mistakeTags[key] = [...selected]; else delete state.mistakeTags[key];
      persistMistakeTags(); render();
    }));
    $('cf-problem-list').querySelectorAll('[data-note-key]').forEach(box => box.addEventListener('input', () => {
      const key = box.dataset.noteKey, text = box.value.slice(0, NOTE_MAX);
      saveNote(key, text);
      // Update the label in place: a full render() here would steal focus mid-typing.
      const summary = box.closest('details').querySelector('summary');
      if (summary) summary.textContent = noteLabel(key);
    }));
    $('cf-problem-list').querySelectorAll('[data-note-details]').forEach(details => details.addEventListener('toggle', () => {
      if (details.open) state.openNotes.add(details.dataset.noteDetails); else state.openNotes.delete(details.dataset.noteDetails);
    }));
    $('cf-problem-list').querySelectorAll('[data-offline-download]').forEach(button => button.addEventListener('click', async () => {
      const problem = state.problems.find(row => problemKey(row) === button.dataset.offlineDownload);
      if (!problem || !window.LimitlessCodeforcesOffline) return;
      button.disabled = true; button.textContent = '↓ Saving…';
      try { await window.LimitlessCodeforcesOffline.download(problem); }
      finally { button.disabled = false; button.textContent = '↓ Download'; }
    }));
    $('cf-problem-list').querySelectorAll('[data-practice-key]').forEach(button => button.addEventListener('click', () => {
      const problem = state.problems.find(row => problemKey(row) === button.dataset.practiceKey);
      if (problem && window.LimitlessCodeforcesPractice) window.LimitlessCodeforcesPractice.open(problem);
    }));
    $('cf-problem-list').querySelectorAll('[data-save]').forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.save;
      if (state.saved.has(key)) state.saved.delete(key); else state.saved.add(key);
      persistSaved(); render();
    }));

  }
  function bindFilters() {
    ['cf-rating-min','cf-rating-max','cf-include-unrated','cf-tag-filter','cf-category-filter','cf-search','cf-status-filter','cf-sort','cf-mistake-filter'].forEach(id => $(id).addEventListener(id === 'cf-search' ? 'input' : 'change', () => { state.page = 0; render(); }));
    $('cf-rating-preset').addEventListener('change', () => {
      const preset = $('cf-rating-preset').value;
      if (preset === 'custom') return;
      const bounds = preset === 'any' ? ['', ''] : preset === '3500-plus' ? ['3500', ''] : preset.split('-');
      $('cf-rating-min').value = bounds[0];
      $('cf-rating-max').value = bounds[1];
      $('cf-include-unrated').checked = preset === 'any';
      state.page = 0; render();
    });
    ['cf-rating-min','cf-rating-max'].forEach(id => $(id).addEventListener('change', () => { $('cf-rating-preset').value = 'custom'; }));
    $('cf-prev-page').addEventListener('click', () => { state.page--; render(); });
    $('cf-next-page').addEventListener('click', () => { state.page++; render(); });
    $('cf-sync-codeforces').addEventListener('click', () => {
      // An explicit sync always re-fetches the linked handle's submissions.
      loadProblemset(true);
    });
    $('cf-clear-filters').addEventListener('click', () => {
      $('cf-rating-preset').value = '800-899'; $('cf-rating-min').value = '800'; $('cf-rating-max').value = '899'; $('cf-include-unrated').checked = false; $('cf-search').value = '';
      $('cf-tag-filter').selectedIndex = -1; $('cf-category-filter').value = ''; $('cf-status-filter').value = 'all'; $('cf-sort').value = 'rating-asc'; $('cf-mistake-filter').value = ''; state.page = 0; render();
    });
  }
  function init() {
    readSaved(); readMistakeTags(); readNotes(); $('cf-rating-preset').value = '800-899'; $('cf-rating-min').value = '800'; $('cf-rating-max').value = '899';
    // Supabase hydrates localStorage a moment after the page starts (and again after sign-in
    // or when the tab returns to the foreground). Re-read everything we keep in memory, so a
    // later write never saves a stale copy over the account's cloud data.
    window.addEventListener('limitless:cloud-sync-hydrated', () => {
      readSaved(); readMistakeTags(); readNotes();
      const active = document.activeElement;
      if (active && active.classList && active.classList.contains('cf-note-text')) return; // don't steal focus mid-typing
      render();
    });
    $('cf-offline-download-selected')?.addEventListener('click', async buttonEvent => {
      const button = buttonEvent.currentTarget;
      const keys = [...$('cf-problem-list').querySelectorAll('[data-offline-select]:checked')].map(input => input.dataset.offlineSelect);
      const selected = keys.map(key => state.problems.find(row => problemKey(row) === key)).filter(Boolean);
      if (!selected.length) { const status = document.getElementById('cf-offline-status'); if (status) status.textContent = 'Select at least one problem on this page first.'; return; }
      if (!window.LimitlessCodeforcesOffline) return;
      button.disabled = true;
      let saved = 0, failed = 0;
      for (const problem of selected) {
        button.textContent = 'Saving ' + (saved + failed + 1) + '/' + selected.length + '…';
        try { if (await window.LimitlessCodeforcesOffline.download(problem)) saved++; else failed++; } catch { failed++; }
      }
      button.disabled = false; button.textContent = '↓ Download selected';
      const status = document.getElementById('cf-offline-status');
      if (status) status.textContent = saved + ' problem(s) downloaded' + (failed ? '; ' + failed + ' failed. Retry those individually.' : '.');
    });
    bindFilters(); loadProblemset(true); // every page load syncs fresh data
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();