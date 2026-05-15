const express = require("express");
const authorService = require("../services/authorService");

const app = express();
app.use(express.json());

exports.createAuthor = async (req, res) => {
  authorService.addAuthor(req, res);
};
