import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";
import { seedFashion } from "../src/seed.js";

test("Pooshak seed is repeatable and checkout persists unpaid immutable order snapshots", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  try {
    await seedFashion(prismaClient);
    const firstSeedVariant = await prismaClient.productVariant.findUnique({ where: { sku: "OS-S-CRM" } });
    const seedResult = await seedFashion(prismaClient);
    const secondSeedVariant = await prismaClient.productVariant.findUnique({ where: { sku: "OS-S-CRM" } });
    assert.equal(seedResult.products, 6);
    assert.equal(seedResult.collections, 3);
    assert.equal(secondSeedVariant.stock, firstSeedVariant.stock, "re-running seed must not reset mutable stock");

    const base = "http://127.0.0.1:" + server.address().port;
    const catalogueResponse = await fetch(base + "/api/v1/products");
    assert.equal(catalogueResponse.status, 200);
    const catalogue = await catalogueResponse.json();
    assert.equal(catalogue.total, 6);
    const available = catalogue.products.flatMap((product) => product.variants.map((variant) => ({ ...variant, title: product.title }))).find((variant) => variant.stock > 0);
    assert.ok(available);

    const orderResponse = await fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش پایگاه داده",
        customerEmail: "fashion-integration@example.com",
        customerPhone: "09123456789",
        items: [{ variantId: available.id, quantity: 1 }]
      })
    });
    assert.equal(orderResponse.status, 201);
    const { order } = await orderResponse.json();
    assert.equal(order.status, "received");
    assert.equal(order.paymentStatus, "unpaid");
    assert.equal(order.total, available.price);
    assert.equal(order.items[0].productTitle, available.title);
    assert.equal(order.items[0].sku, available.sku);
    assert.equal(order.items[0].unitPrice, available.price);

    const persisted = await prismaClient.fashionOrder.findUnique({ where: { id: order.id }, include: { items: true } });
    assert.equal(persisted.items[0].lineTotal, available.price);
    const updatedVariant = await prismaClient.productVariant.findUnique({ where: { id: available.id } });
    assert.equal(updatedVariant.stock, available.stock - 1);

    const unavailableResponse = await fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش پایگاه داده",
        customerEmail: "fashion-integration@example.com",
        customerPhone: "09123456789",
        items: [{ variantId: available.id, quantity: updatedVariant.stock + 1 }]
      })
    });
    assert.equal(unavailableResponse.status, 409);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prismaClient.$disconnect();
  }
});
