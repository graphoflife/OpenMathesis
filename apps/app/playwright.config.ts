import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

/**
 * End-to-end tests against the production build (`pnpm build` first).
 * They use the installed Google Chrome (`channel: 'chrome'`), so no browser
 * download is needed. Three viewports: desktop, tablet, phone.
 * The `screenshots` project is only run on request (pnpm screenshots).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: 'chrome',
    trace: 'retain-on-failure',
    serviceWorkers: 'block',
    colorScheme: 'light',
  },
  projects: [
    {
      name: 'desktop',
      testIgnore: /screenshots/,
      use: { viewport: { width: 1280, height: 800 } },
    },
    {
      name: 'tablet',
      testIgnore: /screenshots/,
      use: { viewport: { width: 820, height: 1180 }, hasTouch: true, deviceScaleFactor: 2 },
    },
    {
      name: 'phone',
      testIgnore: /screenshots/,
      use: { ...devices['Pixel 7'], channel: 'chrome' },
    },
    {
      name: 'screenshots',
      testMatch: /screenshots\.ts/,
    },
  ],
  webServer: {
    command: 'pnpm preview',
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
})
