import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

describe("چاشنی customer discovery", () => {
  it("renders a Persian RTL discovery experience", () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { name: /امروز چی می‌چسبه/ })).toBeInTheDocument();
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(4);
  });

  it("filters restaurants by category", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "سنتی" }));
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "دیگ و دیزی" })).toBeInTheDocument();
  });

  it("searches restaurant names and menu tags", () => {
    render(<App />);
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی رستوران یا غذا" }), { target: { value: "پستو" } });
    expect(document.querySelectorAll(".restaurant-card")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "پاستا روم" })).toBeInTheDocument();
  });

  it("opens a menu and adds an item to the basket", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "نارنج" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getAllByRole("button", { name: "افزودن +" })[0]);
    expect(screen.getByRole("status")).toHaveTextContent("میرزاقاسمی به سبد اضافه شد");
    fireEvent.click(screen.getByRole("button", { name: /سبد سفارش/ }));
    expect(screen.getByRole("dialog", { name: "سبد سفارش" })).toHaveTextContent("میرزاقاسمی");
  });

  it("submits a clearly labelled demo reservation request", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /مشاهده‌ی منوی نارنج/ }));
    fireEvent.click(screen.getByRole("button", { name: "درخواست رزرو میز" }));
    const dialog = screen.getByRole("dialog", { name: /رزرو میز در نارنج/ });
    fireEvent.change(within(dialog).getByLabelText("نام شما"), { target: { value: "آزمایش" } });
    fireEvent.change(within(dialog).getByLabelText("تاریخ"), { target: { value: "2027-01-10" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "ثبت درخواست رزرو" }));
    expect(screen.getByRole("dialog", { name: "ممنون، آزمایش!" })).toHaveTextContent("نارنج");
  });
});
