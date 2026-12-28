import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import App from "./App.jsx";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const event = {
  id: "event-indie", slug: "indie-night", title: "شب موسیقی مستقل", category: "موسیقی",
  description: "اجرای زنده‌ی چهار گروه مستقل.", startsAt: "2027-01-03T20:30:00+03:30",
  artwork: "coral", featured: true,
  organizer: { id: "org-seda", name: "استودیو صدا" },
  venue: { id: "venue-roberoo", name: "عمارت روبه‌رو", address: "تهران، خیابان انقلاب", city: "تهران" },
  ticketTypes: [
    { id: "ticket-standard", title: "عادی", price: 750000, capacity: 120, availableCount: 120 },
    { id: "ticket-vip", title: "ویژه", price: 1200000, capacity: 24, availableCount: 24 }
  ]
};
function mockApi(booking) {
  const fetchMock = vi.fn(async (url, options = {}) => {
    if (String(url).includes("/bookings") && options.method === "POST") {
      return { ok: true, json: async () => ({ booking: booking || {
        bookingNumber: "RD-TEST123", event, total: 750000, tickets: [{ id: "t1", ticketTitle: "عادی", qrToken: "test-qr-token" }]
      } }) };
    }
    return { ok: true, json: async () => ({ events: [event], total: 1 }) };
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("رویدادینو event discovery", () => {
  it("renders a Persian RTL discovery experience from the API", async () => {
    mockApi();
    render(<App />);
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(await screen.findByRole("heading", { name: "شب موسیقی مستقل" })).toBeInTheDocument();
  });

  it("filters events by category through the API", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await screen.findByRole("heading", { name: "شب موسیقی مستقل" });
    fireEvent.click(screen.getByRole("button", { name: "موسیقی" }));
    await waitFor(() => expect(fetchMock.mock.calls.some(([url]) => String(url).includes("category="))).toBe(true));
  });

  it("searches events through the API", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await screen.findByRole("heading", { name: "شب موسیقی مستقل" });
    fireEvent.change(screen.getByRole("textbox", { name: "جست‌وجوی رویداد، مکان یا شهر" }), { target: { value: "تهران" } });
    await waitFor(() => expect(fetchMock.mock.calls.some(([url]) => String(url).includes("q="))).toBe(true));
  });

  it("selects a ticket type and quantity", async () => {
    mockApi();
    render(<App />);
    await screen.findByRole("heading", { name: "شب موسیقی مستقل" });
    fireEvent.click(screen.getByRole("button", { name: "جزئیات رویداد شب موسیقی مستقل" }));
    const dialog = screen.getByRole("dialog", { name: "شب موسیقی مستقل" });
    fireEvent.click(within(dialog).getByRole("button", { name: /ویژه/ }));
    fireEvent.change(within(dialog).getByRole("combobox", { name: "تعداد بلیت" }), { target: { value: "2" } });
    expect(within(dialog).getByText("۲٬۴۰۰٬۰۰۰ تومان")).toBeInTheDocument();
  });

  it("submits ticket IDs and quantities and displays issued ticket tokens", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await screen.findByRole("heading", { name: "شب موسیقی مستقل" });
    fireEvent.click(screen.getByRole("button", { name: "جزئیات رویداد شب موسیقی مستقل" }));
    const detail = screen.getByRole("dialog", { name: "شب موسیقی مستقل" });
    fireEvent.click(within(detail).getByRole("button", { name: "افزودن بلیت به سبد" }));
    fireEvent.click(screen.getByRole("button", { name: /سبد بلیت/ }));
    const cart = screen.getByRole("dialog", { name: "سبد بلیت" });
    fireEvent.change(within(cart).getByLabelText("نام و نام خانوادگی"), { target: { value: "آزمایش" } });
    fireEvent.change(within(cart).getByLabelText("ایمیل"), { target: { value: "test@example.test" } });
    fireEvent.click(within(cart).getByRole("button", { name: "ثبت رزرو و دریافت بلیت" }));
    await screen.findByRole("heading", { name: "رزرو ثبت شد." });
    const call = fetchMock.mock.calls.find(([url, options]) => String(url).includes("/bookings") && options?.method === "POST");
    expect(JSON.parse(call[1].body)).toMatchObject({ customerName: "آزمایش", tickets: [{ ticketTypeId: "ticket-standard", quantity: 1 }] });
    expect(screen.getByText(/test-qr-token/)).toBeInTheDocument();
  });

  it("saves an event to the favorites list", async () => {
    mockApi();
    render(<App />);
    await screen.findByRole("heading", { name: "شب موسیقی مستقل" });
    fireEvent.click(screen.getByRole("button", { name: "ذخیره‌ی شب موسیقی مستقل" }));
    fireEvent.click(screen.getByRole("button", { name: /رویدادهای ذخیره‌شده،/ }));
    expect(screen.getByRole("dialog", { name: "رویدادهای ذخیره‌شده" })).toHaveTextContent("شب موسیقی مستقل");
  });
});
