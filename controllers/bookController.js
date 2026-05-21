const bookService = require("../services/bookService");

//TODO the ability to create a new author in the the author collection when creating a new book if it is not available.
//this is a simple assignment. Just do as instructed. No need to be clever. You can do that in a different branch and then maybe merg when you are through with TS Academy.
exports.createBook = async (req, res) => {
  try {
    const { title, isbn, authors } = req.body;
    if (!title || !isbn || !authors) {
      return res
        .status(400)
        .send("the title, author(s) and isbn of this book ar required.");
    }
    bookService.addBook(req);
    console.log("A book has been added to the database");
    return res.status(201).json({
      success: true,
      message: "the following book has been created successfully",
      data: req.body,
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await bookService.fetchBooks();
    if (books) {
      return res.status(200).json({
        success: true,
        message: "These are the books currently in the databbase",
        data: books,
      });
    }
    return res.status(400).json({
      success: false,
      message: "There are no books in the database",
      data: books,
    });
  } catch (err) {
    console.log(err.message);
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await bookService.fetchBookById(req);
    if (book) {
      return res.status(200).json({
        success: true,
        message: "The book with the id you presented is;",
        data: book,
      });
    }
    return res.status(400).json({
      success: false,
      message: "there is no book with this id in the database",
      data: book,
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await bookService.updatingBook(req);
    if (book) {
      return res.status(200).json({
        success: true,
        message: "the book has been updated.",
        data: book,
      });
    }
    return res.status(400).json({
      success: false,
      message: "Book can't be updated because book wasn't found.",
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await bookService.deletingBook(req);
    if (book) {
      return res
        .status(200)
        .json({
          success: true,
          message: "this book has been deleted",
          data: book,
        });
    }
    return res
      .status(400)
      .json({
        success: false,
        message: "this book wasn't deleted because it wasn't found.",
      });
  } catch (err) {
    console.error(err.message);
  }
};
