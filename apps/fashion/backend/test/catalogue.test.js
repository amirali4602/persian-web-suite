import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/server.js";

async function withServer(run, client) {
  const server = createApp({ prismaClient: client }).listen(0);
  await once(server, "listening");
  try { await run("http://127.0.0.1:" + server.address().port); }
  finally { await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}

test("collections are read from the database", async () => {
  const client = { collection: { findMany: async () => [{ id: "c1", title: "لباس روزمره", slug: "everyday", _count: { products: 2 } }] } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/collections");
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).collections[0], { id: "c1", title: "لباس روزمره", slug: "everyday", productCount: 2 });
  }, client);
});

test("catalogue search returns product variants and variant stock", async () => {
  const product = { id: "p1", title: "پیراهن", slug: "shirt", description: "پنبه‌ای", collection: { id: "c1", title: "لباس روزمره", slug: "everyday" }, variants: [{ id: "v1", sku: "SH-M", size: "M", color: "شیری", price: 1000, stock: 3 }] };
  const client = { fashionProduct: { findMany: async (args) => { assert.equal(args.where.OR[0].title.contains, "پیراهن"); return [product]; } } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/products?q=" + encodeURIComponent("پیراهن"));
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.products[0].variants[0].stock, 3);
    assert.equal(body.products[0].price, 1000);
  }, client);
});

test("product detail returns 404 for an unknown slug", async () => {
  const client = { fashionProduct: { findUnique: async () => null } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/products/missing");
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error, "PRODUCT_NOT_FOUND");
  }, client);
});

test("checkout rejects client-supplied prices and totals", async () => {
  let transactionCalled = false;
  const client = { $transaction: async () => { transactionCalled = true; } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ customerName: "Test", customerEmail: "test@example.com", customerPhone: "09123456789", total: 1, items: [{ variantId: "v1", quantity: 1 }] }) });
    assert.equal(response.status, 400);
    assert.equal(transactionCalled, false);
  }, client);
});

test("checkout creates an order using database prices and atomically decrements variant stock", async () => {
  let stock = 4;
  let orderData;
  const client = {
    $transaction: async (callback) => callback({
      productVariant: {
        findMany: async () => [{ id: "v1", sku: "SH-M", size: "M", color: "شیری", price: 2500, stock, product: { title: "پیراهن" } }],
        updateMany: async ({ data }) => { if (stock < data.stock.decrement) return { count: 0 }; stock -= data.stock.decrement; return { count: 1 }; }
      },
      fashionOrder: { create: async ({ data }) => { orderData = data; return { id: "o1", orderNumber: data.orderNumber, status: data.status, paymentStatus: data.paymentStatus, total: data.total, items: data.items.create, createdAt: new Date() }; } }
    }, { isolationLevel: "Serializable" })
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ customerName: "مینا", customerEmail: "mina@example.com", customerPhone: "09123456789", items: [{ variantId: "v1", quantity: 2 }] }) });
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.order.total, 5000);
    assert.equal(body.order.paymentStatus, "unpaid");
    assert.equal(body.order.status, "received");
    assert.equal(stock, 2);
    assert.equal(orderData.items.create[0].unitPrice, 2500);
    assert.equal(orderData.items.create[0].lineTotal, 5000);
  }, client);
});

test("checkout returns conflict when requested quantity exceeds variant stock", async () => {
  const client = { $transaction: async (callback) => callback({
    productVariant: { findMany: async () => [{ id: "v1", sku: "SH-M", size: "M", color: "شیری", price: 2500, stock: 1, product: { title: "پیراهن" } }] }
  }) };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ customerName: "مینا", customerEmail: "mina@example.com", customerPhone: "09123456789", items: [{ variantId: "v1", quantity: 2 }] }) });
    assert.equal(response.status, 409);
    assert.equal((await response.json()).error, "INSUFFICIENT_STOCK");
  }, client);
});
