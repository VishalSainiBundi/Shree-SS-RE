const Payment = require("../models/paymentModel");

const getPayments = async (_req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json({ flag: 0, data: payments });
  } catch (error) {
    console.error("Get payments error:", error.message);
    res.status(500).json({ flag: 1, message: "Could not load payments." });
  }
};

const createPayment = async (req, res) => {
  try {
    const { payerName, payerEmail, propertyId, propertyName, amount, method, status, transactionId, paidAt } = req.body;
    if (!payerName?.trim() || !propertyName?.trim() || !Number.isFinite(Number(amount)) || Number(amount) < 0) {
      return res.status(400).json({ flag: 1, message: "Enter a payer, property and valid amount." });
    }

    const payment = await Payment.create({
      payerName: payerName.trim(),
      payerEmail: payerEmail?.trim() || "",
      propertyId: propertyId || null,
      propertyName: propertyName.trim(),
      amount: Number(amount),
      method,
      status: status || "Pending",
      transactionId: transactionId?.trim() || "",
      paidAt: paidAt || null,
    });
    res.status(201).json({ flag: 0, data: payment, message: "Payment record added." });
  } catch (error) {
    console.error("Create payment error:", error.message);
    res.status(400).json({ flag: 1, message: error.message || "Could not add payment." });
  }
};

module.exports = { getPayments, createPayment };
