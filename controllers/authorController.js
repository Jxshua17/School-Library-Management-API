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
  authorService.fetchAuthors(req, res);
};
