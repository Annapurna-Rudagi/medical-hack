const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: String,
  batchNumber: String,
  manufacturer: String,
  strength: String,
  indication: String,
  approvalDate: Date,
  genuine: Boolean
});

module.exports = mongoose.model("Medicine", medicineSchema);
