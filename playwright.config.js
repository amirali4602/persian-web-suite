import { defineConfig, devices } from "@playwright/test";

const apps = [
  { name: "restaurant", port: 5173 },
  { name: "cafe", port: 5174 },
  { name: "bookstore", port: 5175 },
  { name: "fashion", port: 5176 },
  { name: "events", port: 5177 }
];

export default defineConfig({
  testDir: "./test/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    headless: true
  },
  webServer: apps.map(({ name, port }) => ({
    command: `npm --prefix apps/${name}/frontend run dev`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }))
});
