process.env.NODE_ENV = "test";

const test = require("node:test");
const assert = require("node:assert/strict");
const { sendEnquiryEmails } = require("../middelwear/EnquiryEmail");

test("test sender sends only the admin notification and escapes customer content", async (t) => {
  process.env.RESEND_API_KEY = "re_test_key";
  process.env.EMAIL_FROM = "onboarding@resend.dev";
  process.env.ADMIN_EMAIL = "verified@example.test";
  const sent = [];
  const resend = { emails: { send: async (payload) => { sent.push(payload); return { data: { id: "test-id" }, error: null }; } } };

  const result = await sendEnquiryEmails({
    name: "<img src=x onerror=alert(1)>", email: "customer@example.test", phone: "+91 99999 88888",
    property: "Villa", message: "<script>alert(1)</script>",
  }, resend);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].to, ["verified@example.test"]);
  assert.match(sent[0].html, /&lt;script&gt;/);
  assert.equal(result.admin.status, "accepted_unconfirmed");
  assert.deepEqual(result.customer, { status: "not_sent", reason: "verified_sender_domain_required" });
});

test("a verified sender attempts admin and customer requests independently", async (t) => {
  process.env.RESEND_API_KEY = "re_test_key";
  process.env.EMAIL_FROM = "Shree SS Real Estate <leads@example.test>";
  process.env.ADMIN_EMAIL = "admin@example.test";
  const recipients = [];
  const resend = { emails: { send: async (payload) => {
    recipients.push(payload.to[0]);
    if (payload.to[0] === "admin@example.test") return { data: null, error: { name: "provider_error", statusCode: 400 } };
    return { data: { id: "test-id" }, error: null };
  } } };
  const result = await sendEnquiryEmails({ name: "Test", email: "customer@example.test", message: "Interested" }, resend);
  assert.deepEqual(recipients.sort(), ["admin@example.test", "customer@example.test"]);
  assert.equal(result.admin.status, "failed");
  assert.equal(result.customer.status, "accepted_unconfirmed");
});
