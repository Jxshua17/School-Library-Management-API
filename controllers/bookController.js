const bookService = require("../services/bookService");
const studentService = require("../services/studentService");
const attendantService = require("../services/libraryAttendantService");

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
    if (!book) {
      return res.status(400).json({
        success: false,
        message: "there is no book with this id in the database",
        data: book,
      });
    }

    if (book.status == "OUT") {
      return res.status(400).json({
        success: false,
        message: "This book has been borrowed",
        data: book,
      });
    }
    return res.status(200).json({
      success: true,
      message: "The book with the id you presented is;",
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
      return res.status(200).json({
        success: true,
        message: "this book has been deleted",
        data: book,
      });
    }
    return res.status(400).json({
      success: false,
      message: "this book wasn't deleted because it wasn't found.",
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.borrowBook = async (req, res) => {
  const { studentId, attendantId, returnDate } = req.body;
  if (!studentId || !attendantId || !returnDate) {
    return res
      .status(400)
      .send("studentId, attendantId and returnDate are all required.");
  }
  try {
    //i just checked if studentId, attendantId and returnDate are all in the body of the request.
    //Now, i should check if the studentId and attendantId are in the database.
    console.log("1");
    const studentId1 = await studentService.findStudent(studentId);
    console.log("2");
    const attendantId1 = await attendantService.findAttendant(attendantId);
    if (!studentId1 || !attendantId1) {
      return res
        .status(400)
        .send(
          "The student Id or the attendant Id are invalid. Please, check your Ids again.",
        );
    }

    //After checking if the Ids are in the database, the next thing to do should be checking if the book is a book registered in this library.
    // I think these are all the validations that Mr Kachi talked about in a class.
    const book = await bookService.fetchBookById(req);
    if (!book) {
      return res
        .status(400)
        .send("this is not a registered book in this library.");
    }

    //if book is valid, we can now perform operations on the bookService
    let bookStatus = book.status;
    if (bookStatus == "OUT") {
      return res.status(400).json({
        success: false,
        message: "This book has been borrowed",
        data: book,
      });
    }

    const borrowed = bookService.updateBookDetails(req);
    if (borrowed) {
      return res.status(200).json({
        success: true,
        message: "Book successfully borrowed",
        data: borrowed,
      });
    }
  } catch (err) {
    console.error(err.message);
  }
};

exports.returnBook = async (req, res) => {
  try {
    const book = await bookService.fetchBookById(req);
    if (!book) {
      return res
        .status(400)
        .send("this is not a registered book in this library.");
    }

    let bookStatus = book.status;
    if (bookStatus == "IN") {
      return res.status(400).json({
        success: false,
        message: "Error: You can't return a book that wasn't borrowed.",
        data: book,
      });
    }

    const returned = await bookService.updateReturnedBookDetails(req);
    if (returned) {
      return res.status(200).json({
        success: true,
        message: "This book has been returned and its details updated",
      });
    }
  } catch (err) {
    console.error(err.message);
  }
};
