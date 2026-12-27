import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("کافه‌نگار QR menu", () => {
  it("renders a Persian RTL menu and resolves the table from the QR URL", () => {
    window.history.replaceState({}, "", "/?table=07");
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /چند دقیقه/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "میز شماره ۷" })).toBeInTheDocument();
    window.history.replaceState({}, "", "/");
  });

  it("filters menu items by category", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "قهوه سرد" }));
    expect(document.querySelectorAll(".menu-row")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "کلدبرو" })).toBeInTheDocument();
  });

  it("searches drinks and menu descriptions", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجو در منو" }), { target: { value: "فوم لطیف" } });
    expect(document.querySelectorAll(".menu-row")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "لاته" })).toBeInTheDocument();
  });

  it("customizes a drink and adds the configured price to the table order", () => {
    render(<App />);
    const latteRow = screen.getByRole("heading", { name: "لاته" }).closest(".menu-row");
    fireEvent.click(within(latteRow).getByRole("button", { name: /سفارشی‌سازی/ }));
    const dialog = screen.getByRole("dialog", { name: "لاته" });
    fireEvent.click(within(dialog).getByRole("button", { name: /بزرگ/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: /شیر جو دوسر/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: /شات اضافه/ }));
    expect(within(dialog).getByText("۲۷۰٬۰۰۰ تومان")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سفارش میز" }));
    fireEvent.click(screen.getByRole("button", { name: /سفارش میز/ }));
    const cart = screen.getByRole("dialog", { name: "سفارش میز ۴" });
    expect(cart).toHaveTextContent("لاته");
    expect(cart).toHaveTextContent("شیر جو دوسر");
    expect(cart).toHaveTextContent("۲۷۰٬۰۰۰ تومان");
  });

  it("sends a demo table order to the barista queue", () => {
    render(<App />);
    const latteRow = screen.getByRole("heading", { name: "لاته" }).closest(".menu-row");
    fireEvent.click(within(latteRow).getByRole("button", { name: /سفارشی‌سازی/ }));
    const dialog = screen.getByRole("dialog", { name: "لاته" });
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن به سفارش میز" }));
    fireEvent.click(screen.getByRole("button", { name: /سفارش میز/ }));
    fireEvent.click(screen.getByRole("button", { name: "ارسال سفارش به باریستا" }));
    expect(screen.getByRole("dialog", { name: "سفارش آماده‌ی ارسال است." })).toHaveTextContent("میز ۴");
  });
});
