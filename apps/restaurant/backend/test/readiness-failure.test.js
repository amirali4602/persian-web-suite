import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/server.js";

test("restaurant readiness reports PostgreSQL failures without breaking liveness", async () => {
  const prismaClient = {
    async $queryRawUnsafe() {
      throw new Error("database unavailable");
    }
  };
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");

  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    const liveness = await fetch(`${baseUrl}/api/health`);
    assert.equal(liveness.status, 200);
    const livenessBody = await liveness.json();
    assert.equal(livenessBody.status, "ok");
    assert.equal(livenessBody.application, "restaurant");
    const readiness = await fetch(`${baseUrl}/api/health/ready`);
    assert.equal(readiness.status, 503);
    const readinessBody = await readiness.json();
    assert.equal(readinessBody.status, "not_ready");
    assert.equal(readinessBody.application, "restaurant");
    assert.equal(readinessBody.database, "disconnected");
    assert.ok(readinessBody.timestamp);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => error ? reject(error) : resolve())
    );
  }
});
