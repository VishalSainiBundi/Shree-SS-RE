process.env.NODE_ENV = "test";
process.env.CORS_ORIGINS = "https://shree-ss-re.vercel.app/,https://allowed.example.test";

const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { createApp } = require("../app");

test("health route responds and production CORS allows only configured origins", async () => {
  const previousMode = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  const server = createApp().listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await fetch(`${base}/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: "ok" });
    const allowed = await fetch(`${base}/health`, { headers: { origin: "https://allowed.example.test" } });
    assert.equal(allowed.headers.get("access-control-allow-origin"), "https://allowed.example.test");
    const blocked = await fetch(`${base}/health`, { headers: { origin: "https://blocked.example.test" } });
    assert.equal(blocked.status, 403);
  } finally {
    process.env.NODE_ENV = previousMode;
    await new Promise((resolve) => server.close(resolve));
  }
});
