import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";
import { seed } from "../src/seed.js";

test("events PostgreSQL catalogue and booking flow", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prisma = new PrismaClient();
  const server = createApp({ prismaClient: prisma }).listen(0);
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const ready = await fetch(base + "/api/health/ready");
    assert.equal(ready.status, 200);

    const list = await fetch(base + "/api/v1/events?q=موسیقی");
    const listBody = await list.json();
    assert.equal(list.status, 200);
    assert.ok(listBody.events.some((event) => event.slug === "indie-night"));

    const eventResponse = await fetch(base + "/api/v1/events/indie-night");
    const eventBody = await eventResponse.json();
    assert.equal(eventResponse.status, 200);
    const standard = eventBody.event.ticketTypes.find((item) => item.title === "عادی");
    assert.ok(standard);

    const bookingResponse = await fetch(base + "/api/v1/events/" + eventBody.event.id + "/bookings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش پایگاه داده",
        customerEmail: "events-integration@example.test",
        tickets: [{ ticketTypeId: standard.id, quantity: 2 }]
      })
    });
    const bookingBody = await bookingResponse.json();
    assert.equal(bookingResponse.status, 201);
    assert.equal(bookingBody.booking.status, "reserved");
    assert.equal(bookingBody.booking.paymentStatus, "unpaid");
    assert.equal(bookingBody.booking.total, standard.price * 2);
    assert.equal(bookingBody.booking.tickets.length, 2);
    assert.notEqual(bookingBody.booking.tickets[0].qrToken, bookingBody.booking.tickets[1].qrToken);
    assert.ok(bookingBody.booking.bookingNumber.startsWith("RD-"));

    const refreshed = await prisma.ticketType.findUnique({ where: { id: standard.id } });
    assert.equal(refreshed.availableCount, standard.availableCount - 2);

    await seed(prisma);
    const afterSeed = await prisma.ticketType.findUnique({ where: { id: standard.id } });
    assert.equal(afterSeed.availableCount, refreshed.availableCount, "seed reruns must preserve mutable ticket availability");

    const tampered = await fetch(base + "/api/v1/events/" + eventBody.event.id + "/bookings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش",
        customerEmail: "tamper@example.test",
        total: 1,
        tickets: [{ ticketTypeId: standard.id, quantity: 1 }]
      })
    });
    assert.equal(tampered.status, 400);

    await prisma.ticketType.update({ where: { id: standard.id }, data: { availableCount: 0 } });
    const unavailable = await fetch(base + "/api/v1/events/" + eventBody.event.id + "/bookings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش",
        customerEmail: "capacity@example.test",
        tickets: [{ ticketTypeId: standard.id, quantity: 1 }]
      })
    });
    assert.equal(unavailable.status, 409);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prisma.$disconnect();
  }
});
