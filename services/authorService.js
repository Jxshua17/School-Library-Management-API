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
exports.addAuthor = async (req) => {
  return await author.create(req.body);
};

//TODO remove the req arguments. You do not use them in fetching all.
exports.fetchAuthors = async () => {
  console.log("does this get called");
  const authors = await author.find();
  return authors;
};

//how do i commit without testing???
//The answer: Yaak.
//
exports.fetchAuthorsById = async (req) => {
  const authxr = await author.findById(req.params.id);
  return authxr;
};

exports.updatingAuthor = async (req) => {
  let id = req.params.id;
  const authxr = await author.findByIdAndUpdate(id, req.body);
  console.log(authxr);
  return authxr;
};

exports.deletingAuthor = async (req) => {
  let id = req.params.id;
  return await author.findByIdAndDelete(id);
};
