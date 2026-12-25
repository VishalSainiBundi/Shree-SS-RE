const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
  {
    payerName: { type: String, required: true, trim: true },
    payerEmail: { type: String, trim: true, lowercase: true, default: "" },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "property", default: null },
    propertyName: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    method: { type: String, enum: ["Cash", "Bank transfer", "UPI", "Card", "Other"], required: true },
    status: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
    transactionId: { type: String, trim: true, default: "" },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("payment", PaymentSchema);
