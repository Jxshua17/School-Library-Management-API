const studentService = require("../services/studentService");

exports.createStudent = async (req, res) => {
  try {
    const { name, studentId } = req.body;
    if (!name || !studentId) {
      return res.status(400).json({
        success: false,
        message: "Both name and studentId are required.",
      });
    }
    await studentService.addStudent(req);
    return res.status(200).json({
      success: true,
      message: "The student has been created",
      data: req.body,
    });
  } catch (err) {
    console.error(err.message);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await studentService.fetchStudents();
    if (students) {
      return res.status(200).json({
        success: true,
        message: "These are the students currently in the databbase",
        data: students,
      });
    }
    return res.status(400).json({
      success: false,
      message: "There are no students in the database",
      data: students,
    });
  } catch (err) {
    console.log(err.message);
  }
};

//TODO get student by studentId? implement?
exports.getStudentById = async (req, res) => {
  try {
    const student = await studentService.fetchStudentById(req);
    if (student) {
      return res.status(200).json({
        success: true,
        message: "The student with the id you presented is;",
        data: student,
      });
    }
    return res.status(400).json({
      success: false,
      message: "there is no student with this id in the database",
      data: student,
    });
  } catch (err) {
    console.error(err.message);
  }
};
