import {defineConfig, devices} from '@playwright/test';

const port = 4555;

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  retries: process.env.CI ? 1 : 0,
  use: {baseURL: `http://localhost:${port}`, locale: 'en-US', colorScheme: 'light', trace: 'on-first-retry'},
  // The one that goes to production, with its security headers
  webServer: {
    command: `yarn build && yarn start -p ${port}`,
    url: `http://localhost:${port}`,
    timeout: 180_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {name: 'computer', use: {...devices['Desktop Chrome']}},
    {name: 'phone', use: {...devices['Pixel 7']}},
  ],
});
