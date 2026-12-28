import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

const restaurant = {
  id: "seed-restaurant-narenj",
  name: "نارنج",
  slug: "narenj",
  description: "غذاهای شمالی با سبزی‌های تازه و دستورهای خانگی.",
  branches: [{ id: "seed-branch-narenj", name: "شعبه گلسار", address: "رشت، گلسار" }]
};
const menuItems = [
  { id: "seed-menu-mirza", name: "میرزاقاسمی", description: "بادمجان دودی، سیر تازه و تخم‌مرغ", price: 185000 },
  { id: "seed-menu-baghali", name: "باقالی‌قاتق", description: "باقالی رشتی، شوید و تخم‌مرغ", price: 210000 }
];
const reservation = {
  id: "reservation-123",
  branchId: "seed-branch-narenj",
  guestName: "آزمایش",
  startsAt: "2027-01-10T15:30:00.000Z",
  partySize: 2,
  status: "pending",
  createdAt: "2026-12-27T00:00:00.000Z"
};
const jsonResponse = (data, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => data
});

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(async (url, options = {}) => {
    if (url.endsWith("/api/v1/restaurants")) return jsonResponse({ data: [restaurant] });
    if (url.endsWith("/api/v1/restaurants/narenj")) return jsonResponse({ data: { ...restaurant, menuItems } });
    if (url.includes("/reservations") && options.method === "POST") return jsonResponse({ data: reservation }, 201);
    if (url.endsWith("/api/v1/orders") && options.method === "POST") return jsonResponse({ data: { id: "order-456", customerName: "آزمایش", total: 370000, status: "received", paymentStatus: "unpaid", trackingToken: "A".repeat(43) } }, 201);
    if (url.includes("/api/v1/orders/track/")) return jsonResponse({ data: { id: "order-456", customerName: "آزمایش", status: "preparing", paymentStatus: "unpaid", total: 370000, items: [{ itemName: "میرزاقاسمی", quantity: 1, lineTotal: 185000 }] } });
    throw new Error(`Unexpected request: ${url}`);
  }));
});

afterEach(() => vi.unstubAllGlobals());

