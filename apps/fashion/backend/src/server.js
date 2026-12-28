import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { prisma } from "./database.js";
import { createRateLimiter } from "./rate-limit.js";

const collectionsInclude = { collection: true, variants: { orderBy: [{ size: "asc" }, { color: "asc" }] } };
const productSelect = {
  id: true, title: true, slug: true, description: true,
  collection: { select: { id: true, title: true, slug: true } },
  variants: { select: { id: true, sku: true, size: true, color: true, price: true, stock: true }, orderBy: [{ size: "asc" }, { color: "asc" }] }
};
const publicOrderSelect = {
  id: true, orderNumber: true, customerName: true, status: true, paymentStatus: true, total: true, createdAt: true,
  items: { select: { productTitle: true, sku: true, size: true, color: true, unitPrice: true, quantity: true, lineTotal: true } }
};

function fail(res, status, code, message) {
  return res.status(status).json({ error: code, message });
}
function normalizeProduct(product) {
  const sizeRank = { XS: 0, S: 1, M: 2, L: 3, XL: 4, XXL: 5, ONE: 6 };
  const variants = [...product.variants].sort((a, b) =>
    (sizeRank[a.size] ?? 99) - (sizeRank[b.size] ?? 99) || a.color.localeCompare(b.color, "fa")
  );
  return { ...product, variants, price: variants.length ? Math.min(...variants.map((item) => item.price)) : 0 };
}
function validateCheckout(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "بدنه‌ی سفارش نامعتبر است.";
  const allowed = new Set(["customerName", "customerEmail", "customerPhone", "items"]);
  if (Object.keys(body).some((key) => !allowed.has(key))) return "قیمت و مبلغ سفارش نباید از سمت مرورگر ارسال شود.";
  if (typeof body.customerName !== "string" || body.customerName.trim().length < 2 || body.customerName.trim().length > 100) return "نام مشتری معتبر نیست.";
  if (typeof body.customerEmail !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customerEmail) || body.customerEmail.length > 254) return "ایمیل معتبر نیست.";
  if (typeof body.customerPhone !== "string" || !/^[+\d۰-۹۰-۹()\-\s]{7,24}$/.test(body.customerPhone)) return "شماره‌ی تماس معتبر نیست.";
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) return "سبد خرید نامعتبر است.";
  for (const item of body.items) {
    if (!item || Object.keys(item).some((key) => !["variantId", "quantity"].includes(key))) return "هر قلم سفارش فقط باید شناسه‌ی گونه و تعداد داشته باشد.";
    if (typeof item.variantId !== "string" || item.variantId.length < 1 || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) return "شناسه‌ی گونه یا تعداد معتبر نیست.";
  }
  if (new Set(body.items.map((item) => item.variantId)).size !== body.items.length) return "گونه‌های تکراری را در یک قلم ادغام کنید.";
  return null;
}

