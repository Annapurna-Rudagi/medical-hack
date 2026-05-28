const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
const Medicine = require("./models/Medicine");

// ✅ Updated connection (no extra options)
mongoose.connect("mongodb://localhost:27017/medicalDB");

fs.createReadStream("cdsco_data.csv")
  .pipe(csv())
  .on("data", async (row) => {
    try {
      await Medicine.create({
        name: row["Drug Name"],          // adjust column names to match your file
        manufacturer: row["Manufacturer"],
        strength: row["Strength"],
        indication: row["Indication"],
        approvalDate: row["Approval Date"],
        genuine: true, // CDSCO-approved = genuine
      });
    } catch (err) {
      console.error("Error inserting row:", err);
    }
  })
  .on("end", () => {
    console.log("CDSCO data imported successfully!");
    mongoose.disconnect();
  });
