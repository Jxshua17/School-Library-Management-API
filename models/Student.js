const mongoose = require("mongoose");

const studentSchema = mongoose.Schema.Types(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true },
    studentId: { type: String },
    createdAt: { type: Date, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
