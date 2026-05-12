const mongoose = require("mongoose");

const leavesSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  casual: { type: Number, required: true },
  sick: { type: Number, required: true },
  earned: { type: Number, required: true },
});

module.exports = mongoose.model("Leaves", leavesSchema);
