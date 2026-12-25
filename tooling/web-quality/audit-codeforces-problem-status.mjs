import { chromium } from 'playwright';

const base = process.env.LIMITLESS_AUDIT_BASE_URL || 'http://127.0.0.1:4173';
const target = new URL('/codeforces-red/', base).toString();
const handle = 'status_audit_user';
const problems = ['A', 'B', 'C', 'D', 'E', 'F'].map((index) => ({
  contestId: 99999, index, name: 'Status audit ' + index, rating: 800, tags: ['implementation']
}));
const statistics = problems.map((problem) => ({ contestId: problem.contestId, index: problem.index, solvedCount: 1000 }));
const submissions = [
  { id: 106, problem: problems[0], verdict: 'TESTING', creationTimeSeconds: 1700000106 },
  { id: 105, problem: problems[1], verdict: 'WRONG_ANSWER', creationTimeSeconds: 1700000105 },
  { id: 104, problem: problems[2], verdict: 'OK', creationTimeSeconds: 1700000104 },
  { id: 103, problem: problems[2], verdict: 'WRONG_ANSWER', creationTimeSeconds: 1700000103 },
  { id: 102, problem: problems[4], verdict: 'OK', creationTimeSeconds: 1700000102 },
  { id: 101, problem: problems[5], verdict: null, creationTimeSeconds: 1700000101 },
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
let allowLinkedHistory = true;
const pageErrors = [];

function fail(message) { throw new Error('[Codeforces problem-status browser acceptance] ' + message); }
async function problemKeys(page) {
  return page.locator('#cf-problem-list .cf-problem-card').evaluateAll((cards) => cards.map((card) => card.dataset.problemKey));
}
async function waitForKeys(page, expected) {
  await page.waitForFunction((wanted) => {
    const actual = [...document.querySelectorAll('#cf-problem-list .cf-problem-card')].map((card) => card.dataset.problemKey).sort();
    return JSON.stringify(actual) === JSON.stringify([...wanted].sort());
  }, expected, { timeout: 15000 });
}

try {
  const page = await context.newPage();
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.addInitScript(({ accountHandle }) => {
    if (localStorage.getItem('__codeforces_status_audit_seeded') === '1') return;
    localStorage.setItem('limitless.competition.linked-accounts.v1', JSON.stringify({ codeforcesHandle: accountHandle }));
    localStorage.setItem('limitless.competition.codeforces-problemset.v2', JSON.stringify({ saved: ['99999-E'], revisit: [] }));
    localStorage.setItem('__codeforces_status_audit_seeded', '1');
  }, { accountHandle: handle });
  await page.route('https://codeforces.com/api/**', async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('/problemset.problems')) {
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'OK', result: { problems, problemStatistics: statistics } }) });
    }
    if (url.pathname.endsWith('/user.status')) {
      const requestedHandle = (url.searchParams.get('handle') || '').toLowerCase();
      if (requestedHandle === 'lord_limitless') return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'OK', result: [] }) });
      if (requestedHandle === handle && !allowLinkedHistory) return route.abort('failed');
      if (requestedHandle === handle) {
        const from = Number(url.searchParams.get('from') || 1);
        const count = Number(url.searchParams.get('count') || 1000);
        const result = count === 1 ? submissions.slice(0, 1) : submissions.slice(from - 1, from - 1 + count);
        return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'OK', result }) });
      }
    }
    if (url.pathname.endsWith('/user.info')) {
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'OK', result: [{ handle, rating: 1500, rank: 'specialist' }] }) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'OK', result: [] }) });
  });
  await page.goto(target, { waitUntil: 'domcontentloaded' });
  const explorer = page.locator('#codeforces-problems');
  if (await explorer.getAttribute('open') !== null) fail('the problem explorer should start collapsed');
  await explorer.locator('.cf-explorer-summary').click();
  await page.waitForFunction(() => document.querySelectorAll('#cf-problem-list .cf-problem-card').length === 6, null, { timeout: 30000 });
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('Full submission history'), null, { timeout: 30000 });

  const unsubmitted = page.locator('[data-cf-status-tab="unsolved"]');
  if (!(await unsubmitted.isEnabled())) fail('a complete paginated history did not enable Unsubmitted');
  await unsubmitted.click();
  await waitForKeys(page, ['99999-D']);
  if (await unsubmitted.getAttribute('aria-pressed') !== 'true') fail('the active status tab does not expose aria-pressed');
  await unsubmitted.focus();
  await page.keyboard.press('Enter');
  await waitForKeys(page, ['99999-D']);
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileTabs = await page.locator('.cf-status-tabs').evaluate((element) => ({ overflowX: getComputedStyle(element).overflowX, clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  if (mobileTabs.overflowX !== 'auto' || mobileTabs.scrollWidth <= mobileTabs.clientWidth) fail('status tabs do not provide horizontal scrolling on a narrow viewport');
  await page.setViewportSize({ width: 1365, height: 900 });
  if (!(await page.locator('[data-problem-key="99999-D"]').textContent()).includes('Unsubmitted')) fail('a problem with no recorded submissions was not labelled Unsubmitted');
  if ((await page.locator('#cf-submission-status').getAttribute('role')) !== 'status') fail('submission history freshness is not exposed as a live status region');

  await page.locator('[data-cf-status-tab="attempted"]').click();
  await waitForKeys(page, ['99999-A', '99999-B', '99999-F']);
  if ((await problemKeys(page)).includes('99999-C')) fail('Attempted incorrectly included an officially solved problem');
  if (!(await page.locator('[data-problem-key="99999-A"]').textContent()).includes('Attempted')) fail('a TESTING submission was incorrectly treated as Unsubmitted');

  await page.locator('[data-cf-status-tab="solved"]').click();
  await waitForKeys(page, ['99999-C', '99999-E']);
  if (!(await page.locator('[data-problem-key="99999-C"]').textContent()).includes('1 non-accepted verdict')) fail('the prior failed attempt was lost after Accepted');
  const recent = page.locator('[data-problem-key="99999-C"] details').filter({ hasText: 'Recent submissions' });
  await recent.locator('summary').click();
  const recentText = await recent.textContent();
  if (!recentText.includes('#104 · Accepted') || !recentText.includes('#103 · Wrong answer')) fail('recent official verdicts were not shown in order');


  await page.locator('[data-cf-status-tab="saved"]').click();
  await waitForKeys(page, ['99999-E']);
  await page.locator('[data-cf-status-tab="all"]').click();
  const revisitAction = page.locator('[data-problem-key="99999-D"] [data-revisit="99999-D"]');
  if (!(await revisitAction.isVisible())) fail('Revisit must be directly visible without opening the secondary problem menu');
  await revisitAction.click();
  const savedProblemset = await page.evaluate(() => JSON.parse(localStorage.getItem('limitless.competition.codeforces-problemset.v2') || '{}'));
  if (!savedProblemset.revisit?.includes('99999-D')) fail('Revisit was not persisted in the existing bookmarked-problem record');
  await page.locator('[data-cf-status-tab="revisit"]').click();
  await waitForKeys(page, ['99999-D']);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('Full submission history'), null, { timeout: 30000 });
  if (await page.locator('#codeforces-problems').getAttribute('open') !== null) fail('the explorer should remain collapsed after the revisit reload');
  await page.locator('#codeforces-problems .cf-explorer-summary').click();
  await page.locator('[data-cf-status-tab="revisit"]').click();
  await waitForKeys(page, ['99999-D']);

  // Signed-out state must never turn every catalogue problem into Unsubmitted.
  await page.evaluate(() => localStorage.removeItem('limitless.competition.linked-accounts.v1'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('Link a Codeforces handle'), null, { timeout: 30000 });
  if (await page.locator('#codeforces-problems').getAttribute('open') !== null) fail('the explorer should remain collapsed after the signed-out reload');
  await page.locator('#codeforces-problems .cf-explorer-summary').click();
  if (await page.locator('[data-cf-status-tab="unsolved"]').isEnabled()) fail('Unsubmitted remained enabled without a linked account');
  if (await page.locator('[data-cf-status-tab="attempted"]').isEnabled() || await page.locator('[data-cf-status-tab="solved"]').isEnabled()) fail('account-derived filters remained enabled without any linked history');
  if (!(await page.locator('[data-problem-key="99999-D"]').textContent()).includes('Unknown')) fail('a signed-out problem was falsely labelled Unsubmitted');

  // A legacy v1 snapshot only covered the old 10,000-submission window; keep Unsubmitted disabled.
  await page.evaluate(({ accountHandle }) => {
    localStorage.setItem('limitless.competition.linked-accounts.v1', JSON.stringify({ codeforcesHandle: accountHandle }));
    localStorage.setItem('limitless.competition.codeforces-replacement-snapshot.v1', JSON.stringify({
      version: 1, handle: accountHandle, capturedAt: '2026-01-01T00:00:00.000Z',
      solvedKeys: ['99999-E'], wrongEntries: [['99999-B', 1]]
    }));
  }, { accountHandle: handle });
  allowLinkedHistory = false;
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('partial'), null, { timeout: 30000 });
  if (await page.locator('#codeforces-problems').getAttribute('open') !== null) fail('the explorer should remain collapsed after the partial-history reload');
  await page.locator('#codeforces-problems .cf-explorer-summary').click();
  if (await page.locator('[data-cf-status-tab="unsolved"]').isEnabled()) fail('a legacy partial snapshot incorrectly enabled Unsubmitted');
  if (!(await page.locator('[data-cf-status-tab="attempted"]').isEnabled()) || !(await page.locator('[data-cf-status-tab="solved"]').isEnabled())) fail('known positive states were hidden with a partial snapshot');
  if (!(await page.locator('[data-problem-key="99999-D"]').textContent()).includes('Unknown')) fail('a problem absent from a partial snapshot was falsely labelled Unsubmitted');

  // Reconnection performs a full refresh; the new v2 snapshot then safely enables Unsubmitted.
  allowLinkedHistory = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('Full submission history'), null, { timeout: 30000 });
  if (!(await page.locator('[data-cf-status-tab="unsolved"]').isEnabled())) fail('reconnection did not replace the partial snapshot with a complete history');
  const freshSnapshot = await page.evaluate(() => JSON.parse(localStorage.getItem('limitless.competition.codeforces-replacement-snapshot.v1') || '{}'));
  if (freshSnapshot.version !== 2 || !Array.isArray(freshSnapshot.submittedKeys) || !Array.isArray(freshSnapshot.recentEntries)) fail('the complete submission snapshot was not upgraded to v2');

  // A failed refresh may use the last complete v2 snapshot, but it must say that it is stale.
  allowLinkedHistory = false;
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#cf-submission-status')?.textContent.includes('last complete'), null, { timeout: 30000 });
  if (await page.locator('#codeforces-problems').getAttribute('open') !== null) fail('the explorer should remain collapsed after the stale-history reload');
  await page.locator('#codeforces-problems .cf-explorer-summary').click();
  if (!(await page.locator('[data-cf-status-tab="unsolved"]').isEnabled())) fail('a complete stale snapshot was not usable offline');

  if (pageErrors.length) fail('page errors: ' + pageErrors.join(' | '));
  console.log('Codeforces submission-status browser acceptance passed: official verdicts, pending submissions, rejudges, revisit/bookmark state, signed-out safety, legacy snapshots and reconnect refresh.');
} finally {
  await context.close();
  await browser.close();
}
