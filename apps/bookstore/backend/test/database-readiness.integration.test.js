import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("bookstore catalogue, seed and checkout use PostgreSQL atomically", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  try {
    const base = "http://127.0.0.1:" + server.address().port;
    const catalogue = await fetch(base + "/api/v1/books?search=سایه");
    const result = await catalogue.json();
    assert.equal(catalogue.status, 200);
    assert.ok(result.items.some((book) => book.id === "shadows"));

    const before = result.items.find((book) => book.id === "shadows").stock;
    const order = await fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "مشتری آزمایشی", customerPhone: "09123456789",
        items: [{ bookId: "shadows", quantity: 2 }]
      })
    });
    const created = await order.json();
    assert.equal(order.status, 201);
    assert.equal(created.order.total, 490000);
    const after = await prismaClient.book.findUnique({ where: { id: "shadows" } });
    assert.equal(after.stock, before - 2);
    assert.equal(created.order.paymentStatus, "unpaid");
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prismaClient.$disconnect();
  }
});
