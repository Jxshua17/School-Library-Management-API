//TODO POST /books → Create book (must include author IDs)
//TODO GET /books → Get all books
//TODO GET /books/:id → Get one book (populate authors)
//TODO PUT /books/:id → Update book
//TODO  DELETE /books/:id → Delete book

const express = require("express");
const router1 = express.Router();
const bookController = require("../controllers/bookController");

//router.post("/books", bookController.createBook);
//router.get("/books/", bookController.getBooks);
//router.get("/books/:id", bookController.getBookById);
//router.put("/books/:id", bookController.updateBook);
//router.delete("/books/:id", bookController.deleteBook);

//TODO module and exports in javascript. exports.function()??
module.exports = router1;
