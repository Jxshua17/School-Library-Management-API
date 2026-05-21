const libraryAttendant = require("../models/libraryAttendant");

exports.addAttendant = async (req) => {
  return await libraryAttendant.create(req.body);
};
