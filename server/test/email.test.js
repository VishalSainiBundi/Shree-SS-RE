process.env.NODE_ENV = "test";
process.env.EMAIL_USER = "sender@example.test";

const test = require("node:test");
const assert = require("node:assert/strict");
const transporter = require("../middelwear/EmailConfig");
const email = require("../middelwear/Email");

test("verification email formats OTP and sends only through mocked transport", async (t) => {
  const original = transporter.sendMail;
  const messages = [];
  transporter.sendMail = async (message) => { messages.push(message); return { messageId: "test-id", accepted: [message.to] }; };
  t.after(() => { transporter.sendMail = original; });
  const result = await email.sendVerification("member@example.test", "123456");
  assert.equal(result.success, true);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].to, "member@example.test");
  assert.match(messages[0].text, /123456/);
  assert.match(messages[0].html, /123456/);
});

test("booking and cancellation emails generate expected messages without real delivery", async (t) => {
  const original = transporter.sendMail;
  const messages = [];
  transporter.sendMail = async (message) => { messages.push(message); return { messageId: "test-id" }; };
  t.after(() => { transporter.sendMail = original; });
  await email.sendVisitBookedEmail("member@example.test", "Member", "Test Home", "2030-01-02", "Agent", "booking-1", "agent@example.test", "owner@example.test");
  await email.sendVisitCancelledEmail("member@example.test", "Member", "Test Home", "2030-01-02", "booking-1");
  assert.equal(messages.length, 2);
  assert.match(messages[0].subject, /Confirmation/);
  assert.match(messages[0].text, /booking-1/);
  assert.match(messages[1].subject, /Cancelled/);
  assert.match(messages[1].text, /booking-1/);
});
