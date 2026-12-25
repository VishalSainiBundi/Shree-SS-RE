const mongoose = require("mongoose");

const SupportTicketSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  customerType: { type: String, trim: true, default: "Guest" },
  issue: { type: String, required: true, trim: true, maxlength: 2000 },
  language: { type: String, enum: ["en", "hi", "hinglish"], default: "hinglish" },
  messages: [{ role: { type: String, enum: ["user", "assistant"], required: true }, text: { type: String, required: true, maxlength: 2000 }, createdAt: { type: Date, default: Date.now } }],
  status: { type: String, enum: ["open", "resolved"], default: "open" },
  adminReply: { type: String, default: "", maxlength: 4000 },
  dueAt: { type: Date, required: true },
  repliedAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.models.SupportTicket || mongoose.model("SupportTicket", SupportTicketSchema);


