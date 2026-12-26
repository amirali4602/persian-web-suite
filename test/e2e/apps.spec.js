import { test, expect } from "@playwright/test";

const applications = [
  { name: "restaurant", port: 5173, apiPort: 41001 },
  { name: "cafe", port: 5174, apiPort: 41002 },
  { name: "bookstore", port: 5175, apiPort: 41003 },
  { name: "fashion", port: 5176, apiPort: 41004 },
  { name: "events", port: 5177, apiPort: 41005 }
];

for (const app of applications) {
  test(`${app.name} frontend and API start together with Persian RTL`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:${app.port}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "fa");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("main[dir='rtl']")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const apiResponse = await page.request.get(`http://127.0.0.1:${app.apiPort}/api/health`);
    expect(apiResponse.status()).toBe(200);
    expect(await apiResponse.json()).toMatchObject({
      status: "ok",
      application: app.name
    });
  });
}
