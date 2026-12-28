import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { prisma } from "./database.js";
import { createRateLimiter } from "./rate-limit.js";

export function createApp({ prismaClient = prisma, rateLimitOptions } = {}) {
  const publicWriteRateLimit = createRateLimiter(rateLimitOptions);
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok", application: "cafe", timestamp: new Date().toISOString()
  }));
  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({ status: "ready", application: "cafe", database: "connected", timestamp: new Date().toISOString() });
    } catch (error) {
      console.error("cafe PostgreSQL readiness check failed:", error);
      return res.status(503).json({ status: "not_ready", application: "cafe", database: "disconnected", timestamp: new Date().toISOString() });
    }
  });
  app.get("/api/v1", (_req, res) => res.json({ name: "کافه‌نگار", version: "0.2.0", locale: "fa-IR", direction: "rtl" }));

  app.get("/api/v1/tables/:qrToken/menu", async (req, res) => {
    try {
      const table = await prismaClient.cafeTable.findUnique({
        where: { qrToken: req.params.qrToken },
        include: { cafe: { include: { menuItems: { where: { isAvailable: true }, include: { modifiers: { where: { isAvailable: true }, orderBy: [{ group: "asc" }, { name: "asc" }] } }, orderBy: [{ category: "asc" }, { name: "asc" }] } } } }
      });
      if (!table) return res.status(404).json({ error: "TABLE_NOT_FOUND" });
      return res.json({
        cafe: { name: table.cafe.name, slug: table.cafe.slug },
        table: { id: table.id, label: table.label },
        menuItems: table.cafe.menuItems.map(item => ({
          id: item.id, name: item.name, category: item.category, description: item.description,
          note: item.note, price: item.price,
          modifiers: item.modifiers.map(({ id, group, name, priceDelta }) => ({ id, group, name, priceDelta, isAvailable: true }))
        }))
      });
    } catch (error) {
      console.error("cafe menu lookup failed:", error);
      return res.status(500).json({ error: "MENU_UNAVAILABLE" });
    }
  });

  app.post("/api/v1/orders", publicWriteRateLimit, async (req, res) => {
    const { tableToken, items } = req.body ?? {};
    if (typeof tableToken !== "string" || !tableToken || !Array.isArray(items) || items.length < 1 || items.length > 30) {
      return res.status(400).json({ error: "INVALID_ORDER" });
    }
    const ids = [];
    for (const line of items) {
      if (!line || typeof line.menuItemId !== "string" || !line.menuItemId ||
          !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 20 ||
          !Array.isArray(line.modifierIds) || line.modifierIds.some(id => typeof id !== "string") ||
          new Set(line.modifierIds).size !== line.modifierIds.length) {
        return res.status(400).json({ error: "INVALID_ORDER" });
      }
      ids.push(line.menuItemId);
    }
    if (new Set(ids).size !== ids.length) return res.status(400).json({ error: "INVALID_ORDER" });

    const idempotencyKey = req.get("Idempotency-Key") ?? "";
    if (!/^[A-Za-z0-9._:-]{16,128}$/.test(idempotencyKey)) {
      return res.status(400).json({ error: "IDEMPOTENCY_KEY_REQUIRED" });
    }
    // Store only hashes: neither the client key nor the submitted payload/QR token is persisted.
    const idempotencyKeyHash = createHash("sha256").update(idempotencyKey).digest("hex");
    const requestHash = createHash("sha256").update(JSON.stringify({ tableToken, items })).digest("hex");
    const replay = existing => {
      if (existing.requestHash !== requestHash) {
        return res.status(409).json({ error: "IDEMPOTENCY_KEY_REUSED" });
      }
      return res.status(200).json({
        order: {
          id: existing.id,
          tableLabel: existing.table.label,
          status: existing.status,
          paymentStatus: existing.paymentStatus,
          total: existing.total,
          createdAt: existing.createdAt
        }
      });
    };

    try {
      const existingOrder = await prismaClient.cafeOrder.findUnique({
        where: { idempotencyKeyHash },
        include: { table: { select: { label: true } } }
      });
      if (existingOrder) return replay(existingOrder);

      const result = await prismaClient.$transaction(async tx => {
        const existing = await tx.cafeOrder.findUnique({
          where: { idempotencyKeyHash },
          include: { table: { select: { label: true } } }
        });
        if (existing) return { replay: existing };
        const table = await tx.cafeTable.findUnique({ where: { qrToken: tableToken } });
        if (!table) return { error: "TABLE_NOT_FOUND", status: 404 };
        const menuItems = await tx.cafeMenuItem.findMany({
          where: { id: { in: ids }, cafeId: table.cafeId, isAvailable: true },
          include: { modifiers: { where: { isAvailable: true } } }
        });
        if (menuItems.length !== ids.length) return { error: "MENU_ITEM_UNAVAILABLE", status: 409 };
        const byId = new Map(menuItems.map(item => [item.id, item]));
        const orderItems = [];
        let total = 0;
        for (const line of items) {
          const menuItem = byId.get(line.menuItemId);
          const modifierById = new Map(menuItem.modifiers.map(modifier => [modifier.id, modifier]));
          const selected = line.modifierIds.map(id => modifierById.get(id));
          if (selected.some(modifier => !modifier)) return { error: "INVALID_MODIFIER", status: 409 };
          const groups = new Set();
          for (const modifier of selected) {
            if (modifier.group !== "extras" && groups.has(modifier.group)) return { error: "INVALID_MODIFIER", status: 409 };
            groups.add(modifier.group);
          }
          const unitPrice = menuItem.price + selected.reduce((sum, modifier) => sum + modifier.priceDelta, 0);
          if (unitPrice < 0) return { error: "INVALID_MODIFIER", status: 409 };
          const lineTotal = unitPrice * line.quantity;
          total += lineTotal;
          orderItems.push({
            menuItemId: menuItem.id, itemName: menuItem.name, basePrice: menuItem.price,
            quantity: line.quantity, modifierNames: selected.map(modifier => modifier.name),
            configuration: selected.map(({ id, group, name, priceDelta }) => ({ id, group, name, priceDelta })),
            unitPrice, lineTotal
          });
        }
        const order = await tx.cafeOrder.create({
          data: {
            tableId: table.id,
            status: "received",
            paymentStatus: "unpaid",
            total,
            idempotencyKeyHash,
            requestHash,
            items: { create: orderItems }
          },
          include: { table: { select: { label: true } } }
        });
        return { order };
      });
      if (result.error) return res.status(result.status).json({ error: result.error });
      if (result.replay) return replay(result.replay);
      return res.status(201).json({
        order: {
          id: result.order.id,
          tableLabel: result.order.table.label,
          status: result.order.status,
          paymentStatus: result.order.paymentStatus,
          total: result.order.total,
          createdAt: result.order.createdAt
        }
      });
    } catch (error) {
      // A concurrent request with the same key can win the unique-index race.
      // Resolve that race into the same replay/conflict semantics as a sequential retry.
      if (error?.code === "P2002") {
        const existing = await prismaClient.cafeOrder.findUnique({
          where: { idempotencyKeyHash },
          include: { table: { select: { label: true } } }
        });
        if (existing) return replay(existing);
      }
      console.error("cafe order creation failed:", error);
      return res.status(500).json({ error: "ORDER_CREATION_FAILED" });
    }
  });

  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41002);
  createApp().listen(port, "0.0.0.0", () => console.log("cafe API listening on " + port));
}
