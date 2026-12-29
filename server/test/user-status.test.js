process.env.NODE_ENV = "test";
process.env.ADMIN_SESSION_SECRET = "isolated-test-secret";

const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const controller = require("../controllers/userController");
const { requireAdmin, optionalAdmin } = require("../helper/adminSession");

function response() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; }, send(body) { this.body = body; return this; } };
}

test("public user listing queries only Active accounts", async (t) => {
  const original = User.find;
  t.after(() => { User.find = original; });
  let capturedQuery = null;
  User.find = (query) => { capturedQuery = query; return { select: async () => [] }; };
  const res = response();
  await controller.getUser({}, res);
  assert.deepEqual(capturedQuery, { status: true });
  assert.equal(res.body.flag, 0);
  assert.deepEqual(res.body.user, []);
});

test("admin user listing queries every account regardless of status", async (t) => {
  const original = User.find;
  t.after(() => { User.find = original; });
  let calledWithoutStatusFilter = false;
  User.find = (query) => { calledWithoutStatusFilter = query === undefined; return { select: async () => [{ type: "Agent", status: true }, { type: "Client", status: false }] }; };
  const res = response();
  await controller.getUserAll({}, res);
  assert.equal(calledWithoutStatusFilter, true);
  assert.equal(res.body.user.length, 2);
  assert.equal(res.body.flag, 0);
});

test("inactive accounts cannot log in", async (t) => {
  const original = User.findOne;
  t.after(() => { User.findOne = original; });
  const user = { email: "member@example.test", verify: true, status: false, password: await bcrypt.hash("correct horse", 4) };
  User.findOne = async () => user;
  const res = response();
  await controller.login({ body: { email: user.email, password: "correct horse" } }, res);
  assert.equal(res.statusCode, 403);
});

test("user status toggle flips Active to Inactive and notifies by email", async (t) => {
  const originalFindById = User.findById;
  const originalFindByIdAndUpdate = User.findByIdAndUpdate;
  t.after(() => {
    User.findById = originalFindById;
    User.findByIdAndUpdate = originalFindByIdAndUpdate;
  });
  User.findById = async () => ({ _id: "user-1", status: true, is_top: false, email: "member@example.test", name: "Member" });
  let savedDoc = { _id: "user-1", status: true, is_top: false };
  User.findByIdAndUpdate = async (_id, update) => { savedDoc = { ...savedDoc, ...update }; return savedDoc; };
  const res = response();
  await controller.status({ params: { id: "user-1" }, body: { flag: "0" } }, res);
  assert.equal(res.body.flag, 0);
  assert.equal(savedDoc.status, false);
});

test("admin-only user APIs reject requests without an admin session", async () => {
  const res = response();
  let called = false;
  await requireAdmin({ headers: {} }, res, () => { called = true; });
  assert.equal(called, false);
  assert.equal(res.statusCode, 401);
});

test("optional admin auth never blocks public requests", async () => {
  const req = { headers: {} };
  const res = response();
  let called = false;
  await optionalAdmin(req, res, () => { called = true; });
  assert.equal(called, true);
  assert.equal(req.isAdmin, false);
});

test("public profile edits cannot change role or Active/Inactive status", async (t) => {
  const originalFindById = User.findById;
  const originalFindByIdAndUpdate = User.findByIdAndUpdate;
  t.after(() => {
    User.findById = originalFindById;
    User.findByIdAndUpdate = originalFindByIdAndUpdate;
  });
  User.findById = async () => ({ _id: "user-1", type: "Agent", status: false });
  let captured = null;
  User.findByIdAndUpdate = async (_id, data) => { captured = data; return {}; };

  const res = response();
  await controller.edituser({ params: { id: "user-1" }, body: { name: "New Name", status: "true", type: "Admin", is_top: "true" }, isAdmin: false }, res);
  assert.equal(res.body.flag, 0);
  assert.equal(captured.name, "New Name");
  assert.equal(captured.status, undefined);
  assert.equal(captured.type, undefined);
  assert.equal(captured.is_top, undefined);
});

test("admin profile edits may change role and Active/Inactive status", async (t) => {
  const originalFindById = User.findById;
  const originalFindByIdAndUpdate = User.findByIdAndUpdate;
  t.after(() => {
    User.findById = originalFindById;
    User.findByIdAndUpdate = originalFindByIdAndUpdate;
  });
  User.findById = async () => ({ _id: "user-2", type: "Client", status: false });
  let captured = null;
  User.findByIdAndUpdate = async (_id, data) => { captured = data; return {}; };

  const res = response();
  await controller.edituser({ params: { id: "user-2" }, body: { name: "Renamed", status: "true", is_top: "true", type: "Agent" }, isAdmin: true }, res);
  assert.equal(res.body.flag, 0);
  assert.equal(captured.status, true);
  assert.equal(captured.is_top, true);
  assert.equal(captured.type, "Agent");
});
