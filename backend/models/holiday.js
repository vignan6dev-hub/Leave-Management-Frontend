const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true },
  title: { type: String, required: true },
  year: { type: Number, required: true },
});

module.exports = mongoose.model("Holiday", holidaySchema);
