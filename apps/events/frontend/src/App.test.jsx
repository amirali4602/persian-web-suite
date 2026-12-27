import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("رویدادینو event discovery", () => {
  it("renders a Persian RTL discovery experience", () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /برای لحظه‌ای/ })).toBeInTheDocument();
    expect(document.querySelectorAll(".event-card")).toHaveLength(6);
  });

  it("navigates the date strip to a selected day", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "نمایش رویدادهای ۱۴ دی" }));
    expect(document.querySelectorAll(".event-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "اتاق آخر" })).toBeInTheDocument();
  });

  it("filters events by category", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "تئاتر" }));
    expect(document.querySelectorAll(".event-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "اتاق آخر" })).toBeInTheDocument();
  });

  it("searches event titles, venues and cities", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی رویداد، مکان یا شهر" }), { target: { value: "کرمانشاه" } });
    expect(document.querySelectorAll(".event-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "جمعه‌های خنده" })).toBeInTheDocument();
  });

  it("opens event details and selects a ticket type and quantity", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "جزئیات رویداد شب موسیقی مستقل" }));
    const dialog = screen.getByRole("dialog", { name: "شب موسیقی مستقل" });
    fireEvent.click(within(dialog).getByRole("button", { name: /ویژه/ }));
    fireEvent.change(within(dialog).getByRole("combobox", { name: "تعداد بلیت" }), { target: { value: "2" } });
    expect(within(dialog).getByText("۲٬۴۰۰٬۰۰۰ تومان")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن بلیت به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد بلیت/ }));
    const cart = screen.getByRole("dialog", { name: "سبد بلیت" });
    expect(cart).toHaveTextContent("شب موسیقی مستقل");
    expect(cart).toHaveTextContent("ویژه");
    expect(cart).toHaveTextContent("۲٬۴۰۰٬۰۰۰ تومان");
  });

  it("saves an event to the favorites list", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "ذخیره‌ی شب موسیقی مستقل" }));
    fireEvent.click(screen.getByRole("button", { name: /رویدادهای ذخیره‌شده،/ }));
    expect(screen.getByRole("dialog", { name: "رویدادهای ذخیره‌شده" })).toHaveTextContent("شب موسیقی مستقل");
  });

  it("confirms a clearly labelled demo ticket checkout", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "جزئیات رویداد شب موسیقی مستقل" }));
    const dialog = screen.getByRole("dialog", { name: "شب موسیقی مستقل" });
    fireEvent.click(within(dialog).getByRole("button", { name: "افزودن بلیت به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد بلیت/ }));
    const cart = screen.getByRole("dialog", { name: "سبد بلیت" });
    fireEvent.click(within(cart).getByRole("button", { name: "ثبت سفارش آزمایشی" }));
    expect(screen.getByRole("dialog", { name: "سفارش آزمایشی آماده شد." })).toHaveTextContent("شب موسیقی مستقل");
  });
});
