import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config – see https://playwright.dev/docs/test-configuration
 * Two projects:
 *  - ui  : browser tests on https://www.saucedemo.com   (tests/ui)
 *  - api : API tests on https://restful-booker.herokuapp.com (tests/api)
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,       // fail CI if a test.only was left in the code
  retries: process.env.CI ? 2 : 0,    // retry only on CI
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',          // open failed tests in the Trace viewer
    testIdAttribute: 'data-test',     // saucedemo elements use data-test="..."
  },
  projects: [
    // TODO (week 1, day 5): add a "setup" project that logs in once and saves the storage state
    //   see https://playwright.dev/docs/auth
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
