(function () {
  'use strict';
  const openProblemMenus = new Set();
  const API = 'https://codeforces.com/api/';
  const STORAGE = 'limitless.competition.codeforces-problemset.v2';
  const MISTAKE_STORAGE = 'limitless.competition.codeforces-mistake-tags.v1';
  const MISTAKE_TYPES = [['conceptual','Conceptual error'],['observation','Observation error'],['mathematical','Mathematical error'],['algorithm-choice','Algorithm choice'],['boundary-condition','Boundary condition'],['overflow','Integer overflow'],['implementation','Implementation error'],['complexity','Complexity analysis'],['statement-misunderstanding','Statement misunderstanding'],['syntax-gap','Syntax gap']];
  const ASSISTANCE_TYPES = [['assist:independent','Solved independently'],['assist:hint','Used a hint'],['assist:editorial','Read an editorial'],['assist:external','Used an external solution']];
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
    '160-A', '1850-D', '1883-B',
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
    '741-D', '2152-G', '2115-D', '2152-H1', '19-E', '364-D',
    '526-F', '739-E', '618-F', '1446-D2',
    '2101-E', '2127-H', '765-F', '438-E',
    '487-E', '573-E', '1017-G', '1810-G', '1037-H',
    // Earlier rating bands also retain their highest-solve historical standards.
    '492-B', '514-A', '1520-D', '474-B', '433-B',
    '25-A', '230-B', '189-A', '451-B',
    '489-C', '698-A', '1201-C',
    '580-C', '550-A', '276-C',
    '1398-C', '1526-C2', '431-C',
    '486-C', '1406-C', '1336-B', '1093-D',
    '478-C', '161-D', '448-D', '1509-C',
    '5-C', '607-B',
    // Top-solved enduring standards for the final 100-point rating bands.
    '2122-G', '576-E', '700-E', '2135-E1', '1063-F',
    '1491-H', '843-D', '1827-E', '1630-F', '1119-F',
    '2159-E', '1305-G', '1264-F', '2129-F1', '1707-E'
  ]);
  const $ = id => document.getElementById(id);
  const state = { problems: [], problemsetResult: null, submitted: new Set(), solved: new Set(), wrong: new Map(), recent: null, submissionHistoryComplete: false, badgeState: 'unavailable', saved: new Set(), revisit: new Set(), mistakeTags: {}, page: 0, pageSize: 40, loaded: false, loading: false, refreshAfterCurrentLoad: false, badgeHandle: '', badgeNote: '', shelfMissing: [], notes: {}, bulkSelected: new Set(), openNotes: new Set() };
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
      if (!saved || ![1, 2].includes(saved.version) || !Array.isArray(saved.solvedKeys)) return null;
      const solved = new Set(saved.solvedKeys.filter(key => typeof key === 'string'));
      const wrong = new Map(Array.isArray(saved.wrongEntries)
        ? saved.wrongEntries.filter(entry => Array.isArray(entry) && typeof entry[0] === 'string' && Number.isFinite(entry[1]))
        : []);
      const hasSubmittedKeys = Array.isArray(saved.submittedKeys);
      const submitted = new Set([...(hasSubmittedKeys ? saved.submittedKeys.filter(key => typeof key === 'string') : []), ...solved, ...wrong.keys()]);
      const recent = Array.isArray(saved.recentEntries) ? saved.recentEntries.slice(0, 1000).filter(row =>
        row && typeof row.key === 'string' && Number.isSafeInteger(row.id) && row.id > 0 &&
        (row.verdict == null || typeof row.verdict === 'string') && typeof row.language === 'string') : null;
      return { recent, handle: typeof saved.handle === 'string' ? saved.handle : '', capturedAt: typeof saved.capturedAt === 'string' ? saved.capturedAt : '', submitted, solved, wrong, complete: saved.version === 2 && hasSubmittedKeys };
    } catch (_) { return null; }
  }
  function persistReplacementSnapshot(submissionState, handle) {
    const snapshot = {
      version: 2, handle, capturedAt: new Date().toISOString(),
      submittedKeys: [...submissionState.submitted], solvedKeys: [...submissionState.solved], wrongEntries: [...submissionState.wrong]
    };
    try {
      localStorage.setItem(REPLACEMENT_SNAPSHOT_KEY, JSON.stringify({ ...snapshot, recentEntries: submissionState.recent }));
      return 'full';
    } catch (_) {
      // Preserve the existing status snapshot if detailed history exceeds available storage.
      try { localStorage.setItem(REPLACEMENT_SNAPSHOT_KEY, JSON.stringify(snapshot)); return 'summary'; }
      catch (_) { return false; }
    }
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
    try {
      const linked = JSON.parse(localStorage.getItem('limitless.competition.linked-accounts.v1') || '{}');
      return linked && typeof linked.codeforcesHandle === 'string' ? linked.codeforcesHandle.trim() : '';
    } catch (_) {
      const fallback = $('linked-handle') ? $('linked-handle').textContent.trim() : '';
      return fallback === '—' ? '' : fallback;
    }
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
    try {
      const x = JSON.parse(localStorage.getItem(STORAGE) || '{}');
      state.saved = new Set(Array.isArray(x.saved) ? x.saved : []);
      state.revisit = new Set(Array.isArray(x.revisit) ? x.revisit : []);
    } catch (_) { state.saved = new Set(); state.revisit = new Set(); }
  }
  function persistSaved() { localStorage.setItem(STORAGE, JSON.stringify({ saved:[...state.saved], revisit:[...state.revisit] })); }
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
  function assistanceFor(key) {
    const values = state.mistakeTags[key];
    return Array.isArray(values) ? values.find(value => ASSISTANCE_TYPES.some(([id]) => id === value)) || '' : '';
  }
  function mistakeTagControls(key) {
    const selected = new Set(mistakeTagsFor(key));
    const assistance = assistanceFor(key);
    const labels = MISTAKE_TYPES.map(([id, label]) => '<label class="cf-mistake-option"><input type="checkbox" data-mistake-key="' + esc(key) + '" data-mistake="' + id + '"' + (selected.has(id) ? ' checked' : '') + '><span>' + label + '</span></label>').join('');
    const assistanceOptions = '<option value="">Not recorded</option>' + ASSISTANCE_TYPES.map(([id, label]) =>
      '<option value="' + id + '"' + (assistance === id ? ' selected' : '') + '>' + label + '</option>').join('');
    return '<details class="cf-mistake-editor"><summary>' + (selected.size || assistance ? '⚑ Tags · ' + selected.size + (assistance ? ' · assistance recorded' : '') : '⚑ Tag') +
      '</summary><div class="cf-mistake-options">' + labels + '</div><label class="cf-assistance-control">Assistance (optional; self-reported)' +
      '<select data-assistance-key="' + esc(key) + '" aria-label="Assistance attribution for ' + esc(key) + '">' + assistanceOptions + '</select></label></details>';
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

    return parts.length ? parts.join(' · ') + '.' : '';
  }
  let submissionStateModulePromise;
  function loadSubmissionStateModule() {
    if (!submissionStateModulePromise) submissionStateModulePromise = import('./codeforces-submission-state.mjs');
    return submissionStateModulePromise;
  }
  async function parseSubmissions(payload) {
    const module = await loadSubmissionStateModule();
    return module.summarizeCodeforcesSubmissions(Array.isArray(payload && payload.result) ? payload.result : []);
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
  async function fetchLinkedHandle(handle, timeoutMs) {
    const client = await import('../competition/codeforces-api.mjs');
    const module = await loadSubmissionStateModule();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs || 240000);
    try {
      const submissions = await client.fetchAllCodeforcesSubmissions(handle, { signal: controller.signal, pageSize: 1000, maxPages: 100 });
      return module.summarizeCodeforcesSubmissions(submissions);
    } finally { clearTimeout(timeoutId); }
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
  function snapshotTimeLabel(snapshot) {
    const timestamp = Date.parse(snapshot && snapshot.capturedAt || '');
    return Number.isFinite(timestamp) ? ' (last synced ' + new Date(timestamp).toLocaleString() + ')' : '';
  }
  // A complete paginated history is required before a problem can be called Unsubmitted.
  // Version-1 snapshots contain only the former 10,000-submission window and are never complete.
  async function loadBadges() {
    const handle = linkedHandle();
    state.badgeHandle = handle;
    if (!handle) {
      state.submitted = new Set(); state.solved = new Set(); state.wrong = new Map(); state.recent = null;
      state.submissionHistoryComplete = false; state.badgeState = 'unavailable';
      state.badgeNote = 'Link a Codeforces handle and sync to identify Unsubmitted problems. No problem is marked Unsubmitted without verified submission history.';
      return false;
    }
    const snapshot = readReplacementSnapshot();
    const snapshotMatches = !!snapshot && sameHandle(snapshot.handle, handle);
    if (snapshotMatches) {
      state.submitted = snapshot.submitted; state.solved = snapshot.solved; state.wrong = snapshot.wrong; state.recent = snapshot.recent;
      state.submissionHistoryComplete = snapshot.complete; state.badgeState = 'stale';
      state.badgeNote = snapshot.complete
        ? 'Using the last complete submission history for ' + handle + snapshotTimeLabel(snapshot) + ' while a fresh sync runs.'
        : 'The saved history for ' + handle + ' is an older partial snapshot' + snapshotTimeLabel(snapshot) + '; Unsubmitted stays disabled until a full sync succeeds.';
    } else {
      state.submitted = new Set(); state.solved = new Set(); state.wrong = new Map(); state.recent = null;
      state.submissionHistoryComplete = false; state.badgeState = 'loading';
      state.badgeNote = 'Fetching the complete submission history for ' + handle + '…';
    }
    try {
      const fetched = await fetchLinkedHandle(handle, 240000);
      if (!sameHandle(linkedHandle(), handle)) {
        state.submitted = new Set(); state.solved = new Set(); state.wrong = new Map(); state.recent = null;
        state.submissionHistoryComplete = false; state.badgeState = 'unavailable';
        state.badgeNote = 'The linked Codeforces handle changed during sync. Sync again to load the active account history.';
        return false;
      }
      state.submitted = fetched.submitted; state.solved = fetched.solved; state.wrong = fetched.wrong; state.recent = fetched.recent;
      state.submissionHistoryComplete = true; state.badgeState = 'fresh';
      const snapshotSaved = persistReplacementSnapshot(fetched, handle);
      state.badgeNote = 'Full submission history for ' + handle + ' synced · ' + fetched.submitted.size.toLocaleString() + ' attempted problems · ' + fetched.solved.size.toLocaleString() + ' officially solved.' + (snapshotSaved === 'full' ? '' : snapshotSaved === 'summary' ? ' Detailed history could not be cached on this device.' : ' This history could not be cached for offline use; sync again when online.');
      return true;
    } catch (error) {
      if (!sameHandle(linkedHandle(), handle)) {
        state.submitted = new Set(); state.solved = new Set(); state.wrong = new Map(); state.recent = null;
        state.submissionHistoryComplete = false; state.badgeState = 'unavailable';
        state.badgeNote = 'The linked Codeforces handle changed during sync. Sync again to load the active account history.';
        return false;
      }
      if (snapshotMatches) {
        state.submitted = snapshot.submitted; state.solved = snapshot.solved; state.wrong = snapshot.wrong; state.recent = snapshot.recent;
        state.submissionHistoryComplete = snapshot.complete; state.badgeState = 'stale';
        state.badgeNote = 'Could not refresh ' + handle + ' (' + (error.message || 'request failed') + '); showing the last ' + (snapshot.complete ? 'complete' : 'partial') + ' saved history' + snapshotTimeLabel(snapshot) + '.' + (snapshot.complete ? ' Unsubmitted reflects the last successful sync.' : ' Unsubmitted remains disabled.');
        return true;
      }
      state.submitted = new Set(); state.solved = new Set(); state.wrong = new Map(); state.recent = null;
      state.submissionHistoryComplete = false; state.badgeState = 'unavailable';
      state.badgeNote = 'Submission history unavailable for ' + handle + ': ' + (error.message || 'request failed') + '. No problem is marked Unsubmitted.';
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
      state.submitted = new Set();
      state.solved = new Set();
      state.wrong = new Map(); state.recent = null;
      state.submissionHistoryComplete = false;
      state.badgeState = 'loading';
      state.shelfMissing = [];
      state.badgeNote = '';

      const shelfPromise = loadShelfExclusions(fresh === true);
      const badgePromise = loadBadges();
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
      if (state.refreshAfterCurrentLoad) {
        state.refreshAfterCurrentLoad = false;
        if (state.badgeState !== 'fresh' || !sameHandle(linkedHandle(), state.badgeHandle)) setTimeout(() => loadProblemset(true), 0);
      }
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
      if (statusFilter === 'unsolved' && (!state.submissionHistoryComplete || state.submitted.has(key))) return false;
      if (statusFilter === 'attempted' && (!state.submitted.has(key) || state.solved.has(key))) return false;
      if (statusFilter === 'revisit' && !state.revisit.has(key)) return false;
      if (statusFilter === 'saved' && !state.saved.has(key)) return false;
      if (statusFilter === 'noted' && !noteFor(key).trim()) return false;
      if (mistakeFilter && !mistakeTagsFor(key).includes(mistakeFilter)) return false;
      return true;
    });
    return sortProblemRows(rows, sort);
  }
  function renderStatusTabs() {
    const select = $('cf-status-filter');
    const hasHistory = state.badgeState === 'fresh' || state.badgeState === 'stale';
    const options = select ? [...select.options] : [];
    options.forEach(option => {
      if (option.value === 'unsolved') option.disabled = !state.submissionHistoryComplete;
      if (option.value === 'attempted' || option.value === 'solved') option.disabled = !hasHistory;
    });
    if (select && ((select.value === 'unsolved' && !state.submissionHistoryComplete) || ((select.value === 'attempted' || select.value === 'solved') && !hasHistory))) select.value = 'all';
    const counts = { all: state.problems.length, unsolved: state.submissionHistoryComplete ? 0 : null, attempted: hasHistory ? 0 : null, solved: hasHistory ? 0 : null, revisit: 0, saved: 0, noted: 0 };
    state.problems.forEach(problem => {
      const key = problemKey(problem);
      if (state.submissionHistoryComplete && !state.submitted.has(key)) counts.unsolved += 1;
      if (hasHistory && state.submitted.has(key) && !state.solved.has(key)) counts.attempted += 1;
      if (hasHistory && state.solved.has(key)) counts.solved += 1;
      if (state.revisit.has(key)) counts.revisit += 1;
      if (state.saved.has(key)) counts.saved += 1;
      if (noteFor(key).trim()) counts.noted += 1;
    });
    document.querySelectorAll('[data-cf-status-tab]').forEach(button => {
      const filter = button.dataset.cfStatusTab;
      const disabled = filter === 'unsolved' ? !state.submissionHistoryComplete : (filter === 'attempted' || filter === 'solved') ? !hasHistory : false;
      button.disabled = disabled;
      button.setAttribute('aria-pressed', String(select && select.value === filter));
      const count = button.querySelector('[data-status-count]');
      if (count) count.textContent = counts[filter] == null ? '—' : counts[filter].toLocaleString();
    });
    const note = $('cf-submission-status');
    if (note) {
      note.textContent = state.badgeNote || (state.badgeState === 'fresh' ? 'Synced' : state.badgeState === 'stale' ? 'Saved history' : state.badgeState === 'loading' ? 'Syncing…' : '');
      note.dataset.state = state.badgeState;
      note.hidden = !note.textContent || (!linkedHandle() && state.badgeState === 'unavailable');
    }
  }

  function recentSubmissionDetails(key) {
    const rows = Array.isArray(state.recent) ? state.recent.filter(row => row.key === key).slice(0, 5) : null;
    const verdicts = { OK: 'Accepted', TESTING: 'Testing', WRONG_ANSWER: 'Wrong answer', TIME_LIMIT_EXCEEDED: 'Time limit exceeded',
      MEMORY_LIMIT_EXCEEDED: 'Memory limit exceeded', RUNTIME_ERROR: 'Runtime error', COMPILATION_ERROR: 'Compilation error' };
    const items = rows && rows.length ? '<ul>' + rows.map(row => {
      const verdict = verdicts[row.verdict] || (row.verdict ? String(row.verdict).replaceAll('_', ' ') : 'Pending');
      const seconds = Number(row.created);
      const date = Number.isSafeInteger(seconds) && seconds > 0 && seconds <= 8640000000000
        ? new Date(seconds * 1000).toLocaleString() : '';
      return '<li>#' + row.id + ' · ' + esc(verdict) + (date ? ' · ' + esc(date) : '') +
        (row.language ? ' · ' + esc(String(row.language).slice(0, 80)) : '') + '</li>';
    }).join('') + '</ul>' : '<p>' + (rows === null ? 'Sync with Codeforces to load detailed history.' :
      'No submissions for this problem are in the latest 1,000 synced records.') + '</p>';
    return '<details class="cf-problem-tags"><summary>Recent submissions</summary><div>' + items + '<p>Shows up to five entries from the latest 1,000 synced submissions.</p></div></details>';
  }

  function updateBulkDownloadToolbar() {
    const toolbar = $('cf-offline-bulk-toolbar');
    const button = $('cf-offline-download-selected');
    if (!toolbar || !button) return;
    const count = state.bulkSelected.size;
    const rows = Array.from(document.querySelectorAll('#cf-problem-list [data-offline-select]'));
    const ticked = rows.filter(input => input.checked).length;
    const selectPage = $('cf-offline-select-page');
    if (selectPage) {
      selectPage.checked = rows.length > 0 && ticked === rows.length;
      selectPage.indeterminate = ticked > 0 && ticked < rows.length;
    }
    // Keep the bar while ticks from another page are waiting to be downloaded.
    toolbar.hidden = count === 0 && rows.length === 0;
    button.hidden = count === 0;
    button.textContent = count ? '↓ Download ' + count + ' selected' : '↓ Download selected';
  }

  function render() {
    if (!state.loaded) return;
    renderStatusTabs();
    const rows = filtered(), pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages - 1);
    const slice = rows.slice(state.page * state.pageSize, (state.page + 1) * state.pageSize);
    $('cf-result-count').textContent = rows.length.toLocaleString() + ' matching problems';
    $('cf-problem-list').innerHTML = slice.map(p => {
      const key = (p.contestId || 'gym') + '-' + (p.index || ''), solved = state.solved.has(key), submitted = state.submitted.has(key), wrongCount=state.wrong.get(key)||0, saved = state.saved.has(key), revisit = state.revisit.has(key);
      const tags = (p.tags || []).map(tag => '<span class="cf-chip">' + esc(tag) + '</span>').join('');
      const ratingLabel = Number.isFinite(p.rating) ? String(p.rating) : 'Unrated';
      const tierLabels = {core:'Core', popular:'Popular', recent:'Recent', niche:'Niche'};
      const tierLabel = tierLabels[p.catalogueTier] || 'Curated';
      const curationChip = '<span class="cf-chip cf-curation-tier cf-curation-' + esc(p.catalogueTier || 'niche') + '">' + tierLabel + '</span>';
      const tagsDisclosure = tags ? '<details class="cf-problem-tags"><summary>Tags</summary><div>' + tags + '</div></details>' : '';
      const isGym = Number(p.contestId) >= 100000;
      const url = p.contestId ? (isGym ? 'https://codeforces.com/gym/' + p.contestId + '/problem/' : 'https://codeforces.com/problemset/problem/' + p.contestId + '/') + encodeURIComponent(p.index || '') : 'https://codeforces.com/problemset';
      const progressLabel=solved?'Solved':submitted?'Attempted':state.submissionHistoryComplete?'Unsubmitted':state.badgeState==='loading'?'Checking':'Unknown';
      const progressClass=solved?'solved':submitted?'attempted':state.submissionHistoryComplete?'unsolved':'unknown';
      const wrongBadge=solved&&wrongCount?'<span class="cf-chip wrong">'+wrongCount+' non-accepted verdict'+(wrongCount===1?'':'s')+'</span>':'';
      const revisitChip = revisit ? '<span class="cf-chip revisit">Revisit</span>' : '';
      return '<article class="cf-problem-card cf-problem-row" data-problem-key="' + esc(key) + '"><div class="cf-problem-main"><a class="cf-problem-title" href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(p.name) + ' ↗</a><div class="cf-problem-meta"><span class="cf-chip rating">' + ratingLabel + '</span>' + curationChip + '<span class="cf-chip">' + esc(p.contestId || 'Gym') + ' · ' + esc(p.index || '') + '</span><span class="cf-chip ' + progressClass + '">' + progressLabel + '</span>' + wrongBadge + revisitChip + tagsDisclosure + (submitted ? recentSubmissionDetails(key) : '') + '</div></div><div class="cf-problem-right"><button class="cf-practice-open" type="button" data-practice-key="' + esc(key) + '" aria-label="Solve here: ' + esc(p.name) + ' in Limitless">Solve here</button><button class="cf-save-problem" type="button" data-save="' + esc(key) + '" aria-pressed="' + saved + '">' + (saved ? '★ Saved' : '☆ Save') + '</button><button class="cf-revisit-problem" type="button" data-revisit="' + esc(key) + '" aria-pressed="' + revisit + '">' + (revisit ? '✓ Revisit' : '↻ Revisit') + '</button><details class="cf-problem-more" data-problem-menu="' + esc(key) + '"' + (openProblemMenus.has(key) ? ' open' : '') + '><summary>More</summary><div class="cf-problem-more-body"><label class="cf-offline-select"><input type="checkbox" data-offline-select="' + esc(key) + '"' + (state.bulkSelected.has(key) ? ' checked' : '') + ' aria-label="Select ' + esc(p.name) + ' for offline download"><span>Select for download</span></label><button class="cf-offline-download" type="button" data-offline-download="' + esc(key) + '">Download</button><a class="cf-workspace-link" href="./workspace.html?problem=' + encodeURIComponent(String(p.contestId) + String(p.index)) + '" target="_blank" rel="noopener" aria-label="Open workspace for ' + esc(p.name) + ' in a separate coding workspace">Open workspace ↗</a>' + mistakeTagControls(key) + noteControls(key) + '</div></details></div></article>';
    }).join('') || '<p class="cf-empty">No problems match these filters. Try widening the rating range or removing a tag.</p>';
    updateBulkDownloadToolbar();
    $('cf-problem-list').querySelectorAll('[data-offline-select]').forEach(input => input.addEventListener('change', () => {
      const key = input.dataset.offlineSelect;
      if (input.checked) state.bulkSelected.add(key); else state.bulkSelected.delete(key);
      updateBulkDownloadToolbar();
    }));
    $('cf-problem-list').querySelectorAll('[data-problem-menu]').forEach(menu => menu.addEventListener('toggle', () => {
      if (menu.open) openProblemMenus.add(menu.dataset.problemMenu); else openProblemMenus.delete(menu.dataset.problemMenu);
    }));
    $('cf-page-label').textContent = 'Page ' + (state.page + 1) + ' of ' + pages;
    $('cf-prev-page').disabled = state.page === 0;
    $('cf-next-page').disabled = state.page >= pages - 1;
    $('cf-problem-list').querySelectorAll('[data-mistake]').forEach(input => input.addEventListener('change', () => {
      const key = input.dataset.mistakeKey, type = input.dataset.mistake;
      const selected = new Set(mistakeTagsFor(key));
      if (input.checked) selected.add(type); else selected.delete(type);
      const values = [...selected];
      const assistance = assistanceFor(key);
      if (assistance) values.push(assistance);
      if (values.length) state.mistakeTags[key] = values; else delete state.mistakeTags[key];
      persistMistakeTags(); render();
    }));
    $('cf-problem-list').querySelectorAll('[data-assistance-key]').forEach(select => select.addEventListener('change', () => {
      const key = select.dataset.assistanceKey;
      const values = [...mistakeTagsFor(key)];
      if (select.value) values.push(select.value);
      if (values.length) state.mistakeTags[key] = values; else delete state.mistakeTags[key];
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
    $('cf-problem-list').querySelectorAll('[data-revisit]').forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.revisit;
      if (state.revisit.has(key)) state.revisit.delete(key); else state.revisit.add(key);
      persistSaved(); render();
    }));
    $('cf-problem-list').querySelectorAll('[data-save]').forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.save;
      if (state.saved.has(key)) state.saved.delete(key); else state.saved.add(key);
      persistSaved(); render();
    }));
    window.dispatchEvent(new Event('limitless:codeforces-analytics-source-updated'));

  }
  function bindFilters() {
    ['cf-rating-min','cf-rating-max','cf-include-unrated','cf-tag-filter','cf-category-filter','cf-search','cf-status-filter','cf-sort','cf-mistake-filter'].forEach(id => $(id).addEventListener(id === 'cf-search' ? 'input' : 'change', () => { state.page = 0; render(); }));
    document.querySelectorAll('[data-cf-status-tab]').forEach(button => button.addEventListener('click', () => {
      if (button.disabled) return;
      $('cf-status-filter').value = button.dataset.cfStatusTab;
      state.page = 0; render();
    }));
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
    const explorerDisclosure = $('codeforces-problems');
    const revealExplorerForHash = () => {
      const wanted = window.location.hash === '#codeforces-problems';
      // The explorer lives on the home page: show it alone, at the top, like its own page.
      $('cf-home-view')?.classList.toggle('cf-explorer-only', wanted);
      if (wanted && explorerDisclosure) {
        explorerDisclosure.open = true;
        explorerDisclosure.scrollIntoView();
      }
    };
    window.addEventListener('hashchange', revealExplorerForHash);
    revealExplorerForHash();
    readSaved(); readMistakeTags(); readNotes(); $('cf-rating-preset').value = '800-899'; $('cf-rating-min').value = '800'; $('cf-rating-max').value = '899';
    // Supabase hydrates localStorage a moment after the page starts (and again after sign-in
    // or when the tab returns to the foreground). Re-read everything we keep in memory, so a
    // later write never saves a stale copy over the account's cloud data.
    window.addEventListener('online', () => {
      if (state.loading) state.refreshAfterCurrentLoad = true;
      else loadProblemset(true);
    });
    window.addEventListener('storage', event => {
      if (event.key !== 'limitless.competition.linked-accounts.v1') return;
      if (state.loading) state.refreshAfterCurrentLoad = true;
      else loadProblemset(true);
    });
    window.addEventListener('limitless:cloud-sync-hydrated', () => {
      const handleChanged = !sameHandle(linkedHandle(), state.badgeHandle);
      readSaved(); readMistakeTags(); readNotes();
      if (handleChanged) {
        if (state.loading) state.refreshAfterCurrentLoad = true;
        else loadProblemset(true);
        return;
      }
      const active = document.activeElement;
      if (active && active.classList && active.classList.contains('cf-note-text')) return; // don't steal focus mid-typing
      render();
    });
    $('cf-offline-select-page')?.addEventListener('change', event => {
      const checked = event.currentTarget.checked;
      document.querySelectorAll('#cf-problem-list [data-offline-select]').forEach(input => {
        input.checked = checked;
        if (checked) state.bulkSelected.add(input.dataset.offlineSelect); else state.bulkSelected.delete(input.dataset.offlineSelect);
      });
      updateBulkDownloadToolbar();
    });
    $('cf-offline-download-selected')?.addEventListener('click', async buttonEvent => {
      const button = buttonEvent.currentTarget;
      const selected = [...state.bulkSelected].map(key => {
        const problem = state.problems.find(row => problemKey(row) === key);
        if (!problem) state.bulkSelected.delete(key);
        return problem;
      }).filter(Boolean);
      if (!selected.length) { const status = document.getElementById('cf-offline-status'); if (status) status.textContent = 'Select at least one problem for offline download first.'; updateBulkDownloadToolbar(); return; }
      if (!window.LimitlessCodeforcesOffline) return;
      const selectPage = $('cf-offline-select-page');
      button.disabled = true;
      if (selectPage) selectPage.disabled = true;
      let saved = 0, failed = 0;
      for (const problem of selected) {
        button.textContent = 'Saving ' + (saved + failed + 1) + '/' + selected.length + '…';
        try {
          if (await window.LimitlessCodeforcesOffline.download(problem)) {
            saved++;
            state.bulkSelected.delete(problemKey(problem));
          } else failed++;
        } catch { failed++; }
      }
      button.disabled = false;
      if (selectPage) selectPage.disabled = false;
      render();
      const status = document.getElementById('cf-offline-status');
      if (status) status.textContent = saved + ' problem(s) downloaded' + (failed ? '; ' + failed + ' failed. Retry those individually.' : '.');
    });
    bindFilters(); loadProblemset(true); // every page load syncs fresh data
  }
  window.LimitlessCodeforcesProblems = Object.freeze({
    getAnalyticsSnapshot() {
      return {
        loaded: state.loaded,
        problems: state.problems.map(problem => ({...problem, tags: Array.isArray(problem.tags) ? problem.tags.slice() : []})),
        submitted: [...state.submitted],
        solved: [...state.solved],
        wrong: [...state.wrong],
        recent: Array.isArray(state.recent) ? state.recent.map(row => ({...row})) : null,
        historyComplete: state.submissionHistoryComplete,
        badgeState: state.badgeState,
        badgeNote: state.badgeNote,
        mistakeTags: Object.fromEntries(Object.entries(state.mistakeTags).map(([key, values]) => [key, Array.isArray(values) ? values.slice() : []]))
      };
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
