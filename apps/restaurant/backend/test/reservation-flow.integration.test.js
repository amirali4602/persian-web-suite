import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("restaurant catalogue and reservation flow persist in PostgreSQL", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  const slug = `ci-${randomUUID()}`;
  let restaurantId;
  let branchId;
  try {
    const restaurant = await prismaClient.restaurant.create({
      data: {
        name: "رستوران یکپارچه‌سازی",
        slug,
        description: "رکورد موقت آزمون CI",
        branches: { create: { name: "شعبه آزمون", address: "تهران، آدرس آزمایشی" } },
        menuItems: { create: { name: "غذای آزمایشی", description: "آیتم موقت", price: 125000 } }
      },
      include: { branches: true }
    });
    restaurantId = restaurant.id;
    branchId = restaurant.branches[0].id;

    const detailResponse = await fetch(`http://127.0.0.1:${server.address().port}/api/v1/restaurants/${slug}`);
    const detailBody = await detailResponse.json();
    assert.equal(detailResponse.status, 200);
    assert.equal(detailBody.data.menuItems.length, 1);
    assert.equal(detailBody.data.menuItems[0].name, "غذای آزمایشی");
    assert.equal(detailBody.data.branches[0].id, branchId);

    const startsAt = new Date(Date.now() + 86400000).toISOString();
    const reservationResponse = await fetch(`http://127.0.0.1:${server.address().port}/api/v1/branches/${branchId}/reservations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName: "مهمان آزمون", startsAt, partySize: 3 })
    });
    const reservationBody = await reservationResponse.json();
    assert.equal(reservationResponse.status, 201);
    assert.equal(reservationBody.data.guestName, "مهمان آزمون");
    assert.equal(reservationBody.data.status, "pending");

    const persisted = await prismaClient.reservation.findUnique({ where: { id: reservationBody.data.id } });
    assert.equal(persisted.partySize, 3);
    assert.equal(persisted.branchId, branchId);
  } finally {
    if (branchId) await prismaClient.reservation.deleteMany({ where: { branchId } });
    if (restaurantId) {
      await prismaClient.branch.deleteMany({ where: { restaurantId } });
      await prismaClient.restaurant.delete({ where: { id: restaurantId } });
    }
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prismaClient.$disconnect();
  }
});
