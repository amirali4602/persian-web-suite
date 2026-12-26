import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./test/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    headless: true
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:41001/api/health",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
