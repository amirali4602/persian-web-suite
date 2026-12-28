import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { randomBytes, randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { prisma } from "./database.js";
import { createRateLimiter } from "./rate-limit.js";

const eventInclude = {
  organizer: { select: { id: true, name: true } },
  venue: { select: { id: true, name: true, address: true, city: true } },
  ticketTypes: { orderBy: { price: "asc" } }
};
const publicBookingInclude = {
  event: { select: { title: true, slug: true, startsAt: true } },
  tickets: { select: { id: true, ticketTitle: true, unitPrice: true, qrToken: true, status: true } }
};

function fail(res, status, code, message) {
  return res.status(status).json({ error: code, message });
}
function validateBooking(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "اطلاعات سفارش معتبر نیست.";
  const allowed = new Set(["customerName", "customerEmail", "tickets"]);
  if (Object.keys(body).some((key) => !allowed.has(key))) return "اطلاعات اضافی یا مبلغ ارسالی پذیرفته نمی‌شود.";
  if (typeof body.customerName !== "string" || body.customerName.trim().length < 2 || body.customerName.trim().length > 100) return "نام رزروکننده معتبر نیست.";
  if (typeof body.customerEmail !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customerEmail) || body.customerEmail.length > 254) return "ایمیل معتبر نیست.";
  if (!Array.isArray(body.tickets) || body.tickets.length < 1 || body.tickets.length > 10) return "نوع یا تعداد بلیت معتبر نیست.";
  for (const item of body.tickets) {
    if (!item || Object.keys(item).some((key) => !["ticketTypeId", "quantity"].includes(key))) return "هر ردیف فقط باید شناسه‌ی نوع بلیت و تعداد را داشته باشد.";
    if (typeof item.ticketTypeId !== "string" || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 4) return "تعداد بلیت باید بین ۱ تا ۴ باشد.";
  }
  if (new Set(body.tickets.map((item) => item.ticketTypeId)).size !== body.tickets.length) return "نوع بلیت تکراری را در یک ردیف ادغام کنید.";
  if (body.tickets.reduce((sum, item) => sum + item.quantity, 0) > 10) return "حداکثر ۱۰ بلیت در هر رزرو مجاز است.";
  return null;
}
function makeQrToken() {
  return randomBytes(24).toString("base64url");
}

