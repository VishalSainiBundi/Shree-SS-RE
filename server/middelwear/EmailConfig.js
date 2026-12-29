const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

if (process.env.NODE_ENV !== "test") dotenv.config();

const resendApiKey = process.env.RESEND_API_KEY?.trim();
const smtpPort = Number(process.env.SMTP_PORT || 465);
const smtpConfigured = Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim());
const smtpTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : smtpPort === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const transporter = {
  async sendMail(message) {
    if (resendApiKey) {
      const from = process.env.EMAIL_FROM?.trim() || message.from;
      if (!from) throw new Error("Set EMAIL_FROM to a verified sender address for Resend.");

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: message.to,
          subject: message.subject,
          text: message.text,
          html: message.html,
          reply_to: message.replyTo,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(result.message || `Email API request failed (${response.status}).`);
        error.code = `EMAIL_API_${response.status}`;
        throw error;
      }
      return { messageId: result.id, response: result };
    }

    if (!smtpConfigured) throw new Error("Email is not configured. Set RESEND_API_KEY and EMAIL_FROM, or EMAIL_USER and EMAIL_PASS.");
    return smtpTransporter.sendMail(message);
  },
  verify() {
    if (resendApiKey) return Promise.resolve(true);
    if (!smtpConfigured) return Promise.reject(new Error("SMTP credentials are not configured."));
    return smtpTransporter.verify();
  },
};

if (process.env.NODE_ENV !== "test") {
  if (resendApiKey) {
    console.log("Email provider configured: Resend HTTP API");
  } else if (smtpConfigured) {
    transporter.verify()
      .then(() => console.log("Email provider configured: SMTP"))
      .catch((error) => console.error("SMTP verification failed:", error.code || "smtp_error"));
  } else {
    console.warn("Email provider is not configured. Set Resend or SMTP environment variables.");
  }
}

module.exports = transporter;
