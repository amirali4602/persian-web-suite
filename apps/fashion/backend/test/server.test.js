import test from "node:test";
import assert from "node:assert/strict";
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

test("fashion liveness endpoint reports app identity", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ok");
    assert.equal(body.application, "fashion");
  });
});

test("fashion readiness endpoint confirms a live database query", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ready");
    assert.equal(body.database, "connected");
  });
});

test("fashion readiness returns 503 when PostgreSQL is unavailable", async () => {
  const unavailableDatabase = { $queryRawUnsafe: async () => { throw new Error("database unavailable"); } };
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health/ready");
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.status, "not_ready");
    assert.equal(body.database, "disconnected");
  }, unavailableDatabase);
});

test("fashion API returns Persian RTL metadata", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1");
    const body = await response.json();
    assert.equal(body.locale, "fa-IR");
    assert.equal(body.direction, "rtl");
  });
});

test("public fashion checkout is rate limited", async () => {
  await withServer(async (base) => {
    const send = () => fetch(base + "/api/v1/orders", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({})
    });
    assert.equal((await send()).status, 400);
    assert.equal((await send()).status, 400);
    const limited = await send();
    assert.equal(limited.status, 429);
    assert.equal((await limited.json()).error, "RATE_LIMITED");
  }, { $queryRawUnsafe: async () => [{ result: 1 }] }, { maxRequests: 2, windowMs: 60_000 });
});
