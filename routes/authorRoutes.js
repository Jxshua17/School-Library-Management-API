//TODO POST / authors → Create author
//TODO GET /authors → Get all authors
//TODO GET /authors/:id → Get single author
//TODO PUT /authors/:id → Update author
//TODO DELETE /authors/:id → Delete author

const express = require("express");
const router = express.Router();
const authorController = require("../controllers/authorController");

router.post("/authors", authorController.createAuthor);
//router.get("/authors", authorController.getAuthors);
//router.get("/authors/:id", authorController.getAuthorById);
//router.put("/authors/:id", authorController.updateAuthor);
//router.delete("/authors", authorController.deleteAuthor);

module.exports = router;
