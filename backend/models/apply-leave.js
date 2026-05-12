const mongoose = require("mongoose");

const applyLeaveSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  leaveType: { type: String, required: true },
  durationType: { type: String, required: true },
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  reason: { type: String, required: true },
  status: { type: String, required: true },
  appliedOn: { type: Date, required: true },
  duration: { type: Number, required: true },
  rejectReason: { type: String, required: false },
  managerId: {
    type: String,
    required: true,
  },
});

const ApplyLeave = mongoose.model("ApplyLeave", applyLeaveSchema);

module.exports = ApplyLeave;
