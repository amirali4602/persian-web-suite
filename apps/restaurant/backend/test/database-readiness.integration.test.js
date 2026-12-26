import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { PrismaClient } from "@prisma/client";
import { createApp } from "../src/server.js";

test("restaurant readiness reaches a real PostgreSQL instance", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prismaClient = new PrismaClient();
  const server = createApp({ prismaClient }).listen(0);
  await once(server, "listening");
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health/ready`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "ready");
    assert.equal(body.database, "connected");
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await prismaClient.$disconnect();
  }
});
