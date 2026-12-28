import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import App from "./App.jsx";

const books = [
  { id: "shadows", title: "در ستایش سایه‌ها", author: "جون‌ایچیرو تانیزاکی", publisher: "نشر چشمه", category: "جستار", price: 245000, isbn: "978-600-229-001-1", stock: 12, rating: "۴٫۸", year: 1404, cover: "green", blurb: "توضیح", tags: ["هنر"] },
  { id: "garden", title: "باغ واژه‌ها", author: "آنا گاوالدا", publisher: "نشر ثالث", category: "داستان", price: 185000, isbn: "978-600-405-112-2", stock: 8, rating: "۴٫۶", year: 1403, cover: "rust", blurb: "توضیح", tags: ["ادبیات"] },
  { id: "rain", title: "خانه‌ای در باران", author: "گلی ترقی", publisher: "نشر نیلوفر", category: "داستان", price: 210000, isbn: "978-964-448-901-3", stock: 5, rating: "۴٫۹", year: 1405, cover: "blue", blurb: "توضیح", tags: ["خاطره"] },
  { id: "hafez", title: "گزیده‌ی غزلیات حافظ", author: "حافظ شیرازی", publisher: "نشر سخن", category: "شعر", price: 165000, isbn: "978-964-372-881-4", stock: 18, rating: "۵٫۰", year: 1402, cover: "cream", blurb: "توضیح", tags: ["شعر کلاسیک"] },
  { id: "thinking", title: "هنر شفاف اندیشیدن", author: "رولف دوبلی", publisher: "نشر چشمه", category: "روان‌شناسی", price: 295000, isbn: "978-600-229-542-9", stock: 7, rating: "۴٫۵", year: 1401, cover: "black", blurb: "توضیح", tags: ["تفکر"] },
  { id: "universe", title: "جهان در پوست گردو", author: "استیون هاوکینگ", publisher: "نشر مازیار", category: "علم", price: 320000, isbn: "978-964-578-120-7", stock: 4, rating: "۴٫۷", year: 1400, cover: "violet", blurb: "توضیح", tags: ["فیزیک"] },
  { id: "smallthings", title: "چیزهای کوچک", author: "کلر کیگان", publisher: "نشر برج", category: "داستان", price: 155000, isbn: "978-622-725-440-1", stock: 14, rating: "۴٫۷", year: 1405, cover: "orange", blurb: "توضیح", tags: ["رمان"] },
  { id: "philosophy", title: "تسلی‌بخشی‌های فلسفه", author: "آلن دوباتن", publisher: "نشر ققنوس", category: "فلسفه", price: 275000, isbn: "978-964-311-882-0", stock: 9, rating: "۴٫۶", year: 1403, cover: "sand", blurb: "توضیح", tags: ["فلسفه"] }
];

function mockFetch(orderResponse = { order: { orderNumber: "KB-TEST", total: 490000, count: 2, titles: ["در ستایش سایه‌ها"], paymentStatus: "unpaid" } }) {
  return vi.fn(async (url, options = {}) => {
    if (String(url).endsWith("/api/v1/books")) return { ok: true, json: async () => ({ items: books, total: books.length }) };
    if (String(url).endsWith("/api/v1/orders")) {
      const payload = JSON.parse(options.body);
      return { ok: true, status: 201, json: async () => orderResponse, submitted: payload };
    }
    throw new Error("Unexpected request " + url);
  });
}

describe("کتاب‌خانه database-backed catalogue", () => {
  beforeEach(() => vi.stubGlobal("fetch", mockFetch()));
  afterEach(() => vi.unstubAllGlobals());

  it("renders a Persian RTL, search-first catalogue from the API", async () => {
    render(<App />);
    expect(await screen.findByRole("heading", { name: /کتاب بعدی‌ات/ })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "در ستایش سایه‌ها" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(8);
  });

  it("searches by title, author or subject", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی عنوان، نویسنده یا موضوع" }), { target: { value: "حافظ" } });
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "گزیده‌ی غزلیات حافظ" })).toBeInTheDocument();
  });

  it("filters and sorts the database-backed catalogue", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.click(screen.getByRole("button", { name: "شعر" }));
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "همه" }));
    fireEvent.change(screen.getByRole("combobox", { name: "مرتب‌سازی کتاب‌ها" }), { target: { value: "price" } });
    expect(document.querySelector(".catalogue-card h3")).toHaveTextContent("چیزهای کوچک");
  });

  it("opens details and adds an available book to the basket", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.click(screen.getByRole("button", { name: "جزئیات کتاب در ستایش سایه‌ها" }));
    const dialog = screen.getByRole("dialog", { name: "در ستایش سایه‌ها" });
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    expect(screen.getByRole("dialog", { name: "سبد خرید" })).toHaveTextContent("در ستایش سایه‌ها");
  });

  it("submits only book IDs and quantities; the server supplies prices", async () => {
    const fetchMock = mockFetch();
    vi.stubGlobal("fetch", fetchMock);
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.click(screen.getByRole("button", { name: "افزودن +", exact: false }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    fireEvent.change(screen.getByLabelText("نام گیرنده"), { target: { value: "مشتری آزمایشی" } });
    fireEvent.change(screen.getByLabelText("شماره تماس"), { target: { value: "09123456789" } });
    fireEvent.click(screen.getByRole("button", { name: "ثبت سفارش" }));
    await waitFor(() => expect(screen.getByRole("heading", { name: "سفارش ثبت شد." })).toBeInTheDocument());
    const orderCall = fetchMock.mock.calls.find(([url]) => String(url).endsWith("/api/v1/orders"));
    expect(JSON.parse(orderCall[1].body).items).toEqual([{ bookId: "shadows", quantity: 1 }]);
    expect(JSON.parse(orderCall[1].body).items[0]).not.toHaveProperty("price");
  });

  it("keeps a book in the reading list", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.click(screen.getByRole("button", { name: "افزودن باغ واژه‌ها به فهرست مطالعه" }));
    fireEvent.click(screen.getByRole("button", { name: /فهرست مطالعه،/ }));
    expect(screen.getByRole("dialog", { name: "فهرست مطالعه" })).toHaveTextContent("باغ واژه‌ها");
  });

  it("surfaces stock conflicts without clearing the basket", async () => {
    const failed = mockFetch({ message: "موجودی کافی نیست." });
    failed.mockImplementation(async (url) => {
      if (String(url).endsWith("/api/v1/books")) return { ok: true, json: async () => ({ items: books }) };
      return { ok: false, json: async () => ({ message: "موجودی کافی نیست." }) };
    });
    vi.stubGlobal("fetch", failed);
    render(<App />);
    await screen.findByRole("heading", { name: "در ستایش سایه‌ها" });
    fireEvent.click(screen.getByRole("button", { name: "افزودن +", exact: false }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    fireEvent.change(screen.getByLabelText("نام گیرنده"), { target: { value: "مشتری آزمایشی" } });
    fireEvent.change(screen.getByLabelText("شماره تماس"), { target: { value: "09123456789" } });
    fireEvent.click(screen.getByRole("button", { name: "ثبت سفارش" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("موجودی کافی نیست.");
    expect(screen.getByRole("dialog", { name: "سبد خرید" })).toBeInTheDocument();
  });
});
