import { test, expect } from "@playwright/test";

const applications = [
  { name: "restaurant", port: 5173 },
  { name: "cafe", port: 5174 },
  { name: "bookstore", port: 5175 },
  { name: "fashion", port: 5176 },
  { name: "events", port: 5177 }
];

for (const app of applications) {
  test(`${app.name} renders a Persian RTL landing page`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:${app.port}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "fa");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("main[dir='rtl']")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}