export function createApp({ prismaClient = prisma, rateLimitOptions } = {}) {
  const publicWriteRateLimit = createRateLimiter(rateLimitOptions);
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/health", (_req, res) => res.status(200).json({ status: "ok", application: "fashion", timestamp: new Date().toISOString() }));
  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({ status: "ready", application: "fashion", database: "connected", timestamp: new Date().toISOString() });
    } catch (error) {
      console.error("fashion PostgreSQL readiness check failed:", error);
      return res.status(503).json({ status: "not_ready", application: "fashion", database: "disconnected", timestamp: new Date().toISOString() });
    }
  });
  app.get("/api/v1", (_req, res) => res.json({ name: "پوشاک", version: "0.2.0", locale: "fa-IR", direction: "rtl" }));

  app.get("/api/v1/collections", async (_req, res, next) => {
    try {
      const rows = await prismaClient.collection.findMany({ orderBy: { title: "asc" }, include: { _count: { select: { products: true } } } });
      res.json({ collections: rows.map(({ _count, ...row }) => ({ ...row, productCount: _count.products })) });
    } catch (error) { next(error); }
  });

  app.get("/api/v1/products", async (req, res, next) => {
    try {
      const search = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
      const collection = typeof req.query.collection === "string" ? req.query.collection : undefined;
      const sort = typeof req.query.sort === "string" ? req.query.sort : "featured";
      if (!["featured", "price", "name"].includes(sort)) return fail(res, 400, "INVALID_SORT", "مرتب‌سازی نامعتبر است.");
      const rows = await prismaClient.fashionProduct.findMany({
        where: {
          ...(collection && collection !== "همه" ? { collection: { slug: collection } } : {}),
          ...(search ? { OR: [{ title: { contains: search, mode: "insensitive" } }, { description: { contains: search, mode: "insensitive" } }, { collection: { title: { contains: search, mode: "insensitive" } } }] } : {})
        },
        orderBy: sort === "name" ? { title: "asc" } : { createdAt: "asc" },
        select: productSelect
      });
      const products = rows.map(normalizeProduct);
      if (sort === "price") products.sort((a, b) => a.price - b.price);
      res.json({ products, total: products.length });
    } catch (error) { next(error); }
  });

  app.get("/api/v1/products/:slug", async (req, res, next) => {
    try {
      const product = await prismaClient.fashionProduct.findUnique({ where: { slug: req.params.slug }, select: productSelect });
      if (!product) return fail(res, 404, "PRODUCT_NOT_FOUND", "محصول پیدا نشد.");
      return res.json({ product: normalizeProduct(product) });
    } catch (error) { next(error); }
  });

  app.post("/api/v1/orders", publicWriteRateLimit, async (req, res, next) => {
    const validationError = validateCheckout(req.body);
    if (validationError) return fail(res, 400, "INVALID_ORDER", validationError);
    try {
      const items = req.body.items;
      const order = await prismaClient.$transaction(async (tx) => {
        const ids = items.map((item) => item.variantId);
        const variants = await tx.productVariant.findMany({
          where: { id: { in: ids } },
          include: { product: { select: { title: true } } }
        });
        if (variants.length !== items.length) {
          const error = new Error("یک یا چند گونه‌ی انتخاب‌شده دیگر در دسترس نیست.");
          error.code = "VARIANT_UNAVAILABLE";
          throw error;
        }
        const byId = new Map(variants.map((variant) => [variant.id, variant]));
        let total = 0;
        const snapshots = items.map((item) => {
          const variant = byId.get(item.variantId);
          if (variant.stock < item.quantity) {
            const error = new Error("موجودی یکی از گونه‌ها برای تعداد درخواستی کافی نیست.");
            error.code = "INSUFFICIENT_STOCK";
            throw error;
          }
          const lineTotal = variant.price * item.quantity;
          total += lineTotal;
          return {
            productVariantId: variant.id, productTitle: variant.product.title, sku: variant.sku,
            size: variant.size, color: variant.color, unitPrice: variant.price,
            quantity: item.quantity, lineTotal
          };
        });
        for (const item of items) {
          const changed = await tx.productVariant.updateMany({
            where: { id: item.variantId, stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity } }
          });
          if (changed.count !== 1) {
            const error = new Error("موجودی یکی از گونه‌ها هم‌زمان تغییر کرده است؛ سبد را تازه‌سازی کنید.");
            error.code = "INSUFFICIENT_STOCK";
            throw error;
          }
        }
        return tx.fashionOrder.create({
          data: {
            orderNumber: "PS-" + randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase(),
            customerName: req.body.customerName.trim(),
            customerEmail: req.body.customerEmail.trim().toLowerCase(),
            customerPhone: req.body.customerPhone.trim(),
            status: "received", paymentStatus: "unpaid", total,
            items: { create: snapshots }
          },
          select: publicOrderSelect
        });
      }, { isolationLevel: "Serializable" });
      return res.status(201).json({ order });
    } catch (error) {
      if (error.code === "VARIANT_UNAVAILABLE") return fail(res, 409, "VARIANT_UNAVAILABLE", error.message);
      if (error.code === "INSUFFICIENT_STOCK" || error.code === "P2034") return fail(res, 409, "INSUFFICIENT_STOCK", error.message || "موجودی تغییر کرده است؛ دوباره تلاش کنید.");
      return next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    console.error("fashion API request failed:", error);
    return res.status(500).json({ error: "INTERNAL_ERROR", message: "خطای داخلی سرور رخ داد." });
  });
  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41004);
  createApp().listen(port, "0.0.0.0", () => console.log("fashion API listening on " + port));
}
