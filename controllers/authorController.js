const express = require("express");
const authorService = require("../services/authorService");

const app = express();
app.use(express.json());

exports.createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;
    if (!name) {
      return res.status(400).send("Name is required");
    }
    authorService.addAuthor(req);
    console.log("An author has been added to the database");
    return res.status(201).json({
      message: "the following author has been created successfully",
      data: req.body,
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.getAuthors = async (req, res) => {
  try {
    const authors = await authorService.fetchAuthors();
    console.log(authors);

    console.log("fetching all of the authors in the database");

    let authorsLength = authors.length;
    if (authorsLength > 0) {
      return res.status(200).json({
        sucess: true,
        message: "all of the authors in the database",
        data: authors,
      });
    }

    return res.status(400).json({
      success: false,
      message: "there is no author in the database",
      data: authors,
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.getAuthorById = async (req, res) => {
  try {
    const author = await authorService.fetchAuthorsById(req);
    if (author) {
      return res.status(200).json({
        success: true,
        message: "author successfully fetched",
        data: author,
      });
    }
    return res.status(400).json({
      success: false,
      message: "there is no author with such id",
      data: author,
    });
  } catch (err) {
    console.log(err.messaage);
  }
};

exports.updateAuthor = async (req, res) => {
  try {
    const author = await authorService.updatingAuthor(req);
    if (author) {
      return res.status(200).json({
        success: true,
        message: "the author's information has been updated",
        data: req.body,
      });
    }
    return res.status(400).json({
      success: true,
      message:
        "the author with this id wasn't found so the information couldn't be updated.",
      data: req.body,
    });
  } catch (err) {
    console.error(err.messaage);
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const author = await authorService.deletingAuthor(req);
    if (author) {
      return res.status(200).json({
        success: true,
        message: "this author has been deleted from the database.",
      });
    }
    return res
      .status(400)
      .json({
        success: false,
        message: "the author with this id wasn't found in the database.",
      });
  } catch (err) {
    console.log(err.message);
  }
};
