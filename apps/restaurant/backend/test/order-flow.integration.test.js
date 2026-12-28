import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("restaurant checkout persists server-priced order and item snapshots", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  const slug = `order-ci-${randomUUID()}`;
  let restaurantId;
  let branchId;
  let menuItemId;
  const baseUrl = () => `http://127.0.0.1:${server.address().port}`;
  const postOrder = (items) => fetch(`${baseUrl()}/api/v1/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      branchId,
      customerName: "مهمان سفارش",
      customerPhone: "09121234567",
      fulfillmentMethod: "pickup",
      items
    })
  });

  try {
    const restaurant = await prismaClient.restaurant.create({
      data: {
        name: "رستوران سفارش آزمون",
        slug,
        description: "رکورد موقت آزمون سفارش",
        branches: { create: { name: "شعبه سفارش", address: "رشت، آدرس آزمون" } },
        menuItems: {
          create: [
            { name: "میرزاقاسمی سفارش", description: "آیتم سفارش", price: 185000 },
            { name: "غذای ناموجود", description: "آیتم غیرفعال", price: 90000, available: false }
          ]
        }
      },
      include: { branches: true, menuItems: true }
    });
    restaurantId = restaurant.id;
    branchId = restaurant.branches[0].id;
    menuItemId = restaurant.menuItems[0].id;

    const response = await postOrder([{ menuItemId, quantity: 2 }]);
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.data.customerName, "مهمان سفارش");
    assert.equal(body.data.total, 370000);
    assert.equal(body.data.subtotal, 370000);
    assert.equal(body.data.status, "received");
    assert.equal(body.data.paymentStatus, "unpaid");
    assert.match(body.data.trackingToken, /^[A-Za-z0-9_-]{43}$/);
    assert.equal(body.data.trackingTokenHash, undefined);
    assert.equal(body.data.items.length, 1);
    assert.equal(body.data.items[0].itemName, "میرزاقاسمی سفارش");
    assert.equal(body.data.items[0].unitPrice, 185000);
    assert.equal(body.data.items[0].quantity, 2);
    assert.equal(body.data.items[0].lineTotal, 370000);

    const persisted = await prismaClient.diningOrder.findUnique({
      where: { id: body.data.id },
      include: { items: true }
    });
    assert.equal(persisted.items[0].menuItemId, menuItemId);
    assert.equal(persisted.total, 370000);
    assert.match(persisted.trackingTokenHash, /^[a-f0-9]{64}$/);
    const trackedResponse = await fetch(baseUrl() + "/api/v1/orders/track", { headers: { authorization: "Bearer " + body.data.trackingToken } });
    const trackedBody = await trackedResponse.json();
    assert.equal(trackedResponse.status, 200);
    assert.equal(trackedBody.data.id, body.data.id);
    assert.equal(trackedBody.data.status, "received");
    assert.equal(trackedBody.data.customerPhone, undefined);

    const unavailable = await postOrder([{ menuItemId: restaurant.menuItems[1].id, quantity: 1 }]);
    assert.equal(unavailable.status, 409);
    assert.equal((await unavailable.json()).error, "ORDER_ITEMS_UNAVAILABLE");
    assert.equal(await prismaClient.diningOrder.count({ where: { branchId } }), 1);
  } finally {
    if (branchId) await prismaClient.diningOrder.deleteMany({ where: { branchId } });
    if (restaurantId) {
      await prismaClient.branch.deleteMany({ where: { restaurantId } });
      await prismaClient.restaurant.delete({ where: { id: restaurantId } });
    }
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prismaClient.$disconnect();
  }
});
