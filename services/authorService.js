const express = require("express");
const author = require("../models/author");
const app = express();
app.use(express.json());

//TODO POST / authors → Create author
//TODO GET /authors → Get all authors
//TODO GET /authors/:id → Get single author
//TODO PUT /authors/:id → Update author
//TODO DELETE /authors/:id → Delete author

//TODO try using return with your code. I haven't actually used the return keyword. diabolical.
exports.addAuthor = async (req, res) => {
  try {
    await author.create(req.body);
    console.log("An author has been added to the database");
    res.status(201).json({
      message: "the following author has been created successfully",
      data: req.body,
    });
  } catch (err) {
    console.error(err.message);
  }
};

//TODO remove the req arguments. You do not use them in fetching all.
exports.fetchAuthors = async (req, res) => {
  try {
    console.log("fetching all of the authors in the database");
    const authors = await author.find();
    let authorsLength = authors.length;
    if (authorsLength > 0) {
      return res.status(200).json({
        sucess: true,
        message: "all of the authors in the database",
        data: authors,
      });
    }
    return res
      .status(400)
      .json({
        success: false,
        message: "there is no author in the database",
        data: authors,
      });
  } catch (err) {
    console.error(err.message);
  }
};
//how do i commit without testing???
