const mongoose = require("mongoose");

const EnquirySchema = new mongoose.Schema({
  submissionId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, default: "", trim: true, maxlength: 40 },
  property: { type: String, default: "", trim: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
}, { timestamps: true });

module.exports = mongoose.model("Enquiry", EnquirySchema);
