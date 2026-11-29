import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e', timeout: 90000, fullyParallel: false, workers: 1,
  reporter: [['list'], ['json', { outputFile: 'docs/evidence/static-silver/playwright-results.json' }]],
  use: { baseURL: 'http://127.0.0.1:4317', headless: true, deviceScaleFactor: 1 },
  webServer: { command: process.env.TAROT_TEST_SERVER || 'npm run dev', url: 'http://127.0.0.1:4317/audit.html', reuseExistingServer: true, timeout: 120000 },
});
