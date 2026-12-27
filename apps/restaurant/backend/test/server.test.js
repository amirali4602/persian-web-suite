import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/server.js";

async function withServer(run, prismaClient = { $queryRawUnsafe: async () => [{ result: 1 }] }) {
  const server = createApp({ prismaClient }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try {
    await run(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("restaurant liveness endpoint reports app identity", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ok");
    assert.equal(body.application, "restaurant");
  });
});

test("restaurant readiness endpoint confirms a live database query", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ready");
    assert.equal(body.database, "connected");
  });
});

test("restaurant readiness returns 503 when PostgreSQL is unavailable", async () => {
  const unavailableDatabase = { $queryRawUnsafe: async () => { throw new Error("database unavailable"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.status, "not_ready");
    assert.equal(body.database, "disconnected");
  }, unavailableDatabase);
});

test("restaurant API returns Persian RTL metadata", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1");
    const body = await response.json();
    assert.equal(body.locale, "fa-IR");
    assert.equal(body.direction, "rtl");
  });
});

test("restaurant catalogue returns branches in a stable order", async () => {
  const client = {
    restaurant: { findMany: async () => [{ id: "r1", name: "چاشنی", slug: "chashni", branches: [] }] }
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/restaurants");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.data[0].slug, "chashni");
  }, client);
});

test("restaurant detail includes only available menu items", async () => {
  const client = {
    restaurant: { findUnique: async ({ where }) => where.slug === "chashni" ? {
      id: "r1", name: "چاشنی", slug: "chashni", branches: [], menuItems: [{ id: "m1", name: "کباب", price: 250000 }]
    } : null }
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/restaurants/chashni");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.data.menuItems.length, 1);
    const missing = await fetch(base + "/api/v1/restaurants/missing");
    assert.equal(missing.status, 404);
  }, client);
});

test("reservation validation rejects invalid dates, names and party sizes", async () => {
  const client = { $transaction: async () => { throw new Error("must not start a transaction for invalid input"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/branches/branch-1/reservations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName: " ", startsAt: "not-a-date", partySize: 0 })
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.error, "VALIDATION_ERROR");
  }, client);
});

test("reservation creation returns 404 for an unknown branch", async () => {
  const client = { $transaction: async (run) => run({ $queryRaw: async () => [], branch: { findUnique: async () => null } }) };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/branches/missing/reservations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName: "مهمان آزمایشی", startsAt: new Date(Date.now() + 86400000).toISOString(), partySize: 2 })
    });
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error, "BRANCH_NOT_FOUND");
  }, client);
});

test("reservation creation persists a validated reservation", async () => {
  const client = {
    $transaction: async (run) => run({
      $queryRaw: async () => [{ id: "branch-1" }],
      branch: { findUnique: async ({ where }) => ({ id: where.id, reservationCapacity: 40, reservationDurationMinutes: 90 }) },
      reservation: {
        aggregate: async () => ({ _sum: { partySize: 0 } }),
        create: async ({ data }) => ({ id: "reservation-1", ...data, status: "pending" })
      }
    })
  };
  await withServer(async (base) => {
    const startsAt = new Date(Date.now() + 86400000).toISOString();
    const response = await fetch(base + "/api/v1/branches/branch-1/reservations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName: "مهمان آزمایشی", startsAt, partySize: 2 })
    });
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.data.id, "reservation-1");
    assert.equal(body.data.status, "pending");
    assert.equal(body.data.partySize, 2);
  }, client);
});


test("reservation creation returns 409 when overlapping bookings would exceed branch capacity", async () => {
  const client = {
    $transaction: async (run) => run({
      $queryRaw: async () => [{ id: "branch-1" }],
      branch: { findUnique: async () => ({ id: "branch-1", reservationCapacity: 5, reservationDurationMinutes: 90 }) },
      reservation: {
        aggregate: async () => ({ _sum: { partySize: 4 } }),
        create: async () => { throw new Error("must not create an over-capacity reservation"); }
      }
    })
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/branches/branch-1/reservations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ guestName: "مهمان آزمایشی", startsAt: new Date(Date.now() + 86400000).toISOString(), partySize: 2 })
    });
    const body = await response.json();
    assert.equal(response.status, 409);
    assert.equal(body.error, "RESERVATION_CAPACITY_EXCEEDED");
  }, client);
});