describe("چاشنی customer discovery and API integration", () => {
  it("renders a Persian RTL discovery experience from the API catalogue", async () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(await screen.findByRole("heading", { name: /امروز چی می‌چسبه/ })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "نارنج" })).toBeInTheDocument();
  });

  it("filters API restaurants by category", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "نارنج" });
    fireEvent.click(screen.getByRole("button", { name: "سنتی" }));
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "ایرانی" }));
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(1);
  });

  it("searches restaurant names and menu tags", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "نارنج" });
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی رستوران یا غذا" }), { target: { value: "میرزاقاسمی" } });
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(1);
  });

  it("loads the selected restaurant menu from its detail endpoint and adds an item", async () => {
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    const dialog = await screen.findByRole("dialog");
    expect(await within(dialog).findByRole("heading", { name: "نارنج" })).toBeInTheDocument();
    expect(await within(dialog).findByText("میرزاقاسمی")).toBeInTheDocument();
    fireEvent.click(within(dialog).getAllByRole("button", { name: "افزودن +" })[0]);
    expect(screen.getByRole("status")).toHaveTextContent("میرزاقاسمی به سبد اضافه شد");
    fireEvent.click(screen.getByRole("button", { name: /سبد سفارش/ }));
    expect(screen.getByRole("dialog", { name: "سبد سفارش" })).toHaveTextContent("میرزاقاسمی");
  });

  it("posts a reservation to the selected branch and shows the persisted confirmation", async () => {
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    fireEvent.click(await screen.findByRole("button", { name: "درخواست رزرو میز" }));
    const dialog = screen.getByRole("dialog", { name: /رزرو میز در نارنج/ });
    fireEvent.change(within(dialog).getByLabelText("نام شما"), { target: { value: "آزمایش" } });
    fireEvent.change(within(dialog).getByLabelText("تاریخ"), { target: { value: "2027-01-10" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "ثبت درخواست رزرو" }));
    expect(await screen.findByRole("dialog", { name: "ممنون، آزمایش!" })).toHaveTextContent("درخواست شما");
    const reservationRequest = fetch.mock.calls.find(([url, options]) => url.includes("/reservations") && options.method === "POST");
    expect(reservationRequest).toBeTruthy();
    expect(JSON.parse(reservationRequest[1].body)).toMatchObject({
      guestName: "آزمایش",
      partySize: 2
    });
    expect(reservationRequest[0]).toContain("seed-branch-narenj");
  });

  it("shows a recoverable error when the API catalogue is unavailable", async () => {
    fetch.mockRejectedValueOnce(new Error("network unavailable"));
    render(<App />);
    expect(await screen.findByRole("alert")).toHaveTextContent("دریافت رستوران‌ها ناموفق بود");
    fireEvent.click(screen.getByRole("button", { name: "تلاش دوباره" }));
    expect(await screen.findByRole("heading", { name: "نارنج" })).toBeInTheDocument();
  });

  it("explains reservation capacity conflicts and keeps the form available", async () => {
  fetch.mockImplementation(async (url, options = {}) => {
    if (url.endsWith("/api/v1/restaurants")) return jsonResponse({ data: [restaurant] });
    if (url.endsWith("/api/v1/restaurants/narenj")) return jsonResponse({ data: { ...restaurant, menuItems } });
    if (url.includes("/reservations") && options.method === "POST") {
      return jsonResponse({ error: "RESERVATION_CAPACITY_EXCEEDED", message: "capacity exceeded" }, 409);
    }
    throw new Error(`Unexpected request: ${url}`);
  });
  render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
  fireEvent.click(await screen.findByRole("button", { name: "درخواست رزرو میز" }));
  const dialog = screen.getByRole("dialog", { name: /رزرو میز در نارنج/ });
  fireEvent.change(within(dialog).getByLabelText("نام شما"), { target: { value: "آزمایش" } });
  fireEvent.change(within(dialog).getByLabelText("تاریخ"), { target: { value: "2027-01-10" } });
  fireEvent.click(within(dialog).getByRole("button", { name: "ثبت درخواست رزرو" }));
  expect(await within(dialog).findByRole("alert")).toHaveTextContent("ظرفیت این بازه تکمیل شده است");
  expect(within(dialog).getByRole("button", { name: "ثبت درخواست رزرو" })).toBeEnabled();
});
});


  it("submits a persisted pickup order and shows its server confirmation", async () => {
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    const menuDialog = await screen.findByRole("dialog");
    fireEvent.click(within(menuDialog).getAllByRole("button", { name: "افزودن +" })[0]);
    fireEvent.click(screen.getByRole("button", { name: /سبد سفارش/ }));
    const cartDialog = screen.getByRole("dialog", { name: "سبد سفارش" });
    fireEvent.change(within(cartDialog).getByLabelText("نام شما"), { target: { value: "آزمایش" } });
    fireEvent.change(within(cartDialog).getByLabelText("شماره تماس"), { target: { value: "09121234567" } });
    fireEvent.click(within(cartDialog).getByRole("button", { name: "ثبت نهایی سفارش" }));
    const confirmation = await screen.findByRole("dialog", { name: /ممنون، آزمایش/ });
    expect(confirmation).toHaveTextContent("۳۷۰");
    expect(confirmation).toHaveTextContent("کد خصوصی پیگیری");
    fireEvent.click(within(confirmation).getByRole("button", { name: "پیگیری وضعیت سفارش" }));
    expect(await within(confirmation).findByRole("status")).toHaveTextContent("preparing");
    const request = fetch.mock.calls.find(([url, options]) => url.endsWith("/api/v1/orders") && options.method === "POST");
    expect(request).toBeTruthy();
    expect(JSON.parse(request[1].body)).toMatchObject({
      branchId: "seed-branch-narenj",
      customerName: "آزمایش",
      customerPhone: "09121234567",
      fulfillmentMethod: "pickup",
      items: [{ menuItemId: "seed-menu-mirza", quantity: 1 }]
    });
  });

  it("keeps the cart and displays a recoverable error when an order item becomes unavailable", async () => {
    fetch.mockImplementation(async (url, options = {}) => {
      if (url.endsWith("/api/v1/restaurants")) return jsonResponse({ data: [restaurant] });
      if (url.endsWith("/api/v1/restaurants/narenj")) return jsonResponse({ data: { ...restaurant, menuItems } });
      if (url.endsWith("/api/v1/orders") && options.method === "POST") {
        return jsonResponse({ error: "ORDER_ITEMS_UNAVAILABLE", message: "not available" }, 409);
      }
      throw new Error(`Unexpected request: ${url}`);
    });
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    fireEvent.click(within(await screen.findByRole("dialog")).getAllByRole("button", { name: "افزودن +" })[0]);
    fireEvent.click(screen.getByRole("button", { name: /سبد سفارش/ }));
    const cartDialog = screen.getByRole("dialog", { name: "سبد سفارش" });
    fireEvent.change(within(cartDialog).getByLabelText("نام شما"), { target: { value: "آزمایش" } });
    fireEvent.change(within(cartDialog).getByLabelText("شماره تماس"), { target: { value: "09121234567" } });
    fireEvent.click(within(cartDialog).getByRole("button", { name: "ثبت نهایی سفارش" }));
    expect(await within(cartDialog).findByRole("alert")).toHaveTextContent("یکی از غذاها دیگر موجود نیست");
    expect(within(cartDialog).getByText("میرزاقاسمی")).toBeInTheDocument();
  });
