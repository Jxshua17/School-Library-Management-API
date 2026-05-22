//TODO POST /books → Create book (must include author IDs)
//TODO GET /books → Get all books
//TODO GET /books/:id → Get one book (populate authors)
//TODO PUT /books/:id → Update book
//TODO  DELETE /books/:id → Delete book

const { findByIdAndUpdate } = require("../models/author");
const book = require("../models/book");

exports.addBook = async (req) => {
  return await book.create(req.body);
};

exports.fetchBooks = async () => {
  const books = await book.find();
  return books;
};

exports.fetchBookById = async (req) => {
  let id = req.params.id;
  const boxok = await book
    .findById(id)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");
  return boxok;
};

exports.updatingBook = async (req) => {
  let id = req.params.id;
  const bxxk = await book.findByIdAndUpdate(id, req.body);
  return bxxk;
};

exports.deletingBook = async (req) => {
  let id = req.params.id;
  const bxxk = await book.findByIdAndDelete(id);
  return bxxk;
};

exports.updateBookDetails = async (req) => {
  let id = req.params.id;
  const { studentId, attendantId, returnDate } = req.body;
  const bxxk = await book.findByIdAndUpdate(id, {
    status: "OUT",
    borrowedBy: studentId,
    issuedBy: attendantId,
    returnDate: returnDate,
  });
  return bxxk;
};

exports.updateReturnedBookDetails = async (req) => {
  let id = req.params.id;
  const bxxk = await book.findByIdAndUpdate(id, {
    status: "IN",
    borrowedBy: null,
    issuedBy: null,
    returnDate: null,
  });
  return bxxk;
};
