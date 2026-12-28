import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/server.js";

async function withServer(run, prismaClient, rateLimitOptions) {
  const server = createApp({ prismaClient, rateLimitOptions }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try { await run("http://127.0.0.1:" + server.address().port); }
  finally { await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}

const sampleBook = {
  id: "shadows", title: "در ستایش سایه‌ها", isbn: "978-600-229-001-1",
  price: 245000, stock: 12, year: 1404, cover: "green", rating: "۴٫۸",
  blurb: "توضیح کتاب", tags: ["هنر"], featured: true,
  author: { name: "جون‌ایچیرو تانیزاکی" },
  publisher: { name: "نشر چشمه" }, category: { id: "essay", name: "جستار" }
};

function cataloguePrisma() {
  return {
    $queryRawUnsafe: async () => [{ result: 1 }],
    $transaction: async (operation) => typeof operation === "function" ? operation({
      book: {
        findMany: async () => [{ id: "shadows", title: sampleBook.title, isbn: sampleBook.isbn, price: 245000, stock: 12 }],
        updateMany: async () => ({ count: 1 })
      },
      bookOrder: { create: async ({ data }) => ({
        orderNumber: data.orderNumber, status: "received", paymentStatus: "unpaid",
        total: data.total, items: data.items.create.map((item) => ({ ...item })),
        createdAt: new Date("2026-12-28T00:00:00.000Z")
      }) }
    }) : Promise.all(operation),
    book: {
      findMany: async () => [sampleBook],
      count: async () => 1,
      findUnique: async () => sampleBook
    },
    category: { findMany: async () => [{ id: "essay", name: "جستار", _count: { books: 1 } }] }
  };
}

test("bookstore liveness and readiness remain distinct", async () => {
  const db = cataloguePrisma();
  await withServer(async (base) => {
    const live = await fetch(base + "/api/health");
    const ready = await fetch(base + "/api/health/ready");
    assert.equal(live.status, 200);
    assert.equal((await ready.json()).database, "connected");
  }, db);
});

test("bookstore readiness returns 503 when PostgreSQL is unavailable", async () => {
  const db = { $queryRawUnsafe: async () => { throw new Error("database unavailable"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    assert.equal(response.status, 503);
    assert.equal((await response.json()).database, "disconnected");
  }, db);
});

test("catalogue search returns database-backed book and author metadata", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/books?search=سایه");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.total, 1);
    assert.equal(body.items[0].author, "جون‌ایچیرو تانیزاکی");
  }, cataloguePrisma());
});

test("book detail and categories are public read-only endpoints", async () => {
  await withServer(async (base) => {
    const detail = await fetch(base + "/api/v1/books/shadows");
    const categories = await fetch(base + "/api/v1/categories");
    assert.equal((await detail.json()).item.id, "shadows");
    assert.equal((await categories.json()).items[0].name, "جستار");
  }, cataloguePrisma());
});

test("checkout ignores client price and returns a server-priced unpaid order", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش کاربر", customerPhone: "09123456789",
        items: [{ bookId: "shadows", quantity: 2, price: 1 }]
      })
    });
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.order.total, 490000);
    assert.equal(body.order.paymentStatus, "unpaid");
    assert.equal(body.order.count, 2);
  }, cataloguePrisma());
});

test("checkout returns 409 when current stock cannot satisfy the basket", async () => {
  const db = cataloguePrisma();
  db.$transaction = async (operation) => operation({
    book: {
      findMany: async () => [{ id: "shadows", title: sampleBook.title, isbn: sampleBook.isbn, price: 245000, stock: 1 }],
      updateMany: async () => ({ count: 0 })
    },
    bookOrder: { create: async () => { throw new Error("must not create order"); } }
  });
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ customerName: "آزمایش", customerPhone: "09123456789", items: [{ bookId: "shadows", quantity: 2 }] })
    });
    assert.equal(response.status, 409);
    assert.equal((await response.json()).error, "STOCK_CONFLICT");
  }, db);
});

test("checkout rejects invalid contact details and quantities", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ customerName: "A", customerPhone: "x", items: [{ bookId: "shadows", quantity: 99 }] })
    });
    assert.equal(response.status, 400);
  }, cataloguePrisma());
});

test("bookstore API returns Persian RTL metadata and no staff mutation routes", async () => {
  await withServer(async (base) => {
    const meta = await fetch(base + "/api/v1");
    const forbidden = await fetch(base + "/api/v1/inventory", { method: "PATCH" });
    assert.equal((await meta.json()).direction, "rtl");
    assert.equal(forbidden.status, 404);
  }, cataloguePrisma());
});

test("public bookstore checkout is rate limited", async () => {
  await withServer(async (base) => {
    const send = () => fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({})
    });
    assert.equal((await send()).status, 400);
    assert.equal((await send()).status, 400);
    const limited = await send();
    assert.equal(limited.status, 429);
    assert.equal((await limited.json()).error, "RATE_LIMITED");
  }, cataloguePrisma(), { maxRequests: 2, windowMs: 60_000 });
});
