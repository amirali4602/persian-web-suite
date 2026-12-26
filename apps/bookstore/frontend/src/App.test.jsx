import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

describe("bookstore frontend", () => {
  it("renders its Persian RTL application shell", () => {
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(document.documentElement).toHaveAttribute("lang", "fa");
    expect(document.documentElement).toHaveAttribute("dir", "rtl");
  });

  it("renders its own product identity", () => {
    render(<App />);
    expect(document.body.textContent).toContain("کتاب‌خانه");
  });

  it("renders a primary page heading", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
