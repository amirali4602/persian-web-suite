import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { prisma } from "./database.js";
import { createRateLimiter } from "./rate-limit.js";

const bookSelection = {
  id: true, title: true, isbn: true, price: true, stock: true, year: true,
  cover: true, rating: true, blurb: true, tags: true, featured: true,
  author: { select: { name: true } },
  publisher: { select: { name: true } },
  category: { select: { name: true, id: true } }
};

function presentBook(book) {
  return {
    id: book.id, title: book.title, isbn: book.isbn, price: book.price,
    stock: book.stock, year: book.year, cover: book.cover, rating: book.rating,
    blurb: book.blurb, tags: book.tags, featured: book.featured,
    author: book.author.name, publisher: book.publisher.name,
    category: book.category.name
  };
}

function badRequest(res, message) {
  return res.status(400).json({ error: "VALIDATION_ERROR", message });
}

export function createApp({ prismaClient = prisma, rateLimitOptions } = {}) {
  const publicWriteRateLimit = createRateLimiter(rateLimitOptions);
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok", application: "bookstore", timestamp: new Date().toISOString()
  }));

  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({
        status: "ready", application: "bookstore", database: "connected",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("bookstore PostgreSQL readiness check failed:", error);
      return res.status(503).json({
        status: "not_ready", application: "bookstore", database: "disconnected",
        timestamp: new Date().toISOString()
      });
    }
  });

  app.get("/api/v1", (_req, res) => res.json({
    name: "کتاب‌خانه", version: "0.2.0", locale: "fa-IR", direction: "rtl"
  }));

  app.get("/api/v1/categories", async (_req, res) => {
    try {
      const categories = await prismaClient.category.findMany({
        orderBy: { name: "asc" },
        include: { _count: { select: { books: true } } }
      });
      return res.json({ items: categories.map((item) => ({
        id: item.id, name: item.name, bookCount: item._count.books
      })) });
    } catch (error) {
      console.error("bookstore categories failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.get("/api/v1/books", async (req, res) => {
    const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const sort = typeof req.query.sort === "string" ? req.query.sort : "recommended";
    const where = {
      ...(category && category !== "همه" ? { category: { name: category } } : {}),
      ...(search ? { OR: [
        { title: { contains: search, mode: "insensitive" } },
        { isbn: { contains: search } },
        { author: { name: { contains: search, mode: "insensitive" } } },
        { publisher: { name: { contains: search, mode: "insensitive" } } },
        { category: { name: { contains: search, mode: "insensitive" } } },
        { tags: { has: search } }
      ] } : {})
    };
    const orderBy = sort === "price" ? { price: "asc" }
      : sort === "newest" ? { year: "desc" }
      : sort === "title" ? { title: "asc" }
      : [{ featured: "desc" }, { title: "asc" }];
    try {
      const [items, total] = await prismaClient.$transaction([
        prismaClient.book.findMany({ where, orderBy, select: bookSelection }),
        prismaClient.book.count({ where })
      ]);
      return res.json({ items: items.map(presentBook), total });
    } catch (error) {
      console.error("bookstore catalogue failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.get("/api/v1/books/:bookId", async (req, res) => {
    try {
      const book = await prismaClient.book.findUnique({
        where: { id: req.params.bookId }, select: bookSelection
      });
      if (!book) return res.status(404).json({ error: "BOOK_NOT_FOUND" });
      return res.json({ item: presentBook(book) });
    } catch (error) {
      console.error("bookstore book detail failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.post("/api/v1/orders", publicWriteRateLimit, async (req, res) => {
    const customerName = typeof req.body?.customerName === "string" ? req.body.customerName.trim() : "";
    const customerPhone = typeof req.body?.customerPhone === "string" ? req.body.customerPhone.trim() : "";
    const submittedItems = req.body?.items;
    if (customerName.length < 2 || customerName.length > 80) return badRequest(res, "نام باید بین ۲ تا ۸۰ نویسه باشد.");
    if (!/^[+0-9][0-9\s-]{7,19}$/.test(customerPhone)) return badRequest(res, "شماره تماس معتبر نیست.");
    if (!Array.isArray(submittedItems) || submittedItems.length < 1 || submittedItems.length > 30) {
      return badRequest(res, "سبد خرید معتبر نیست.");
    }
    const quantities = new Map();
    for (const item of submittedItems) {
      if (!item || typeof item.bookId !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) {
        return badRequest(res, "شناسه کتاب یا تعداد معتبر نیست.");
      }
      if (quantities.has(item.bookId)) return badRequest(res, "هر کتاب باید فقط یک ردیف در سبد داشته باشد.");
      quantities.set(item.bookId, item.quantity);
    }

    try {
      const created = await prismaClient.$transaction(async (tx) => {
        const ids = [...quantities.keys()];
        const books = await tx.book.findMany({
          where: { id: { in: ids } },
          select: { id: true, title: true, isbn: true, price: true, stock: true }
        });
        if (books.length !== ids.length) {
          const error = new Error("یکی از کتاب‌ها دیگر در فهرست موجود نیست.");
          error.statusCode = 409;
          throw error;
        }
        const items = books.map((book) => ({
          bookId: book.id, title: book.title, isbn: book.isbn,
          unitPrice: book.price, quantity: quantities.get(book.id),
          lineTotal: book.price * quantities.get(book.id)
        }));
        const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
        for (const item of items) {
          const changed = await tx.book.updateMany({
            where: { id: item.bookId, stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity } }
          });
          if (changed.count !== 1) {
            const error = new Error("موجودی یکی از کتاب‌ها برای این تعداد کافی نیست.");
            error.statusCode = 409;
            throw error;
          }
        }
        return tx.bookOrder.create({
          data: {
            orderNumber: "KB-" + randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase(),
            customerName, customerPhone, total,
            items: { create: items }
          },
          include: { items: true }
        });
      }, { isolationLevel: "Serializable" });
      return res.status(201).json({
        order: {
          orderNumber: created.orderNumber, status: created.status,
          paymentStatus: created.paymentStatus, total: created.total,
          count: created.items.reduce((sum, item) => sum + item.quantity, 0),
          titles: created.items.map((item) => item.title),
          createdAt: created.createdAt
        }
      });
    } catch (error) {
      if (error.statusCode === 409 || error.code === "P2034") {
        return res.status(409).json({ error: "STOCK_CONFLICT", message: error.message || "موجودی تغییر کرده است؛ سبد را تازه‌سازی کنید." });
      }
      console.error("bookstore order creation failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41003);
  createApp().listen(port, "0.0.0.0", () => console.log("bookstore API listening on " + port));
}
