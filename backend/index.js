const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const ApplyLeave = require("../backend/models/apply-leave.js");
const Register = require("../backend/models/register.js");
const EmployeeManagerMap = require("../backend/models/employee-manager-map.js");
const Leaves = require("../backend/models/leaves.js");
const leaves = require("../backend/models/leaves.js");
const holiday = require("../backend/models/holiday.js");

const app = express();
app.use(cors());

const secretkey =
  "abcmnkeitjeieieiekdkdkdklllssllldkdkdkeieieieieieidekdkekdkekkewwyyrururu";

mongoose
  .connect("mongodb://127.0.0.1:27017/leave_management")
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen("8008", () => {
  console.log("listening app");
});

app.post("/register", async (req, res) => {
  try {
    const { email, password, role, department } = req.body;

    // Check duplicate
    const existing = await Register.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Format: EMP001, MGR001, HR001
    const prefix = role === "manager" ? "MGR" : role === "hr" ? "HR" : "EMP";
    const count = await Register.countDocuments({ role });
    const generatedId = `${prefix}${String(count + 1).padStart(3, "0")}`;

    const register = new Register({
      ...req.body,
      password: hashedPassword,
      empId: generatedId,
    });
    await register.save();

    if (role === "employee") {
      const manager = await Register.findOne({ role: "manager", department });
      if (!manager) {
        return res
          .status(400)
          .json({ error: "No manager found for this department" });
      }
      const mapping = new EmployeeManagerMap({
        manager_id: manager.empId,
        manager_department: manager.department,
        employee_id: register.empId,
        employee_department: register.department,
      });
      await mapping.save();
    }

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    const decoded = jwt.verify(token, secretkey);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.post("/login", async (req, res) => {
  console.log(req.body, "login request");

  const register = await Register.findOne({ email: req.body.email });
  if (!register) {
    return res.status(400).send("User not found");
  }

  const isMatch = await bcrypt.compare(req.body.password, register.password);
  if (!isMatch) {
    return res.status(400).json({ error: "Invalid password" });
  }

  const user = {
    _id: register._id,
    email: register.email,
    role: register.role,
    empId: register.empId,
  };

  const token = jwt.sign(user, secretkey, { expiresIn: "1h" });
  jwt.verify(token, secretkey);
  res.json({
    token,
    empId: register.empId,
    role: register.role,
    name: register.name,
  });
});

app.post("/apply-leave", verifyToken, async (req, res) => {
  try {
    const mapping = await EmployeeManagerMap.findOne({
      employee_id: req.body.employeeId,
    });

    if (!mapping) {
      return res.status(400).json({ error: "Manager mapping not found" });
    }

    let assignedTo = mapping.manager_id; // default

    if (req.body.duration > 3) {
      const hr = await Register.findOne({
        role: "hr",
        department: req.body.department,
      });
      if (hr) assignedTo = hr.empId;
    }

    const leaveBalance = await Leaves.findOne({
      employeeId: req.body.employeeId,
    });
    if (!leaveBalance) {
      return res.status(400).json({ error: "Leave balance not found" });
    }

    const overlap = await ApplyLeave.findOne({
      employeeId: req.body.employeeId,
      status: { $in: ["pending", "approved"] },
      fromDate: { $lte: req.body.toDate },
      toDate: { $gte: req.body.fromDate },
    });
    if (overlap) {
      return res.status(400).json({ error: "Overlapping leave exists" });
    }

    const leaveType = req.body.leaveType;
    if (leaveBalance[leaveType] < req.body.duration) {
      return res.status(400).json({ error: "Insufficient leave balance" });
    }
    leaveBalance[leaveType] -= req.body.duration;
    await leaveBalance.save();

    const leave = new ApplyLeave({
      ...req.body,
      managerId: assignedTo,
      isEscalated: req.body.duration > 3,
    });
    await leave.save();
    res.json({ message: "Applied successfully", leave });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/manager/leaves/:managerId", verifyToken, async (req, res) => {
  try {
    const leaves = await ApplyLeave.find({ managerId: req.params.managerId });
    if (!leaves) {
      return res.status(400).send("No leaves found");
    }
    res.json({ leaves });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/employee/leaves/:employeeId", verifyToken, async (req, res) => {
  try {
    const leaves = await ApplyLeave.find({ employeeId: req.params.employeeId });
    res.json({ leaves });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/change-password", async (req, res) => {
  console.log(req.body, "change password request");
  try {
    const register = await Register.findOne({ email: req.body.email });
    if (!register) {
      return res.status(400).send("User not found");
    }

    const hashedPassword = await bcrypt.hash(req.body.newPassword, 10);
    register.password = hashedPassword;
    await register.save();
    res.json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/leave/:id/approve", verifyToken, async (req, res) => {
  try {
    const leave = await ApplyLeave.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true },
    );
    if (!leave) return res.status(404).json({ error: "Leave not found" });
    res.json({ message: "Approved successfully", leave });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/leave/:id/reject", verifyToken, async (req, res) => {
  try {
    const leave = await ApplyLeave.findByIdAndUpdate(
      req.params.id,
      { status: "rejected", rejectReason: req.body.rejectReason },
      { new: true },
    );
    if (!leave) return res.status(404).json({ error: "Leave not found" });
    const balance = await Leaves.findOne({ employeeId: leave.employeeId });
    if (!balance) return res.status(404).json({ error: "Balance not found" });
    balance[leave.leaveType] += leave.duration;
    await balance.save();
    res.json({ message: "Rejected successfully", leave });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// app.post("/leave/:id/reject", verifyToken, async (req, res) => {
//   try {
//     const leave = await ApplyLeave.findByIdAndUpdate(
//       req.params.id,
//       { status: "rejected", rejectReason: req.body.rejectReason },
//       { new: true },
//     );

//     if (!leave) return res.status(404).json({ error: "Leave not found" }); // FIRST
//     const balance = await Leaves.findOne({ employeeId: leave.employeeId }); // THEN use leave
//     if (!balance) return res.status(404).json({ error: "Balance not found" });
//     balance[leave.leaveType] += leave.duration;
//     await balance.save();
//     res.json({ message: "Rejected successfully", leave });
//     if (!leave) return res.status(404).json({ error: "Leave not found" });
//     res.json({ message: "Rejected successfully", leave });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

app.get("/users", verifyToken, async (req, res) => {
  try {
    const users = await Register.find();
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/add-leaves", verifyToken, async (req, res) => {
  try {
    const register = await Register.findOne({ empId: req.body.employeeId });
    if (!register) {
      return res.status(400).json({ error: "User not found" });
    }
    const existing = await Leaves.findOne({ employeeId: req.body.employeeId });
    if (existing) {
      return res.status(400).json({ error: "Leave balance already exists" });
    }
    const leav = new Leaves(req.body);
    await leav.save();
    res.json({ message: "Leaves added successfully", leave: leav });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/user-leaves", verifyToken, async (req, res) => {
  const userLeaves = await leaves.find({ employeeId: req.body.empId });
  console.log(userLeaves, "userLeaves");
  res.json({ userLeaves });
});

app.post("/add-holiday", verifyToken, async (req, res) => {
  try {
    const hday = new holiday(req.body);
    console.log(holiday, "holiday");
    await hday.save();
    res.json({ message: "Holiday added successfully", holiday });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/holidays", verifyToken, async (req, res) => {
  try {
    const holidays = await holiday.find();
    res.json({ holidays });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
