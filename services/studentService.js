const student = require("../models/student");

exports.addStudent = async (req) => {
  return await student.create(req.body);
};
