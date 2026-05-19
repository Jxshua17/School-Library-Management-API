//TODO POST /students → Create student
//TODO  GET /students → Get all students
//TODO GET /students/:id → Get one student
//
const express = require("express");
const router3 = express.Router();
const studentController = require("../controllers/studentController");

//router.post("/students", studentController.createStudent);
//router.get("/students", studentController.getStudents);
//router.get("/students/:id", studentController.getStudentById);

module.exports = router3;
