const studentService = require("../services/studentService");

exports.createStudent = async (req, res) => {
  try {
    const { name, studentId } = req.body;
    if (!name || !studentId) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Both name and studentId are required.",
        });
    }
    await studentService.addStudent(req);
    return res
      .status(200)
      .json({
        success: true,
        message: "The student has been created",
        data: req.body,
      });
  } catch (err) {
    console.error(err.message);
  }
};
