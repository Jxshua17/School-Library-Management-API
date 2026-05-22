const student = require("../models/student");

exports.addStudent = async (req) => {
  return await student.create(req.body);
};

exports.fetchStudents = async () => {
  const students = await student.find();
  return students;
};
