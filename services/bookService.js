//TODO POST /books → Create book (must include author IDs)
//TODO GET /books → Get all books
//TODO GET /books/:id → Get one book (populate authors)
//TODO PUT /books/:id → Update book
//TODO  DELETE /books/:id → Delete book

const book = require("../models/book");

exports.addBook = async (req) => {
  return await book.create(req.body);
};

exports.fetchBooks = async () => {
  const books = await book.find();
  return books;
};
