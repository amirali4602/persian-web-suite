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
    if (app.name === "cafe") {
      await page.route("**/api/v1/tables/**/menu", (route) => route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          cafe: { name: "کافه‌نگار", slug: "cafe-negar" },
          table: { id: "e2e-table", label: "04" },
          menuItems: [{ id: "e2e-latte", name: "لاته", category: "قهوه گرم", description: "قهوه و شیر", note: "کلاسیک", price: 155000, modifiers: [] }]
        })
      }));
    }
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

test("Chashni frontend consumes catalogue/menu API and submits a reservation", async ({ page }) => {
  const restaurant = {
    id: "restaurant-1",
    name: "نارنج",
    slug: "narenj",
    description: "غذاهای شمالی با سبزی‌های تازه.",
    branches: [{ id: "branch-1", name: "شعبه گلسار", address: "رشت، گلسار" }]
  };
  const menuItem = {
    id: "menu-1",
    name: "میرزاقاسمی",
    description: "بادمجان دودی و سیر تازه",
    price: 185000
  };
  await page.route("**/api/v1/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() === "GET" && url.pathname === "/api/v1/restaurants") {
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [restaurant] }) });
    }
    if (request.method() === "GET" && url.pathname === "/api/v1/restaurants/narenj") {
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: { ...restaurant, menuItems: [menuItem] } }) });
    }
    if (request.method() === "POST" && url.pathname === "/api/v1/branches/branch-1/reservations") {
      const body = request.postDataJSON();
      expect(body).toMatchObject({ guestName: "آزمایش", partySize: 2 });
      return route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ data: {
          id: "reservation-e2e",
          branchId: "branch-1",
          guestName: body.guestName,
          startsAt: body.startsAt,
          partySize: body.partySize,
          status: "pending"
        } })
      });
    }
    return route.continue();
  });

  await page.goto("http://127.0.0.1:5173");
  await expect(page.getByRole("heading", { name: "نارنج" })).toBeVisible();
  await page.getByRole("button", { name: /مشاهده‌ی منوی نارنج/ }).click();
  await expect(page.getByText("میرزاقاسمی")).toBeVisible();
  await page.getByRole("button", { name: "درخواست رزرو میز" }).click();
  const dialog = page.getByRole("dialog", { name: /رزرو میز در نارنج/ });
  await dialog.getByLabel("نام شما").fill("آزمایش");
  await dialog.getByLabel("تاریخ").fill("2027-01-10");
  await dialog.getByRole("button", { name: "ثبت درخواست رزرو" }).click();
  await expect(page.getByRole("dialog", { name: "ممنون، آزمایش!" })).toContainText("reservation-e2e");
});

test("Ketabkhane reads seeded books and creates a server-priced unpaid order", async ({ page }) => {
  await page.goto("http://127.0.0.1:5175");
  await expect(page.getByRole("heading", { name: "در ستایش سایه‌ها" })).toBeVisible();
  await page.getByRole("button", { name: "افزودن +", exact: false }).first().click();
  await page.getByRole("button", { name: /سبد خرید/ }).click();
  await page.getByLabel("نام گیرنده").fill("آزمایش");
  await page.getByLabel("شماره تماس").fill("09123456789");
  await page.getByRole("button", { name: "ثبت سفارش" }).click();
  await expect(page.getByRole("heading", { name: "سفارش ثبت شد." })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("KB-");
  await expect(page.getByRole("dialog")).toContainText("پرداخت نشده است");
});

test("Pooshak reads seeded fashion variants and creates a server-priced unpaid order", async ({ page }) => {
  await expect.poll(async () => (await page.request.get("http://127.0.0.1:41004/api/health")).status()).toBe(200);
  await page.goto("http://127.0.0.1:5176");
  await expect(page.getByRole("heading", { name: "پیراهن اورسایز" })).toBeVisible();
  await page.getByRole("button", { name: "مشاهده‌ی پیراهن اورسایز" }).click();
  const product = page.getByRole("dialog", { name: "پیراهن اورسایز" });
  await product.getByRole("button", { name: "S" }).click();
  await product.getByRole("button", { name: "شیری" }).click();
  await expect(product.getByText(/OS-S-CRM/)).toBeVisible();
  await product.getByRole("button", { name: "افزودن به سبد" }).click();
  await page.getByRole("button", { name: /سبد خرید/ }).click();
  const cart = page.getByRole("dialog", { name: "سبد خرید" });
  await cart.getByLabel("نام و نام خانوادگی").fill("آزمایش مرورگر");
  await cart.getByLabel("ایمیل").fill("pooshak-e2e@example.com");
  await cart.getByLabel("شماره تماس").fill("09123456789");
  await cart.getByRole("button", { name: "ثبت سفارش و دریافت شماره" }).click();
  await expect(page.getByRole("heading", { name: "سفارش دریافت شد." })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("PS-");
  await expect(page.getByRole("dialog")).toContainText("پرداخت‌نشده");
});

test("Roydadino reads seeded events and creates a server-priced unpaid ticket booking", async ({ page }) => {
  await expect.poll(async () => (await page.request.get("http://127.0.0.1:41005/api/health/ready")).status()).toBe(200);
  await page.goto("http://127.0.0.1:5177");
  await expect(page.getByRole("heading", { name: "شب موسیقی مستقل" })).toBeVisible();
  await page.getByRole("button", { name: "جزئیات رویداد شب موسیقی مستقل" }).click();
  const event = page.getByRole("dialog", { name: "شب موسیقی مستقل" });
  await event.getByRole("button", { name: /ویژه/ }).click();
  await event.getByRole("combobox", { name: "تعداد بلیت" }).selectOption("2");
  await event.getByRole("button", { name: "افزودن بلیت به سبد" }).click();
  await page.getByRole("button", { name: /سبد بلیت/ }).click();
  const cart = page.getByRole("dialog", { name: "سبد بلیت" });
  await cart.getByLabel("نام و نام خانوادگی").fill("آزمایش مرورگر");
  await cart.getByLabel("ایمیل").fill("roy dadino-e2e@example.test".replace(" ", ""));
  await cart.getByRole("button", { name: "ثبت رزرو و دریافت بلیت" }).click();
  await expect(page.getByRole("heading", { name: "رزرو ثبت شد." })).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("RD-");
  await expect(page.getByRole("dialog")).toContainText("در انتظار پرداخت");
});
