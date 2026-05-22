const student = require("../models/student");

exports.addStudent = async (req) => {
  return await student.create(req.body);
};

exports.fetchStudents = async () => {
  const students = await student.find();
  return students;
};

exports.fetchStudentById = async (req) => {
  let id = req.params.id;
  const stxdent = await student.findById(id);
  return stxdent;
};

exports.findStudent = async (studentId) => {
  const stxdent = await student.findOne({ _id: studentId });
  return stxdent;
};
