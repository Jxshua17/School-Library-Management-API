const libraryAttendant = require("../models/libraryAttendant");

exports.addAttendant = async (req) => {
  return await libraryAttendant.create(req.body);
};

exports.fetchAttendants = async () => {
  const attendants = await libraryAttendant.find();
  return attendants;
};

exports.findAttendant = async (attendantId) => {
  console.log("3");
  const attendant = await libraryAttendant.findOne({ _id: attendantId });
  return attendant;
};
