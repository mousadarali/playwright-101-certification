import { defineConfig } from '@playwright/test';
import 'dotenv/config'; // loads .env (used later for TestMu AI cloud keys)

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Use the Google Chrome already installed on this computer (no browser download).
    channel: 'chrome',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
