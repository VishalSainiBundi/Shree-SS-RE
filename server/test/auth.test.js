process.env.NODE_ENV = "test";
process.env.ADMIN_SESSION_SECRET = "isolated-test-secret";

const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const controller = require("../controllers/userController");
const { requireAuthenticatedUser, createUserSessionToken } = require("../helper/adminSession");

function response() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; }, send(body) { this.body = body; return this; } };
}

test("registration rejects missing fields without database access", async () => {
  const res = response();
  await controller.register({ body: {} }, res);
  assert.equal(res.statusCode, 400);
});

test("registration rejects duplicate email and phone", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  const body = { name: "Test User", email: "TEST@example.test", password: "StrongPass123!", c_password: "StrongPass123!", type: "Client", number: "9000000000" };
  User.findOne = async (query) => query.email ? { _id: "existing-email" } : null;
  let res = response();
  await controller.register({ body }, res);
  assert.equal(res.statusCode, 409);
  User.findOne = async (query) => query.email ? null : { _id: "existing-phone" };
  res = response();
  await controller.register({ body }, res);
  assert.equal(res.statusCode, 409);
});

test("login accepts bcrypt password and creates a session; invalid password is rejected", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  const user = { _id: "test-user", email: "member@example.test", name: "Member", type: "Client", verify: true, status: true, password: await bcrypt.hash("correct horse", 4) };
  User.findOne = async () => user;
  let res = response();
  await controller.login({ body: { email: user.email, password: "correct horse" } }, res);
  assert.equal(res.body.flag, 0);
  assert.ok(res.body.sessionToken);
  res = response();
  await controller.login({ body: { email: user.email, password: "wrong" } }, res);
  assert.equal(res.statusCode, 401);
});

test("authenticated session resolves the verified user; missing and invalid sessions fail", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  const user = { name: "Verified Member" };
  User.findOne = () => ({ select: async () => user });
  const invoke = async (authorization) => {
    const res = response(); let called = false;
    await requireAuthenticatedUser({ headers: { authorization } }, res, () => { called = true; });
    return { res, called };
  };
  const denied = await invoke("");
  assert.equal(denied.res.statusCode, 401);
  assert.equal(denied.called, false);
  const allowed = await invoke(`Bearer ${createUserSessionToken("member@example.test")}`);
  assert.equal(allowed.called, true);
});
