import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/server.js";

async function withServer(run, prismaClient = { $queryRawUnsafe: async () => [{ result: 1 }] }, rateLimitOptions) {
  const server = createApp({ prismaClient, rateLimitOptions }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try {
    await run("http://127.0.0.1:" + server.address().port);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("events liveness endpoint reports app identity", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ok");
    assert.equal(body.application, "events");
  });
});

test("events readiness confirms a live database query", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ready");
    assert.equal(body.database, "connected");
  });
});

test("events readiness returns 503 when PostgreSQL is unavailable", async () => {
  const unavailable = { $queryRawUnsafe: async () => { throw new Error("database unavailable"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.status, "not_ready");
  }, unavailable);
});

test("events API returns Persian RTL metadata", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1");
    const body = await response.json();
    assert.equal(body.locale, "fa-IR");
    assert.equal(body.direction, "rtl");
  });
});

test("booking rejects client supplied prices and totals before database access", async () => {
  const unavailable = { $queryRawUnsafe: async () => [{ result: 1 }] };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/events/event-indie/bookings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: "آزمایش", customerEmail: "test@example.test", total: 1,
        tickets: [{ ticketTypeId: "ticket-indie-standard", quantity: 1 }]
      })
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "INVALID_BOOKING");
  }, unavailable);
});

test("public ticket bookings are rate limited", async () => {
  await withServer(async (base) => {
    const send = () => fetch(base + "/api/v1/events/event-indie/bookings", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({})
    });
    assert.equal((await send()).status, 400);
    assert.equal((await send()).status, 400);
    const limited = await send();
    assert.equal(limited.status, 429);
    assert.equal((await limited.json()).error, "RATE_LIMITED");
  }, { $queryRawUnsafe: async () => [{ result: 1 }] }, { maxRequests: 2, windowMs: 60_000 });
});
