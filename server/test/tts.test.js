process.env.NODE_ENV = "test";
process.env.ADMIN_SESSION_SECRET = "tts-test-secret";

const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const { once } = require("node:events");
const User = require("../models/userModel");
const { createUserSessionToken } = require("../helper/adminSession");
const { createTtsRouter } = require("../routes/ttsRoute");
const { createTtsService } = require("../services/ttsService");

async function withServer(app, run) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  try { return await run(`http://127.0.0.1:${server.address().port}`); }
  finally { await new Promise((resolve) => server.close(resolve)); }
}

test("TTS endpoint denies unauthenticated users and rejects unsupported languages", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  User.findOne = () => ({ select: async () => ({ name: "Verified" }) });
  const app = express(); app.use(express.json()); app.use("/tts", createTtsRouter({ synthesize: async () => ({ audioContent: Buffer.from("audio"), contentType: "audio/mpeg" }) }));
  await withServer(app, async (base) => {
    let r = await fetch(`${base}/tts/greeting`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ language: "en" }) });
    assert.equal(r.status, 401);
    r = await fetch(`${base}/tts/greeting`, { method: "POST", headers: { authorization: `Bearer ${createUserSessionToken("verified@example.test")}`, "content-type": "application/json" }, body: JSON.stringify({ language: "fr" }) });
    assert.equal(r.status, 400);
  });
});

test("authenticated TTS uses the verified database name and returns private audio only", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  User.findOne = () => ({ select: async () => ({ name: "Verified Name" }) });
  let calledWith;
  const app = express(); app.use(express.json());
  app.use("/tts", createTtsRouter({ synthesize: async (name, lang) => { calledWith = { name, lang }; return { audioContent: Buffer.from("mock-mp3"), contentType: "audio/mpeg" }; } }));
  await withServer(app, async (base) => {
    const r = await fetch(`${base}/tts/greeting`, { method: "POST", headers: { authorization: `Bearer ${createUserSessionToken("verified@example.test")}`, "content-type": "application/json" }, body: JSON.stringify({ language: "en", name: "Spoofed Name" }) });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("cache-control"), "private, no-store");
    assert.match(r.headers.get("content-type"), /audio\/mpeg/);
    assert.deepEqual(calledWith, { name: "Verified Name", lang: "en" });
    assert.equal((await r.text()).includes("secret"), false);
  });
});

test("TTS failure returns a safe provider error", async () => {
  const app = express(); app.use(express.json());
  app.use("/tts", createTtsRouter({ authenticate: (_req, _res, next) => { _req.authenticatedUser = { name: "Member" }; next(); }, synthesize: async () => { throw new Error("private-key-material"); } }));
  await withServer(app, async (base) => {
    const r = await fetch(`${base}/tts/greeting`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ language: "hi" }) });
    assert.equal(r.status, 502);
    const body = await r.text();
    assert.match(body, /temporarily unavailable/);
    assert.doesNotMatch(body, /private-key-material/);
  });
});

test("TTS service refuses a configured male or unsupported voice", async () => {
  const service = createTtsService({ env: { GOOGLE_CLOUD_PROJECT: "unit-test", GOOGLE_TTS_EN_VOICE: "en-IN-Wavenet-B" }, clientFactory: () => ({ synthesizeSpeech: async () => { throw new Error("must not call provider"); } }) });
  await assert.rejects(service.synthesizeGreeting("Asha", "en"), { message: "TTS_INVALID_VOICE_CONFIG" });
});

test("TTS service chooses configured female English and Hindi voices", async () => {
  const requests = [];
  const service = createTtsService({ env: { GOOGLE_CLOUD_PROJECT: "unit-test", GOOGLE_TTS_EN_VOICE: "en-IN-Wavenet-A", GOOGLE_TTS_HI_VOICE: "hi-IN-Wavenet-A" }, clientFactory: () => ({ synthesizeSpeech: async (req) => { requests.push(req); return [{ audioContent: Buffer.from("mock") }]; } }) });
  await service.synthesizeGreeting("Asha", "en");
  await service.synthesizeGreeting("आशा", "hi");
  assert.equal(requests[0].voice.languageCode, "en-IN");
  assert.equal(requests[0].voice.name, "en-IN-Wavenet-A");
  assert.equal(requests[0].voice.ssmlGender, "FEMALE");
  assert.equal(requests[1].voice.languageCode, "hi-IN");
  assert.equal(requests[1].voice.name, "hi-IN-Wavenet-A");
  assert.equal(requests[1].voice.ssmlGender, "FEMALE");
  assert.match(requests[1].input.text, /आशा/);
});
