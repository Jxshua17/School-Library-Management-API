const libraryAttendantService = require("../services/libraryAttendantService");

exports.createAttendant = async (req, res) => {
  try {
    const { name, staffId } = req.body;
    if (!name || !staffId) {
      return res
        .status(400)
        .json({ success: false, message: "name and staffId are required." });
    }
    await libraryAttendantService.addAttendant(req);
    return res
      .status(200)
      .json({
        success: true,
        message: "library attendant successfully created",
      });
  } catch (err) {
    console.error(err.message);
  }
};
