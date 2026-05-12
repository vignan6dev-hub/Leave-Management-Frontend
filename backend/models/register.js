const mongoose = require("mongoose");

// 1. Define the Schema (Structure)
const registerSchema = new mongoose.Schema({
  empId: { type: String, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  mobileno: { type: Number, required: true },
  department: { type: String, required: true },
  designation: { type: String, required: true },
});

// 2. Create the Model Class
// The first argument 'User' is the singular name of the collection
// Mongoose automatically creates a collection named 'users'
const Register = mongoose.model("Register", registerSchema);

module.exports = Register;
