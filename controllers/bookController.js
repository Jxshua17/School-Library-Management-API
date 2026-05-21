const bookService = require("../services/bookService");

//TODO the ability to create a new author in the the author collection when creating a new book if it is not available.
exports.createBook = async (req, res) => {
  try {
    const { title, isbn, authors } = req.body;
    if (!title || !isbn || !authors) {
      return res
        .status(400)
        .send("the title, author(s) and isbn of this book ar required.");
    }
    bookService.addBook(req);
    console.log("An author has been added to the database");
    return res.status(201).json({
      success: true,
      message: "the following author has been created successfully",
      data: req.body,
    });
  } catch (err) {
    console.error(err.message);
  }
};
