import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/server.js";
import { createServer } from "node:http";

async function withServer(run) {
  const server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try { await run(`http://127.0.0.1:${server.address().port}`); }
  finally { await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}
test("restaurant health endpoint reports app identity", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/health");
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.status, "ok");
    assert.equal(body.application, "restaurant");
  });
});
test("restaurant API returns localized metadata", async () => {
  await withServer(async (base) => {
    const response = await fetch(base + "/api/v1");
    const body = await response.json();
    assert.equal(body.locale, "fa-IR");
    assert.equal(body.direction, "rtl");
  });
});
