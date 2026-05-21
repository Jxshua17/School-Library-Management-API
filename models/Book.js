const mongoose = require("mongoose");

const bookSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    authors: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Author", required: true },
    ],
    status: { type: String, enums: ["IN", "OUT"], default: "IN" },
    borrowedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LibraryAttendant",
      default: null,
    },
    returnDate: {
      type: Date,
      default: null,
    },
    createdAt: { type: Date, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Book", bookSchema);
