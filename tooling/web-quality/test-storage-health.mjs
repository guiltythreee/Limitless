import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const baseUrl = (process.env.LIMITLESS_STORAGE_HEALTH_BASE_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const response = await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
  assert.ok(response && response.ok(), 'the local Limitless page must load');

  await page.evaluate(async () => {
    const api = await import('/shared/storage-health.mjs');
    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: {
        estimate: async () => ({ usage: 512, quota: 1024 }),
        persisted: async () => false,
        persist: async () => true,
      },
    });
    window.__storageHealthApi = api;
    api.reportStorageFailure(
      'Browser fixture',
      'save progress',
      new DOMException('Quota exceeded', 'QuotaExceededError'),
      async () => {
        window.__storageRetrySaved = true;
        return true;
      },
    );
  });

  const panel = page.getByRole('region', { name: 'Local storage recovery warning' });
  await panel.waitFor({ state: 'visible' });
  assert.ok(await page.getByRole('alert').filter({ hasText: 'latest change may not be durable' }).count());
  assert.ok(await page.getByText('Browser fixture: save progress failed (storage quota exceeded) (QuotaExceededError).').count());

  await page.getByRole('button', { name: 'Check storage' }).click();
  await page.getByRole('status').filter({ hasText: 'Estimated usage: 512 B of 1.0 KB' }).waitFor({ state: 'visible' });

  await page.getByRole('button', { name: 'Protect this device' }).click();
  await page.getByRole('status').filter({ hasText: 'The browser granted persistent storage' }).waitFor({ state: 'visible' });

  await page.getByRole('button', { name: 'Retry save' }).click();
  await page.waitForFunction(() => window.__storageRetrySaved === true);
  await panel.waitFor({ state: 'hidden' });

  await page.evaluate(() => {
    window.__storageHealthApi.reportStorageFailure('Read fixture', 'read progress', new Error('storage unavailable'));
  });
  await panel.waitFor({ state: 'visible' });
  assert.equal(await page.getByRole('button', { name: 'Retry save' }).count(), 0, 'read failures must not offer a write retry');
  await page.evaluate(() => window.__storageHealthApi.reportStorageRecovered('Read fixture'));
  await panel.waitFor({ state: 'hidden' });

  console.log('Shared storage health browser regression passed: quota warning, estimate, explicit persistence request, write retry and read-failure recovery.');
} finally {
  await browser.close();
}
