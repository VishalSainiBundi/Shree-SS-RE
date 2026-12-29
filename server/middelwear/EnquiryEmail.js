const { Resend } = require("resend");

const escapeHtml = (value) => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/\"/g, "&quot;")
  .replace(/'/g, "&#39;");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getResendConfig = () => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  const admin = process.env.ADMIN_EMAIL?.trim();
  if (!apiKey) throw new Error("Email is not configured: set RESEND_API_KEY on the backend.");
  if (!from) throw new Error("Email is not configured: set EMAIL_FROM on the backend.");
  if (!admin || !emailPattern.test(admin)) throw new Error("Email is not configured: set a valid ADMIN_EMAIL on the backend.");
  return { apiKey, from, admin };
};

const renderDetails = ({ name, email, phone, property, message }) => {
  const details = [
    ["Name", name], ["Email", email], ["Phone", phone || "Not provided"],
    ["Property", property || "Not specified"], ["Enquiry", message],
  ];
  return details.map(([label, value]) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#6b7280;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("");
};

const sendEnquiryEmails = async (enquiry, resendClient) => {
  const { apiKey, from, admin } = getResendConfig();
  if (!emailPattern.test(enquiry.email)) throw new Error("A valid customer email address is required.");
  const resend = resendClient || new Resend(apiKey);
  const rows = renderDetails(enquiry);
  const frame = (title, intro) => `<!doctype html><html><body style="margin:0;background:#f4f6f9;font-family:Arial,sans-serif;color:#111827"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border-radius:12px;overflow:hidden"><tr><td style="padding:26px 32px;background:#24231e;color:#fff"><h1 style="margin:0;font-size:22px">Shree SS Real Estate</h1></td></tr><tr><td style="padding:28px 32px"><h2 style="margin:0 0 12px">${escapeHtml(title)}</h2><p style="line-height:1.6;color:#4b5563">${escapeHtml(intro)}</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-top:22px">${rows}</table></td></tr></table></td></tr></table></body></html>`;
  const text = `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || "Not provided"}\nProperty: ${enquiry.property || "Not specified"}\n\nEnquiry:\n${enquiry.message}`;
  const adminPromise = resend.emails.send({
    from,
    to: [admin],
    replyTo: enquiry.email,
    subject: "New Property Enquiry - Shree SS Real Estate",
    text,
    html: frame("New property enquiry", "A customer submitted an enquiry through the website."),
  });

  const customerBlocked = /(^|<)onboarding@resend\.dev>?$/i.test(from);
  const customerPromise = customerBlocked
    ? Promise.resolve({ skipped: true, reason: "verified_sender_domain_required" })
    : resend.emails.send({
      from,
      to: [enquiry.email],
      subject: "Your Enquiry Has Been Received - Shree SS Real Estate",
      text: `Hello ${enquiry.name},\n\nThank you for contacting Shree SS Real Estate. We have received your enquiry and our team will get back to you.\n\n${text}\n\nShree SS Real Estate Team`,
      html: frame(`Thank you, ${enquiry.name}`, "We have received your enquiry. Our team will get back to you soon."),
    });

  const [adminResult, customerResult] = await Promise.allSettled([adminPromise, customerPromise]);
  const summarize = (result, recipient) => {
    if (result.status === "rejected") {
      console.error("Enquiry email request failed:", recipient, result.reason?.name || "provider_error", result.reason?.statusCode || "");
      return { status: "failed" };
    }
    if (result.value?.skipped) return { status: "not_sent", reason: result.value.reason };
    if (result.value?.error) {
      console.error("Enquiry email request failed:", recipient, result.value.error.name || "provider_error", result.value.error.statusCode || "");
      return { status: "failed" };
    }
    return { status: "accepted_unconfirmed" };
  };
  return {
    admin: summarize(adminResult, "admin"),
    customer: summarize(customerResult, "customer"),
  };
};

module.exports = { sendEnquiryEmails, emailPattern };
