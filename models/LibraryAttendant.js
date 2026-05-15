const mongoose = require("mongoose");

const libraryAttendantSchema = mongoose.Schema.Types(
  {
    name: { type: String, required: true },
    staffId: { type: String, unique: true },
    createdAt: { type: String, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("LibraryAttendant", libraryAttendantSchema);
