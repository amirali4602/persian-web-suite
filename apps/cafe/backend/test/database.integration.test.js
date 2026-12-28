import test from "node:test";
import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("Cafe Negar checkout is idempotent under sequential and concurrent PostgreSQL retries", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prisma = new PrismaClient();
  const server = createApp({ prismaClient: prisma }).listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const createdIds = [];
  try {
    const table = await prisma.cafeTable.findFirst({ where: { qrToken: "cafenegar-table-04-qr" } });
    assert.ok(table);
    const menu = await (await fetch(base + "/api/v1/tables/" + table.qrToken + "/menu")).json();
    const latte = menu.menuItems.find(item => item.id === "cafe-menu-latte");
    assert.ok(latte);
    const large = latte.modifiers.find(m => m.group === "size" && m.name === "بزرگ");
    const oat = latte.modifiers.find(m => m.group === "milk" && m.name === "شیر جو دوسر");
    const payload = { tableToken: table.qrToken, items: [{ menuItemId: latte.id, quantity: 2, modifierIds: [large.id, oat.id] }] };
    const send = (key, body = payload) => fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(body)
    });

    const first = await send("cafe-integration-replay-key-01");
    const firstBody = await first.json();
    assert.equal(first.status, 201);
    assert.equal(firstBody.order.total, 450000);
    createdIds.push(firstBody.order.id);
    const saved = await prisma.cafeOrder.findUnique({ where: { id: firstBody.order.id }, include: { items: true } });
    assert.equal(saved.paymentStatus, "unpaid");
    assert.equal(saved.items[0].lineTotal, 450000);
    assert.equal(saved.idempotencyKeyHash.length, 64);
    assert.equal(saved.requestHash.length, 64);

    const retry = await send("cafe-integration-replay-key-01");
    const retryBody = await retry.json();
    assert.equal(retry.status, 200);
    assert.equal(retryBody.order.id, firstBody.order.id);

    const mismatch = await send("cafe-integration-replay-key-01", {
      ...payload, items: [{ ...payload.items[0], quantity: 1 }]
    });
    assert.equal(mismatch.status, 409);
    assert.equal((await mismatch.json()).error, "IDEMPOTENCY_KEY_REUSED");

    const concurrentKey = "cafe-integration-concurrent-key-02";
    const concurrent = await Promise.all([send(concurrentKey), send(concurrentKey)]);
    const concurrentBodies = await Promise.all(concurrent.map(response => response.json()));
    assert.deepEqual(concurrent.map(response => response.status).sort(), [200, 201]);
    assert.equal(concurrentBodies[0].order.id, concurrentBodies[1].order.id);
    createdIds.push(concurrentBodies[0].order.id);
    assert.equal(await prisma.cafeOrder.count({ where: { idempotencyKeyHash: (await prisma.cafeOrder.findUnique({ where: { id: concurrentBodies[0].order.id } })).idempotencyKeyHash } }), 1);
  } finally {
    if (createdIds.length) await prisma.cafeOrder.deleteMany({ where: { id: { in: [...new Set(createdIds)] } } });
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    await prisma.$disconnect();
  }
});
