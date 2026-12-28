import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { pathToFileURL } from "node:url";
import { createHash, randomBytes } from "node:crypto";
import { prisma } from "./database.js";
import { createRateLimiter } from "./rate-limit.js";

export function createApp({ prismaClient = prisma, rateLimitOptions } = {}) {
  const publicWriteRateLimit = createRateLimiter(rateLimitOptions);
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "1mb" }));

  // Liveness: the process is running. Database availability is reported separately.
  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok",
    application: "restaurant",
    timestamp: new Date().toISOString()
  }));

  // Readiness: only ready to receive database-backed traffic after a real query succeeds.
  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({
        status: "ready",
        application: "restaurant",
        database: "connected",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("restaurant PostgreSQL readiness check failed:", error);
      return res.status(503).json({
        status: "not_ready",
        application: "restaurant",
        database: "disconnected",
        timestamp: new Date().toISOString()
      });
    }
  });

  app.get("/api/v1", (_req, res) => res.json({
    name: "چاشنی",
    version: "0.2.0",
    locale: "fa-IR",
    direction: "rtl"
  }));

  app.get("/api/v1/restaurants", async (_req, res) => {
    try {
      const restaurants = await prismaClient.restaurant.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          branches: { select: { id: true, name: true, address: true } }
        },
        orderBy: { name: "asc" },
        take: 100
      });
      return res.status(200).json({ data: restaurants });
    } catch (error) {
      console.error("restaurant catalogue query failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.get("/api/v1/restaurants/:slug", async (req, res) => {
    try {
      const restaurant = await prismaClient.restaurant.findUnique({
        where: { slug: req.params.slug },
        include: {
          branches: { select: { id: true, name: true, address: true } },
          menuItems: {
            where: { available: true },
            orderBy: { name: "asc" },
            select: { id: true, name: true, description: true, price: true }
          }
        }
      });
      if (!restaurant) return res.status(404).json({ error: "RESTAURANT_NOT_FOUND" });
      return res.status(200).json({ data: restaurant });
    } catch (error) {
      console.error("restaurant detail query failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.post("/api/v1/branches/:branchId/reservations", publicWriteRateLimit, async (req, res) => {
    const guestName = typeof req.body?.guestName === "string" ? req.body.guestName.trim() : "";
    const startsAt = typeof req.body?.startsAt === "string" ? new Date(req.body.startsAt) : null;
    const partySize = req.body?.partySize;

    if (
      guestName.length < 2 ||
      guestName.length > 100 ||
      !startsAt ||
      Number.isNaN(startsAt.getTime()) ||
      startsAt.getTime() <= Date.now() ||
      !Number.isInteger(partySize) ||
      partySize < 1 ||
      partySize > 20
    ) {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        message: "نام مهمان، زمان آینده و تعداد ۱ تا ۲۰ نفر الزامی است."
      });
    }

    try {
      const result = await prismaClient.$transaction(async (tx) => {
        // Serialize reservation decisions per branch. The following aggregate runs
        // after any previous holder commits, preventing concurrent overbooking.
        const lockedBranches = await tx.$queryRaw`SELECT "id" FROM "Branch" WHERE "id" = ${req.params.branchId} FOR UPDATE`;
        if (lockedBranches.length === 0) return { notFound: true };

        const branch = await tx.branch.findUnique({
          where: { id: req.params.branchId },
          select: { id: true, reservationCapacity: true, reservationDurationMinutes: true }
        });
        if (!branch) return { notFound: true };

        if (
          !Number.isInteger(branch.reservationCapacity) || branch.reservationCapacity < 1 ||
          !Number.isInteger(branch.reservationDurationMinutes) || branch.reservationDurationMinutes < 1
        ) {
          throw new Error("Invalid branch reservation configuration");
        }

        const durationMs = branch.reservationDurationMinutes * 60_000;
        const lowerBound = new Date(startsAt.getTime() - durationMs);
        const upperBound = new Date(startsAt.getTime() + durationMs);
        const occupied = await tx.reservation.aggregate({
          where: {
            branchId: branch.id,
            status: { not: "cancelled" },
            startsAt: { gt: lowerBound, lt: upperBound }
          },
          _sum: { partySize: true }
        });
        const occupiedPartySize = occupied._sum.partySize ?? 0;
        if (occupiedPartySize + partySize > branch.reservationCapacity) {
          return { capacityExceeded: true };
        }

        const reservation = await tx.reservation.create({
          data: {
            branchId: branch.id,
            guestName,
            startsAt,
            partySize
          },
          select: {
            id: true,
            branchId: true,
            guestName: true,
            startsAt: true,
            partySize: true,
            status: true,
            createdAt: true
          }
        });
        return { reservation };
      });

      if (result.notFound) return res.status(404).json({ error: "BRANCH_NOT_FOUND" });
      if (result.capacityExceeded) {
        return res.status(409).json({
          error: "RESERVATION_CAPACITY_EXCEEDED",
          message: "در این بازه ظرفیت کافی برای این تعداد مهمان باقی نمانده است."
        });
      }
      return res.status(201).json({ data: result.reservation });
    } catch (error) {
      console.error("restaurant reservation creation failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });


  app.post("/api/v1/orders", publicWriteRateLimit, async (req, res) => {
    const customerName = typeof req.body?.customerName === "string" ? req.body.customerName.trim() : "";
    const customerPhone = typeof req.body?.customerPhone === "string" ? req.body.customerPhone.trim() : "";
    const fulfillmentMethod = req.body?.fulfillmentMethod ?? "pickup";
    const deliveryAddress = typeof req.body?.deliveryAddress === "string" ? req.body.deliveryAddress.trim() : "";
    const branchId = typeof req.body?.branchId === "string" ? req.body.branchId.trim() : "";
    const items = req.body?.items;

    const validPhone = /^[0-9+()\-\s]{7,20}$/.test(customerPhone) &&
      customerPhone.replace(/\D/g, "").length >= 7 &&
      customerPhone.replace(/\D/g, "").length <= 15;
    const validItems = Array.isArray(items) && items.length > 0 && items.length <= 50 &&
      items.every((item) => typeof item?.menuItemId === "string" && item.menuItemId.length > 0 &&
        Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 20) &&
      new Set(items.map((item) => item.menuItemId)).size === items.length;

    if (
      customerName.length < 2 || customerName.length > 100 ||
      !validPhone || !branchId ||
      !["pickup", "delivery"].includes(fulfillmentMethod) ||
      (fulfillmentMethod === "delivery" && (deliveryAddress.length < 5 || deliveryAddress.length > 300)) ||
      !validItems
    ) {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        message: "نام، شماره تماس، روش دریافت و اقلام معتبر سفارش الزامی است."
      });
    }

    const trackingToken = randomBytes(32).toString("base64url");
    const trackingTokenHash = createHash("sha256").update(trackingToken).digest("hex");

    try {
      const result = await prismaClient.$transaction(async (tx) => {
        const branch = await tx.branch.findUnique({
          where: { id: branchId },
          select: { id: true, restaurantId: true }
        });
        if (!branch) return { branchNotFound: true };

        const requestedIds = items.map((item) => item.menuItemId);
        const menuItems = await tx.menuItem.findMany({
          where: {
            id: { in: requestedIds },
            restaurantId: branch.restaurantId,
            available: true
          },
          select: { id: true, name: true, price: true }
        });
        if (menuItems.length !== requestedIds.length) return { itemsUnavailable: true };

        const menuById = new Map(menuItems.map((item) => [item.id, item]));
        const orderItems = items.map((item) => {
          const menuItem = menuById.get(item.menuItemId);
          const lineTotal = menuItem.price * item.quantity;
          if (!Number.isSafeInteger(lineTotal) || lineTotal < 0) throw new Error("Invalid order line total");
          return {
            menuItemId: menuItem.id,
            itemName: menuItem.name,
            unitPrice: menuItem.price,
            quantity: item.quantity,
            lineTotal
          };
        });
        const subtotal = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
        if (!Number.isSafeInteger(subtotal) || subtotal > 2_000_000_000) {
          return { totalOutOfRange: true };
        }

        const order = await tx.diningOrder.create({
          data: {
            branchId: branch.id,
            customerName,
            customerPhone,
            fulfillmentMethod,
            deliveryAddress: fulfillmentMethod === "delivery" ? deliveryAddress : null,
            status: "received",
            paymentStatus: "unpaid",
            trackingTokenHash,
            subtotal,
            total: subtotal,
            items: { create: orderItems }
          },
          select: {
            id: true,
            branchId: true,
            customerName: true,
            fulfillmentMethod: true,
            status: true,
            paymentStatus: true,
            subtotal: true,
            total: true,
            createdAt: true,
            items: {
              select: { id: true, itemName: true, unitPrice: true, quantity: true, lineTotal: true }
            }
          }
        });
        return { order };
      });

      if (result.branchNotFound) return res.status(404).json({ error: "BRANCH_NOT_FOUND" });
      if (result.itemsUnavailable) {
        return res.status(409).json({
          error: "ORDER_ITEMS_UNAVAILABLE",
          message: "یک یا چند قلم سفارش دیگر در منو موجود نیست؛ سبد را به‌روزرسانی کن."
        });
      }
      if (result.totalOutOfRange) return res.status(400).json({ error: "ORDER_TOTAL_INVALID" });
      const safeOrder = { ...result.order };
      delete safeOrder.trackingTokenHash;
      return res.status(201).json({ data: { ...safeOrder, trackingToken } });
    } catch (error) {
      console.error("restaurant order creation failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.get("/api/v1/orders/track", async (req, res) => {
    const authorization = req.get("authorization") ?? "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) {
      return res.status(404).json({ error: "ORDER_NOT_FOUND" });
    }
    const trackingTokenHash = createHash("sha256").update(token).digest("hex");
    try {
      const order = await prismaClient.diningOrder.findUnique({
        where: { trackingTokenHash },
        select: {
          id: true,
          customerName: true,
          status: true,
          paymentStatus: true,
          total: true,
          createdAt: true,
          items: { select: { itemName: true, quantity: true, lineTotal: true } }
        }
      });
      if (!order) return res.status(404).json({ error: "ORDER_NOT_FOUND" });
      return res.status(200).json({ data: order });
    } catch (error) {
      console.error("restaurant order tracking failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });
  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41001);
  createApp().listen(port, "0.0.0.0", () => console.log("restaurant API listening on " + port));
}
