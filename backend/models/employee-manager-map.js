const mongoose = require("mongoose");

const employeeManagerMapSchema = new mongoose.Schema({
  employee_id: { type: String, required: true },
  employee_department: { type: String, required: true },
  manager_id: { type: String, required: true },
  manager_department: { type: String, required: true },
});

const EmployeeManagerMap = mongoose.model(
  "EmployeeManagerMap",
  employeeManagerMapSchema,
);

module.exports = EmployeeManagerMap;
