const express = require("express");
const author = require("../models/author");
const app = express();
app.use(express.json());

//TODO POST / authors → Create author
//TODO GET /authors → Get all authors
//TODO GET /authors/:id → Get single author
//TODO PUT /authors/:id → Update author
//TODO DELETE /authors/:id → Delete author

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
