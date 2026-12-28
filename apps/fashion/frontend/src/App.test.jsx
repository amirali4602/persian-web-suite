import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import App from "./App.jsx";

const variants = [
  { id: "v-os-s", sku: "OS-S-CRM", size: "S", color: "شیری", price: 1280000, stock: 5 },
  { id: "v-os-m", sku: "OS-M-CRM", size: "M", color: "شیری", price: 1280000, stock: 8 },
  { id: "v-os-lc", sku: "OS-L-CHR", size: "L", color: "ذغالی", price: 1280000, stock: 3 }
];
const catalogue = [
  { id: "p1", title: "پیراهن اورسایز", slug: "overshirt", description: "فرم پنبه‌ای", collection: { title: "لباس روزمره", slug: "everyday" }, variants },
  { id: "p2", title: "ترنچ کوتاه", slug: "trench", description: "لایه سبک", collection: { title: "لایه‌های بیرونی", slug: "outerwear" }, variants: [{ id: "v-tr", sku: "TR-M-SND", size: "M", color: "خاکی", price: 3450000, stock: 2 }] },
  { id: "p3", title: "کیف پارچه‌ای استودیو", slug: "tote", description: "اکسسوری", collection: { title: "اکسسوری", slug: "accessories" }, variants: [{ id: "v-tote", sku: "TB-ONE-NAT", size: "ONE", color: "طبیعی", price: 690000, stock: 12 }] }
];
const orderFixture = { id: "o1", orderNumber: "PS-ABC123", customerName: "مینا", status: "received", paymentStatus: "unpaid", total: 2560000, createdAt: "2026-12-28T00:00:00.000Z", items: [{ productTitle: "پیراهن اورسایز", sku: "OS-S-CRM", size: "S", color: "شیری", unitPrice: 1280000, quantity: 2, lineTotal: 2560000 }] };

function mockApi() {
  const fetchMock = vi.fn(async (url, options = {}) => {
    if (String(url).includes("/collections")) return new Response(JSON.stringify({ collections: [{ title: "لباس روزمره" }, { title: "لایه‌های بیرونی" }, { title: "اکسسوری" }] }), { status: 200 });
    if (String(url).includes("/products")) return new Response(JSON.stringify({ products: catalogue, total: catalogue.length }), { status: 200 });
    if (String(url).includes("/orders")) {
      const payload = JSON.parse(options.body);
      if (payload.items?.[0]?.price !== undefined) return new Response(JSON.stringify({ error: "INVALID_ORDER" }), { status: 400 });
      return new Response(JSON.stringify({ order: orderFixture }), { status: 201 });
    }
    return new Response("{}", { status: 404 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("پوشاک fashion collections", () => {
  beforeEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); mockApi(); });

  it("renders the Persian RTL campaign and database catalogue", async () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /فراتر از/ })).toBeInTheDocument();
    await waitFor(() => expect(document.querySelectorAll(".fashion-card")).toHaveLength(3));
  });

  it("filters products by collection through the API", async () => {
    const fetchMock = vi.mocked(fetch);
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.click(screen.getByRole("button", { name: "لایه‌های بیرونی" }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("collection=outerwear"), expect.anything()));
  });

  it("searches product names through the API", async () => {
    const fetchMock = vi.mocked(fetch);
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی محصول" }), { target: { value: "پنبه‌ای" } });
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("q="), expect.anything()));
  });

  it("sorts products through the API", async () => {
    const fetchMock = vi.mocked(fetch);
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.change(screen.getByRole("combobox", { name: "مرتب‌سازی محصولات" }), { target: { value: "price" } });
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("sort=price"), expect.anything()));
  });

  it("selects a size and color variant and adds it to the cart", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.click(screen.getByRole("button", { name: "مشاهده‌ی پیراهن اورسایز" }));
    const dialog = screen.getByRole("dialog", { name: "پیراهن اورسایز" });
    fireEvent.click(within(dialog).getByRole("button", { name: "L" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "ذغالی" }));
    expect(within(dialog).getByText(/OS-L-CHR/)).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    expect(screen.getByRole("dialog", { name: "سبد خرید" })).toHaveTextContent("L · ذغالی");
  });

  it("saves a product to the wishlist", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.click(screen.getByRole("button", { name: "افزودن پیراهن اورسایز به علاقه‌مندی" }));
    fireEvent.click(screen.getByRole("button", { name: /فهرست علاقه‌مندی/ }));
    expect(screen.getByRole("dialog", { name: "علاقه‌مندی‌ها" })).toHaveTextContent("پیراهن اورسایز");
  });

  it("submits only variant IDs and quantities and displays the persisted unpaid order", async () => {
    const fetchMock = vi.mocked(fetch);
    render(<App />);
    await screen.findByRole("heading", { name: "پیراهن اورسایز" });
    fireEvent.click(screen.getByRole("button", { name: "مشاهده‌ی پیراهن اورسایز" }));
    fireEvent.click(within(screen.getByRole("dialog", { name: "پیراهن اورسایز" })).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    const dialog = screen.getByRole("dialog", { name: "سبد خرید" });
    fireEvent.change(within(dialog).getByLabelText("نام و نام خانوادگی"), { target: { value: "مینا" } });
    fireEvent.change(within(dialog).getByLabelText("ایمیل"), { target: { value: "mina@example.com" } });
    fireEvent.change(within(dialog).getByLabelText("شماره تماس"), { target: { value: "09123456789" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "ثبت سفارش و دریافت شماره" }));
    await screen.findByRole("heading", { name: "سفارش دریافت شد." });
    const orderCall = fetchMock.mock.calls.find(([url]) => String(url).includes("/orders"));
    const payload = JSON.parse(orderCall[1].body);
    expect(payload.items).toEqual([{ variantId: "v-os-s", quantity: 1 }]);
    expect(payload.total).toBeUndefined();
    expect(screen.getByText("PS-ABC123")).toBeInTheDocument();
    expect(screen.getByText(/پرداخت‌نشده/)).toBeInTheDocument();
  });
});
