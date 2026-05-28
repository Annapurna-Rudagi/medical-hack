const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Medicine = require("./models/Medicine");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/medicalDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Verify by QR code
app.post("/verify-qr", async (req, res) => {
  const { qrData } = req.body;
  try {
    const medicine = await Medicine.findOne({
      $or: [
        { name: { $regex: qrData, $options: "i" } },
        { batchNumber: { $regex: qrData, $options: "i" } },
      ],
    });
    res.json(medicine
      ? { status: medicine.genuine ? "Genuine" : "Fake", details: medicine }
      : { status: "Not Found" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Verify by OCR text
app.post("/verify-ocr", async (req, res) => {
  const { text } = req.body;
  try {
    const medicine = await Medicine.findOne({
      $or: [
        { name: { $regex: text, $options: "i" } },
        { batchNumber: { $regex: text, $options: "i" } },
      ],
    });
    res.json(medicine
      ? { status: medicine.genuine ? "Genuine" : "Fake", details: medicine }
      : { status: "Not Found" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
