const express = require("express");
const { getPayments, createPayment } = require("../controllers/paymentController");
const { requireAdmin } = require("../helper/adminSession");

const paymentRoute = express.Router();
paymentRoute.get("/get", requireAdmin, getPayments);
paymentRoute.post("/create", requireAdmin, createPayment);

module.exports = paymentRoute;
