import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("کتاب‌خانه catalogue", () => {
  it("renders a Persian RTL, search-first catalogue", () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /کتاب بعدی‌ات/ })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "جست‌وجوی عنوان، نویسنده یا موضوع" })).toBeInTheDocument();
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(8);
  });

  it("searches by title, author or subject", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی عنوان، نویسنده یا موضوع" }), { target: { value: "حافظ" } });
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "گزیده‌ی غزلیات حافظ" })).toBeInTheDocument();
  });

  it("filters by book category", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "شعر" }));
    expect(document.querySelectorAll(".catalogue-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "گزیده‌ی غزلیات حافظ" })).toBeInTheDocument();
  });

  it("sorts the catalogue by lowest price", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("combobox", { name: "مرتب‌سازی کتاب‌ها" }), { target: { value: "price" } });
    const first = document.querySelector(".catalogue-card h3");
    expect(first).toHaveTextContent("چیزهای کوچک");
  });

  it("opens book details and adds the selected title to the basket", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "جزئیات کتاب در ستایش سایه‌ها" }));
    const dialog = screen.getByRole("dialog", { name: "در ستایش سایه‌ها" });
    expect(within(dialog).getByText(/جون‌ایچیرو تانیزاکی/)).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    expect(screen.getByRole("dialog", { name: "سبد خرید" })).toHaveTextContent("در ستایش سایه‌ها");
  });

  it("saves a book to the reading list", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "افزودن باغ واژه‌ها به فهرست مطالعه" }));
    fireEvent.click(screen.getByRole("button", { name: /فهرست مطالعه،/ }));
    expect(screen.getByRole("dialog", { name: "فهرست مطالعه" })).toHaveTextContent("باغ واژه‌ها");
  });

  it("confirms a clearly labelled demo checkout", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "جزئیات کتاب در ستایش سایه‌ها" }));
    const detail = screen.getByRole("dialog", { name: "در ستایش سایه‌ها" });
    fireEvent.click(within(detail).getByRole("button", { name: "افزودن به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد خرید/ }));
    const cart = screen.getByRole("dialog", { name: "سبد خرید" });
    fireEvent.click(within(cart).getByRole("button", { name: "ثبت سفارش آزمایشی" }));
    expect(screen.getByRole("dialog", { name: "سفارش آزمایشی ثبت شد." })).toHaveTextContent("در ستایش سایه‌ها");
  });});
