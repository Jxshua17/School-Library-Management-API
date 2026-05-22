//TODO POST /students → Create student
//TODO  GET /students → Get all students
//TODO GET /students/:id → Get one student
//
const express = require("express");
const router3 = express.Router();
const studentController = require("../controllers/studentController");

router3.post("/students", studentController.createStudent);
router3.get("/students", studentController.getStudents);
router3.get("/students/:id", studentController.getStudentById);

module.exports = router3;
