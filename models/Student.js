const mongoose = require("mongoose");

//TODO make studentId required.
const studentSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true },
    studentId: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
