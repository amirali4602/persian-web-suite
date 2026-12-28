import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("restaurant reservation capacity handles overlap, boundaries, cancellation and concurrent requests", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  const slug = `ci-${randomUUID()}`;
  let restaurantId;
  let branchId;
  const baseUrl = () => `http://127.0.0.1:${server.address().port}`;
  const postReservation = (startsAt, partySize, guestName = "مهمان آزمون") => fetch(
    `${baseUrl()}/api/v1/branches/${branchId}/reservations`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName, startsAt: startsAt.toISOString(), partySize })
    }
  );
  try {
    const restaurant = await prismaClient.restaurant.create({
      data: {
        name: "رستوران یکپارچه‌سازی",
        slug,
        description: "رکورد موقت آزمون CI",
        branches: {
          create: {
            name: "شعبه آزمون",
            address: "تهران، آدرس آزمایشی",
            reservationCapacity: 5,
            reservationDurationMinutes: 90
          }
        },
        menuItems: { create: { name: "غذای آزمایشی", description: "آیتم موقت", price: 125000 } }
      },
      include: { branches: true }
    });
    restaurantId = restaurant.id;
    branchId = restaurant.branches[0].id;

    const detailResponse = await fetch(`${baseUrl()}/api/v1/restaurants/${slug}`);
    const detailBody = await detailResponse.json();
    assert.equal(detailResponse.status, 200);
    assert.equal(detailBody.data.menuItems.length, 1);
    assert.equal(detailBody.data.menuItems[0].name, "غذای آزمایشی");
    assert.equal(detailBody.data.branches[0].id, branchId);

    const startsAt = new Date(Date.now() + 86_400_000);
    const first = await postReservation(startsAt, 3);
    assert.equal(first.status, 201);

    // A partially overlapping booking must count the first party's seats.
    const overlap = await postReservation(new Date(startsAt.getTime() + 30 * 60_000), 3);
    assert.equal(overlap.status, 409);
    assert.equal((await overlap.json()).error, "RESERVATION_CAPACITY_EXCEEDED");

    // The exact end boundary is not an overlap (half-open intervals).
    const boundaryStart = new Date(startsAt.getTime() + 90 * 60_000);
    const boundary = await postReservation(boundaryStart, 5);
    assert.equal(boundary.status, 201);

    // Cancelled reservations no longer consume capacity.
    const cancelled = await prismaClient.reservation.updateMany({
      where: { branchId, startsAt: boundaryStart },
      data: { status: "cancelled" }
    });
    assert.equal(cancelled.count, 1);
    const afterCancellation = await postReservation(boundaryStart, 5, "مهمان پس از لغو");
    assert.equal(afterCancellation.status, 201);

    // Two simultaneous requests cannot jointly exceed the branch's five seats.
    const concurrentStart = new Date(startsAt.getTime() + 6 * 60 * 60_000);
    const concurrent = await Promise.all([
      postReservation(concurrentStart, 4, "مهمان همزمان یک"),
      postReservation(concurrentStart, 3, "مهمان همزمان دو")
    ]);
    assert.deepEqual(concurrent.map((response) => response.status).sort(), [201, 409]);
    const conflict = concurrent.find((response) => response.status === 409);
    assert.equal((await conflict.json()).error, "RESERVATION_CAPACITY_EXCEEDED");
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
