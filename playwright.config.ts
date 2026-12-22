import { defineConfig, devices } from "@playwright/test";

const frontendPort =
  process.env.TEST_FRONTEND_PORT || process.env.PORT || "3000";
const frontendUrl = `http://localhost:${frontendPort}`;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: frontendUrl,
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: "yarn dev",
    url: frontendUrl,
    env: { PORT: frontendPort },
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
