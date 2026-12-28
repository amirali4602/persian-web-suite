import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createApp } from "../src/server.js";

async function withServer(run, prismaClient = { $queryRawUnsafe: async () => [{ result: 1 }] }, rateLimitOptions) {
  const server = createApp({ prismaClient, rateLimitOptions }).listen(0);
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


test("order validation rejects incomplete checkout data before opening a transaction", async () => {
  const client = { $transaction: async () => { throw new Error("must not start a transaction for invalid checkout"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ customerName: " ", customerPhone: "12", branchId: "", items: [] })
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "VALIDATION_ERROR");
  }, client);
});

test("order creation prices available menu items on the server and persists an unpaid pickup order", async () => {
  let created;
  const client = {
    $transaction: async (run) => run({
      branch: { findUnique: async () => ({ id: "branch-1", restaurantId: "restaurant-1" }) },
      menuItem: { findMany: async () => [{ id: "menu-1", name: "میرزاقاسمی", price: 185000 }] },
      diningOrder: { create: async ({ data }) => { created = data; return { id: "order-1", ...data, items: [{ id: "item-1", ...data.items.create[0] }] }; } }
    })
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        branchId: "branch-1",
        customerName: "مهمان آزمایشی",
        customerPhone: "09121234567",
        fulfillmentMethod: "pickup",
        items: [{ menuItemId: "menu-1", quantity: 2, price: 1 }]
      })
    });
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.data.id, "order-1");
    assert.equal(body.data.total, 370000);
    assert.equal(body.data.paymentStatus, "unpaid");
    assert.equal(body.data.items[0].lineTotal, 370000);
    assert.equal(created.total, 370000);
    assert.equal(created.items.create[0].unitPrice, 185000);
  }, client);
});

test("order creation rejects menu items that are unavailable or belong to another restaurant", async () => {
  const client = {
    $transaction: async (run) => run({
      branch: { findUnique: async () => ({ id: "branch-1", restaurantId: "restaurant-1" }) },
      menuItem: { findMany: async () => [] }
    })
  };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        branchId: "branch-1",
        customerName: "مهمان آزمایشی",
        customerPhone: "09121234567",
        items: [{ menuItemId: "foreign-menu", quantity: 1 }]
      })
    });
    assert.equal(response.status, 409);
    assert.equal((await response.json()).error, "ORDER_ITEMS_UNAVAILABLE");
  }, client);
});

test("order tracking hashes the bearer token and omits customer contact details", async () => {
  let queriedHash;
  const client = {
    diningOrder: {
      findUnique: async ({ where }) => {
        queriedHash = where.trackingTokenHash;
        return {
          id: "order-tracked",
          customerName: "مهمان",
          status: "preparing",
          paymentStatus: "unpaid",
          total: 250000,
          createdAt: new Date("2026-12-28T07:00:00.000Z"),
          items: [{ itemName: "کباب", quantity: 1, lineTotal: 250000 }]
        };
      }
    }
  };
  const token = "A".repeat(43);
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1/orders/track", { headers: { authorization: "Bearer " + token } });
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.data.id, "order-tracked");
    assert.equal(body.data.status, "preparing");
    assert.equal(body.data.items[0].itemName, "کباب");
    assert.equal(body.data.customerPhone, undefined);
    assert.equal(queriedHash, createHash("sha256").update(token).digest("hex"));
  }, client);
});

test("order tracking returns a generic not-found response for invalid or unknown tokens", async () => {
  const client = { diningOrder: { findUnique: async () => null } };
  await withServer(async (base) => {
    const invalid = await fetch(base + "/api/v1/orders/track", { headers: { authorization: "Bearer short" } });
    assert.equal(invalid.status, 404);
    assert.equal((await invalid.json()).error, "ORDER_NOT_FOUND");
    const unknown = await fetch(base + "/api/v1/orders/track", { headers: { authorization: "Bearer " + "B".repeat(43) } });
    assert.equal(unknown.status, 404);
    assert.equal((await unknown.json()).error, "ORDER_NOT_FOUND");
  }, client);
});

test("public reservation writes are rate limited per client IP", async () => {
  await withServer(async (base) => {
    const url = base + "/api/v1/branches/branch-1/reservations";
    const payload = { guestName: " ", startsAt: "invalid", partySize: 0 };
    const first = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const second = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const limited = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    assert.equal(first.status, 400);
    assert.equal(second.status, 400);
    assert.equal(limited.status, 429);
    assert.equal((await limited.json()).error, "RATE_LIMITED");
    assert.equal(limited.headers.get("ratelimit-limit"), "2");
    assert.ok(Number(limited.headers.get("retry-after")) > 0);
    assert.equal((await fetch(base + "/api/health")).status, 200);
  }, { $queryRawUnsafe: async () => [{ result: 1 }] }, { maxRequests: 2, windowMs: 60_000 });
});