export function createApp({ prismaClient = prisma, rateLimitOptions } = {}) {
  const publicWriteRateLimit = createRateLimiter(rateLimitOptions);
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok", application: "events", timestamp: new Date().toISOString()
  }));
  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({ status: "ready", application: "events", database: "connected", timestamp: new Date().toISOString() });
    } catch (error) {
      console.error("events PostgreSQL readiness check failed:", error);
      return res.status(503).json({ status: "not_ready", application: "events", database: "disconnected", timestamp: new Date().toISOString() });
    }
  });
  app.get("/api/v1", (_req, res) => res.json({ name: "رویدادینو", version: "0.2.0", locale: "fa-IR", direction: "rtl" }));

  app.get("/api/v1/events", async (req, res, next) => {
    try {
      const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
      const category = typeof req.query.category === "string" && req.query.category !== "همه" ? req.query.category : undefined;
      const date = typeof req.query.date === "string" && req.query.date !== "all" ? req.query.date : undefined;
      const city = typeof req.query.city === "string" ? req.query.city.trim().slice(0, 80) : "";
      if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail(res, 400, "INVALID_DATE", "تاریخ جست‌وجو معتبر نیست.");
      const events = await prismaClient.event.findMany({
        where: {
          ...(category ? { category } : {}),
          ...(date ? { startsAt: { gte: new Date(date + "T00:00:00.000Z"), lt: new Date(new Date(date + "T00:00:00.000Z").getTime() + 86400000) } } : {}),
          ...(city ? { venue: { city: { contains: city, mode: "insensitive" } } } : {}),
          ...(q ? { OR: [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
            { venue: { name: { contains: q, mode: "insensitive" } } },
            { venue: { city: { contains: q, mode: "insensitive" } } },
            { organizer: { name: { contains: q, mode: "insensitive" } } }
          ] } : {})
        },
        orderBy: [{ featured: "desc" }, { startsAt: "asc" }],
        include: eventInclude
      });
      return res.json({ events, total: events.length });
    } catch (error) { return next(error); }
  });

  app.get("/api/v1/events/:slug", async (req, res, next) => {
    try {
      const event = await prismaClient.event.findUnique({ where: { slug: req.params.slug }, include: eventInclude });
      if (!event) return fail(res, 404, "EVENT_NOT_FOUND", "رویداد پیدا نشد.");
      return res.json({ event });
    } catch (error) { return next(error); }
  });

  app.post("/api/v1/events/:eventId/bookings", publicWriteRateLimit, async (req, res, next) => {
    const validationError = validateBooking(req.body);
    if (validationError) return fail(res, 400, "INVALID_BOOKING", validationError);
    try {
      const created = await prismaClient.$transaction(async (tx) => {
        const event = await tx.event.findUnique({
          where: { id: req.params.eventId },
          include: { ticketTypes: true }
        });
        if (!event) {
          const error = new Error("رویداد پیدا نشد.");
          error.statusCode = 404;
          throw error;
        }
        const byId = new Map(event.ticketTypes.map((ticket) => [ticket.id, ticket]));
        const snapshots = req.body.tickets.map((item) => {
          const ticket = byId.get(item.ticketTypeId);
          if (!ticket) {
            const error = new Error("نوع بلیت به این رویداد تعلق ندارد.");
            error.statusCode = 400;
            throw error;
          }
          if (ticket.availableCount < item.quantity) {
            const error = new Error("ظرفیت کافی برای تعداد درخواستی وجود ندارد.");
            error.statusCode = 409;
            throw error;
          }
          return { ticket, quantity: item.quantity, lineTotal: ticket.price * item.quantity };
        });
        for (const item of snapshots) {
          const changed = await tx.ticketType.updateMany({
            where: { id: item.ticket.id, availableCount: { gte: item.quantity } },
            data: { availableCount: { decrement: item.quantity } }
          });
          if (changed.count !== 1) {
            const error = new Error("ظرفیت بلیت هم‌زمان تغییر کرده است؛ دوباره تلاش کنید.");
            error.statusCode = 409;
            throw error;
          }
        }
        const total = snapshots.reduce((sum, item) => sum + item.lineTotal, 0);
        const ticketRows = snapshots.flatMap(({ ticket, quantity }) => Array.from({ length: quantity }, () => ({
          ticketTypeId: ticket.id,
          ticketTitle: ticket.title,
          unitPrice: ticket.price,
          qrToken: makeQrToken()
        })));
        return tx.booking.create({
          data: {
            bookingNumber: "RD-" + randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase(),
            eventId: event.id,
            customerName: req.body.customerName.trim(),
            customerEmail: req.body.customerEmail.trim().toLowerCase(),
            status: "reserved",
            paymentStatus: "unpaid",
            total,
            tickets: { create: ticketRows }
          },
          include: publicBookingInclude
        });
      }, { isolationLevel: "Serializable" });
      return res.status(201).json({ booking: created });
    } catch (error) {
      if (error.statusCode) return fail(res, error.statusCode, error.statusCode === 409 ? "CAPACITY_CONFLICT" : error.statusCode === 404 ? "EVENT_NOT_FOUND" : "INVALID_BOOKING", error.message);
      if (error.code === "P2034") return fail(res, 409, "CAPACITY_CONFLICT", "ظرفیت هم‌زمان تغییر کرده است؛ دوباره تلاش کنید.");
      return next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    console.error("events API request failed:", error);
    return res.status(500).json({ error: "INTERNAL_ERROR", message: "خطای داخلی سرور رخ داد." });
  });
  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41005);
  createApp().listen(port, "0.0.0.0", () => console.log("events API listening on " + port));
}
