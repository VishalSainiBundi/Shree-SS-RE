process.env.NODE_ENV = "test";
process.env.ADMIN_SESSION_SECRET = "isolated-test-secret";

const test = require("node:test");
const assert = require("node:assert/strict");
const Property = require("../models/propertModel");
const controller = require("../controllers/propertyConstroller");
const { requireAdmin } = require("../helper/adminSession");

function response() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; }, send(body) { this.body = body; return this; } };
}

const request = () => ({ params: {}, body: {}, headers: {}, protocol: "http", get: () => "localhost:5000" });

test("public property listing queries only Active properties", async () => {
  const original = Property.find;
  let capturedQuery = null;
  Property.find = (query) => { capturedQuery = query; return []; };
  try {
    const res = response();
    await controller.get(request(), res);
    assert.deepEqual(capturedQuery, { status: true });
    assert.equal(res.body.flag, 0);
    assert.deepEqual(res.body.data, []);
    assert.ok(res.body.imgUrl.includes("/img/property/"));
  } finally {
    Property.find = original;
  }
});

test("admin property listing queries every property regardless of status", async () => {
  const original = Property.find;
  let calledWithoutStatusFilter = false;
  Property.find = (query) => { calledWithoutStatusFilter = query === undefined; return [{ name: "Active" }, { name: "Inactive", status: false }]; };
  try {
    const res = response();
    await controller.getAll(request(), res);
    assert.equal(calledWithoutStatusFilter, true);
    assert.equal(res.body.data.length, 2);
    assert.equal(res.body.flag, 0);
  } finally {
    Property.find = original;
  }
});

test("public single property endpoint hides inactive properties as not available", async (t) => {
  const original = Property.findOne;
  t.after(() => { Property.findOne = original; });

  Property.findOne = async () => null;
  let res = response();
  await controller.getSingle({ params: { id: "inactive-id" } }, res);
  assert.equal(res.statusCode, 404);
  assert.equal(res.body.flag, 1);

  Property.findOne = async () => null;
  res = response();
  await controller.getSingle({ params: { id: "not-a-valid-objectid" } }, res);
  assert.equal(res.statusCode, 404);

  Property.findOne = async () => ({ _id: "active-id", name: "Active listing", status: true });
  res = response();
  await controller.getSingle({ params: { id: "active-id" }, protocol: "http", get: () => "localhost:5000" }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.flag, 0);
  assert.equal(res.body.data._id, "active-id");
});

test("public single property query filters on Active status server-side", async (t) => {
  const original = Property.findOne;
  t.after(() => { Property.findOne = original; });
  let capturedQuery = null;
  Property.findOne = (query) => { capturedQuery = query; return null; };
  await controller.getSingle({ params: { id: "some-id" } }, response());
  assert.deepEqual(capturedQuery, { _id: "some-id", status: true });
});

test("status toggle flips Active to Inactive and returns the saved state", async (t) => {
  const originalFindById = Property.findById;
  const originalFindByIdAndUpdate = Property.findByIdAndUpdate;
  t.after(() => {
    Property.findById = originalFindById;
    Property.findByIdAndUpdate = originalFindByIdAndUpdate;
  });

  Property.findById = async () => ({ _id: "property-1", status: true, is_top: false });
  let savedDoc = { _id: "property-1", status: true, is_top: false };
  Property.findByIdAndUpdate = async (_id, update) => { savedDoc = { ...savedDoc, ...update }; return savedDoc; };
  const res = response();
  await controller.status({ params: { id: "property-1" }, body: { flag: "0" } }, res);
  assert.deepEqual(res.body.data, { status: false, is_top: false });
  assert.equal(res.body.flag, 0);

  Property.findById = async () => ({ _id: "property-2", status: false, is_top: false });
  savedDoc = { _id: "property-2", status: false, is_top: false };
  Property.findByIdAndUpdate = async (_id, update) => { savedDoc = { ...savedDoc, ...update }; return savedDoc; };
  const featured = response();
  await controller.status({ params: { id: "property-2" }, body: { flag: "1" } }, featured);
  assert.deepEqual(featured.body.data, { status: false, is_top: true });

  Property.findById = async () => ({ _id: "property-3", status: true, is_top: false });
  const invalid = response();
  await controller.status({ params: { id: "property-3" }, body: { flag: "9" } }, invalid);
  assert.equal(invalid.statusCode, 400);

  Property.findById = async () => null;
  const missing = response();
  await controller.status({ params: { id: "missing" }, body: { flag: "0" } }, missing);
  assert.equal(missing.body.flag, 1);
});

test("admin-only property APIs reject requests without an admin session", async () => {
  const res = response();
  let called = false;
  await requireAdmin({ headers: {} }, res, () => { called = true; });
  assert.equal(called, false);
  assert.equal(res.statusCode, 401);
  const forged = response();
  await requireAdmin({ headers: { authorization: "Bearer not-a-real-token" } }, forged, () => {});
  assert.equal(forged.statusCode, 401);
});

test("property update coerces Active/Inactive flags from form payloads", async (t) => {
  const original = Property.findById;
  t.after(() => { Property.findById = original; });
  const property = {
    name: "", price: "", location: "", type: "", state: "", city: "",
    propertyType: "", agent: "", owner: "", area: "", bad: "", bath: "",
    other_image: [], description: "", status: true, is_top: false,
    save: async () => { property.saved = true; return property; },
  };
  Property.findById = async () => property;
  const res = response();
  await controller.update({ params: { id: "property-1" }, body: { status: "false", is_top: "true" }, files: undefined }, res);
  assert.equal(property.status, false);
  assert.equal(property.is_top, true);
  assert.equal(res.body.flag, 0);
  assert.equal(property.saved, true);
});
