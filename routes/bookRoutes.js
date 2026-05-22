//TODO POST /books → Create book (must include author IDs)
//TODO GET /books → Get all books
//TODO GET /books/:id → Get one book (populate authors)
//TODO PUT /books/:id → Update book
//TODO  DELETE /books/:id → Delete book

const express = require("express");
const router1 = express.Router();
const bookController = require("../controllers/bookController");

router1.post("/books", bookController.createBook);
router1.get("/books", bookController.getBooks);
router1.get("/books/:id", bookController.getBookById);
router1.put("/books/:id", bookController.updateBook);
router1.delete("/books/:id", bookController.deleteBook);

//POST /books/:id/borrow -> borrow book endpoint.
router1.post("/books/:id/borrow", bookController.borrowBook);

//POST /books/:id/return -> return book endpoint.
router1.post("/books/:id/return", bookController.returnBook);

//TODO module and exports in javascript. exports.function()??
module.exports = router1;
