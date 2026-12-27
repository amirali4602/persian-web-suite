import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("پوشاک fashion collections", () => {
  it("renders a Persian RTL campaign and product collection", () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /فراتر از/ })).toBeInTheDocument();
    expect(document.querySelectorAll(".fashion-card")).toHaveLength(6);
  });

  it("filters products by collection", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole("button", { name: "لایه‌های بیرونی" })[1]);
    expect(document.querySelectorAll(".fashion-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "ترنچ کوتاه" })).toBeInTheDocument();
  });

  it("searches product names and descriptions", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی محصول" }), { target: { value: "پنبه‌ای" } });
    expect(document.querySelectorAll(".fashion-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "پیراهن اورسایز" })).toBeInTheDocument();
  });

  it("sorts products by price", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("combobox", { name: "مرتب‌سازی محصولات" }), { target: { value: "price" } });
    expect(document.querySelector(".fashion-card h3")).toHaveTextContent("کیف پارچه‌ای استودیو");
  });

  it("selects a size and color variant and adds it to the cart", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "مشاهده‌ی پیراهن اورسایز" }));
    const dialog = screen.getByRole("dialog", { name: "پیراهن اورسایز" });
    fireEvent.click(within(dialog).getByRole("button", { name: "L" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "ذغالی" }));
    expect(within(dialog).getByText(/OS-L-CHR/)).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    const cart = screen.getByRole("dialog", { name: "سبد خرید" });
    expect(cart).toHaveTextContent("پیراهن اورسایز");
    expect(cart).toHaveTextContent("L · ذغالی");
  });

  it("saves a product to the wishlist", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "افزودن ترنچ کوتاه به علاقه‌مندی" }));
    fireEvent.click(screen.getByRole("button", { name: /فهرست علاقه‌مندی،/ }));
    expect(screen.getByRole("dialog", { name: "علاقه‌مندی‌ها" })).toHaveTextContent("ترنچ کوتاه");
  });

  it("confirms a clearly labelled demo checkout", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "مشاهده‌ی ترنچ کوتاه" }));
    const dialog = screen.getByRole("dialog", { name: "ترنچ کوتاه" });
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    const cart = screen.getByRole("dialog", { name: "سبد خرید" });
    fireEvent.click(within(cart).getByRole("button", { name: "ثبت سفارش آزمایشی" }));
    expect(screen.getByRole("dialog", { name: "سفارش آزمایشی ثبت شد." })).toHaveTextContent("ترنچ کوتاه");
  });
});
