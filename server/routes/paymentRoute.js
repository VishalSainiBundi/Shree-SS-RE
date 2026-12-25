const express = require("express");
const { getPayments, createPayment } = require("../controllers/paymentController");

const paymentRoute = express.Router();
paymentRoute.get("/get", getPayments);
paymentRoute.post("/create", createPayment);

module.exports = paymentRoute;
