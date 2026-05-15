//TODO ● POST /attendants → Create attendant
//TODO ● GET /attendants → Get all attendants

const express = require("express");
const router = express.Router();
const libraryAttendantController = require("../controllers/libraryAttendantController");

router.post("/attendants", libraryAttendantController.createAttendant);
router.get("/attendants", libraryAttendantController.getAttendants);

exports.module = router;
