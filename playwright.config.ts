// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // your test folder
  timeout: 30000, // optional global timeout
  reporter: [
    ['list'], // prints results in terminal
    ['html', { outputFolder: 'playwright-report', open: 'always' }], // HTML report
    ['json', { outputFile: 'playwright-report/report.json' }] // optional JSON
  ],
  use: {
    headless: true,
    // other context options if needed
  },
});
