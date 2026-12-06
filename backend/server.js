const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Student = require("./models/Student");

const app = express();
app.use(cors());
app.use(express.json());
app.get("/api/status", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({
    server: "running",
    database: connected ? "connected" : "not connected",
  });
});
app.post("/api/students", async (req, res) => {
  try {
    const { name, email, course } = req.body || {};
    if (!name || !email || !course) {
      return res
        .status(400)
        .json({ message: "name, email and course are required" });
    }
    const student = await Student.create({ name, email, course });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("MongoDB connection failed:", error.message));
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
